import Image from "next/image";
import type { Variant } from "@/data/variants";
import { projects, type Project } from "@/data/projects";
import { FeaturedProject } from "./FeaturedProject";
import { History } from "./History";
import { MadeWith } from "./MadeWith";
import profile from "../../../public/images/profile.webp";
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
        <Image
          className={styles.photo}
          src={profile}
          alt="김병철 증명사진"
          sizes="(max-width: 860px) 96px, 210px"
          preload
        />
        <div>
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
        </div>
      </section>

      <section id="projects" className={styles.section}>
        <h2>대표 프로젝트</h2>
        {featured.map((p) => (
          <FeaturedProject key={p.id} project={p} />
        ))}
      </section>

      <section id="history" className={styles.section}>
        <h2>전체 경력</h2>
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

      <MadeWith />
    </main>
  );
}
