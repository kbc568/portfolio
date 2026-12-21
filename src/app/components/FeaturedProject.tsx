import Image from "next/image";
import type { Project } from "@/data/projects";
import { formatPeriod } from "@/lib/period";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./FeaturedProject.module.css";

type Props = { project: Project; first: boolean };

export function FeaturedProject({ project: p, first }: Props) {
  return (
    <article className={p.image ? `${styles.item} ${styles.split}` : styles.item}>
      {p.image && (
        <Image
          className={styles.image}
          src={p.image}
          alt={`${p.title} 화면`}
          sizes="(max-width: 860px) 100vw, 520px"
          preload={first}
        />
      )}
      <div>
        <h3>{p.title}</h3>
        <p className={styles.meta}>
          {p.client} · {formatPeriod(p)}
          <br />
          {p.role}
        </p>
        {p.story && (
          <dl className={styles.story}>
            <div>
              <dt>문제</dt>
              <dd>{p.story.problem}</dd>
            </div>
            <div>
              <dt>해결</dt>
              <dd>{p.story.solution}</dd>
            </div>
            <div>
              <dt>결과</dt>
              <dd>{p.story.result}</dd>
            </div>
          </dl>
        )}
        <p className={styles.stack}>{p.stack.join(" · ")}</p>
        <ProjectLinks project={p} />
      </div>
    </article>
  );
}
