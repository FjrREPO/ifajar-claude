"use client";

import { useState } from "react";

import { Check, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { installCommand, languages, type ProjectType, projectTypes, type SkillCategory, skills } from "@/data/skills";
import { cn } from "@/lib/utils";

import { CopyCommand } from "./copy-command";

const skillById = new Map(skills.map((s) => [s.id, s]));
const typeById = new Map(projectTypes.map((t) => [t.id, t]));
const languageById = new Map(languages.map((l) => [l.id, l]));
const recommendedIds = (type: ProjectType) => new Set(type.options.filter((o) => o.recommended).map((o) => o.id));
const CATEGORY_ORDER: SkillCategory[] = ["Frontend", "Animation", "Web3", "Backend", "Testing", "DevOps"];

const INTENTS = [
  {
    id: "landing",
    label: "Landing Page",
    desc: "Website marketing — Next.js, Astro, atau Nuxt",
    types: ["frontend-landing", "frontend-landing-astro", "frontend-landing-nuxt"],
  },
  { id: "dapp", label: "dApp", desc: "Frontend web3 dengan wallet", types: ["frontend-dapp"] },
  { id: "backoffice", label: "Backoffice", desc: "Admin panel / dashboard internal", types: ["frontend-backoffice"] },
  { id: "mobile", label: "Mobile App", desc: "Aplikasi mobile dengan Expo / React Native", types: ["mobile-expo"] },
  {
    id: "api",
    label: "Backend API",
    desc: "REST / GraphQL API — pilih framework-nya",
    types: ["backend-nestjs", "backend-express", "backend-go", "backend-laravel", "backend-fastapi"],
  },
  {
    id: "contract",
    label: "Smart Contract",
    desc: "Solidity (EVM) atau Anchor (Solana)",
    types: ["smart-contract", "solana-program"],
  },
];
type Intent = (typeof INTENTS)[number];
const intentIndex = (id: string) => INTENTS.findIndex((i) => i.id === id);

interface AppTarget {
  intentId: string;
  typeId: string;
  dir: string;
  selected: Set<string>;
}

const defaultDir = (typeId: string) => {
  if (typeId === "smart-contract") return "contracts";
  if (typeId === "solana-program") return "programs";
  if (typeId === "mobile-expo") return "apps/mobile";
  if (typeId.startsWith("backend")) return "apps/api";
  if (typeId === "frontend-backoffice") return "apps/admin";
  return "apps/web";
};

const makeTarget = (intent: Intent): AppTarget => {
  const t = typeById.get(intent.types[0]);
  return {
    intentId: intent.id,
    typeId: intent.types[0],
    dir: defaultDir(intent.types[0]),
    selected: t ? recommendedIds(t) : new Set(),
  };
};

const skillsOf = (a: AppTarget) => {
  const t = typeById.get(a.typeId);
  if (!t) return [];
  return [t.baseSkill, ...t.options.map((o) => o.id).filter((id) => a.selected.has(id))];
};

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
    <div className="flex flex-wrap items-center gap-3">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground text-xs">
        {n}
      </span>
      <h2 className="font-semibold text-base">{title}</h2>
      {hint && <p className="text-muted-foreground text-sm">{hint}</p>}
    </div>
  );
}

