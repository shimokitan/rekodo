import React, { useState } from "react";
import { VideoPlayer, type VideoPlayerVariant } from "@rekodo/react";
import { useKeyboardShortcuts, useVideoPlayer } from "@rekodo/player/react";
import { ArrowLeft, ArrowUpRight, Disc3 } from "lucide-react";

const VIDEO_QUALITY_SOURCES: Record<string, string> = {
  "1080P": "https://files.vidstack.io/sprite-fight/1080p.mp4",
  "720P": "https://files.vidstack.io/sprite-fight/720p.mp4",
  "480P": "https://files.vidstack.io/sprite-fight/480p.mp4",
};

const VIDEO_POSTER = "https://files.vidstack.io/sprite-fight/poster.webp";

const VIDEO_CHAPTERS = [
  { id: "opening", title: "01 / Opening", startTime: 0, endTime: 45 },
  { id: "camp", title: "02 / The Woods", startTime: 45, endTime: 150 },
  { id: "encounter", title: "03 / Sprite Encounter", startTime: 150, endTime: 320 },
  { id: "finale", title: "04 / Finale", startTime: 320, endTime: 634 },
];

export function PlayerVideoDemo() {
  const [videoVariant, setVideoVariant] = useState<VideoPlayerVariant>("flat");
  const [videoQuality, setVideoQuality] = useState("720P");

  const video = useVideoPlayer({
    tracks: [
      {
        id: "sprite-fright",
        src: VIDEO_QUALITY_SOURCES["720P"],
        title: "Sprite Fright — Blender Studio",
        poster: VIDEO_POSTER,
        chapters: VIDEO_CHAPTERS,
      },
    ],
    mediaSession: false,
  });

  useKeyboardShortcuts(video.player);

  const handleVideoQualityChange = (nextQuality: string) => {
    const resumeAt = video.currentTime;
    const wasPlaying = video.isPlaying;
    setVideoQuality(nextQuality);
    void video
      .load(
        {
          id: `sprite-fright-${nextQuality}`,
          src: VIDEO_QUALITY_SOURCES[nextQuality],
          title: "Sprite Fright — Blender Studio",
          poster: VIDEO_POSTER,
          chapters: VIDEO_CHAPTERS,
        },
        wasPlaying
      )
      .then(() => {
        if (resumeAt > 0) video.seek(resumeAt);
      });
  };

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-28 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div className="space-y-2">
          <a
            href="/player"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Rekodo Player</span>
          </a>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Video Engine Playground
          </h1>
          <p className="text-sm text-zinc-400">
            Powered by{" "}
            <code className="font-mono text-xs text-violet-300">
              useVideoPlayer()
            </code>{" "}
            in full controlled mode — Space, ←/→, M, F (fullscreen), P (PiP).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/player/audio"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
          >
            <Disc3 className="h-3.5 w-3.5 text-violet-400" />
            <span>Audio Demo</span>
          </a>
          <a
            href="/docs/player/video"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
          >
            <span>Video Docs</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Frame Switcher */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mr-1">
            Frame
          </span>
          {(["flat", "cinema", "crt"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVideoVariant(v)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                videoVariant === v
                  ? "border-violet-500/50 bg-violet-500/15 text-violet-200"
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="font-mono text-[11px] text-zinc-500">
          {video.videoWidth > 0
            ? `${video.videoWidth}×${video.videoHeight}`
            : videoQuality}{" "}
          · BUF {Math.round(video.bufferedProgress * 100)}%
        </div>
      </div>

      {/* Video Monitor Card */}
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-6 sm:p-8 backdrop-blur-xl space-y-5">
        <VideoPlayer
          ref={video.containerRef}
          videoRef={video.videoRef}
          poster={VIDEO_POSTER}
          title="Sprite Fright — Blender Studio"
          meta={`${videoQuality} · ${video.status.toUpperCase()}`}
          variant={videoVariant}
          accent="violet"
          isPlaying={video.isPlaying}
          currentTime={video.currentTime}
          duration={video.duration}
          buffered={video.bufferedProgress * video.duration}
          volume={video.volume}
          muted={video.muted}
          playbackRate={video.playbackRate}
          loop={video.repeat === "one"}
          isFullscreen={video.isFullscreen}
          qualities={["1080P", "720P", "480P"]}
          quality={videoQuality}
          onPlayPause={() => void video.toggle()}
          onSeek={(sec) => video.seek(sec)}
          onVolumeChange={(vol) => video.setVolume(vol)}
          onMuteToggle={() => video.toggleMute()}
          onPlaybackRateChange={(rate) => video.setPlaybackRate(rate)}
          onLoopChange={(loop) => video.setRepeat(loop ? "one" : "off")}
          onPipToggle={() => void video.togglePiP()}
          onQualityChange={handleVideoQualityChange}
          onFullscreenToggle={() => void video.toggleFullscreen()}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mr-1">
              Chapters
            </span>
            {video.chapters.map((ch) => {
              const active = video.currentChapter?.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => video.seekToChapter(ch.id)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    active
                      ? "border-violet-500/50 bg-violet-500/15 text-violet-200"
                      : "border-zinc-800 bg-black text-zinc-400 hover:text-white"
                  }`}
                >
                  {ch.title}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              video.loopRange
                ? video.clearLoopRange()
                : video.setLoopRange({ start: 20, end: 35 })
            }
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
              video.loopRange
                ? "border-violet-500/50 bg-violet-500/15 text-violet-200"
                : "border-zinc-800 bg-black text-zinc-400 hover:text-white"
            }`}
          >
            A-B Loop: {video.loopRange ? "00:20–00:35" : "Off"}
          </button>
        </div>

        <p className="text-right font-mono text-[10px] text-zinc-500">
          Sample video: Sprite Fright © Blender Studio (CC BY 4.0)
        </p>
      </div>
    </div>
  );
}
