# taew00kim.github.io

김태우의 포트폴리오 사이트입니다. Vite, React, TypeScript, 일반 CSS로 만들었고, 인쇄물처럼 읽히는 한 단 문서 형태입니다.

- 문구와 이미지 경로는 국문 `src/data.ts`, 영문 `src/data.en.ts`에 있고, 컴포넌트는 `src/components`와 `src/en`에 있습니다.
- 화면에 보일 프로젝트는 `projectGroups`의 `ids`로, 크게 보일 사례는 `src/components/Projects.tsx`의 `FEATURED_IDS`로 정합니다.
- `npm install`, `npm run dev`로 개발하고 `npm run build`로 `dist/`를 만듭니다.
- 인쇄(A4)하면 프로젝트 상세가 모두 펼쳐진 채 출력됩니다.
- `main`에 푸시하면 `.github/workflows/deploy.yml`이 GitHub Pages로 배포합니다. 저장소 설정의 Pages 소스는 GitHub Actions로 둡니다.
- 이력서 PDF는 `public/resume.pdf`입니다.
