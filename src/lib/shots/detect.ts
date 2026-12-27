export type PlaceType = "cafe" | "beach" | "street" | "indoor" | "nature";

const KEYWORDS: Record<PlaceType, string[]> = {
  cafe: ["cà phê", "cafe", "café", "coffee"],
  beach: ["biển", "bãi biển", "bờ biển"],
  street: ["đường phố", "phố", "con đường", "ngõ", "hẻm", "vỉa hè"],
  indoor: ["trong nhà", "ở nhà", "phòng khách", "phòng ngủ", "nhà bếp", "căn hộ", "studio"],
  nature: ["rừng", "núi", "ngọn đồi", "đồi chè", "công viên", "thác", "suối", "bờ hồ", "hồ nước", "vườn"],
};

const tokenize = (text: string) =>
  text.normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

const stripMarks = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");

export function detectPlaceType(input: string): PlaceType | null {
  const words = tokenize(input);
  // Chỉ so không dấu khi cả chuỗi được gõ không dấu.
  const unaccented = words.every((word) => word === stripMarks(word));
  const fold = (word: string) => (unaccented ? stripMarks(word) : word);

  let found: PlaceType | null = null;
  let foundAt = words.length;

  for (const [type, keywords] of Object.entries(KEYWORDS) as [PlaceType, string[]][]) {
    for (const keyword of keywords) {
      const parts = tokenize(keyword).map(fold);
      const at = words.findIndex(
        (_, start) =>
          parts.every((part, offset) => words[start + offset] === part) &&
          // "thành phố" là tên đơn vị hành chính, không phải đường phố.
          !(keyword === "phố" && words[start - 1] === fold("thành")),
      );
      if (at !== -1 && at < foundAt) {
        found = type;
        foundAt = at;
      }
    }
  }

  return found;
}
