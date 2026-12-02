import React, { useEffect, useMemo, useRef, useState } from "react";
import Hls from "hls.js";
import { VideoPlayer, type VideoPlayerVariant } from "@rekodo/react";
import { useKeyboardShortcuts, useVideoPlayer } from "@rekodo/player/react";
import {
  createHlsJsAdapter,
  createNativeHlsAdapter,
} from "@rekodo/player/streaming";
import { ArrowLeft, ArrowUpRight, Disc3 } from "lucide-react";

const HLS_SOURCE = "/video/sprite-fight/master.m3u8";
const VIDEO_POSTER = "/video/sprite-fight/poster.webp";
const VIDEO_THUMBNAILS = "/video/sprite-fight/thumbnails.vtt";

const VIDEO_SUBTITLES = [
  {
    src: "/video/sprite-fight/subs/english.vtt",
    label: "English",
    srclang: "en",
    kind: "subtitles" as const,
    default: true,
  },
  {
    src: "/video/sprite-fight/subs/spanish.vtt",
    label: "Español",
    srclang: "es",
    kind: "subtitles" as const,
  },
];

const VIDEO_CHAPTERS = [
  { id: "opening", title: "01 / Opening", startTime: 0, endTime: 17 },
  { id: "snail", title: "02 / Mr. Snail", startTime: 17, endTime: 45 },
  { id: "woods", title: "03 / The Woods", startTime: 45, endTime: 71 },
  { id: "campfire", title: "04 / Campfire", startTime: 71, endTime: 90 },
];

export function PlayerVideoDemo() {
  const [videoVariant, setVideoVariant] = useState<VideoPlayerVariant>("flat");
  const [selectedQuality, setSelectedQuality] = useState<string>("AUTO");
  const defaultSubsAppliedRef = useRef(false);

  const video = useVideoPlayer({
    streamingAdapters: [createHlsJsAdapter(Hls), createNativeHlsAdapter()],
    tracks: [
      {
        id: "sprite-fright-hls",
        src: HLS_SOURCE,
        type: "application/vnd.apple.mpegurl",
        title: "Sprite Fright — Blender Studio",
        poster: VIDEO_POSTER,
        chapters: VIDEO_CHAPTERS,
        textTracks: VIDEO_SUBTITLES,
      },
    ],
    mediaSession: false,
  });

  useEffect(() => {
    if (!defaultSubsAppliedRef.current && video.textTracks.length > 0) {
      defaultSubsAppliedRef.current = true;
      video.setTextTrack(0);
    }
  }, [video.textTracks.length, video]);

  useKeyboardShortcuts(video.player, { seekStep: 1 });

  const qualityOptions = useMemo(() => {
    if (video.qualities.length === 0) {
      return ["AUTO", "720P", "480P", "360P"];
    }
    const sorted = [...video.qualities].sort(
      (a, b) => (b.height ?? 0) - (a.height ?? 0)
    );
    return ["AUTO", ...sorted.map((q) => q.label.toUpperCase())];
  }, [video.qualities]);

  const activeQualityLabel = useMemo(() => {
    const active = video.qualities.find((q) => q.id === video.currentQuality);
    if (selectedQuality === "AUTO") {
      return active ? `AUTO (${active.label.toUpperCase()})` : "AUTO";
    }
    return selectedQuality;
  }, [selectedQuality, video.qualities, video.currentQuality]);

  const handleVideoQualityChange = (nextQuality: string) => {
    setSelectedQuality(nextQuality);
    if (nextQuality === "AUTO") {
      video.setQuality(-1);
      return;
    }
    const match = video.qualities.find(
      (q) => q.label.toUpperCase() === nextQuality
    );
    if (match) {
      video.setQuality(match.id);
    }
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
            in full controlled mode — Space, ←/→ (±1s), J/L (±10s), M, F (fullscreen), P (PiP).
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
          HLS ·{" "}
          {video.videoWidth > 0
            ? `${video.videoWidth}×${video.videoHeight}`
            : activeQualityLabel}{" "}
          · BUF {Math.round(video.bufferedProgress * 100)}%
        </div>
      </div>

      {/* Video Monitor Card */}
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-6 sm:p-8 backdrop-blur-xl space-y-5">
        <VideoPlayer
          ref={video.containerRef}
          videoRef={video.videoRef}
          poster={VIDEO_POSTER}
          thumbnails={VIDEO_THUMBNAILS}
          title="Sprite Fright — Blender Studio"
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
          isPiP={video.isPiP}
          qualities={qualityOptions}
          quality={selectedQuality}
          audioTracks={
            video.audioTracks.length > 0
              ? video.audioTracks
              : [{ id: "default", label: "Original (Stereo)" }]
          }
          activeAudioTrack={
            video.audioTracks.find((t) => t.active)?.id ?? "default"
          }
          subtitles={(video.textTracks.length > 0
            ? video.textTracks
            : VIDEO_SUBTITLES.map((t, index) => ({
                index,
                label: t.label,
                language: t.srclang,
              }))
          ).map((t) => ({
            id: t.index,
            label: t.label,
            language: t.language,
          }))}
          activeSubtitle={
            video.activeTextTrackIndex >= 0 ? video.activeTextTrackIndex : null
          }
          chapters={video.chapters}
          seekStep={1}
          onPlayPause={() => void video.toggle()}
          onSeek={(sec) => video.seek(sec)}
          onVolumeChange={(vol) => video.setVolume(vol)}
          onMuteToggle={() => video.toggleMute()}
          onPlaybackRateChange={(rate) => video.setPlaybackRate(rate)}
          onLoopChange={(loop) => video.setRepeat(loop ? "one" : "off")}
          onPipToggle={() => void video.togglePiP()}
          onQualityChange={handleVideoQualityChange}
          onAudioTrackChange={(id) => {
            if (video.audioTracks.length > 0) {
              video.setAudioTrack(id);
            }
          }}
          onSubtitleChange={(id) => {
            if (id === null) {
              video.disableTextTracks();
            } else {
              video.setTextTrack(Number(id));
            }
          }}
          onFullscreenToggle={() => void video.toggleFullscreen()}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/80">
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

          <p className="font-mono text-[10px] text-zinc-500">
            Sample video:{" "}
            <a
              href="https://studio.blender.org/films/sprite-fight/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-zinc-700 hover:text-zinc-300 transition-colors"
            >
              Sprite Fright
            </a>{" "}
            © Blender Foundation (90s HLS excerpt,{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-zinc-700 hover:text-zinc-300 transition-colors"
            >
              CC BY 4.0
            </a>
            )
          </p>
        </div>
      </div>
    </div>
  );
}
