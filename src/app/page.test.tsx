import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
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

describe("홈(허브)", () => {
  it("'실무 프로젝트' 칸에 카드가 13개 나온다", () => {
    render(<Home />);

    const heading = screen.getByRole("heading", {
      level: 2,
      name: "실무 프로젝트",
    });
    const section = heading.closest("section")!;

    expect(within(section).getAllByRole("article")).toHaveLength(13);
  });

  it("그림이 없는 카드(씽씽타이머)엔 '화면 비공개'가 나오고 그림은 없다", () => {
    render(<Home />);

    const card = screen
      .getByRole("heading", { name: /씽씽타이머/ })
      .closest("article")!;

    expect(within(card).getByText("화면 비공개")).toBeInTheDocument();
    expect(within(card).queryByRole("img")).not.toBeInTheDocument();
  });
});
