import React, { useState } from "react";
import { StageRuler, type StageRulerDotColor } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SETLIST_CODE = `import { StageRuler } from "@rekodo/react";

export function SetlistTimeline() {
  return (
    <div className="w-full max-w-lg space-y-6">
      <StageRuler
        title="SIDE_A // SHELTER BASEMENT"
        accent="rose"
        pulse
        meta="4 TRACKS · 18:24"
      />
      <div className="pl-4 font-mono text-xs text-zinc-500 space-y-1">
        <div>01. Rain on Chazawa-dori</div>
        <div>02. Basement Feedback Loop</div>
        <div>03. 24-Hour Laundromat Tape</div>
      </div>

      <StageRuler
        title="SIDE_B // NIGHT DRIVE"
        accent="violet"
        meta="3 TRACKS · 14:02"
      />
      <div className="pl-4 font-mono text-xs text-zinc-500 space-y-1">
        <div>04. Inokashira Line Drift</div>
        <div>05. Last Train Out</div>
      </div>
    </div>
  );
}`;

export function StageRulerDemo() {
  const [accent, setAccent] = useState<StageRulerDotColor>("emerald");
  const [pulse, setPulse] = useState(true);

  const playgroundCode = `import { StageRuler } from "@rekodo/react";

export function Example() {
  return (
    <StageRuler
      title="ECHO_FIELD"
      accent="${accent}"${pulse ? "\n      pulse" : ""}
      meta="24 SHARDS // 01:24 JST"
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Stage Ruler"
        description="Architectural timeline divider pairing an LED status dot with tracked typography, horizontal rule, and timestamp metadata."
        filename="stage-ruler-playground.tsx"
        code={playgroundCode}
        minHeight={160}
        onReset={() => {
          setAccent("emerald");
          setPulse(true);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Accent
              </span>
              <div className="inline-flex flex-wrap gap-1">
                {(["emerald", "violet", "rose", "amber", "sky", "zinc"] as const).map(
                  (a) => (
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
                  )
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPulse((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                pulse
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Pulse: {pulse ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <div className="w-full max-w-lg">
          <StageRuler
            title="ECHO_FIELD"
            accent={accent}
            pulse={pulse}
            meta="24 SHARDS // 01:24 JST"
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="setlist"
        title="Setlist Timeline Breakdown"
        description="Dividing album tracks and gig recordings into Side A and Side B splits."
        filename="setlist-timeline.tsx"
        code={SETLIST_CODE}
        minHeight={260}
      >
        <div className="w-full max-w-lg space-y-6">
          <StageRuler
            title="SIDE_A // SHELTER BASEMENT"
            accent="rose"
            pulse
            meta="4 TRACKS · 18:24"
          />
          <div className="pl-4 font-mono text-xs text-zinc-500 space-y-1">
            <div>01. Rain on Chazawa-dori</div>
            <div>02. Basement Feedback Loop</div>
            <div>03. 24-Hour Laundromat Tape</div>
          </div>

          <StageRuler
            title="SIDE_B // NIGHT DRIVE"
            accent="violet"
            meta="3 TRACKS · 14:02"
          />
          <div className="pl-4 font-mono text-xs text-zinc-500 space-y-1">
            <div>04. Inokashira Line Drift</div>
            <div>05. Last Train Out</div>
          </div>
        </div>
      </ComponentPreview>
    </div>
  );
}
