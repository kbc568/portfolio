import { variants } from "@/data/variants";
import { Portfolio } from "./components/Portfolio";

export default function Home() {
  return <Portfolio variant={variants.base} />;
}
