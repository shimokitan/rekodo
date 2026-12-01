import React, { useState } from "react";
import { Textarea } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const TEXTAREA_CODE = `import { Textarea } from "@rekodo/react";

export function TextareaExample() {
  return (
    <div className="w-full max-w-md space-y-4">
      <Textarea
        placeholder="Write album liner notes..."
        maxLength={240}
        showCount
      />
      <Textarea
        variant="subtle"
        placeholder="Subtle surface variant..."
      />
    </div>
  );
}`;

export function TextareaDemo() {
  const [variant, setVariant] = useState<"default" | "subtle" | "ghost">("default");
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Textarea"
        description="Multiline text field sharing Rekodo Input focus rings, custom scrollbar, and optional character counter."
        filename="textarea-example.tsx"
        code={TEXTAREA_CODE}
        minHeight={220}
        onReset={() => {
          setVariant("default");
          setInvalid(false);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Variant</span>
              <div className="inline-flex gap-1">
                {(["default", "subtle", "ghost"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-lg px-2 py-1 capitalize cursor-pointer ${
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
            <button
              type="button"
              onClick={() => setInvalid((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                invalid
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Invalid: {invalid ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <div className="w-full max-w-md">
          <Textarea
            variant={variant}
            invalid={invalid}
            maxLength={240}
            showCount
            placeholder="Write album liner notes, credits, or recording details..."
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
