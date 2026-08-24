# Claude Skills Catalog

Katalog [Agent Skills](https://code.claude.com/docs/en/skills) per stack untuk Claude Code — pilih mau bikin apa, centang teknologinya, copy satu perintah `npx create-claude-skills`.

Live: https://claude.ifajar.dev

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Data katalog (stack, teknologi, rekomendasi) ada di `src/data/skills.ts` — harus sinkron dengan folder `skills/` di package `create-claude-skills`.

Dibangun di atas template [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) (MIT).
