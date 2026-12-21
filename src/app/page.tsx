import Image, { type StaticImageData } from "next/image";
import styles from "./page.module.css";
import { ContactButton } from "./components/ContactButton";

import workAmanta from "../../public/images/work-amanta.png";
import projectA from "../../public/images/project-a.png";
import projectB from "../../public/images/project-b.png";
import hanjassing from "../../public/images/company/hanjassing.webp";
import miKoreanJhw from "../../public/images/company/mi-korean-jhw.webp";
import miSocial from "../../public/images/company/mi-social.webp";
import elSocial34 from "../../public/images/company/el-social-34.webp";
import elSocialDt from "../../public/images/company/el-social-dt.webp";
import milktEnglishTest from "../../public/images/company/milkt-english-test.webp";
import milktMoral from "../../public/images/company/milkt-moral.webp";

type Project = {
  title: string;
  tag: string;
  period: string;
  summary: string;
  image?: StaticImageData; // 없으면 "화면 비공개" 칸
  demo?: string;
  stack?: string;
  demoLabel?: string; // 기본 "데모"
};

const personalProjects: Project[] = [
  {
    title: "비품·회의실 예약 시스템",
    tag: "개인·주력",
    period: "2026.11 ~ 진행 중",
    summary: "Next.js App Router · Server Action · Supabase",
    image: projectA,
    demo: "https://office-booking-wine.vercel.app/",
  },
  {
    title: "KBO 드래프트 시뮬레이션(단장게임)",
    tag: "개인·보조",
    period: "2026.10",
    summary: "React · 시뮬레이션 엔진 · Vitest 25개",
    image: projectB,
    demo: "https://draft-simulator-bice.vercel.app/",
  },
];

