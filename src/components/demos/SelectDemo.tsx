import React, { useState } from "react";
import { Select, type SelectOption } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SPEED_OPTIONS: SelectOption[] = [
  { value: "33", label: "33⅓ RPM", description: "Standard 12-inch LP pressing" },
  { value: "45", label: "45 RPM", description: "7-inch single or audiophile EP" },
  { value: "78", label: "78 RPM", description: "Vintage shellac archival playback" },
  { value: "digital", label: "24-bit / 96kHz FLAC", description: "Lossless digital master" },
];

const SELECT_CODE = `import { useState } from "react";
import { Select } from "@rekodo/react";

const options = [
  { value: "33", label: "33⅓ RPM", description: "Standard 12-inch LP pressing" },
  { value: "45", label: "45 RPM", description: "7-inch single or audiophile EP" },
  { value: "78", label: "78 RPM", description: "Vintage shellac archival playback" },
];

export function SelectExample() {
  const [speed, setSpeed] = useState("33");
  return <Select options={options} value={speed} onValueChange={setSpeed} />;
}`;

export function SelectDemo() {
  const [value, setValue] = useState("33");
  const [size, setSize] = useState<"sm" | "default" | "lg">("default");

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Select"
        description="Keyboard-navigable dropdown select with optional item descriptions and custom scrollbar."
        filename="select-example.tsx"
        code={SELECT_CODE}
        minHeight={260}
        onReset={() => {
          setValue("33");
          setSize("default");
        }}
        controls={
          <div className="flex items-center gap-2 text-xs">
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
        }
      >
        <div className="w-full max-w-xs">
          <Select
            options={SPEED_OPTIONS}
            value={value}
            onValueChange={setValue}
            size={size}
            placeholder="Choose playback speed..."
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
