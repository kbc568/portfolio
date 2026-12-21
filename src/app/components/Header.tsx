import styles from "./Header.module.css";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.brand}>김병철</span>
        <nav className={styles.nav} aria-label="페이지 안에서 이동">
          <a href="#projects">대표 프로젝트</a>
          <a href="#history">전체 경력</a>
          <a href="#skills">기술</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
