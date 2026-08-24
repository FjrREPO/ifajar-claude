"use client";

import { useRef, useState } from "react";

import { Check, ChevronDown, Plus, X } from "lucide-react";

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
    desc: "Website marketing — Next.js atau Astro",
    types: ["frontend-landing", "frontend-landing-astro"],
  },
  { id: "dapp", label: "dApp", desc: "Frontend web3 dengan wallet", types: ["frontend-dapp"] },
  { id: "backoffice", label: "Backoffice", desc: "Admin panel / dashboard internal", types: ["frontend-backoffice"] },
  {
    id: "api",
    label: "Backend API",
    desc: "REST / GraphQL API — pilih framework-nya",
    types: ["backend-nestjs", "backend-express", "backend-go", "backend-laravel", "backend-fastapi"],
  },
  { id: "contract", label: "Smart Contract", desc: "Kontrak Solidity di EVM chain", types: ["smart-contract"] },
];

const intentOf = (typeId: string) => INTENTS.find((i) => i.types.includes(typeId)) ?? INTENTS[0];

interface AppTarget {
  key: number;
  dir: string;
  typeId: string;
  selected: Set<string>;
}

const defaultDir = (typeId: string) => {
  if (typeId === "smart-contract") return "contracts";
  if (typeId.startsWith("backend")) return "apps/api";
  if (typeId === "frontend-backoffice") return "apps/admin";
  return "apps/web";
};

