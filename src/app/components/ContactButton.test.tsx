import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactButton } from "./ContactButton";

describe("ContactButton", () => {
  it("'연락하기'를 누르면 연락처 창이 열리고, '닫기'를 누르면 닫힌다", async () => {
    const ue = userEvent.setup();
    render(<ContactButton />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await ue.click(screen.getByRole("button", { name: "연락하기" }));
    expect(
      await screen.findByRole("dialog", { name: "연락처" }),
    ).toBeInTheDocument();

    await ue.click(screen.getByRole("button", { name: "닫기" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
