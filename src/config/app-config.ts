import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Claude Skills",
  version: packageJson.version,
  url: "https://claude.ifajar.dev",
  copyright: `© ${currentYear}, claude.ifajar.dev`,
  meta: {
    title: "Claude Skills Catalog",
    description:
      "Pasang Agent Skills (konvensi per stack) ke project Claude Code kamu: pilih mau bikin apa, centang teknologinya, copy satu perintah. Next.js, Astro, NestJS, Go, Laravel, FastAPI, sampai Solidity.",
  },
};
