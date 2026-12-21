import type { Project } from "@/data/projects";
import styles from "./ProjectLinks.module.css";

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.links) return null;
  return (
    <p className={styles.links}>
      {project.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} ${l.label} (새 창)`}
        >
          {l.label}
        </a>
      ))}
    </p>
  );
}
