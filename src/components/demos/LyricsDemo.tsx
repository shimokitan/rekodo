import React, { useState } from "react";
import { Lyrics, type LyricLine } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SAMPLE_LYRICS: LyricLine[] = [
  {
    id: "l1",
    time: 0,
    section: "Verse 1",
    text: "茶沢通りの雨がアスファルトを叩く",
    translation: "Rain on Chazawa-dori taps across the asphalt",
  },
  {
    id: "l2",
    time: 12,
    text: "地下室の扉を開ければ、歪んだギターの音",
    translation: "Open the basement door and distorted guitars spill out",
  },
  {
    id: "l3",
    time: 24,
    text: "終電のベルが遠くで鳴り響いている",
    translation: "The last train bell echoes somewhere far away",
  },
  {
    id: "l4",
    time: 36,
    section: "Chorus",
    text: "今夜だけはアンプのノイズに身を任せて",
    translation: "Just for tonight, let the amp noise carry us",
  },
  {
    id: "l5",
    time: 48,
    text: "下北沢の夜がまだ終わらないように",
    translation: "So this Shimokitazawa night never has to end",
  },
  {
    id: "l6",
    time: 60,
    text: "カセットテープのA面が静かに回り続ける",
    translation: "Side A of the cassette keeps spinning quietly",
  },
];

export function LyricsDemo() {
  const [mode, setMode] = useState<"synced" | "sheet">("synced");
  const [activeIndex, setActiveIndex] = useState(1);
  const [showTranslations, setShowTranslations] = useState(true);
  const [accent, setAccent] = useState<"violet" | "rose">("rose");

  const playgroundCode = `import { useState } from "react";
import { Lyrics } from "@rekodo/react";

export function Example() {
  const [activeIndex, setActiveIndex] = useState(${activeIndex});

  return (
    <Lyrics
      title="Rain on Chazawa-dori"
      artist="Shimokita Collective"
      mode="${mode}"
      accent="${accent}"${!showTranslations ? "\n      showTranslations={false}" : ""}
      activeIndex={activeIndex}
      onSelectLine={(_, index) => setActiveIndex(index)}
      lines={lines}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Lyrics Sheet"
        description="Click any line to seek in synced mode, or switch to a clean printed liner-sheet layout with optional bilingual translations."
        filename="lyrics-playground.tsx"
        code={playgroundCode}
        minHeight={420}
        onReset={() => {
          setMode("synced");
          setActiveIndex(1);
          setShowTranslations(true);
          setAccent("rose");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Mode
              </span>
              <div className="inline-flex gap-1">
                {(["synced", "sheet"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      mode === m
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {m}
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
              onClick={() => setShowTranslations((t) => !t)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                showTranslations
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Translations: {showTranslations ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <div className="w-full max-w-xl">
          <Lyrics
            title="Rain on Chazawa-dori"
            artist="Shimokita Collective"
            mode={mode}
            accent={accent}
            showTranslations={showTranslations}
            activeIndex={activeIndex}
            onSelectLine={(_, index) => setActiveIndex(index)}
            lines={SAMPLE_LYRICS}
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
