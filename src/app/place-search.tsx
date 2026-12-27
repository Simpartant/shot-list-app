"use client";

import { useEffect, useState, type KeyboardEvent, type RefObject } from "react";
import { searchPlaces, type Place } from "@/lib/places/search";
import { LABELS } from "@/lib/shots/suggestions";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onPick: (place: Place) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  error: string;
  /** Địa điểm vừa gửi: đã có kết quả thì thôi báo không tìm được. */
  sent?: string;
};

export function PlaceSearch({ value, onChange, onPick, inputRef, error, sent }: Props) {
  // Chỉ tìm khi người dùng đang gõ, không tìm lại sau khi đã chọn hoặc gửi.
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<{ query: string; places: Place[]; failed: boolean } | null>(null);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);

  const wanted = query.trim();
  const current = wanted.length >= 3 && found?.query === wanted ? found : null;
  const places = open ? (current?.places ?? []) : [];

  useEffect(() => {
    if (wanted.length < 3) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setFound({ query: wanted, places: await searchPlaces(wanted, controller.signal), failed: false });
      } catch {
        if (!controller.signal.aborted) setFound({ query: wanted, places: [], failed: true });
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [wanted]);

  function pick(place: Place) {
    setQuery("");
    setOpen(false);
    onPick(place);
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Enter lúc bộ gõ đang ghép chữ là để chốt chữ, không phải để gửi.
    if (event.nativeEvent.isComposing) {
      if (event.key === "Enter") event.preventDefault();
      return;
    }
    if (event.key === "Escape") setOpen(false);
    if (event.key === "Enter") {
      if (places[active]) {
        event.preventDefault();
        pick(places[active]);
      } else setOpen(false);
      return;
    }
    if (!places.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    setActive((i) => (i < 0 && step < 0 ? places.length - 1 : (i + step + places.length) % places.length));
  }

  return (
    <div className="relative min-w-0 lg:max-w-xl lg:flex-1">
      <input
        ref={inputRef}
        id="location"
        role="combobox"
        aria-expanded={places.length > 0}
        aria-controls="place-options"
        aria-autocomplete="list"
        aria-activedescendant={places[active] ? `place-${active}` : undefined}
        value={value}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(-1);
          setOpen(true);
          onChange(event.target.value);
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        maxLength={100}
        placeholder="Ví dụ: Chợ Bến Thành"
        autoComplete="off"
        enterKeyHint="search"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "location-error location-note" : "location-note"}
        className="h-12 w-full rounded-lg bg-white px-3 text-base text-ink placeholder:text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
      />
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
            // Giữ focus ở ô nhập để danh sách không đóng trước khi kịp chọn.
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
      {open && wanted.length >= 3 && !current && (
        <p className="mt-2 text-sm">
          Đang tìm…
        </p>
      )}
      {current && !current.places.length && wanted !== sent && (
        <p role="status" className="mt-2 text-sm">
          {current.failed ? "Không tìm được địa điểm lúc này." : "Không thấy địa điểm nào."} Bạn vẫn có thể bấm “Gợi ý góc quay”.
        </p>
      )}
      <p id="location-note" className="mt-1 text-xs text-white/80">
        Chữ bạn gõ được gửi tới Photon để tìm địa điểm. Dữ liệu ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
          OpenStreetMap
        </a>
        .
      </p>
    </div>
  );
}
