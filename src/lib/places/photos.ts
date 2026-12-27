export type Photo = { src: string; page: string; title: string; author: string; license: string };

type Page = {
  index: number;
  title: string;
  imageinfo?: {
    thumburl?: string;
    descriptionurl?: string;
    extmetadata?: Record<string, { value?: string } | undefined>;
  }[];
};

const plain = (html = "") => html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

export function parsePhotos(data: unknown): Photo[] {
  const pages = Object.values((data as { query?: { pages?: Record<string, Page> } } | null)?.query?.pages ?? {});
  return pages
    .sort((a, b) => a.index - b.index)
    .flatMap(({ title, imageinfo }) => {
      const info = imageinfo?.[0];
      if (!info?.thumburl?.startsWith("https://") || !info.descriptionurl?.startsWith("https://")) return [];
      return [{
        src: info.thumburl,
        page: info.descriptionurl,
        title: title.replace(/^File:|\.\w+$/g, ""),
        author: plain(info.extmetadata?.Artist?.value) || "Không rõ tác giả",
        license: plain(info.extmetadata?.LicenseShortName?.value) || "Xem giấy phép",
      }];
    });
}

export async function searchPhotos(query: string, signal: AbortSignal): Promise<Photo[]> {
  const params = new URLSearchParams({
    action: "query", format: "json", origin: "*",
    generator: "search", gsrsearch: `${query} filetype:bitmap`, gsrnamespace: "6", gsrlimit: "4",
    prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "500",
  });
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { signal });
  if (!response.ok) throw new Error(`Wikimedia ${response.status}`);
  return parsePhotos(await response.json());
}
