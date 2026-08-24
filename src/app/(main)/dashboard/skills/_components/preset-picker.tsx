"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { installCommand, type Preset, presets, skills } from "@/data/skills";

import { CopyCommand } from "./copy-command";

const skillById = new Map(skills.map((s) => [s.id, s]));
const recommendedIds = (preset: Preset) => new Set(preset.skills.filter((s) => s.recommended).map((s) => s.id));

export function PresetPicker() {
  const [preset, setPreset] = useState(presets[0]);
  const [checked, setChecked] = useState(() => recommendedIds(presets[0]));
  const [monorepo, setMonorepo] = useState(false);
  const [dir, setDir] = useState("apps/web");

  const selectPreset = (p: Preset) => {
    setPreset(p);
    setChecked(recommendedIds(p));
  };

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selected = preset.skills.map((s) => s.id).filter((id) => checked.has(id));
  const targetDir = monorepo ? dir.trim() || undefined : undefined;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Presets</CardTitle>
        <CardDescription>
          Pilih preset sesuai project — skill yang direkomendasikan sudah tercentang, sisanya opsional.
        </CardDescription>
        <div className="flex flex-wrap gap-2 pt-2">
          {presets.map((p) => (
            <Button
              key={p.id}
              size="sm"
              variant={p.id === preset.id ? "default" : "outline"}
              onClick={() => selectPreset(p)}
            >
              {p.name}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-muted-foreground text-sm">{preset.description}</p>
        {preset.skills.map(({ id, recommended }) => {
          const skill = skillById.get(id);
          if (!skill) return null;
          return (
            <Label key={id} className="flex items-start gap-3 font-normal">
              <Checkbox checked={checked.has(id)} onCheckedChange={() => toggle(id)} className="mt-0.5" />
              <span className="flex flex-col gap-0.5">
                <span className="flex items-center gap-2 text-sm font-medium">
                  {skill.name}
                  {recommended && <Badge variant="secondary">Recommended</Badge>}
                </span>
                <span className="text-muted-foreground text-xs">{skill.description}</span>
              </span>
            </Label>
          );
        })}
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
      <CardFooter>
        {selected.length > 0 ? (
          <CopyCommand command={installCommand(selected, targetDir)} />
        ) : (
          <p className="text-muted-foreground text-sm">Centang minimal satu skill untuk dapat perintah install.</p>
        )}
      </CardFooter>
    </Card>
  );
}
