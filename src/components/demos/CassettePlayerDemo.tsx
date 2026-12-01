import React, { useState, useEffect } from "react";
import { CassettePlayer, type CassetteAccent } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

export function CassettePlayerDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.32);
  const [side, setSide] = useState<"A" | "B">("A");
  const [accent, setAccent] = useState<CassetteAccent>("rose");

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return Math.min(1, p + 0.008);
      });
    }, 150);
    return () => clearInterval(id);
  }, [isPlaying]);

  const playgroundCode = `import { useState } from "react";
import { CassettePlayer } from "@rekodo/react";

export function AnalogDeck() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.32);
  const [side, setSide] = useState<"A" | "B">("A");

  return (
    <CassettePlayer
      title={side === "A" ? "SHIMOKITA LATE NIGHTS" : "BASEMENT REHEARSAL"}
      artist="Setagaya Tape Club"
      side={side}
      tapeType="C-60 · CrO2"
      accent="${accent}"
      isPlaying={isPlaying}
      progress={progress}
      duration={1800}
      onPlayPause={() => setIsPlaying((p) => !p)}
      onRewind={() => setProgress((p) => Math.max(0, p - 0.12))}
      onFastForward={() => setProgress((p) => Math.min(1, p + 0.12))}
      onFlipSide={() => {
        setSide((s) => (s === "A" ? "B" : "A"));
        setProgress(0);
      }}
      onSeek={setProgress}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Cassette Deck"
        description="Press Play to spin the dual reels, scrub the tape position to watch spool thickness shift, or flip between Side A and Side B."
        filename="cassette-player-playground.tsx"
        code={playgroundCode}
        minHeight={360}
        onReset={() => {
          setIsPlaying(false);
          setProgress(0.32);
          setSide("A");
          setAccent("rose");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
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
          </div>
        }
      >
        <CassettePlayer
          title={side === "A" ? "SHIMOKITA LATE NIGHTS" : "BASEMENT REHEARSAL"}
          artist="Setagaya Tape Club"
          side={side}
          tapeType="C-60 · CrO2"
          accent={accent}
          isPlaying={isPlaying}
          progress={progress}
          duration={1800}
          onPlayPause={() => setIsPlaying((p) => !p)}
          onRewind={() => setProgress((p) => Math.max(0, p - 0.12))}
          onFastForward={() => setProgress((p) => Math.min(1, p + 0.12))}
          onFlipSide={() => {
            setSide((s) => (s === "A" ? "B" : "A"));
            setProgress(0);
          }}
          onSeek={setProgress}
        />
      </ComponentPreview>
    </div>
  );
}
