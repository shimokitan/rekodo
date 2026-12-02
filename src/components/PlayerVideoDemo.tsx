import React, { useEffect, useMemo, useRef, useState } from "react";
import Hls from "hls.js";
import {
  Kbd,
  Select,
  VideoPlayer,
  type SelectOption,
  type VideoPlayerAccent,
} from "@rekodo/react";
import { useKeyboardShortcuts, useVideoPlayer } from "@rekodo/player/react";
import {
  createDashJsAdapter,
  createHlsJsAdapter,
  createNativeHlsAdapter,
  isDashSource,
} from "@rekodo/player/streaming";
import type { MediaTrack, StreamingAdapter } from "@rekodo/player";
import { ArrowLeft, ArrowUpRight, Code2, Disc3 } from "lucide-react";
import { CodeBlock } from "./CodeBlock";

function createLazyDashAdapter(): StreamingAdapter {
  let inner: StreamingAdapter | null = null;
  return {
    name: "dash.js-lazy",
    canPlay(src, type) {
      return isDashSource(src, type);
    },
    async attach(media, src, context) {
      if (!inner) {
        const dashjsMod = await import("dashjs");
        const resolved =
          "MediaPlayer" in dashjsMod
            ? dashjsMod
            : (dashjsMod as { default?: unknown }).default ?? dashjsMod;
        inner = createDashJsAdapter(resolved as Parameters<typeof createDashJsAdapter>[0]);
      }
      await inner.attach(media, src, context);
    },
    detach(media) {
      inner?.detach(media);
    },
    setQuality(levelId) {
      inner?.setQuality?.(levelId);
    },
    setAudioTrack(trackId) {
      inner?.setAudioTrack?.(trackId);
    },
    destroy() {
      inner?.destroy?.();
      inner = null;
    },
  };
}

const VIDEO_BASE_URL = (
  import.meta.env.PUBLIC_VIDEO_BASE_URL ||
  "https://cdn.rekodo.shimokitan.live/video/sprite-fight"
).replace(/\/+$/, "");

const VIDEO_POSTER = `${VIDEO_BASE_URL}/poster.webp`;
const VIDEO_THUMBNAILS = `${VIDEO_BASE_URL}/thumbnails.vtt`;

const VIDEO_SUBTITLES = [
  {
    src: `${VIDEO_BASE_URL}/subs/english.vtt`,
    label: "English",
    srclang: "en",
    kind: "subtitles" as const,
    default: true,
  },
  {
    src: `${VIDEO_BASE_URL}/subs/spanish.vtt`,
    label: "Español",
    srclang: "es",
    kind: "subtitles" as const,
  },
];

