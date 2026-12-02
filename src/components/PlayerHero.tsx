import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  Check,
  Copy,
  Disc3,
  Film,
  Layers,
  Radio,
  Repeat,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";

const PLAYGROUNDS = [
  {
    href: "/player/audio",
    eyebrow: "01 / AUDIO PLAYGROUND",
    title: "Audio Engine Deck",
    description:
      "Test useAudioPlayer() and useAudioAnalyser() live — switch between controlled AudioPlayer and Waveform decks with HLS, MPEG-DASH, and progressive MP3 presets, real RMS peaks, and A-B loop.",
    tags: ["HLS & DASH", "Controlled AudioPlayer", "Waveform Peaks", "Web Audio Analyser", "A-B Loop"],
    icon: Disc3,
  },
  {
    href: "/player/video",
    eyebrow: "02 / VIDEO PLAYGROUND",
    title: "Video Monitor Deck",
    description:
      "Test useVideoPlayer() in full controlled mode — switch between HLS, MPEG-DASH, and progressive MP4 presets with adaptive quality switching, WebVTT thumbnails, chapters, captions, Fullscreen, and PiP.",
    tags: ["HLS & DASH", "Controlled Mode", "Fullscreen", "PiP", "Chapters"],
    icon: Film,
  },
];

const CAPABILITIES = [
  {
    icon: Zap,
    title: "Zero runtime dependencies",
    desc: "Framework-agnostic TypeScript core. React, hls.js, and dashjs are strictly optional peer/BYO integrations.",
  },
  {
    icon: Repeat,
    title: "Segmentation & A-B Loop",
    desc: "Named chapters/segments with active tracking, chapter jumping, and sample-accurate A-B loop ranges.",
  },
  {
    icon: Radio,
    title: "HLS & DASH Adapters",
    desc: "Bring your own hls.js or dashjs plus native Safari HLS fallback with quality level and multi-audio track switching.",
  },
  {
    icon: AudioWaveform,
    title: "Web Audio Analysis",
    desc: "Built-in AnalyserNode wrapper exposing normalized spectrum bar levels, RMS energy, and waveform peak extraction.",
  },
  {
    icon: Sliders,
    title: "Media Session & Persistence",
    desc: "OS lock-screen controls, hardware media keys, keyboard shortcuts, and optional localStorage state persistence.",
  },
  {
    icon: Layers,
    title: "Tear-Free React Hooks",
    desc: "Built on useSyncExternalStore with PlayerProvider, useAudioPlayer, useVideoPlayer, and useAudioAnalyser.",
  },
];

const SUBPATHS = [
  {
    pkg: "@rekodo/player",
    href: "/docs/player/introduction",
    desc: "MediaEngine, QueueManager, chapters, A-B loop, LRC parser, Media Session, persistence, shortcuts.",
  },
  {
    pkg: "@rekodo/player/audio",
    href: "/docs/player/audio",
    desc: "createAudioPlayer(), Web Audio AnalyserNode levels, and waveform peak extraction.",
  },
  {
    pkg: "@rekodo/player/video",
    href: "/docs/player/video",
    desc: "createVideoPlayer(), Fullscreen, Picture-in-Picture, WebVTT TextTracks, and auto-idle timer.",
  },
  {
    pkg: "@rekodo/player/streaming",
    href: "/docs/player/streaming",
    desc: "BYO adapters for hls.js, dashjs, and native Safari HLS with quality & audio track switching.",
  },
  {
    pkg: "@rekodo/player/react",
    href: "/docs/player/react",
    desc: "PlayerProvider, useAudioPlayer, useVideoPlayer, usePlayerState, useAudioAnalyser, useKeyboardShortcuts.",
  },
];

