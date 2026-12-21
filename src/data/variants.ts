export type Variant = {
  headline: string;
  intro: string;
  stats: { value: string; label: string }[];
  featured: string[]; // projects.ts의 id, 보여 줄 순서
  skills: { group: string; items: string[] }[];
};

const web = {
  group: "웹",
  items: ["React", "Next.js", "React Router", "Vite", "Tailwind CSS", "jQuery"],
};
const app = {
  group: "앱",
  items: ["React Native", "Expo", "Zustand", "앱 웹뷰·네이티브 브리지"],
};
const language = {
  group: "언어",
  items: ["TypeScript", "JavaScript", "HTML", "CSS"],
};
const backend = {
  group: "데이터·배포",
  items: ["Supabase", "PostgreSQL 권한(RLS)", "Vercel", "EAS Build"],
};
const quality = {
  group: "빌드·품질",
  items: ["webpack", "esbuild", "Vitest", "GitHub Actions", "Biome"],
};
const graphic = {
  group: "그래픽",
  items: ["Canvas", "CreateJS", "GSAP", "SVG", "Lottie"],
};

// 버전마다 바꾸는 것은 여기만. 회사 이름이나 지원 동기는 쓰지 않는다(누구나 열 수 있는 주소)
export const variants = {
  base: {
    headline:
      "여러 화면이 함께 쓰는 공통 구조를 만들고, 끝까지 운영하는 프론트엔드 개발자입니다.",
    intro:
      "교육 출판사의 디지털 교과서와 학습 앱 30여 개를 JavaScript·TypeScript로 개발했습니다. 최근에는 React 홈페이지와 React Native 앱을 설계부터 맡았습니다.",
    stats: [
      { value: "5년", label: "프론트엔드 경력" },
      { value: "30여 개", label: "교과서·학습 앱 프로젝트" },
      { value: "23페이지", label: "React 홈페이지 단독 개발" },
    ],
    featured: ["booking", "homepage", "timer"],
    skills: [language, web, app, backend, quality, graphic],
  },
  app: {
    headline:
      "React Native 앱과 앱 안의 웹 화면을 모두 만들어 본 프론트엔드 개발자입니다.",
    intro:
      "React Native 앱 2종을 개발했고, 앱 웹뷰에서 동작하는 학습 콘텐츠에 네이티브 기능을 연동했습니다. 여러 화면이 함께 쓰는 공통 구조를 만들고 유지해 왔습니다.",
    stats: [
      { value: "2종", label: "React Native 앱 (출시 1, 단독 1)" },
      { value: "22종", label: "네이티브 브리지 연동" },
      { value: "5년", label: "프론트엔드 경력" },
    ],
    featured: ["timer", "hanjassing", "kids-korean"],
    skills: [app, language, web, quality, backend, graphic],
  },
} satisfies Record<string, Variant>;
