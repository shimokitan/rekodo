import React from "react";
import {
  ArrowRight,
  Disc3,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
  Box,
} from "lucide-react";
import type { ActivePage } from "./Navbar";

interface OverviewPageProps {
  onNavigate: (page: ActivePage, section?: string) => void;
}

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  return (
    <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-24">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-4xl text-center">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06]">
          Nocturnal UI for{" "}
          <span className="text-violet-500">indie music</span>{" "}
          &amp; culture.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400">
          A presentational, audio-first React component library shaped by Shimokitazawa&apos;s
          late-night alleys and live houses. Sharp dark contrast, tactile media artifacts, and
          zero visual clutter.
        </p>

        {/* Primary CTA */}
        <div className="mt-9 flex items-center justify-center">
          <button
            onClick={() => onNavigate("docs", "introduction")}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 px-7 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: "Cyber-Alley, Zero Clutter",
              desc: "Deep nocturnal surfaces, crisp borders, and violet accents without noisy fake telemetry.",
              icon: Sparkles,
              accent: "text-violet-400",
            },
            {
              title: "Presentational Audio Artifacts",
              desc: "Vinyl discs, Tracklists, Equalizers, rotary Knobs, and Audio Players decoupled from any audio engine.",
              icon: Disc3,
              accent: "text-rose-400",
            },
            {
              title: "Accessible by Default",
              desc: "Built on Radix primitives with WAI-ARIA compliance, keyboard navigation, and predictable focus.",
              icon: ShieldCheck,
              accent: "text-emerald-400",
            },
            {
              title: "Tailwind Variants",
              desc: "Slot-based variants paired with CSS custom properties for effortless customization.",
              icon: Layers,
              accent: "text-violet-400",
            },
            {
              title: "Universal NPM Package",
              desc: "Bundled with tsup into tree-shakeable ESM, CJS, TypeScript declarations, and precompiled styles.",
              icon: Zap,
              accent: "text-amber-400",
            },
            {
              title: "TypeScript First",
              desc: "Strict end-to-end typing, inferred variant props, and full IDE autocompletion out of the box.",
              icon: Box,
              accent: "text-blue-400",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/70 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/80 mb-4">
                  <Icon className={`h-5 w-5 ${card.accent}`} />
                </div>
                <h3 className="text-base font-bold tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {card.desc}
                </p>
                <div className="pointer-events-none absolute inset-0 bg-violet-600/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
