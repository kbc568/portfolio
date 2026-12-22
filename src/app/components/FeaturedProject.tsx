import type { Project } from "@/data/projects";
import { formatPeriod } from "@/lib/period";
import { ProjectLinks } from "./ProjectLinks";
import { Shots } from "./Shots";
import styles from "./FeaturedProject.module.css";

export function FeaturedProject({ project: p }: { project: Project }) {
  return (
    <article
      className={
        p.images?.length ? `${styles.item} ${styles.split}` : styles.item
      }
    >
      <Shots project={p} size="large" />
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
