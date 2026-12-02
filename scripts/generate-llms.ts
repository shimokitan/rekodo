import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dir, "..");
const DOCS_DIR = join(ROOT, "src/pages/docs");
const PLAYER_DOCS_DIR = join(ROOT, "src/pages/docs/player");
const LAYOUT_PATH = join(ROOT, "src/layouts/DocsLayout.astro");
const PUBLIC_DIR = join(ROOT, "public");
const TOKENS_PATH = join(ROOT, "node_modules/@rekodo/react/dist/index.css");
const AGENTS_SRC = join(ROOT, "AGENTS.md");
const DESIGN_SRC = join(ROOT, "DESIGN.md");

const PLAYER_DOC_ORDER = [
  "introduction",
  "installation",
  "audio",
  "video",
  "streaming",
  "react",
];

const NON_COMPONENT_SLUGS = new Set([
  "index",
  "introduction",
  "installation",
  "theming",
  "components",
  "llms",
  "agent-skills",
  "agents-md",
  "design-md",
]);

interface PropEntry {
  name: string;
  type: string;
  defaultVal?: string;
  description: string;
}

interface ComponentDoc {
  slug: string;
  title: string;
  category: string;
  description: string;
  usageCode: string;
  props: PropEntry[];
}

function stripHtmlAndJsx(input: string): string {
  return input
    .replace(/\{" "\}/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractFrontmatter(src: string): string {
  const match = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[1] : "";
}

function extractUsageCode(frontmatter: string): string {
  const match = frontmatter.match(/const\s+usageCode\s*=\s*`([\s\S]*?)`;/);
  if (!match) return "";
  return match[1].replace(/\\`/g, "`").replace(/\\\$/g, "$").trim();
}

function extractProps(frontmatter: string): PropEntry[] {
  const match = frontmatter.match(/const\s+props\s*(?::[^=]+)?=\s*(\[[\s\S]*?\]);/);
  if (!match) return [];
  try {
    const evaluated = new Function(`return (${match[1]});`)();
    if (Array.isArray(evaluated)) {
      return evaluated.filter(
        (item): item is PropEntry =>
          item && typeof item.name === "string" && typeof item.type === "string"
      );
    }
  } catch {
    // Fallback if a doc page has non-literal props expressions
  }
  return [];
}

interface PlayerDoc {
  slug: string;
  title: string;
  description: string;
  snippets: Array<{ name: string; code: string }>;
}

function extractSnippets(frontmatter: string): Array<{ name: string; code: string }> {
  const results: Array<{ name: string; code: string }> = [];
  const regex = /const\s+(\w+Snippet)\s*=\s*`([\s\S]*?)`;/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(frontmatter)) !== null) {
    results.push({
      name: match[1],
      code: match[2].replace(/\\`/g, "`").replace(/\\\$/g, "$").trim(),
    });
  }
  return results;
}

function parsePlayerDocPage(slug: string, src: string): PlayerDoc {
  const frontmatter = extractFrontmatter(src);
  const body = src.replace(/^---\r?\n[\s\S]*?\r?\n---/, "");

  const h1Match = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const headerPMatch =
    body.match(/<header[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>[\s\S]*?<\/header>/) ??
    body.match(/<section[\s\S]*?<h1[^>]*>[\s\S]*?<\/h1>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/);

  const fallbackTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    slug,
    title: h1Match ? stripHtmlAndJsx(h1Match[1]) : fallbackTitle,
    description: headerPMatch ? stripHtmlAndJsx(headerPMatch[1]) : "",
    snippets: extractSnippets(frontmatter),
  };
}

function loadSidebarCategoryMap(): Map<string, string> {
  const map = new Map<string, string>();
  if (!existsSync(LAYOUT_PATH)) return map;
  const src = readFileSync(LAYOUT_PATH, "utf8");
  const groupsMatch =
    src.match(/const\s+UI_SIDEBAR_GROUPS\s*=\s*(\[[\s\S]*?\n\]);/) ??
    src.match(/const\s+SIDEBAR_GROUPS\s*=\s*(\[[\s\S]*?\n\]);/);
  if (!groupsMatch) return map;
  try {
    const groups = new Function(`return (${groupsMatch[1]});`)();
    if (Array.isArray(groups)) {
      for (const group of groups) {
        if (!group || typeof group.title !== "string" || !Array.isArray(group.items)) continue;
        for (const item of group.items) {
          if (item && typeof item.id === "string") {
            map.set(item.id, group.title);
          }
        }
      }
    }
  } catch {
    // Fall back to per-page category attribute if layout structure changes
  }
  return map;
}

function parseDocPage(slug: string, src: string, sidebarCategories: Map<string, string>): ComponentDoc {
  const frontmatter = extractFrontmatter(src);
  const body = src.replace(/^---\r?\n[\s\S]*?\r?\n---/, "");

  const categoryMatch = body.match(/category="([^"]+)"/);
  const h1Match = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const headerPMatch = body.match(/<header[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>[\s\S]*?<\/header>/);

  const fallbackTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    slug,
    title: h1Match ? stripHtmlAndJsx(h1Match[1]) : fallbackTitle,
    category: sidebarCategories.get(slug) ?? (categoryMatch ? categoryMatch[1] : "Components"),
    description: headerPMatch ? stripHtmlAndJsx(headerPMatch[1]) : "",
    usageCode: extractUsageCode(frontmatter),
    props: extractProps(frontmatter),
  };
}

function escapeTableCell(val: string): string {
  return val.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function formatPropsTable(props: PropEntry[]): string {
  if (props.length === 0) return "";
  const lines = [
    "| Prop | Type | Default | Description |",
    "| :--- | :--- | :--- | :--- |",
  ];
  for (const p of props) {
    const def = p.defaultVal ? `\`${escapeTableCell(p.defaultVal)}\`` : "—";
    lines.push(
      `| \`${escapeTableCell(p.name)}\` | \`${escapeTableCell(p.type)}\` | ${def} | ${escapeTableCell(p.description)} |`
    );
  }
  return lines.join("\n");
}

function main() {
  mkdirSync(PUBLIC_DIR, { recursive: true });

  // Sync AGENTS.md and DESIGN.md to public/ so they are served over HTTP
  if (existsSync(AGENTS_SRC)) {
    writeFileSync(join(PUBLIC_DIR, "AGENTS.md"), readFileSync(AGENTS_SRC, "utf8"));
  }
  if (existsSync(DESIGN_SRC)) {
    writeFileSync(join(PUBLIC_DIR, "DESIGN.md"), readFileSync(DESIGN_SRC, "utf8"));
  }

  const files = readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith(".astro"))
    .sort();

  const sidebarCategories = loadSidebarCategoryMap();
  const docs: ComponentDoc[] = [];
  for (const file of files) {
    const slug = file.replace(/\.astro$/, "");
    if (NON_COMPONENT_SLUGS.has(slug)) continue;
    const raw = readFileSync(join(DOCS_DIR, file), "utf8");
    docs.push(parseDocPage(slug, raw, sidebarCategories));
  }

  // Group by category for clean llms.txt index
  const byCategory = new Map<string, ComponentDoc[]>();
  for (const doc of docs) {
    const list = byCategory.get(doc.category) ?? [];
    list.push(doc);
    byCategory.set(doc.category, list);
  }

  const categoryOrder = [
    "Audio & Media",
    "Actions & Inputs",
    "Layout & Surfaces",
    "Overlays & Menus",
    "Feedback & Display",
    "Components",
  ];
  const sortedCategories = Array.from(byCategory.keys()).sort((a, b) => {
    const ia = categoryOrder.indexOf(a);
    const ib = categoryOrder.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  const playerDocs: PlayerDoc[] = [];
  if (existsSync(PLAYER_DOCS_DIR)) {
    const playerFiles = readdirSync(PLAYER_DOCS_DIR)
      .filter((f) => f.endsWith(".astro") && f !== "index.astro")
      .sort((a, b) => {
        const sa = a.replace(/\.astro$/, "");
        const sb = b.replace(/\.astro$/, "");
        const ia = PLAYER_DOC_ORDER.indexOf(sa);
        const ib = PLAYER_DOC_ORDER.indexOf(sb);
        if (ia === -1 && ib === -1) return sa.localeCompare(sb);
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
    for (const file of playerFiles) {
      const slug = file.replace(/\.astro$/, "");
      const raw = readFileSync(join(PLAYER_DOCS_DIR, file), "utf8");
      playerDocs.push(parsePlayerDocPage(slug, raw));
    }
  }

  // 1. Build llms.txt (compact index)
  const llmsLines: string[] = [
    "# Rekodo",
    "",
    "> Nocturnal React UI component library (`@rekodo/react`) and headless audio/video playback engine (`@rekodo/player`) for indie music & culture — presentational audio decks, video monitor, HLS/DASH streaming, stage setlists, physical media packaging, and accessible React + Tailwind Variants primitives.",
    "",
    "## Quick Install",
    "",
    "```bash",
    "bun add @rekodo/react",
    "bun add @rekodo/player # optional headless audio/video engine",
    "```",
    "",
    "Import the stylesheet once at your app entry point:",
    "",
    "```tsx",
    'import "@rekodo/react/styles.css";',
    "```",
    "",
    "## AI & Agent Resources",
    "",
    "- [Full Documentation (Single File)](/llms-full.txt): Complete props, usage examples, `@rekodo/player` engine guides, and theme tokens.",
    "- [Agent Skills](/docs/agent-skills): Portable SKILL.md instruction package (`skills/rekodo/`) for coding agents.",
    "- [AGENTS.md](/AGENTS.md): Coding rules, conventions, and audio/video wiring guidelines for AI agents.",
    "- [DESIGN.md](/DESIGN.md): Visual design system, color restraint rules, typography, and spacing tokens.",
    "",
    "## Getting Started",
    "",
    "- [Introduction](/docs/introduction): Philosophy and audio-first design principles.",
    "- [Installation](/docs/installation): Package installation and Tailwind CSS setup.",
    "- [Theming](/docs/theming): CSS custom properties (`--rkd-*`) and dark nocturnal tokens.",
    "- [All Components](/docs/components): Visual directory of every component.",
    "",
  ];

  if (playerDocs.length > 0) {
    llmsLines.push("## Rekodo Player (`@rekodo/player`)", "");
    for (const item of playerDocs) {
      const desc = item.description ? `: ${item.description}` : "";
      llmsLines.push(`- [${item.title}](/docs/player/${item.slug})${desc}`);
    }
    llmsLines.push("");
  }

  for (const cat of sortedCategories) {
    const items = byCategory.get(cat) ?? [];
    llmsLines.push(`## ${cat}`, "");
    for (const item of items) {
      const desc = item.description ? `: ${item.description}` : "";
      llmsLines.push(`- [${item.title}](/docs/${item.slug})${desc}`);
    }
    llmsLines.push("");
  }

  writeFileSync(join(PUBLIC_DIR, "llms.txt"), llmsLines.join("\n").trim() + "\n");

  // 2. Build llms-full.txt (complete single-file reference)
  const tokensCss = existsSync(TOKENS_PATH) ? readFileSync(TOKENS_PATH, "utf8").trim() : "";
  const designMd = existsSync(DESIGN_SRC) ? readFileSync(DESIGN_SRC, "utf8").trim() : "";

  const fullLines: string[] = [
    "# Rekodo — Full Documentation for LLMs",
    "",
    "> Auto-generated complete reference covering `@rekodo/react` (UI), `@rekodo/player` (headless audio/video/streaming engine), design rules, CSS theme tokens, and all components.",
    "",
    "## Installation",
    "",
    "```bash",
    "bun add @rekodo/react",
    "bun add @rekodo/player",
    "```",
    "",
    "```tsx",
    'import "@rekodo/react/styles.css";',
    'import { CassettePlayer, VideoPlayer, Waveform, Setlist } from "@rekodo/react";',
    'import { useAudioPlayer, useVideoPlayer } from "@rekodo/player/react";',
    "```",
    "",
    "---",
    "",
    designMd,
    "",
    "---",
    "",
    "## Theme Tokens (`packages/react/src/theme/tokens.css`)",
    "",
    "```css",
    tokensCss,
    "```",
    "",
    "---",
    "",
  ];

  if (playerDocs.length > 0) {
    fullLines.push(`## Rekodo Player Reference (\`@rekodo/player\`)`, "");
    for (const item of playerDocs) {
      fullLines.push(`### ${item.title}`);
      fullLines.push(`- Docs: \`/docs/player/${item.slug}\``);
      if (item.description) {
        fullLines.push(`- Description: ${item.description}`);
      }
      fullLines.push("");
      for (const snippet of item.snippets) {
        const lang = snippet.name === "installSnippet" ? "bash" : "tsx";
        fullLines.push(`\`\`\`${lang}`, snippet.code, "```", "");
      }
    }
    fullLines.push("---", "");
  }

  fullLines.push(`## Component API Reference (${docs.length} Components)`, "");

  for (const cat of sortedCategories) {
    const items = byCategory.get(cat) ?? [];
    fullLines.push(`### Category: ${cat}`, "");
    for (const item of items) {
      fullLines.push(`#### ${item.title}`);
      fullLines.push(`- Docs: \`/docs/${item.slug}\``);
      if (item.description) {
        fullLines.push(`- Description: ${item.description}`);
      }
      fullLines.push("");

      if (item.usageCode) {
        fullLines.push("```tsx", item.usageCode, "```", "");
      }

      if (item.props.length > 0) {
        fullLines.push(formatPropsTable(item.props), "");
      }
    }
  }

  writeFileSync(join(PUBLIC_DIR, "llms-full.txt"), fullLines.join("\n").trim() + "\n");

  console.log(
    `Generated llms.txt, llms-full.txt, AGENTS.md, and DESIGN.md in public/ (${docs.length} UI components, ${playerDocs.length} player guides indexed).`
  );
}

main();
