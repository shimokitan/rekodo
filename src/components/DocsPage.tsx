import React, { useState } from "react";
import {
  Check,
  Copy,
  ChevronRight,
  BookOpen,
  Layers,
  Terminal,
  Disc3,
  Box,
  Play,
  Pause,
} from "lucide-react";
import { Button, Badge, Card, Vinyl, AudioPlayer } from "@rekodo/react";

interface DocsPageProps {
  initialSection?: string;
}

interface SidebarItem {
  id: string;
  label: string;
  badge?: string;
}

const SIDEBAR_GROUPS: { title: string; items: SidebarItem[] }[] = [
  {
    title: "Getting Started",
    items: [
      { id: "introduction", label: "Introduction" },
      { id: "installation", label: "Installation" },
      { id: "theming", label: "Theming" },
    ],
  },
  {
    title: "Components",
    items: [
      { id: "button", label: "Button" },
      { id: "badge", label: "Badge" },
      { id: "card", label: "Card" },
      { id: "vinyl", label: "Vinyl" },
      { id: "audio-player", label: "Audio Player" },
    ],
  },
];

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "installation", label: "Installation" },
  { id: "theming", label: "Theming" },
  { id: "button", label: "Button" },
  { id: "badge", label: "Badge" },
  { id: "card", label: "Card" },
  { id: "vinyl", label: "Vinyl" },
  { id: "audio-player", label: "Audio Player" },
];

