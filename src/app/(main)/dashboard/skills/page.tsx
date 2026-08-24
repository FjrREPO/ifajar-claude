import { SkillsCatalog } from "./_components/skills-catalog";

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <div>
        <h1 className="font-semibold text-2xl tracking-tight">Skills Catalog</h1>
        <p className="text-muted-foreground text-sm">
          Pilih mau bikin apa (boleh lebih dari satu — otomatis jadi monorepo), centang teknologinya, copy perintahnya.
        </p>
      </div>
      <SkillsCatalog />
    </div>
  );
}
