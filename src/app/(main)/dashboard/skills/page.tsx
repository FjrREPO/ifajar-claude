import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { installCommand, skills } from "@/data/skills";

import { CopyCommand } from "./_components/copy-command";
import { PresetPicker } from "./_components/preset-picker";

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Skills Catalog</h1>
        <p className="text-muted-foreground text-sm">
          Pilih skill, copy perintahnya, jalankan di project atau package monorepo kamu.
        </p>
      </div>
      <PresetPicker />
      <div className="grid gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
        {skills.map((skill) => (
          <Card key={skill.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{skill.name}</CardTitle>
                <Badge variant="secondary">{skill.category}</Badge>
              </div>
              <CardDescription>{skill.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-wrap content-start gap-1.5">
              {skill.stack.map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </CardContent>
            <CardFooter>
              <CopyCommand command={installCommand([skill.id])} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
