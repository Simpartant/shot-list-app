"use client";

import { useEffect, useRef, type TouchEvent } from "react";
import { needsStand, nextUnshot, type Crew } from "@/lib/shots/shooting";
import type { Shot, ShotId } from "@/lib/shots/suggestions";
import { CompositionNote, CompositionOverlay } from "./composition-guide";
import { ShotFrame } from "./shot-frame";
import { ShotHow } from "./shot-how";

const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum";
const plain = `${focus} min-h-11 cursor-pointer rounded-lg px-4 font-semibold text-plum disabled:cursor-default disabled:opacity-40`;

function useAwake() {
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let gone = false;
    const request = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const next = await navigator.wakeLock?.request("screen");
        if (gone) await next?.release();
        else lock = next ?? null;
      } catch {}
    };
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      gone = true;
      document.removeEventListener("visibilitychange", request);
      lock?.release().catch(() => {});
    };
  }, []);
}

type Props = {
  shots: Shot[];
  order: Shot[];
  currentId: ShotId;
  done: ReadonlySet<ShotId>;
  crew: Crew;
  guides: boolean;
  onGuides: () => void;
  onShow: (id: ShotId) => void;
  onMark: (id: ShotId) => void;
  onClose: () => void;
};

export function ShootMode({ shots, order, currentId, done, crew, guides, onGuides, onShow, onMark, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useAwake();

  useEffect(() => {
    const dialog = dialogRef.current!;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo?.(0, 0);
  }, [currentId]);

  const at = order.findIndex((shot) => shot.id === currentId);
  const shot = order[at];
  const finished = shots.every((item) => done.has(item.id));
  const after = nextUnshot(order, done, currentId);
  const stands = shots.filter((item) => needsStand(item, crew)).length;

  function step(by: number) {
    const target = order[at + by];
    if (target) onShow(target.id);
  }

  function markAndGo() {
    if (!done.has(currentId)) onMark(currentId);
    if (after) onShow(after);
  }

  function handleTouchEnd(event: TouchEvent) {
    const from = touch.current;
    touch.current = null;
    if (!from || finished) return;
    const dx = event.changedTouches[0].clientX - from.x;
    const dy = event.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Chế độ quay"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ground p-0 text-ink"
    >
      <div className="mx-auto flex h-full max-w-3xl flex-col">
        <div className="px-4 pt-3">
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={onClose} className={`${plain} -ml-4`}>
              Đóng
            </button>
            <p role="status" className="font-display text-lg font-extrabold">
              {finished ? "Xong" : `Cảnh ${shots.indexOf(shot) + 1} / ${shots.length}`}
            </p>
          </div>
          {crew === "solo" && stands > 0 && !finished && (
            <p className="text-sm text-muted">{stands} cảnh cần chỗ kê máy. Ở nơi đông người, đừng để máy xa tầm mắt.</p>
          )}
          <div aria-hidden="true" className="mt-1 flex gap-1">
            {order.map((item) => (
              <span key={item.id} className={`h-1.5 flex-1 rounded-full ${done.has(item.id) ? "bg-plum" : item.id === currentId ? "bg-gold" : "bg-muted/30"}`} />
            ))}
          </div>
        </div>

        {finished ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
            <p className="font-display text-3xl font-extrabold text-balance">Đã quay đủ {shots.length} cảnh</p>
            <button type="button" onClick={onClose} className={`${focus} h-14 cursor-pointer rounded-lg bg-gold px-6 text-lg font-semibold`}>
              Về danh sách
            </button>
          </div>
        ) : (
          <>
            <div
              ref={scrollRef}
              onTouchStart={(event) => (touch.current = event.touches.length > 1 ? null : { x: event.touches[0].clientX, y: event.touches[0].clientY })}
              onTouchEnd={handleTouchEnd}
              className="min-h-0 flex-1 overflow-y-auto px-4 py-3"
            >
              <div className="rounded-xl bg-screen p-2 sm:max-w-[max(20rem,calc((100dvh-22rem)*16/9))] [@media(max-height:640px)]:mx-auto [@media(max-height:640px)]:max-w-56">
                <div className="relative overflow-hidden rounded">
                  <ShotFrame id={shot.id} />
                  {guides && <CompositionOverlay shot={shot} />}
                </div>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-balance">{shot.title}</h2>
              <p className="mt-1 text-sm text-muted">
                {shot.size} · {shot.angle} · {shot.seconds} giây
                {done.has(shot.id) && " · Đã quay"}
                {crew === "solo" && needsStand(shot, crew) && " · Cần chỗ kê máy"}
              </p>
              <ShotHow shots={shots} shot={shot} crew={crew} howFirst />
              <CompositionNote key={shot.id} id={shot.layout} note={shot.composition} />
              <button type="button" aria-pressed={guides} onClick={onGuides} className={`${focus} mt-2 min-h-11 cursor-pointer rounded-lg border-2 border-plum px-4 text-sm font-medium text-plum aria-pressed:bg-plum aria-pressed:text-white`}>
                Đường bố cục
              </button>
            </div>
            <div className="border-t border-muted/30 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <button type="button" onClick={markAndGo} className={`${focus} h-14 w-full cursor-pointer rounded-lg bg-gold text-lg font-semibold`}>
                {done.has(shot.id) ? "Sang cảnh kế" : "Đã quay, sang cảnh kế"}
              </button>
              <div className="mt-1 flex justify-between">
                <button type="button" disabled={at === 0} onClick={() => step(-1)} className={plain}>
                  Cảnh trước
                </button>
                <button type="button" disabled={!after} onClick={() => after && onShow(after)} className={plain}>
                  Bỏ qua
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
