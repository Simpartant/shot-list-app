import type { Group, Shot, ShotId } from "./suggestions";

export const GROUP_BG: Record<Group, string> = {
  intro: "bg-intro",
  wide: "bg-wide",
  medium: "bg-medium",
  close: "bg-close",
  special: "bg-special",
};

export const defaultShot = (shots: Shot[], done: ReadonlySet<ShotId>): ShotId =>
  (shots.find((shot) => !done.has(shot.id)) ?? shots[0]).id;
