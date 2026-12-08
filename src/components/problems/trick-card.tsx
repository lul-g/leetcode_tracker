"use client";

import { Lightbulb, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TRICKS } from "@/lib/tricks";

/** The key idea behind the optimal solution, with a shortcut to copy it into your own notes. */
export function TrickCard({
  slug,
  note,
  onAddToNote,
}: {
  slug: string;
  note: string;
  onAddToNote: (text: string) => void;
}) {
  const trick = TRICKS[slug];
  if (!trick) return null;
  const text = `Trick: ${trick.idea}\n${trick.cost}`;
  const added = note.includes(trick.idea);

  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        <Lightbulb className="size-3.5" />
        Trick
      </h3>
      <div className="space-y-2 rounded-lg bg-muted/40 px-3 py-2.5 ring-1 ring-foreground/5">
        <p className="text-sm leading-relaxed">{trick.idea}</p>
        <p className="text-xs text-muted-foreground tabular-nums">{trick.cost}</p>
        {!added && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-ml-2 h-7 text-xs"
            onClick={() => onAddToNote(note.trim() ? `${note.trimEnd()}\n\n${text}` : text)}
          >
            <NotebookPen data-icon="inline-start" />
            Add to my notes
          </Button>
        )}
      </div>
    </section>
  );
}
