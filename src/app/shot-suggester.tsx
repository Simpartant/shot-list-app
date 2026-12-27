"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Place } from "@/lib/places/search";
import type { PlaceType } from "@/lib/shots/detect";
import { LABELS, suggestShots, type Shot, type ShotId, type Suggestion } from "@/lib/shots/suggestions";
import { defaultShot, visibleShots, type Filter } from "@/lib/shots/view";
import { ThirdsGrid } from "./composition-guide";
import { PlaceSearch } from "./place-search";
import { ReferencePhotos } from "./reference-photos";
import { ShotDetail } from "./shot-detail";
import { ShotFrame } from "./shot-frame";
import { StoryStrip } from "./story-strip";
import { readType, saveType, useDoneShots } from "./use-done-shots";

// picked: người dùng đã tự chọn loại, nên không báo "chưa nhận ra" nữa.
type Result = Suggestion & { location: string; photoQuery: string | null; picked: boolean };

// Cùng mốc với lớp `lg` của Tailwind.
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
  const [grid, setGrid] = useState(false);
  const { done, toggle } = useDoneShots(result?.location ?? "");
  const wide = useSyncExternalStore(watchWide, isWide, () => false);
  const inputRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rows = useRef(new Map<ShotId, HTMLLIElement>());
  // Chỉ cuộn và chuyển focus sau thao tác chọn cảnh, không làm khi mới có kết quả.
  // Mỗi lần bấm là một object mới, nên chọn lại cảnh đang chọn vẫn chạy ngay.
  const [jump, setJump] = useState<{ id: ShotId; focus: boolean } | null>(null);

  const shots = result ? visibleShots(result.shots, filter) : [];
  const selected = shots.find((shot) => shot.id === selectedId);
  // Chỉ chọn mặc định khi chưa có cảnh nào, để đánh dấu không làm nhảy cảnh.
  if (result && !selected) setSelectedId(defaultShot(shots, done));

  useLayoutEffect(() => {
    if (!jump) return;
    rows.current.get(jump.id)?.scrollIntoView?.({ block: isWide() ? "nearest" : "start" });
    if (jump.focus) headingRef.current?.focus();
  }, [jump]);

  function reset(next: Result) {
    setFilter("all");
    setSelectedId(null);
    setResult(next);
  }

  function show(name: string, type?: PlaceType | null, photoQuery: string | null = null) {
    setError("");
    const saved = readType(name);
    reset({ location: name, photoQuery, picked: saved !== undefined, ...suggestShots(name, saved === undefined ? type : saved) });
    // Cất bàn phím ảo để thấy kết quả.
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
    // Gửi lại đúng địa điểm đang xem thì giữ loại đã chọn và ảnh.
    if (value === result?.location) {
      setError("");
      if (window.matchMedia?.("(pointer: coarse)").matches) inputRef.current?.blur();
      return;
    }
    show(value);
  }

  function handlePick(place: Place) {
    setLocation(place.name);
    // Thêm tên khu vực vào truy vấn thì Commons thường không trả ảnh nào.
    show(place.name, place.type, place.name);
  }

  function changeType(value: string) {
    if (!result) return;
    const type = value === "general" ? null : (value as PlaceType);
    saveType(result.location, type);
    reset({ ...result, picked: true, ...suggestShots(result.location, type) });
  }

  function select(shot: Shot, keyboard: boolean) {
    if (filter !== "all" && shot.group !== filter) setFilter("all");
    setSelectedId(shot.id);
    setJump({ id: shot.id, focus: keyboard && wide });
  }

  function changeFilter(next: Filter) {
    setFilter(next);
    if (result && next !== "all") setSelectedId(visibleShots(result.shots, next)[0].id);
  }

  const number = (shot: Shot) => result!.shots.indexOf(shot) + 1;
  const detail = selected && (
    <ShotDetail
      key={`${result!.location}-${selected.id}`}
      shot={selected}
      number={number(selected)}
      done={done.has(selected.id)}
      grid={grid}
      headingRef={headingRef}
      onGrid={() => setGrid(!grid)}
      onToggle={() => toggle(selected.id)}
    />
  );

  return (
    <main className="flex-1">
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
              <ol aria-label="Danh sách cảnh" className="flex flex-col gap-2">
                {shots.map((shot) => {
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
                            {grid && <ThirdsGrid />}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold">
                              {number(shot)}. {shot.title}
                            </span>
                            <span className="block text-[13px] text-ink/80">
                              {shot.size} · {shot.angle} · <span className="whitespace-nowrap">{shot.seconds} giây</span>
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
                })}
              </ol>
              {wide && <div key={selected?.id} className="sticky top-4 max-h-[calc(100dvh-2rem)] overflow-y-auto p-1">{detail}</div>}
            </div>
            {result.photoQuery && <ReferencePhotos query={result.photoQuery} />}
          </section>
        ) : (
          <p className="text-muted">Tìm nơi bạn sắp quay để nhận câu chuyện 9 shot, ví dụ “Chợ Bến Thành” hoặc “bãi biển”.</p>
        )}
      </div>
    </main>
  );
}
