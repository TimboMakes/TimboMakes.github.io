import type {
  ArchiveItem,
  FilterCategory,
  MediaKitItem,
  PillarItem,
  ProjectItem,
  StoreProductItem,
  StorePromoInfo,
} from '../types/portfolio';

export const GITHUB_PROFILE_URL = 'https://github.com/TimboMakes';

export const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'webapp', label: 'Web Apps' },
  { value: '3dgame', label: '3D & Games' },
  { value: 'tools', label: 'Tools & Packs' },
];

export const WHAT_I_DO_PILLARS: PillarItem[] = [
  {
    label: 'AppSheet & Sheets to Web Apps',
    className: 'text-sky-200',
  },
  {
    label: 'AI-Directed Rapid Prototyping',
    className: 'text-emerald-200',
  },
  {
    label: 'Interactive 3D & Blender Pipelines',
    className: 'text-amber-200',
  },
  {
    label: 'Starter Kits & Maker Tools',
    className: 'text-cyan-200',
  },
];

export const FEATURED_BUILDS: ProjectItem[] = [
  {
    id: 'coresync-logistics',
    monogram: 'CS',
    monogramClassName:
      'from-sky-500/25 to-indigo-500/25 border-sky-400/40 text-sky-200',
    title: 'CoreSync Logistics - Inventory & Client Portal',
    description:
      'Replaced a messy Google Sheets, AppSheet, and Softr warehouse setup with one working web portal. Switch between Admin and Client roles to test the shipment ledger, QR scanner, and lazy-loaded 6-tab Excel and PDF exports. Moving those heavy exports to lazy loading cut the initial JS bundle from 425 kB to 214 kB gzipped.',
    categories: ['webapp'],
    badges: [
      {
        label: 'No Login Demo',
        className: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40 font-bold',
      },
      {
        label: 'B2B Portal',
        className: 'bg-sky-500/15 text-sky-300 border-sky-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/coresync-portal-preview.webp',
    imageAlt: 'CoreSync Logistics Inventory and Client Portal live preview',
    imageClassName: 'object-top',
    imageBadge: 'Interactive B2B Portal',
    imageBadgeClassName: 'text-sky-200',
    tags: [
      { label: 'AppSheet Conversion', className: 'text-sky-200' },
      { label: 'Role Switching', className: 'text-emerald-200' },
      { label: 'Excel + PDF Exports', className: 'text-slate-200' },
      { label: 'QR Scanner', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'Launch Live Demo',
      href: 'https://timbomakes.github.io/inventory-portal-demo/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboMakes/inventory-portal-demo',
      external: true,
    },
  },
  {
    id: 'dragon-trap-v3',
    monogram: 'DT',
    monogramClassName:
      'from-emerald-500/25 to-amber-500/25 border-amber-400/40 text-amber-200',
    title: 'Dragon Trap V3',
    description:
      'Push blocks to corner dragons using real-time BFS territory checks, unlock relics in the 4-Relic Armory, and inspect your champion in 360 degrees. Built with custom Blender .glb models, bloom post-processing, and a 7-track synthwave soundtrack made in Web Audio. This is my main active game project, heading toward a full Steam release.',
    categories: ['3dgame'],
    badges: [
      {
        label: 'Road to Steam',
        className: 'bg-amber-400/20 text-amber-300 border-amber-400/45 font-bold',
      },
      {
        label: '3D Game',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/dragon-trap-v3-preview.webp',
    imageAlt: 'Dragon Trap V3 3D isometric dungeon gameplay preview',
    imageClassName: 'object-center',
    imageBadge: '60fps 3D Gameplay',
    imageBadgeClassName: 'text-emerald-200',
    tags: [
      { label: 'Isometric 3D', className: 'text-amber-200' },
      { label: 'Blender GLB', className: 'text-slate-200' },
      { label: 'Web Audio OST', className: 'text-slate-200' },
      { label: 'Steam Track', className: 'text-emerald-200' },
    ],
    primaryLink: {
      label: 'Play 3D Game',
      href: 'https://timbomakes.github.io/dragon-trap-v3/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboMakes/dragon-trap-v3',
      external: true,
    },
  },
  {
    id: 'kaizen-garden-v2',
    monogram: 'KG',
    monogramClassName:
      'from-emerald-500/25 to-amber-500/25 border-amber-400/40 text-emerald-200',
    title: 'Kaizen Garden V2',
    description:
      'Completing daily habits grows a 7-stage procedural Bonsai inside a Kyoto Zen courtyard, rakes the sand, and unlocks 8 relics. Camera moves run on GSAP, and every chime and ambient tone is generated directly by the Web Audio API.',
    categories: ['3dgame', 'webapp'],
    badges: [
      {
        label: 'Live 3D App',
        className: 'bg-sky-400/15 text-sky-300 border-sky-400/35 font-bold',
      },
      {
        label: 'Habit Tracker',
        className: 'bg-violet-500/15 text-violet-300 border-violet-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/kaizen-night-clean.webp',
    imageAlt: 'Kaizen Garden V2 3D Kyoto Zen Courtyard preview',
    imageClassName: 'object-center',
    imageBadge: '3D Courtyard Preview',
    imageBadgeClassName: 'text-amber-200',
    tags: [
      { label: '3D Courtyard', className: 'text-amber-200' },
      { label: 'Procedural Bonsai', className: 'text-slate-200' },
      { label: 'Web Audio', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'Launch 3D App',
      href: 'https://timbomakes.github.io/kaizen-garden-v2/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboMakes/kaizen-garden-v2',
      external: true,
    },
  },
  {
    id: 'bethlehem-wing-tracker-v2',
    monogram: 'BW',
    monogramClassName:
      'from-orange-500/25 to-rose-500/25 border-orange-400/40 text-orange-200',
    title: 'Bethlehem Wing Tracker V2',
    description:
      'Built for tracking wing spots around Bethlehem, PA without juggling group chats and notes. Users rate places across three weighted categories, browse a dark-mode Leaflet map, and stamp a Wing Passport backed by Supabase Postgres and Row-Level Security.',
    categories: ['webapp'],
    badges: [
      {
        label: 'Live PWA',
        className: 'bg-sky-400/15 text-sky-300 border-sky-400/35 font-bold',
      },
      {
        label: 'Community App',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/wing-tracker-v2-preview.webp',
    imageAlt: 'Bethlehem Wing Tracker V2 community PWA preview',
    imageClassName: 'object-top',
    imageBadge: 'Live PWA Preview',
    imageBadgeClassName: 'text-amber-200',
    tags: [
      { label: 'Supabase RLS', className: 'text-amber-200' },
      { label: 'Leaflet Map', className: 'text-slate-200' },
      { label: 'Weighted Rankings', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'Launch Live PWA',
      href: 'https://timbomakes.github.io/bethlehem-wing-tracker-v2/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboMakes/bethlehem-wing-tracker-v2',
      external: true,
    },
  },
];

export const TOOLS_AND_PACKS: ProjectItem[] = [
  {
    id: 'workspace-studio',
    monogram: 'WS',
    monogramClassName:
      'from-sky-500/25 to-blue-500/25 border-sky-400/40 text-sky-200',
    title: 'Workspace Studio',
    description:
      'Local Antigravity MCP App plugin for organizing project folders with drag-and-drop Move Plans, running workspace hygiene audits, syncing Obsidian DevVault canvases, and editing reusable workflow cards without rebuilding.',
    categories: ['tools'],
    badges: [
      {
        label: 'MCP App Plugin',
        className: 'bg-sky-500/15 text-sky-300 border-sky-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/workspace-studio-preview.webp',
    imageAlt: 'Workspace Studio Antigravity MCP App plugin folder organizer preview',
    imageClassName: 'object-top',
    imageBadge: 'Local MCP App',
    imageBadgeClassName: 'text-sky-200',
    tags: [
      { label: 'MCP App', className: 'text-sky-200' },
      { label: 'Move Plans', className: 'text-emerald-200' },
      { label: 'Obsidian Sync', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'View on GitHub',
      href: 'https://github.com/TimboMakes/workspace-studio',
      external: true,
    },
  },
  {
    id: 'r3f-glb-studio',
    monogram: '3D',
    monogramClassName:
      'from-cyan-500/25 to-sky-500/25 border-cyan-400/40 text-cyan-200',
    title: 'R3F GLB Studio (v1.2)',
    description:
      'Drag and drop a single .glb model or an entire folder to inspect triangle counts, materials, lighting pedestals, and HDR bloom, then save PNG snapshots. Ties directly into my creator workflow plugin and live starter kit.',
    categories: ['tools', '3dgame'],
    badges: [
      {
        label: 'Plugin & Starter Kit',
        className: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/r3f-glb-studio-preview.webp',
    imageAlt: 'R3F GLB Studio custom 3D and voxel asset inspector preview',
    imageClassName: 'object-center',
    imageBadge: 'v1.2 Live Inspector',
    imageBadgeClassName: 'text-cyan-200',
    primaryLink: {
      label: 'Launch 3D Viewer',
      href: './r3f-glb-studio/',
      external: true,
    },
  },
  {
    id: 'low-poly-forest-v3',
    monogram: 'FP',
    monogramClassName:
      'from-emerald-500/25 to-teal-500/25 border-emerald-400/40 text-emerald-200',
    title: 'Low-Poly Forest Pack V3',
    description:
      'Six props modeled in Blender 5.1 (tree, pine, rock, bush, fallen log, mushrooms). A headless CLI script Draco-compresses the pack from 391 KB down to 154 KB total so it loads fast inside R3F GLB Studio.',
    categories: ['tools', '3dgame'],
    badges: [
      {
        label: '154 KB Pack',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/low-poly-forest-v3-preview.webp',
    imageAlt: 'Low-Poly Forest Pack V3 inside R3F GLB Studio',
    imageClassName: 'object-center',
    imageBadge: '6 Draco GLBs',
    imageBadgeClassName: 'text-emerald-200',
    primaryLink: {
      label: 'Inspect 6-Prop Pack',
      href: './r3f-glb-studio/?pack=low-poly-forest',
      external: true,
    },
  },
  {
    id: 'voxel-pipeline',
    monogram: 'VX',
    monogramClassName:
      'from-rose-500/25 to-cyan-500/25 border-rose-400/40 text-rose-200',
    title: 'MagicaVoxel to Blender to R3F Pipeline',
    description:
      'An automated headless workflow that turns 6,882 voxels into a watertight 27.4 KB Draco GLB (14,612 tris, 1 draw call, zero holes) with a 256x1 palette texture and selective emissive bloom.',
    categories: ['tools', '3dgame'],
    badges: [
      {
        label: '1 Draw Call',
        className: 'bg-rose-500/15 text-rose-300 border-rose-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/voxel-mushroom-v3-preview.webp',
    imageAlt: 'Voxel Mushroom Showcase inside R3F GLB Studio',
    imageClassName: 'object-center',
    imageBadge: '27.4 KB Watertight GLB',
    imageBadgeClassName: 'text-cyan-200',
    primaryLink: {
      label: 'Inspect in 3D Viewer',
      href: './r3f-glb-studio/?pack=voxel-showcase',
      external: true,
    },
  },
];

export const STORE_PROMO: StorePromoInfo = {
  headline: 'Polar primary checkout (with private GitHub repo invites) + Gumroad mirror at the same price.',
  deadline: 'Jan 25, 2027',
  singleCode: 'EARLYBIRD10',
  singleDiscount: '-$10 off $39 singles',
  bundleCode: 'EARLYBIRD30',
  bundleDiscount: '-$30 off the $129 Suite',
  platformNote:
    'All Studio apps, the Twitch overlay, and the Obsidian vault run 100% locally with zero paid API calls.',
};

export const WAVE1_BUNDLE: StoreProductItem = {
  id: 'all-access-suite',
  monogram: 'AA',
  monogramClassName: 'from-amber-400/30 to-orange-500/30 border-amber-400/50 text-amber-200',
  title: 'TimboMakes All-Access Suite',
  subtitle:
    'All 6 shipped v1 products in one bundle: Brand Kit Studio, R3F GLB Studio, OST Studio, Workspace Studio, Creative Technologist Workflow Kit, and Human-Dev Token Overlay.',
  category: 'bundle',
  earlyBirdPrice: '$99',
  regularPrice: '$129',
  savingsBadge: 'Save $105 off $234',
  badge: '6-in-1 Bundle',
  highlights: [
    '5 Studio apps & plugins + Obsidian Workflow Kit',
    'Same audited zips on Polar and Gumroad',
    'Private GitHub repo invites (TimboMakes-Studio) via Polar',
    'Commercial license for personal & client end projects',
  ],
  polarUrl: 'https://buy.polar.sh/polar_cl_hGUWPtilMvz2sNutcWvvUPecgzGucS4iHS8d20t5cQz',
  gumroadUrl: 'https://timbomaker.gumroad.com/l/all-access-suite',
};

export const WAVE1_PRODUCTS: StoreProductItem[] = [
  {
    id: 'brand-kit-studio',
    monogram: 'BK',
    monogramClassName: 'from-amber-500/25 to-rose-500/25 border-amber-400/40 text-amber-200',
    title: 'Brand Kit Studio',
    subtitle:
      'One JSON config exports 24 platform-exact dark-mode SVG and PNG brand assets for web, social, YouTube, Twitch, and vertical video.',
    category: 'studio',
    earlyBirdPrice: '$29',
    regularPrice: '$39',
    badge: 'App + MCP Plugin',
    highlights: [
      '24 templates across 5 kits',
      'Live customizer & safe zones',
      'Deterministic @resvg/resvg-js CLI',
    ],
    polarUrl: 'https://buy.polar.sh/polar_cl_xxj7jJVEdllcb4QnsiCYJZPpFZuCXYRdHEX6X4fQpWd',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/brand-kit-studio',
    privateRepoNote: 'Private GitHub repo invite via Polar',
  },
  {
    id: 'r3f-glb-studio-kit',
    monogram: '3D',
    monogramClassName: 'from-cyan-500/25 to-sky-500/25 border-cyan-400/40 text-cyan-200',
    title: 'R3F GLB Studio',
    subtitle:
      'Drag-and-drop React Three Fiber .glb inspector with live geometry telemetry, selective HDR bloom, and a headless Blender .vox to Draco .glb script.',
    category: 'studio',
    earlyBirdPrice: '$29',
    regularPrice: '$39',
    badge: 'App + MCP Plugin',
    highlights: [
      '3 lighting presets & ContactShadows',
      'Headless Blender vox_to_glb.py',
      '27.4 KB sample Draco GLB',
    ],
    imageSrc: './assets/media-kit/r3f-glb-studio-preview.webp',
    imageAlt: 'R3F GLB Studio interactive 3D and voxel model inspector preview',
    polarUrl: 'https://buy.polar.sh/polar_cl_VrBIYCPnK73YX3Oh7JwssIQr05b6wUBfOqtfa2Dumv3',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/r3f-glb-studio',
    demoUrl: './r3f-glb-studio/',
    demoLabel: 'Live Demo',
    privateRepoNote: 'Private GitHub repo invite via Polar',
  },
  {
    id: 'ost-studio',
    monogram: 'OS',
    monogramClassName: 'from-violet-500/25 to-cyan-500/25 border-violet-400/40 text-violet-200',
    title: 'OST Studio',
    subtitle:
      'Seven procedural synthwave tracks with zero MP3 files, plus an offline local folder audio player and draggable gapless loop editor.',
    category: 'studio',
    earlyBirdPrice: '$29',
    regularPrice: '$39',
    badge: 'App + MCP Plugin',
    highlights: [
      '7 synthesized Web Audio tracks',
      'Waveform IN/OUT loop editor',
      'Exports clean ost.json manifest',
    ],
    imageSrc: './assets/media-kit/ost-studio-preview.webp',
    imageAlt: 'OST Studio procedural Web Audio studio and loop editor preview',
    polarUrl: 'https://buy.polar.sh/polar_cl_hr9MCV0HBsq6PvDxVHcbtniJLT7bIjTfv1YnP02FTFF',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/ost-studio',
    privateRepoNote: 'Private GitHub repo invite via Polar',
  },
  {
    id: 'workspace-studio-kit',
    monogram: 'WS',
    monogramClassName: 'from-sky-500/25 to-blue-500/25 border-sky-400/40 text-sky-200',
    title: 'Workspace Studio',
    subtitle:
      'Visual drag-and-drop workspace map, reversible Move Plan builder, Git/vault hygiene auditor, and editable workflow diagrams inside Antigravity.',
    category: 'studio',
    earlyBirdPrice: '$29',
    regularPrice: '$39',
    badge: 'MCP App Plugin',
    highlights: [
      'Drag-and-drop workspace map',
      'Git & vault hygiene auditor',
      'Editable workflow diagrams',
    ],
    imageSrc: './assets/media-kit/workspace-studio-preview.webp',
    imageAlt: 'Workspace Studio Antigravity workspace map and audit MCP App preview',
    polarUrl: 'https://buy.polar.sh/polar_cl_ATKYZcpH0p6gzuXZzpDpYIAcTI6hvsv2MDpFp0MfmGE',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/workspace-studio',
    privateRepoNote: 'Private GitHub repo invite via Polar',
  },
  {
    id: 'workflow-kit',
    monogram: 'WK',
    monogramClassName: 'from-emerald-500/25 to-teal-500/25 border-emerald-400/40 text-emerald-200',
    title: 'Creative Technologist Workflow Kit',
    subtitle:
      'Sanitized Obsidian vault, global GEMINI.md rules, vibe-starter scaffold, 7 prompts, and 5 templates for shipping React, 3D, and audio prototypes.',
    category: 'workflow',
    earlyBirdPrice: '$29',
    regularPrice: '$39',
    badge: 'Obsidian + Rules',
    highlights: [
      'Global GEMINI.md & vibe-starter',
      '7 prompts & 5 Markdown templates',
      'Optional Notion Sprint Board add-on',
    ],
    polarUrl: 'https://buy.polar.sh/polar_cl_ZGTcVieuPADiPOW5rACfzCmPCeNvnbghVV2CA2DjXk4',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/creative-technologist-workflow-kit',
    privateRepoNote: 'Private GitHub repo invite via Polar',
  },
  {
    id: 'human-dev-overlay',
    monogram: 'HD',
    monogramClassName: 'from-emerald-500/25 to-amber-500/25 border-emerald-400/40 text-emerald-200',
    title: 'Human-Dev Token Overlay',
    subtitle:
      'Dark-mode IDE status bar OBS overlay where Twitch chat feeds you fake LLM tokens (!feed, !compact, !temp, !status) with zero OAuth tokens.',
    category: 'studio',
    earlyBirdPrice: '$29',
    regularPrice: '$39',
    badge: 'Twitch OBS Add-on',
    highlights: [
      '5 IDE themes & 3 HUD layouts',
      'Control deck with BroadcastChannel sync',
      '1-click Windows install.ps1 + config.json',
    ],
    imageSrc: './assets/media-kit/human-dev-overlay-preview.webp',
    imageAlt: 'Human-Dev Token Overlay IDE status bar OBS overlay preview',
    polarUrl: 'https://buy.polar.sh/polar_cl_SXCTichjf3yFxfR2QIPXTHzoF28dosGDm5Y9n1zsq80',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/human-dev-overlay',
    privateRepoNote: 'Private repo invite (TimboMakes-Studio/human-dev-overlay) via Polar',
  },
];

export const WAVE1_FREEBIES: StoreProductItem[] = [
  {
    id: 'lead-magnet-setup-checklist',
    monogram: '01',
    monogramClassName: 'from-slate-600/30 to-slate-700/30 border-slate-600/50 text-slate-200',
    title: 'Rapid Prototyping Setup Checklist + Optional Sprint Board',
    subtitle:
      '5-minute baseline checklist for Git, Obsidian, Blender, and AI coding agents, plus a 4-to-7-day sprint brief template.',
    category: 'free',
    earlyBirdPrice: '$0 PWYW',
    regularPrice: '$0',
    badge: 'Free Lead Magnet',
    highlights: [
      'Works in any Markdown editor',
      'Optional Notion Sprint Board link',
    ],
    polarUrl: 'https://buy.polar.sh/polar_cl_Gb2FuTn9zNbb8onzGwOyv3X2sz3tiAi5rbTPN3oc9kP',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/rapid-prototyping-setup-checklist',
  },
  {
    id: 'lead-magnet-starter-sample-pack',
    monogram: '02',
    monogramClassName: 'from-slate-600/30 to-slate-700/30 border-slate-600/50 text-slate-200',
    title: 'Creative Tech Starter Sample Pack',
    subtitle:
      'Test the stack before you buy: 2 sanitized AI coding prompts, 1 watertight 27.4 KB Draco .glb model, and 1 dark-mode Brand Kit JSON preset.',
    category: 'free',
    earlyBirdPrice: '$0 PWYW',
    regularPrice: '$0',
    badge: 'Free Sample Pack',
    highlights: [
      'Grounding check + R3F scaffold prompts',
      'sample-mushroom.glb + aether-3d.brand.json',
    ],
    polarUrl: 'https://buy.polar.sh/polar_cl_wRBPekcricmWdSO7c8a9m7K8Vldfix9TXTx2n4dErS3',
    gumroadUrl: 'https://timbomaker.gumroad.com/l/creative-tech-starter-sample-pack',
  },
];

export const EARLY_EXPERIMENTS: ArchiveItem[] = [
  {
    id: 'dragon-trap-v2',
    title: 'Dragon Trap V2',
    description:
      'First 3D isometric build with Blender GLB models, 3-block pushing, and 10 achievements.',
    links: [
      { label: 'Play', href: 'https://timbomakes.github.io/dragon-trap-v2/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboMakes/dragon-trap-v2' },
    ],
  },
  {
    id: 'dragon-trap-v1',
    title: 'Dragon Trap V1',
    description:
      'Original 2D HTML5 Canvas block-pushing game with 5 chambers and live BFS tracking.',
    links: [
      { label: 'Play', href: 'https://timbomakes.github.io/dragon-trap/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboMakes/dragon-trap' },
    ],
  },
  {
    id: 'kaizen-garden-v1',
    title: 'Kaizen Garden V1',
    description:
      'First habit tracker using inline SVG, a 7-stage Bonsai, and LocalStorage persistence.',
    links: [
      { label: 'Open', href: 'https://timbomakes.github.io/kaizen-garden/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboMakes/kaizen-garden' },
    ],
  },
  {
    id: 'wing-tracker-v1',
    title: 'Bethlehem Wing Tracker V1',
    description:
      'Early local guide prototype before the Supabase Postgres and Leaflet rebuild.',
    links: [
      { label: 'V2 Code', href: 'https://github.com/TimboMakes/bethlehem-wing-tracker-v2' },
    ],
  },
  {
    id: 'simple-donut-3d',
    title: 'Simple Donut 3D',
    description:
      'Early Blender donut export running in a standalone browser viewer.',
    links: [
      { label: 'Open Viewer', href: './donut.html', primary: true },
      {
        label: 'Code',
        href: 'https://github.com/TimboMakes/TimboMakes.github.io/blob/main/public/donut.html',
      },
    ],
  },
  {
    id: 'low-poly-props-v1',
    title: 'Low-Poly Props Pack V1',
    description:
      'First batch of Blender low-poly props before moving to headless Draco compression.',
    links: [
      { label: 'Open Viewer', href: 'https://timbomakes.github.io/low-poly-props-pack/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboMakes/low-poly-props-pack' },
    ],
  },
];

export const MEDIA_KIT_ITEMS: MediaKitItem[] = [
  {
    title: 'YouTube Thumbnail & Hero Graphic',
    meta: 'Kaizen Garden V2 Media Kit (16:9 Landscape)',
    src: './assets/media-kit/kaizen-youtube-hero.webp',
    fullSrc: './assets/media-kit/kaizen-youtube-hero.png',
    width: 1280,
    height: 720,
  },
  {
    title: 'Twitch "Starting Soon" Stream Screen',
    meta: 'Kaizen Garden V2 Media Kit (1920x1080 Widescreen)',
    src: './assets/media-kit/kaizen-twitch-starting-soon.webp',
    fullSrc: './assets/media-kit/kaizen-twitch-starting-soon.png',
    width: 1600,
    height: 900,
  },
  {
    title: 'Instagram Launch Post (Day + Night)',
    meta: 'Kaizen Garden V2 Media Kit (4:5 Portrait)',
    src: './assets/media-kit/kaizen-instagram-launch.webp',
    fullSrc: './assets/media-kit/kaizen-instagram-launch.png',
    width: 1080,
    height: 1350,
  },
  {
    title: '3D Kyoto Courtyard (Night Mode, Stage 7)',
    meta: '2560x1440 2x Retina Browser Capture',
    src: './assets/media-kit/kaizen-night-clean.webp',
    fullSrc: './assets/media-kit/kaizen-night-clean.png',
    width: 1280,
    height: 720,
  },
  {
    title: '3D Kyoto Courtyard (Day Mode, Stage 7)',
    meta: '2560x1440 2x Retina Browser Capture',
    src: './assets/media-kit/kaizen-day-clean.webp',
    fullSrc: './assets/media-kit/kaizen-day-clean.png',
    width: 1600,
    height: 900,
  },
];
