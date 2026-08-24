import { SkillsCatalog } from "./_components/skills-catalog";

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Skills Catalog</h1>
        <p className="text-muted-foreground text-sm">
          Pilih jenis project, lalu centang teknologi yang dipakai — rekomendasi sudah tercentang.
        </p>
      </div>
      <SkillsCatalog />
    </div>
  );
}
