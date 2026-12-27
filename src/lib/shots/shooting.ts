import type { Shot, ShotId } from "./suggestions";
import { TRANSITIONS } from "./transitions";

export type Crew = "solo" | "duo";

export const howFor = (shot: Shot, crew: Crew) => (crew === "duo" && shot.helper) || shot.how;

export const needsStand = (shot: Shot, crew: Crew) => /(kê|đặt) máy/i.test(howFor(shot, crew));

export function nextUnshot(shots: Shot[], done: ReadonlySet<ShotId>, current: ShotId): ShotId | null {
  const at = shots.findIndex((shot) => shot.id === current);
  const rest = [...shots.slice(at + 1), ...shots.slice(0, at)];
  return rest.find((shot) => !done.has(shot.id))?.id ?? null;
}

export function transitionsAt(shots: Shot[], shot: Shot) {
  const at = shots.indexOf(shot);
  const before = shots[at - 1]?.next;
  const out = shot.next ? TRANSITIONS[shot.next] : undefined;
  return { start: before ? TRANSITIONS[before].start : undefined, out, nextNumber: at + 2 };
}
