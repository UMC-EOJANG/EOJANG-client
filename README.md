# EOJANG

🔗 **배포 주소**: https://eojang-client.vercel.app

## 🛠️ 기술 스택

| 분류      | 사용 기술               |
| --------- | ----------------------- |
| Framework | Next.js 16 (App Router) |
| Language  | TypeScript              |
| Styling   | vanilla-extract         |
| Lint      | ESLint                  |
| CI / CD   | GitHub Actions / Vercel |

## 🚀 시작하기

Node.js 22 버전(22.18 이상)을 사용합니다. `node -v`로 확인해 주세요.

```bash
git clone https://github.com/UMC-EOJANG/EOJANG-client.git
cd EOJANG-client
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

| 명령어          | 설명           |
| --------------- | -------------- |
| `npm run dev`   | 개발 서버 실행 |
| `npm run build` | 빌드           |
| `npm run lint`  | 코드 규칙 검사 |

## 🌿 브랜치 전략

| 브랜치          | 용도                           |
| --------------- | ------------------------------ |
| `main`          | 실제 배포                      |
| `develop`       | 개발 내용을 모으는 기본 브랜치 |
| `종류/작업내용` | 작업 브랜치 (예: `feat/login`) |

1. 이슈를 만들고 `develop`에서 작업 브랜치를 만듭니다.
2. 작업 후 `develop`으로 PR을 올립니다.
3. CI를 통과하고 1명 이상 승인을 받으면 **Squash and merge**로 합칩니다.
4. 배포할 때는 `develop` → `main` PR을 **Merge commit**으로 합칩니다.

## 📝 커밋 규칙

`종류: 작업 내용` 형식으로 적습니다. (예: `feat: 로그인 화면 구현`)

| 종류       | 설명                     |
| ---------- | ------------------------ |
| `feat`     | 새 기능                  |
| `fix`      | 버그 수정                |
| `style`    | UI / 스타일              |
| `refactor` | 동작 변경 없는 코드 개선 |
| `chore`    | 설정, 패키지             |
| `docs`     | 문서                     |
