import React, { useState } from "react";
import { Combobox, type ComboboxOption } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const VENUE_OPTIONS: ComboboxOption[] = [
  { value: "shelter", label: "Shimokitazawa SHELTER", description: "Basement live house · Cap. 250", group: "Shimokitazawa" },
  { value: "basement-bar", label: "THREE / Basement Bar", description: "Late-night indie & garage", group: "Shimokitazawa" },
  { value: "daisy-bar", label: "DaisyBar", description: "Shoegaze & post-rock circuit", group: "Shimokitazawa" },
  { value: "o-nest", label: "Spotify O-nest", description: "Shibuya Dogenzaka · 5F/6F", group: "Shibuya" },
  { value: "www", label: "Shibuya WWW", description: "Tiered cinema-converted hall", group: "Shibuya" },
  { value: "ufo-club", label: "Higashi-Koenji U.F.O. Club", description: "Psychedelic & garage institution", group: "Koenji" },
];

const GENRE_OPTIONS: ComboboxOption[] = [
  { value: "shoegaze", label: "Shoegaze" },
  { value: "dream-pop", label: "Dream Pop" },
  { value: "math-rock", label: "Math Rock" },
  { value: "post-punk", label: "Post-Punk" },
  { value: "city-pop", label: "City Pop" },
  { value: "ambient", label: "Ambient Tape" },
];

const SINGLE_CODE = `import { useState } from "react";
import { Combobox } from "@rekodo/react";

const venues = [
  { value: "shelter", label: "Shimokitazawa SHELTER", description: "Basement live house · Cap. 250" },
  { value: "www", label: "Shibuya WWW", description: "Tiered cinema-converted hall" },
  { value: "ufo-club", label: "Higashi-Koenji U.F.O. Club", description: "Psychedelic & garage institution" },
];

export function VenueCombobox() {
  const [venue, setVenue] = useState("shelter");
  return (
    <Combobox
      options={venues}
      value={venue}
      onValueChange={setVenue}
      creatable
      clearable
      placeholder="Select or add a venue..."
      searchPlaceholder="Search venues or type to add..."
    />
  );
}`;

const MULTI_CODE = `import { useState } from "react";
import { Combobox } from "@rekodo/react";

const genres = [
  { value: "shoegaze", label: "Shoegaze" },
  { value: "dream-pop", label: "Dream Pop" },
  { value: "math-rock", label: "Math Rock" },
  { value: "post-punk", label: "Post-Punk" },
];

export function GenreTagsCombobox() {
  const [selected, setSelected] = useState(["shoegaze", "dream-pop"]);
  return (
    <Combobox
      multiple
      creatable
      clearable
      options={genres}
      values={selected}
      onValuesChange={setSelected}
      placeholder="Tag genres..."
      searchPlaceholder="Filter or type a new genre..."
    />
  );
}`;

export function ComboboxDemo() {
  const [venue, setVenue] = useState("shelter");
  const [genres, setGenres] = useState<string[]>(["shoegaze", "dream-pop"]);
  const [size, setSize] = useState<"sm" | "default" | "lg">("default");
  const [creatable, setCreatable] = useState(true);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Searchable & Creatable Combobox"
        description="Filter grouped options or type any unlisted venue to create it inline."
        filename="combobox-example.tsx"
        code={SINGLE_CODE}
        minHeight={280}
        onReset={() => {
          setVenue("shelter");
          setSize("default");
          setCreatable(true);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Size</span>
              <div className="inline-flex gap-1">
                {(["sm", "default", "lg"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] cursor-pointer ${
                      size === s
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={creatable}
                onChange={(e) => setCreatable(e.target.checked)}
                className="accent-violet-500"
              />
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Creatable
              </span>
            </label>
          </div>
        }
      >
        <div className="w-full max-w-sm space-y-2">
          <Combobox
            options={VENUE_OPTIONS}
            value={venue}
            onValueChange={setVenue}
            creatable={creatable}
            clearable
            size={size}
            placeholder="Select or add a venue..."
            searchPlaceholder="Search venues or type to add..."
          />
          <p className="font-mono text-[11px] text-zinc-500">
            Selected value: <span className="text-zinc-300">{venue || "none"}</span>
          </p>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="multiple"
        title="Multi-Select & Tag Creation"
        description="Select multiple options as removable pills, press Backspace to remove the last tag, or type a brand-new genre."
        filename="combobox-multiple.tsx"
        code={MULTI_CODE}
        minHeight={240}
        onReset={() => setGenres(["shoegaze", "dream-pop"])}
      >
        <div className="w-full max-w-sm">
          <Combobox
            multiple
            creatable
            clearable
            options={GENRE_OPTIONS}
            values={genres}
            onValuesChange={setGenres}
            placeholder="Tag release genres..."
            searchPlaceholder="Search or create a genre..."
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
