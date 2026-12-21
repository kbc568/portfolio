import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  test: {
    environment: "jsdom", // 가짜 브라우저 화면에서 실행
    setupFiles: "./src/test/setup.ts", // 테스트마다 먼저 실행할 파일
  },
});
