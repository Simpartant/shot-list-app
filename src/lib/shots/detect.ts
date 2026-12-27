export type PlaceType =
  | "cafe" | "beach" | "street" | "indoor" | "nature"
  | "market" | "temple" | "lake" | "landmark";

const KEYWORDS: Record<PlaceType, string[]> = {
  cafe: ["cà phê", "cafe", "café", "coffee"],
  beach: ["biển", "bãi biển", "bờ biển"],
  street: ["đường phố", "phố", "con đường", "ngõ", "hẻm", "vỉa hè"],
  indoor: ["trong nhà", "phòng khách", "phòng ngủ", "nhà bếp", "căn hộ", "studio"],
  nature: ["rừng", "núi", "ngọn đồi", "đồi chè", "công viên", "thác", "suối", "vườn"],
  market: ["chợ"],
  temple: ["chùa", "đền", "nhà thờ"],
  lake: ["hồ", "bờ hồ", "hồ nước"],
  landmark: ["tòa nhà", "bảo tàng", "cây cầu", "ngọn tháp"],
};

const ACCENT_REQUIRED = new Set(["chợ", "chùa", "đền", "hồ"]);

const tokenize = (text: string) =>
  text.normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

const stripMarks = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");

export function detectPlaceType(input: string): PlaceType | null {
  const words = tokenize(input);
  let found: PlaceType | null = null;
  let foundAt = words.length;

  for (const [type, keywords] of Object.entries(KEYWORDS) as [PlaceType, string[]][]) {
    for (const keyword of keywords) {
      const parts = tokenize(keyword);
      const at = words.findIndex((_, start) => {
        const window = words.slice(start, start + parts.length);
        const unaccented = !ACCENT_REQUIRED.has(keyword) && window.every((word) => word === stripMarks(word));
        const matches =
          window.length === parts.length &&
          parts.every((part, i) => window[i] === (unaccented ? stripMarks(part) : part));
        if (keyword === "hồ" && (words[start + 1] === "chí" || words[start - 1] === "đường")) return false;
        return matches && !(keyword === "phố" && stripMarks(words[start - 1] ?? "") === "thanh");
      });
      if (at !== -1 && at < foundAt) {
        found = type;
        foundAt = at;
      }
    }
  }

  return found;
}
