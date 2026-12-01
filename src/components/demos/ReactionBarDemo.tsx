import React, { useState } from "react";
import { ReactionBar, type ReactionItem } from "@rekodo/react";
import { Heart, Waves, Zap, Flame, Radio } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const TRACK_REACTIONS: ReactionItem[] = [
  { id: "core", label: "LIKE", icon: <Heart className="h-3.5 w-3.5" />, count: 142, tone: "rose" },
  { id: "flux", label: "FLUX", icon: <Waves className="h-3.5 w-3.5" />, count: 89, tone: "violet" },
  { id: "spark", label: "SPARK", icon: <Zap className="h-3.5 w-3.5" />, count: 64, tone: "emerald" },
  { id: "heat", label: "FIRE", icon: <Flame className="h-3.5 w-3.5" />, count: 37, tone: "amber" },
];

export function ReactionBarDemo() {
  const [activeIds, setActiveIds] = useState<string[]>(["core", "flux"]);
  const [reactions, setReactions] = useState<ReactionItem[]>(TRACK_REACTIONS);
  const [size, setSize] = useState<"sm" | "default">("default");
  const [pulse, setPulse] = useState(false);

  const handleToggle = (id: string) => {
    setActiveIds((prev) => {
      const isAlreadyActive = prev.includes(id);
      const next = isAlreadyActive ? prev.filter((i) => i !== id) : [...prev, id];

      setReactions((current) =>
        current.map((r) =>
          r.id === id
            ? { ...r, count: (r.count ?? 0) + (isAlreadyActive ? -1 : 1) }
            : r
        )
      );

      return next;
    });
  };

  const playgroundCode = `import { useState } from "react";
import { ReactionBar } from "@rekodo/react";
import { Heart, Waves, Zap } from "lucide-react";

const reactions = [
  { id: "core", label: "LIKE", icon: <Heart className="h-3.5 w-3.5" />, count: 142, tone: "rose" },
  { id: "flux", label: "FLUX", icon: <Waves className="h-3.5 w-3.5" />, count: 89, tone: "violet" },
  { id: "spark", label: "SPARK", icon: <Zap className="h-3.5 w-3.5" />, count: 64, tone: "emerald" },
];

export function Example() {
  const [active, setActive] = useState(["core"]);

  return (
    <ReactionBar
      reactions={reactions}
      activeIds={active}${pulse ? "\n      pulse" : ""}${size !== "default" ? `\n      size="${size}"` : ""}
      onToggle={(id) => {
        setActive((prev) =>
          prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
      }}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Reaction Bar"
        description="Music feedback shard bar featuring clean solid active highlights by default, and an optional pulse prop."
        filename="reaction-bar-playground.tsx"
        code={playgroundCode}
        minHeight={180}
        onReset={() => {
          setActiveIds(["core", "flux"]);
          setReactions(TRACK_REACTIONS);
          setSize("default");
          setPulse(false);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Size
              </span>
              <div className="inline-flex gap-1">
                {(["sm", "default"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] capitalize cursor-pointer ${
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
              onClick={() => setPulse((p) => !p)}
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
        <div className="flex items-center justify-center p-4">
          <ReactionBar
            reactions={reactions}
            activeIds={activeIds}
            onToggle={handleToggle}
            size={size}
            pulse={pulse}
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
