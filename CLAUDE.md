# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install                 # repo root: Express/API deps
npm start                    # runs `node script.js`, API on http://localhost:3000

cd frontend
npm install                  # frontend deps
npm run dev                  # Vite dev server on http://localhost:5173 (proxies API calls to :3000)
npm run build                # builds frontend/dist for production
```

Two servers run side by side in development: Express (API, :3000) and Vite (frontend, :5173). During development, open `http://localhost:5173`, not :3000 — the Vite dev server proxies `/signup`, `/login`, `/logout`, `/me`, `/post`, `/getPosts`, `/getPost`, `/editPost`, `/deletePost` to the Express server (see `frontend/vite.config.js`). In production, Express serves `frontend/dist` directly and falls back to `frontend/dist/index.html` for any non-API route (so `vue-router`'s client-side routes work on a hard refresh) — run `npm run build` in `frontend/` before relying on this.

There is no lint config and no real test suite (`npm test` is a placeholder that exits with an error). `script.js` has no watch/reload — after any change, the server must be manually restarted (`Ctrl+C` then `npm start`) for the change to take effect. Vite hot-reloads `frontend/` changes automatically.

The SQLite file `database.db` is created automatically on first run from the `CREATE TABLE IF NOT EXISTS` statements at the top of `script.js`. Existing tables are **not** altered automatically — adding or changing a column requires either deleting `database.db` and restarting (loses all data) or manually running an `ALTER TABLE`.

## Architecture

Express + SQLite API backend, Vue (Vite) SPA frontend. No shared types/validation between them — field names and expectations must be kept in sync by hand.

- **`script.js`** — the entire backend: Express app setup, all `db.exec(...)` table definitions, all routes, and `app.listen`. No router/controller split; every endpoint is a top-level `app.get`/`app.post` call in this one file. All routes respond with either plain Korean text (`res.send`, e.g. `"로그인 성공! ..."`, `"존재하지 않는 아이디예요."`) or JSON (`res.json`) — there's no consistent envelope, so the frontend has to know per-endpoint which it's getting.
- **`frontend/`** — a separate Vite + Vue project (its own `package.json`/`node_modules`, gitignored).
  - `src/views/Feed.vue` — the main page: auth forms, the post-creation form, and the feed list.
  - `src/views/PostDetail.vue` — `/knowledge/:id`, reads the post and shows an inline edit form when the viewer is the author.
  - `src/api.js` — thin fetch wrappers for every backend endpoint; add new endpoints here rather than calling `fetch` directly from a component.
  - `src/categories.js` — the 14 fixed category values shared across the create/edit forms.
  - Vue's `{{ }}` interpolation escapes output by default, so there's no manual HTML-escaping helper needed here (unlike the pre-Vue version of this app).
- **Auth** is session-based (`express-session`, default in-memory `MemoryStore` — sessions are lost on every server restart). `req.session.userId` holds the logged-in **username**; there is no separate numeric user id used at runtime.
- **Data model**: `users` (username/password hash), `posts` (one row per Knowledge entry: title/content/category/source), and a many-to-many `tags` ↔ `post_tags` ↔ `posts` relationship for free tags, via the `linkTags()`/`getTagsForPost()` helpers in `script.js`. `category` is a fixed 14-value enum enforced only in application code (the DB column is just `TEXT`); the placeholder value `'선택 안 함'` is rejected server-side rather than treated as a valid category.
- Passwords are hashed with `bcryptjs` before storage; never store or log plaintext passwords.
- Ownership checks (edit/delete) compare `post.username === req.session.userId` on the server — always re-verify there even though the frontend also hides the corresponding UI for non-owners.
- When adding a field to `posts`, update in lockstep: the `CREATE TABLE` in `script.js`, the `/post` and `/editPost` handlers (insert/update + any required-field validation), `linkTags`-style read-back in `/getPost`/`/getPosts` if relevant, and both `Feed.vue` (create form + feed display) and `PostDetail.vue` (detail + edit form) on the frontend.

## Project context

This project exists to be the system of record for "청운지림," a small community's official knowledge-sharing log, per `지식공동체 시스템 전체 기능명세서 v1.0` (included in the repo root as a `.txt` file). `README.md` tracks which parts of that spec are implemented vs. pending — check it before assuming a feature (e.g. Response/comments, the Activity Engine, Curator workflows) exists.

Git workflow: see `CONTRIBUTING.md`. Never commit directly to `main` — branch, push, open a PR via `gh pr create`, merge via PR.
