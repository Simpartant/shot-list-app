export type Photo = { src: string; page: string; title: string; author: string; license: string; licenseUrl: string | null };

type Page = {
  index: number;
  title: string;
  imageinfo?: {
    thumburl?: string;
    descriptionurl?: string;
    extmetadata?: Record<string, { value?: string } | undefined>;
  }[];
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

// Kết quả chỉ được React hiển thị dạng chữ, không chèn làm HTML.
const plain = (html = "") =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, code: string) => {
      if (code[0] !== "#") return ENTITIES[code] ?? all;
      const n = Number(code[1].toLowerCase() === "x" ? `0${code.slice(1)}` : code.slice(1));
      return n <= 0x10ffff ? String.fromCodePoint(n) : all;
    })
    .replace(/\s+/g, " ")
    .trim();

export function parsePhotos(data: unknown): Photo[] {
  const pages = Object.values((data as { query?: { pages?: Record<string, Page> } } | null)?.query?.pages ?? {});
  return pages
    .sort((a, b) => a.index - b.index)
    .flatMap(({ title, imageinfo }) => {
      const info = imageinfo?.[0];
      if (!info?.thumburl?.startsWith("https://") || !info.descriptionurl?.startsWith("https://")) return [];
      const licenseUrl = info.extmetadata?.LicenseUrl?.value;
      return [{
        licenseUrl: licenseUrl?.startsWith("http") ? licenseUrl : null,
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
