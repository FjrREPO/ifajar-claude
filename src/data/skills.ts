export type SkillCategory = "Frontend" | "Animation" | "Web3" | "Backend" | "Testing" | "DevOps";

export interface Skill {
  id: string;
  name: string;
  description: string; // dipakai sebagai tooltip di card
  category: SkillCategory;
  icon?: string; // slug simple-icons; tanpa icon → fallback huruf
}

export interface ProjectType {
  id: string;
  name: string;
  description: string;
  baseSkill: string;
  options: { id: string; recommended: boolean }[];
}

export const installCommand = (ids: string[], dir?: string) =>
  `npx claude-skills add ${ids.join(" ")}${dir ? ` --dir ${dir}` : ""}`;

export const skills: Skill[] = [
  // base skills per jenis project
  {
    id: "frontend-landing",
    name: "Frontend Landing",
    description: "Landing page: Next.js static-first, section composition, struktur folder marketing site.",
    category: "Frontend",
    icon: "nextdotjs",
  },
  {
    id: "frontend-dapp",
    name: "Frontend dApp",
    description: "Frontend dApp: Next.js App Router, pola state on-chain, struktur folder dApp.",
    category: "Frontend",
    icon: "nextdotjs",
  },
  {
    id: "frontend-backoffice",
    name: "Frontend Backoffice",
    description: "Admin/backoffice: layout sidebar, routing terproteksi, pola halaman CRUD.",
    category: "Frontend",
    icon: "nextdotjs",
  },
  {
    id: "nestjs-backend",
    name: "NestJS Backend",
    description: "Struktur module/controller/service, DTO + validasi, interceptor & guard.",
    category: "Backend",
    icon: "nestjs",
  },
  {
    id: "smart-contract",
    name: "Smart Contract",
    description: "Solidity + Foundry: custom errors, CEI pattern, test/fuzz, deploy & verify.",
    category: "Web3",
    icon: "solidity",
  },

  // Frontend
  {
    id: "tailwind-conventions",
    name: "Tailwind",
    description: "Token & spacing scale, dark mode pattern, organisasi class.",
    category: "Frontend",
    icon: "tailwindcss",
  },
  {
    id: "shadcn-ui",
    name: "shadcn/ui",
    description: "Theming, extend vs bikin komponen baru, komposisi Radix.",
    category: "Frontend",
    icon: "shadcnui",
  },
  {
    id: "seo-metadata",
    name: "SEO & Metadata",
    description: "Metadata API, OG image, sitemap, robots, JSON-LD.",
    category: "Frontend",
    icon: "google",
  },
  {
    id: "web-performance",
    name: "Web Performance",
    description: "Budget LCP/CLS/INP, next/image, font loading, dynamic import.",
    category: "Frontend",
    icon: "lighthouse",
  },
  {
    id: "analytics-ga4",
    name: "Google Analytics",
    description: "Event naming convention, pemasangan GA4, server-side tracking.",
    category: "Frontend",
    icon: "googleanalytics",
  },
  {
    id: "posthog",
    name: "PostHog",
    description: "Product analytics: event, funnel, session replay, feature flag.",
    category: "Frontend",
    icon: "posthog",
  },
  {
    id: "i18n",
    name: "i18n (id/en)",
    description: "next-intl: struktur translasi, routing locale, format tanggal/angka Indonesia.",
    category: "Frontend",
  },
  {
    id: "form-handling",
    name: "Form + Zod",
    description: "react-hook-form + zod: schema share FE/BE, pola error, field array.",
    category: "Frontend",
    icon: "reacthookform",
  },
  {
    id: "data-table",
    name: "Data Table",
    description: "TanStack Table: server-side pagination/sort/filter, empty & loading state.",
    category: "Frontend",
    icon: "react",
  },
  {
    id: "auth-guard",
    name: "Auth Guard",
    description: "Middleware auth, role-based menu & route, session di App Router.",
    category: "Frontend",
    icon: "auth0",
  },
  {
    id: "dashboard-charts",
    name: "Charts",
    description: "Pola chart recharts: format angka/rupiah, responsive, warna tema.",
    category: "Frontend",
    icon: "chartdotjs",
  },
  {
    id: "file-upload",
    name: "File Upload",
    description: "Presigned URL pattern (S3/R2), validasi tipe/ukuran, progress & retry.",
    category: "Frontend",
    icon: "amazons3",
  },
  {
    id: "react-query",
    name: "TanStack Query",
    description: "Query key convention, cache & invalidation, optimistic update.",
    category: "Frontend",
    icon: "reactquery",
  },
  {
    id: "zustand",
    name: "Zustand",
    description: "State management ringan: slice pattern, persist, selector.",
    category: "Frontend",
  },
  {
    id: "cms-sanity",
    name: "Sanity CMS",
    description: "Schema, GROQ query, preview mode, pola konten landing.",
    category: "Frontend",
    icon: "sanity",
  },
  {
    id: "email-resend",
    name: "Resend",
    description: "Email transaksional & newsletter: react-email template, domain setup.",
    category: "Frontend",
    icon: "resend",
  },

  // Animation
  {
    id: "gsap-animation",
    name: "GSAP",
    description: "ScrollTrigger, stagger, pinned section, cleanup via useGSAP, reduced-motion.",
    category: "Animation",
    icon: "greensock",
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    description: "Variants, layout animation, gesture, AnimatePresence.",
    category: "Animation",
    icon: "framer",
  },
  {
    id: "threejs",
    name: "Three.js",
    description: "react-three-fiber: scene setup, model loading, performa mobile.",
    category: "Animation",
    icon: "threedotjs",
  },
  {
    id: "lenis-scroll",
    name: "Lenis",
    description: "Smooth scroll: integrasi dengan ScrollTrigger, anchor, accessibility.",
    category: "Animation",
  },

  // Web3
  {
    id: "wallet-integration",
    name: "Wallet (wagmi)",
    description: "wagmi v3/viem v2: connect, chain switching, RainbowKit, SIWE.",
    category: "Web3",
    icon: "wagmi",
  },
  {
    id: "onchain-ux",
    name: "On-chain UX",
    description: "Pending tx state, optimistic update, format address/BigInt, SSR pitfalls.",
    category: "Web3",
    icon: "ethereum",
  },
  {
    id: "indexer-thegraph",
    name: "The Graph",
    description: "Kapan indexer vs RPC langsung, pola subgraph query & caching.",
    category: "Web3",
  },
  {
    id: "openzeppelin",
    name: "OpenZeppelin",
    description: "Pilihan extension ERC20/721/1155, AccessControl, upgradeable proxy.",
    category: "Web3",
    icon: "openzeppelin",
  },
  {
    id: "contract-security",
    name: "Contract Security",
    description: "Checklist reentrancy/access control, slither, persiapan audit.",
    category: "Web3",
  },
  {
    id: "chain-configs",
    name: "Chain Configs",
    description: "RPC, explorer, faucet, verify config per chain (Celo, Base, dll).",
    category: "Web3",
    icon: "ethereum",
  },
  {
    id: "hardhat",
    name: "Hardhat",
    description: "Alternatif Foundry: task, plugin, deploy & verify workflow.",
    category: "Web3",
  },

  // Backend
  {
    id: "prisma-conventions",
    name: "Prisma",
    description: "Schema patterns, migration workflow, transaction, repository di NestJS.",
    category: "Backend",
    icon: "prisma",
  },
  {
    id: "drizzle",
    name: "Drizzle",
    description: "Schema TypeScript-first, migration, query builder patterns.",
    category: "Backend",
    icon: "drizzle",
  },
  {
    id: "typeorm",
    name: "TypeORM",
    description: "Entity & relation patterns, migration, kapan query builder vs repository.",
    category: "Backend",
    icon: "typeorm",
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    description: "Index & constraint conventions, jsonb, full-text search.",
    category: "Backend",
    icon: "postgresql",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    description: "Schema design dokumen, aggregation pipeline, index.",
    category: "Backend",
    icon: "mongodb",
  },
  {
    id: "auth-jwt",
    name: "Auth JWT",
    description: "Access/refresh token, guard & strategy, RBAC decorator.",
    category: "Backend",
    icon: "jsonwebtokens",
  },
  {
    id: "api-docs",
    name: "Swagger",
    description: "Konvensi decorator, DTO sebagai sumber schema, versioning API.",
    category: "Backend",
    icon: "swagger",
  },
  {
    id: "queue-bullmq",
    name: "BullMQ",
    description: "Producer/consumer, retry & backoff, idempotency.",
    category: "Backend",
  },
  {
    id: "redis-cache",
    name: "Redis",
    description: "Cache pattern, TTL & invalidation, rate limiting.",
    category: "Backend",
    icon: "redis",
  },
  {
    id: "websocket",
    name: "WebSocket",
    description: "Gateway socket.io: room, auth handshake, reconnect.",
    category: "Backend",
    icon: "socketdotio",
  },
  {
    id: "graphql",
    name: "GraphQL",
    description: "Code-first resolver, dataloader anti N+1, error handling.",
    category: "Backend",
    icon: "graphql",
  },

  // Testing
  {
    id: "testing-e2e",
    name: "Playwright",
    description: "E2E test: selector strategy, fixture, CI headless.",
    category: "Testing",
  },
  {
    id: "testing-backend",
    name: "Backend Testing",
    description: "e2e supertest, test database, factory & seeding.",
    category: "Testing",
    icon: "jest",
  },
  {
    id: "storybook",
    name: "Storybook",
    description: "Story per komponen, interaction test, visual regression.",
    category: "Testing",
    icon: "storybook",
  },

  // DevOps
  {
    id: "docker",
    name: "Docker",
    description: "Multi-stage build, compose untuk dev, image slim production.",
    category: "DevOps",
    icon: "docker",
  },
  {
    id: "deploy-vercel",
    name: "Vercel",
    description: "Env per environment, preview deploy, cron & edge config.",
    category: "DevOps",
    icon: "vercel",
  },
];

