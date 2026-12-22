import Image from "next/image";
import type { Project } from "@/data/projects";
import styles from "./Shots.module.css";

type Props = { project: Project; size: "large" | "small" };

// 프로젝트 화면 1~3장. 첫 장이 대표 이미지
export function Shots({ project: p, size }: Props) {
  if (!p.images?.length) return null;
  return (
    <div className={size === "large" ? styles.large : styles.small}>
      {p.images.map((img) => (
        <Image
          key={img.src.src}
          className={styles.shot}
          src={img.src}
          alt={`${p.title} — ${img.alt}`}
          sizes={size === "large" ? "(max-width: 860px) 100vw, 520px" : "200px"}
        />
      ))}
    </div>
  );
}
