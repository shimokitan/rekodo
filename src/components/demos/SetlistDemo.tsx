import React, { useState } from "react";
import { Setlist, type SetlistEntry } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SHOW_ENTRIES: SetlistEntry[] = [
  {
    id: "se-1",
    title: "Feedback Intro (Tape)",
    type: "interlude",
    duration: "01:15",
    note: "House lights out · Reverb swell",
    played: true,
  },
  {
    id: "song-1",
    title: "Rain on Chazawa-dori",
    tuning: "Std",
    musicalKey: "Em",
    bpm: 132,
    duration: "03:48",
    note: "Count-in on hi-hat",
    played: true,
  },
  {
    id: "song-2",
    title: "Basement Fuzz Loop",
    tuning: "Drop D",
    musicalKey: "Dm",
    bpm: 146,
    duration: "04:12",
    note: "Segue straight into track 03",
  },
  {
    id: "song-3",
    title: "24-Hour Laundromat",
    tuning: "DADGAD",
    musicalKey: "D",
    bpm: 118,
    duration: "04:55",
    note: "Switch to Jazzmaster",
  },
  {
    id: "song-4",
    title: "Inokashira Line Drift",
    tuning: "Capo 2",
    musicalKey: "F#m",
    bpm: 126,
    duration: "05:04",
  },
];

const ENCORE_ENTRIES: SetlistEntry[] = [
  {
    id: "song-5",
    title: "Last Train Out of Shimokita",
    tuning: "Std",
    musicalKey: "A",
    bpm: 152,
    duration: "04:36",
    note: "All lights up · Extended outro",
  },
];

const MINIMAL_CODE = `import { Setlist } from "@rekodo/react";

export function CompactSetlist() {
  return (
    <Setlist
      variant="minimal"
      accent="violet"
      venue="CLUB Que · Shimokitazawa"
      title="Midnight Acoustic Set"
      showMeta={false}
      activeId="s2"
      isPlaying
      entries={[
        { id: "s1", title: "Kissa Morning", duration: "03:20", played: true },
        { id: "s2", title: "Paper Lanterns", duration: "04:05" },
        { id: "enc", title: "Encore", type: "encore" },
        { id: "s3", title: "Walk Home", duration: "03:52" },
      ]}
    />
  );
}`;

export function SetlistDemo() {
  const [activeId, setActiveId] = useState("song-2");
  const [isPlaying, setIsPlaying] = useState(true);
  const [variant, setVariant] = useState<"stage" | "minimal">("stage");
  const [accent, setAccent] = useState<"rose" | "violet">("rose");
  const [tape, setTape] = useState(true);
  const [showMeta, setShowMeta] = useState(true);
  const [hasEncore, setHasEncore] = useState(true);

  const playgroundCode = `import { useState } from "react";
import { Setlist } from "@rekodo/react";

export function LiveSetlist() {
  const [activeId, setActiveId] = useState("${activeId}");
  const [isPlaying, setIsPlaying] = useState(${isPlaying});

  return (
    <Setlist
      title="SHIMOKITA NIGHTS TOUR"
      venue="SHELTER · SHIMOKITAZAWA"
      date="2026.11.30 · 20:00"
      variant="${variant}"
      accent="${accent}"${tape && variant === "stage" ? "\n      tape" : ""}${!showMeta ? "\n      showMeta={false}" : ""}${
    hasEncore ? "\n      encore={encoreSongs}" : ""
  }
      activeId={activeId}
      isPlaying={isPlaying}
      onSelectEntry={(entry) => {
        if (entry.id === activeId) {
          setIsPlaying((p) => !p);
        } else {
          setActiveId(entry.id);
          setIsPlaying(true);
        }
      }}
      entries={entries}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Stage Setlist"
        description="Click any song to cue or toggle playback. Supports Encore dividers, MC breaks, guitar tunings, BPM, and gaffer-tape stage framing."
        filename="setlist-playground.tsx"
        code={playgroundCode}
        minHeight={460}
        onReset={() => {
          setActiveId("song-2");
          setIsPlaying(true);
          setVariant("stage");
          setAccent("rose");
          setTape(true);
          setShowMeta(true);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex gap-1">
                {(["stage", "minimal"] as const).map((v) => (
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

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                isPlaying
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Playing: {isPlaying ? "On" : "Off"}
            </button>

            <button
              type="button"
              disabled={variant !== "stage"}
              onClick={() => setTape((t) => !t)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer disabled:opacity-40 ${
                tape && variant === "stage"
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Tape: {tape && variant === "stage" ? "On" : "Off"}
            </button>

            <button
              type="button"
              onClick={() => setShowMeta((m) => !m)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                showMeta
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Meta: {showMeta ? "On" : "Off"}
            </button>

            <button
              type="button"
              onClick={() => setHasEncore((e) => !e)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                hasEncore
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Encore: {hasEncore ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <div className="w-full max-w-2xl py-2">
          <Setlist
            title="SHIMOKITA NIGHTS TOUR"
            venue="SHELTER · SHIMOKITAZAWA"
            date="2026.11.30 · 20:00"
            variant={variant}
            accent={accent}
            tape={tape}
            showMeta={showMeta}
            activeId={activeId}
            isPlaying={isPlaying}
            encore={hasEncore ? ENCORE_ENTRIES : undefined}
            onSelectEntry={(entry) => {
              if (entry.id === activeId) {
                setIsPlaying((p) => !p);
              } else {
                setActiveId(entry.id);
                setIsPlaying(true);
              }
            }}
            entries={SHOW_ENTRIES}
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="minimal"
        title="Minimal Compact Setlist"
        description="Lightweight rounded variant for sidebars, show archive pages, or acoustic sets."
        filename="setlist-minimal.tsx"
        code={MINIMAL_CODE}
        minHeight={260}
      >
        <div className="w-full max-w-md">
          <Setlist
            variant="minimal"
            accent="violet"
            venue="CLUB Que · Shimokitazawa"
            title="Midnight Acoustic Set"
            showMeta={false}
            activeId="s2"
            isPlaying
            entries={[
              { id: "s1", title: "Kissa Morning", duration: "03:20", played: true },
              { id: "s2", title: "Paper Lanterns", duration: "04:05" },
              { id: "enc", title: "Encore", type: "encore" },
              { id: "s3", title: "Walk Home", duration: "03:52" },
            ]}
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
