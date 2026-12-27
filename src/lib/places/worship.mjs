const ANCESTRAL_HALL = /^(nhà thờ (họ(?! đạo)|tổ)(?!\p{L})|từ đường)/u;
const PARISH_NAME = /^(nhà thờ (giáo|tin lành|công giáo)|giáo xứ|giáo họ)/u;
const CHURCH_NAME = /^(nhà thờ|vương cung|nhà nguyện|hội thánh|đan viện|nguyện đường|đền thánh(?! (trần|mẫu)))/u;
const TEMPLE_NAME = /^(chùa|đền|đình|miếu|miễu|phủ|tịnh|thiền viện|am |điện)/u;
const TEMPLE_RELIGIONS = ["buddhist", "vietnamese_folk", "chinese_folk", "taoist", "confucian"];

export function worshipType(religion, name) {
  const lower = name.normalize("NFC").toLowerCase();
  const faith = religion?.split(";")[0].trim();
  if (ANCESTRAL_HALL.test(lower)) return "temple";
  if (PARISH_NAME.test(lower) || faith === "christian") return "church";
  if (TEMPLE_RELIGIONS.includes(faith)) return "temple";
  if (faith && faith !== "none") return "landmark";
  if (CHURCH_NAME.test(lower)) return "church";
  if (TEMPLE_NAME.test(lower)) return "temple";
  return "landmark";
}
