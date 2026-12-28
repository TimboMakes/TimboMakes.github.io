import type { ProductItem } from '../types/portfolio';

export const EARLY_BIRD_ENDS_ISO = '2027-01-25T05:00:00Z';

export function isEarlyBirdActive(now: Date = new Date()): boolean {
  return now.getTime() < new Date(EARLY_BIRD_ENDS_ISO).getTime();
}

export const ALL_ACCESS_SUITE: ProductItem = {
  id: 'all-access-suite',
  tier: 'suite',
  title: 'TimboMakes All-Access Suite',
  tagline: '4 Studios + Workflow Kit',
  description:
    'Brand Kit Studio, R3F GLB Studio, OST Studio, Workspace Studio, and the Creative Technologist Workflow Kit in one bundle. Save $66 off the $195 individual total.',
  bullets: [
    'All 5 shipped v1 products, real files ready today',
    'v1.x bug fixes and private GitHub repo invites on Polar',
    'Runs locally with zero paid API calls',
  ],
  earlyBirdPrice: 99,
  regularPrice: 129,
  coverBase: './assets/products/all-access-suite',
  coverAlt: 'TimboMakes All-Access Suite bundling 4 Studio Products and the Workflow Kit',
  checkoutUrl: 'https://buy.polar.sh/polar_cl_hGUWPtilMvz2sNutcWvvUPecgzGucS4iHS8d20t5cQz',
};

export const STUDIO_PRODUCTS: ProductItem[] = [
  {
    id: 'brand-kit-studio',
    tier: 'studio',
    title: 'Brand Kit Studio',
    tagline: 'Dark-Mode Brand Assets & Pack Exporter',
    description:
      'One JSON config exports 24 platform-exact SVG and PNG brand assets for web, social, YouTube, Twitch, and vertical video.',
    earlyBirdPrice: 29,
    regularPrice: 39,
    coverBase: './assets/products/brand-kit-studio',
    coverAlt: 'Brand Kit Studio dark-mode brand asset exporter preview',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_xxj7jJVEdllcb4QnsiCYJZPpFZuCXYRdHEX6X4fQpWd',
  },
  {
    id: 'r3f-glb-studio',
    tier: 'studio',
    title: 'R3F GLB Studio',
    tagline: 'Interactive 3D & Voxel Model Inspector',
    description:
      'Drag-and-drop React Three Fiber .glb viewer with live geometry telemetry, selective HDR bloom, and a headless Blender .vox to Draco .glb script.',
    earlyBirdPrice: 29,
    regularPrice: 39,
    coverBase: './assets/products/r3f-glb-studio',
    coverAlt: 'R3F GLB Studio interactive 3D and voxel model inspector preview',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_VrBIYCPnK73YX3Oh7JwssIQr05b6wUBfOqtfa2Dumv3',
    secondaryLink: {
      label: 'Try live demo',
      href: './r3f-glb-studio/',
      external: true,
    },
  },
  {
    id: 'ost-studio',
    tier: 'studio',
    title: 'OST Studio',
    tagline: 'Procedural Web Audio Studio & Loop Editor',
    description:
      'Seven procedural synthwave tracks with zero MP3 files, plus a local folder audio player and draggable gapless loop editor.',
    earlyBirdPrice: 29,
    regularPrice: 39,
    coverBase: './assets/products/ost-studio',
    coverAlt: 'OST Studio procedural Web Audio player and loop editor preview',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_hr9MCV0HBsq6PvDxVHcbtniJLT7bIjTfv1YnP02FTFF',
  },
  {
    id: 'workspace-studio',
    tier: 'studio',
    title: 'Workspace Studio',
    tagline: 'Antigravity Workspace Map & Audit MCP App',
    description:
      'A visual drag-and-drop workspace map, move-plan generator, Git/vault hygiene auditor, and workflow diagram panel inside Antigravity.',
    earlyBirdPrice: 29,
    regularPrice: 39,
    coverBase: './assets/products/workspace-studio',
    coverAlt: 'Workspace Studio Antigravity MCP App workspace map preview',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_ATKYZcpH0p6gzuXZzpDpYIAcTI6hvsv2MDpFp0MfmGE',
  },
];

export const WORKFLOW_KIT: ProductItem = {
  id: 'creative-technologist-workflow-kit',
  tier: 'kit',
  title: 'Creative Technologist Workflow Kit',
  tagline: 'Obsidian & AI Rules',
  description:
    'A sanitized Obsidian vault, global GEMINI.md rules, per-project vibe-starter scaffold, 7 prompts, and 5 templates for shipping React, 3D, and audio prototypes.',
  note: 'Optional add-on: Notion Rapid Prototyping Sprint Board. Skip it and nothing breaks.',
  earlyBirdPrice: 29,
  regularPrice: 39,
  coverBase: './assets/products/creative-technologist-workflow-kit',
  coverAlt: 'Creative Technologist Workflow Kit Obsidian vault and AI rules preview',
  checkoutUrl: 'https://buy.polar.sh/polar_cl_ZGTcVieuPADiPOW5rACfzCmPCeNvnbghVV2CA2DjXk4',
};

export const LEAD_MAGNETS: ProductItem[] = [
  {
    id: 'lead-magnet-setup-checklist',
    tier: 'lead-magnet',
    title: 'Rapid Prototyping Setup Checklist + Optional Sprint Board',
    tagline: 'Free entry pack',
    description:
      'A 5-minute checklist for Git, Obsidian, Blender, and AI coding agents, plus a 4-to-7-day sprint brief template. Optional Notion add-on included.',
    earlyBirdPrice: 0,
    regularPrice: 0,
    coverBase: './assets/products/lead-magnet-setup-checklist',
    coverAlt: 'Rapid Prototyping Setup Checklist and optional sprint board cover',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_Gb2FuTn9zNbb8onzGwOyv3X2sz3tiAi5rbTPN3oc9kP',
  },
  {
    id: 'lead-magnet-starter-sample-pack',
    tier: 'lead-magnet',
    title: 'Creative Tech Starter Sample Pack',
    tagline: 'Free sample pack',
    description:
      'Test the stack before you buy: 2 sanitized AI coding prompts, 1 watertight Draco .glb model, and 1 dark-mode Brand Kit JSON preset.',
    earlyBirdPrice: 0,
    regularPrice: 0,
    coverBase: './assets/products/lead-magnet-starter-sample-pack',
    coverAlt: 'Creative Tech Starter Sample Pack with prompts, GLB model, and brand preset',
    checkoutUrl: 'https://buy.polar.sh/polar_cl_wRBPekcricmWdSO7c8a9m7K8Vldfix9TXTx2n4dErS3',
  },
];

export const ALL_PRODUCTS: ProductItem[] = [
  ALL_ACCESS_SUITE,
  ...STUDIO_PRODUCTS,
  WORKFLOW_KIT,
  ...LEAD_MAGNETS,
];
