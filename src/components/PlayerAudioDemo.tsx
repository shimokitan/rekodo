import React, { useEffect, useMemo, useState } from "react";
import {
  AudioPlayer,
  Badge,
  Button,
  Lyrics,
  Tracklist,
  Waveform,
} from "@rekodo/react";
import {
  useAudioAnalyser,
  useAudioPlayer,
  useKeyboardShortcuts,
} from "@rekodo/player/react";
import type { MediaTrack } from "@rekodo/player";
import {
  ArrowLeft,
  ArrowUpRight,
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

function createSynthWavBlobUrl(
  chords: number[][],
  durationSec = 24,
  sampleRate = 22050
): string {
  const numSamples = Math.floor(sampleRate * durationSec);
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  const segDuration = durationSec / chords.length;

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const segIdx = Math.min(chords.length - 1, Math.floor(t / segDuration));
    const localT = t - segIdx * segDuration;
    const chord = chords[segIdx];

    const attack = Math.min(1, localT / 0.18);
    const release = Math.min(1, (segDuration - localT) / 0.35);
    const pulse = 0.82 + 0.18 * Math.sin(2 * Math.PI * 1.5 * t);
    const env = attack * release * pulse;

    let sample = 0;
    for (let c = 0; c < chord.length; c++) {
      const freq = chord[c];
      sample += Math.sin(2 * Math.PI * freq * t) * 0.65;
      sample += Math.sin(2 * Math.PI * freq * 2 * t) * 0.15;
    }
    sample = (sample / chord.length) * env * 0.38;
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(44 + i * 2, clamped * 32767, true);
  }

  return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const s = Math.floor(seconds);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

const INITIAL_AUDIO_TRACKS: MediaTrack[] = [
  {
    id: "chazawa-rain",
    src: "",
    title: "Chazawa Rain (Tape Dub)",
    artist: "Shimokita Sessions",
    album: "Late Night Kissaten Vol. 1",
    artwork: "/album-chazawa-rain.jpg",
    duration: 24,
    format: "WAV · 24-BIT",
    chapters: [
      { id: "intro", title: "01 / Rain Intro", startTime: 0, endTime: 6 },
      { id: "groove", title: "02 / Warm Rhodes", startTime: 6, endTime: 14 },
      { id: "outro", title: "03 / Tape Fade", startTime: 14, endTime: 24 },
    ],
    lyrics: [
      { id: "l1", time: 0, text: "Neon reflections on Chazawa-dori", section: "Intro" },
      { id: "l2", time: 6, text: "Needle drops onto dusty 45rpm grooves", section: "Verse" },
      { id: "l3", time: 12, text: "Subway hum beneath the basement door" },
      { id: "l4", time: 18, text: "Cassette reels slow into midnight static", section: "Outro" },
    ],
  },
  {
    id: "inokashira-drift",
    src: "",
    title: "Inokashira Line Drift",
    artist: "Yoru Collective",
    album: "Kichijoji Express",
    artwork: "/album-inokashira-drift.jpg",
    duration: 24,
    format: "FLAC · 48KHZ",
    chapters: [
      { id: "platform", title: "01 / Platform 2", startTime: 0, endTime: 8 },
      { id: "tunnel", title: "02 / Tunnel Echo", startTime: 8, endTime: 16 },
      { id: "station", title: "03 / Last Stop", startTime: 16, endTime: 24 },
    ],
    lyrics: [
      { id: "i1", time: 0, text: "Last local train out of Shibuya", section: "Side A" },
      { id: "i2", time: 8, text: "Sodium lamps flicker across the glass" },
      { id: "i3", time: 16, text: "Headphones humming in monochrome quiet", section: "Outro" },
    ],
  },
  {
    id: "live-shelter",
    src: "",
    title: "Basement Soundcheck",
    artist: "Mono Alley",
    album: "Live at Shelter",
    artwork: "/album-live-shelter.jpg",
    duration: 24,
    format: "MASTER · 96KHZ",
    chapters: [
      { id: "check", title: "01 / Amp Hum", startTime: 0, endTime: 8 },
      { id: "riff", title: "02 / Feedback Loop", startTime: 8, endTime: 18 },
      { id: "end", title: "03 / Room Decay", startTime: 18, endTime: 24 },
    ],
    lyrics: [
      { id: "s1", time: 0, text: "Tube amp warming in the basement corner", section: "Soundcheck" },
      { id: "s2", time: 8, text: "Red tally light blinks above the mixer" },
      { id: "s3", time: 16, text: "Crowd gathers along the concrete stairs" },
    ],
  },
];

export function PlayerAudioDemo() {
  const [rate, setRate] = useState(1);

  const audio = useAudioPlayer({
    tracks: INITIAL_AUDIO_TRACKS,
    analyser: true,
    persist: { key: "rekodo:demo:audio", volume: true, playbackRate: true },
  });

  useKeyboardShortcuts(audio.player);
  const spectrumLevels = useAudioAnalyser(audio.player, { bars: 12, fps: 30 });

  useEffect(() => {
    const urls = [
      createSynthWavBlobUrl([
        [220, 261.63, 329.63, 392],
        [174.61, 220, 261.63, 329.63],
        [196, 246.94, 293.66, 392],
        [164.81, 196, 246.94, 329.63],
      ]),
      createSynthWavBlobUrl([
        [261.63, 329.63, 392, 493.88],
        [220, 261.63, 329.63, 440],
        [146.83, 220, 261.63, 349.23],
        [196, 246.94, 349.23, 392],
      ]),
      createSynthWavBlobUrl([
        [164.81, 246.94, 293.66, 392],
        [196, 246.94, 329.63, 440],
        [146.83, 220, 293.66, 369.99],
        [130.81, 196, 246.94, 329.63],
      ]),
    ];

    const hydrated: MediaTrack[] = INITIAL_AUDIO_TRACKS.map((t, idx) => ({
      ...t,
      src: urls[idx],
    }));

    void audio.setTracks(hydrated, 0, false);

    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tracklistItems = useMemo(
    () =>
      audio.tracks.map((t) => ({
        id: t.id,
        title: t.title ?? "Untitled",
        artist: t.artist ?? "Unknown Artist",
        duration: formatTime(t.duration ?? 24),
        cover: t.artwork,
        format: t.format,
      })),
    [audio.tracks]
  );

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-28 space-y-8">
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
          <p className="text-sm text-zinc-400">
            Powered by{" "}
            <code className="font-mono text-xs text-violet-300">
              useAudioPlayer()
            </code>{" "}
            +{" "}
            <code className="font-mono text-xs text-violet-300">
              useAudioAnalyser()
            </code>{" "}
            with keyboard shortcuts (Space, ←/→, M).
          </p>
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

      {/* Main Audio Playground Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6 rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
            <Badge variant="outline">STATUS: {audio.status.toUpperCase()}</Badge>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {formatTime(audio.currentTime)} / {formatTime(audio.duration)}
              </Badge>
              <button
                type="button"
                onClick={() => {
                  const rates = [0.75, 1, 1.25, 1.5];
                  const next = rates[(rates.indexOf(rate) + 1) % rates.length];
                  setRate(next);
                  audio.setPlaybackRate(next);
                }}
                className="rounded-md border border-zinc-800 bg-black px-2 py-0.5 font-mono text-[11px] text-zinc-300 hover:border-zinc-700 cursor-pointer"
              >
                {rate}x
              </button>
            </div>
          </div>

          <AudioPlayer
            variant="inline"
            showTonearm
            repeatMode={audio.repeat}
            shuffle={audio.shuffle}
            onRepeatModeChange={audio.setRepeat}
            onShuffleChange={audio.setShuffle}
            onNext={() => void audio.next()}
            onPrev={() => void audio.prev()}
            onPlayChange={(playing) => {
              if (playing) void audio.play();
              else audio.pause();
            }}
            track={{
              title: audio.currentTrack?.title ?? "Chazawa Rain",
              artist: audio.currentTrack?.artist ?? "Shimokita Sessions",
              cover: audio.currentTrack?.artwork,
              format: audio.currentTrack?.format,
              duration: audio.duration || 24,
            }}
          />

          <div className="rounded-xl border border-zinc-800/80 bg-black/70 p-4 space-y-4">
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
                    className="w-1 rounded-full bg-violet-500 transition-[height] duration-75"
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
                  onClick={() => audio.toggleShuffle()}
                  aria-label="Toggle shuffle"
                  className={`rounded-lg border p-2 transition-colors cursor-pointer ${
                    audio.shuffle
                      ? "border-violet-500/40 bg-violet-500/15 text-violet-300"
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
                      ? "border-violet-500/40 bg-violet-500/15 text-violet-300"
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
              progress={audio.progress}
              onSeek={(p) => audio.seekProgress(p)}
              accent="violet"
              variant="bars"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mr-1">
                  Segments
                </span>
                {audio.chapters.map((ch) => {
                  const active = audio.currentChapter?.id === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => audio.seekToChapter(ch.id)}
                      className={`rounded-md border px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                        active
                          ? "border-violet-500/50 bg-violet-500/15 text-violet-200"
                          : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white"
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
                  audio.loopRange
                    ? audio.clearLoopRange()
                    : audio.setLoopRange({ start: 6, end: 14 })
                }
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  audio.loopRange
                    ? "border-violet-500/50 bg-violet-500/15 text-violet-200"
                    : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-white"
                }`}
              >
                A-B Loop: {audio.loopRange ? "00:06–00:14" : "Off"}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <Tracklist
            title="Queue — @rekodo/player"
            tracks={tracklistItems}
            activeTrackId={audio.currentTrack?.id}
            isPlaying={audio.isPlaying}
            onSelectTrack={(t) => void audio.select(t.id, true)}
          />

          <Lyrics
            lines={audio.lyrics}
            activeIndex={audio.activeLyricIndex}
            currentTime={audio.currentTime}
            onSelectLine={(line) => {
              if (line.time !== undefined) audio.seek(line.time);
            }}
            title={audio.currentTrack?.title}
            artist={audio.currentTrack?.artist}
            maxHeight={220}
          />
        </div>
      </div>
    </div>
  );
}
