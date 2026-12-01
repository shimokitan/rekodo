import React, { useState } from "react";
import { Avatar, AvatarGroup, Badge, type AvatarStatus } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const USER_ROW_CODE = `import { Avatar, Badge } from "@rekodo/react";

export function UserProfileHeader() {
  return (
    <div className="flex flex-col gap-4">
      {/* Verified Artist (icon-only checkmark badge beside name) */}
      <div className="flex items-center gap-3">
        <Avatar fallback="YN" size="lg" status="online" />
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-white">Yuki Nagano</span>
            <Badge role="verified" iconOnly size="sm" />
          </div>
          <span className="text-xs text-zinc-400">@yukinagano · Modular Synth</span>
        </div>
      </div>

      {/* Resident DJ */}
      <div className="flex items-center gap-3">
        <Avatar fallback="SM" size="lg" variant="stamp" status="busy" />
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-white">Shinjuku Midnight</span>
            <Badge role="resident" iconOnly size="sm" />
          </div>
          <span className="text-xs text-zinc-400">@shinjuku_live · Live Resident</span>
        </div>
      </div>

      {/* Acoustic Architect */}
      <div className="flex items-center gap-3">
        <Avatar fallback="KT" size="lg" status="away" />
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-white">Kenji Takahashi</span>
            <Badge role="architect" iconOnly size="sm" />
          </div>
          <span className="text-xs text-zinc-400">@kenjit · Sound Architect</span>
        </div>
      </div>
    </div>
  );
}`;

const PRESENCE_CODE = `import { Avatar } from "@rekodo/react";

export function PresenceAvatars() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar fallback="ON" size="lg" status="online" />
      <Avatar fallback="BS" size="lg" status="busy" />
      <Avatar fallback="AW" size="lg" status="away" />
      <Avatar fallback="OF" size="lg" status="offline" />
    </div>
  );
}`;

export function AvatarDemo() {
  const [size, setSize] = useState<"xs" | "sm" | "md" | "lg" | "xl">("lg");
  const [shape, setShape] = useState<"circle" | "rounded" | "square" | "sharp">("circle");
  const [variant, setVariant] = useState<"default" | "stamp">("default");
  const [status, setStatus] = useState<AvatarStatus | "none">("online");

  const playgroundCode = `import { Avatar } from "@rekodo/react";

export function Example() {
  return (
    <Avatar
      fallback="YN"
      size="${size}"
      shape="${shape}"${variant === "stamp" ? '\n      variant="stamp"' : ""}${
    status !== "none" ? `\n      status="${status}"` : ""
  }
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Avatar"
        description="Circle, rounded, square, and sharp silhouettes with online, busy, away, and offline presence dots."
        filename="avatar-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={() => {
          setSize("lg");
          setShape("circle");
          setVariant("default");
          setStatus("online");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Size
              </span>
              <div className="inline-flex gap-1">
                {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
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

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Shape
              </span>
              <div className="inline-flex gap-1">
                {(["circle", "rounded", "square", "sharp"] as const).map((sh) => (
                  <button
                    key={sh}
                    type="button"
                    onClick={() => setShape(sh)}
                    className={`rounded-lg px-2 py-1 capitalize cursor-pointer ${
                      shape === sh
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {sh}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVariant((v) => (v === "stamp" ? "default" : "stamp"))}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                variant === "stamp"
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Stamp Frame: {variant === "stamp" ? "On" : "Off"}
            </button>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Status
              </span>
              <div className="inline-flex gap-1">
                {(["online", "busy", "away", "offline", "none"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(st)}
                    className={`rounded-lg px-2 py-1 capitalize cursor-pointer ${
                      status === st
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center justify-center gap-7">
          <Avatar
            size={size}
            shape={shape}
            variant={variant}
            status={status === "none" ? undefined : status}
            fallback="YN"
          />
          <AvatarGroup max={3}>
            <Avatar fallback="AK" />
            <Avatar fallback="YN" />
            <Avatar fallback="RS" />
            <Avatar fallback="MK" />
            <Avatar fallback="JT" />
          </AvatarGroup>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="presence"
        title="Presence Status Dots"
        description="Attach online, busy, away, and offline presence indicators directly to Avatar."
        filename="presence-avatars.tsx"
        code={PRESENCE_CODE}
        minHeight={160}
      >
        <div className="flex flex-wrap items-center justify-center gap-7">
          <Avatar fallback="ON" size="lg" status="online" />
          <Avatar fallback="BS" size="lg" status="busy" />
          <Avatar fallback="AW" size="lg" status="away" />
          <Avatar fallback="OF" size="lg" status="offline" />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="profile-header"
        title="Display Name + Badge Pattern"
        description="The recommended pattern: Avatar displays the face & presence dot, while Badge (Verified, Resident, Architect) sits beside the display name."
        filename="user-profile-header.tsx"
        code={USER_ROW_CODE}
        minHeight={220}
      >
        <div className="w-full max-w-sm rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-5 space-y-4">
          <div className="flex items-center gap-3">
            <Avatar fallback="YN" size="lg" status="online" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-white">Yuki Nagano</span>
                <Badge role="verified" iconOnly size="sm" />
              </div>
              <span className="text-xs text-zinc-400">@yukinagano · Modular Synth</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Avatar fallback="SM" size="lg" variant="stamp" status="busy" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-white">Shinjuku Midnight</span>
                <Badge role="resident" iconOnly size="sm" />
              </div>
              <span className="text-xs text-zinc-400">@shinjuku_live · Live Resident</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Avatar fallback="KT" size="lg" status="away" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-white">Kenji Takahashi</span>
                <Badge role="architect" iconOnly size="sm" />
              </div>
              <span className="text-xs text-zinc-400">@kenjit · Sound Architect</span>
            </div>
          </div>
        </div>
      </ComponentPreview>
    </div>
  );
}
