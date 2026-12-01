import React, { useState } from "react";
import { Slider } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const FADER_CODE = `import { Slider } from "@rekodo/react";

export function MixerFaders() {
  return (
    <div className="w-full max-w-sm space-y-5">
      <Slider variant="fader" label="Master Gain" defaultValue={78} showValue formatValue={(v) => \`\${v}%\`} />
      <Slider variant="fader" label="Warmth / Tube" defaultValue={62} showValue formatValue={(v) => \`+\${v} dB\`} />
      <Slider variant="fader" label="Vinyl Crackle" defaultValue={24} showValue formatValue={(v) => \`\${v}%\`} />
    </div>
  );
}`;

export function SliderDemo() {
  const [value, setValue] = useState(65);
  const [variant, setVariant] = useState<"default" | "fader" | "tape">("default");
  const [color, setColor] = useState<"violet" | "rose" | "amber" | "emerald" | "zinc">("violet");
  const [size, setSize] = useState<"sm" | "default" | "lg">("default");

  const playgroundCode = `import { Slider } from "@rekodo/react";

export function Example() {
  return (
    <Slider${variant !== "default" ? ` variant="${variant}"` : ""}${
    color !== "violet" ? ` color="${color}"` : ""
  }${size !== "default" ? ` size="${size}"` : ""}
      label="Output Level"
      defaultValue={${value}}
      showValue
      formatValue={(v) => \`\${v}%\`}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Pointer-draggable and keyboard-accessible range slider with an analog mixer fader variant."
        filename="slider-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={() => {
          setValue(65);
          setVariant("default");
          setColor("violet");
          setSize("default");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Variant</span>
              <div className="inline-flex gap-1">
                {(["default", "fader", "tape"] as const).map((v) => (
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
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Color</span>
              <div className="inline-flex gap-1">
                {(["violet", "rose", "amber", "emerald", "zinc"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      color === c
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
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
          </div>
        }
      >
        <div className="w-full max-w-sm">
          <Slider
            variant={variant}
            color={color}
            size={size}
            value={value}
            onValueChange={setValue}
            label="Output Level"
            showValue
            formatValue={(v) => `${v}%`}
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="fader"
        title="Analog Fader Deck"
        description="Use the fader variant for hi-fi audio mixers, EQ controls, and tactile settings."
        filename="slider-fader.tsx"
        code={FADER_CODE}
        minHeight={220}
      >
        <div className="w-full max-w-sm space-y-5">
          <Slider variant="fader" label="Master Gain" defaultValue={78} showValue formatValue={(v) => `${v}%`} />
          <Slider variant="fader" label="Warmth / Tube" defaultValue={62} showValue formatValue={(v) => `+${v} dB`} />
          <Slider variant="fader" label="Vinyl Crackle" defaultValue={24} showValue formatValue={(v) => `${v}%`} />
        </div>
      </ComponentPreview>
    </div>
  );
}