const newTarget = (key: number, typeId: string = projectTypes[0].id): AppTarget => {
  const t = typeById.get(typeId);
  return { key, dir: defaultDir(typeId), typeId, selected: t ? recommendedIds(t) : new Set() };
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
  const [monorepo, setMonorepo] = useState(false);
  const [rootInstall, setRootInstall] = useState(false);
  const [showTarget, setShowTarget] = useState(false);
  const [withMonorepoSkill, setWithMonorepoSkill] = useState(true);
  const [apps, setApps] = useState<AppTarget[]>(() => [newTarget(1)]);
  const [activeKey, setActiveKey] = useState(1);
  const nextKey = useRef(2);

  const active = apps.find((a) => a.key === activeKey) ?? apps[0];
  const activeType = typeById.get(active.typeId) ?? projectTypes[0];
  const activeIntent = intentOf(active.typeId);
  const frameworkTypes = activeIntent.types.map((id) => typeById.get(id)).filter(Boolean) as ProjectType[];

  const updateActive = (patch: Partial<AppTarget>) =>
    setApps((prev) => prev.map((a) => (a.key === active.key ? { ...a, ...patch } : a)));

  const selectType = (t: ProjectType) =>
    updateActive({ typeId: t.id, selected: recommendedIds(t), dir: defaultDir(t.id) });

  const selectIntent = (intent: (typeof INTENTS)[number]) => {
    if (intent.types.includes(active.typeId)) return;
    const first = typeById.get(intent.types[0]);
    if (first) selectType(first);
  };

  const toggle = (id: string) => {
    const next = new Set(active.selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updateActive({ selected: next });
  };

  const addApp = () => {
    const key = nextKey.current++;
    setApps((prev) => [...prev, newTarget(key)]);
    setActiveKey(key);
  };

  const removeApp = (key: number) => {
    if (apps.length <= 1) return;
    const remaining = apps.filter((a) => a.key !== key);
    setApps(remaining);
    if (key === activeKey) setActiveKey(remaining[0].key);
  };

  const monorepoExtra = monorepo && withMonorepoSkill ? ["monorepo-turborepo"] : [];
  const commands: { label?: string; cmd: string }[] = !monorepo
    ? [{ cmd: installCommand(skillsOf(active)) }]
    : rootInstall
      ? [{ cmd: installCommand([...new Set([...monorepoExtra, ...apps.flatMap(skillsOf)])]) }]
      : [
          ...(monorepoExtra.length ? [{ label: "root", cmd: installCommand(monorepoExtra) }] : []),
          ...apps.map((a) => ({ label: a.dir, cmd: installCommand(skillsOf(a), a.dir.trim() || undefined) })),
        ];

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    options: activeType.options.filter((o) => skillById.get(o.id)?.category === category),
  })).filter((g) => g.options.length > 0);

  const summary = monorepo
    ? `${apps.length} app · ${rootInstall ? new Set(apps.flatMap(skillsOf)).size : apps.reduce((n, a) => n + skillsOf(a).length, 0)} skill`
    : `${activeType.name} + ${skillsOf(active).length - 1} skill`;

  return (
    <div className="flex flex-col gap-6 pb-36">
      {/* Step 1: mau bikin apa */}
      <section className="flex flex-col gap-3">
        <StepHeader n={1} title="Mau bikin apa?" />
        <div className="grid @3xl/main:grid-cols-5 @lg/main:grid-cols-3 grid-cols-1 gap-2">
          {INTENTS.map((intent) => {
            const isActive = intent.id === activeIntent.id;
            return (
              <button
                key={intent.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectIntent(intent)}
                className={cn(
                  "flex flex-col gap-1 rounded-lg border p-3 text-left transition-colors hover:bg-accent/50",
                  isActive && "border-primary bg-primary/5",
                )}
              >
                <span className="font-medium text-sm">{intent.label}</span>
                <span className="text-muted-foreground text-xs">{intent.desc}</span>
              </button>
            );
          })}
        </div>
        {frameworkTypes.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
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
                  onClick={() => selectType(t)}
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
          </div>
        )}
      </section>

      {/* Step 2: teknologi */}
      <section className="flex flex-col gap-4">
        <StepHeader n={2} title="Teknologi" hint="★ rekomendasi sudah tercentang — klik untuk tambah/hapus." />
        {groups.map(({ category, options }) => (
          <div key={category} className="flex flex-col gap-2">
            <h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">{category}</h3>
            <div className="grid @3xl/main:grid-cols-3 @5xl/main:grid-cols-4 @lg/main:grid-cols-2 grid-cols-1 gap-2">
              {options.map(({ id, recommended }) => {
                const skill = skillById.get(id);
                if (!skill) return null;
                const isSelected = active.selected.has(id);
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
              <p className="font-medium text-sm">{summary}</p>
              <p className="text-muted-foreground text-xs">
                {!monorepo
                  ? "→ .claude/skills/ di root project"
                  : rootInstall
                    ? "→ .claude/skills/ root, berlaku semua package"
                    : "→ folder masing-masing app"}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="ms-auto h-7 text-xs"
                aria-expanded={showTarget}
                onClick={() => setShowTarget((v) => !v)}
              >
                Monorepo / atur target
                <ChevronDown className={cn("size-3.5 transition-transform", showTarget && "rotate-180")} />
              </Button>
            </div>

            {showTarget && (
              <div className="flex max-h-48 flex-col gap-2 overflow-y-auto rounded-md border bg-muted/30 p-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant={monorepo ? "outline" : "default"}
                    className="h-7 text-xs"
                    onClick={() => setMonorepo(false)}
                  >
                    Single repo
                  </Button>
                  <Button
                    size="sm"
                    variant={monorepo ? "default" : "outline"}
                    className="h-7 text-xs"
                    onClick={() => setMonorepo(true)}
                  >
                    Monorepo
                  </Button>
                  {monorepo && (
                    <div className="flex rounded-md border p-0.5">
                      <Button
                        size="sm"
                        variant={rootInstall ? "ghost" : "default"}
                        className="h-6 px-2 text-xs"
                        onClick={() => setRootInstall(false)}
                      >
                        Per app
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
                  )}
                </div>
                {monorepo && (
                  <div className="flex flex-wrap items-center gap-2">
                    {apps.map((a) => {
                      const t = typeById.get(a.typeId);
                      const isActive = a.key === active.key;
                      return (
                        <span
                          key={a.key}
                          className={cn(
                            "flex items-center overflow-hidden rounded-lg border bg-background text-sm",
                            isActive && "border-primary",
                          )}
                        >
                          <button type="button" className="px-2.5 py-1 text-left" onClick={() => setActiveKey(a.key)}>
                            <span className="font-mono text-xs">{a.dir || "(folder?)"}</span>
                            <span className="text-muted-foreground text-xs"> · {t?.name}</span>
                          </button>
                          {apps.length > 1 && (
                            <button
                              type="button"
                              aria-label={`Hapus ${a.dir}`}
                              className="px-1.5 py-1 text-muted-foreground hover:text-destructive"
                              onClick={() => removeApp(a.key)}
                            >
                              <X className="size-3.5" />
                            </button>
                          )}
                        </span>
                      );
                    })}
                    <Button size="sm" variant="outline" className="h-7 text-xs" onClick={addApp}>
                      <Plus className="size-3.5" /> Tambah app
                    </Button>
                    {!rootInstall && (
                      <Input
                        value={active.dir}
                        onChange={(e) => updateActive({ dir: e.target.value })}
                        placeholder="apps/web"
                        className="h-7 w-36 font-mono text-xs"
                        aria-label="Folder app aktif"
                      />
                    )}
                    <div className="flex w-full items-center gap-2 text-xs">
                      <Checkbox
                        id="mono-skill"
                        checked={withMonorepoSkill}
                        onCheckedChange={(v) => setWithMonorepoSkill(v === true)}
                      />
                      <label htmlFor="mono-skill">Tambah skill monorepo (Turborepo/workspace) di root</label>
                    </div>
                    <p className="w-full text-muted-foreground text-xs">
                      App yang di-highlight adalah yang sedang kamu edit di langkah 1–2. Tiap app boleh beda bahasa.
                    </p>
                  </div>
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