// 최신순. 회사 홈페이지(2026.07 ~ 2026.09)는 위 "실무" 카드에 따로 있음.
const companyProjects: Project[] = [
  {
    title: "씽씽타이머 — 유아 생활습관 타이머 앱",
    tag: "실무 · (주)아만타 · 앱(미출시)",
    period: "2026.05 ~ 2026.10",
    summary:
      "React Native(Expo) · Zustand — 기획 문서부터 릴리즈 빌드까지 단독 개발, 한/영 다국어",
  },
  {
    title: "한자씽씽 — 한자 학습 게임 앱",
    tag: "실무 · (주)아만타 · 앱(출시)",
    period: "2026.04 ~ 2026.05",
    summary:
      "React Native(Expo) · TypeScript · Lottie — 출시 앱의 미니게임 2종(메모리카드·짝 맞추기)과 튜토리얼 개발",
    image: hanjassing,
    demo: "https://play.google.com/store/apps/details?id=com.amanta.hanjasingsing",
    demoLabel: "Google Play",
  },
  {
    title: "중학교 국어(정호웅) 1~3 교과서 디지털 자료",
    tag: "실무 · (주)천재교과서 · 교과서",
    period: "2026.01 ~ 2026.11",
    summary:
      "1·2학년 공통 프레임워크(654개 모듈)를 신규 저장소로 옮겨 3학년 단독 유지·확장, EPUB 제작 자동화",
    image: miKoreanJhw,
  },
  {
    title: "AI 디지털교과서 영어 1·수학 3",
    tag: "실무 · 동아출판 · AIDT",
    period: "2025.11 ~ 2026.11",
    summary: "단원 데이터·빌드 설정 유지보수",
  },
  {
    title: "중학교 사회 1·2, 영어 2 교과서 디지털 자료",
    tag: "실무 · (주)천재교과서 · 교과서",
    period: "2024.07 ~ 2026.11",
    summary:
      "TypeScript 게임 빌드 구조를 교과서 3종에 이식, 단원 마무리 게임 24개 적용",
    image: miSocial,
  },
  {
    title: "초등 사회 3·4 교과서 디지털 자료",
    tag: "실무 · (주)천재교과서 · 교과서",
    period: "2023.09 ~ 2024.10",
    summary:
      "빙고·골든벨 등 학습 게임과 수업 도구 개발, 이후 3종으로 이어진 TS 게임 빌드 구조",
    image: elSocial34,
  },
  {
    title: "밀크T 키즈 국어",
    tag: "실무 · (주)천재교과서 · 학습 앱",
    period: "2022.05 ~ 2024.12",
    summary:
      "네이티브 브리지 22종을 연동한 앱 웹뷰 콘텐츠, 신규 저장소 단독 개발(TS 클래스 31개)",
  },
  {
    title: "밀크T 한자",
    tag: "실무 · (주)천재교과서 · 학습 앱",
    period: "2022.02 ~ 2023.10",
    summary:
      "게임형 퀘스트 코너 13종 개발, 대상 선택 빌드 스크립트로 개발 속도 개선",
  },
  {
    title: "초등 사회 디지털교과서·교과서",
    tag: "실무 · (주)천재교과서 · 디지털교과서",
    period: "2021.07 ~ 2024.09",
    summary:
      "디지털교과서(EPUB) 개발과 학습 데이터(Caliper) 연동, 3~6학년 3년간 유지보수",
    image: elSocialDt,
  },
  {
    title: "밀크T 초등 영어",
    tag: "실무 · (주)천재교과서 · 학습 앱",
    period: "2021.03 ~ 2023.06",
    summary:
      "TypeScript 코너 프레임워크로 단계별 콘텐츠 제작, 인터뷰·진단평가 모듈 신규 개발",
    image: milktEnglishTest,
  },
  {
    title: "밀크T 초등 수학·도덕",
    tag: "실무 · (주)천재교과서 · 학습 앱",
    period: "2021.03 ~ 2022.06",
    summary: "Flash → HTML5 전환, 퀴즈 모듈 담당, 교과서 6종별 버전 대응",
    image: milktMoral,
  },
  {
    title: "중학 음악 교과서",
    tag: "실무 · 지학사 · 교과서",
    period: "2021.03 ~ 2022.01",
    summary: "중학 음악 1·2학년 교과서 인터랙션 페이지 55개 개발",
  },
  {
    title: "중학 국어·한문 교과서 콘텐츠 및 영어 게임",
    tag: "실무 · (주)천재교과서 · 교과서",
    period: "2021.01 ~ 2021.07",
    summary:
      "XML 데이터 기반 HTML5 게임, DVD 오디오·스크립트 플레이어 모듈 개발",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.headArea}>
          <h1>안녕하세요, 프론트엔드 개발자 김병철입니다.</h1>
        </div>
        <p>
          외주 에이전시 5년 — 퍼블리싱부터 JS 기능 구현, React 홈페이지까지 맡아
          왔습니다.
        </p>
        <ul className={styles.stats}>
          <li>
            <strong>5년</strong>정규직 경력
          </li>
          <li>
            <strong>32건</strong>외주 프로젝트
          </li>
          <li>
            <strong>23페이지</strong>React 홈페이지 단독 개발
          </li>
        </ul>
        <div style={{ marginTop: 16 }}>
          <ContactButton />
        </div>
      </section>
      <section className={styles.section}>
        <h2>실무</h2>
        <article className={styles.card}>
          <Image
            className={styles.thumb}
            src={workAmanta}
            alt="회사 홈페이지 첫 화면"
            sizes="(max-width: 960px) 100vw, 920px"
            preload
          />
          <div className={styles.cardBody}>
            <span className={styles.tag}>실무 · 회사 홈페이지</span>
            <h3>회사 홈페이지 (React · TypeScript · Supabase)</h3>
            <span className={styles.period}>2026.07 ~ 2026.09</span>
            <p>23페이지 단독 개발. 코드는 회사 소유라 화면만 공개합니다.</p>
            <div className={styles.links}>
              <a
                href="https://www.amanta.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                사이트
              </a>
            </div>
          </div>
        </article>
      </section>

      <section className={styles.section}>
        <h2>개인 프로젝트</h2>
        <div className={styles.projects}>
          {personalProjects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>실무 프로젝트</h2>
        <div className={styles.projects}>
          {companyProjects.map((p) => (
            <ProjectCard key={p.title} p={p} cover />
          ))}
        </div>
      </section>
    </main>
  );
}

// cover: 그림 비율이 제각각(가로·세로)이라 16:10 칸에 맞춰 자른다 (실무 프로젝트용)
function ProjectCard({ p, cover = false }: { p: Project; cover?: boolean }) {
  return (
    <article className={styles.card}>
      {p.image ? (
        <Image
          className={
            cover ? `${styles.thumb} ${styles.thumbCover}` : styles.thumb
          }
          src={p.image}
          alt={`${p.title} 화면`}
          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 452px"
        />
      ) : (
        <div className={styles.thumbEmpty}>화면 비공개</div>
      )}
      <div className={styles.cardBody}>
        <span className={styles.tag}>{p.tag}</span>
        <h3>{p.title}</h3>
        <span className={styles.period}>{p.period}</span>
        <p>{p.summary}</p>
        {p.demo && (
          <div className={styles.links}>
            <a href={p.demo} target="_blank" rel="noopener noreferrer">
              {p.demoLabel ?? "데모"}
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
