import type { Variant } from "@/data/variants";
import { projects, type Project } from "@/data/projects";
import { FeaturedProject } from "./FeaturedProject";
import { History } from "./History";
import styles from "./Portfolio.module.css";

const EMAIL = "kbc068@naver.com";

export function Portfolio({ variant }: { variant: Variant }) {
  const all: Project[] = projects;
  const featured = variant.featured.flatMap(
    (id) => all.find((p) => p.id === id) ?? [],
  );

  return (
    <main className="container">
      <section className={styles.hero}>
        <h1>{variant.headline}</h1>
        <p className={styles.intro}>{variant.intro}</p>
        <div className={styles.contact}>
          <a className={styles.primary} href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a
            href="https://github.com/kbc568"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <dl className={styles.stats}>
          {variant.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="projects" className={styles.section}>
        <h2>대표 프로젝트</h2>
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} project={p} first={i === 0} />
        ))}
      </section>

      <section id="history" className={styles.section}>
        <h2>전체 경력</h2>
        <p className={styles.sub}>프로젝트를 누르면 맡은 일이 열립니다.</p>
        <History projects={all} />
      </section>

      <section id="skills" className={styles.section}>
        <h2>기술</h2>
        <dl className={styles.skills}>
          {variant.skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
