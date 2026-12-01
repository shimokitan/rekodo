import React, { useState } from "react";
import { Knob } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const KNOB_CODE = `import { useState } from "react";
import { Knob } from "@rekodo/react";

export function ReceiverControls() {
  const [gain, setGain] = useState(64);
  const [bass, setBass] = useState(3);
  const [treble, setTreble] = useState(-2);

  return (
    <div className="flex items-center gap-8">
      <Knob label="Gain" value={gain} onValueChange={setGain} unit="%" />
      <Knob label="Bass" min={-10} max={10} value={bass} onValueChange={setBass} unit=" dB" />
      <Knob label="Treble" min={-10} max={10} value={treble} onValueChange={setTreble} unit=" dB" />
    </div>
  );
}`;

export function KnobDemo() {
  const [val, setVal] = useState(68);
  const [size, setSize] = useState<"sm" | "default" | "lg">("default");

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Rotary Knob"
        description="Rotary receiver dial supporting vertical drag, mouse wheel adjustments, and arrow-key controls."
        filename="knob-example.tsx"
        code={KNOB_CODE}
        minHeight={220}
        onReset={() => {
          setVal(68);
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
        <div className="flex items-center justify-center gap-10">
          <Knob
            label="Master Volume"
            size={size}
            value={val}
            onValueChange={setVal}
            unit="%"
          />
          <Knob
            label="Tube Drive"
            size={size}
            defaultValue={42}
            min={0}
            max={100}
            unit=" dB"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
