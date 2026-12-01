import React, { useState } from "react";
import {
  VideoPlayer,
  type VideoPlayerVariant,
  type VideoPlayerAccent,
} from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const QUALITY_SOURCES: Record<string, string> = {
  "1080P": "https://files.vidstack.io/sprite-fight/1080p.mp4",
  "720P": "https://files.vidstack.io/sprite-fight/720p.mp4",
  "480P": "https://files.vidstack.io/sprite-fight/480p.mp4",
};
const SAMPLE_VIDEO_POSTER = "https://files.vidstack.io/sprite-fight/poster.webp";

export function VideoPlayerDemo() {
  const [variant, setVariant] = useState<VideoPlayerVariant>("flat");
  const [accent, setAccent] = useState<VideoPlayerAccent>("violet");
  const [quality, setQuality] = useState("720P");

  const playgroundCode = `import { VideoPlayer } from "@rekodo/react";

export function VideoMonitorExample() {
  return (
    <VideoPlayer
      src="https://files.vidstack.io/sprite-fight/720p.mp4"
      poster="https://files.vidstack.io/sprite-fight/poster.webp"
      title="Sprite Fright — Blender Studio"
      meta="${quality} · 24FPS"
      variant="${variant}"
      accent="${accent}"
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Video Monitor"
        description="Switch between Flat, CRT scanline, and Cinema floating-transport presets. Works standalone with an HTML5 video src or fully controlled via @rekodo/player."
        filename="video-player-playground.tsx"
        code={playgroundCode}
        minHeight={420}
        onReset={() => {
          setVariant("flat");
          setAccent("violet");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-zinc-500">VARIANT:</span>
              {(["flat", "crt", "cinema"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={`rounded px-2.5 py-1 text-xs font-mono uppercase transition-colors ${
                    variant === v
                      ? "bg-violet-600 text-white"
                      : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-zinc-500">ACCENT:</span>
              {(["violet", "amber", "rose"] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAccent(a)}
                  className={`rounded px-2.5 py-1 text-xs font-mono uppercase transition-colors ${
                    accent === a
                      ? "bg-violet-600 text-white"
                      : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="w-full max-w-2xl space-y-2">
          <VideoPlayer
            src={QUALITY_SOURCES[quality]}
            poster={SAMPLE_VIDEO_POSTER}
            title="Sprite Fright — Blender Studio"
            meta={`${quality} · 24FPS`}
            variant={variant}
            accent={accent}
            qualities={["1080P", "720P", "480P"]}
            quality={quality}
            onQualityChange={setQuality}
          />
          <p className="text-right font-mono text-[10px] text-zinc-500">
            Sample video: Sprite Fright © Blender Studio (CC BY 4.0)
          </p>
        </div>
      </ComponentPreview>
    </div>
  );
}
