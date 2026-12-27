"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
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
  const [tooShort, setTooShort] = useState(false);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const request = useRef<AbortController>(null);

  const wanted = value.trim();
  const current = found?.query === wanted ? found : null;
  const places = open ? (current?.places ?? []) : [];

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
    setTooShort(wanted.length < 3);
    if (wanted.length < 3) return;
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
      if (places[active]) {
        event.preventDefault();
        pick(places[active]);
      } else {
        cancel();
        setOpen(false);
      }
      return;
    }
    if (!places.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    setActive((i) => (i < 0 && step < 0 ? places.length - 1 : (i + step + places.length) % places.length));
  }

  return (
    <div className="relative min-w-0 lg:max-w-xl lg:flex-1">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          id="location"
          role="combobox"
          aria-expanded={places.length > 0}
          aria-controls="place-options"
          aria-autocomplete="none"
          aria-activedescendant={places[active] ? `place-${active}` : undefined}
          value={value}
          onChange={(event) => {
            cancel();
            setTooShort(false);
            setActive(-1);
            setOpen(false);
            onChange(event.target.value);
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => setOpen(false)}
          onFocus={() => setOpen(true)}
          maxLength={100}
          placeholder="Ví dụ: Chợ Bến Thành"
          autoComplete="off"
          enterKeyHint="go"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "location-error location-note" : "location-note"}
          className="h-12 min-w-0 flex-1 rounded-lg bg-white px-3 text-base text-ink placeholder:text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
        <button
          type="button"
          onClick={search}
          disabled={searching}
          className="h-12 shrink-0 cursor-pointer rounded-lg border border-white/70 px-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60"
        >
          Tìm địa điểm
        </button>
      </div>
      <ul
        id="place-options"
        role="listbox"
        aria-label="Địa điểm gợi ý"
        hidden={!places.length}
        className="absolute inset-x-0 top-13 z-10 overflow-hidden rounded-lg border-2 border-plum bg-white text-ink"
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
      </ul>
      {error && (
        <p id="location-error" role="alert" className="mt-2 inline-block rounded bg-white px-2 py-1 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
      {tooShort && (
        <p role="status" className="mt-2 text-sm">
          Gõ ít nhất 3 ký tự để tìm địa điểm.
        </p>
      )}
      {searching && <p className="mt-2 text-sm">Đang tìm…</p>}
      {current && !current.places.length && wanted !== sent && (
        <p role="status" className="mt-2 text-sm">
          {current.failed ? "Không tìm được địa điểm lúc này." : "Không thấy địa điểm nào."} Bạn vẫn có thể bấm “Gợi ý góc quay”.
        </p>
      )}
      <p id="location-note" className="mt-1 text-xs text-white/80">
        Khi bấm Tìm địa điểm, chữ bạn gõ được gửi tới Nominatim. Dữ liệu ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
          OpenStreetMap
        </a>
        .
      </p>
    </div>
  );
}