export function DocsPage({ initialSection = "introduction" }: DocsPageProps) {
  const [activeSection, setActiveSection] = useState(initialSection);
  const [pkgManager, setPkgManager] = useState<"bun" | "npm" | "pnpm">("bun");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Live Demo States
  const [isVinylSpinning, setIsVinylSpinning] = useState(true);
  const [vinylSize, setVinylSize] = useState<"sm" | "md" | "lg" | "xl">("md");
  const [showFloatingPlayer, setShowFloatingPlayer] = useState(false);

  const installCmds = {
    bun: "bun add @rekodo/react",
    npm: "npm install @rekodo/react",
    pnpm: "pnpm add @rekodo/react",
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mx-auto flex max-w-[1400px] px-4 sm:px-6 lg:px-8">
      {/* Left Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-zinc-200/80 dark:border-zinc-800/70 py-8 pr-6">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rkd-sidebar-scroll space-y-7">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="mb-2.5 px-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {group.title}
              </h4>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.label}>
                      <button
                        onClick={() => scrollTo(item.id)}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors cursor-pointer ${
                          isActive
                            ? "bg-violet-500/10 font-semibold text-violet-600 dark:text-violet-400"
                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-zinc-100"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className="rounded-md bg-zinc-100 dark:bg-zinc-800/80 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </aside>

      {/* Center Documentation Content */}
      <main className="min-w-0 flex-1 py-10 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-14">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <span>Docs</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-violet-600 dark:text-violet-400">
              {activeSection.replace("-", " ").toUpperCase()}
            </span>
          </div>

          {/* Section 1: Introduction */}
          <section id="introduction" className="scroll-mt-24">
            <div className="flex items-center gap-2.5 mb-3">
              <BookOpen className="h-5 w-5 text-violet-500" />
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                Introduction
              </h1>
            </div>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              <strong className="font-semibold text-zinc-950 dark:text-white">Rekodo</strong>{" "}
              is a modern, open-source React UI library built to provide a clean, standardized
              foundation for web applications.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Distributed as an all-in-one NPM package, it combines{" "}
              <code className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-violet-600 dark:text-violet-300">
                @radix-ui
              </code>{" "}
              accessibility primitives with{" "}
              <code className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-violet-600 dark:text-violet-300">
                tailwind-variants
              </code>{" "}
              and semantic CSS variables so you can adopt it in Next.js, Vite, or Remix with minimal
              setup.
            </p>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Section 2: Installation */}
          <section id="installation" className="scroll-mt-24">
            <div className="flex items-center gap-2.5 mb-3">
              <Terminal className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Installation
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Install <code className="font-mono text-xs">@rekodo/react</code> using your preferred
              package manager. The package ships dual ESM and CJS builds with full TypeScript
              definitions.
            </p>

            <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-zinc-900/60 px-3 py-2">
                <div className="flex items-center gap-1">
                  {(["bun", "npm", "pnpm"] as const).map((pm) => (
                    <button
                      key={pm}
                      onClick={() => setPkgManager(pm)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                        pkgManager === pm
                          ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                          : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                      }`}
                    >
                      {pm}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => copyText("install", installCmds[pkgManager])}
                  className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {copiedId === "install" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-500">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-sm text-zinc-900 dark:text-zinc-100">
                <code>{installCmds[pkgManager]}</code>
              </pre>
            </div>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Section 3: Theming */}
          <section id="theming" className="scroll-mt-24">
            <div className="flex items-center gap-2.5 mb-3">
              <Layers className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Theming
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Rekodo responds automatically to{" "}
              <code className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs">
                .dark
              </code>{" "}
              or{" "}
              <code className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs">
                [data-theme=&quot;dark&quot;]
              </code>{" "}
              on your root element.
            </p>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Component: Button */}
          <section id="button" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Box className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Button
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Standardized interactive push buttons with multiple variants and sizes.
            </p>

            {/* Live Interactive Sandbox */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 p-6 flex flex-wrap items-center gap-3">
              <Button variant="default">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs text-violet-700 dark:text-violet-300">
              <code>{`<Button variant="default">Click me</Button>`}</code>
            </pre>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Component: Badge */}
          <section id="badge" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Box className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Badge
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Status indicators and compact metadata tags.
            </p>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 p-6 flex flex-wrap items-center gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Component: Card */}
          <section id="card" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Box className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Card
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Composable container cards with optional technical header strips.
            </p>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 p-6">
              <Card
                title="Telemetry Unit"
                headerAction={<Badge variant="primary">Active</Badge>}
              >
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Clean container component with slot headers and flexible content padding.
                </p>
              </Card>
            </div>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Component: Vinyl */}
          <section id="vinyl" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Disc3 className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Vinyl
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              The signature Rekodo display primitive: rotating grooved disc with album label
              and optional mechanical tonearm.
            </p>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 p-8 flex flex-col items-center justify-center gap-6">
              <Vinyl
                isSpinning={isVinylSpinning}
                size={vinylSize}
                showTonearm={true}
              />

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsVinylSpinning(!isVinylSpinning)}
                >
                  {isVinylSpinning ? (
                    <>
                      <Pause className="h-3.5 w-3.5 mr-1" /> Pause Spin
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 mr-1" /> Start Spin
                    </>
                  )}
                </Button>

                {(["sm", "md", "lg", "xl"] as const).map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={vinylSize === s ? "default" : "secondary"}
                    onClick={() => setVinylSize(s)}
                  >
                    {s.toUpperCase()}
                  </Button>
                ))}
              </div>
            </div>
          </section>

          <hr className="border-zinc-200 dark:border-zinc-800/80" />

          {/* Component: Audio Player */}
          <section id="audio-player" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Disc3 className="h-5 w-5 text-violet-500" />
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Audio Player
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Composable audio widget available in both <code className="font-mono text-xs">inline</code>{" "}
              and draggable <code className="font-mono text-xs">floating</code> variants.
            </p>

            {/* Inline Variant */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Inline Variant
                </span>
                <Button
                  size="sm"
                  variant={showFloatingPlayer ? "outline" : "default"}
                  onClick={() => setShowFloatingPlayer((prev) => !prev)}
                >
                  {showFloatingPlayer ? "Hide Floating Player" : "Launch Floating Variant"}
                </Button>
              </div>

              <AudioPlayer
                variant="inline"
                track={{
                  title: "Midnight Groove",
                  artist: "Shimokita Sessions",
                  format: "FLAC",
                  bitrate: "320 KBPS",
                }}
              />
            </div>

            <pre className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs text-violet-700 dark:text-violet-300">
              <code>{`<AudioPlayer
  variant="floating"
  track={{ title: "Midnight Groove", artist: "Shimokita Sessions", format: "FLAC" }}
/>`}</code>
            </pre>

            {showFloatingPlayer && (
              <AudioPlayer
                variant="floating"
                defaultExpanded={false}
                onClose={() => setShowFloatingPlayer(false)}
                track={{
                  title: "Midnight Groove",
                  artist: "Shimokita Sessions",
                  format: "FLAC",
                  bitrate: "320 KBPS",
                }}
              />
            )}
          </section>
        </div>
      </main>

      {/* Right Sticky TOC */}
      <aside className="hidden xl:block w-56 shrink-0 py-10 pl-6">
        <div className="sticky top-24">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            On This Page
          </h4>
          <ul className="space-y-2 border-l border-zinc-200 dark:border-zinc-800">
            {TOC_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className={`-ml-px block w-full border-l-2 pl-3.5 text-left text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "border-violet-500 font-semibold text-violet-600 dark:text-violet-400"
                        : "border-transparent text-zinc-500 hover:border-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
}
