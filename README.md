# TimboMakes portfolio

Live site on GitHub Pages: https://timbomakes.github.io/  
Contact: TimboMakes@proton.me

I build web apps, 3D games, and Maker Tools using AI-accelerated workflows and 3D pipelines. My background is Graphic Design, IST and Business Administration, e-commerce, and Live Media. I do not write code by hand. I direct the product, UX, visual feel, and systems so rough ideas and messy no-code setups turn into working demos fast.

## What I do

- AppSheet and Google Sheets to real web apps
- AI-directed rapid prototyping
- Interactive 3D and Blender asset pipelines
- Starter kits, plugins, and maker tools

## Architecture

Built with React 19, strict TypeScript (`@total-typescript/ts-reset`), Vite, Tailwind CSS v4, GSAP (`useGSAP`), and Vitest with React Testing Library.

- `src/data/portfolio.ts` holds project cards, pillars, public code samples, archive entries, and media kit metadata.
- `src/data/products.ts` holds the 8 Polar storefront products and early-bird cutoff helper.
- `src/components/ui/` holds the modular navigation, hero, filter bar, project cards, public code samples, commercial tools section, archive section, lightbox modal, footer, and `ErrorBoundary`.
- `src/hooks/useObfuscatedEmail.ts` hydrates `TimboMakes@proton.me` on mount so scrapers do not harvest it from static HTML.
- `public/assets/products/` holds resized WebP covers (`1280w` and `640w`) for the 8 Polar listings.
- `public/assets/` holds static preview captures and `SimpleDonut.glb`.
- `public/r3f-glb-studio/` holds the deployed R3F GLB Studio v1.2 viewer (`?pack=voxel-showcase`, `?pack=low-poly-forest`).
- `public/donut.html` holds the standalone Blender donut viewer.
- `.github/workflows/ci.yml` runs typecheck, unit tests, and build on every push and PR.
- `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages.

## Local setup

```bash
npm install
npm run dev
```

Verification:

```bash
npx tsc --noEmit
npm test
npm run build
```

## Commercial Tools & Workflow

All 4 Studio Products, the Creative Technologist Workflow Kit, both \$0 Pay What You Want Lead Magnets, and the 5-in-1 [TimboMakes All-Access Suite](https://buy.polar.sh/polar_cl_hGUWPtilMvz2sNutcWvvUPecgzGucS4iHS8d20t5cQz) (\$99 early-bird / \$129 regular, ends Jan 25, 2027) are listed in the [Commercial Tools & Workflow](https://timbomakes.github.io/#commercial-tools) section.

## Site structure

- **Featured builds (4 cards, no duplicates):** CoreSync Logistics (B2B warehouse portal demo replacing Sheets, AppSheet, and Softr), Dragon Trap V3 (3D puzzle-action game heading toward Steam), Kaizen Garden V2 (3D Kyoto Zen courtyard habit tracker), and Bethlehem Wing Tracker V2 (community wing guide PWA).
- **Public code samples (5 repos):** Live links and source repos for Dragon Trap V3, Kaizen Garden V2, CoreSync Logistics Inventory Portal, Bethlehem Wing Tracker V2, and Low-Poly Props Pack V1, plus a note on upcoming Phase 2 MIT `*-core` repos.
- **Commercial Tools & Workflow (8 Polar cards):** TimboMakes All-Access Suite, 4 Studio Products (`Brand Kit Studio`, `R3F GLB Studio`, `OST Studio`, `Workspace Studio`), Creative Technologist Workflow Kit, and 2 free Lead Magnets.
- **3D packs & pipelines (2 cards):** Low-Poly Forest Pack V3 (6 Draco-compressed Blender props, 391 KB down to 154 KB) and the MagicaVoxel to Blender to R3F Pipeline (6,882 voxels to a 27.4 KB watertight Draco `.glb`).
- **Early experiments archive (collapsed):** Earlier V1 and V2 prototypes including Dragon Trap V1/V2, Kaizen Garden V1, Bethlehem Wing Tracker V1, Simple Donut 3D, and the Kaizen Garden media kit gallery.

## Credits

Agent workflow skills and references used across these projects:

- **Matt Pocock** ([mattpocock/skills](https://github.com/mattpocock/skills), MIT): `tdd`, `code-review`, `diagnosing-bugs`, `writing-for-agents`, and `improve-codebase-architecture`, plus the [Dictionary of AI Coding](https://github.com/mattpocock/dictionary-of-ai-coding) reference.
- **Lauren Tan (`@poteto`)** ([poteto/plugins](https://github.com/poteto/plugins), MIT): `unslop` prose-editing skill from `pstack`.