const VIDEO_CHAPTERS = [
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

type StreamPreset = "video" | "hls" | "dash";

const PRESET_META: Record<
  StreamPreset,
  { label: string; badge: string; track: MediaTrack }
> = {
  video: {
    label: "Video",
    badge: "MP4 · 720P",
    track: {
      id: "sprite-fright-mp4",
      src: `${VIDEO_BASE_URL}/full.mp4`,
      type: "video/mp4",
      title: "Sprite Fright — Blender Studio (MP4)",
      poster: VIDEO_POSTER,
      chapters: VIDEO_CHAPTERS,
      textTracks: VIDEO_SUBTITLES,
    },
  },
  hls: {
    label: "HLS",
    badge: "HLS · ADAPTIVE",
    track: {
      id: "sprite-fright-hls",
      src: `${VIDEO_BASE_URL}/master.m3u8`,
      type: "application/vnd.apple.mpegurl",
      title: "Sprite Fright — Blender Studio (HLS)",
      poster: VIDEO_POSTER,
      chapters: VIDEO_CHAPTERS,
      textTracks: VIDEO_SUBTITLES,
    },
  },
  dash: {
    label: "DASH",
    badge: "DASH · ADAPTIVE",
    track: {
      id: "sprite-fright-dash",
      src: `${VIDEO_BASE_URL}/dash/manifest.mpd`,
      type: "application/dash+xml",
      title: "Sprite Fright — Blender Studio (DASH)",
      poster: VIDEO_POSTER,
      chapters: VIDEO_CHAPTERS,
      textTracks: VIDEO_SUBTITLES,
    },
  },
};

const PRESET_OPTIONS: SelectOption[] = [
  {
    value: "hls",
    label: "HLS (Adaptive)",
    description: "master.m3u8 · 720p / 480p / 360p",
  },
  {
    value: "dash",
    label: "DASH (Adaptive)",
    description: "manifest.mpd · 720p / 480p / 360p",
  },
  {
    value: "video",
    label: "Video (Full MP4)",
    description: "full.mp4 · Progressive 720p",
  },
];

const ACCENT_OPTIONS: SelectOption[] = [
  { value: "violet", label: "Violet" },
  { value: "amber", label: "Amber" },
  { value: "rose", label: "Rose" },
  { value: "emerald", label: "Emerald" },
  { value: "sky", label: "Sky" },
  { value: "zinc", label: "Zinc" },
];

const PRESET_CODE_META: Record<
  StreamPreset,
  {
    filename: string;
    heading: string;
    summary: string;
    installHint: string;
  }
> = {
  hls: {
    filename: "HlsVideoPlayer.tsx",
    heading: "HLS Adaptive Streaming",
    summary:
      "Pairs hls.js with a native Safari/iOS fallback for adaptive 720p / 480p / 360p playback, WebVTT thumbnails, chapters, and captions.",
    installHint: "bun add @rekodo/react @rekodo/player hls.js",
  },
  dash: {
    filename: "DashVideoPlayer.tsx",
    heading: "MPEG-DASH Adaptive Streaming",
    summary:
      "Uses dashjs to stream segmented fMP4 (.mpd) representations with automatic bitrate adaptation and full controlled VideoPlayer chrome.",
    installHint: "bun add @rekodo/react @rekodo/player dashjs",
  },
  video: {
    filename: "ProgressiveVideoPlayer.tsx",
    heading: "Progressive MP4 Video",
    summary:
      "Zero streaming adapters required — binds a standard H.264/AAC MP4 directly to useVideoPlayer() with chapters, captions, PiP, and A-B loop.",
    installHint: "bun add @rekodo/react @rekodo/player",
  },
};

function buildPresetCode(preset: StreamPreset, accent: VideoPlayerAccent): string {
  if (preset === "hls") {
    return `import Hls from "hls.js";
import { VideoPlayer } from "@rekodo/react";
import { useKeyboardShortcuts, useVideoPlayer } from "@rekodo/player/react";
import {
  createHlsJsAdapter,
  createNativeHlsAdapter,
} from "@rekodo/player/streaming";

export function HlsVideoPlayer() {
  const video = useVideoPlayer({
    crossOrigin: "anonymous",
    streamingAdapters: [
      createHlsJsAdapter(Hls),
      createNativeHlsAdapter(), // Safari / iOS fallback
    ],
    tracks: [
      {
        id: "sprite-fright-hls",
        src: "${VIDEO_BASE_URL}/master.m3u8",
        type: "application/vnd.apple.mpegurl",
        title: "Sprite Fright — Blender Studio (HLS)",
        poster: "${VIDEO_BASE_URL}/poster.webp",
        chapters: [
          { id: "forest", title: "01 / The Forest", startTime: 0, endTime: 73 },
          { id: "campsite", title: "02 / Camp Site", startTime: 73, endTime: 151 },
        ],
        textTracks: [
          {
            src: "${VIDEO_BASE_URL}/subs/english.vtt",
            label: "English",
            srclang: "en",
            kind: "subtitles",
            default: true,
          },
        ],
      },
    ],
  });

  useKeyboardShortcuts(video.player, { seekStep: 1 });

  return (
    <VideoPlayer
      ref={video.containerRef}
      videoRef={video.videoRef}
      crossOrigin="anonymous"
      poster="${VIDEO_BASE_URL}/poster.webp"
      thumbnails="${VIDEO_BASE_URL}/thumbnails.vtt"
      title={video.currentTrack?.title}
      accent="${accent}"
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
      chapters={video.chapters}
      subtitles={video.textTracks.map((t) => ({
        id: t.index,
        label: t.label,
        language: t.language,
      }))}
      activeSubtitle={video.activeTextTrackIndex >= 0 ? video.activeTextTrackIndex : null}
      onPlayPause={() => void video.toggle()}
      onSeek={video.seek}
      onVolumeChange={video.setVolume}
      onMuteToggle={video.toggleMute}
      onPlaybackRateChange={video.setPlaybackRate}
      onLoopChange={(loop) => video.setRepeat(loop ? "one" : "off")}
      onPipToggle={() => void video.togglePiP()}
      onSubtitleChange={(id) =>
        id === null ? video.disableTextTracks() : video.setTextTrack(Number(id))
      }
      onFullscreenToggle={() => void video.toggleFullscreen()}
    />
  );
}`;
  }

  if (preset === "dash") {
    return `import * as dashjs from "dashjs";
import { VideoPlayer } from "@rekodo/react";
import { useKeyboardShortcuts, useVideoPlayer } from "@rekodo/player/react";
import { createDashJsAdapter } from "@rekodo/player/streaming";

export function DashVideoPlayer() {
  const video = useVideoPlayer({
    crossOrigin: "anonymous",
    streamingAdapters: [createDashJsAdapter(dashjs)],
    tracks: [
      {
        id: "sprite-fright-dash",
        src: "${VIDEO_BASE_URL}/dash/manifest.mpd",
        type: "application/dash+xml",
        title: "Sprite Fright — Blender Studio (DASH)",
        poster: "${VIDEO_BASE_URL}/poster.webp",
        chapters: [
          { id: "forest", title: "01 / The Forest", startTime: 0, endTime: 73 },
          { id: "campsite", title: "02 / Camp Site", startTime: 73, endTime: 151 },
        ],
        textTracks: [
          {
            src: "${VIDEO_BASE_URL}/subs/english.vtt",
            label: "English",
            srclang: "en",
            kind: "subtitles",
            default: true,
          },
        ],
      },
    ],
  });

  useKeyboardShortcuts(video.player, { seekStep: 1 });

  return (
    <VideoPlayer
      ref={video.containerRef}
      videoRef={video.videoRef}
      crossOrigin="anonymous"
      poster="${VIDEO_BASE_URL}/poster.webp"
      thumbnails="${VIDEO_BASE_URL}/thumbnails.vtt"
      title={video.currentTrack?.title}
      accent="${accent}"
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
      chapters={video.chapters}
      subtitles={video.textTracks.map((t) => ({
        id: t.index,
        label: t.label,
        language: t.language,
      }))}
      activeSubtitle={video.activeTextTrackIndex >= 0 ? video.activeTextTrackIndex : null}
      onPlayPause={() => void video.toggle()}
      onSeek={video.seek}
      onVolumeChange={video.setVolume}
      onMuteToggle={video.toggleMute}
      onPlaybackRateChange={video.setPlaybackRate}
      onLoopChange={(loop) => video.setRepeat(loop ? "one" : "off")}
      onPipToggle={() => void video.togglePiP()}
      onSubtitleChange={(id) =>
        id === null ? video.disableTextTracks() : video.setTextTrack(Number(id))
      }
      onFullscreenToggle={() => void video.toggleFullscreen()}
    />
  );
}`;
  }

  return `import { VideoPlayer } from "@rekodo/react";
import { useKeyboardShortcuts, useVideoPlayer } from "@rekodo/player/react";

export function ProgressiveVideoPlayer() {
  const video = useVideoPlayer({
    crossOrigin: "anonymous",
    tracks: [
      {
        id: "sprite-fright-mp4",
        src: "${VIDEO_BASE_URL}/full.mp4",
        type: "video/mp4",
        title: "Sprite Fright — Blender Studio (MP4)",
        poster: "${VIDEO_BASE_URL}/poster.webp",
        chapters: [
          { id: "forest", title: "01 / The Forest", startTime: 0, endTime: 73 },
          { id: "campsite", title: "02 / Camp Site", startTime: 73, endTime: 151 },
        ],
        textTracks: [
          {
            src: "${VIDEO_BASE_URL}/subs/english.vtt",
            label: "English",
            srclang: "en",
            kind: "subtitles",
            default: true,
          },
        ],
      },
    ],
  });

  useKeyboardShortcuts(video.player, { seekStep: 1 });

  return (
    <VideoPlayer
      ref={video.containerRef}
      videoRef={video.videoRef}
      crossOrigin="anonymous"
      poster="${VIDEO_BASE_URL}/poster.webp"
      thumbnails="${VIDEO_BASE_URL}/thumbnails.vtt"
      title={video.currentTrack?.title}
      accent="${accent}"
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
      chapters={video.chapters}
      subtitles={video.textTracks.map((t) => ({
        id: t.index,
        label: t.label,
        language: t.language,
      }))}
      activeSubtitle={video.activeTextTrackIndex >= 0 ? video.activeTextTrackIndex : null}
      onPlayPause={() => void video.toggle()}
      onSeek={video.seek}
      onVolumeChange={video.setVolume}
      onMuteToggle={video.toggleMute}
      onPlaybackRateChange={video.setPlaybackRate}
      onLoopChange={(loop) => video.setRepeat(loop ? "one" : "off")}
      onPipToggle={() => void video.togglePiP()}
      onSubtitleChange={(id) =>
        id === null ? video.disableTextTracks() : video.setTextTrack(Number(id))
      }
      onFullscreenToggle={() => void video.toggleFullscreen()}
    />
  );
}`;
}

export function PlayerVideoDemo() {
  const [preset, setPreset] = useState<StreamPreset>("hls");
  const [accent, setAccent] = useState<VideoPlayerAccent>("violet");
  const [selectedQuality, setSelectedQuality] = useState<string>("AUTO");
  const defaultSubsAppliedRef = useRef(false);

  const video = useVideoPlayer({
    crossOrigin: "anonymous",
    streamingAdapters: [
      createHlsJsAdapter(Hls),
      createNativeHlsAdapter(),
      createLazyDashAdapter(),
    ],
    tracks: [PRESET_META.hls.track],
    mediaSession: false,
  });

  useEffect(() => {
    if (!defaultSubsAppliedRef.current && video.textTracks.length > 0) {
      defaultSubsAppliedRef.current = true;
      video.setTextTrack(0);
    }
  }, [video.textTracks.length, video]);

  useKeyboardShortcuts(video.player, { seekStep: 1 });

  const handlePresetChange = (nextPreset: StreamPreset) => {
    if (nextPreset === preset) return;
    const wasPlaying = video.isPlaying;
    setPreset(nextPreset);
    setSelectedQuality(nextPreset === "video" ? "720P" : "AUTO");
    defaultSubsAppliedRef.current = false;
    void video.load(PRESET_META[nextPreset].track, wasPlaying);
  };

  const qualityOptions = useMemo(() => {
    if (preset === "video") {
      return ["720P"];
    }
    if (video.qualities.length === 0) {
      return ["AUTO", "720P", "480P", "360P"];
    }
    const sorted = [...video.qualities].sort(
      (a, b) => (b.height ?? 0) - (a.height ?? 0)
    );
    return ["AUTO", ...sorted.map((q) => q.label.toUpperCase())];
  }, [preset, video.qualities]);

  const activeQualityLabel = useMemo(() => {
    if (preset === "video") return "720P";
    const active = video.qualities.find((q) => q.id === video.currentQuality);
    if (selectedQuality === "AUTO") {
      return active ? `AUTO (${active.label.toUpperCase()})` : "AUTO";
    }
    return selectedQuality;
  }, [preset, selectedQuality, video.qualities, video.currentQuality]);

  const handleVideoQualityChange = (nextQuality: string) => {
    setSelectedQuality(nextQuality);
    if (preset === "video") return;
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

  const presetCode = useMemo(
    () => buildPresetCode(preset, accent),
    [preset, accent]
  );
  const codeMeta = PRESET_CODE_META[preset];

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-28 space-y-10">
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
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            Headless playback powered by{" "}
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-violet-300">
              useVideoPlayer()
            </code>{" "}
            in full controlled mode — switch seamlessly between HLS, MPEG-DASH, and progressive MP4.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Kbd>Space</Kbd>
              <span>Play / Pause</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>←</Kbd>
              <Kbd>→</Kbd>
              <span>±1s</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>J</Kbd>
              <Kbd>L</Kbd>
              <span>±10s</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>M</Kbd>
              <span>Mute</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>F</Kbd>
              <span>Fullscreen</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>P</Kbd>
              <span>PiP</span>
            </span>
          </div>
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

      {/* Video Monitor Card */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl">
        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 bg-black/40 px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Preset
              </span>
              <Select
                size="sm"
                aria-label="Stream preset"
                options={PRESET_OPTIONS}
                value={preset}
                onValueChange={(val) => handlePresetChange(val as StreamPreset)}
                className="w-[185px]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Accent
              </span>
              <Select
                size="sm"
                aria-label="Player accent color"
                options={ACCENT_OPTIONS}
                value={accent}
                onValueChange={(val) => setAccent(val as VideoPlayerAccent)}
                className="w-[118px]"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-md border border-zinc-800/80 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <span>{PRESET_META[preset].badge}</span>
            <span className="text-zinc-600">·</span>
            <span>
              {video.videoWidth > 0
                ? `${video.videoWidth}×${video.videoHeight}`
                : activeQualityLabel}
            </span>
            <span className="text-zinc-600">·</span>
            <span>BUF {Math.round(video.bufferedProgress * 100)}%</span>
          </div>
        </div>

        {/* Player Stage */}
        <div className="p-5 sm:p-7 space-y-5">
          <VideoPlayer
            ref={video.containerRef}
            videoRef={video.videoRef}
            crossOrigin="anonymous"
            poster={VIDEO_POSTER}
            thumbnails={VIDEO_THUMBNAILS}
            title={PRESET_META[preset].track.title}
            accent={accent}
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
        </div>
      </div>

      {/* Preset Implementation Code */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-violet-400">
              <Code2 className="h-3.5 w-3.5" />
              <span>Preset Code // {PRESET_META[preset].label}</span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {codeMeta.heading}
            </h2>
            <p className="max-w-2xl text-sm text-zinc-400">{codeMeta.summary}</p>
          </div>

          <code className="rounded-lg border border-zinc-800/80 bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-300">
            {codeMeta.installHint}
          </code>
        </div>

        <CodeBlock
          code={presetCode}
          language="tsx"
          filename={codeMeta.filename}
          showLineNumbers
          collapsible
          maxHeight={460}
        />
      </section>
    </div>
  );
}
