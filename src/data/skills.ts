export interface Skill {
  id: string;
  name: string;
  description: string;
  category: "Frontend" | "Backend" | "Web3" | "Animation";
  stack: string[];
}

export const installCommand = (id: string) => `npx claude-skills add ${id}`;

export const skills: Skill[] = [
  {
    id: "nextjs-frontend",
    name: "Next.js Frontend",
    description:
      "Konvensi Next.js App Router: struktur folder, Server Components by default, data fetching di server, pola styling Tailwind.",
    category: "Frontend",
    stack: ["Next.js 15", "Tailwind", "TypeScript"],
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
    id: "smart-contract",
    name: "Smart Contract",
    description:
      "Konvensi Solidity: toolchain Foundry, custom errors, Ownable2Step, pola test & script deploy-verify per chain.",
    category: "Web3",
    stack: ["Solidity", "Foundry", "OpenZeppelin"],
  },
];
