"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { installCommand, type ProjectType, projectTypes, skills } from "@/data/skills";
import { cn } from "@/lib/utils";

import { CopyCommand } from "./copy-command";

const skillById = new Map(skills.map((s) => [s.id, s]));
const recommendedIds = (type: ProjectType) => new Set(type.options.filter((o) => o.recommended).map((o) => o.id));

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
            <p className="text-muted-foreground w-full text-xs">
              {monorepo
                ? `Skill ditulis ke ${targetDir ?? "<dir>"}/.claude/skills/ — hanya aktif untuk package itu.`
                : "Skill ditulis ke .claude/skills/ di root project."}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
        {type.options.map(({ id, recommended }) => {
          const skill = skillById.get(id);
          if (!skill) return null;
          const isSelected = selected.has(id);
          return (
            <Card key={id} className={cn("py-0", isSelected && "border-primary ring-primary/40 ring-1")}>
              <Label className="flex h-full cursor-pointer flex-col items-stretch gap-4 py-6 font-normal">
                <CardHeader className="w-full">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{skill.name}</CardTitle>
                    <Checkbox checked={isSelected} onCheckedChange={() => toggle(id)} />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">{skill.category}</Badge>
                    {recommended && <Badge>Recommended</Badge>}
                  </div>
                  <CardDescription>{skill.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex w-full flex-wrap gap-1.5">
                  {skill.stack.map((item) => (
                    <Badge key={item} variant="outline">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Label>
            </Card>
          );
        })}
      </div>

      <div className="sticky bottom-4 z-10">
        <Card className="bg-card/95 py-3 shadow-lg backdrop-blur">
          <CardContent className="flex flex-wrap items-center gap-3 px-4">
            <p className="text-sm font-medium whitespace-nowrap">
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
