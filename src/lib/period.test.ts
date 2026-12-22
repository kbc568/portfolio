import { expect, it } from "vitest";
import { formatPeriod } from "./period";

it("한 달짜리 기간은 한 번만 쓴다", () => {
  expect(formatPeriod({ start: "2026-10", end: "2026-10" })).toBe("2026.10");
  expect(formatPeriod({ start: "2026-07", end: "2026-09" })).toBe(
    "2026.07 ~ 2026.09",
  );
});
