import type { Metadata } from "next";
import { variants } from "@/data/variants";
import { Portfolio } from "../components/Portfolio";

// 지원할 때 주소로만 전하는 버전: 검색에 나오지 않게 한다
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppHome() {
  return <Portfolio variant={variants.app} />;
}
