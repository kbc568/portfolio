import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { projects } from "@/data/projects";
import { variants } from "@/data/variants";
import AppHome from "./app/page";
import Home from "./page";

// Vitest에선 그림 import가 주소 글자만 돼서 진짜 <Image>는 "width 없음" 에러 → 평범한 <img>로 바꿔 끼운다
vi.mock("next/image", () => ({
  default: function MockImage({
    src,
    alt,
  }: {
    src: string | { src: string };
    alt: string;
  }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={typeof src === "string" ? src : src.src} alt={alt} />;
  },
}));

function section(name: string) {
  return screen.getByRole("heading", { level: 2, name }).closest("section")!;
}
function featuredTitles() {
  return within(section("대표 프로젝트"))
    .getAllByRole("heading", { level: 3 })
    .map((h) => h.textContent);
}

describe("허브", () => {
  it("기본형은 예약 시스템, 회사 홈페이지, 씽씽타이머 순서로 보여 준다", () => {
    render(<Home />);
    expect(featuredTitles()).toEqual([
      expect.stringContaining("예약 시스템"),
      expect.stringContaining("홈페이지"),
      expect.stringContaining("씽씽타이머"),
    ]);
  });

  it("앱형은 앱 프로젝트를 먼저 보여 주고, 전체 경력은 기본형과 같다", () => {
    render(<AppHome />);
    expect(featuredTitles()[0]).toContain("씽씽타이머");
    expect(
      within(section("전체 경력")).getAllByRole("heading", { level: 4 }),
    ).toHaveLength(projects.length);
  });

  it("모든 버전의 대표 프로젝트는 실제로 있고, 문제·해결·결과가 있다", () => {
    for (const v of Object.values(variants))
      for (const id of v.featured) {
        const project = projects.find((p) => p.id === id);
        expect(project, id).toHaveProperty("story");
      }
  });
});
