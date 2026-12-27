# Project-Specific Guidelines

## Project Overview
- **Name:** TimboMakes Portfolio Hub (TimboSliceDMG.github.io)
- **Type:** Static React + TypeScript + Vite Portfolio Site (GitHub Pages)
- **Obsidian Doc:** `C:\Users\timot\Documents\DevVault\01_Projects\timbomakes-portfolio\timbomakes-portfolio.md`

## Local Commands
- Dev server: `npm run dev`
- Unit tests: `npm test`
- Full verify (pre-push): `npx tsc --noEmit && npm test && npm run build`
- Local DB seed/reset (if applicable): `npm run db:seed` / `npm run db:reset`

## Project-Specific Notes
- Follow root `AGENTS.md` for V2 stack engineering, R3F performance, AAA game feel, Web Audio, GSAP UI/UX, and security rules, and append project-specific decisions / tuned `GAME_CONFIG` values to its **Agent Update Log**.
- **Anti-Hallucination & Grounding Check (Strict):** Verify all file paths, symbols, package versions, schemas, env vars, and API signatures against actual files or tools before referencing them; never claim tests, builds, or visual checks passed without running them in the current turn; state unknowns explicitly instead of guessing.
- Keep `.github/workflows/ci.yml` running `tsc --noEmit`, `npm test`, and `npm run build` on PRs and `main`.
- Use short feature/fix branches (`feat/...`, `fix/...`) -> Pull Request -> green CI -> squash-merge on active/flagship repos.
- Pair Vitest with React Testing Library for UI interactions; add Playwright + `@axe-core/playwright` smoke/a11y tests and a "Measured Results" metrics table (Lighthouse, LCP, gzipped JS bundle, `.glb` size, FPS) on flagship repos.
- Pre-push security check: verify zero hardcoded secrets, zero PII/client data leaks in public demos, and no `.env*` or `*.tsbuildinfo` files staged.
- Never use em-dashes, en-dashes, or double-dash prose punctuation in any UI copy, comments, or documentation. Use commas, periods, colons, parentheses, or a single hyphen (`-`) instead.
- Trim `include_only` in `.agents/plugins.json` to only the MCP plugins this repo needs (`blender-3d`, `sqlite-local`).
