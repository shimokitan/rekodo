import React from "react";
import { Card, Button, Badge } from "@rekodo/react";
import { Sparkles, Terminal } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const CARDS_CODE = `import { Card, Button, Badge } from "@rekodo/react";
import { Sparkles, Terminal } from "lucide-react";

export function CardExamples() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <Card
        title="Telemetry Unit"
        icon={<Terminal className="h-4 w-4" />}
        headerAction={<Badge variant="success">Active</Badge>}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Card component with an integrated technical header strip, optional icon slot,
            and status badge action area.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="ghost">Cancel</Button>
            <Button size="sm" variant="default">Deploy</Button>
          </div>
        </div>
      </Card>

      <Card
        title="Atmospheric Surface"
        icon={<Sparkles className="h-4 w-4 text-violet-500" />}
        headerAction={<Badge variant="primary">Glass</Badge>}
      >
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Translucent dark backdrop-blur container designed for media dashboards
          and modular layout systems.
        </p>
      </Card>
    </div>
  );
}`;

const POSTER_CARD_CODE = `import { Card, Button, Badge } from "@rekodo/react";

export function PosterCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <Card
        variant="poster"
        accent="rose"
        title="Shelter — Basement Set"
        headerAction={<Badge variant="danger">Doors 20:00</Badge>}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Sharp corner-bracketed flyer card with zero rounded radii and live-house crimson framing.
          </p>
          <div className="flex justify-end pt-1">
            <Button size="sm" variant="poster">Reserve Pass</Button>
          </div>
        </div>
      </Card>

      <Card
        variant="poster"
        accent="violet"
        title="Late Night Vinyl Session"
        headerAction={<Badge variant="primary">Side B</Badge>}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Violet-accented rectangular container for nocturnal listening sessions and setlists.
          </p>
          <div className="flex justify-end pt-1">
            <Button size="sm" variant="brutalist">Listen Now</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}`;

const SIMPLE_CARD_CODE = `import { Card, Badge } from "@rekodo/react";
import { Terminal } from "lucide-react";

export function MinimalCard() {
  return (
    <Card
      title="Session Log"
      icon={<Terminal className="h-4 w-4" />}
      headerAction={<Badge variant="outline">v0.1.0</Badge>}
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Stream initialized at 48kHz / 24-bit PCM with zero dropped frames.
      </p>
    </Card>
  );
}`;

export function CardDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="examples"
        title="Dashboard Cards"
        description="Structured glassmorphic cards with header strips, icon slots, and action areas."
        filename="card-examples.tsx"
        code={CARDS_CODE}
        minHeight={260}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <Card
            title="Telemetry Unit"
            icon={<Terminal className="h-4 w-4" />}
            headerAction={<Badge variant="success">Active</Badge>}
          >
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Card component with an integrated technical header strip, optional icon slot, and
                status badge action area.
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
                <Button size="sm" variant="default">
                  Deploy
                </Button>
              </div>
            </div>
          </Card>

          <Card
            title="Atmospheric Surface"
            icon={<Sparkles className="h-4 w-4 text-violet-500" />}
            headerAction={<Badge variant="primary">Glass</Badge>}
          >
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Translucent dark backdrop-blur container designed for media dashboards and modular
              layout systems.
            </p>
          </Card>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="poster"
        title="Poster Variant"
        description="Sharp rectangular Shimokitazawa flyer cards with corner brackets and crimson or violet accents."
        filename="card-poster.tsx"
        code={POSTER_CARD_CODE}
        minHeight={240}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <Card
            variant="poster"
            accent="rose"
            title="Shelter — Basement Set"
            headerAction={<Badge variant="danger">Doors 20:00</Badge>}
          >
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Sharp corner-bracketed flyer card with zero rounded radii and live-house crimson
                framing.
              </p>
              <div className="flex justify-end pt-1">
                <Button size="sm" variant="poster">
                  Reserve Pass
                </Button>
              </div>
            </div>
          </Card>

          <Card
            variant="poster"
            accent="violet"
            title="Late Night Vinyl Session"
            headerAction={<Badge variant="primary">Side B</Badge>}
          >
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Violet-accented rectangular container for nocturnal listening sessions and setlists.
              </p>
              <div className="flex justify-end pt-1">
                <Button size="sm" variant="brutalist">
                  Listen Now
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="compact"
        title="Compact Telemetry Card"
        description="Lightweight card with an icon, header label, and status badge."
        filename="card-minimal.tsx"
        code={SIMPLE_CARD_CODE}
        minHeight={200}
      >
        <div className="w-full max-w-sm">
          <Card
            title="Session Log"
            icon={<Terminal className="h-4 w-4" />}
            headerAction={<Badge variant="outline">v0.1.0</Badge>}
          >
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Stream initialized at 48kHz / 24-bit PCM with zero dropped frames.
            </p>
          </Card>
        </div>
      </ComponentPreview>
    </div>
  );
}
