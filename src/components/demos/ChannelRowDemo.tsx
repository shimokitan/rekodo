import React, { useState } from "react";
import { ChannelList, ChannelRow, type ChannelAccent } from "@rekodo/react";
import {
  Music2,
  Youtube,
  Instagram,
  ShoppingBag,
  Globe,
  Radio,
} from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const STACK_CODE = `import { ChannelList, ChannelRow } from "@rekodo/react";
import { Music2, Youtube, Instagram, ShoppingBag, Globe } from "lucide-react";

export function ArtistLinks() {
  return (
    <ChannelList className="w-full max-w-md border border-zinc-200 dark:border-zinc-900">
      <ChannelRow
        href="https://bandcamp.com"
        accent="emerald"
        category="Audio"
        title="Bandcamp"
        subtitle="Lossless vinyl & cassette pressings"
        icon={<Music2 className="h-5 w-5" />}
      />
      <ChannelRow
        href="https://youtube.com"
        accent="rose"
        category="Video"
        title="YouTube"
        subtitle="Shelter basement live archive"
        icon={<Youtube className="h-5 w-5" />}
      />
      <ChannelRow
        href="https://instagram.com"
        accent="sky"
        category="Social"
        title="Instagram"
        subtitle="@shimokita.sessions"
        icon={<Instagram className="h-5 w-5" />}
      />
      <ChannelRow
        href="https://booth.pm"
        accent="amber"
        category="Commerce"
        title="BOOTH Store"
        subtitle="Zines, stickers, and 7-inch singles"
        icon={<ShoppingBag className="h-5 w-5" />}
      />
      <ChannelRow
        href="https://shimokitan.com"
        accent="violet"
        category="Platform"
        title="Official Site"
        subtitle="Tour dates & booking"
        icon={<Globe className="h-5 w-5" />}
      />
    </ChannelList>
  );
}`;

export function ChannelRowDemo() {
  const [accent, setAccent] = useState<ChannelAccent>("emerald");
  const [withSubtitle, setWithSubtitle] = useState(true);

  const playgroundCode = `import { ChannelRow } from "@rekodo/react";
import { Radio } from "lucide-react";

export function Example() {
  return (
    <ChannelRow
      href="https://shimokitan.com"
      accent="${accent}"
      category="Broadcast"
      title="Shimokita FM"${withSubtitle ? `\n      subtitle="Late-night vinyl stream · 01:00 JST"` : ""}
      icon={<Radio className="h-5 w-5" />}
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Test color-coded left accent spines and optional subtitle metadata."
        filename="channel-row-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={() => {
          setAccent("emerald");
          setWithSubtitle(true);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Accent
              </span>
              <div className="inline-flex flex-wrap gap-1">
                {(["emerald", "rose", "sky", "amber", "violet", "zinc"] as const).map(
                  (a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setAccent(a)}
                      className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                        accent === a
                          ? "bg-violet-600 text-white"
                          : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                      }`}
                    >
                      {a}
                    </button>
                  )
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setWithSubtitle((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                withSubtitle
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Subtitle: {withSubtitle ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <div className="w-full max-w-md border border-zinc-200 dark:border-zinc-900">
          <ChannelRow
            href="https://shimokitan.com"
            accent={accent}
            category="Broadcast"
            title="Shimokita FM"
            subtitle={withSubtitle ? "Late-night vinyl stream · 01:00 JST" : undefined}
            icon={<Radio className="h-5 w-5" />}
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="stack"
        title="Artist Channel Stack"
        description="Hairline-divided ChannelList grouping streaming, video, social, and merch links by color accent."
        filename="channel-list.tsx"
        code={STACK_CODE}
        minHeight={360}
      >
        <ChannelList className="w-full max-w-md border border-zinc-200 dark:border-zinc-900">
          <ChannelRow
            href="https://bandcamp.com"
            accent="emerald"
            category="Audio"
            title="Bandcamp"
            subtitle="Lossless vinyl & cassette pressings"
            icon={<Music2 className="h-5 w-5" />}
          />
          <ChannelRow
            href="https://youtube.com"
            accent="rose"
            category="Video"
            title="YouTube"
            subtitle="Shelter basement live archive"
            icon={<Youtube className="h-5 w-5" />}
          />
          <ChannelRow
            href="https://instagram.com"
            accent="sky"
            category="Social"
            title="Instagram"
            subtitle="@shimokita.sessions"
            icon={<Instagram className="h-5 w-5" />}
          />
          <ChannelRow
            href="https://booth.pm"
            accent="amber"
            category="Commerce"
            title="BOOTH Store"
            subtitle="Zines, stickers, and 7-inch singles"
            icon={<ShoppingBag className="h-5 w-5" />}
          />
          <ChannelRow
            href="https://shimokitan.com"
            accent="violet"
            category="Platform"
            title="Official Site"
            subtitle="Tour dates & booking"
            icon={<Globe className="h-5 w-5" />}
          />
        </ChannelList>
      </ComponentPreview>
    </div>
  );
}
