# 청운지림

**현대청운고 지식공동체 공식 활동기록 시스템**

청운지림은 현대청운고 지식공동체의 회원 정보와 지식 활동(Knowledge, Response 등)을 공식으로 기록하기 위한 웹 서비스입니다. 이 시스템의 DB가 공동체 공식 활동기록의 기준(Source of Truth)이 되는 것을 목표로 합니다.

> ⚠️ **현재 상태: 프로토타입**
> 지금은 **회원가입 / 로그인 / 로그아웃**과 **Knowledge 작성·목록·상세·수정·삭제**(대분야·자유태그·출처정보 포함)까지 구현된 단계입니다. Response, 활동일 계산 등은 아직 없습니다. 전체 기능 범위는 `지식공동체 시스템 전체 기능명세서 v1.0`(레포 루트에 원문 포함)을 기준으로 합니다.

---

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 런타임 | Node.js (22 이상, `better-sqlite3` 요구사항) |
| 서버 | [Express 5](https://expressjs.com/) |
| 데이터베이스 | SQLite ([better-sqlite3](https://github.com/WiseLibs/better-sqlite3)) |
| 비밀번호 암호화 | [bcryptjs](https://github.com/dcodeIO/bcrypt.js) |
| 로그인 유지 | [express-session](https://github.com/expressjs/session) (쿠키 기반 세션) |
| 프론트엔드 | [Vue 3](https://vuejs.org/) + [Vite](https://vite.dev/) + [vue-router](https://router.vuejs.org/) (`frontend/` 폴더, 별도 프로젝트) |

---

## 설치 및 실행

### 1. 준비물

- [Node.js](https://nodejs.org/) 22 이상 (`node -v`로 확인)
- Git

### 2. 레포 받기 & 패키지 설치

백엔드(API)와 프론트엔드(화면)가 분리되어 있어서, 각각 설치해야 합니다.

```bash
git clone https://github.com/chung-un-ji-rim/chung-un-ji-rim.git
cd chung-un-ji-rim
npm install          # 백엔드(API) 의존성

cd frontend
npm install           # 프론트엔드(Vue) 의존성
```

### 3. 실행 (서버 2개를 동시에 켜야 함)

**터미널 1 — 백엔드(API), 레포 루트에서:**

```bash
npm start
```

`서버 실행 중: http://localhost:3000`이 뜨면 성공입니다.

**터미널 2 — 프론트엔드(화면), `frontend` 폴더에서:**

```bash
npm run dev
```

`Local: http://localhost:5173/`이 뜨면 성공입니다.

**브라우저에서는 3000이 아니라 `http://localhost:5173` 로 접속하세요.** Vite 개발서버가 API 요청만 자동으로 3000번(백엔드)으로 전달해줍니다.

서버를 끄려면 각 터미널에서 `Ctrl + C`를 누릅니다.

### 데이터베이스

- 서버를 처음 실행하면 프로젝트 폴더에 `database.db` 파일이 자동으로 만들어지고, `users` 테이블이 없으면 생성됩니다. 따로 DB를 설치하거나 설정할 필요가 없습니다.
- `database.db`는 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다. 즉, 가입한 계정은 **각자 컴퓨터에만** 저장됩니다.
- DB를 초기화하고 싶으면 서버를 끈 뒤 `database.db` 파일을 지우고 다시 실행하면 됩니다.

---

## 환경 변수

현재 코드는 **환경 변수를 사용하지 않습니다.** 아래 값들은 `script.js` 안에 직접 적혀 있습니다.

| 항목 | 현재 값 | 위치 |
|---|---|---|
| 서버 포트 | `3000` | `script.js`의 `app.listen(3000, ...)` |
| 세션 secret | 코드에 고정된 문자열 | `script.js`의 `session({ secret: ... })` |
| DB 파일 경로 | 프로젝트 폴더의 `database.db` | `script.js`의 `new Database(...)` |

> 실제 배포 전에는 세션 secret 같은 값을 `.env` 등 환경 변수로 분리하는 것이 일반적입니다. (아래 로드맵 참고)

---

## 폴더 구조

```
chung-un-ji-rim/
├── script.js                        # 서버 (Express): 회원가입·로그인·세션 API, Knowledge API, DB 초기화
├── frontend/                         # 화면 (Vue + Vite, 별도 프로젝트 — 자체 package.json)
│   ├── src/
│   │   ├── views/Feed.vue             # 메인 페이지: 회원가입·로그인·로그아웃 폼, Knowledge 작성 폼, 피드
│   │   ├── views/PostDetail.vue       # Knowledge 상세/수정 페이지 (/knowledge/:id)
│   │   ├── api.js                     # 백엔드 API 호출 함수 모음
│   │   ├── categories.js              # 14개 공식 대분야 목록
│   │   ├── router/index.js            # vue-router 라우트 설정
│   │   └── main.js, App.vue           # 앱 진입점
│   └── vite.config.js                # 개발 서버 설정 (API proxy 포함)
├── package.json       # 백엔드 프로젝트 정보, 의존성, 실행 스크립트
├── package-lock.json  # 백엔드 의존성 버전 고정
├── CONTRIBUTING.md    # Git/GitHub 협업 가이드 (처음 쓰는 사람용)
├── CLAUDE.md          # Claude Code용 레포 안내
├── 지식공동체 시스템 전체 기능명세서 v1.0.txt   # 전체 기능명세서 원문
├── LICENSE            # MIT 라이선스
└── .gitignore         # node_modules/, database.db, frontend/node_modules/, frontend/dist/ 제외
```

> `database.db`, `node_modules/`, `frontend/node_modules/`, `frontend/dist/`는 실행·설치·빌드 후에 생기는 파일이라 레포에는 없습니다.

---

## 구현된 기능 (프로토타입)

### 회원가입

- 아이디와 비밀번호를 입력해 가입합니다.
- 비밀번호는 그대로 저장하지 않고 **bcrypt로 해시**해서 저장합니다.
- 아이디는 중복될 수 없습니다 (DB의 `UNIQUE` 제약). 이미 있는 아이디면 `이미 있는 아이디예요.`를 돌려줍니다.
- 아이디나 비밀번호가 비어 있으면 안내 메시지를 돌려줍니다.

### 로그인

- 아이디로 사용자를 찾고, 입력한 비밀번호를 저장된 해시와 비교합니다.
- 성공하면 세션에 아이디를 저장해 로그인 상태를 유지합니다.
- 실패 시 `존재하지 않는 아이디예요.` 또는 `비밀번호가 틀렸어요.`를 돌려줍니다.

### 로그인 상태 확인

- 메인 페이지의 **로그인 상태 확인** 버튼을 누르면 현재 로그인한 아이디를 보여주고, 로그인하지 않았으면 `로그인 안 되어 있음`을 보여줍니다.

### 로그아웃

- 로그아웃 버튼을 누르면 현재 세션을 삭제합니다.

### Knowledge 작성 / 목록 / 상세 / 수정 / 삭제

- 로그인한 사용자만 제목(`title`)·내용(`content`)·대분야(`category`)로 글을 작성할 수 있고, 출처(`source`)·자유태그(`tags`)는 선택사항입니다.
- **대분야**: 명세서(KNW-003)의 14개 공식 대분야 중 하나를 반드시 골라야 합니다 (`선택 안 함`은 유효한 값으로 치지 않고 서버가 거부합니다).
- **자유태그** (KNW-004): 쉼표로 여러 개 입력할 수 있고, `tags`/`post_tags` 테이블로 다대다 관계로 저장됩니다. 같은 태그 이름은 하나로 합쳐집니다.
- **출처정보** (KNW-002): 선택사항 텍스트 한 줄.
- **수정** (KNW-007): 작성자 본인만 제목·내용·출처·태그를 수정할 수 있고, 수정해도 `created_at`(공식 등록시각)은 바뀌지 않습니다.
- 메인 페이지 피드에 전체 글이 최신순으로 나열되고, 제목을 누르면 `/knowledge/:id` 상세 페이지로 이동해 작성자·분야·내용·출처·태그를 볼 수 있습니다.
- 각 글에는 **작성자 본인에게만** 삭제 버튼과 수정 폼이 보이고, 서버에서도 작성자 본인인지 다시 확인합니다.

### API 목록

| 메서드 | 경로 | 요청 데이터 | 설명 |
|---|---|---|---|
| `POST` | `/signup` | `username`, `password` (form-urlencoded) | 회원가입 |
| `POST` | `/login` | `username`, `password` (form-urlencoded) | 로그인, 세션 생성 |
| `GET` | `/me` | 없음 | 현재 로그인한 아이디 확인 |
| `POST` | `/logout` | 없음 | 현재 세션 종료 |
| `POST` | `/post` | `title`, `content`, `category`, `source?`, `tags?` (form-urlencoded) | Knowledge 작성 (로그인 필요) |
| `POST` | `/getPosts` | 없음 | 전체 Knowledge 목록 (최신순, 각 글에 `tags` 배열 포함) |
| `POST` | `/getPost` | `id` (form-urlencoded) | Knowledge 하나 조회 (`tags` 배열 포함, 없으면 `null`) |
| `POST` | `/editPost` | `id`, `title`, `content`, `source?`, `tags?` (form-urlencoded) | Knowledge 수정 (작성자 본인만) |
| `POST` | `/deletePost` | `id` (form-urlencoded) | Knowledge 삭제 (작성자 본인만, 태그 연결도 함께 삭제) |

`/getPosts`·`/getPost`는 JSON, 나머지는 **한국어 텍스트**를 응답으로 돌려줍니다. 화면(`frontend/`)은 더 이상 Express가 정적 파일로 제공하지 않고, 개발 중엔 Vite(5173)가, 배포 시엔 `frontend/dist`를 Express가 서빙합니다 (설치 및 실행 참고).

### DB 구조

`users` 테이블

| 컬럼 | 타입 | 설명 |
|---|---|---|
| `id` | INTEGER | 기본키, 자동 증가 |
| `username` | TEXT | 아이디 (중복 불가, 필수) |
| `password` | TEXT | bcrypt 해시된 비밀번호 (필수) |

`posts` 테이블 (Knowledge)

| 컬럼 | 타입 | 설명 |
|---|---|---|
| `id` | INTEGER | 기본키, 자동 증가 |
| `username` | TEXT | 작성자 아이디 (필수) |
| `title` | TEXT | 제목 (필수) |
| `content` | TEXT | 내용 (필수) |
| `category` | TEXT | 대분야, 14개 중 하나 (필수, 기본값 `'선택 안 함'`이지만 그 값은 서버가 거부함) |
| `source` | TEXT | 출처 (선택사항) |
| `created_at` | DATETIME | 작성 시각 (기본값: 현재 시각, 수정해도 안 바뀜) |

`tags` 테이블 — 태그 이름 하나당 한 행 (중복 방지용 `UNIQUE`)

| 컬럼 | 타입 | 설명 |
|---|---|---|
| `id` | INTEGER | 기본키, 자동 증가 |
| `name` | TEXT | 태그 이름 (중복 불가, 필수) |

`post_tags` 테이블 — `posts`와 `tags`의 다대다 연결 테이블 (글 하나에 태그 여러 개)

| 컬럼 | 타입 | 설명 |
|---|---|---|
| `post_id` | INTEGER | `posts.id` |
| `tag_id` | INTEGER | `tags.id` |

### 아직 없는 것

현재 코드 기준으로 아래 기능은 아직 없습니다.

- 회원 정보 수정 / 탈퇴
- Response(댓글), Reaction·Recommend·Save, 활동일 계산(Activity Engine)
- 세션 저장소: 기본 메모리 저장소를 쓰기 때문에 **서버를 재시작하면 로그인이 풀립니다.** (계정·글 데이터 자체는 `database.db`에 남아 있습니다.)

---

## 로드맵

기능명세서(`지식공동체 시스템 전체 기능명세서 v1.0`) 기준으로 다음 단계를 진행할 예정입니다.

### 다음 단계

1. ~~**Knowledge 등록 보완**~~ (명세서 PART 3) — **완료**
   - ✅ 회원이 신규 Knowledge를 등록 (KNW-001)
   - ✅ 대분야(14개 공식 대분야), 자유태그, 출처정보 저장 (KNW-002~004)
   - ✅ 작성자 본인의 Knowledge 수정. 수정해도 공식 활동 시각은 바뀌지 않음 (KNW-007)
2. **Response 등록** (명세서 PART 4)
   - 대상 Knowledge에 연결된 Response 작성 (RSP-001)
   - 작성자·내용·공식 등록시각 저장 (RSP-002)
3. **활동일 계산** (명세서 PART 5, Activity Engine)
   - KST(한국 시간) 기준 일별 공식 활동 여부 계산 (ACT-001)
   - 해당 날짜에 신규 Knowledge / Response / PASS 중 하나가 있으면 활동 완료
   - Reaction·Recommend·Save는 활동으로 계산하지 않음 (ACT-002)

### 그 이후

- 세션 secret 등 설정값의 환경 변수 분리
- Recommend · Save (PART 4)
- 3일·3분야 진행도, 최근 28일 활동률 (PART 5)
- PASS · 휴면, 큐레이터 기능, Weekly / Monthly / Annual 등 (PART 6 이후)

---

## 협업

처음 Git/GitHub을 쓰는 팀원은 [CONTRIBUTING.md](./CONTRIBUTING.md)를 먼저 읽어주세요. `main`에 직접 작업하지 않고, 브랜치 → PR → 리뷰 → merge 순서로 진행합니다.

## 라이선스

[MIT License](./LICENSE)
