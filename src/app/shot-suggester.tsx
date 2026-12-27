"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Place } from "@/lib/places/search";
import type { PlaceType } from "@/lib/shots/detect";
import { LABELS, suggestShots, type Group, type Suggestion } from "@/lib/shots/suggestions";
import { PlaceSearch } from "./place-search";
import { ReferencePhotos } from "./reference-photos";
import { readType, saveType, useDoneShots } from "./use-done-shots";
import { ShotFrame } from "./shot-frame";
import { CompositionNote, ThirdsGrid } from "./composition-guide";

type Result = Suggestion & { location: string; photoQuery: string | null };

const FILTERS: [Group | "all", string][] = [["all", "Tất cả"], ["intro", "Giới thiệu"], ["wide", "Toàn"], ["medium", "Trung"], ["close", "Cận"], ["special", "Đặc biệt"]];
const badge = "absolute top-2 rounded-full bg-ink px-2 py-0.5 text-xs font-semibold text-white";
const chip = "rounded-full border-2 border-pencil px-3 py-1.5 text-sm font-medium aria-pressed:bg-ink aria-pressed:border-ink aria-pressed:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pencil";

export function ShotSuggester() {
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const [filter, setFilter] = useState<Group | "all">("all");
  const [grid, setGrid] = useState(false);
  const { done, toggle } = useDoneShots(result?.location ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  function show(name: string, type?: PlaceType | null, photoQuery: string | null = null) {
    setError("");
    setFilter("all");
    setResult({ location: name, photoQuery, ...suggestShots(name, readType(name) === undefined ? type : readType(name)) });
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

  const shots = result?.shots.filter((shot) => filter === "all" || shot.group === filter) ?? [];

  return (
    <main className="flex-1">
      <header className="relative bg-pencil pb-6 pt-8 text-white">
        <div className="mx-auto max-w-5xl px-4">
          <h1 className="text-2xl font-bold text-balance sm:text-3xl">Gợi ý góc quay</h1>
          <form onSubmit={handleSubmit} noValidate className="mt-5 max-w-2xl">
            <label htmlFor="location" className="block text-sm font-medium">
              Địa điểm quay
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start">
              <PlaceSearch
                value={location}
                onChange={(value) => {
                  setLocation(value);
                  setError("");
                }}
                onPick={handlePick}
                inputRef={inputRef}
                error={error}
              />
              <button
                type="submit"
                className="h-12 rounded-md bg-ink px-5 font-semibold text-white hover:bg-black focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Gợi ý góc quay
              </button>
            </div>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <p role="status" className="sr-only">
          {result ? `Có ${shots.length} gợi ý ${result.placeType ? "" : "chung "}cho ${result.location}` : ""}
        </p>
        {result ? (
          <section>
            <h2 className="text-lg font-bold break-words">{result.location}</h2>
            <fieldset className="mt-3">
              <legend className="text-sm font-medium">Loại địa điểm</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {[...(Object.entries(LABELS) as [PlaceType, string][]), [null, "Chung"] as const].map(([type, label]) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={result.placeType === type}
                    onClick={() => {
                      saveType(result.location, type);
                      setResult({ ...result, ...suggestShots(result.location, type) });
                    }}
                    className={chip}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            {!result.placeType && (
              <p className="mt-3 rounded-md border-2 border-pencil bg-wash px-3 py-2 font-medium">
                Chưa nhận ra loại địa điểm, đây là gợi ý chung. Bạn chọn loại ở trên nhé.
              </p>
            )}
            <p className="mt-3 text-sm text-muted">
              Dữ liệu mẫu, chưa phải gợi ý riêng cho địa điểm này. Hình vẽ minh họa, không phải ảnh của địa điểm.
            </p>
            <h3 className="mt-6 text-xl font-bold">Câu chuyện 9 shot: {result.story}</h3>
            <p className="mt-1 font-medium">
              Đã quay {result.shots.filter((shot) => done.has(shot.id)).length}/{result.shots.length} · Tổng khoảng{" "}
              {result.shots.reduce((sum, shot) => sum + shot.seconds, 0)} giây
            </p>
            <p className="text-sm text-muted">Quay và dựng theo số cảnh. Dấu “Đã quay” được lưu trên máy này.</p>
            <div role="group" aria-label="Lọc gợi ý" className="mt-4 flex flex-wrap gap-2">
              {FILTERS.map(([value, label]) => (
                <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={chip}>
                  {label}
                </button>
              ))}
            </div>
            <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)} className={`${chip} mt-3`}>
              Hiện lưới một phần ba
            </button>
            <ol className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {shots.map((shot) => (
                <li key={shot.id}>
                  <div className="relative overflow-hidden rounded-md border-2 border-pencil">
                    <ShotFrame id={shot.id} />
                    {grid && <ThirdsGrid />}
                    {/* Số cảnh giữ theo thứ tự quay, kể cả khi đang lọc. */}
                    <span className={`${badge} left-2`}>Cảnh {result.shots.indexOf(shot) + 1}</span>
                    <span className={`${badge} right-2`}>{shot.seconds} giây</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold">{shot.title}</h3>
                  <dl className="mt-1">
                    <dt className="mt-2 text-xs font-bold text-pencil">Quay gì</dt>
                    <dd>{shot.what}</dd>
                    <dt className="mt-2 text-xs font-bold text-pencil">Cách quay</dt>
                    <dd>{shot.how}</dd>
                  </dl>
                  <p className="mt-2 text-sm text-muted">
                    {shot.size} · {shot.angle}
                  </p>
                  <CompositionNote id={shot.layout} note={shot.composition} />
                  <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 rounded-md border-2 border-pencil px-3 font-semibold has-checked:border-ink has-checked:bg-ink has-checked:text-white">
                    <input type="checkbox" checked={done.has(shot.id)} onChange={() => toggle(shot.id)} className="size-5 accent-pencil" />
                    Đã quay<span className="sr-only"> cảnh {result.shots.indexOf(shot) + 1}</span>
                  </label>
                </li>
              ))}
            </ol>
            {result.photoQuery && <ReferencePhotos query={result.photoQuery} />}
          </section>
        ) : (
          <p className="text-muted">Tìm nơi bạn sắp quay để nhận câu chuyện 9 shot, ví dụ “Chợ Bến Thành” hoặc “bãi biển”.</p>
        )}
      </div>
    </main>
  );
}