export const projectTypes: ProjectType[] = [
  {
    id: "frontend-landing",
    name: "Frontend Landing",
    description: "Landing page marketing — static-first, SEO dan animasi jadi prioritas.",
    baseSkill: "frontend-landing",
    options: [
      { id: "tailwind-conventions", recommended: true },
      { id: "gsap-animation", recommended: true },
      { id: "seo-metadata", recommended: true },
      { id: "framer-motion", recommended: false },
      { id: "threejs", recommended: false },
      { id: "lenis-scroll", recommended: false },
      { id: "shadcn-ui", recommended: false },
      { id: "form-handling", recommended: false },
      { id: "i18n", recommended: false },
      { id: "web-performance", recommended: false },
      { id: "analytics-ga4", recommended: false },
      { id: "posthog", recommended: false },
      { id: "cms-sanity", recommended: false },
      { id: "email-resend", recommended: false },
      { id: "testing-e2e", recommended: false },
      { id: "deploy-vercel", recommended: false },
    ],
  },
  {
    id: "frontend-dapp",
    name: "Frontend dApp",
    description: "Frontend web3 — wallet dan UX on-chain jadi prioritas.",
    baseSkill: "frontend-dapp",
    options: [
      { id: "wallet-integration", recommended: true },
      { id: "onchain-ux", recommended: true },
      { id: "tailwind-conventions", recommended: true },
      { id: "shadcn-ui", recommended: false },
      { id: "react-query", recommended: false },
      { id: "zustand", recommended: false },
      { id: "gsap-animation", recommended: false },
      { id: "framer-motion", recommended: false },
      { id: "indexer-thegraph", recommended: false },
      { id: "i18n", recommended: false },
      { id: "web-performance", recommended: false },
      { id: "testing-e2e", recommended: false },
      { id: "deploy-vercel", recommended: false },
    ],
  },
  {
    id: "frontend-backoffice",
    name: "Frontend Backoffice",
    description: "Admin panel — tabel data, form, dan proteksi akses jadi prioritas.",
    baseSkill: "frontend-backoffice",
    options: [
      { id: "shadcn-ui", recommended: true },
      { id: "data-table", recommended: true },
      { id: "auth-guard", recommended: true },
      { id: "form-handling", recommended: true },
      { id: "tailwind-conventions", recommended: true },
      { id: "react-query", recommended: false },
      { id: "zustand", recommended: false },
      { id: "dashboard-charts", recommended: false },
      { id: "file-upload", recommended: false },
      { id: "i18n", recommended: false },
      { id: "storybook", recommended: false },
      { id: "testing-e2e", recommended: false },
      { id: "deploy-vercel", recommended: false },
    ],
  },
  {
    id: "backend-nestjs",
    name: "Backend NestJS",
    description: "API backend — struktur module, database, dan auth jadi prioritas.",
    baseSkill: "nestjs-backend",
    options: [
      { id: "prisma-conventions", recommended: true },
      { id: "postgres", recommended: true },
      { id: "auth-jwt", recommended: true },
      { id: "drizzle", recommended: false },
      { id: "typeorm", recommended: false },
      { id: "mongodb", recommended: false },
      { id: "api-docs", recommended: false },
      { id: "queue-bullmq", recommended: false },
      { id: "redis-cache", recommended: false },
      { id: "websocket", recommended: false },
      { id: "graphql", recommended: false },
      { id: "testing-backend", recommended: false },
      { id: "docker", recommended: false },
    ],
  },
  {
    id: "smart-contract",
    name: "Smart Contract",
    description: "Kontrak Solidity — keamanan dan workflow Foundry jadi prioritas.",
    baseSkill: "smart-contract",
    options: [
      { id: "contract-security", recommended: true },
      { id: "openzeppelin", recommended: true },
      { id: "hardhat", recommended: false },
      { id: "chain-configs", recommended: false },
      { id: "indexer-thegraph", recommended: false },
      { id: "wallet-integration", recommended: false },
    ],
  },
];
