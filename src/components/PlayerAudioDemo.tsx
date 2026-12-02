import React, { useEffect, useMemo, useState } from "react";
import Hls from "hls.js";
import {
  AudioPlayer,
  Button,
  Kbd,
  Select,
  Tracklist,
  Waveform,
  type SelectOption,
  type WaveformAccent,
} from "@rekodo/react";
import {
  useAudioAnalyser,
  useAudioPlayer,
  useKeyboardShortcuts,
} from "@rekodo/player/react";
import {
  createDashJsAdapter,
  createHlsJsAdapter,
  createNativeHlsAdapter,
  isDashSource,
} from "@rekodo/player/streaming";
import type { MediaTrack, StreamingAdapter } from "@rekodo/player";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Film,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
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
        inner = createDashJsAdapter(
          resolved as Parameters<typeof createDashJsAdapter>[0]
        );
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

const AUDIO_BASE_URL = (
  import.meta.env.PUBLIC_AUDIO_BASE_URL ||
  "https://cdn.rekodo.shimokitan.live/audio/tranquil-trails"
).replace(/\/+$/, "");

const ALBUM_COVER = `${AUDIO_BASE_URL}/cover.webp`;

interface AlbumTrackDef {
  slug: string;
  title: string;
  duration: number;
}

const TRANQUIL_TRAILS_TRACKS: AlbumTrackDef[] = [
  { slug: "01-serenity-now", title: "Serenity Now", duration: 175 },
  { slug: "02-under-the-canopy", title: "Under the Canopy", duration: 201 },
  { slug: "03-birdhouse", title: "Birdhouse", duration: 157 },
  { slug: "04-changes", title: "Changes", duration: 196 },
  { slug: "05-cool-breeze", title: "Cool Breeze", duration: 141 },
  { slug: "06-lush", title: "Lush", duration: 137 },
  { slug: "07-verdant", title: "Verdant", duration: 200 },
  { slug: "08-looking-up", title: "Looking Up", duration: 163 },
  { slug: "09-wanderlust", title: "Wanderlust", duration: 184 },
  { slug: "10-morning-dew", title: "Morning Dew", duration: 165 },
];

type AudioStreamPreset = "hls" | "dash" | "audio";
type AudioDeckMode = "player" | "waveform";

const DECK_OPTIONS: SelectOption[] = [
  {
    value: "player",
    label: "Audio Player",
    description: "Vinyl turntable · tonearm & transport",
  },
  {
    value: "waveform",
    label: "Waveform",
    description: "Real RMS peaks · spectrum & A-B loop",
  },
];

const PRESET_META: Record<
  AudioStreamPreset,
  {
    label: string;
    badge: string;
    format: string;
    mimeType: string;
    pathFor: (slug: string) => string;
  }
> = {
  hls: {
    label: "HLS",
    badge: "HLS · ADAPTIVE",
    format: "HLS · AAC",
    mimeType: "application/vnd.apple.mpegurl",
    pathFor: (slug) => `${AUDIO_BASE_URL}/tracks/${slug}/hls/master.m3u8`,
  },
  dash: {
    label: "DASH",
    badge: "DASH · ADAPTIVE",
    format: "DASH · AAC",
    mimeType: "application/dash+xml",
    pathFor: (slug) => `${AUDIO_BASE_URL}/tracks/${slug}/dash/manifest.mpd`,
  },
  audio: {
    label: "Audio",
    badge: "MP3 · 320 KBPS",
    format: "MP3 · 320K",
    mimeType: "audio/mpeg",
    pathFor: (slug) => `${AUDIO_BASE_URL}/tracks/${slug}/audio.mp3`,
  },
};

function buildTracksForPreset(preset: AudioStreamPreset): MediaTrack[] {
  const meta = PRESET_META[preset];
  return TRANQUIL_TRAILS_TRACKS.map((t) => ({
    id: t.slug,
    src: meta.pathFor(t.slug),
    type: meta.mimeType,
    title: t.title,
    artist: "Purrple Cat",
    album: "Tranquil Trails",
    artwork: ALBUM_COVER,
    duration: t.duration,
    format: meta.format,
  }));
}

