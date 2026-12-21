import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// 테스트 하나가 끝날 때마다 가짜 화면을 비운다
afterEach(() => {
  cleanup();
});
