import React, { useState } from "react";
import { ZineCard } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const EXAMPLES_CODE = `import { ZineCard } from "@rekodo/react";

export function ZineCardGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <ZineCard
        referenceTitle="Chazawa-dori Midnight Echoes"
        referenceHref="#release-1"
        quote="The guitar feedback bled into the hiss of late-night rain on corrugated metal. A record born between last call and the first train."
        authorName="Mina Takahashi"
        authorMeta="Shelter Live Sound Engineer"
        authorFallback="MT"
        timestamp="OCT 1989 · SIDE A"
        accent="rose"
      />

      <ZineCard
        referenceTitle="Nel Drip & Tape Loops"
        referenceHref="#release-2"
        quote="Slow nel drip dark roast brewed in a second-floor kissaten while the Revox reel-to-reel hummed quietly behind the counter."
        authorName="Kenji Sato"
        authorMeta="Record Collector & Archivist"
        authorFallback="KS"
        timestamp="NOV 1994 · CASSETTE"
        accent="violet"
      />
    </div>
  );
}`;

export function ZineCardDemo() {
  const [accent, setAccent] = useState<"rose" | "violet" | "amber">("rose");

  const playgroundCode = `import { ZineCard } from "@rekodo/react";

export function Example() {
  return (
    <ZineCard
      referenceTitle="Chazawa-dori Midnight Echoes"
      quote="The guitar feedback bled into the hiss of late-night rain on corrugated metal."
      authorName="Mina Takahashi"
      authorMeta="Sound Engineer"
      authorFallback="MT"
      timestamp="OCT 1989"
      accent="${accent}"
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Zine Card"
        description="Album commentary and liner note card featuring serif italics, quote watermark, and author stamp footer."
        filename="zine-card-playground.tsx"
        code={playgroundCode}
        minHeight={260}
        onReset={() => setAccent("rose")}
        controls={
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Accent
            </span>
            <div className="inline-flex gap-1">
              {(["rose", "violet", "amber"] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAccent(a)}
                  className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                    accent === a
                      ? "bg-violet-600 text-white"
                      : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="w-full max-w-lg">
          <ZineCard
            referenceTitle="Chazawa-dori Midnight Echoes"
            quote="The guitar feedback bled into the hiss of late-night rain on corrugated metal. A record born between last call and the first train."
            authorName="Mina Takahashi"
            authorMeta="Sound Engineer"
            authorFallback="MT"
            timestamp="OCT 1989"
            accent={accent}
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="grid"
        title="Album Liner Notes Grid"
        description="Cassette J-card commentary inserts pairing track references with author stamps."
        filename="zine-card-grid.tsx"
        code={EXAMPLES_CODE}
        minHeight={340}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <ZineCard
            referenceTitle="Chazawa-dori Midnight Echoes"
            referenceHref="#release-1"
            quote="The guitar feedback bled into the hiss of late-night rain on corrugated metal. A record born between last call and the first train."
            authorName="Mina Takahashi"
            authorMeta="Shelter Live Sound Engineer"
            authorFallback="MT"
            timestamp="OCT 1989 · SIDE A"
            accent="rose"
          />

          <ZineCard
            referenceTitle="Nel Drip &amp; Tape Loops"
            referenceHref="#release-2"
            quote="Slow nel drip dark roast brewed in a second-floor kissaten while the Revox reel-to-reel hummed quietly behind the counter."
            authorName="Kenji Sato"
            authorMeta="Record Collector &amp; Archivist"
            authorFallback="KS"
            timestamp="NOV 1994 · CASSETTE"
            accent="violet"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
