import React, { useState } from "react";
import { NavRibbon, Badge, type NavRibbonItem } from "@rekodo/react";
import { Disc3, Radio, Mic2, Coffee, Ticket, Sparkles } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const GENRE_ITEMS: NavRibbonItem[] = [
  { value: "all", label: "All Shows", count: 24 },
  { value: "shoegaze", label: "Shoegaze", icon: <Sparkles className="h-3.5 w-3.5" />, count: 7 },
  { value: "math-rock", label: "Math Rock", icon: <Disc3 className="h-3.5 w-3.5" />, count: 5 },
  { value: "garage", label: "Garage Punk", icon: <Mic2 className="h-3.5 w-3.5" />, count: 6 },
  { value: "ambient", label: "Late Ambient", icon: <Radio className="h-3.5 w-3.5" />, count: 3 },
  { value: "kissaten", label: "Jazz Kissaten", icon: <Coffee className="h-3.5 w-3.5" />, count: 3 },
];

const VENUE_ITEMS: NavRibbonItem[] = [
  { value: "shelter", label: "Shelter", icon: <Ticket className="h-3.5 w-3.5" /> },
  { value: "club-que", label: "CLUB Que" },
  { value: "basement-bar", label: "Basement Bar" },
  { value: "three", label: "THREE" },
  { value: "daisy-bar", label: "DaisyBar" },
  { value: "era", label: "ERA" },
];

const SHARP_CODE = `import { useState } from "react";
import { NavRibbon } from "@rekodo/react";
import { Ticket } from "lucide-react";

const VENUES = [
  { value: "shelter", label: "Shelter", icon: <Ticket className="h-3.5 w-3.5" /> },
  { value: "club-que", label: "CLUB Que" },
  { value: "basement-bar", label: "Basement Bar" },
  { value: "three", label: "THREE" },
  { value: "daisy-bar", label: "DaisyBar" },
  { value: "era", label: "ERA" },
];

export function VenueRibbon() {
  const [venue, setVenue] = useState("shelter");

  return (
    <NavRibbon
      items={VENUES}
      value={venue}
      onValueChange={setVenue}
      variant="sharp"
      accent="rose"
    />
  );
}`;

export function NavRibbonDemo() {
  const [variant, setVariant] = useState<"pill" | "sharp">("pill");
  const [accent, setAccent] = useState<"violet" | "rose">("violet");
  const [genre, setGenre] = useState("shoegaze");
  const [venue, setVenue] = useState("shelter");

  const playgroundCode = `import { useState } from "react";
import { NavRibbon } from "@rekodo/react";

export function Example() {
  const [active, setActive] = useState("${genre}");

  return (
    <NavRibbon
      items={items}
      value={active}
      onValueChange={setActive}${variant !== "pill" ? `\n      variant="${variant}"` : ""}${
    accent !== "violet" ? `\n      accent="${accent}"` : ""
  }
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Filter Ribbon"
        description="Horizontal touch-scrollable kinetic filter bar for genres, tags, or mobile sub-navigation."
        filename="nav-ribbon-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={() => {
          setVariant("pill");
          setAccent("violet");
          setGenre("shoegaze");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex gap-1">
                {(["pill", "sharp"] as const).map((v) => (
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

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Accent
              </span>
              <div className="inline-flex gap-1">
                {(["violet", "rose"] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAccent(a)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      accent === a
                        ? a === "rose"
                          ? "bg-rose-600 text-white"
                          : "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <div className="w-full max-w-2xl space-y-4">
          <NavRibbon
            items={GENRE_ITEMS}
            value={genre}
            onValueChange={setGenre}
            variant={variant}
            accent={accent}
          />
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="font-mono uppercase tracking-wider">
              Active Filter: <strong className="text-zinc-900 dark:text-white">{genre}</strong>
            </span>
            <Badge variant={accent === "rose" ? "live" : "primary"}>
              {GENRE_ITEMS.find((i) => i.value === genre)?.count ?? 0} Matches
            </Badge>
          </div>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="venues"
        title="Sharp Venue Selector"
        description="90-degree rose-accented ribbon for switching between Shimokitazawa live houses."
        filename="venue-ribbon.tsx"
        code={SHARP_CODE}
        minHeight={160}
      >
        <div className="w-full max-w-2xl">
          <NavRibbon
            items={VENUE_ITEMS}
            value={venue}
            onValueChange={setVenue}
            variant="sharp"
            accent="rose"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
