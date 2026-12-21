import { describe, expect, it } from "vitest";
import { formatPeriod, toGridColumn } from "./period";

describe("기간", () => {
  it("2021년 1월이 첫 칸이고, 끝나는 달까지 채운다", () => {
    expect(toGridColumn({ start: "2021-01", end: "2021-07" })).toBe("1 / 8");
    expect(toGridColumn({ start: "2026-12", end: "2026-12" })).toBe("72 / 73");
  });

  it("한 달짜리는 한 번만 쓴다", () => {
    expect(formatPeriod({ start: "2026-10", end: "2026-10" })).toBe("2026.10");
    expect(formatPeriod({ start: "2026-07", end: "2026-09" })).toBe(
      "2026.07 ~ 2026.09",
    );
  });
});
