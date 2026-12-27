"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { loadPlaceIndex, type PlaceIndex } from "@/lib/places/local";
import { createPlaceSearch, type Place } from "@/lib/places/search";
import { LABELS } from "@/lib/shots/suggestions";

const TIMEOUT_MS = 10_000;

type Props = {
  value: string;
  onChange: (value: string) => void;
  onPick: (place: Place) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  error: string;
  sent?: string;
};

export function PlaceSearch({ value, onChange, onPick, inputRef, error, sent }: Props) {
  const [searchPlaces] = useState(createPlaceSearch);
  const [found, setFound] = useState<{ query: string; places: Place[]; failed: boolean } | null>(null);
  const [searching, setSearching] = useState(false);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const request = useRef<AbortController>(null);

  const [index, setIndex] = useState<PlaceIndex | null>(null);
  const [listFailed, setListFailed] = useState(false);
  const wanted = value.trim();
  const current = found?.query === wanted ? found : null;
  const local = useMemo(() => (index && wanted !== sent ? index.search(wanted) : []), [index, wanted, sent]);
  const listed = useMemo(() => {
    const extra = current?.places.filter((found) => !local.some((known) => known.name === found.name && found.area.startsWith(known.area)));
    return [...local, ...(extra ?? [])];
  }, [current, local]);
  const places = open ? listed : [];
  const mapRow = open && (!current || current.failed) && !searching && local.length > 0 ? places.length : -1;
  const rows = mapRow < 0 ? places.length : places.length + 1;
  const idle = wanted.length >= 3 && wanted !== sent && !searching;
  const unlisted = idle && !current && !local.length && (index !== null || listFailed);
  const retryable = idle && current?.failed;

  function loadIndex() {
    loadPlaceIndex().then(setIndex, () => setListFailed(true));
  }

  useEffect(() => () => request.current?.abort(), []);

  function cancel() {
    request.current?.abort();
    request.current = null;
    setSearching(false);
  }

  async function search() {
    inputRef.current?.focus();
    cancel();
    setActive(-1);
    setFound(null);
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
    setSearching(true);
    setOpen(true);
    let result: { places: Place[]; failed: boolean };
    try {
      result = { places: await searchPlaces(wanted, controller.signal), failed: false };
    } catch {
      result = { places: [], failed: true };
    }
    clearTimeout(timeout);
    if (request.current !== controller) return;
    setFound({ query: wanted, ...result });
    setSearching(false);
  }

  function pick(place: Place) {
    setFound(null);
    setOpen(false);
    onPick(place);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) {
      if (event.key === "Enter") event.preventDefault();
      return;
    }
    if (event.key === "Escape") setOpen(false);
    if (event.key === "Enter") {
      if (active === mapRow && mapRow >= 0) {
        event.preventDefault();
        search();
        return;
      }
      const place = places[active] ?? (current?.places.length ? places[0] : undefined);
      if (place) {
        event.preventDefault();
        pick(place);
      } else if (wanted.length >= 3 && wanted !== sent && !current) {
        event.preventDefault();
        if (!searching) search();
      } else {
        cancel();
        setOpen(false);
      }
      return;
    }
    if (!rows || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    setActive((i) => (i < 0 && step < 0 ? rows - 1 : (i + step + rows) % rows));
  }

  const note = (className: string) => (
    <p id="location-note" onMouseDown={(event) => event.preventDefault()} className={className}>
      Khi bạn tìm địa điểm, chữ đã gõ được gửi tới Nominatim. Dữ liệu ©{" "}
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
        OpenStreetMap
      </a>
      .
    </p>
  );

  return (
    <div className="relative min-w-0 lg:max-w-xl lg:flex-1">
      <div className="relative flex">
        <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted">
          <circle cx="8" cy="8" r="5.5" />
          <path d="M12 12l4 4" />
        </svg>
        <input
          ref={inputRef}
          id="location"
          role="combobox"
          aria-expanded={rows > 0}
          aria-controls="place-options"
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 && active < rows ? `place-${active}` : undefined}
          value={value}
          onChange={(event) => {
            cancel();
            setActive(-1);
            setOpen(true);
            loadIndex();
            onChange(event.target.value);
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => setOpen(false)}
          onFocus={() => {
            setOpen(true);
            loadIndex();
          }}
          maxLength={100}
          placeholder="Ví dụ: Chợ Bến Thành"
          autoComplete="off"
          enterKeyHint="search"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "location-error location-note" : "location-note"}
          className="h-12 min-w-0 flex-1 rounded-lg bg-white pr-3 pl-10 text-base text-ink placeholder:text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
      </div>
      <div className={`absolute inset-x-0 top-13 z-30 ${rows > 0 ? "overflow-hidden rounded-lg border-2 border-plum bg-white" : ""}`}>
        <ul
          id="place-options"
          role="listbox"
          aria-label="Địa điểm gợi ý"
          hidden={!rows}
          className="text-ink"
        >
          {places.map((place, i) => (
            <li
              key={`${place.name}|${place.area}`}
              id={`place-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(place)}
              className="cursor-pointer px-3 py-2 break-words aria-selected:bg-ground hover:bg-ground"
            >
              <span className="block font-medium">{place.name}</span>
              <span className="block text-sm text-muted">
                {[place.type && LABELS[place.type], place.area].filter(Boolean).join(" · ")}
              </span>
            </li>
          ))}
          {mapRow >= 0 && (
            <li
              id={`place-${mapRow}`}
              role="option"
              aria-selected={mapRow === active}
              onMouseDown={(event) => event.preventDefault()}
              onClick={search}
              className="min-h-11 cursor-pointer border-t border-plum/30 px-3 py-2 font-semibold break-words text-plum aria-selected:bg-ground hover:bg-ground"
            >
              Tìm “{wanted}” trên bản đồ
            </li>
          )}
        </ul>
      {rows > 0 && note("border-t border-plum/30 bg-ground px-3 py-1.5 text-xs text-muted")}
      </div>
      {error && (
        <p id="location-error" role="alert" className="mt-2 inline-block rounded bg-white px-2 py-1 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
      {searching && <p className="mt-2 text-sm">Đang tìm…</p>}
      {current && !current.places.length && wanted !== sent && (
        <p role="status" className="mt-2 text-sm">
          {current.failed ? "Không tìm được địa điểm lúc này." : "Không thấy địa điểm nào."} {sent === undefined ? "Bạn vẫn có thể bấm “Gợi ý góc quay”." : "Bấm Enter để xem gợi ý theo chữ đã gõ."}
        </p>
      )}
      {(unlisted || retryable) && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          {unlisted && <p role="status">Chưa có trong danh sách.</p>}
          <button
            type="button"
            onClick={search}
            className="min-h-11 cursor-pointer rounded-lg border border-white/70 px-3 font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Tìm địa điểm
          </button>
        </div>
      )}
      {rows === 0 && note(unlisted || retryable ? "mt-1 text-xs text-white/80" : "sr-only")}
    </div>
  );
}
