import styles from "./Portfolio.module.css";

const NOTES = [
  {
    title: "역할",
    text: "구성, 디자인 방향, 실을 내용은 직접 정하고 구현에는 Claude Code를 활용했습니다.",
  },
  {
    title: "내용 관리",
    text: "프로젝트의 기간과 숫자는 데이터 파일 한 곳에만 적고, 대표 프로젝트와 전체 경력이 같은 데이터를 씁니다.",
  },
  {
    title: "어두운 화면",
    text: "화면을 그리기 전에 저장된 테마를 먼저 적용해, 새로고침할 때 밝은 화면이 번쩍이지 않습니다.",
  },
  {
    title: "검사",
    text: "코드를 올릴 때마다 GitHub Actions가 린트, 타입 검사, 테스트, 빌드를 실행합니다.",
  },
];

export function MadeWith() {
  return (
    <section id="made" className={styles.section}>
      <h2>이 사이트를 만든 방법</h2>
      <p className={styles.made}>
        Next.js, TypeScript, CSS Modules로 만들고 Vercel에 배포했습니다.
      </p>
      <dl className={styles.skills}>
        {NOTES.map((n) => (
          <div key={n.title}>
            <dt>{n.title}</dt>
            <dd>{n.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
