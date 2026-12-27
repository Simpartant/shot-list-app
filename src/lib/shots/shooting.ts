import type { Shot, ShotId } from "./suggestions";

export type Crew = "solo" | "duo";

export const howFor = (shot: Shot, crew: Crew) => (crew === "duo" && shot.helper) || shot.how;

export const needsStand = (shot: Shot, crew: Crew) => /(kê|đặt) máy/i.test(howFor(shot, crew));

export function nextUnshot(shots: Shot[], done: ReadonlySet<ShotId>, current: ShotId): ShotId | null {
  const at = shots.findIndex((shot) => shot.id === current);
  const rest = [...shots.slice(at + 1), ...shots.slice(0, at)];
  return rest.find((shot) => !done.has(shot.id))?.id ?? null;
}
