import React, { useState } from "react";
import { Badge } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

type BadgeSize = "sm" | "default" | "lg";

const SEMANTIC_CODE = `import { Badge } from "@rekodo/react";

export function SemanticBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="default">Default</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="live">LIVE</Badge>
    </div>
  );
}`;

const INDICATORS_CODE = `import { Badge } from "@rekodo/react";

export function IndicatorBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge indicator="online" pulse>Live Stream</Badge>
      <Badge indicator="active" pulse>33 RPM Deck</Badge>
      <Badge indicator="idle">Soundcheck</Badge>
      <Badge indicator="busy">Recording</Badge>
      <Badge indicator="offline" variant="outline">Muted</Badge>
    </div>
  );
}`;

const ROLE_BADGES_CODE = `import { Badge } from "@rekodo/react";

export function RoleBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge role="verified" />
      <Badge role="resident" />
      <Badge role="architect" />
      <Badge role="verified" iconOnly />
    </div>
  );
}`;

export function BadgeDemo() {
  const [variant, setVariant] = useState<string>("primary");
  const [size, setSize] = useState<BadgeSize>("default");
  const [pulse, setPulse] = useState(false);

  const playgroundCode = `import { Badge } from "@rekodo/react";

export function Example() {
  return (
    <Badge variant="${variant}"${size !== "default" ? ` size="${size}"` : ""}${pulse ? " pulse" : ""}>
      ${variant.toUpperCase()}
    </Badge>
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Badge"
        description="Toggle semantic variants, sizes, and radar pulse rings."
        filename="badge-playground.tsx"
        code={playgroundCode}
        minHeight={180}
        onReset={() => {
          setVariant("primary");
          setSize("default");
          setPulse(false);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex flex-wrap gap-1">
                {(["default", "primary", "success", "warning", "danger", "outline", "live"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      variant === v
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Size
              </span>
              <div className="inline-flex gap-1">
                {(["sm", "default", "lg"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] cursor-pointer ${
                      size === s
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPulse((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                pulse
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Pulse: {pulse ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <Badge variant={variant as any} size={size} pulse={pulse}>
          {variant}
        </Badge>
      </ComponentPreview>

      <ComponentPreview
        id="semantic"
        title="Semantic Color Variants"
        description="Standard color tags for media formats, pricing, and playback state."
        filename="semantic-badges.tsx"
        code={SEMANTIC_CODE}
        minHeight={160}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="live">LIVE</Badge>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="indicators"
        title="Presence Indicators & Pulsing Dots"
        description="Attach live status dots to any badge with animated radar rings."
        filename="indicator-badges.tsx"
        code={INDICATORS_CODE}
        minHeight={160}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Badge indicator="online" pulse>Live Stream</Badge>
          <Badge indicator="active" pulse>33 RPM Deck</Badge>
          <Badge indicator="idle">Soundcheck</Badge>
          <Badge indicator="busy">Recording</Badge>
          <Badge indicator="offline" variant="outline">Muted</Badge>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="roles"
        title="Identity Seals (Verified, Residents & Architects)"
        description="Built-in role seals with vector emblems for artists, engineers, and venue residents."
        filename="role-badges.tsx"
        code={ROLE_BADGES_CODE}
        minHeight={160}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Badge role="verified" />
          <Badge role="resident" />
          <Badge role="architect" />
          <Badge role="verified" iconOnly />
          <Badge role="resident" iconOnly />
          <Badge role="architect" iconOnly />
        </div>
      </ComponentPreview>
    </div>
  );
}
