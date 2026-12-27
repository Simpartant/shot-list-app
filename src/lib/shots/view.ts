import type { Group, Shot, ShotId } from "./suggestions";

export type Filter = Group | "all";

export const visibleShots = (shots: Shot[], filter: Filter) =>
  filter === "all" ? shots : shots.filter((shot) => shot.group === filter);

/** Cảnh chưa quay đầu tiên; quay hết thì cảnh đầu. */
export const defaultShot = (shots: Shot[], done: ReadonlySet<ShotId>): ShotId =>
  (shots.find((shot) => !done.has(shot.id)) ?? shots[0]).id;
