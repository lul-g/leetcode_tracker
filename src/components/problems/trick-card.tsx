"use client";

import { Layers, Lightbulb, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DSA, TRICKS } from "@/lib/tricks";

/** The trick behind the optimal solution, and the data structure / algorithm it is built from. */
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
  const dsa = DSA[slug];
  if (!trick && !dsa) return null;
  const text = trick ? `Trick: ${trick.idea}\n${trick.cost}` : "";
  const added = !trick || note.includes(trick.idea);

  return (
    <>
      {trick && (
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
      )}

      {dsa && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <Layers className="size-3.5" />
            Data structure &amp; algorithm
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex flex-col gap-0.5 rounded-lg bg-muted/40 px-3 py-2.5 ring-1 ring-foreground/5">
              <span className="text-xs text-muted-foreground">Data structure</span>
              <span className="text-sm font-semibold tracking-tight">{dsa.ds}</span>
            </div>
            <div className="flex flex-col gap-0.5 rounded-lg bg-muted/40 px-3 py-2.5 ring-1 ring-foreground/5">
              <span className="text-xs text-muted-foreground">Algorithm</span>
              <span className="text-sm font-semibold tracking-tight">{dsa.algo}</span>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
