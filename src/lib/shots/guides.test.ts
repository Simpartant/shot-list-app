import { expect, test } from "vitest";
import type { PlaceType } from "./detect";
import { guideFor, SHOT_AREAS, SHOT_PATHS } from "./guides";
import { LABELS, suggestShots } from "./suggestions";

const shots = [...(Object.keys(LABELS) as PlaceType[]), null].flatMap((type) => suggestShots("", type).shots);

test("every shot has something to show", () => {
  for (const shot of shots) {
    const { path, areas } = guideFor(shot.id, shot.layout);
    expect(path !== "" || areas.length > 0, shot.id).toBe(true);
  }
});

test("own geometry only belongs to compositions that need it", () => {
  const layoutOf = new Map(shots.map((shot) => [shot.id as string, shot.layout]));
  for (const id of Object.keys(SHOT_PATHS)) expect(["leading", "diagonal", "frame", "triangle"], id).toContain(layoutOf.get(id));
  for (const id of Object.keys(SHOT_AREAS)) expect(["space", "layers"], id).toContain(layoutOf.get(id));
});

test("layered shots name near, middle and far", () => {
  for (const shot of shots.filter((s) => s.layout === "layers"))
    expect(guideFor(shot.id, shot.layout).areas.map((a) => a.label), shot.id).toEqual(["Gần", "Giữa", "Xa"]);
});

test("open-space shots mark the empty area", () => {
  for (const shot of shots.filter((s) => s.layout === "space"))
    expect(guideFor(shot.id, shot.layout).areas.map((a) => a.label), shot.id).toEqual(["Để trống"]);
});
