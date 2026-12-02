import React, { useState } from "react";
import { VideoPlayer, type VideoPlayerAccent } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const CDN_BASE = (
  import.meta.env.PUBLIC_VIDEO_BASE_URL ||
  "https://cdn.rekodo.shimokitan.live/video/sprite-fight"
).replace(/\/+$/, "");

const SAMPLE_VIDEO_SRC = `${CDN_BASE}/full.mp4`;
const SAMPLE_VIDEO_POSTER = `${CDN_BASE}/poster.webp`;
const SAMPLE_VIDEO_THUMBNAILS = `${CDN_BASE}/thumbnails.vtt`;
const SAMPLE_CHAPTERS = [
  { id: "forest", title: "01 / The Forest", startTime: 0, endTime: 73 },
  { id: "campsite", title: "02 / Camp Site", startTime: 73, endTime: 151 },
  { id: "sprites", title: "03 / The Sprites", startTime: 151, endTime: 237 },
  { id: "campfire", title: "04 / Campfire", startTime: 237, endTime: 250 },
  { id: "escape", title: "05 / Escape", startTime: 250, endTime: 421 },
  { id: "eat-salt", title: "06 / Eat Salt!", startTime: 421, endTime: 470 },
  { id: "motacilla", title: "07 / Motacilla Flava", startTime: 470, endTime: 501 },
  { id: "tree-bridge", title: "08 / Tree Bridge", startTime: 501, endTime: 523 },
  { id: "march-home", title: "09 / March Home", startTime: 523, endTime: 554 },
  { id: "credits", title: "10 / Credits", startTime: 554, endTime: 629 },
];

const ACCENTS: VideoPlayerAccent[] = [
  "violet",
  "amber",
  "rose",
  "emerald",
  "sky",
  "zinc",
];

export function VideoPlayerDemo() {
  const [accent, setAccent] = useState<VideoPlayerAccent>("violet");

  const playgroundCode = `import { VideoPlayer } from "@rekodo/react";

export function VideoMonitorExample() {
  return (
    <VideoPlayer
      src="https://cdn.rekodo.shimokitan.live/video/sprite-fight/full.mp4"
      poster="https://cdn.rekodo.shimokitan.live/video/sprite-fight/poster.webp"
      thumbnails="https://cdn.rekodo.shimokitan.live/video/sprite-fight/thumbnails.vtt"
      crossOrigin="anonymous"
      title="Sprite Fright — Blender Studio"
      accent="${accent}"
      chapters={[
        { id: "forest", title: "01 / The Forest", startTime: 0, endTime: 73 },
        { id: "campsite", title: "02 / Camp Site", startTime: 73, endTime: 151 },
      ]}
      enableScreenshot
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Video Monitor"
        description="Minimalist nocturnal video player with WebVTT thumbnail scrubbing, chapters, captions, PiP, and screenshot capture. Works standalone or controlled via @rekodo/player."
        filename="video-player-playground.tsx"
        code={playgroundCode}
        minHeight={420}
        onReset={() => {
          setAccent("violet");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-mono text-zinc-500">ACCENT:</span>
              {ACCENTS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAccent(a)}
                  className={`rounded px-2.5 py-1 text-xs font-mono uppercase transition-colors cursor-pointer ${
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
        <div className="w-full max-w-2xl">
          <VideoPlayer
            src={SAMPLE_VIDEO_SRC}
            poster={SAMPLE_VIDEO_POSTER}
            thumbnails={SAMPLE_VIDEO_THUMBNAILS}
            crossOrigin="anonymous"
            title="Sprite Fright — Blender Studio"
            accent={accent}
            chapters={SAMPLE_CHAPTERS}
            enableScreenshot
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