const PRESET_OPTIONS: SelectOption[] = [
  {
    value: "hls",
    label: "HLS (Adaptive)",
    description: "master.m3u8 · 256k / 128k / 64k",
  },
  {
    value: "dash",
    label: "DASH (Adaptive)",
    description: "manifest.mpd · 256k / 128k / 64k",
  },
  {
    value: "audio",
    label: "Audio (Full MP3)",
    description: "audio.mp3 · Progressive 320 kbps",
  },
];

const ACCENT_OPTIONS: SelectOption[] = [
  { value: "violet", label: "Violet" },
  { value: "amber", label: "Amber" },
  { value: "rose", label: "Rose" },
  { value: "emerald", label: "Emerald" },
  { value: "zinc", label: "Zinc" },
];

const ACCENT_STYLES: Record<
  WaveformAccent,
  { dot: string; bar: string; activeChip: string; label: string }
> = {
  violet: {
    dot: "bg-violet-400",
    bar: "bg-violet-500",
    activeChip: "border-violet-500/50 bg-violet-500/15 text-violet-200",
    label: "text-violet-400",
  },
  amber: {
    dot: "bg-amber-400",
    bar: "bg-amber-500",
    activeChip: "border-amber-500/50 bg-amber-500/15 text-amber-200",
    label: "text-amber-400",
  },
  rose: {
    dot: "bg-rose-400",
    bar: "bg-rose-500",
    activeChip: "border-rose-500/50 bg-rose-500/15 text-rose-200",
    label: "text-rose-400",
  },
  emerald: {
    dot: "bg-emerald-400",
    bar: "bg-emerald-500",
    activeChip: "border-emerald-500/50 bg-emerald-500/15 text-emerald-200",
    label: "text-emerald-400",
  },
  zinc: {
    dot: "bg-zinc-300",
    bar: "bg-zinc-300",
    activeChip: "border-zinc-500/50 bg-zinc-500/15 text-zinc-100",
    label: "text-zinc-300",
  },
};

const PRESET_CODE_META: Record<
  AudioStreamPreset,
  {
    filename: string;
    heading: string;
    summary: string;
    installHint: string;
  }
> = {
  hls: {
    filename: "HlsAudioPlayer.tsx",
    heading: "HLS Adaptive Audio Streaming",
    summary:
      "Pairs hls.js with a native Safari/iOS fallback for adaptive 256k / 128k / 64k AAC playback, live Web Audio spectrum analysis, waveform scrubbing, and full album queue controls.",
    installHint: "bun add @rekodo/react @rekodo/player hls.js",
  },
  dash: {
    filename: "DashAudioPlayer.tsx",
    heading: "MPEG-DASH Adaptive Audio Streaming",
    summary:
      "Uses dashjs to stream segmented fMP4 (.mpd) audio representations with automatic bitrate adaptation, live AnalyserNode levels, and Tracklist queue selection.",
    installHint: "bun add @rekodo/react @rekodo/player dashjs",
  },
  audio: {
    filename: "ProgressiveAudioPlayer.tsx",
    heading: "Progressive MP3 Album Player",
    summary:
      "Zero streaming adapters required — binds standard 320 kbps MP3 tracks directly to useAudioPlayer() with live spectrum analysis, waveform seeking, A-B loop, and persistence.",
    installHint: "bun add @rekodo/react @rekodo/player",
  },
};

