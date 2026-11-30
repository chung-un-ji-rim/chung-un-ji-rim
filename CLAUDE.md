# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install     # install dependencies
npm start        # runs `node script.js`, serves on http://localhost:3000
```

There is no lint config and no real test suite (`npm test` is a placeholder that exits with an error). There is no watch/reload — after any change to `script.js`, the server must be manually restarted (`Ctrl+C` then `npm start`) for the change to take effect.

The SQLite file `database.db` is created automatically on first run from the `CREATE TABLE IF NOT EXISTS` statements at the top of `script.js`. Since existing tables are not altered automatically, adding or changing a column requires either deleting `database.db` and restarting (loses all data) or manually running an `ALTER TABLE`.

## Architecture

This is a small Express + SQLite app with **no build step and no frontend framework** — plain HTML/CSS/JS served as static files alongside the server.

- **`script.js`** — the entire backend: Express app setup, all `db.exec(...)` table definitions, all routes, and `app.listen`. There is no router/controller split; every endpoint is a top-level `app.get`/`app.post` call in this one file.
- **`index.html` + `client.js`** — the main page: signup/login/logout forms, the post-creation form, and the feed (rendered client-side by `client.js`'s `loadPosts()`, which fetches `/getPosts` and injects HTML).
- **`knowledge.html` + `knowledge.js`** — the single-post detail page at `/knowledge/:id` (served via `res.sendFile` from the catch-all Express route, not a static file). `knowledge.js` reads the id from `window.location.pathname`, fetches `/getPost`, and renders the post plus an inline edit form when the viewer is the post's author.
- **Auth** is session-based (`express-session`, default in-memory store — sessions are lost on every server restart). `req.session.userId` holds the logged-in username; there is no separate numeric user id used at runtime.
- **Data model**: `users` (username/password hash), `posts` (one row per Knowledge entry: title/content/category/source), and a many-to-many `tags` ↔ `post_tags` ↔ `posts` relationship for free tags. `category` is a fixed 14-value enum enforced only in application code (the DB column is just `TEXT`); the placeholder value `'선택 안 함'` is rejected server-side rather than treated as a valid category.
- **XSS**: all user-supplied text (title, content, username, category, source, tags) must be passed through the `escapeHtml()` helper before being inserted via `innerHTML`. This helper is **duplicated** independently in `client.js` and `knowledge.js` (no shared module) — when adding a new field that gets rendered, escape it in both files.
- Passwords are hashed with `bcryptjs` before storage; never store or log plaintext passwords.
- Ownership checks (edit/delete) compare `post.username === req.session.userId` — always re-check on the server even though the client also hides the corresponding UI.

## Project context

This project exists to be the system of record for "청운지림," a small community's official knowledge-sharing log, per `지식공동체 시스템 전체 기능명세서 v1.0` (not included in the repo as a file, only referenced). `README.md` tracks which parts of that spec are implemented vs. pending — check it before assuming a feature (e.g. Response/comments, the Activity Engine, Curator workflows) exists.

Git workflow: see `CONTRIBUTING.md`. Never commit directly to `main` — branch, push, open a PR via `gh pr create`, merge via PR.
