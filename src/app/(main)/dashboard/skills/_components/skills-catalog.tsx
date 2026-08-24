"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { installCommand, type Preset, presets, skills } from "@/data/skills";
import { cn } from "@/lib/utils";

import { CopyCommand } from "./copy-command";

const recommendedIds = (preset: Preset) => new Set(preset.skills.filter((s) => s.recommended).map((s) => s.id));

export function SkillsCatalog() {
  const [selected, setSelected] = useState<Set<string>>(() => recommendedIds(presets[0]));
  const [presetId, setPresetId] = useState<string | null>(presets[0].id);
  const [monorepo, setMonorepo] = useState(false);
  const [dir, setDir] = useState("apps/web");

  const preset = presets.find((p) => p.id === presetId);
  const recommended = preset ? recommendedIds(preset) : new Set<string>();

  const applyPreset = (p: Preset) => {
    setPresetId(p.id);
    setSelected(recommendedIds(p));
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
  const selectedIds = skills.map((s) => s.id).filter((id) => selected.has(id));

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Mulai dari preset</CardTitle>
          <CardDescription>
            1. Pilih preset atau centang skill langsung di bawah · 2. Tentukan target project · 3. Copy perintahnya,
            jalankan di terminal project kamu.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <Button
                key={p.id}
                size="sm"
                variant={p.id === presetId ? "default" : "outline"}
                onClick={() => applyPreset(p)}
              >
                {p.name}
              </Button>
            ))}
          </div>
          {preset && <p className="text-muted-foreground text-sm">{preset.description}</p>}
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
        {skills.map((skill) => {
          const isSelected = selected.has(skill.id);
          return (
            <Card key={skill.id} className={cn("py-0", isSelected && "border-primary ring-primary/40 ring-1")}>
              <Label className="flex h-full cursor-pointer flex-col items-stretch gap-4 py-6 font-normal">
                <CardHeader className="w-full">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{skill.name}</CardTitle>
                    <Checkbox checked={isSelected} onCheckedChange={() => toggle(skill.id)} />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">{skill.category}</Badge>
                    {recommended.has(skill.id) && <Badge>Recommended</Badge>}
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

      {selectedIds.length > 0 && (
        <div className="sticky bottom-4 z-10">
          <Card className="bg-card/95 py-3 shadow-lg backdrop-blur">
            <CardContent className="flex flex-wrap items-center gap-3 px-4">
              <p className="text-sm font-medium whitespace-nowrap">{selectedIds.length} skill dipilih</p>
              <div className="min-w-64 flex-1">
                <CopyCommand command={installCommand(selectedIds, targetDir)} />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelected(new Set());
                  setPresetId(null);
                }}
              >
                Bersihkan
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