export function PlayerHero() {
  const [copiedInstall, setCopiedInstall] = useState(false);

  const handleCopyInstall = () => {
    void navigator.clipboard?.writeText("bun add @rekodo/player");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 1800);
  };

  return (
    <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16">
      {/* Subtle top nocturnal glow — single muted violet hue (matches homepage) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -top-24 left-1/2 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[120px]"
      />

      {/* ── 1. HERO (matches homepage OverviewHero rhythm) ── */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800/90 bg-zinc-950/80 px-3.5 py-1 font-mono text-[11px] font-medium text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          <span>@rekodo/player</span>
          <span className="text-zinc-600">·</span>
          <span className="text-violet-300">v0.0.5</span>
          <span className="text-zinc-600">·</span>
          <span className="text-zinc-400">Experimental</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Headless playback for{" "}
          <span className="text-zinc-400">audio &amp; video.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-400">
          Zero-dependency media engine built to power{" "}
          <span className="text-zinc-200">@rekodo/react</span> — with HLS/DASH
          streaming adapters, chapters, A-B looping, Web Audio analysis, and
          React hooks.
        </p>

        {/* Actions (exact homepage button system) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/docs/player/introduction"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="/player/audio"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            <Disc3 className="h-4 w-4 text-violet-400" />
            <span>Audio Demo</span>
          </a>

          <a
            href="/player/video"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            <Film className="h-4 w-4 text-violet-400" />
            <span>Video Demo</span>
          </a>

          <button
            type="button"
            onClick={handleCopyInstall}
            className="group inline-flex h-10 items-center gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-4 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200 cursor-pointer"
          >
            <span className="text-zinc-600 select-none">$</span>
            <span>bun add @rekodo/player</span>
            {copiedInstall ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-500 group-hover:text-zinc-300" />
            )}
          </button>
        </div>
      </section>

      {/* ── 2. DEDICATED INTERACTIVE PLAYGROUNDS ── */}
      <section className="mt-24 sm:mt-28">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              01 / LIVE PLAYGROUNDS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Try audio &amp; video engines separately.
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-400">
              Each playground isolates a focused engine wired to Rekodo UI
              primitives — no clutter, full controls.
            </p>
          </div>
          <a
            href="/docs/player/introduction"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <span>Read documentation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PLAYGROUNDS.map((item) => {
            const Icon = item.icon;
            const isAudio = item.href.includes("/audio");
            return (
              <a
                key={item.href}
                href={item.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl transition-all hover:border-violet-500/40"
              >
                {/* Top Deck Strip */}
                <div className="flex items-center justify-between border-b border-zinc-800/80 bg-black/50 px-5 py-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400/80" />
                    <span>{item.eyebrow}</span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {item.href}
                  </span>
                </div>

                {/* Body */}
                <div className="flex-1 p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-violet-200 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-300 transition-colors group-hover:border-violet-500/40 group-hover:bg-violet-500/10 group-hover:text-violet-300">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  {/* Subtle Deck Preview Strip */}
                  <div className="rounded-xl border border-zinc-800/80 bg-black/60 px-4 py-3">
                    {isAudio ? (
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex h-7 flex-1 items-end gap-[3px]">
                          {[28, 46, 38, 72, 92, 64, 84, 52, 76, 95, 68, 44, 62, 82, 56, 36, 58, 74, 48, 32].map(
                            (h, idx) => (
                              <span
                                key={idx}
                                className={`flex-1 rounded-full transition-colors ${
                                  idx < 9
                                    ? "bg-violet-500/80 group-hover:bg-violet-400"
                                    : "bg-zinc-800 group-hover:bg-zinc-700"
                                }`}
                                style={{ height: `${h}%` }}
                              />
                            )
                          )}
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                          HLS · DASH · MP3
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                          <span>720P / 480P / 360P</span>
                          <span>HLS · DASH · MP4</span>
                        </div>
                        <div className="grid grid-cols-12 gap-1">
                          <span className="col-span-4 h-1.5 rounded-full bg-violet-500/80 group-hover:bg-violet-400 transition-colors" />
                          <span className="col-span-3 h-1.5 rounded-full bg-zinc-700" />
                          <span className="col-span-3 h-1.5 rounded-full bg-zinc-800" />
                          <span className="col-span-2 h-1.5 rounded-full bg-zinc-800" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-800/80 bg-black/70 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="flex items-center justify-between border-t border-zinc-800/80 bg-black/30 px-6 py-4 text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                  <span>Open {item.title}</span>
                  <ArrowRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-1 group-hover:text-violet-400" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* ── 3. CAPABILITIES ── */}
      <section className="mt-24 sm:mt-32">
        <div className="mb-8 max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            02 / ENGINE CAPABILITIES
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Built for real music &amp; media apps.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800/80 border border-zinc-800/80 rounded-xl overflow-hidden">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="bg-zinc-950/90 p-6 sm:p-7 space-y-2.5">
                <Icon className="h-4 w-4 text-violet-400" />
                <h3 className="text-sm font-semibold text-white">{cap.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 4. SUBPATH EXPORTS ── */}
      <section className="mt-24 sm:mt-32">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              03 / MODULAR SUBPATHS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Import only what you ship.
            </h2>
          </div>
          <a
            href="/docs/player/installation"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <span>Installation guide</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-px bg-zinc-800/80 border border-zinc-800/80 rounded-xl overflow-hidden">
          {SUBPATHS.map((item, idx) => (
            <a
              key={item.pkg}
              href={item.href}
              className={`group bg-zinc-950/90 p-6 space-y-2 transition-colors hover:bg-zinc-900/70 ${
                idx < 3 ? "md:col-span-2" : "md:col-span-3"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-xs font-semibold text-white group-hover:text-violet-300 transition-colors">
                  {item.pkg}
                </code>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 group-hover:text-zinc-300" />
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
