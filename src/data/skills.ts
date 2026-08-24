export interface Skill {
  id: string;
  name: string;
  description: string;
  category: "Frontend" | "Backend" | "Web3" | "Animation";
  stack: string[];
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  skills: { id: string; recommended: boolean }[];
}

export const installCommand = (ids: string[], dir?: string) =>
  `npx claude-skills add ${ids.join(" ")}${dir ? ` --dir ${dir}` : ""}`;

export const skills: Skill[] = [
  {
    id: "frontend-dapp",
    name: "Frontend dApp",
    description:
      "Frontend untuk dApp: Next.js App Router, pola state on-chain (loading/pending tx), format address & angka token, struktur folder dApp.",
    category: "Frontend",
    stack: ["Next.js 15", "Tailwind", "TypeScript"],
  },
  {
    id: "frontend-landing",
    name: "Frontend Landing",
    description:
      "Landing page: Next.js static-first, SEO & metadata, section composition, copywriting slot, siap dipasangi animasi GSAP.",
    category: "Frontend",
    stack: ["Next.js 15", "Tailwind", "SEO"],
  },
  {
    id: "frontend-backoffice",
    name: "Frontend Backoffice",
    description:
      "Admin/backoffice: shadcn/ui, data table (sort/filter/pagination), form + validasi, auth guard, layout sidebar.",
    category: "Frontend",
    stack: ["Next.js 15", "shadcn/ui", "TanStack Table"],
  },
  {
    id: "nestjs-backend",
    name: "NestJS Backend",
    description:
      "Konvensi backend NestJS: struktur module, DTO + validasi, pola auth JWT, dan setup ORM yang bisa dipilih saat install.",
    category: "Backend",
    stack: ["NestJS", "Prisma", "Postgres"],
  },
  {
    id: "gsap-animation",
    name: "GSAP Animation",
    description:
      "Pola animasi GSAP siap pakai: ScrollTrigger, stagger, pinned section, cleanup via useGSAP, dan aturan reduced-motion.",
    category: "Animation",
    stack: ["GSAP", "ScrollTrigger", "@gsap/react"],
  },
  {
    id: "wallet-integration",
    name: "Wallet Integration",
    description:
      "Integrasi wallet di dApp: koneksi via wagmi/viem, RainbowKit, pola read/write contract, dan handling chain switching.",
    category: "Web3",
    stack: ["wagmi", "viem", "RainbowKit"],
  },
  {
    id: "smart-contract",
    name: "Smart Contract",
    description:
      "Konvensi Solidity: toolchain Foundry, custom errors, Ownable2Step, pola test & script deploy-verify per chain.",
    category: "Web3",
    stack: ["Solidity", "Foundry", "OpenZeppelin"],
  },
];

export const presets: Preset[] = [
  {
    id: "frontend-dapp",
    name: "Frontend dApp",
    description: "Frontend web3: dApp + wallet, animasi opsional.",
    skills: [
      { id: "frontend-dapp", recommended: true },
      { id: "wallet-integration", recommended: true },
      { id: "gsap-animation", recommended: false },
      { id: "smart-contract", recommended: false },
    ],
  },
  {
    id: "landing",
    name: "Landing Page",
    description: "Landing page marketing: static-first, animasi GSAP direkomendasikan.",
    skills: [
      { id: "frontend-landing", recommended: true },
      { id: "gsap-animation", recommended: true },
    ],
  },
  {
    id: "backoffice",
    name: "Backoffice",
    description: "Admin panel + API-nya: shadcn/ui di depan, NestJS di belakang.",
    skills: [
      { id: "frontend-backoffice", recommended: true },
      { id: "nestjs-backend", recommended: true },
    ],
  },
  {
    id: "dapp-fullstack",
    name: "dApp Fullstack",
    description: "dApp lengkap: contract, wallet, dan frontend-nya.",
    skills: [
      { id: "smart-contract", recommended: true },
      { id: "wallet-integration", recommended: true },
      { id: "frontend-dapp", recommended: true },
      { id: "gsap-animation", recommended: false },
    ],
  },
];
