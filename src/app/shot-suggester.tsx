"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { flushSync } from "react-dom";
import type { Place } from "@/lib/places/search";
import type { PlaceType } from "@/lib/shots/detect";
import { sections } from "@/lib/shots/order";
import { LABELS, suggestShots, type Shot, type ShotId, type Suggestion } from "@/lib/shots/suggestions";
import { needsStand } from "@/lib/shots/shooting";
import { defaultShot, GROUP_BG } from "@/lib/shots/view";
import { Choice } from "./choice";
import { CompositionOverlay } from "./composition-guide";
import { OptionsSheet } from "./options-sheet";
import { PlaceSearch } from "./place-search";
import { PrintSheet } from "./print-sheet";
import { ReferencePhotos } from "./reference-photos";
import { ShotDetail } from "./shot-detail";
import { ShootMode } from "./shoot-mode";
import { ShotFrame } from "./shot-frame";
import { useCrew } from "./use-crew";
import { useOrder } from "./use-order";
import { readType, saveType, useDoneShots } from "./use-done-shots";

type Result = Suggestion & { location: string; photoQuery: string | null; picked: boolean };

const PRINT_HINT = "Không thấy gì thì mở trang bằng Safari hoặc Chrome.";
const WIDE = "(min-width: 64rem)";
function watchWide(onChange: () => void) {
  const media = window.matchMedia?.(WIDE);
  media?.addEventListener("change", onChange);
  return () => media?.removeEventListener("change", onChange);
}
const isWide = () => window.matchMedia?.(WIDE).matches ?? false;

