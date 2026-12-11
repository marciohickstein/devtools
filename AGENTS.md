# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Layout

Two independent npm projects (no root workspace): `backend/` (Express, CommonJS, port 3003) and `frontend/` (React 18 + Vite + Bootstrap, ESM, port 8888). `./install-packages.sh` runs `npm install` in both. Code comments and commit messages are in Portuguese.

## Commands

Backend (`cd backend`): `npm run dev` (nodemon), `npm start`, `npm run lint`, `npm test` (Jest). Single test: `npx jest __tests__/crypto.test.js` or `npx jest -t "name"`.

Frontend (`cd frontend`): `npm run dev`, `npm run build`, `npm run lint` (zero warnings allowed), `npm test` (Node's built-in runner, `node --test`, not Jest/Vitest). Single test: `node --test src/utils/crc32.test.js`.

Full stack: `docker compose up --build` serves everything on http://localhost:8888 (`docker-compose.dev.yml` for dev).

## Architecture

- **Some tools run only in the browser, others call the backend.** CRC32 is computed client-side (`frontend/src/utils/crc32.js`, no API). Hashes (md5/sha*), Base64, URL encode/decode, `/connect` (port checker), `/externalip` and `/ping` go to the backend. Backend app is built in `backend/src/app.js` (exported without listening; `server.js` calls `listen`), with routes -> controllers -> domain classes (`crypto/`, `base64/`, `url/`, `utils/network.js`).
- **Adding a backend endpoint requires updating the route list in three places**: `app.js`, the Vite dev proxy regex in `frontend/vite.config.js`, and the `location` regex in `frontend/nginx.conf`. In production nginx (the frontend container) is the only public entry; the backend has no published port and is reached over the Docker network.
- `/connect` is rate-limited in nginx (10 req/min per IP) so the server can't be used as a port scanner; `backend/__tests__/ssrf.test.js` covers target validation. Keep both when touching it.
- Frontend UI is a Bootstrap tab layout in `App.jsx`; each tool is a component in `frontend/src/components/` wired to a `data-bs-target` pane. No client router.
- nginx sends a strict CSP (`connect-src 'self'`, only jsdelivr for CSS/fonts), so new external resources need the header updated.
- Backend CORS allows `ALLOWED_ORIGINS` (comma-separated env) or localhost:8888 by default.

## CI/CD (`.github/workflows/ci-cd.yml`)

Backend: lint, `npm audit --audit-level=high`, tests. Frontend: lint, tests, audit, build. Plus Semgrep (SAST), ZAP baseline against the docker-compose stack (DAST, rules in `.zap/rules.tsv`), and on push to master an SSH deploy of the exact commit. Actions are pinned by SHA. Design specs/plans live in `docs/superpowers/`.
