import { needsStand } from "./shooting";
import type { Shot } from "./suggestions";

export type ShootOrder = "video" | "easy";
export type ShotSection = { title: string | null; shots: Shot[] };

const onStand = (shot: Shot) => needsStand(shot, "solo") || Boolean(shot.helper);
const isWide = (shot: Shot) => shot.size === "Toàn cảnh" || shot.size === "Trung cảnh";

export function sections(shots: Shot[], order: ShootOrder): ShotSection[] {
  if (order === "video") return [{ title: null, shots }];
  return [
    { title: "Cầm tay: cảnh rộng", shots: shots.filter((shot) => !onStand(shot) && isWide(shot)) },
    { title: "Kê máy hoặc có bạn trong khung", shots: shots.filter(onStand) },
    { title: "Cầm tay: cận cảnh", shots: shots.filter((shot) => !onStand(shot) && !isWide(shot)) },
  ];
}
