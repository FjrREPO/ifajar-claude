"use client";

import { useState } from "react";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { installCommand, type ProjectType, projectTypes, type SkillCategory, skills } from "@/data/skills";
import { cn } from "@/lib/utils";

import { CopyCommand } from "./copy-command";

const skillById = new Map(skills.map((s) => [s.id, s]));
const recommendedIds = (type: ProjectType) => new Set(type.options.filter((o) => o.recommended).map((o) => o.id));
const CATEGORY_ORDER: SkillCategory[] = ["Frontend", "Animation", "Web3", "Backend", "Testing", "DevOps"];

function TechIcon({ slug, name }: { slug?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-border">
      {slug && !failed ? (
        // ponytail: logo dari CDN simple-icons; kalau slug tidak ada, fallback huruf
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

export function SkillsCatalog() {
  const [type, setType] = useState(projectTypes[0]);
  const [selected, setSelected] = useState<Set<string>>(() => recommendedIds(projectTypes[0]));
  const [monorepo, setMonorepo] = useState(false);
  const [dir, setDir] = useState("apps/web");

  const selectType = (t: ProjectType) => {
    setType(t);
    setSelected(recommendedIds(t));
  };

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const targetDir = monorepo ? dir.trim() || undefined : undefined;
  const selectedIds = type.options.map((o) => o.id).filter((id) => selected.has(id));
  const command = installCommand([type.baseSkill, ...selectedIds], targetDir);

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    options: type.options.filter((o) => skillById.get(o.id)?.category === category),
  })).filter((g) => g.options.length > 0);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Jenis project</CardTitle>
          <CardDescription>
            1. Pilih jenis project · 2. Centang teknologi yang dipakai · 3. Copy perintahnya, jalankan di terminal
            project kamu.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {projectTypes.map((t) => (
              <Button
                key={t.id}
                size="sm"
                variant={t.id === type.id ? "default" : "outline"}
                onClick={() => selectType(t)}
              >
                {t.name}
              </Button>
            ))}
          </div>
          <p className="text-muted-foreground text-sm">
            {type.description} Skill dasar <code className="font-mono text-xs">{type.baseSkill}</code> selalu ikut
            terpasang.
          </p>
          <div className="flex flex-wrap items-center gap-2 border-t pt-3">
            <Button size="sm" variant={monorepo ? "outline" : "default"} onClick={() => setMonorepo(false)}>
              Single repo
            </Button>
            <Button size="sm" variant={monorepo ? "default" : "outline"} onClick={() => setMonorepo(true)}>
              Monorepo
            </Button>
            {monorepo && (
              <Input
                value={dir}
                onChange={(e) => setDir(e.target.value)}
                placeholder="apps/web"
                className="h-8 w-40 font-mono text-xs"
                aria-label="Target package directory"
              />
            )}
            <p className="w-full text-muted-foreground text-xs">
              {monorepo
                ? `Skill ditulis ke ${targetDir ?? "<dir>"}/.claude/skills/ — hanya aktif untuk package itu.`
                : "Skill ditulis ke .claude/skills/ di root project."}
            </p>
          </div>
        </CardContent>
      </Card>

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

      <div className="sticky bottom-4 z-10">
        <Card className="bg-card/95 py-3 shadow-lg backdrop-blur">
          <CardContent className="flex flex-wrap items-center gap-3 px-4">
            <p className="whitespace-nowrap font-medium text-sm">
              {type.name} + {selectedIds.length} skill
            </p>
            <div className="min-w-64 flex-1">
              <CopyCommand command={command} />
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelected(recommendedIds(type))}>
              Reset rekomendasi
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
