export interface Skill {
  id: string;
  name: string;
  description: string;
  category: "Frontend" | "Backend" | "Web3" | "Animation";
  stack: string[];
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
    description:
      "Landing page: Next.js static-first, section composition, copywriting slot, struktur folder marketing site.",
    category: "Frontend",
    stack: ["Next.js 15", "TypeScript"],
  },
  {
    id: "frontend-dapp",
    name: "Frontend dApp",
    description:
      "Frontend untuk dApp: Next.js App Router, pola state on-chain (loading/pending tx), struktur folder dApp.",
    category: "Frontend",
    stack: ["Next.js 15", "TypeScript"],
  },
  {
    id: "frontend-backoffice",
    name: "Frontend Backoffice",
    description: "Admin/backoffice: layout sidebar, routing terproteksi, pola halaman CRUD.",
    category: "Frontend",
    stack: ["Next.js 15", "TypeScript"],
  },
  {
    id: "nestjs-backend",
    name: "NestJS Backend",
    description: "Backend NestJS: struktur module/controller/service, DTO + validasi, interceptor & guard.",
    category: "Backend",
    stack: ["NestJS", "TypeScript"],
  },
  {
    id: "smart-contract",
    name: "Smart Contract",
    description: "Solidity + Foundry: custom errors, Ownable2Step, CEI pattern, test/fuzz, script deploy & verify.",
    category: "Web3",
    stack: ["Solidity", "Foundry", "OpenZeppelin"],
  },
  // opsi teknologi
  {
    id: "gsap-animation",
    name: "GSAP",
    description: "ScrollTrigger, stagger, pinned section, cleanup via useGSAP, aturan reduced-motion.",
    category: "Animation",
    stack: ["GSAP", "ScrollTrigger", "@gsap/react"],
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    description: "Animasi deklaratif: variants, layout animation, gesture, exit animation via AnimatePresence.",
    category: "Animation",
    stack: ["motion", "React"],
  },
  {
    id: "tailwind-conventions",
    name: "Tailwind",
    description: "Token & spacing scale, dark mode pattern, kapan @apply dilarang, organisasi class.",
    category: "Frontend",
    stack: ["Tailwind v4"],
  },
  {
    id: "shadcn-ui",
    name: "shadcn/ui",
    description: "Theming, kapan extend komponen vs bikin baru, komposisi Radix primitives.",
    category: "Frontend",
    stack: ["shadcn/ui", "Radix"],
  },
  {
    id: "seo-metadata",
    name: "SEO & Metadata",
    description: "Next Metadata API, OG image, sitemap, robots, JSON-LD structured data.",
    category: "Frontend",
    stack: ["Next.js", "JSON-LD"],
  },
  {
    id: "web-performance",
    name: "Web Performance",
    description: "Budget LCP/CLS/INP, next/image, font loading, kapan dynamic import.",
    category: "Frontend",
    stack: ["Core Web Vitals"],
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Event naming convention, pemasangan GA4/Umami/PostHog, kapan server-side tracking.",
    category: "Frontend",
    stack: ["GA4", "PostHog"],
  },
  {
    id: "i18n",
    name: "i18n (id/en)",
    description: "next-intl: struktur file translasi, routing locale, format tanggal/angka Indonesia.",
    category: "Frontend",
    stack: ["next-intl"],
  },
  {
    id: "form-handling",
    name: "Form Handling",
    description: "react-hook-form + zod: schema share FE/BE, pola error message, field array.",
    category: "Frontend",
    stack: ["react-hook-form", "zod"],
  },
  {
    id: "data-table",
    name: "Data Table",
    description: "TanStack Table: server-side pagination/sort/filter, kolom aksi, empty & loading state.",
    category: "Frontend",
    stack: ["TanStack Table"],
  },
  {
    id: "auth-guard",
    name: "Auth Guard",
    description: "Middleware auth, role-based menu & route, session handling di App Router.",
    category: "Frontend",
    stack: ["Next.js middleware"],
  },
  {
    id: "dashboard-charts",
    name: "Dashboard Charts",
    description: "Pola chart recharts: format angka/rupiah, responsive container, warna konsisten tema.",
    category: "Frontend",
    stack: ["Recharts"],
  },
  {
    id: "file-upload",
    name: "File Upload",
    description: "Presigned URL pattern, validasi tipe/ukuran, progress & retry.",
    category: "Frontend",
    stack: ["S3/R2"],
  },
  {
    id: "wallet-integration",
    name: "Wallet Integration",
    description: "wagmi v3/viem v2: connect, chain switching, RainbowKit, SIWE.",
    category: "Web3",
    stack: ["wagmi", "viem", "RainbowKit"],
  },
  {
    id: "onchain-ux",
    name: "On-chain UX",
    description: "Pending tx state, optimistic update, format address/BigInt/decimals, SSR-hydration pitfalls.",
    category: "Web3",
    stack: ["wagmi", "viem"],
  },
  {
    id: "indexer-integration",
    name: "Indexer",
    description: "The Graph/ponder: kapan pakai indexer vs RPC langsung, pola query & caching.",
    category: "Web3",
    stack: ["The Graph", "ponder"],
  },
  {
    id: "contract-security",
    name: "Contract Security",
    description: "Checklist reentrancy/access control/overflow, slither, persiapan audit.",
    category: "Web3",
    stack: ["Slither", "Foundry"],
  },
  {
    id: "chain-configs",
    name: "Chain Configs",
    description: "RPC, explorer, faucet, dan verify config per chain target (Celo, Base, dll).",
    category: "Web3",
    stack: ["Celo", "Base"],
  },
  {
    id: "prisma-conventions",
    name: "Prisma",
    description: "Schema patterns, migration workflow, transaction, pola repository di NestJS.",
    category: "Backend",
    stack: ["Prisma", "Postgres"],
  },
  {
    id: "auth-jwt",
    name: "Auth JWT",
    description: "Access/refresh token, guard & strategy, RBAC decorator.",
    category: "Backend",
    stack: ["Passport", "JWT"],
  },
  {
    id: "api-docs",
    name: "API Docs",
    description: "Konvensi decorator Swagger, DTO sebagai sumber schema, versioning API.",
    category: "Backend",
    stack: ["Swagger"],
  },
  {
    id: "queue-jobs",
    name: "Queue & Jobs",
    description: "BullMQ: pola producer/consumer, retry & backoff, idempotency.",
    category: "Backend",
    stack: ["BullMQ", "Redis"],
  },
  {
    id: "testing-backend",
    name: "Backend Testing",
    description: "e2e supertest, test database, factory & seeding pattern.",
    category: "Backend",
    stack: ["Jest", "supertest"],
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
      { id: "shadcn-ui", recommended: false },
      { id: "web-performance", recommended: false },
      { id: "analytics", recommended: false },
      { id: "i18n", recommended: false },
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
      { id: "gsap-animation", recommended: false },
      { id: "framer-motion", recommended: false },
      { id: "indexer-integration", recommended: false },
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
      { id: "dashboard-charts", recommended: false },
      { id: "file-upload", recommended: false },
    ],
  },
  {
    id: "backend-nestjs",
    name: "Backend NestJS",
    description: "API backend — struktur module, database, dan auth jadi prioritas.",
    baseSkill: "nestjs-backend",
    options: [
      { id: "prisma-conventions", recommended: true },
      { id: "auth-jwt", recommended: true },
      { id: "api-docs", recommended: false },
      { id: "queue-jobs", recommended: false },
      { id: "testing-backend", recommended: false },
    ],
  },
  {
    id: "smart-contract",
    name: "Smart Contract",
    description: "Kontrak Solidity — keamanan dan workflow Foundry jadi prioritas.",
    baseSkill: "smart-contract",
    options: [
      { id: "contract-security", recommended: true },
      { id: "chain-configs", recommended: false },
      { id: "wallet-integration", recommended: false },
    ],
  },
];
