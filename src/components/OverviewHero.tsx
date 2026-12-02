import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Copy,
  Disc3,
  Globe,
  Headphones,
  Instagram,
  Layers,
  MapPin,
  Music2,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Ticket,
  Zap,
} from "lucide-react";
import {
  AlbumArt,
  AudioPlayer,
  Avatar,
  Badge,
  Breadcrumb,
  CassettePlayer,
  ChannelList,
  ChannelRow,
  Discography,
  Equalizer,
  Kbd,
  Knob,
  Lyrics,
  NavRibbon,
  Setlist,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tracklist,
  Vinyl,
  Waveform,
  ZineCard,
  type DiscographyRelease,
  type LyricLine,
  type NavRibbonItem,
  type SetlistEntry,
  type TracklistItem,
} from "@rekodo/react";

const SHOWCASE_TRACKS: TracklistItem[] = [
  {
    id: "chazawa-rain",
    title: "Rain on Chazawa-dori",
    artist: "Yoru no Machi",
    duration: "03:48",
    format: "FLAC",
  },
  {
    id: "basement-fuzz",
    title: "Basement Fuzz (Live at Shelter)",
    artist: "Yoru no Machi",
    duration: "04:12",
    format: "24-BIT",
  },
  {
    id: "last-train",
    title: "Last Train out of Shimokita",
    artist: "Yoru no Machi",
    duration: "04:36",
    format: "TAPE",
  },
];

const SHOWCASE_LYRICS: LyricLine[] = [
  {
    id: "l1",
    time: 0,
    section: "Verse 1",
    text: "茶沢通りの雨がアスファルトを叩く",
    translation: "Rain on Chazawa-dori taps across the asphalt",
  },
  {
    id: "l2",
    time: 45,
    text: "地下室の扉を開ければ、歪んだギターの音",
    translation: "Open the basement door and distorted guitars spill out",
  },
  {
    id: "l3",
    time: 95,
    section: "Chorus",
    text: "今夜だけはアンプのノイズに身を任せて",
    translation: "Just for tonight, let the amp noise carry us",
  },
  {
    id: "l4",
    time: 150,
    text: "下北沢の夜がまだ終わらないように",
    translation: "So this Shimokitazawa night never has to end",
  },
];

const STAGE_SETLIST: SetlistEntry[] = [
  {
    id: "s1",
    title: "Feedback Intro (Tape)",
    type: "interlude",
    duration: "01:15",
    note: "House lights out · Reverb swell",
    played: true,
  },
  {
    id: "s2",
    title: "Rain on Chazawa-dori",
    tuning: "Std",
    musicalKey: "Em",
    bpm: 132,
    duration: "03:48",
    played: true,
  },
  {
    id: "s3",
    title: "Basement Fuzz Loop",
    tuning: "Drop D",
    musicalKey: "Dm",
    bpm: 146,
    duration: "04:12",
    note: "Segue straight into track 04",
  },
  {
    id: "s4",
    title: "24-Hour Laundromat",
    tuning: "DADGAD",
    musicalKey: "D",
    bpm: 118,
    duration: "04:55",
  },
];

const STAGE_ENCORE: SetlistEntry[] = [
  {
    id: "e1",
    title: "Last Train out of Shimokita",
    tuning: "Std",
    musicalKey: "A",
    bpm: 152,
    duration: "04:36",
    note: "All lights up · Extended outro",
  },
];

const CATALOG_RELEASES: DiscographyRelease[] = [
  {
    id: "r1",
    title: "Chazawa-dori Midnight Echoes",
    coverSrc: "/album-chazawa-rain.jpg",
    year: 2026,
    type: "LP",
    catalogNumber: "SMK-024",
    trackCount: 10,
    label: "Shimokita Press",
  },
  {
    id: "r2",
    title: "Live at Shelter Basement",
    coverSrc: "/album-live-shelter.jpg",
    year: 2025,
    type: "Cassette",
    catalogNumber: "SMK-019",
    trackCount: 7,
    label: "Setagaya Tapes",
  },
  {
    id: "r3",
    title: "Inokashira Line Drift",
    coverSrc: "/album-inokashira-drift.jpg",
    year: 2024,
    type: '7"',
    catalogNumber: "SMK-012",
    trackCount: 2,
    label: "Shimokita Press",
  },
];

