import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent, Card } from "@rekodo/react";
import { Disc3, Sliders, Radio } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const VARIANTS_CODE = `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rekodo/react";

export function TabsVariants() {
  return (
    <Tabs defaultValue="side-a" variant="underline">
      <TabsList>
        <TabsTrigger value="side-a">Side A</TabsTrigger>
        <TabsTrigger value="side-b">Side B</TabsTrigger>
        <TabsTrigger value="notes">Liner Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="side-a">33 RPM Analog Press — 4 Tracks</TabsContent>
      <TabsContent value="side-b">Bonus Acoustic Live Session</TabsContent>
      <TabsContent value="notes">Recorded in Shimokitazawa, 2026.</TabsContent>
    </Tabs>
  );
}`;

export function TabsDemo() {
  const [variant, setVariant] = useState<"segmented" | "underline" | "pills">("segmented");

  const playgroundCode = `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rekodo/react";

export function Example() {
  return (
    <Tabs defaultValue="deck" variant="${variant}">
      <TabsList>
        <TabsTrigger value="deck">Deck</TabsTrigger>
        <TabsTrigger value="mixer">Mixer</TabsTrigger>
        <TabsTrigger value="radio">Radio</TabsTrigger>
      </TabsList>
      <TabsContent value="deck">Turntable speed & tonearm settings.</TabsContent>
      <TabsContent value="mixer">EQ bands and analog warmth gain.</TabsContent>
      <TabsContent value="radio">Live indie streams from Tokyo.</TabsContent>
    </Tabs>
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Switch between segmented, underline, and pills visual styles."
        filename="tabs-playground.tsx"
        code={playgroundCode}
        minHeight={220}
        onReset={() => setVariant("segmented")}
        controls={
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Variant</span>
            <div className="inline-flex gap-1">
              {(["segmented", "underline", "pills"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                    variant === v
                      ? "bg-violet-600 text-white"
                      : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="w-full max-w-md">
          <Tabs defaultValue="deck" variant={variant}>
            <TabsList>
              <TabsTrigger value="deck">
                <Disc3 className="h-3.5 w-3.5" />
                Deck
              </TabsTrigger>
              <TabsTrigger value="mixer">
                <Sliders className="h-3.5 w-3.5" />
                Mixer
              </TabsTrigger>
              <TabsTrigger value="radio">
                <Radio className="h-3.5 w-3.5" />
                Radio
              </TabsTrigger>
            </TabsList>
            <TabsContent value="deck">
              <Card title="Deck Settings">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Direct-drive quartz platter locked at 33.3 RPM with balanced mechanical tonearm.
                </p>
              </Card>
            </TabsContent>
            <TabsContent value="mixer">
              <Card title="Mixer EQ">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Three-band warm analog equalizer with gentle high-shelf roll-off.
                </p>
              </Card>
            </TabsContent>
            <TabsContent value="radio">
              <Card title="Shimokita FM">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Late-night kissaten jazz and indie guitar streams broadcasting live.
                </p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="variants"
        title="Underline Style"
        description="Clean bottom-border indicator ideal for document panels and record sleeves."
        filename="tabs-underline.tsx"
        code={VARIANTS_CODE}
        minHeight={180}
      >
        <div className="w-full max-w-md">
          <Tabs defaultValue="side-a" variant="underline">
            <TabsList>
              <TabsTrigger value="side-a">Side A</TabsTrigger>
              <TabsTrigger value="side-b">Side B</TabsTrigger>
              <TabsTrigger value="notes">Liner Notes</TabsTrigger>
            </TabsList>
            <TabsContent value="side-a" className="text-sm text-zinc-600 dark:text-zinc-400">
              33 RPM Analog Press — 4 Tracks (18:42)
            </TabsContent>
            <TabsContent value="side-b" className="text-sm text-zinc-600 dark:text-zinc-400">
              Bonus Acoustic Live Session at Shelter Shimokitazawa
            </TabsContent>
            <TabsContent value="notes" className="text-sm text-zinc-600 dark:text-zinc-400">
              Mastered on 1/4&quot; tape with warm tube saturation.
            </TabsContent>
          </Tabs>
        </div>
      </ComponentPreview>
    </div>
  );
}
