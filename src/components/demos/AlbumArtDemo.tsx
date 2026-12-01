import React, { useState } from "react";
import { AlbumArt, type AlbumArtVariant, type AlbumArtSize } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const PACKAGING_CODE = `import { AlbumArt } from "@rekodo/react";

export function PhysicalFormats() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-10">
      <AlbumArt
        variant="sleeve"
        src="/album-chazawa-rain.jpg"
        alt="Rain on Chazawa-dori by Yoru no Machi"
        title="Midnight Echoes"
        subtitle="Yoru no Machi"
        catalogNumber="SMK-024"
        format="LP"
        vinylPeek
      />
      <AlbumArt
        variant="jewel"
        src="/album-inokashira-drift.jpg"
        alt="Inokashira Line Drift"
        title="Inokashira Drift"
        subtitle="Tokyo Tape Club"
        catalogNumber="SMK-012"
        format="CD"
      />
      <AlbumArt
        variant="poster"
        src="/album-live-shelter.jpg"
        alt="Live at Shelter Basement"
        title="Live at Shelter"
        subtitle="Tokyo Tape Club"
        catalogNumber="SMK-019"
        format="TAPE"
      />
    </div>
  );
}`;

export function AlbumArtDemo() {
  const [variant, setVariant] = useState<AlbumArtVariant>("sleeve");
  const [size, setSize] = useState<AlbumArtSize>("md");
  const [isPlaying, setIsPlaying] = useState(false);
  const [vinylPeek, setVinylPeek] = useState(true);

  const playgroundCode = `import { AlbumArt } from "@rekodo/react";

export function Example() {
  return (
    <AlbumArt
      variant="${variant}"
      size="${size}"
      title="Chazawa-dori Rain"
      subtitle="Shimokita Collective"
      catalogNumber="SMK-014"
      format="LP"${variant === "sleeve" ? `\n      vinylPeek={${vinylPeek}}` : ""}${isPlaying ? "\n      isPlaying" : ""}
      onPlayClick={() => console.log("Toggle playback")}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Album Art"
        description="Hover or click play to slide out the peeking vinyl disc, or switch between vinyl sleeve, CD jewel case, and poster formats."
        filename="album-art-playground.tsx"
        code={playgroundCode}
        minHeight={280}
        onReset={() => {
          setVariant("sleeve");
          setSize("md");
          setIsPlaying(false);
          setVinylPeek(true);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex gap-1">
                {(["sleeve", "jewel", "poster"] as const).map((v) => (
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
                Size
              </span>
              <div className="inline-flex gap-1">
                {(["sm", "md", "lg"] as const).map((s) => (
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

            <button
              type="button"
              disabled={variant !== "sleeve"}
              onClick={() => setVinylPeek((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer disabled:opacity-40 ${
                vinylPeek && variant === "sleeve"
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Vinyl Peek: {vinylPeek && variant === "sleeve" ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <AlbumArt
          variant={variant}
          size={size}
          src="/album-chazawa-rain.jpg"
          alt="Rain on Chazawa-dori by Yoru no Machi"
          title="Chazawa-dori Rain"
          subtitle="Yoru no Machi"
          catalogNumber="SMK-024"
          format="LP"
          vinylPeek={vinylPeek}
          isPlaying={isPlaying}
          onPlayClick={() => setIsPlaying((p) => !p)}
        />
      </ComponentPreview>

      <ComponentPreview
        id="formats"
        title="Physical Packaging Variants"
        description="Compare 12-inch vinyl sleeves, ribbed CD jewel cases, and sharp poster covers with generated authentic J-rock and Japanese indie cover art."
        filename="album-art-formats.tsx"
        code={PACKAGING_CODE}
        minHeight={260}
      >
        <div className="flex flex-wrap items-end justify-center gap-10">
          <AlbumArt
            variant="sleeve"
            src="/album-chazawa-rain.jpg"
            alt="Rain on Chazawa-dori by Yoru no Machi"
            title="Midnight Echoes"
            subtitle="Yoru no Machi"
            catalogNumber="SMK-024"
            format="LP"
            vinylPeek
          />
          <AlbumArt
            variant="jewel"
            src="/album-inokashira-drift.jpg"
            alt="Inokashira Line Drift"
            title="Inokashira Drift"
            subtitle="Tokyo Tape Club"
            catalogNumber="SMK-012"
            format="CD"
          />
          <AlbumArt
            variant="poster"
            src="/album-live-shelter.jpg"
            alt="Live at Shelter Basement"
            title="Live at Shelter"
            subtitle="Tokyo Tape Club"
            catalogNumber="SMK-019"
            format="TAPE"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