export function SkillsCatalog() {
  const [targets, setTargets] = useState<AppTarget[]>(() => [makeTarget(INTENTS[0])]);
  const [rootInstall, setRootInstall] = useState(false);
  const [withMonorepoSkill, setWithMonorepoSkill] = useState(true);
  const [singleScoped, setSingleScoped] = useState(false);
  const [showTarget, setShowTarget] = useState(false);

  const isMonorepo = targets.length > 1;

  const toggleIntent = (intent: Intent) => {
    setTargets((prev) => {
      const exists = prev.some((t) => t.intentId === intent.id);
      const next = exists ? prev.filter((t) => t.intentId !== intent.id) : [...prev, makeTarget(intent)];
      return next.sort((a, b) => intentIndex(a.intentId) - intentIndex(b.intentId));
    });
  };

  const updateTarget = (intentId: string, patch: Partial<AppTarget>) =>
    setTargets((prev) => prev.map((t) => (t.intentId === intentId ? { ...t, ...patch } : t)));

  const selectType = (target: AppTarget, t: ProjectType) =>
    updateTarget(target.intentId, { typeId: t.id, selected: recommendedIds(t), dir: defaultDir(t.id) });

  const toggleSkill = (target: AppTarget, id: string) => {
    const next = new Set(target.selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updateTarget(target.intentId, { selected: next });
  };

  const monorepoExtra = isMonorepo && withMonorepoSkill ? ["monorepo-turborepo"] : [];
  let commands: { label?: string; cmd: string }[] = [];
  if (targets.length === 1) {
    const dir = singleScoped ? targets[0].dir.trim() || undefined : undefined;
    commands = [{ cmd: installCommand(skillsOf(targets[0]), dir) }];
  } else if (isMonorepo && rootInstall) {
    commands = [{ cmd: installCommand([...new Set([...monorepoExtra, ...targets.flatMap(skillsOf)])]) }];
  } else if (isMonorepo) {
    commands = [
      ...(monorepoExtra.length ? [{ label: "root", cmd: installCommand(monorepoExtra) }] : []),
      ...targets.map((t) => ({ label: t.dir, cmd: installCommand(skillsOf(t), t.dir.trim() || undefined) })),
    ];
  }

  const totalSkills = isMonorepo
    ? rootInstall
      ? new Set([...monorepoExtra, ...targets.flatMap(skillsOf)]).size
      : targets.reduce((n, t) => n + skillsOf(t).length, 0) + monorepoExtra.length
    : targets.length
      ? skillsOf(targets[0]).length
      : 0;

  const summary = isMonorepo
    ? `Monorepo · ${targets.length} app · ${totalSkills} skill`
    : targets.length
      ? `${typeById.get(targets[0].typeId)?.name} · ${totalSkills} skill`
      : "Belum ada yang dipilih";

  return (
    <div className="flex flex-col gap-6 pb-36">
      {/* Step 1: mau bikin apa (multi-select) */}
      <section className="flex flex-col gap-3">
        <StepHeader n={1} title="Mau bikin apa?" hint="Boleh pilih lebih dari satu — otomatis jadi monorepo." />
        <div className="grid @3xl/main:grid-cols-3 @5xl/main:grid-cols-6 @lg/main:grid-cols-2 grid-cols-1 gap-2">
          {INTENTS.map((intent) => {
            const isSelected = targets.some((t) => t.intentId === intent.id);
            return (
              <button
                key={intent.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleIntent(intent)}
                className={cn(
                  "flex flex-col gap-1 rounded-lg border p-3 text-left transition-colors hover:bg-accent/50",
                  isSelected && "border-primary bg-primary/5",
                )}
              >
                <span className="flex items-center justify-between gap-2 font-medium text-sm">
                  {intent.label}
                  <span
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-sm border border-muted-foreground/40",
                      isSelected && "border-primary bg-primary text-primary-foreground",
                    )}
                  >
                    {isSelected && <Check className="size-3" />}
                  </span>
                </span>
                <span className="text-muted-foreground text-xs">{intent.desc}</span>
              </button>
            );
          })}
        </div>
        {isMonorepo && (
          <p className="text-muted-foreground text-xs">
            {targets.length} stack dipilih → monorepo: tiap stack ke foldernya sendiri (
            {targets.map((t) => t.dir).join(", ")}). Atur folder & opsi lain di bar bawah.
          </p>
        )}
      </section>

      {/* Step 2: teknologi per stack */}
      <section className="flex flex-col gap-5">
        <StepHeader n={2} title="Teknologi" hint="★ rekomendasi sudah tercentang — klik untuk tambah/hapus." />
        {targets.length === 0 && <p className="text-muted-foreground text-sm">Pilih minimal satu di langkah 1.</p>}
        {targets.map((target) => {
          const intent = INTENTS[intentIndex(target.intentId)];
          const activeType = typeById.get(target.typeId) ?? projectTypes[0];
          const frameworkTypes = intent.types.map((id) => typeById.get(id)).filter(Boolean) as ProjectType[];
          const groups = CATEGORY_ORDER.map((category) => ({
            category,
            options: activeType.options.filter((o) => skillById.get(o.id)?.category === category),
          })).filter((g) => g.options.length > 0);

          return (
            <div key={target.intentId} className={cn("flex flex-col gap-3", isMonorepo && "rounded-xl border p-3")}>
              <div className="flex flex-wrap items-center gap-2">
                {isMonorepo && (
                  <span className="font-semibold text-sm">
                    {intent.label}{" "}
                    <span className="font-mono font-normal text-muted-foreground text-xs">{target.dir}</span>
                  </span>
                )}
                {frameworkTypes.length > 1 && (
                  <>
                    <span className="text-muted-foreground text-xs">Framework:</span>
                    {frameworkTypes.map((t) => {
                      const base = skillById.get(t.baseSkill);
                      const label = t.framework?.label ?? base?.name ?? t.name;
                      const icon = t.framework?.icon ?? base?.icon;
                      const lang = languageById.get(t.language);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={t.id === activeType.id}
                          onClick={() => selectType(target, t)}
                          className={cn(
                            "flex items-center gap-2 rounded-lg border px-3 py-1.5 font-medium text-sm transition-colors hover:bg-accent/50",
                            t.id === activeType.id && "border-primary bg-primary/5",
                          )}
                        >
                          <TechIcon slug={icon} name={label} size="size-6" />
                          {label}
                          <span className="text-muted-foreground text-xs">{lang?.name}</span>
                        </button>
                      );
                    })}
                  </>
                )}
              </div>
              {groups.map(({ category, options }) => (
                <div key={category} className="flex flex-col gap-2">
                  <h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">{category}</h3>
                  <div className="grid @3xl/main:grid-cols-3 @5xl/main:grid-cols-4 @lg/main:grid-cols-2 grid-cols-1 gap-2">
                    {options.map(({ id, recommended }) => {
                      const skill = skillById.get(id);
                      if (!skill) return null;
                      const isSelected = target.selected.has(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={isSelected}
                          title={skill.description}
                          onClick={() => toggleSkill(target, id)}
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
            </div>
          );
        })}
      </section>

      {/* Bar perintah */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t bg-background/95 backdrop-blur md:sticky md:inset-x-auto md:bottom-4 md:border-t-0 md:bg-transparent md:backdrop-blur-none">
        <Card className="rounded-none border-0 py-3 shadow-none md:rounded-xl md:border md:bg-card/95 md:shadow-lg md:backdrop-blur">
          <CardContent className="flex flex-col gap-2 px-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium text-sm">{summary}</p>
              <p className="text-muted-foreground text-xs">
                {!isMonorepo
                  ? singleScoped
                    ? `→ ${targets[0]?.dir || "<folder>"}/.claude/skills/`
                    : "→ .claude/skills/ di root project"
                  : rootInstall
                    ? "→ semua di .claude/skills/ root"
                    : "→ folder masing-masing stack"}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="ms-auto h-7 text-xs"
                aria-expanded={showTarget}
                onClick={() => setShowTarget((v) => !v)}
              >
                Atur target
                <ChevronDown className={cn("size-3.5 transition-transform", showTarget && "rotate-180")} />
              </Button>
            </div>

            {showTarget && (
              <div className="flex max-h-48 flex-col gap-2 overflow-y-auto rounded-md border bg-muted/30 p-2">
                {!isMonorepo ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex rounded-md border p-0.5">
                      <Button
                        size="sm"
                        variant={singleScoped ? "ghost" : "default"}
                        className="h-6 px-2 text-xs"
                        onClick={() => setSingleScoped(false)}
                      >
                        Root project
                      </Button>
                      <Button
                        size="sm"
                        variant={singleScoped ? "default" : "ghost"}
                        className="h-6 px-2 text-xs"
                        onClick={() => setSingleScoped(true)}
                      >
                        Folder spesifik
                      </Button>
                    </div>
                    {singleScoped && targets[0] && (
                      <Input
                        value={targets[0].dir}
                        onChange={(e) => updateTarget(targets[0].intentId, { dir: e.target.value })}
                        placeholder="apps/web"
                        className="h-7 w-36 font-mono text-xs"
                        aria-label="Folder target"
                      />
                    )}
                    <p className="w-full text-muted-foreground text-xs">
                      Folder spesifik berguna kalau kamu menambahkan stack ini ke monorepo yang sudah ada.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex rounded-md border p-0.5">
                        <Button
                          size="sm"
                          variant={rootInstall ? "ghost" : "default"}
                          className="h-6 px-2 text-xs"
                          onClick={() => setRootInstall(false)}
                        >
                          Per folder
                        </Button>
                        <Button
                          size="sm"
                          variant={rootInstall ? "default" : "ghost"}
                          className="h-6 px-2 text-xs"
                          onClick={() => setRootInstall(true)}
                        >
                          Semua di root
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Checkbox
                          id="mono-skill"
                          checked={withMonorepoSkill}
                          onCheckedChange={(v) => setWithMonorepoSkill(v === true)}
                        />
                        <label htmlFor="mono-skill">Skill monorepo (Turborepo) di root</label>
                      </div>
                    </div>
                    {!rootInstall &&
                      targets.map((t) => (
                        <div key={t.intentId} className="flex items-center gap-2">
                          <span className="w-28 shrink-0 text-muted-foreground text-xs">
                            {INTENTS[intentIndex(t.intentId)].label}
                          </span>
                          <Input
                            value={t.dir}
                            onChange={(e) => updateTarget(t.intentId, { dir: e.target.value })}
                            placeholder="apps/web"
                            className="h-7 w-40 font-mono text-xs"
                            aria-label={`Folder ${INTENTS[intentIndex(t.intentId)].label}`}
                          />
                        </div>
                      ))}
                  </>
                )}
              </div>
            )}

            <div className="flex max-h-40 flex-col gap-1.5 overflow-y-auto">
              {commands.map(({ label, cmd }) => (
                <div key={cmd + (label ?? "")} className="flex items-center gap-2">
                  {label !== undefined && (
                    <span className="w-24 shrink-0 truncate font-mono text-muted-foreground text-xs">{label}</span>
                  )}
                  <div className="flex-1">
                    <CopyCommand command={cmd} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
