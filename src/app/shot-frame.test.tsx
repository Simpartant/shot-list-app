// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { LABELS, suggestShots } from "@/lib/shots/suggestions";
import type { PlaceType } from "@/lib/shots/detect";
import { ShotFrame } from "./shot-frame";

afterEach(cleanup);

test("cả 90 gợi ý đều có hình riêng, không hình nào trùng nhau", () => {
  const types = [...(Object.keys(LABELS) as PlaceType[]), null];
  const drawings = types.flatMap((type) =>
    suggestShots("x", type).shots.map(({ id }) => {
      const { container, unmount } = render(<ShotFrame id={id} />);
      const markup = container.querySelector("svg")!.innerHTML;
      unmount();
      return markup;
    }),
  );
  expect(drawings).toHaveLength(90);
  expect(new Set(drawings).size).toBe(90);
  for (const markup of drawings) expect(markup).not.toBe("");
});
