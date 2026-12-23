import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { themeScript } from "@/lib/theme";
import { Header } from "./components/Header";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "김병철 | 프론트엔드 개발자",
  description:
    "경력 6년 프론트엔드 개발자 김병철의 포트폴리오. React, React Native, TypeScript 프로젝트와 문제 해결 과정을 담았습니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={notoSansKr.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
