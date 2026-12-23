import type { StaticImageData } from "next/image";
import booking from "../../public/images/project-a.png";
import homepage from "../../public/images/work-amanta.png";
import draft from "../../public/images/project-draft.png";
import hanjassing from "../../public/images/company/hanjassing.webp";
import koreanMiddle from "../../public/images/company/mi-korean-jhw.webp";
import socialMiddle from "../../public/images/company/mi-social.webp";
import social34 from "../../public/images/company/el-social-34.webp";
import socialDigital from "../../public/images/company/el-social-dt.webp";
import english from "../../public/images/company/milkt-english-test.webp";
import moral from "../../public/images/company/milkt-moral.webp";
import bookingMobile from "../../public/images/projects/booking-mobile.webp";
import bookingMyDark from "../../public/images/projects/booking-my-dark.webp";
import draftCareer from "../../public/images/projects/draft-career.webp";
import draftHome from "../../public/images/projects/draft-home.webp";
import amantaSmart from "../../public/images/projects/amanta-smart-learning.webp";
import amantaApp from "../../public/images/projects/amanta-app.webp";
import koreanMiddle2 from "../../public/images/company/mi-korean-jhw-2.webp";
import koreanMiddle3 from "../../public/images/company/mi-korean-jhw-3.webp";
import socialMiddle2 from "../../public/images/company/mi-social-2.webp";
import englishMiddle2 from "../../public/images/company/mi-english-2.webp";
import social34b from "../../public/images/company/el-social-34-2.webp";
import social34c from "../../public/images/company/el-social-34-3.webp";
import socialDigital2 from "../../public/images/company/el-social-dt-2.webp";
import social56 from "../../public/images/company/el-social-56.webp";
import math from "../../public/images/company/milkt-math.webp";
import iEnglish from "../../public/images/company/milkt-i-english.webp";
import hanjassing2 from "../../public/images/company/hanjassing-2.webp";
import hanjassing3 from "../../public/images/company/hanjassing-3.webp";

// 전체 경력을 묶는 단위. 최근 것부터.
export const stages = [
  {
    id: "personal",
    title: "개인 프로젝트",
    period: "2026",
    summary: "기획과 확인은 직접 하고, 구현에는 Claude Code를 활용했습니다.",
  },
  {
    id: "product",
    title: "웹사이트와 앱을 처음부터",
    period: "2026",
    summary:
      "회사 홈페이지와 유아용 앱은 구조를 정하는 일부터 맡았고, 한자 앱에서는 미니게임을 맡았습니다.",
  },
  {
    id: "structure",
    title: "여러 교과서가 함께 쓰는 구조",
    period: "2022 ~ 2026",
    summary:
      "초등 사회의 게임 빌드 구조는 중학 사회와 영어로, 국어 1·2학년의 공통 프레임워크는 3학년으로 옮겨 다시 썼습니다.",
  },
  {
    id: "content",
    title: "학습 콘텐츠와 모듈 제작",
    period: "2021 ~ 2025",
    summary:
      "차시 제작으로 시작해 퀴즈, 플레이어, 게임 모듈로 맡는 범위를 넓혔습니다.",
  },
] as const;
type StageId = (typeof stages)[number]["id"];

export type Project = {
  id: string;
  stage: StageId;
  title: string;
  client: string;
  start: string; // "2026-07"
  end: string;
  role: string;
  points: string[];
  stack: string[];
  // 첫 장이 대표 이미지. 2~3장까지
  images?: { src: StaticImageData; alt: string }[];
  links?: { label: string; href: string }[];
  // 대표 프로젝트로 보여 줄 때 쓰는 이야기
  story?: { problem: string; solution: string; result: string };
};

