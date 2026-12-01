import React, { useState } from "react";
import { Button } from "@rekodo/react";
import { Sparkles, Play, Volume2, ArrowRight } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "brutalist"
  | "poster";
type ButtonSize = "sm" | "default" | "lg" | "icon";

const VARIANTS_CODE = `import { Button } from "@rekodo/react";

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="brutalist">Sign In</Button>
      <Button variant="poster">Join Now</Button>
    </div>
  );
}`;

const SIZES_CODE = `import { Button } from "@rekodo/react";
import { Volume2 } from "lucide-react";

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" variant="outline" aria-label="Volume">
        <Volume2 className="h-4 w-4" />
      </Button>
    </div>
  );
}`;

const STATES_CODE = `import { useState } from "react";
import { Button } from "@rekodo/react";
import { Play, Sparkles } from "lucide-react";

export function ButtonStates() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setClicks((c) => c + 1)}>
        <Play className="h-3.5 w-3.5" />
        Clicked {clicks} {clicks === 1 ? "time" : "times"}
      </Button>
      <Button variant="outline">
        <Sparkles className="h-3.5 w-3.5" />
        With Icon
      </Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
    </div>
  );
}`;

export function ButtonDemo() {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [size, setSize] = useState<ButtonSize>("default");
  const [disabled, setDisabled] = useState(false);
  const [withIcon, setWithIcon] = useState(true);
  const [clicks, setClicks] = useState(0);

  const playgroundCode = `import { Button } from "@rekodo/react";${
    withIcon || size === "icon"
      ? `\nimport { ${size === "icon" ? "Volume2" : "ArrowRight"} } from "lucide-react";`
      : ""
  }

export function Example() {
  return (
    <Button${variant !== "default" ? ` variant="${variant}"` : ""}${
      size !== "default" ? ` size="${size}"` : ""
    }${disabled ? " disabled" : ""}${size === "icon" ? ` aria-label="Volume"` : ""}>
      ${
        size === "icon"
          ? `<Volume2 className="h-4 w-4" />`
          : withIcon
          ? `Get Started\n      <ArrowRight className="h-4 w-4" />`
          : `Get Started`
      }
    </Button>
  );
}`;

  const resetPlayground = () => {
    setVariant("default");
    setSize("default");
    setDisabled(false);
    setWithIcon(true);
  };

  return (
    <div className="space-y-10">
      {/* Interactive Playground */}
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Configure props below — switch to the Code tab to inspect the live JSX."
        filename="button-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={resetPlayground}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex flex-wrap gap-1">
                {(
                  [
                    "default",
                    "secondary",
                    "outline",
                    "ghost",
                    "danger",
                    "brutalist",
                    "poster",
                  ] as const
                ).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize transition-all cursor-pointer ${
                      variant === v
                        ? "bg-violet-600 text-white shadow-xs"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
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
                {(["sm", "default", "lg", "icon"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] font-medium transition-all cursor-pointer ${
                      size === s
                        ? "bg-violet-600 text-white shadow-xs"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWithIcon((prev) => !prev)}
                disabled={size === "icon"}
                className={`rounded-lg border px-2.5 py-1 font-medium transition-all cursor-pointer disabled:opacity-40 ${
                  withIcon && size !== "icon"
                    ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                }`}
              >
                Icon: {withIcon && size !== "icon" ? "On" : "Off"}
              </button>

              <button
                type="button"
                onClick={() => setDisabled((prev) => !prev)}
                className={`rounded-lg border px-2.5 py-1 font-medium transition-all cursor-pointer ${
                  disabled
                    ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                }`}
              >
                Disabled: {disabled ? "On" : "Off"}
              </button>
            </div>
          </div>
        }
      >
        <Button
          variant={variant}
          size={size}
          disabled={disabled}
          aria-label={size === "icon" ? "Volume" : undefined}
        >
          {size === "icon" ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <>
              Get Started
              {withIcon && <ArrowRight className="h-4 w-4" />}
            </>
          )}
        </Button>
      </ComponentPreview>

      {/* Variants */}
      <ComponentPreview
        id="variants"
        title="Variants"
        description="Seven styles covering standard actions plus sharp Shimokitazawa brutalist and flyer poster slabs."
        filename="button-variants.tsx"
        code={VARIANTS_CODE}
        minHeight={180}
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="default">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="brutalist">Sign In</Button>
          <Button variant="poster">Join Now</Button>
        </div>
      </ComponentPreview>

      {/* Sizes */}
      <ComponentPreview
        id="sizes"
        title="Sizes"
        description="Proportional button scales including a square icon-only size."
        filename="button-sizes.tsx"
        code={SIZES_CODE}
        minHeight={180}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" variant="outline" aria-label="Volume">
            <Volume2 className="h-4 w-4" />
          </Button>
        </div>
      </ComponentPreview>

      {/* Interactive & Icons */}
      <ComponentPreview
        id="states"
        title="Interactive & Icons"
        description="Pair with Lucide icons, stateful click handlers, and accessible disabled styling."
        filename="button-states.tsx"
        code={STATES_CODE}
        minHeight={180}
        onReset={() => setClicks(0)}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="default" onClick={() => setClicks((c) => c + 1)}>
            <Play className="h-3.5 w-3.5" />
            Clicked {clicks} {clicks === 1 ? "time" : "times"}
          </Button>
          <Button variant="outline">
            <Sparkles className="h-3.5 w-3.5" />
            With Icon
          </Button>
          <Button variant="secondary" disabled>
            Disabled
          </Button>
        </div>
      </ComponentPreview>
    </div>
  );
}