export function ShotSuggester() {
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [selectedId, setSelectedId] = useState<ShotId | null>(null);
  const [guides, setGuides] = useState(false);
  const [shooting, setShooting] = useState(false);
  const [returned, setReturned] = useState(0);
  const [printing, setPrinting] = useState(false);
  const opened = useRef(false);
  const closing = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const [crew, setCrew] = useCrew();
  const [order, setOrder] = useOrder();
  const { done, toggle } = useDoneShots(result?.location ?? "");
  const wide = useSyncExternalStore(watchWide, isWide, () => false);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionsRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rows = useRef(new Map<ShotId, HTMLLIElement>());
  const [jump, setJump] = useState<{ id: ShotId; focus: boolean } | null>(null);

  const groups = result ? sections(result.shots, order) : [];
  const ordered = groups.flatMap((group) => group.shots);
  const selected = ordered.find((shot) => shot.id === selectedId);
  if (result && wide && !selected) setSelectedId(defaultShot(ordered, done));

  useLayoutEffect(() => {
    if (!jump) return;
    rows.current.get(jump.id)?.scrollIntoView?.({ block: isWide() ? "nearest" : "start" });
    if (jump.focus) headingRef.current?.focus();
  }, [jump]);

  useEffect(() => {
    const closed = () => {
      if (!opened.current) return;
      opened.current = false;
      setShooting(false);
      setReturned((count) => count + 1);
    };
    window.addEventListener("popstate", closed);
    return () => window.removeEventListener("popstate", closed);
  }, []);

  useEffect(() => {
    if (!returned) return;
    const frame = requestAnimationFrame(() => {
      const button = listRef.current?.querySelector<HTMLButtonElement>('button[aria-current="true"]');
      button?.closest("li")?.scrollIntoView?.({ block: isWide() ? "nearest" : "start" });
      button?.focus({ preventScroll: true });
      window.history.scrollRestoration = "auto";
    });
    return () => cancelAnimationFrame(frame);
  }, [returned]);

  function startShooting() {
    if (!result) return;
    setSelectedId(defaultShot(sections(result.shots, order).flatMap((group) => group.shots), done));
    window.history.scrollRestoration = "manual";
    window.history.pushState({ ...window.history.state, shooting: true }, "");
    opened.current = true;
    closing.current = false;
    setShooting(true);
  }

  function stopShooting() {
    if (closing.current || !opened.current) return;
    closing.current = true;
    if (window.history.state?.shooting) window.history.back();
    else {
      opened.current = false;
      setShooting(false);
      setReturned((count) => count + 1);
    }
  }

  function reset(next: Result) {
    setSelectedId(null);
    setPrinting(false);
    setResult(next);
  }

  function show(name: string, type?: PlaceType | null, photoQuery: string | null = null) {
    setError("");
    const saved = readType(name);
    reset({ location: name, photoQuery, picked: saved !== undefined, ...suggestShots(name, saved === undefined ? type : saved) });
    if (window.matchMedia?.("(pointer: coarse)").matches) inputRef.current?.blur();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = location.trim();
    if (!value) {
      setError("Nhập địa điểm quay");
      inputRef.current?.focus();
      return;
    }
    if (value === result?.location) {
      setError("");
      if (window.matchMedia?.("(pointer: coarse)").matches) inputRef.current?.blur();
      return;
    }
    show(value);
  }

  function handlePick(place: Place) {
    setLocation(place.name);
    show(place.name, place.type, place.name);
  }

  function changeType(value: string) {
    if (!result) return;
    const type = value === "general" ? null : (value as PlaceType);
    saveType(result.location, type);
    reset({ ...result, picked: true, ...suggestShots(result.location, type) });
  }

  function savePdf() {
    flushSync(() => setPrinting(true));
    window.print();
  }

  function select(shot: Shot, keyboard: boolean) {
    if (!wide && shot.id === selectedId) {
      setSelectedId(null);
      return;
    }
    setSelectedId(shot.id);
    setJump({ id: shot.id, focus: keyboard && wide });
  }

  function closeOptions() {
    setChoosing(false);
    optionsRef.current?.focus();
  }

  const shotCount = result?.shots.filter((shot) => done.has(shot.id)).length ?? 0;
  const number = (shot: Shot) => result!.shots.indexOf(shot) + 1;
  const detail = selected && (
    <ShotDetail
      key={`${result!.location}-${selected.id}`}
      shots={result!.shots}
      shot={selected}
      crew={crew}
      number={number(selected)}
      guides={guides}
      headingRef={headingRef}
    />
  );

  function row(shot: Shot) {
    const current = shot === selected;
    return (
      <li
        key={shot.id}
        ref={(node) => {
          if (node) rows.current.set(shot.id, node);
          else rows.current.delete(shot.id);
        }}
        className={`scroll-mt-2 rounded-xl bg-white p-2 ${current ? "ring-2 ring-plum" : ""}`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-current={current || undefined}
            aria-expanded={wide ? undefined : current}
            onClick={(event) => select(shot, event.detail === 0)}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg text-left focus-visible:outline-3 focus-visible:outline-plum"
          >
            <span className={`${GROUP_BG[shot.group]} flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold`}>{number(shot)}</span>
            <span className="sr-only">. </span>
            <span className={`relative block w-19 shrink-0 max-[359px]:w-16 overflow-hidden rounded-md ${current ? "max-lg:hidden" : ""}`}>
              <ShotFrame id={shot.id} />
              {guides && <CompositionOverlay shot={shot} thumbnail />}
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] leading-snug font-semibold">{shot.title}</span>
              <span className="block text-[13px] text-muted">
                {shot.size} · <span className="whitespace-nowrap">{shot.seconds} giây</span>
                {crew === "solo" && needsStand(shot, crew) && <span className="ml-1.5 rounded bg-gold/40 px-1 whitespace-nowrap text-ink">Kê máy</span>}
              </span>
            </span>
          </button>
          <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
            <input
              type="checkbox"
              aria-label={`Đã quay cảnh ${number(shot)}`}
              checked={done.has(shot.id)}
              onChange={() => toggle(shot.id)}
              className="peer size-7 cursor-pointer appearance-none rounded-full border-2 border-muted/60 checked:border-plum checked:bg-plum focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum"
            />
            <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute hidden size-4 peer-checked:block">
              <path d="M2 6.5l2.5 2.5L10 3.5" />
            </svg>
          </label>
        </div>
        {!wide && current && <div className="mt-3">{detail}</div>}
      </li>
    );
  }

  return (
    <>
      <main className={`flex-1 ${result ? "max-lg:pb-24" : ""} ${printing ? "print:hidden" : ""}`}>
        <header className="bg-plum pt-4 pb-4 text-white">
          <div className="mx-auto max-w-7xl px-4">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 lg:flex-row lg:items-start lg:gap-4">
              <h1 className={`font-display text-xl font-extrabold lg:leading-12 ${result ? "max-lg:sr-only" : ""}`}>Gợi ý góc quay</h1>
              <label htmlFor="location" className="sr-only">
                Địa điểm quay
              </label>
              <PlaceSearch
                value={location}
                onChange={(value) => {
                  setLocation(value);
                  setError("");
                }}
                onPick={handlePick}
                inputRef={inputRef}
                error={error}
                sent={result?.location}
              />
              {!result && (
                <button
                  type="submit"
                  className="h-12 cursor-pointer rounded-lg bg-gold px-4 font-semibold whitespace-nowrap text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Gợi ý góc quay
                </button>
              )}
            </form>

            {result && (
              <>
                <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
                  <div className="min-w-0">
                    <p className="font-display text-2xl font-extrabold text-balance">{result.story}</p>
                    <h2 className="sr-only">{result.location}</h2>
                    <p className="text-sm text-white/80">
                      Đã quay {shotCount}/{result.shots.length} · khoảng {result.shots.reduce((sum, shot) => sum + shot.seconds, 0)} giây
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Loại địa điểm"
                      value={result.placeType ?? "general"}
                      onChange={(event) => changeType(event.target.value)}
                      className="h-11 cursor-pointer rounded-full border border-white/50 bg-plum px-3 text-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold max-w-40 min-w-0"
                    >
                      {Object.entries(LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                      <option value="general">Chung</option>
                    </select>
                    <button ref={optionsRef} type="button" onClick={() => setChoosing(true)} className="h-11 cursor-pointer rounded-full border border-white/50 bg-plum px-3 text-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold">
                      Tùy chọn
                    </button>
                    {wide && (
                      <button type="button" onClick={savePdf} className="h-11 cursor-pointer rounded-full border border-white/50 bg-plum px-3 text-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold">
                        Lưu PDF
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={startShooting}
                      className="cursor-pointer rounded-xl bg-gold font-bold text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum max-lg:fixed max-lg:inset-x-4 max-lg:bottom-[max(1rem,env(safe-area-inset-bottom))] max-lg:z-20 max-lg:h-13 max-lg:text-lg max-lg:shadow-lg lg:h-12 lg:px-6"
                    >
                      Bắt đầu quay
                    </button>
                  </div>
                </div>
                {wide && printing && <p className="mt-2 text-sm text-white/80">{PRINT_HINT}</p>}
                <div aria-hidden="true" className="mt-3 flex gap-1">
                  {result.shots.map((shot) => (
                    <span key={shot.id} data-done={done.has(shot.id)} className="h-1.5 flex-1 rounded-full bg-white/20 data-[done=true]:bg-gold" />
                  ))}
                </div>
              </>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-4">
          <p role="status" className="sr-only">
            {result ? `Có ${result.shots.length} gợi ý ${result.placeType ? "" : "chung "}cho ${result.location}` : ""}
          </p>
          {result ? (
            <section aria-label="Câu chuyện 9 shot">
              {!result.placeType && !result.picked && (
                <p className="mb-3 rounded-lg border-2 border-plum bg-white px-3 py-2 font-medium">
                  Chưa nhận ra loại địa điểm, đây là gợi ý chung. Bạn chọn loại ở trên nhé.
                </p>
              )}
              <div className="lg:grid lg:grid-cols-[420px_minmax(0,1fr)] lg:items-start lg:gap-8">
                <div ref={listRef} className="flex flex-col gap-2">
                  <div className="mb-1">
                    <Choice name="order" legend="Thứ tự quay" options={[["video", "Theo video"], ["easy", "Đỡ mất công"]]} value={order} onChange={setOrder} />
                  </div>
                  {groups.map((group) => (
                    <div key={group.title ?? "video"} className="flex flex-col gap-2">
                      {group.title && <h3 className="mt-2 font-semibold text-plum">{group.title}</h3>}
                      <ol aria-label={group.title ?? "Danh sách cảnh"} className="flex flex-col gap-2">
                        {group.shots.map(row)}
                      </ol>
                    </div>
                  ))}
                </div>
                {wide && <div key={selected?.id} className="sticky top-4 max-h-[calc(100dvh-2rem)] overflow-y-auto p-1">{detail}</div>}
              </div>
              {result.photoQuery && <ReferencePhotos query={result.photoQuery} />}
              <p className="mt-6 text-sm text-muted">
                Dữ liệu mẫu, chưa phải gợi ý riêng cho địa điểm này. Hình vẽ minh họa, không phải ảnh của địa điểm. Quay và dựng theo số cảnh. Dấu “Đã quay” được lưu trên máy này.
              </p>
              {choosing && (
                <OptionsSheet crew={crew} onCrew={setCrew} guides={guides} onGuides={() => setGuides(!guides)} onClose={closeOptions}>
                  {!wide && (
                    <>
                      <button type="button" onClick={savePdf} className="mt-4 h-12 w-full cursor-pointer rounded-lg border-2 border-plum font-semibold text-plum focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-plum">
                        Lưu PDF
                      </button>
                      {printing && <p className="mt-2 text-sm text-muted">{PRINT_HINT}</p>}
                    </>
                  )}
                </OptionsSheet>
              )}
              {shooting && selected && (
                <ShootMode
                  shots={result.shots}
                  order={ordered}
                  currentId={selected.id}
                  done={done}
                  crew={crew}
                  guides={guides}
                  onGuides={() => setGuides(!guides)}
                  onShow={setSelectedId}
                  onMark={toggle}
                  onClose={stopShooting}
                />
              )}
            </section>
          ) : (
            <p className="text-muted">Tìm nơi bạn sắp quay để nhận câu chuyện 9 shot, ví dụ “Chợ Bến Thành” hoặc “bãi biển”.</p>
          )}
          <p className="mt-4 text-xs text-muted">
            Dữ liệu địa điểm ©{" "}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
              OpenStreetMap
            </a>
          </p>
        </div>
      </main>
      {printing && result && (
        <PrintSheet location={result.location} story={result.story} shots={result.shots} groups={groups} crew={crew} guides={guides} />
      )}
    </>
  );
}
