"use client";

import { useRef, useState, type FormEvent } from "react";
import { suggestShots, type Suggestion } from "@/lib/shots/suggestions";
import { ShotFrame } from "./shot-frame";

type Result = Suggestion & { location: string };

export function ShotSuggester() {
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = location.trim();
    if (!value) {
      setError("Nhập địa điểm quay");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setResult({ location: value, ...suggestShots(value) });
    // Cất bàn phím ảo để thấy kết quả.
    if (window.matchMedia?.("(pointer: coarse)").matches) inputRef.current?.blur();
  }

  return (
    <main className="flex-1">
      <header className="bg-pencil pb-6 pt-8 text-white">
        <div className="mx-auto max-w-5xl px-4">
          <h1 className="text-2xl font-bold text-balance sm:text-3xl">Gợi ý góc quay</h1>
          <form onSubmit={handleSubmit} noValidate className="mt-5 max-w-2xl">
            <label htmlFor="location" className="block text-sm font-medium">
              Địa điểm quay
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start">
              <div className="min-w-0 sm:flex-1">
                <input
                  ref={inputRef}
                  id="location"
                  value={location}
                  onChange={(event) => {
                    setLocation(event.target.value);
                    setError("");
                  }}
                  maxLength={100}
                  placeholder="Ví dụ: quán cà phê ở Đà Lạt"
                  autoComplete="off"
                  enterKeyHint="search"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "location-error" : undefined}
                  className="h-12 w-full rounded-md bg-white px-3 text-base text-ink placeholder:text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                />
                {error && (
                  <p id="location-error" role="alert" className="mt-2 inline-block rounded bg-white px-2 py-1 text-sm font-semibold text-danger">
                    {error}
                  </p>
                )}
              </div>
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
          {result ? `Có 5 gợi ý ${result.placeType ? "" : "chung "}cho ${result.location}` : ""}
        </p>
        {result ? (
          <section>
            <h2 className="text-lg font-bold break-words">{result.location}</h2>
            {result.placeLabel && <p className="mt-1 font-medium">Loại nhận ra: {result.placeLabel}</p>}
            {!result.placeType && (
              <p className="mt-2 rounded-md border-2 border-pencil bg-wash px-3 py-2 font-medium">
                Chưa nhận ra loại địa điểm, đây là gợi ý chung.
              </p>
            )}
            <p className="mt-2 text-sm text-muted">Dữ liệu mẫu, chưa phải gợi ý riêng cho địa điểm này. Khung hình chỉ minh họa cỡ cảnh và góc máy.</p>
            <ol className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {result.shots.map((shot) => (
                <li key={shot.title}>
                  <ShotFrame size={shot.size} angle={shot.angle} composition={shot.composition} />
                  <h3 className="mt-3 font-bold">{shot.title}</h3>
                  <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                    <dt className="text-muted">Cỡ cảnh</dt>
                    <dd className="font-medium">{shot.size}</dd>
                    <dt className="text-muted">Góc máy</dt>
                    <dd className="font-medium">{shot.angle}</dd>
                    <dt className="text-muted">Bố cục</dt>
                    <dd>{shot.composition}</dd>
                  </dl>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <p className="text-muted">Nhập nơi bạn sắp quay để xem 5 gợi ý, ví dụ “bãi biển” hoặc “hẻm nhỏ”.</p>
        )}
      </div>
    </main>
  );
}