const VENUE_RIBBON_ITEMS: NavRibbonItem[] = [
  { value: "all", label: "All Releases", count: 3 },
  { value: "LP", label: "Vinyl LP", icon: <Disc3 className="h-3.5 w-3.5" />, count: 1 },
  { value: "Cassette", label: "Cassette", icon: <Ticket className="h-3.5 w-3.5" />, count: 1 },
  { value: '7"', label: '7" Single', icon: <Music2 className="h-3.5 w-3.5" />, count: 1 },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: Disc3,
    title: "Engine-Agnostic Audio",
    description:
      "Every deck, waveform, and equalizer is purely presentational. Bring HTML5 Audio, Howler.js, Tone.js, or Web Audio.",
  },
  {
    icon: Sparkles,
    title: "Nocturnal Contrast",
    description:
      "Crafted for deep dark surfaces with crisp zinc hairlines and a single restrained accent — zero visual clutter.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by Default",
    description:
      "Built on Radix UI primitives with WAI-ARIA compliance, keyboard navigation, and predictable focus states.",
  },
  {
    icon: Layers,
    title: "Tailwind Variants",
    description:
      "Slot-based styling paired with CSS custom properties so you can override any surface, radius, or token cleanly.",
  },
  {
    icon: Box,
    title: "TypeScript First",
    description:
      "Strict end-to-end typing, inferred variant props, and full IDE autocompletion out of the box.",
  },
  {
    icon: Zap,
    title: "Tree-Shakeable Bundle",
    description:
      "Distributed via tsup as clean ESM and CJS with precompiled theme tokens and zero runtime bloat.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-400">
          {description}
        </p>
      </div>

      {actionHref && actionLabel && (
        <a
          href={actionHref}
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

function ListeningRoomSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [deckMode, setDeckMode] = useState<"cassette" | "vinyl">("cassette");
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.32);
  const [side, setSide] = useState<"A" | "B">("A");
  const [activeTrackId, setActiveTrackId] = useState(SHOWCASE_TRACKS[0].id);

  const trackDuration = 228;
  const currentTime = progress * trackDuration;
  const activeTrack =
    SHOWCASE_TRACKS.find((t) => t.id === activeTrackId) ?? SHOWCASE_TRACKS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !inView) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 1 ? 0 : Math.min(1, p + 0.01)));
    }, 500);
    return () => clearInterval(id);
  }, [isPlaying, inView]);

  const handleSelectTrack = (track: TracklistItem) => {
    if (track.id === activeTrackId) {
      setIsPlaying((prev) => !prev);
    } else {
      setActiveTrackId(track.id);
      setProgress(0.08);
      setIsPlaying(true);
    }
  };

  return (
    <section ref={sectionRef} className="mt-20 sm:mt-24">
      <SectionHeader
        eyebrow="01 / Listening Room"
        title="Tactile audio decks, ready to wire."
        description="Switch between analog cassette and vinyl decks, scrub the mirrored waveform, and follow synced bilingual lyrics."
        actionHref="/docs/cassette-player"
        actionLabel="Cassette & Waveform docs"
      />

      <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/90">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Cassette / Vinyl Deck */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-zinc-800/80 bg-black/40 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex rounded-md border border-zinc-800 bg-zinc-950 p-0.5">
                <button
                  type="button"
                  onClick={() => setDeckMode("cassette")}
                  className={`rounded-[5px] px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    deckMode === "cassette"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Cassette
                </button>
                <button
                  type="button"
                  onClick={() => setDeckMode("vinyl")}
                  className={`rounded-[5px] px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    deckMode === "vinyl"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Vinyl
                </button>
              </div>

              <Equalizer isPlaying={isPlaying && inView} bars={5} size="sm" color="violet" />
            </div>

            <div className="flex flex-1 items-center justify-center py-2">
              {deckMode === "cassette" ? (
                <CassettePlayer
                  title={activeTrack.title}
                  artist={activeTrack.artist}
                  side={side}
                  tapeType="C-60 · CrO2"
                  accent="violet"
                  isPlaying={isPlaying && inView}
                  progress={progress}
                  duration={trackDuration}
                  onPlayPause={() => setIsPlaying((p) => !p)}
                  onRewind={() => setProgress((p) => Math.max(0, p - 0.12))}
                  onFastForward={() => setProgress((p) => Math.min(1, p + 0.12))}
                  onFlipSide={() => {
                    setSide((s) => (s === "A" ? "B" : "A"));
                    setProgress(0);
                  }}
                  onSeek={setProgress}
                />
              ) : (
                <AudioPlayer
                  variant="square"
                  isPlaying={isPlaying && inView}
                  currentTime={progress * trackDuration}
                  duration={trackDuration}
                  onPlayChange={setIsPlaying}
                  onSeek={(sec) =>
                    setProgress(
                      trackDuration > 0
                        ? Math.max(0, Math.min(1, sec / trackDuration))
                        : 0
                    )
                  }
                  onNext={() => {
                    const idx = SHOWCASE_TRACKS.findIndex(
                      (t) => t.id === activeTrackId
                    );
                    const next =
                      SHOWCASE_TRACKS[(idx + 1) % SHOWCASE_TRACKS.length];
                    setActiveTrackId(next.id);
                    setProgress(0);
                  }}
                  onPrev={() => {
                    const idx = SHOWCASE_TRACKS.findIndex(
                      (t) => t.id === activeTrackId
                    );
                    const prev =
                      SHOWCASE_TRACKS[
                        (idx - 1 + SHOWCASE_TRACKS.length) %
                          SHOWCASE_TRACKS.length
                      ];
                    setActiveTrackId(prev.id);
                    setProgress(0);
                  }}
                  track={{
                    title: activeTrack.title,
                    artist: activeTrack.artist,
                    cover: activeTrack.cover,
                    format: activeTrack.format,
                    duration: trackDuration,
                  }}
                />
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-900 pt-4 font-mono text-[11px] text-zinc-500">
              <span>SIDE {side} · ANALOG DECK</span>
              <span>SHIMOKITAZAWA</span>
            </div>
          </div>

          {/* Right: Waveform + Tracklist / Synced Lyrics */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Now Spinning · {activeTrack.artist}
                  </p>
                  <h3 className="mt-1 truncate text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {activeTrack.title}
                  </h3>
                </div>
                <span className="shrink-0 rounded border border-zinc-800 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  {activeTrack.format}
                </span>
              </div>

              {/* Interactive Waveform */}
              <div className="rounded-lg border border-zinc-800/80 bg-black/50 p-4">
                <Waveform
                  variant="mirror"
                  accent="violet"
                  progress={progress}
                  onSeek={setProgress}
                  duration={trackDuration}
                  showTime
                  height={52}
                />
              </div>

              {/* Tracklist / Synced Lyrics */}
              <Tabs defaultValue="tracks">
                <TabsList>
                  <TabsTrigger value="tracks">Tracklist</TabsTrigger>
                  <TabsTrigger value="lyrics">Synced Lyrics (JP / EN)</TabsTrigger>
                </TabsList>

                <TabsContent value="tracks" className="pt-4">
                  <Tracklist
                    tracks={SHOWCASE_TRACKS}
                    activeTrackId={activeTrackId}
                    isPlaying={isPlaying}
                    onSelectTrack={handleSelectTrack}
                    title="After Hours EP — Side A"
                    showCover={false}
                  />
                </TabsContent>

                <TabsContent value="lyrics" className="pt-4">
                  <Lyrics
                    mode="synced"
                    accent="violet"
                    currentTime={currentTime}
                    maxHeight={228}
                    onSelectLine={(line) => {
                      if (line.time !== undefined) {
                        setProgress(Math.min(1, line.time / trackDuration));
                      }
                    }}
                    lines={SHOWCASE_LYRICS}
                  />
                </TabsContent>
              </Tabs>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-900 pt-4 text-xs text-zinc-500">
              <span>100% presentational — wire to HTML5 Audio, Howler.js, or Web Audio.</span>
              <a
                href="/docs/lyrics"
                className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
              >
                Lyrics docs
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OverviewHero() {
  const [copiedInstall, setCopiedInstall] = useState(false);

  // Stage & Catalog State
  const [activeSetlistId, setActiveSetlistId] = useState("s3");
  const [setlistPlaying, setSetlistPlaying] = useState(true);
  const [showEncore, setShowEncore] = useState(true);
  const [formatFilter, setFormatFilter] = useState("all");
  const [activeReleaseId, setActiveReleaseId] = useState("r1");
  const [releasePlaying, setReleasePlaying] = useState(false);

  // Primitives Sampler State
  const [gainVal, setGainVal] = useState(72);
  const [reverbVal, setReverbVal] = useState(44);
  const [faderVal, setFaderVal] = useState(65);
  const [lossless, setLossless] = useState(true);
  const [gapless, setGapless] = useState(true);
  const [monoSum, setMonoSum] = useState(false);

  const handleCopyInstall = () => {
    navigator.clipboard?.writeText("bun add @rekodo/react");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 1800);
  };

  const filteredReleases =
    formatFilter === "all"
      ? CATALOG_RELEASES
      : CATALOG_RELEASES.filter((r) => r.type === formatFilter);

  return (
    <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-28 sm:pb-36">
      {/* Subtle top nocturnal glow — single muted violet hue */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -top-24 left-1/2 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[120px]"
      />

      {/* ── 1. HERO ── */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800/90 bg-zinc-950/80 px-3.5 py-1 font-mono text-[11px] font-medium text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          <span>@rekodo/react</span>
          <span className="text-zinc-600">·</span>
          <span className="text-violet-300">v0.1.7</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Nocturnal UI for{" "}
          <span className="text-zinc-400">indie music &amp; culture.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-400">
          Presentational, engine-agnostic React components shaped by Shimokitazawa&apos;s
          live houses and late-night vinyl bars. Sharp dark surfaces, tactile decks, zero clutter.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/docs/introduction"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="/docs/components"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            Browse Components
          </a>

          <button
            type="button"
            onClick={handleCopyInstall}
            className="group inline-flex h-10 items-center gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-4 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200 cursor-pointer"
          >
            <span className="text-zinc-600 select-none">$</span>
            <span>bun add @rekodo/react</span>
            {copiedInstall ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-zinc-300" />
            )}
          </button>
        </div>

        {/* Quiet Metadata Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-zinc-500">
          <span>React 18 &amp; 19</span>
          <span className="text-zinc-800">/</span>
          <span>Radix UI Primitives</span>
          <span className="text-zinc-800">/</span>
          <span>Tailwind Variants</span>
          <span className="text-zinc-800">/</span>
          <span>Zero Audio Lock-In</span>
        </div>
      </section>

      {/* ── USED BY ── */}
      <section aria-label="Used by" className="mt-14 sm:mt-16">
        <div className="flex flex-col items-center justify-center gap-3.5 border-y border-zinc-900/90 py-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            Used by
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            <a
              href="https://shimokitan.live"
              target="_blank"
              rel="noreferrer"
              className="text-base font-semibold tracking-[0.18em] text-zinc-300 transition-colors hover:text-white"
            >
              SHIMOKITAN
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. LISTENING ROOM (FLAGSHIP INTERACTIVE DECK) ── */}
      <ListeningRoomSection />

      {/* ── 3. LIVE STAGE & PHYSICAL MEDIA ── */}
      <section className="mt-28 sm:mt-36">
        <SectionHeader
          eyebrow="02 / Live Stage & Media"
          title="Built for live houses & physical pressings."
          description="Gig-sheet setlists with tuning and BPM metadata, editorial zine notes, and interactive vinyl sleeve packaging."
          actionHref="/docs/setlist"
          actionLabel="Setlist & Packaging docs"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Setlist */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6 sm:p-7 space-y-5">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">Interactive Stage Setlist</h3>
                  <p className="text-xs text-zinc-500">
                    Click any song to cue it on stage or toggle the encore.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowEncore((e) => !e)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    showEncore
                      ? "border-violet-500/40 bg-violet-500/10 text-violet-300"
                      : "border-zinc-800 bg-zinc-900 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Encore: {showEncore ? "On" : "Off"}
                </button>
              </div>

              <Setlist
                title="SHIMOKITA NIGHTS TOUR"
                venue="SHELTER · SHIMOKITAZAWA"
                date="2026.11.30 · 20:00"
                variant="stage"
                accent="violet"
                tape
                activeId={activeSetlistId}
                isPlaying={setlistPlaying}
                entries={STAGE_SETLIST}
                encore={showEncore ? STAGE_ENCORE : undefined}
                onSelectEntry={(entry) => {
                  if (entry.id === activeSetlistId) {
                    setSetlistPlaying((p) => !p);
                  } else {
                    setActiveSetlistId(entry.id);
                    setSetlistPlaying(true);
                  }
                }}
              />
            </div>

            <div className="flex items-center justify-between border-t border-zinc-900 pt-3 text-xs text-zinc-500">
              <span className="font-mono text-[11px]">SHELTER LIVE HOUSE</span>
              <a
                href="/docs/setlist"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                Setlist Docs
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: ZineCard + AlbumArt Packaging */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <ZineCard
              rounded="xl"
              className="flex-1"
              referenceTitle="Chazawa-dori Midnight Echoes"
              referenceHref="/docs/zine-card"
              quote="The guitar feedback bled into the hiss of late-night rain on corrugated metal. A record born between last call and the first train."
              authorName="Mina Takahashi"
              authorMeta="Shelter Sound Engineer"
              authorFallback="MT"
              timestamp="SIDE A · 2026"
              accent="violet"
            />

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">Physical Media Packaging</h3>
                  <p className="text-xs text-zinc-500">
                    Hover the vinyl sleeve to slide out the pressing
                  </p>
                </div>
                <a
                  href="/docs/album-art"
                  className="text-zinc-500 transition-colors hover:text-zinc-200"
                  aria-label="Album Art docs"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-around gap-6 py-2">
                <AlbumArt
                  variant="sleeve"
                  size="sm"
                  src="/album-chazawa-rain.jpg"
                  alt="Rain on Chazawa-dori by Yoru no Machi"
                  title="Midnight Echoes"
                  subtitle="Yoru no Machi"
                  catalogNumber="SMK-024"
                  format="LP"
                  vinylPeek
                />
                <AlbumArt
                  variant="jewel"
                  size="sm"
                  src="/album-inokashira-drift.jpg"
                  alt="Inokashira Line Drift"
                  title="Inokashira Drift"
                  subtitle="Tokyo Tape Club"
                  catalogNumber="SMK-012"
                  format="CD"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. ARTIST CATALOG & WAYFINDING ── */}
      <section className="mt-28 sm:mt-36">
        <SectionHeader
          eyebrow="03 / Catalog & Channels"
          title="Complete artist & label pages."
          description="Filter releases by physical format, organize streaming links, and showcase direct-to-fan channels in a unified layout."
          actionHref="/docs/discography"
          actionLabel="Discography docs"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: NavRibbon + Discography */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6 sm:p-7 space-y-6">
            <div className="space-y-6">
              <NavRibbon
                items={VENUE_RIBBON_ITEMS}
                value={formatFilter}
                onValueChange={setFormatFilter}
                variant="sharp"
                accent="violet"
              />

              <Discography
                layout="grid"
                artVariant="sleeve"
                accent="violet"
                activeId={activeReleaseId}
                isPlaying={releasePlaying}
                onSelectRelease={(rel) => {
                  if (rel.id === activeReleaseId) {
                    setReleasePlaying((p) => !p);
                  } else {
                    setActiveReleaseId(rel.id);
                    setReleasePlaying(true);
                  }
                }}
                releases={filteredReleases}
              />
            </div>

            <div className="flex items-center justify-between border-t border-zinc-900 pt-3 text-xs text-zinc-500">
              <span className="font-mono text-[11px]">3 RELEASES ARCHIVED</span>
              <a
                href="/docs/discography"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                Discography Docs
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: ChannelList */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">Artist Channels</h3>
                  <p className="text-xs text-zinc-500">
                    Hairline-divided links for streaming, social, and merch
                  </p>
                </div>
                <a
                  href="/docs/channel-row"
                  className="text-zinc-500 transition-colors hover:text-zinc-200"
                  aria-label="Channel Row docs"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <ChannelList className="border border-zinc-800/80">
                <ChannelRow
                  href="/docs/channel-row"
                  accent="violet"
                  category="Audio"
                  title="Bandcamp"
                  subtitle="Lossless vinyl & cassette"
                  icon={<Music2 className="h-4 w-4" />}
                />
                <ChannelRow
                  href="/docs/channel-row"
                  accent="zinc"
                  category="Streaming"
                  title="Spotify"
                  subtitle="Monthly listener archive"
                  icon={<Headphones className="h-4 w-4" />}
                />
                <ChannelRow
                  href="/docs/channel-row"
                  accent="zinc"
                  category="Social"
                  title="Instagram"
                  subtitle="@yorunomachi.jp"
                  icon={<Instagram className="h-4 w-4" />}
                />
                <ChannelRow
                  href="/docs/channel-row"
                  accent="zinc"
                  category="Merch"
                  title="BOOTH Store"
                  subtitle="7-inch pressings & zines"
                  icon={<ShoppingBag className="h-4 w-4" />}
                />
                <ChannelRow
                  href="/docs/channel-row"
                  accent="zinc"
                  category="Press"
                  title="Official Site"
                  subtitle="Tour dates & press kit"
                  icon={<Globe className="h-4 w-4" />}
                />
              </ChannelList>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-900 pt-3 text-xs text-zinc-500">
              <span className="font-mono text-[11px]">5 CHANNELS CONNECTED</span>
              <a
                href="/docs/channel-row"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                ChannelRow Docs
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. WAYFINDING & NAVIGATION (BREADCRUMB) ── */}
      <section className="mt-28 sm:mt-36">
        <SectionHeader
          eyebrow="04 / Wayfinding"
          title="Transit stops and alley navigation."
          description="Shimokitazawa station signs and subterranean alley breadcrumbs designed for multi-venue gig maps and nested record crates."
          actionHref="/docs/breadcrumb"
          actionLabel="Breadcrumb docs"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          <div className="min-w-0 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4 sm:p-6 space-y-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">Station Rail Variant</h3>
                <span className="font-mono text-[11px] text-zinc-500">variant="station"</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Inspired by Keio Inokashira line transit signs with track numbers and stop dots.
              </p>
              <div className="mt-5 sm:mt-6 -mx-1 px-1 overflow-x-auto no-scrollbar py-2">
                <Breadcrumb
                  variant="station"
                  className="max-w-none whitespace-nowrap [&>ol]:flex-nowrap"
                  items={[
                    { label: "Shibuya", href: "/docs/breadcrumb" },
                    { label: "Shimokitazawa", href: "/docs/breadcrumb" },
                    { label: "Shelter Live House" },
                  ]}
                />
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <span>Station stop pill format</span>
              <span className="font-mono text-[11px] text-violet-400">INOKASHIRA LINE</span>
            </div>
          </div>

          <div className="min-w-0 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4 sm:p-6 space-y-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">Alley Signpost Variant</h3>
                <span className="font-mono text-[11px] text-zinc-500">variant="alley"</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Hairline slash separators with custom leading icons for deep crate exploration.
              </p>
              <div className="mt-5 sm:mt-6 -mx-1 px-1 overflow-x-auto no-scrollbar py-2">
                <Breadcrumb
                  variant="alley"
                  className="max-w-none whitespace-nowrap [&>ol]:flex-nowrap"
                  items={[
                    {
                      label: "Chazawa-dori",
                      href: "/docs/breadcrumb",
                      icon: <MapPin className="h-3 w-3" />,
                    },
                    {
                      label: "Basement Crate",
                      href: "/docs/breadcrumb",
                      icon: <Disc3 className="h-3 w-3" />,
                    },
                    { label: "After Hours EP", icon: <Sparkles className="h-3 w-3" /> },
                  ]}
                />
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <span>Icon-accented alley path</span>
              <span className="font-mono text-[11px] text-violet-400">NORTH EXIT ALLEY</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CORE PRIMITIVES SAMPLER (INTERACTIVE BENTO) ── */}
      <section className="mt-28 sm:mt-36">
        <SectionHeader
          eyebrow="05 / Core Primitives"
          title="Everyday controls, tuned for dark interfaces."
          description="Rotary knobs, studio faders, switches, avatars, and keyboard hints — all sharing the same restrained tokens."
          actionHref="/docs/components"
          actionLabel="Browse all 40+ components"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Studio Controls */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Studio Controls</h3>
                <a
                  href="/docs/knob"
                  className="font-mono text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors"
                >
                  Knob · Slider
                </a>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Drag vertically on knobs or scrub the channel fader.
              </p>

              <div className="mt-6 flex items-center justify-around rounded-lg border border-zinc-900 bg-black/50 py-5">
                <Knob
                  value={gainVal}
                  onValueChange={setGainVal}
                  min={0}
                  max={100}
                  size="sm"
                  label="Gain"
                />
                <Knob
                  value={reverbVal}
                  onValueChange={setReverbVal}
                  min={0}
                  max={100}
                  size="sm"
                  label="Reverb"
                />
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                <span>MASTER FADER</span>
                <span className="text-zinc-300">{faderVal}%</span>
              </div>
              <Slider
                variant="fader"
                value={faderVal}
                onValueChange={setFaderVal}
                min={0}
                max={100}
              />
            </div>
          </div>

          {/* Card 2: Playback Preferences */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Playback Engine</h3>
                <a
                  href="/docs/switch"
                  className="font-mono text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors"
                >
                  Switch
                </a>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Accessible toggles with subtle violet active feedback.
              </p>

              <div className="mt-6 space-y-4">
                <Switch
                  size="sm"
                  checked={lossless}
                  onCheckedChange={setLossless}
                  label="24-bit Lossless Stream"
                  description="Prioritize FLAC over compressed audio"
                />
                <Switch
                  size="sm"
                  checked={gapless}
                  onCheckedChange={setGapless}
                  label="Gapless Playback"
                  description="Seamless transitions for live bootlegs"
                />
                <Switch
                  size="sm"
                  checked={monoSum}
                  onCheckedChange={setMonoSum}
                  label="Mono Check"
                  description="Sum stereo channels for PA reference"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-zinc-900 pt-4 font-mono text-[11px] text-zinc-500">
              <span>OUTPUT</span>
              <span className="text-zinc-300">{lossless ? "96kHz / 24-BIT" : "320KBPS"}</span>
            </div>
          </div>

          {/* Card 3: Identity & Shortcuts */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Identity &amp; Shortcuts</h3>
                <a
                  href="/docs/kbd"
                  className="font-mono text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors"
                >
                  Avatar · Kbd
                </a>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Stamp avatars, monochrome badges, and tactile keycaps.
              </p>

              <div className="mt-6 flex items-center gap-3.5 rounded-lg border border-zinc-900 bg-black/50 p-4">
                <Avatar fallback="YN" variant="stamp" size="md" status="online" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 truncate text-sm font-semibold text-white">
                    <span>Yoru no Machi</span>
                    <Badge role="verified" iconOnly size="sm" />
                  </div>
                  <div className="text-xs text-zinc-400">@yorunomachi</div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-zinc-900 pt-4 text-xs">
              <div className="flex items-center justify-between text-zinc-400">
                <span>Play / Pause Deck</span>
                <Kbd size="sm">Space</Kbd>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Next / Prev Track</span>
                <span className="inline-flex items-center gap-1">
                  <Kbd size="sm">J</Kbd>
                  <Kbd size="sm">K</Kbd>
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Quick Search</span>
                <span className="inline-flex items-center gap-1">
                  <Kbd size="sm">Ctrl</Kbd>
                  <Kbd size="sm">K</Kbd>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. ARCHITECTURE & PHILOSOPHY (6-CARD HAIRLINE GRID) ── */}
      <section className="mt-28 sm:mt-36">
        <SectionHeader
          eyebrow="06 / Architecture"
          title="Primitives with soul."
          description="Everything you expect from a production React component library, tuned for music platforms, labels, and creative studios."
          actionHref="/docs/introduction"
          actionLabel="Read philosophy"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-800/80">
          {ARCHITECTURE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-zinc-950 p-6 sm:p-7">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-300">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 7. QUICK START + CLOSING CTA ── */}
      <section className="mt-28 sm:mt-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-6 sm:p-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
              <Radio className="h-3.5 w-3.5 text-violet-400" />
              <span>Zero Lock-In · React 18 / 19</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Drop in and spin.
            </h2>

            <p className="text-sm leading-relaxed text-zinc-400">
              Install once, import the base tokens, and compose with Tailwind CSS. Works seamlessly with Astro, Next.js, Vite, and Bun.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/docs/installation"
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-4 text-xs font-medium text-black transition-colors hover:bg-zinc-200"
              >
                <span>Installation Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/docs/components"
                className="inline-flex h-9 items-center rounded-lg border border-zinc-800 bg-zinc-950 px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
              >
                All 40+ Components
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-lg border border-zinc-800/90 bg-black">
            <div className="flex items-center justify-between border-b border-zinc-900 bg-zinc-950 px-4 py-2.5 font-mono text-[11px] text-zinc-500">
              <span className="text-zinc-300">ReleasePage.tsx</span>
              <span>TSX</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-300">
              <code>
                <div>
                  <span className="text-violet-400">import</span> &#123;{" "}
                  <span className="text-white">CassettePlayer</span>,{" "}
                  <span className="text-white">Waveform</span>,{" "}
                  <span className="text-white">Setlist</span> &#125;{" "}
                  <span className="text-violet-400">from</span>{" "}
                  <span className="text-zinc-400">&quot;@rekodo/react&quot;</span>;
                </div>
                <div>
                  <span className="text-violet-400">import</span>{" "}
                  <span className="text-zinc-400">&quot;@rekodo/react/styles.css&quot;</span>;
                </div>
                <br />
                <div>
                  <span className="text-violet-400">export function</span>{" "}
                  <span className="text-white">LiveShowPage</span>() &#123;
                </div>
                <div>
                  {"  "}
                  <span className="text-violet-400">return</span> (
                </div>
                <div>
                  {"    "}&lt;div className=
                  <span className="text-zinc-400">&quot;space-y-8&quot;</span>&gt;
                </div>
                <div>
                  {"      "}&lt;<span className="text-white">CassettePlayer</span> title=
                  <span className="text-zinc-400">&quot;AFTER HOURS&quot;</span> accent=
                  <span className="text-zinc-400">&quot;violet&quot;</span> isPlaying /&gt;
                </div>
                <div>
                  {"      "}&lt;<span className="text-white">Waveform</span> variant=
                  <span className="text-zinc-400">&quot;mirror&quot;</span> accent=
                  <span className="text-zinc-400">&quot;violet&quot;</span> progress=&#123;0.42&#125; /&gt;
                </div>
                <div>
                  {"      "}&lt;<span className="text-white">Setlist</span> venue=
                  <span className="text-zinc-400">&quot;SHELTER&quot;</span> accent=
                  <span className="text-zinc-400">&quot;violet&quot;</span> entries=&#123;songs&#125; /&gt;
                </div>
                <div>{"    "}&lt;/div&gt;</div>
                <div>{"  "});</div>
                <div>&#125;</div>
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mt-24 sm:mt-32 border-t border-zinc-900 pt-16 sm:pt-20 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
          Open Source · Apache-2.0 License
        </p>
        <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-white">
          Ready to build your stage?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-zinc-400">
          Start with the docs or explore all 40+ interactive components in the playground.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/docs/introduction"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            <span>Read the Docs</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/docs/components"
            className="inline-flex h-10 items-center rounded-lg border border-zinc-800 bg-zinc-950 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            Explore Components
          </a>
        </div>
      </section>
    </div>
  );
}
