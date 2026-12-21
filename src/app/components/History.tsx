import Image from "next/image";
import type { Project } from "@/data/projects";
import { formatPeriod, toGridColumn, YEARS } from "@/lib/period";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./History.module.css";

export function History({ projects }: { projects: Project[] }) {
  return (
    <div className={styles.table}>
      <div className={styles.head} aria-hidden="true">
        <span />
        <div className={styles.years}>
          {YEARS.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
      </div>
      {projects.map((p) => (
        <details key={p.id} className={styles.item}>
          <summary className={styles.row}>
            <span>
              <strong>{p.title}</strong>
              <span className={styles.meta}>
                {p.client} · {formatPeriod(p)}
              </span>
            </span>
            <span className={styles.track} aria-hidden="true">
              <span
                className={styles.bar}
                style={{ gridColumn: toGridColumn(p) }}
              />
            </span>
          </summary>
          <div className={p.image ? styles.detail : undefined}>
            <div className={styles.text}>
              <p>
                <strong>{p.role}</strong>
              </p>
              <ul>
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className={styles.stack}>{p.stack.join(" · ")}</p>
              <ProjectLinks project={p} />
            </div>
            {p.image && (
              <Image
                className={styles.image}
                src={p.image}
                alt={`${p.title} 화면`}
                sizes="(max-width: 860px) 100vw, 360px"
              />
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
