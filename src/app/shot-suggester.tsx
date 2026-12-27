"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { flushSync } from "react-dom";
import type { Place } from "@/lib/places/search";
import type { PlaceType } from "@/lib/shots/detect";
import { sections, type ShootOrder } from "@/lib/shots/order";
import { LABELS, suggestShots, type Shot, type ShotId, type Suggestion } from "@/lib/shots/suggestions";
import { needsStand, type Crew } from "@/lib/shots/shooting";
import { defaultShot, visibleShots, type Filter } from "@/lib/shots/view";
import { CompositionOverlay } from "./composition-guide";
import { PlaceSearch } from "./place-search";
import { PrintSheet } from "./print-sheet";
import { ReferencePhotos } from "./reference-photos";
import { ShotDetail } from "./shot-detail";
import { ShootMode } from "./shoot-mode";
import { ShotFrame } from "./shot-frame";
import { StoryStrip } from "./story-strip";
import { useCrew } from "./use-crew";
import { useOrder } from "./use-order";
import { readType, saveType, useDoneShots } from "./use-done-shots";

type Result = Suggestion & { location: string; photoQuery: string | null; picked: boolean };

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
  const [filter, setFilter] = useState<Filter>("all");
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
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rows = useRef(new Map<ShotId, HTMLLIElement>());
  const [jump, setJump] = useState<{ id: ShotId; focus: boolean } | null>(null);

  const groups = result ? sections(result.shots, order) : [];
  const ordered = groups.flatMap((group) => group.shots);
  const shots = visibleShots(ordered, filter);
  const selected = shots.find((shot) => shot.id === selectedId);
  if (result && !selected) setSelectedId(defaultShot(shots, done));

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
    setFilter("all");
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
    setFilter("all");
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
    if (filter !== "all" && shot.group !== filter) setFilter("all");
    setSelectedId(shot.id);
    setJump({ id: shot.id, focus: keyboard && wide });
  }

  function changeFilter(next: Filter) {
    setFilter(next);
    if (next !== "all") setSelectedId(visibleShots(ordered, next)[0].id);
  }

  const number = (shot: Shot) => result!.shots.indexOf(shot) + 1;
  const detail = selected && (
    <ShotDetail
      key={`${result!.location}-${selected.id}`}
      shots={result!.shots}
      shot={selected}
      crew={crew}
      number={number(selected)}
      done={done.has(selected.id)}
      guides={guides}
      headingRef={headingRef}
      onGuides={() => setGuides(!guides)}
      onToggle={() => toggle(selected.id)}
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
            onClick={(event) => select(shot, event.detail === 0)}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg text-left focus-visible:outline-3 focus-visible:outline-plum"
          >
            <span className={`relative block w-24 shrink-0 overflow-hidden rounded-md sm:w-26 ${current ? "max-lg:hidden" : ""}`}>
              <ShotFrame id={shot.id} />
              {guides && <CompositionOverlay shot={shot} thumbnail />}
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">
                {number(shot)}. {shot.title}
              </span>
              <span className="block text-[13px] text-ink/80">
                {shot.size} · {shot.angle} · <span className="whitespace-nowrap">{shot.seconds} giây</span>
                {crew === "solo" && needsStand(shot, crew) && <span className="whitespace-nowrap"> · Cần chỗ kê máy</span>}
              </span>
            </span>
          </button>
          <label className="flex min-h-11 min-w-14 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg text-xs text-muted">
            <input type="checkbox" checked={done.has(shot.id)} onChange={() => toggle(shot.id)} className="size-6 accent-plum" />
            <span>
              Đã quay<span className="sr-only"> cảnh {number(shot)}</span>
            </span>
          </label>
        </div>
        {!wide && current && <div className="mt-3">{detail}</div>}
      </li>
    );
  }

  return (
    <>
      <main className={`flex-1 ${printing ? "print:hidden" : ""}`}>
        <header className="bg-plum pt-4 pb-5 text-white">
          <div className="mx-auto max-w-7xl px-4">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 lg:flex-row lg:items-start lg:gap-4">
              <h1 className={`font-display text-xl font-extrabold lg:leading-12 ${result ? "max-sm:sr-only" : ""}`}>Gợi ý góc quay</h1>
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
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="h-12 flex-1 cursor-pointer rounded-lg bg-gold px-4 font-semibold whitespace-nowrap text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white lg:flex-none"
                >
                  Gợi ý góc quay
                </button>
                {result && (
                  <select
                    aria-label="Loại địa điểm"
                    value={result.placeType ?? "general"}
                    onChange={(event) => changeType(event.target.value)}
                    className="h-12 min-w-0 flex-1 cursor-pointer rounded-lg border border-white/50 bg-plum px-2 text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white lg:flex-none"
                  >
                    {Object.entries(LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                    <option value="general">Chung</option>
                  </select>
                )}
              </div>
            </form>

            {result && (
              <>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4">
                  <div className="min-w-0">
                    <p className="font-display text-2xl font-extrabold text-balance">{result.story}</p>
                    <h2 className="text-sm break-words text-white/80">{result.location}</h2>
                  </div>
                  <p className="font-semibold text-gold">
                    Đã quay {result.shots.filter((shot) => done.has(shot.id)).length}/{result.shots.length} · Tổng khoảng{" "}
                    {result.shots.reduce((sum, shot) => sum + shot.seconds, 0)} giây
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={startShooting}
                    className="h-11 cursor-pointer rounded-lg bg-white px-5 font-semibold text-plum focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Bắt đầu quay
                  </button>
                  <button
                    type="button"
                    onClick={savePdf}
                    className="h-11 cursor-pointer rounded-lg border border-white/50 px-4 font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Lưu PDF
                  </button>
                  <fieldset className="flex rounded-lg border border-white/50 p-0.5">
                    <legend className="sr-only">Người quay</legend>
                    {(["solo", "duo"] as Crew[]).map((value) => (
                      <label key={value} className="flex min-h-9 cursor-pointer items-center rounded-md px-3 text-sm has-checked:bg-white has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-gold">
                        <input type="radio" name="crew" checked={crew === value} onChange={() => setCrew(value)} className="sr-only" />
                        {value === "solo" ? "Một mình" : "Có người quay giúp"}
                      </label>
                    ))}
                  </fieldset>
                  <fieldset className="flex rounded-lg border border-white/50 p-0.5">
                    <legend className="sr-only">Thứ tự quay</legend>
                    {(["video", "easy"] as ShootOrder[]).map((value) => (
                      <label key={value} className="flex min-h-9 cursor-pointer items-center rounded-md px-3 text-sm has-checked:bg-white has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-gold">
                        <input type="radio" name="order" checked={order === value} onChange={() => setOrder(value)} className="sr-only" />
                        {value === "video" ? "Theo video" : "Đỡ mất công"}
                      </label>
                    ))}
                  </fieldset>
                </div>
                <p className="mt-2 text-sm text-white/80">Bấm “Lưu PDF” mà không thấy gì thì mở trang bằng Safari hoặc Chrome.</p>
                {crew === "solo" && (
                  <p className="mt-2 text-sm text-white/80">
                    {result.shots.filter((shot) => needsStand(shot, crew)).length} cảnh cần chỗ kê máy. Ở nơi đông người, đừng để máy xa tầm mắt.
                  </p>
                )}
                <StoryStrip shots={result.shots} done={done} selected={selectedId} filter={filter} onSelect={(shot) => select(shot, false)} onFilter={changeFilter} />
              </>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-4">
          <p role="status" className="sr-only">
            {result ? `Có ${shots.length} gợi ý ${result.placeType ? "" : "chung "}cho ${result.location}` : ""}
          </p>
          {result ? (
            <section aria-label="Câu chuyện 9 shot">
              {!result.placeType && !result.picked && (
                <p className="mb-3 rounded-lg border-2 border-plum bg-white px-3 py-2 font-medium">
                  Chưa nhận ra loại địa điểm, đây là gợi ý chung. Bạn chọn loại ở trên nhé.
                </p>
              )}
              <p className="text-sm text-muted">
                Dữ liệu mẫu, chưa phải gợi ý riêng cho địa điểm này. Hình vẽ minh họa, không phải ảnh của địa điểm. Quay và dựng theo số cảnh. Dấu “Đã quay” được lưu trên máy này.
              </p>
              <div className="mt-4 lg:grid lg:grid-cols-[420px_minmax(0,1fr)] lg:items-start lg:gap-8">
                <div ref={listRef} className="flex flex-col gap-2">
                  {groups.map((group) => {
                    const rowsShown = visibleShots(group.shots, filter);
                    if (!rowsShown.length) return null;
                    return (
                      <div key={group.title ?? "video"} className="flex flex-col gap-2">
                        {group.title && <h3 className="mt-2 font-semibold text-plum">{group.title}</h3>}
                        <ol aria-label={group.title ?? "Danh sách cảnh"} className="flex flex-col gap-2">
                          {rowsShown.map(row)}
                        </ol>
                      </div>
                    );
                  })}
                </div>
                {wide && <div key={selected?.id} className="sticky top-4 max-h-[calc(100dvh-2rem)] overflow-y-auto p-1">{detail}</div>}
              </div>
              {result.photoQuery && <ReferencePhotos query={result.photoQuery} />}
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
        </div>
      </main>
      {printing && result && (
        <PrintSheet location={result.location} story={result.story} shots={result.shots} groups={groups} crew={crew} guides={guides} />
      )}
    </>
  );
}
