"use client";

import { useState } from "react";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { installCommand, languages, type ProjectType, projectTypes, type SkillCategory, skills } from "@/data/skills";
import { cn } from "@/lib/utils";

import { CopyCommand } from "./copy-command";

const skillById = new Map(skills.map((s) => [s.id, s]));
const recommendedIds = (type: ProjectType) => new Set(type.options.filter((o) => o.recommended).map((o) => o.id));
const CATEGORY_ORDER: SkillCategory[] = ["Frontend", "Animation", "Web3", "Backend", "Testing", "DevOps"];

function TechIcon({ slug, name, size = "size-8" }: { slug?: string; name: string; size?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-border", size)}>
      {slug && !failed ? (
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt=""
          className="size-5"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="font-bold text-muted-foreground text-sm">{name[0]}</span>
      )}
    </span>
  );
}

function StepHeader({ n, title, hint }: { n: number; title: string; hint?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground text-xs">
        {n}
      </span>
      <h2 className="font-semibold text-base">{title}</h2>
      {hint && <p className="text-muted-foreground text-sm">{hint}</p>}
    </div>
  );
}

export function SkillsCatalog() {
  const [languageId, setLanguageId] = useState(languages[0].id);
  const [type, setType] = useState(projectTypes[0]);
  const [selected, setSelected] = useState<Set<string>>(() => recommendedIds(projectTypes[0]));
  const [scoped, setScoped] = useState(false);
  const [dir, setDir] = useState("apps/web");

  const typesForLanguage = projectTypes.filter((t) => t.language === languageId);

  const selectType = (t: ProjectType) => {
    setType(t);
    setSelected(recommendedIds(t));
  };

  const selectLanguage = (id: string) => {
    setLanguageId(id);
    const first = projectTypes.find((t) => t.language === id);
    if (first) selectType(first);
  };

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const targetDir = scoped ? dir.trim() || undefined : undefined;
  const selectedIds = type.options.map((o) => o.id).filter((id) => selected.has(id));
  const command = installCommand([type.baseSkill, ...selectedIds], targetDir);

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    options: type.options.filter((o) => skillById.get(o.id)?.category === category),
  })).filter((g) => g.options.length > 0);

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Step 1: bahasa */}
      <section className="flex flex-col gap-3">
        <StepHeader n={1} title="Bahasa" />
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <button
              key={lang.id}
              type="button"
              aria-pressed={lang.id === languageId}
              onClick={() => selectLanguage(lang.id)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-3 py-2 font-medium text-sm transition-colors hover:bg-accent/50",
                lang.id === languageId && "border-primary bg-primary/5",
              )}
            >
              <TechIcon slug={lang.icon} name={lang.name} size="size-6" />
              {lang.name}
            </button>
          ))}
        </div>
      </section>

      {/* Step 2: jenis project */}
      <section className="flex flex-col gap-3">
        <StepHeader n={2} title="Jenis project" />
        <div className="grid @3xl/main:grid-cols-3 @lg/main:grid-cols-2 grid-cols-1 gap-2">
          {typesForLanguage.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === type.id}
              onClick={() => selectType(t)}
              className={cn(
                "flex flex-col gap-1 rounded-lg border p-3 text-left transition-colors hover:bg-accent/50",
                t.id === type.id && "border-primary bg-primary/5",
              )}
            >
              <span className="font-medium text-sm">{t.name}</span>
              <span className="text-muted-foreground text-xs">{t.description}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Step 3: teknologi */}
      <section className="flex flex-col gap-4">
        <StepHeader n={3} title="Teknologi" hint="★ rekomendasi sudah tercentang — klik untuk tambah/hapus." />
        {groups.map(({ category, options }) => (
          <div key={category} className="flex flex-col gap-2">
            <h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">{category}</h3>
            <div className="grid @3xl/main:grid-cols-3 @5xl/main:grid-cols-4 @lg/main:grid-cols-2 grid-cols-1 gap-2">
              {options.map(({ id, recommended }) => {
                const skill = skillById.get(id);
                if (!skill) return null;
                const isSelected = selected.has(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    title={skill.description}
                    onClick={() => toggle(id)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg border p-2 text-left transition-colors hover:bg-accent/50",
                      isSelected && "border-primary bg-primary/5",
                    )}
                  >
                    <TechIcon slug={skill.icon} name={skill.name} />
                    <span className="flex-1 truncate font-medium text-sm">{skill.name}</span>
                    {recommended && (
                      <span role="img" className="text-amber-500" title="Recommended" aria-label="Recommended">
                        ★
                      </span>
                    )}
                    <span
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-sm border border-muted-foreground/40",
                        isSelected && "border-primary bg-primary text-primary-foreground",
                      )}
                    >
                      {isSelected && <Check className="size-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Bar perintah */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t bg-background/95 backdrop-blur md:sticky md:inset-x-auto md:bottom-4 md:border-t-0 md:bg-transparent md:backdrop-blur-none">
        <Card className="rounded-none border-0 py-3 shadow-none md:rounded-xl md:border md:bg-card/95 md:shadow-lg md:backdrop-blur">
          <CardContent className="flex flex-col gap-2 px-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-md border p-0.5">
                <Button
                  size="sm"
                  variant={scoped ? "ghost" : "default"}
                  className="h-7 px-2.5 text-xs"
                  onClick={() => setScoped(false)}
                >
                  Root repo
                </Button>
                <Button
                  size="sm"
                  variant={scoped ? "default" : "ghost"}
                  className="h-7 px-2.5 text-xs"
                  onClick={() => setScoped(true)}
                >
                  Folder spesifik
                </Button>
              </div>
              {scoped && (
                <Input
                  value={dir}
                  onChange={(e) => setDir(e.target.value)}
                  placeholder="apps/web"
                  className="h-7 w-36 font-mono text-xs"
                  aria-label="Folder target"
                />
              )}
              <p className="text-muted-foreground text-xs">
                {scoped
                  ? `Ditulis ke ${targetDir ?? "<folder>"}/.claude/skills/ — aktif untuk folder itu saja.`
                  : "Ditulis ke .claude/skills/ root — di monorepo berlaku untuk semua package."}
              </p>
              <p className="ms-auto font-medium text-sm">
                {type.name} + {selectedIds.length} skill
              </p>
            </div>
            <CopyCommand command={command} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
