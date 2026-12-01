import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const MANAGERS = [
  { id: "bun", label: "bun", cmd: "bun add @rekodo/react" },
  { id: "npm", label: "npm", cmd: "npm install @rekodo/react" },
  { id: "pnpm", label: "pnpm", cmd: "pnpm add @rekodo/react" },
  { id: "yarn", label: "yarn", cmd: "yarn add @rekodo/react" },
] as const;

export function PackageInstallBlock() {
  const [active, setActive] = useState<(typeof MANAGERS)[number]["id"]>("bun");
  const [copied, setCopied] = useState(false);

  const current = MANAGERS.find((m) => m.id === active) ?? MANAGERS[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(current.cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-zinc-50/90 dark:bg-[#09090d] shadow-sm dark:shadow-none">
      <div className="flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/50 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-1">
          <Terminal className="mr-2 h-3.5 w-3.5 text-violet-500" />
          {MANAGERS.map((m) => {
            const isSelected = active === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m.id)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? "bg-violet-500/15 text-violet-700 dark:text-violet-300"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/40 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto px-4 py-4 sm:px-5 font-mono text-[13px] leading-6">
        <span className="mr-3 select-none text-violet-500/80">$</span>
        <span className="font-semibold text-fuchsia-600 dark:text-fuchsia-400">
          {current.label}
        </span>{" "}
        <span className="text-violet-600 dark:text-violet-400">
          {current.cmd.split(" ")[1]}
        </span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">
          {current.cmd.split(" ").slice(2).join(" ")}
        </span>
      </div>
    </div>
  );
}