function buildPresetCode(
  preset: AudioStreamPreset,
  accent: WaveformAccent,
  deck: AudioDeckMode
): string {
  const sampleSrc = PRESET_META[preset].pathFor("01-serenity-now");
  const sampleType = PRESET_META[preset].mimeType;
  const sampleFormat = PRESET_META[preset].format;

  const uiImports =
    deck === "player"
      ? `import { AudioPlayer, Tracklist } from "@rekodo/react";`
      : `import { Button, Tracklist, Waveform } from "@rekodo/react";`;

  const hookImports =
    deck === "player"
      ? `import { useAudioPlayer, useKeyboardShortcuts } from "@rekodo/player/react";`
      : `import {\n  useAudioAnalyser,\n  useAudioPlayer,\n  useKeyboardShortcuts,\n} from "@rekodo/player/react";`;

  const streamingImports =
    preset === "hls"
      ? `import Hls from "hls.js";\nimport {\n  createHlsJsAdapter,\n  createNativeHlsAdapter,\n} from "@rekodo/player/streaming";\n`
      : preset === "dash"
        ? `import * as dashjs from "dashjs";\nimport { createDashJsAdapter } from "@rekodo/player/streaming";\n`
        : "";

  const adapterLine =
    preset === "hls"
      ? `    streamingAdapters: [\n      createHlsJsAdapter(Hls),\n      createNativeHlsAdapter(), // Safari / iOS fallback\n    ],\n`
      : preset === "dash"
        ? `    streamingAdapters: [createDashJsAdapter(dashjs)],\n`
        : "";

  const componentName =
    preset === "hls"
      ? deck === "player"
        ? "HlsAudioPlayer"
        : "HlsWaveformDeck"
      : preset === "dash"
        ? deck === "player"
          ? "DashAudioPlayer"
          : "DashWaveformDeck"
        : deck === "player"
          ? "ProgressiveAudioPlayer"
          : "ProgressiveWaveformDeck";

  const analyserHook =
    deck === "waveform"
      ? `\n  const spectrum = useAudioAnalyser(audio.player, { bars: 12, fps: 30 });`
      : "";

  const peaksField =
    deck === "waveform"
      ? `\n    peaks: [0.16, 0.21, 0.25, 0.49, 0.62, 0.78, 0.68, 0.54, 0.71, 0.42],`
      : "";

  const deckJsx =
    deck === "player"
      ? `      <AudioPlayer
        variant="inline"
        showTonearm
        isPlaying={audio.isPlaying}
        currentTime={audio.currentTime}
        duration={audio.duration || 175}
        repeatMode={audio.repeat}
        shuffle={audio.shuffle}
        onRepeatModeChange={audio.setRepeat}
        onShuffleChange={audio.setShuffle}
        onNext={() => void audio.next()}
        onPrev={() => void audio.prev()}
        onSeek={(sec) => audio.seek(sec)}
        onPlayChange={(playing) => (playing ? void audio.play() : audio.pause())}
        track={{
          title: audio.currentTrack?.title ?? "Serenity Now",
          artist: audio.currentTrack?.artist ?? "Purrple Cat",
          cover: audio.currentTrack?.artwork,
          format: audio.currentTrack?.format,
          duration: audio.duration || 175,
        }}
      />`
      : `      <div className="flex items-center justify-between gap-4">
        <Button size="sm" onClick={() => void audio.toggle()}>
          {audio.isPlaying ? "Pause" : "Play"}
        </Button>
        <div className="flex h-6 items-end gap-1">
          {spectrum.map((lvl, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-violet-500"
              style={{ height: \`\${Math.max(12, Math.round(lvl * 100))}%\` }}
            />
          ))}
        </div>
      </div>

      <Waveform
        peaks={audio.currentTrack?.peaks}
        progress={audio.progress}
        duration={audio.duration || 175}
        showTime
        accent="${accent}"
        variant="bars"
        onSeek={(p) => audio.seekProgress(p)}
      />`;

  return `import { useEffect } from "react";
${streamingImports}${uiImports}
${hookImports}

const TRACKS = [
  {
    id: "01-serenity-now",
    src: "${sampleSrc}",
    type: "${sampleType}",
    title: "Serenity Now",
    artist: "Purrple Cat",
    album: "Tranquil Trails",
    artwork: "${ALBUM_COVER}",
    duration: 175,
    format: "${sampleFormat}",${peaksField}
  },
];

export function ${componentName}() {
  const audio = useAudioPlayer({
    analyser: ${deck === "waveform"},
    crossOrigin: "anonymous",
${adapterLine}  });

  useEffect(() => {
    void audio.setTracks(TRACKS, 0, false);
  }, []);

  useKeyboardShortcuts(audio.player);${analyserHook}

  return (
    <div className="space-y-4">
${deckJsx}
      <Tracklist
        title="Tranquil Trails — Purrple Cat"
        tracks={audio.tracks.map((t) => ({
          id: t.id,
          title: t.title ?? "Untitled",
          artist: t.artist ?? "Purrple Cat",
          cover: t.artwork,
          format: t.format,
        }))}
        activeTrackId={audio.currentTrack?.id}
        isPlaying={audio.isPlaying}
        onSelectTrack={(t) => void audio.select(t.id, true)}
      />
    </div>
  );
}`;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const s = Math.floor(seconds);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function PlayerAudioDemo() {
  const [deck, setDeck] = useState<AudioDeckMode>("player");
  const [preset, setPreset] = useState<AudioStreamPreset>("hls");
  const [accent, setAccent] = useState<WaveformAccent>("violet");
  const [selectedQuality, setSelectedQuality] = useState<string>("AUTO");
  const [rate, setRate] = useState(1);
  const [peaksBySlug, setPeaksBySlug] = useState<Record<string, number[]>>({});

  const initialTracks = useMemo(() => buildTracksForPreset("hls"), []);

  const audio = useAudioPlayer({
    crossOrigin: "anonymous",
    analyser: true,
    streamingAdapters: [
      createHlsJsAdapter(Hls),
      createNativeHlsAdapter(),
      createLazyDashAdapter(),
    ],
    persist: { key: "rekodo:demo:audio", volume: true, playbackRate: true },
  });

  useEffect(() => {
    void audio.setTracks(initialTracks, 0, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(`${AUDIO_BASE_URL}/tracks.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tracks?: Array<{ slug: string; peaks?: number[] }> } | null) => {
        if (cancelled || !data?.tracks) return;
        const map: Record<string, number[]> = {};
        for (const t of data.tracks) {
          if (Array.isArray(t.peaks) && t.peaks.length > 0) {
            map[t.slug] = t.peaks;
          }
        }
        setPeaksBySlug(map);
      })
      .catch(() => {
        // Fallback to default waveform shape if manifest is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useKeyboardShortcuts(audio.player);
  const spectrumLevels = useAudioAnalyser(audio.player, { bars: 12, fps: 30 });

  const accentStyle = ACCENT_STYLES[accent];

  const handleDeckChange = (nextDeck: AudioDeckMode) => {
    if (nextDeck === deck) return;
    // Stop active playback and reset loop range so each deck has an isolated state
    audio.stop();
    audio.clearLoopRange();
    setDeck(nextDeck);
  };

  const handlePresetChange = (nextPreset: AudioStreamPreset) => {
    if (nextPreset === preset) return;
    const wasPlaying = audio.isPlaying;
    const currentIndex = Math.max(0, audio.currentIndex);
    setPreset(nextPreset);
    setSelectedQuality(nextPreset === "audio" ? "320 KBPS" : "AUTO");
    const nextTracks = buildTracksForPreset(nextPreset);
    void audio.setTracks(nextTracks, currentIndex, wasPlaying);
  };

  const qualityOptions = useMemo<SelectOption[]>(() => {
    if (preset === "audio") {
      return [{ value: "320 KBPS", label: "320 kbps" }];
    }
    if (audio.qualities.length === 0) {
      return [
        { value: "AUTO", label: "Auto" },
        { value: "256 KBPS", label: "256 kbps" },
        { value: "128 KBPS", label: "128 kbps" },
        { value: "64 KBPS", label: "64 kbps" },
      ];
    }
    const sorted = [...audio.qualities].sort(
      (a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0)
    );
    return [
      { value: "AUTO", label: "Auto" },
      ...sorted.map((q) => ({
        value: q.label.toUpperCase(),
        label: q.label,
      })),
    ];
  }, [preset, audio.qualities]);

  const activeQualityLabel = useMemo(() => {
    if (preset === "audio") return "320 KBPS";
    const active = audio.qualities.find((q) => q.id === audio.currentQuality);
    if (selectedQuality === "AUTO") {
      return active ? `AUTO (${active.label.toUpperCase()})` : "AUTO";
    }
    return selectedQuality;
  }, [preset, selectedQuality, audio.qualities, audio.currentQuality]);

  const handleQualityChange = (nextQuality: string) => {
    setSelectedQuality(nextQuality);
    if (preset !== "hls") return;
    if (nextQuality === "AUTO") {
      audio.setQuality(-1);
      return;
    }
    const match = audio.qualities.find(
      (q) => q.label.toUpperCase() === nextQuality
    );
    if (match) {
      audio.setQuality(match.id);
    }
  };

  const tracklistItems = useMemo(
    () =>
      audio.tracks.map((t) => ({
        id: t.id,
        title: t.title ?? "Untitled",
        artist: t.artist ?? "Purrple Cat",
        duration: formatTime(t.duration ?? 0),
        cover: t.artwork,
        format: t.format,
      })),
    [audio.tracks]
  );

  const presetCode = useMemo(
    () => buildPresetCode(preset, accent, deck),
    [preset, accent, deck]
  );
  const codeMeta = PRESET_CODE_META[preset];

  const currentDuration = audio.duration || audio.currentTrack?.duration || 175;
  const currentPeaks = audio.currentTrack?.id
    ? peaksBySlug[audio.currentTrack.id]
    : undefined;

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 space-y-10">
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
            Audio Engine Playground
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            Headless playback powered by{" "}
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-violet-300">
              useAudioPlayer()
            </code>{" "}
            +{" "}
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-violet-300">
              useAudioAnalyser()
            </code>{" "}
            in full controlled mode — switch seamlessly between HLS, MPEG-DASH,
            and progressive MP3 across Audio Player and Waveform decks.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Kbd>Space</Kbd>
              <span>Play / Pause</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>←</Kbd>
              <Kbd>→</Kbd>
              <span>±5s</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>M</Kbd>
              <span>Mute</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/player/video"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
          >
            <Film className="h-3.5 w-3.5 text-violet-400" />
            <span>Video Demo</span>
          </a>
          <a
            href="/docs/player/audio"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
          >
            <span>Audio Docs</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Audio Deck Card */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl">
        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 bg-black/40 px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Deck
              </span>
              <Select
                size="sm"
                aria-label="Audio player deck mode"
                options={DECK_OPTIONS}
                value={deck}
                onValueChange={(val) => handleDeckChange(val as AudioDeckMode)}
                className="w-[155px]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Preset
              </span>
              <Select
                size="sm"
                aria-label="Audio stream preset"
                options={PRESET_OPTIONS}
                value={preset}
                onValueChange={(val) =>
                  handlePresetChange(val as AudioStreamPreset)
                }
                className="w-[185px]"
              />
            </div>

            {deck === "waveform" && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Accent
                </span>
                <Select
                  size="sm"
                  aria-label="Waveform accent color"
                  options={ACCENT_OPTIONS}
                  value={accent}
                  onValueChange={(val) => setAccent(val as WaveformAccent)}
                  className="w-[114px]"
                />
              </div>
            )}

            {preset === "hls" && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Bitrate
                </span>
                <Select
                  size="sm"
                  aria-label="Audio bitrate quality"
                  options={qualityOptions}
                  value={selectedQuality}
                  onValueChange={handleQualityChange}
                  className="w-[116px]"
                />
              </div>
            )}
          </div>

          <div className="inline-flex items-center gap-2 rounded-md border border-zinc-800/80 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
            <span className={`h-1.5 w-1.5 rounded-full ${accentStyle.dot}`} />
            <span>{PRESET_META[preset].badge}</span>
            <span className="text-zinc-600">·</span>
            <span>{activeQualityLabel}</span>
            <span className="text-zinc-600">·</span>
            <span>BUF {Math.round(audio.bufferedProgress * 100)}%</span>
          </div>
        </div>

        {/* Player Stage */}
        <div className="p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Active Deck (Audio Player OR Waveform — isolated states) */}
            <div className="lg:col-span-7 space-y-5">
              {deck === "player" ? (
                <div className="space-y-4">
                  <AudioPlayer
                    variant="inline"
                    showTonearm
                    isPlaying={audio.isPlaying}
                    currentTime={audio.currentTime}
                    duration={currentDuration}
                    repeatMode={audio.repeat}
                    shuffle={audio.shuffle}
                    onRepeatModeChange={audio.setRepeat}
                    onShuffleChange={audio.setShuffle}
                    onNext={() => void audio.next()}
                    onPrev={() => void audio.prev()}
                    onSeek={(sec) => audio.seek(sec)}
                    onPlayChange={(playing) => {
                      if (playing) void audio.play();
                      else audio.pause();
                    }}
                    track={{
                      title: audio.currentTrack?.title ?? "Serenity Now",
                      artist: audio.currentTrack?.artist ?? "Purrple Cat",
                      cover: audio.currentTrack?.artwork ?? ALBUM_COVER,
                      format:
                        audio.currentTrack?.format ?? PRESET_META[preset].format,
                      duration: currentDuration,
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800/80 bg-black/50 px-4 py-2.5 font-mono text-[11px] text-zinc-400">
                    <div className="flex items-center gap-2">
                      <span className="uppercase text-zinc-500">
                        {audio.status}
                      </span>
                      <span className="text-zinc-700">·</span>
                      <span>
                        Track {audio.currentIndex + 1} / {audio.tracks.length}
                      </span>
                      <span className="text-zinc-700">·</span>
                      <span>Purrple Cat — Tranquil Trails</span>
                    </div>
                    <span>
                      {formatTime(audio.currentTime)} /{" "}
                      {formatTime(currentDuration)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-zinc-800/80 bg-black/70 p-5 space-y-5">
                  <div className="flex items-center gap-3.5 pb-4 border-b border-zinc-800/80">
                    <img
                      src={audio.currentTrack?.artwork ?? ALBUM_COVER}
                      alt={audio.currentTrack?.title ?? "Tranquil Trails"}
                      className="h-12 w-12 rounded-lg border border-zinc-800 object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-white">
                        {audio.currentTrack?.title ?? "Serenity Now"}
                      </div>
                      <div className="truncate text-xs text-zinc-400">
                        {audio.currentTrack?.artist ?? "Purrple Cat"} · Tranquil
                        Trails
                      </div>
                    </div>
                    <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 font-mono text-[10px] text-zinc-400">
                      {audio.currentTrack?.format ?? PRESET_META[preset].format}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => void audio.prev()}
                        aria-label="Previous track"
                      >
                        <SkipBack className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => void audio.toggle()}
                        className="min-w-[92px]"
                      >
                        {audio.isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" /> Play
                          </>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => void audio.next()}
                        aria-label="Next track"
                      >
                        <SkipForward className="h-3.5 w-3.5" />
                      </Button>
                    </div>

                    <div
                      aria-label="Live audio spectrum"
                      className="flex h-7 items-end gap-1 px-2"
                    >
                      {spectrumLevels.map((lvl, idx) => (
                        <span
                          key={idx}
                          className={`w-1 rounded-full transition-[height] duration-75 ${accentStyle.bar}`}
                          style={{
                            height: `${Math.max(12, Math.round(lvl * 100))}%`,
                            opacity: audio.isPlaying ? 0.95 : 0.25,
                          }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const rates = [0.75, 1, 1.25, 1.5];
                          const next =
                            rates[(rates.indexOf(rate) + 1) % rates.length];
                          setRate(next);
                          audio.setPlaybackRate(next);
                        }}
                        className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-2 font-mono text-[10px] text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors cursor-pointer"
                        aria-label="Playback rate"
                      >
                        {rate}x
                      </button>
                      <button
                        type="button"
                        onClick={() => audio.toggleShuffle()}
                        aria-label="Toggle shuffle"
                        className={`rounded-lg border p-2 transition-colors cursor-pointer ${
                          audio.shuffle
                            ? accentStyle.activeChip
                            : "border-zinc-800 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <Shuffle className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => audio.cycleRepeat()}
                        aria-label="Cycle repeat mode"
                        className={`inline-flex items-center gap-1 rounded-lg border px-2 py-2 font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                          audio.repeat !== "off"
                            ? accentStyle.activeChip
                            : "border-zinc-800 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <Repeat className="h-3.5 w-3.5" />
                        <span>{audio.repeat}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => audio.toggleMute()}
                        aria-label="Toggle mute"
                        className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        {audio.muted ? (
                          <VolumeX className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <Waveform
                    peaks={currentPeaks}
                    progress={audio.progress}
                    duration={currentDuration}
                    showTime
                    onSeek={(p) => audio.seekProgress(p)}
                    accent={accent}
                    variant="bars"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                      <span className="uppercase text-zinc-500">
                        {audio.status}
                      </span>
                      <span className="text-zinc-700">·</span>
                      <span>
                        Track {audio.currentIndex + 1} / {audio.tracks.length}
                      </span>
                      <span className="text-zinc-700">·</span>
                      <span>Purrple Cat — Tranquil Trails</span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        audio.loopRange
                          ? audio.clearLoopRange()
                          : audio.setLoopRange({ start: 15, end: 35 })
                      }
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                        audio.loopRange
                          ? accentStyle.activeChip
                          : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white"
                      }`}
                    >
                      A-B Loop: {audio.loopRange ? "00:15–00:35" : "Off"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Album Tracklist */}
            <div className="lg:col-span-5 max-h-[468px] overflow-y-auto rounded-xl">
              <Tracklist
                title="Tranquil Trails — Purrple Cat"
                tracks={tracklistItems}
                activeTrackId={audio.currentTrack?.id}
                isPlaying={audio.isPlaying}
                onSelectTrack={(t) => void audio.select(t.id, true)}
              />
            </div>
          </div>
        </div>

        {/* Media Attribution & License Footer */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-zinc-800/80 bg-black/40 px-5 py-3 sm:px-7 text-[11px] text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span>Demo audio:</span>
            <a
              href="https://freemusicarchive.org/music/purrple-cat/tranquil-trails"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-2 transition-colors"
            >
              Tranquil Trails
            </a>
            <span>by Purrple Cat</span>
            <span className="text-zinc-700">·</span>
            <span>Source:</span>
            <a
              href="https://freemusicarchive.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Free Music Archive
            </a>
          </div>
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
          >
            Creative Commons Attribution 4.0 International (CC BY 4.0)
          </a>
        </div>
      </div>

      {/* Preset Implementation Code */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div
              className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${accentStyle.label}`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>
                Preset Code // {deck === "player" ? "Audio Player" : "Waveform"}{" "}
                · {PRESET_META[preset].label}
              </span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {codeMeta.heading}
            </h2>
            <p className="max-w-2xl text-sm text-zinc-400">
              {codeMeta.summary}
            </p>
          </div>

          <code className="rounded-lg border border-zinc-800/80 bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-300">
            {codeMeta.installHint}
          </code>
        </div>

        <CodeBlock
          code={presetCode}
          language="tsx"
          filename={
            deck === "player"
              ? codeMeta.filename
              : codeMeta.filename.replace("AudioPlayer.tsx", "WaveformDeck.tsx")
          }
          showLineNumbers
          collapsible
          maxHeight={460}
        />
      </section>
    </div>
  );
}
