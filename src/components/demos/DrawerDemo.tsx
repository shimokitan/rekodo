import React, { useState } from "react";
import { Drawer, Button, Switch, Slider, type DrawerSide, type DrawerSize } from "@rekodo/react";
import { SlidersHorizontal } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const DRAWER_CODE = `import { useState } from "react";
import { Drawer, Button, Switch, Slider } from "@rekodo/react";
import { SlidersHorizontal } from "lucide-react";

export function DrawerExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Deck Settings</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        side="right"
        title="Deck Calibration"
        description="Adjust turntable playback, tonearm tracking, and audio output."
        icon={<SlidersHorizontal className="h-4 w-4" />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Close</Button>
            <Button onClick={() => setOpen(false)}>Apply</Button>
          </>
        }
      >
        <div className="space-y-5">
          <Switch defaultChecked label="Mechanical Tonearm" description="Auto-drop stylus on play" />
          <Slider variant="fader" label="Output Gain" defaultValue={75} showValue formatValue={(v) => \`\${v}%\`} />
        </div>
      </Drawer>
    </>
  );
}`;

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<DrawerSide>("right");
  const [size, setSize] = useState<DrawerSize>("default");

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Drawer"
        description="Slide-over panel supporting right, left, bottom, and top edges with smooth GPU-accelerated transitions."
        filename="drawer-example.tsx"
        code={DRAWER_CODE}
        minHeight={220}
        onReset={() => {
          setOpen(false);
          setSide("right");
          setSize("default");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Side</span>
              <div className="inline-flex gap-1">
                {(["right", "left", "bottom", "top"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSide(s)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      side === s
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Size</span>
              <div className="inline-flex gap-1">
                {(["sm", "default", "lg", "full"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] cursor-pointer ${
                      size === sz
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          {(["right", "left", "bottom", "top"] as const).map((s) => (
            <Button
              key={s}
              variant={side === s ? "default" : "outline"}
              onClick={() => {
                setSide(s);
                setOpen(true);
              }}
            >
              Open {s}
            </Button>
          ))}
        </div>

        <Drawer
          open={open}
          onOpenChange={setOpen}
          side={side}
          size={size}
          title="Deck Calibration"
          description="Adjust turntable playback, tonearm tracking, and audio output settings."
          icon={<SlidersHorizontal className="h-4 w-4" />}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Close
              </Button>
              <Button onClick={() => setOpen(false)}>Apply Changes</Button>
            </>
          }
        >
          <div className="space-y-6">
            <Switch
              defaultChecked
              label="Mechanical Tonearm"
              description="Animate stylus onto the vinyl platter on play"
            />
            <Switch
              defaultChecked
              label="Lossless Hi-Fi Mode"
              description="Prioritize 24-bit FLAC stream when available"
            />
            <Slider
              variant="fader"
              label="Master Output Gain"
              defaultValue={76}
              showValue
              formatValue={(v) => `${v}%`}
            />
            <Slider
              variant="fader"
              label="Tube Warmth"
              defaultValue={48}
              showValue
              formatValue={(v) => `${v}%`}
            />
          </div>
        </Drawer>
      </ComponentPreview>
    </div>
  );
}
