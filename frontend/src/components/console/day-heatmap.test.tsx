import { expect, test } from "vitest";
import { level } from "@/components/console/day-heatmap";

test("level: nothing is 0, any count is at least 1, the busiest day is 5", () => {
  expect(level(0, 40)).toBe(0);
  expect(level(1, 40)).toBe(1);
  expect(level(20, 40)).toBe(3);
  expect(level(40, 40)).toBe(5);
});
