"use client";

import { useEffect, useState } from "react";
import { searchPhotos, type Photo } from "@/lib/places/photos";

export function ReferencePhotos({ query }: { query: string }) {
  const [found, setFound] = useState<{ query: string; photos: Photo[] } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    searchPhotos(query, controller.signal)
      .then((photos) => setFound({ query, photos }))
      // Ảnh chỉ để tham khảo: lỗi thì ẩn, không chặn gợi ý.
      .catch(() => {});
    return () => controller.abort();
  }, [query]);

  if (found?.query !== query || !found.photos.length) return null;

  return (
    <section aria-labelledby="photos-title" className="mt-10">
      <h3 id="photos-title" className="font-display text-xl font-extrabold">Ảnh tham khảo địa điểm</h3>
      <p className="mt-1 text-sm text-muted">
        Ảnh từ Wikimedia Commons tìm theo tên, có thể không đúng nơi. Không minh họa từng góc quay.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {found.photos.map((photo) => (
          <figure key={photo.page} className="min-w-0">
            <a href={photo.page} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element -- ảnh ngoài, Wikimedia đã thu nhỏ sẵn */}
              <img src={photo.src} alt={photo.title} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
            </a>
            <figcaption className="mt-1 text-xs break-words text-muted">
              {photo.author} ·{" "}
              {photo.licenseUrl ? (
                <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{photo.license}</a>
              ) : (
                photo.license
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
