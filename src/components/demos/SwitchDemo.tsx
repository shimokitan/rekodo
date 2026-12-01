import React, { useState } from "react";
import { Switch } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SIZES_CODE = `import { Switch } from "@rekodo/react";

export function SwitchSizes() {
  return (
    <div className="flex flex-col gap-4">
      <Switch size="sm" defaultChecked label="Tonearm Auto-Return" />
      <Switch size="default" defaultChecked label="Hi-Fi Lossless Stream" description="Stream 24-bit FLAC over Wi-Fi" />
      <Switch size="lg" label="Vinyl Crackle Overlay" description="Subtle analog warmth texture" />
    </div>
  );
}`;

export function SwitchDemo() {
  const [checked, setChecked] = useState(true);
  const [size, setSize] = useState<"sm" | "default" | "lg">("default");
  const [disabled, setDisabled] = useState(false);

  const playgroundCode = `import { Switch } from "@rekodo/react";

export function Example() {
  return (
    <Switch${size !== "default" ? ` size="${size}"` : ""}${disabled ? " disabled" : ""}
      checked={${checked}}
      label="Mechanical Tonearm"
      description="Animate stylus onto the vinyl platter"
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Tactile toggle switch with subtle violet glow when active."
        filename="switch-playground.tsx"
        code={playgroundCode}
        minHeight={180}
        onReset={() => {
          setChecked(true);
          setSize("default");
          setDisabled(false);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Size</span>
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
              onClick={() => setDisabled((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                disabled
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Disabled: {disabled ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <Switch
          size={size}
          checked={checked}
          onCheckedChange={setChecked}
          disabled={disabled}
          label="Mechanical Tonearm"
          description="Animate stylus onto the vinyl platter"
        />
      </ComponentPreview>

      <ComponentPreview
        id="sizes"
        title="Sizes & Descriptions"
        description="Pair switches with labels and helper descriptions for clean settings panels."
        filename="switch-sizes.tsx"
        code={SIZES_CODE}
        minHeight={220}
      >
        <div className="flex flex-col gap-4">
          <Switch size="sm" defaultChecked label="Tonearm Auto-Return" />
          <Switch
            size="default"
            defaultChecked
            label="Hi-Fi Lossless Stream"
            description="Stream 24-bit FLAC over Wi-Fi"
          />
          <Switch
            size="lg"
            label="Vinyl Crackle Overlay"
            description="Subtle analog warmth texture"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
