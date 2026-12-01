import React, { useState } from "react";
import {
  Discography,
  type DiscographyRelease,
  type AlbumArtVariant,
} from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const RELEASES: DiscographyRelease[] = [
  {
    id: "rel-1",
    title: "Chazawa-dori Midnight Echoes",
    coverSrc: "/album-chazawa-rain.jpg",
    year: 2026,
    type: "LP",
    catalogNumber: "SMK-024",
    trackCount: 10,
    label: "Shimokita Press",
  },
  {
    id: "rel-2",
    title: "Live at Shelter Basement",
    coverSrc: "/album-live-shelter.jpg",
    year: 2025,
    type: "Cassette",
    catalogNumber: "SMK-019",
    trackCount: 7,
    label: "Setagaya Tapes",
  },
  {
    id: "rel-3",
    title: "Inokashira Line Drift",
    coverSrc: "/album-inokashira-drift.jpg",
    year: 2024,
    type: '7"',
    catalogNumber: "SMK-012",
    trackCount: 2,
    label: "Shimokita Press",
  },
];

export function DiscographyDemo() {
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [artVariant, setArtVariant] = useState<AlbumArtVariant>("sleeve");
  const [accent, setAccent] = useState<"violet" | "rose">("rose");
  const [activeId, setActiveId] = useState<string>("rel-1");
  const [isPlaying, setIsPlaying] = useState(false);

  const playgroundCode = `import { useState } from "react";
import { Discography } from "@rekodo/react";

export function ArtistCatalog() {
  const [activeId, setActiveId] = useState("rel-1");
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Discography
      layout="${layout}"${layout === "grid" ? `\n      artVariant="${artVariant}"` : ""}
      accent="${accent}"
      activeId={activeId}
      isPlaying={isPlaying}
      onSelectRelease={(release) => {
        if (release.id === activeId) setIsPlaying((p) => !p);
        else {
          setActiveId(release.id);
          setIsPlaying(true);
        }
      }}
      releases={releases}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Discography"
        description="Switch between physical AlbumArt grid view and compact catalog index list."
        filename="discography-playground.tsx"
        code={playgroundCode}
        minHeight={360}
        onReset={() => {
          setLayout("grid");
          setArtVariant("sleeve");
          setAccent("rose");
          setActiveId("rel-1");
          setIsPlaying(false);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Layout
              </span>
              <div className="inline-flex gap-1">
                {(["grid", "list"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLayout(l)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      layout === l
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {layout === "grid" && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Packaging
                </span>
                <div className="inline-flex gap-1">
                  {(["sleeve", "jewel", "poster"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setArtVariant(v)}
                      className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                        artVariant === v
                          ? "bg-violet-600 text-white"
                          : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Accent
              </span>
              <div className="inline-flex gap-1">
                {(["rose", "violet"] as const).map((a) => (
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
        <div className="w-full max-w-2xl">
          <Discography
            layout={layout}
            artVariant={artVariant}
            accent={accent}
            activeId={activeId}
            isPlaying={isPlaying}
            onSelectRelease={(release) => {
              if (release.id === activeId) {
                setIsPlaying((p) => !p);
              } else {
                setActiveId(release.id);
                setIsPlaying(true);
              }
            }}
            releases={RELEASES}
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
