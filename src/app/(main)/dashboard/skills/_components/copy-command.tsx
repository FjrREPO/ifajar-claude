"use client";

import { useState } from "react";

import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-muted flex w-full items-center gap-2 rounded-md px-3 py-1.5">
      <code className="flex-1 truncate font-mono text-xs">{command}</code>
      <Button variant="ghost" size="icon" className="size-7 shrink-0" onClick={copy} aria-label="Copy command">
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </Button>
    </div>
  );
}
