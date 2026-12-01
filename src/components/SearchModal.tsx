import React, { useEffect, useState } from "react";
import { Search, X, FileText, Box, Layers, ArrowRight, Disc3 } from "lucide-react";

export type ActivePage = "overview" | "docs";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (page: ActivePage, docSection?: string) => void;
}

const SEARCH_ITEMS = [
  {
    title: "Introduction",
    category: "Getting Started",
    description: "Overview and architecture of Rekodo",
    page: "docs" as ActivePage,
    section: "introduction",
    icon: FileText,
  },
  {
    title: "Installation",
    category: "Getting Started",
    description: "Install @rekodo/react with Bun, npm, or pnpm",
    page: "docs" as ActivePage,
    section: "installation",
    icon: FileText,
  },
  {
    title: "Theming & Dark Mode",
    category: "Getting Started",
    description: "CSS custom properties, light and dark mode support",
    page: "docs" as ActivePage,
    section: "theming",
    icon: Layers,
  },
  {
    title: "Components Gallery",
    category: "Getting Started",
    description: "Browse all 40+ components included in Rekodo",
    page: "docs" as ActivePage,
    section: "components",
    icon: Box,
  },
  {
    title: "LLMs.txt",
    category: "AI & Agents",
    description: "Machine-readable Markdown docs (/llms.txt and /llms-full.txt)",
    page: "docs" as ActivePage,
    section: "llms",
    icon: FileText,
  },
  {
    title: "Agent Skills",
    category: "AI & Agents",
    description: "Portable SKILL.md package and page recipes for coding agents",
    page: "docs" as ActivePage,
    section: "agent-skills",
    icon: FileText,
  },
  {
    title: "AGENTS.md",
    category: "AI & Agents",
    description: "Project-level coding rules and audio conventions for AI agents",
    page: "docs" as ActivePage,
    section: "agents-md",
    icon: FileText,
  },
  {
    title: "DESIGN.md",
    category: "AI & Agents",
    description: "Visual design system, tokens, and color restraint rules",
    page: "docs" as ActivePage,
    section: "design-md",
    icon: Layers,
  },
  {
    title: "Button",
    category: "Components",
    description: "Interactive push buttons with variants and sizes",
    page: "docs" as ActivePage,
    section: "button",
    icon: Box,
  },
  {
    title: "Combobox",
    category: "Actions & Inputs",
    description: "Searchable dropdown with inline option creation and multi-select tags",
    page: "docs" as ActivePage,
    section: "combobox",
    icon: Box,
  },
  {
    title: "Date Picker",
    category: "Actions & Inputs",
    description: "Zero-dependency date picker and inline calendar with range mode",
    page: "docs" as ActivePage,
    section: "date-picker",
    icon: Box,
  },
  {
    title: "Badge",
    category: "Feedback & Display",
    description: "Semantic tags, live stage LED dots, and role seals",
    page: "docs" as ActivePage,
    section: "badge",
    icon: Box,
  },
  {
    title: "Reaction Bar",
    category: "Feedback & Display",
    description: "Music reaction shard bar with pulse glow and toggle counters",
    page: "docs" as ActivePage,
    section: "reaction-bar",
    icon: Box,
  },
  {
    title: "Card",
    category: "Components",
    description: "Composable container cards with technical and poster headers",
    page: "docs" as ActivePage,
    section: "card",
    icon: Box,
  },
  {
    title: "Poster",
    category: "Layout & Surfaces",
    description: "Shimokitazawa gig-flyer framing, accent rules, and numbered fields",
    page: "docs" as ActivePage,
    section: "poster",
    icon: Layers,
  },
  {
    title: "Channel Row",
    category: "Layout & Surfaces",
    description: "Color-coded artist link rows with square icon frames and accent spines",
    page: "docs" as ActivePage,
    section: "channel-row",
    icon: Layers,
  },
  {
    title: "Nav Ribbon",
    category: "Layout & Surfaces",
    description: "Horizontal kinetic filter and venue selector ribbon",
    page: "docs" as ActivePage,
    section: "nav-ribbon",
    icon: Layers,
  },
  {
    title: "Stage Ruler",
    category: "Layout & Surfaces",
    description: "Architectural live-house divider with LED status dot and timestamp",
    page: "docs" as ActivePage,
    section: "stage-ruler",
    icon: Layers,
  },
  {
    title: "Zine Card",
    category: "Layout & Surfaces",
    description: "Album liner note and commentary card with serif italics and stamp avatar",
    page: "docs" as ActivePage,
    section: "zine-card",
    icon: Layers,
  },
  {
    title: "Vinyl",
    category: "Components",
    description: "Spinning vinyl disc with optional mechanical tonearm",
    page: "docs" as ActivePage,
    section: "vinyl",
    icon: Disc3,
  },
  {
    title: "Audio Player",
    category: "Audio & Media",
    description: "Inline and draggable floating audio player widget",
    page: "docs" as ActivePage,
    section: "audio-player",
    icon: Disc3,
  },
  {
    title: "Setlist",
    category: "Audio & Media",
    description: "Live-house stage setlist with Encore dividers, tunings, and BPM",
    page: "docs" as ActivePage,
    section: "setlist",
    icon: Disc3,
  },
  {
    title: "Waveform",
    category: "Audio & Media",
    description: "Interactive bar & mirror audio waveform scrubber",
    page: "docs" as ActivePage,
    section: "waveform",
    icon: Disc3,
  },
  {
    title: "Album Art",
    category: "Audio & Media",
    description: "12-inch vinyl sleeve with peeking disc, CD jewel case, and poster covers",
    page: "docs" as ActivePage,
    section: "album-art",
    icon: Disc3,
  },
  {
    title: "Lyrics",
    category: "Audio & Media",
    description: "Time-synced lyrics viewport and bilingual printed liner sheet",
    page: "docs" as ActivePage,
    section: "lyrics",
    icon: Disc3,
  },
  {
    title: "Discography",
    category: "Audio & Media",
    description: "Release catalog grid and chronological index with catalog numbers",
    page: "docs" as ActivePage,
    section: "discography",
    icon: Disc3,
  },
  {
    title: "Cassette Player",
    category: "Audio & Media",
    description: "Analog cassette deck with dual spinning reels and mechanical transport",
    page: "docs" as ActivePage,
    section: "cassette-player",
    icon: Disc3,
  },
  {
    title: "Knob",
    category: "Audio & Media",
    description: "Vintage rotary dial with drag and mouse wheel control",
    page: "docs" as ActivePage,
    section: "knob",
    icon: Disc3,
  },
  {
    title: "Input",
    category: "Components",
    description: "Text field with adornments, clearable action, and validation",
    page: "docs" as ActivePage,
    section: "input",
    icon: Box,
  },
  {
    title: "Slider",
    category: "Components",
    description: "Accessible range slider with analog mixer fader variant",
    page: "docs" as ActivePage,
    section: "slider",
    icon: Box,
  },
  {
    title: "Switch",
    category: "Components",
    description: "Tactile toggle switch with label and description support",
    page: "docs" as ActivePage,
    section: "switch",
    icon: Box,
  },
  {
    title: "Tabs",
    category: "Components",
    description: "Segmented, underline, and pill tab navigation",
    page: "docs" as ActivePage,
    section: "tabs",
    icon: Box,
  },
  {
    title: "Alert",
    category: "Components",
    description: "Semantic status banners with icons and optional dismiss",
    page: "docs" as ActivePage,
    section: "alert",
    icon: Box,
  },
  {
    title: "Toast",
    category: "Components",
    description: "Ephemeral floating feedback notifications with auto-dismiss",
    page: "docs" as ActivePage,
    section: "toast",
    icon: Box,
  },
  {
    title: "Tooltip",
    category: "Components",
    description: "Portal-rendered floating hint for icon buttons and shortcuts",
    page: "docs" as ActivePage,
    section: "tooltip",
    icon: Box,
  },
  {
    title: "Empty State",
    category: "Components",
    description: "Placeholder container for empty crates and cleared lists",
    page: "docs" as ActivePage,
    section: "empty-state",
    icon: Box,
  },
  {
    title: "Dialog",
    category: "Components",
    description: "Portal-rendered modal with backdrop blur and Escape close",
    page: "docs" as ActivePage,
    section: "dialog",
    icon: Box,
  },
  {
    title: "Drawer",
    category: "Components",
    description: "Slide-over sheet supporting right, left, bottom, and top edges",
    page: "docs" as ActivePage,
    section: "drawer",
    icon: Box,
  },
  {
    title: "Kbd",
    category: "Components",
    description: "Tactile mechanical keyboard shortcut keycap indicator",
    page: "docs" as ActivePage,
    section: "kbd",
    icon: Box,
  },
  {
    title: "Accordion",
    category: "Components",
    description: "Collapsible disclosure items with single or multiple toggle",
    page: "docs" as ActivePage,
    section: "accordion",
    icon: Box,
  },
  {
    title: "Table",
    category: "Components",
    description: "Data grid table with header strips and row highlights",
    page: "docs" as ActivePage,
    section: "table",
    icon: Box,
  },
  {
    title: "Avatar",
    category: "Components",
    description: "Profile avatar with fallbacks, status dots, and AvatarGroup",
    page: "docs" as ActivePage,
    section: "avatar",
    icon: Box,
  },
  {
    title: "Textarea",
    category: "Components",
    description: "Multiline text field with validation and character counter",
    page: "docs" as ActivePage,
    section: "textarea",
    icon: Box,
  },
  {
    title: "Select",
    category: "Components",
    description: "Keyboard-accessible dropdown select with option descriptions",
    page: "docs" as ActivePage,
    section: "select",
    icon: Box,
  },
  {
    title: "Dropdown Menu",
    category: "Components",
    description: "Composable action menu with icons, shortcuts, and separators",
    page: "docs" as ActivePage,
    section: "dropdown-menu",
    icon: Box,
  },
  {
    title: "File Upload",
    category: "Components",
    description: "Drag-and-drop uploader with image previews and size validation",
    page: "docs" as ActivePage,
    section: "file-upload",
    icon: Box,
  },
  {
    title: "Backdrop",
    category: "Components",
    description: "Atmospheric surface container with grid, dots, glow, and noise",
    page: "docs" as ActivePage,
    section: "backdrop",
    icon: Layers,
  },
  {
    title: "Breadcrumb",
    category: "Layout & Surfaces",
    description: "Shimokitazawa transit-line and alley signpost wayfinding navigation",
    page: "docs" as ActivePage,
    section: "breadcrumb",
    icon: Layers,
  },
  {
    title: "Equalizer",
    category: "Audio & Media",
    description: "Animated frequency bars and VU-style audio level meter",
    page: "docs" as ActivePage,
    section: "equalizer",
    icon: Disc3,
  },
  {
    title: "Tracklist",
    category: "Audio & Media",
    description: "Hi-fi record tracklist with active row and live Equalizer",
    page: "docs" as ActivePage,
    section: "tracklist",
    icon: Disc3,
  },
];

export function SearchModal({ open, onClose, onSelect }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;

  const filtered = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm pt-[14vh] px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl shadow-violet-950/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation and components..."
            className="flex-1 bg-transparent text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            type="button"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto rkd-scrollbar p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-500">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    onSelect(item.page, item.section);
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-900/90 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 group-hover:border-violet-500/40 group-hover:text-violet-500 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 px-4 py-2 text-[11px] text-zinc-500">
          <span>Rekodo Documentation</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