// 프로젝트의 사실과 숫자는 이 파일에만 적는다. 최신순.
export const projects = [
  {
    id: "booking",
    stage: "personal",
    title: "비품·회의실 예약 시스템",
    client: "개인 프로젝트",
    start: "2026-12",
    end: "2026-12",
    role: "개인 개발 (Claude Code 활용)",
    points: [
      "하루 예약 현황을 CSS Grid 타임라인으로 표시, 빈 시간을 눌러 예약",
      "남의 예약은 DB 접근 권한(RLS)으로 취소하지 못하게 막음",
      "모바일 화면, 밝은·어두운 화면 전환",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Vercel"],
    images: [
      { src: booking, alt: "예약 현황 타임라인" },
      { src: bookingMobile, alt: "모바일 화면" },
      { src: bookingMyDark, alt: "내 예약, 어두운 화면" },
    ],
    links: [
      { label: "사이트 보기", href: "https://office-booking-wine.vercel.app/" },
      { label: "코드", href: "https://github.com/kbc568/office-booking" },
    ],
    story: {
      problem:
        "두 사람이 같은 빈 시간을 보고 동시에 예약하면 둘 다 저장될 수 있었습니다. 저장 전에 조회해도 그 사이에 다른 사람이 예약할 수 있습니다.",
      solution:
        "DB의 겹침 방지 제약이 겹치는 예약을 거절하게 하고, 늦은 사람에게는 안내 문구와 최신 화면을 보여 줬습니다.",
      result:
        "계정 두 개로 겹치는 상황을 재현한 뒤, 한 명만 예약되는 것을 확인했습니다.",
    },
  },
  {
    id: "draft",
    stage: "personal",
    title: "KBO 드래프트 시뮬레이션",
    client: "개인 프로젝트",
    start: "2026-10",
    end: "2026-10",
    role: "기획·검토 (구현은 Claude Code 활용)",
    points: [
      "게임 규칙을 화면과 분리한 순수 함수로 구성",
      "같은 시드면 같은 결과가 나오게 하고 단위 테스트 25개 작성",
    ],
    stack: ["Next.js", "TypeScript", "Vitest"],
    images: [
      { src: draft, alt: "드래프트 룸" },
      { src: draftCareer, alt: "지명 뒤 커리어 시즌 화면" },
      { src: draftHome, alt: "모드와 구단 선택" },
    ],
    links: [
      {
        label: "사이트 보기",
        href: "https://draft-simulator-bice.vercel.app/",
      },
      { label: "코드", href: "https://github.com/kbc568/draft-simulator" },
    ],
  },
  {
    id: "homepage",
    stage: "product",
    title: "회사 홈페이지 리뉴얼",
    client: "(주)아만타",
    start: "2026-07",
    end: "2026-09",
    role: "단독 개발 (팀장 검토·승인)",
    points: [
      "공개 19페이지와 관리자 4페이지",
      "보호 라우트, 공지사항 작성·수정, 30분 유휴 시 자동 로그아웃",
      "모바일 반응형, 접근성 검토 지적사항 대응, 이미지 WebP 전환",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    images: [
      { src: homepage, alt: "메인 화면" },
      { src: amantaSmart, alt: "스마트 러닝 소개" },
      { src: amantaApp, alt: "앱 소개" },
    ],
    links: [{ label: "사이트 보기", href: "https://www.amanta.net/" }],
    story: {
      problem:
        "서버 기능은 거의 필요 없는 소개 사이트지만, 공지와 문의를 다룰 관리자 화면이 필요했습니다.",
      solution:
        "Next.js 대신 React SPA를 고르고 백엔드는 Supabase에 맡겼습니다. 접근 제어는 화면 숨김이 아니라 DB 권한(RLS)으로 처리했습니다.",
      result:
        "23페이지를 설계부터 배포까지 맡았고, 문의 알림 메일이 가지 않던 문제는 SMTP 인증 방식을 바꿔 해결했습니다.",
    },
  },
  {
    id: "timer",
    stage: "product",
    title: "씽씽타이머 — 유아 생활습관 타이머 앱",
    client: "(주)아만타",
    start: "2026-05",
    end: "2026-10",
    role: "단독 개발 (출시 전 중단)",
    points: [
      "백그라운드에서도 동작하는 타이머와 종료 알람",
      "사진을 캐릭터 애니메이션에 합성하는 커스텀 프리셋",
      "한국어·영어 다국어, 다크 모드",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "Lottie"],
    story: {
      problem:
        "개발 중에는 멀쩡하던 앱이 릴리즈 빌드에서만 꺼졌고, 중첩된 react-native 패키지 때문에 번들 오류도 났습니다.",
      solution:
        "크래시는 원인을 좁혀 New Architecture를 끄는 것으로, 번들 오류는 Metro의 blockList 설정으로 해결했습니다.",
      result:
        "기획 문서부터 릴리즈 빌드까지 혼자 진행했습니다. 백그라운드 타이머, 한국어·영어 다국어, 다크 모드를 구현했습니다.",
    },
  },
  {
    id: "hanjassing",
    stage: "product",
    title: "한자씽씽 — 한자 학습 게임 앱",
    client: "(주)아만타",
    start: "2026-04",
    end: "2026-05",
    role: "미니게임 2종·튜토리얼 담당 (2인 개발)",
    points: [
      "메모리카드 게임과 짝 맞추기 게임",
      "폰·태블릿용 튜토리얼 화면",
      "앱스토어·구글플레이 출시",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Lottie"],
    images: [
      { src: hanjassing, alt: "스토어 소개" },
      { src: hanjassing2, alt: "플래시 카드" },
      { src: hanjassing3, alt: "짝 맞추기" },
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.amanta.hanjasingsing",
      },
    ],
    story: {
      problem:
        "카드 게임은 중복 클릭과 틀린 횟수 집계 오류를 막아야 했고, 폰과 태블릿에서 카드 크기도 달라야 했습니다.",
      solution:
        "중복 클릭을 막고 집계 오류를 고쳤습니다. 태블릿에서는 카드 영역의 크기를 따로 조정했습니다.",
      result:
        "맡은 미니게임 2종과 튜토리얼이 앱스토어·구글플레이에 출시된 앱에 들어갔습니다.",
    },
  },
  {
    id: "korean-middle",
    stage: "structure",
    title: "중학교 국어(정호웅) 1~3 교과서",
    client: "(주)천재교과서",
    start: "2026-01",
    end: "2026-11",
    role: "2·3학년 주 개발",
    points: [
      "1·2학년 공통 프레임워크(654개 모듈)를 새 저장소로 옮겨 3학년을 혼자 유지·확장",
      "교과서 화면을 EPUB으로 묶는 작업을 스크립트로 자동화",
      "온라인 업데이트를 포함한 지도서 DVD 앱(NW.js) 구성",
    ],
    stack: ["JavaScript", "webpack", "CreateJS", "GSAP", "NW.js"],
    images: [
      { src: koreanMiddle, alt: "국어 2 단원 표지" },
      { src: koreanMiddle2, alt: "돌림판 활동 (국어 1)" },
      { src: koreanMiddle3, alt: "미로 활동 (국어 2)" },
    ],
  },
  {
    id: "aidt",
    stage: "structure",
    title: "AI 디지털교과서 영어 1·수학 3",
    client: "동아출판",
    start: "2025-11",
    end: "2026-11",
    role: "차시 제작·유지보수",
    points: ["단원별 빌드 설정과 단어·단원 데이터, 단원 스크립트 수정"],
    stack: ["JavaScript"],
  },
  {
    id: "social-middle",
    stage: "structure",
    title: "중학교 사회 1·2, 영어 2 교과서",
    client: "(주)천재교과서",
    start: "2024-07",
    end: "2026-11",
    role: "사회 1 주 개발, 사회 2·영어 2 모듈 담당",
    points: [
      "TypeScript 게임 빌드 구조를 교과서 3종으로 옮겨 재사용",
      "단원 마무리 게임 4종을 만들어 24개 단원에 적용",
      "활동 모달 12종, 퀴즈 모듈, 칠판·주사위·각도기 등 수업 도구",
    ],
    stack: ["TypeScript", "JavaScript", "webpack", "CreateJS", "D3.js"],
    images: [
      { src: socialMiddle, alt: "사회 1 단원 선택" },
      { src: socialMiddle2, alt: "낱말 게임 (사회 1)" },
      { src: englishMiddle2, alt: "단어 고르기 게임 (영어 2)" },
    ],
  },
  {
    id: "social-34",
    stage: "structure",
    title: "초등 사회 3·4 교과서",
    client: "(주)천재교과서",
    start: "2023-09",
    end: "2024-10",
    role: "게임·활동 모듈 담당",
    points: [
      "빙고·골든벨·스피드 게임과 미니 사진전",
      "주사위 게임, 모둠 점수판 등 수업 도구",
    ],
    stack: ["TypeScript", "JavaScript", "webpack", "CreateJS", "GSAP"],
    images: [
      { src: social34, alt: "단원 지도" },
      { src: social34b, alt: "보물찾기 탐험대 게임" },
      { src: social34c, alt: "그림 찾기 활동" },
    ],
  },
  {
    id: "kids-korean",
    stage: "structure",
    title: "밀크T 키즈 국어",
    client: "(주)천재교과서",
    start: "2022-05",
    end: "2024-12",
    role: "2024년 새 저장소 단독 개발",
    points: [
      "네이티브 브리지 함수 22종 연동",
      "학습 코너용 TypeScript 클래스 31개 작성",
      "코스별 콘텐츠 47개 개발, 압축·배포 스크립트 작성",
    ],
    stack: ["TypeScript", "webpack", "CreateJS", "GSAP", "웹뷰"],
    story: {
      problem:
        "앱 웹뷰에서 도는 학습 콘텐츠라서 녹음, 파일 업로드, 화면 캡처, 진도 저장은 앱의 기능을 불러야 했습니다.",
      solution:
        "네이티브 브리지 함수 22종을 공통 모듈로 감싸고, 콘텐츠마다 다른 동작은 옵션으로 받게 했습니다.",
      result:
        "콘텐츠 47개가 같은 방식으로 앱 기능을 씁니다. 2024년 새 저장소는 혼자 구성하고 개발했습니다.",
    },
  },
  {
    id: "hanja",
    stage: "content",
    title: "밀크T 한자",
    client: "(주)천재교과서",
    start: "2022-02",
    end: "2023-10",
    role: "핵심 모듈 담당",
    points: [
      "게임형 퀘스트 코너 13종과 한자 쓰기판(Canvas)",
      "필요한 콘텐츠만 골라 빌드하는 스크립트 추가",
    ],
    stack: ["JavaScript", "CreateJS", "Canvas", "webpack"],
  },
  {
    id: "social-digital",
    stage: "content",
    title: "초등 사회 디지털교과서·교과서",
    client: "(주)천재교과서",
    start: "2021-07",
    end: "2025-01",
    role: "모듈 담당 → 유지보수 주 담당",
    points: [
      "디지털교과서(EPUB) 개발과 학습 데이터(IMS Caliper) 연동",
      "개발이 끝난 뒤 3~6학년 4종의 수정 요청 반영과 재배포",
    ],
    stack: ["JavaScript", "jQuery", "CreateJS", "webpack", "EPUB"],
    images: [
      { src: socialDigital, alt: "사회 5·6 디지털교과서" },
      { src: socialDigital2, alt: "사회 3·4 디지털교과서" },
      { src: social56, alt: "선물 고르기 게임 (사회 5·6 교과서)" },
    ],
  },
  {
    id: "english",
    stage: "content",
    title: "밀크T 초등 영어",
    client: "(주)천재교과서",
    start: "2021-03",
    end: "2023-06",
    role: "모듈 담당·차시 제작",
    points: [
      "TypeScript 코너 프레임워크로 단계별 콘텐츠 제작",
      "인터뷰 활동 코너와 진단평가 모듈 개발",
    ],
    stack: ["TypeScript", "JavaScript", "CreateJS", "webpack"],
    images: [
      { src: english, alt: "똑똑 진단평가" },
      { src: iEnglish, alt: "밀크T아이 영어" },
    ],
  },
  {
    id: "math-moral",
    stage: "content",
    title: "밀크T 초등 수학·도덕",
    client: "(주)천재교과서",
    start: "2021-03",
    end: "2022-06",
    role: "퀴즈 모듈 담당·차시 제작",
    points: [
      "Flash 콘텐츠를 HTML5로 전환",
      "드래그·그리기 퀴즈 모듈, 교과서 6종별 버전 대응",
    ],
    stack: ["JavaScript", "CreateJS", "GSAP"],
    images: [
      { src: moral, alt: "도덕" },
      { src: math, alt: "수학" },
    ],
  },
  {
    id: "music",
    stage: "content",
    title: "중학 음악 교과서",
    client: "지학사",
    start: "2021-03",
    end: "2022-01",
    role: "차시 제작",
    points: ["1·2학년 교과서 인터랙션 페이지 55개 개발"],
    stack: ["JavaScript", "jQuery"],
  },
  {
    id: "korean-hanmun",
    stage: "content",
    title: "중학 국어·한문 교과서, 영어 게임",
    client: "(주)천재교과서",
    start: "2021-01",
    end: "2021-07",
    role: "모듈 담당·차시 제작",
    points: [
      "XML 데이터로 문제를 바꾸는 HTML5 게임",
      "DVD용 오디오·스크립트 플레이어 모듈",
    ],
    stack: ["JavaScript", "jQuery", "CreateJS", "XML"],
  },
] satisfies Project[];

export type ProjectId = (typeof projects)[number]["id"];
