import { stages, type Project } from "@/data/projects";
import { formatPeriod } from "@/lib/period";
import { ProjectLinks } from "./ProjectLinks";
import { Shots } from "./Shots";
import styles from "./History.module.css";

export function History({ projects }: { projects: Project[] }) {
  return stages.map((stage) => (
    <div key={stage.id} className={styles.stage}>
      <div className={styles.intro}>
        <h3>{stage.title}</h3>
        <p className={styles.years}>{stage.period}</p>
        <p>{stage.summary}</p>
      </div>
      <ul className={styles.list}>
        {projects
          .filter((p) => p.stage === stage.id)
          .map((p) => (
            <li key={p.id} className={styles.item}>
              <div>
                <h4>{p.title}</h4>
                <p className={styles.meta}>
                  {p.client} · {formatPeriod(p)} · {p.role}
                </p>
                {p.points.map((point) => (
                  <p key={point} className={styles.point}>
                    {point}
                  </p>
                ))}
                <Shots project={p} size="small" />
                <ProjectLinks project={p} />
              </div>
            </li>
          ))}
      </ul>
    </div>
  ));
}
