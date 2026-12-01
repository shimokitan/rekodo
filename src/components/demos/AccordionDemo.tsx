import React, { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  ChannelList,
  ChannelRow,
} from "@rekodo/react";
import {
  Disc3,
  Radio,
  Coffee,
  Music2,
  Headphones,
  Globe,
  ShoppingBag,
  Youtube,
  Instagram,
} from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const ACCORDION_CODE = `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@rekodo/react";
import { Disc3, Coffee, Radio } from "lucide-react";

export function AccordionExample() {
  return (
    <Accordion type="single" defaultValue="item-1" variant="bordered">
      <AccordionItem value="item-1">
        <AccordionTrigger icon={<Disc3 className="h-4 w-4" />}>
          Vinyl Turntable Specs
        </AccordionTrigger>
        <AccordionContent>
          Direct-drive quartz motor with isolated high-mass platter and balanced S-shaped mechanical tonearm.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger icon={<Coffee className="h-4 w-4" />}>
          Kissaten Blend History
        </AccordionTrigger>
        <AccordionContent>
          Slow dark-roast nel drip blend brewed in Shimokitazawa since 1978. Notes of dark chocolate and smoky cedar.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger icon={<Radio className="h-4 w-4" />}>
          Live House Acoustics
        </AccordionTrigger>
        <AccordionContent>
          Underground basement sound insulation tuned for garage rock, indie lo-fi, and warm analog amplifiers.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`;

const MODULE_ACCORDION_CODE = `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  ChannelList,
  ChannelRow,
} from "@rekodo/react";
import { Music2, Headphones, Instagram, Globe, ShoppingBag, Youtube } from "lucide-react";

export function ArtistChannelsAccordion() {
  return (
    <Accordion type="multiple" defaultValue={["audio", "social"]} variant="module">
      <AccordionItem value="audio">
        <AccordionTrigger statusColor="emerald" count="2 CHANNELS">
          Audio & Streaming
        </AccordionTrigger>
        <AccordionContent flush>
          <ChannelList>
            <ChannelRow
              href="https://bandcamp.com"
              accent="emerald"
              category="Audio"
              title="Bandcamp"
              subtitle="Lossless vinyl & tape releases"
              icon={<Music2 className="h-5 w-5" />}
            />
            <ChannelRow
              href="https://open.spotify.com"
              accent="emerald"
              category="Audio"
              title="Spotify"
              subtitle="Monthly listener archive"
              icon={<Headphones className="h-5 w-5" />}
            />
          </ChannelList>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="social">
        <AccordionTrigger statusColor="sky" status="Live" count="2 CHANNELS">
          Social Media
        </AccordionTrigger>
        <AccordionContent flush>
          <ChannelList>
            <ChannelRow
              href="https://instagram.com"
              accent="sky"
              category="Social"
              title="Instagram"
              subtitle="@shimokita.sessions"
              icon={<Instagram className="h-5 w-5" />}
            />
            <ChannelRow
              href="https://youtube.com"
              accent="rose"
              category="Video"
              title="YouTube"
              subtitle="Basement live recordings"
              icon={<Youtube className="h-5 w-5" />}
            />
          </ChannelList>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="merch">
        <AccordionTrigger statusColor="amber" count="2 CHANNELS">
          Store & Links
        </AccordionTrigger>
        <AccordionContent flush>
          <ChannelList>
            <ChannelRow
              href="https://booth.pm"
              accent="amber"
              category="Commerce"
              title="BOOTH Store"
              subtitle="7-inch pressings & zines"
              icon={<ShoppingBag className="h-5 w-5" />}
            />
            <ChannelRow
              href="https://shimokitan.com"
              accent="violet"
              category="Platform"
              title="Official Site"
              subtitle="Tour dates & press kit"
              icon={<Globe className="h-5 w-5" />}
            />
          </ChannelList>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`;

export function AccordionDemo() {
  const [variant, setVariant] = useState<"bordered" | "separated" | "default" | "module">("bordered");
  const [type, setType] = useState<"single" | "multiple">("single");

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Accordion"
        description="Collapsible disclosure sections with single or multiple expansion and three visual border variants."
        filename="accordion-playground.tsx"
        code={ACCORDION_CODE}
        minHeight={260}
        onReset={() => {
          setVariant("bordered");
          setType("single");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex flex-wrap gap-1">
                {(["bordered", "separated", "default", "module"] as const).map((v) => (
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
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Type
              </span>
              <div className="inline-flex gap-1">
                {(["single", "multiple"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] capitalize cursor-pointer ${
                      type === t
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <div className="w-full max-w-lg">
          <Accordion type={type} defaultValue="item-1" variant={variant}>
            <AccordionItem value="item-1">
              <AccordionTrigger icon={<Disc3 className="h-4 w-4" />}>
                Vinyl Turntable Specs
              </AccordionTrigger>
              <AccordionContent>
                Direct-drive quartz motor with isolated high-mass platter and balanced S-shaped mechanical tonearm.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger icon={<Coffee className="h-4 w-4" />}>
                Kissaten Blend History
              </AccordionTrigger>
              <AccordionContent>
                Slow dark-roast nel drip blend brewed in Shimokitazawa since 1978. Notes of dark chocolate and smoky cedar.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger icon={<Radio className="h-4 w-4" />}>
                Live House Acoustics
              </AccordionTrigger>
              <AccordionContent>
                Underground basement sound insulation tuned for garage rock, indie lo-fi, and warm analog amplifiers.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="module"
        title="Artist Channels Module"
        description="Sharp rack-style module accordion with LED status dots, counts, and flush ChannelRow stacks."
        filename="accordion-module.tsx"
        code={MODULE_ACCORDION_CODE}
        minHeight={360}
      >
        <div className="w-full max-w-lg">
          <Accordion type="multiple" defaultValue={["audio", "social"]} variant="module">
            <AccordionItem value="audio">
              <AccordionTrigger statusColor="emerald" count="2 CHANNELS">
                Audio &amp; Streaming
              </AccordionTrigger>
              <AccordionContent flush>
                <ChannelList>
                  <ChannelRow
                    href="https://bandcamp.com"
                    accent="emerald"
                    category="Audio"
                    title="Bandcamp"
                    subtitle="Lossless vinyl & tape releases"
                    icon={<Music2 className="h-5 w-5" />}
                  />
                  <ChannelRow
                    href="https://open.spotify.com"
                    accent="emerald"
                    category="Audio"
                    title="Spotify"
                    subtitle="Monthly listener archive"
                    icon={<Headphones className="h-5 w-5" />}
                  />
                </ChannelList>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="social">
              <AccordionTrigger statusColor="sky" status="Live" count="2 CHANNELS">
                Social Media
              </AccordionTrigger>
              <AccordionContent flush>
                <ChannelList>
                  <ChannelRow
                    href="https://instagram.com"
                    accent="sky"
                    category="Social"
                    title="Instagram"
                    subtitle="@shimokita.sessions"
                    icon={<Instagram className="h-5 w-5" />}
                  />
                  <ChannelRow
                    href="https://youtube.com"
                    accent="rose"
                    category="Video"
                    title="YouTube"
                    subtitle="Basement live recordings"
                    icon={<Youtube className="h-5 w-5" />}
                  />
                </ChannelList>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="merch">
              <AccordionTrigger statusColor="amber" count="2 CHANNELS">
                Store &amp; Links
              </AccordionTrigger>
              <AccordionContent flush>
                <ChannelList>
                  <ChannelRow
                    href="https://booth.pm"
                    accent="amber"
                    category="Commerce"
                    title="BOOTH Store"
                    subtitle="7-inch pressings & zines"
                    icon={<ShoppingBag className="h-5 w-5" />}
                  />
                  <ChannelRow
                    href="https://shimokitan.com"
                    accent="violet"
                    category="Platform"
                    title="Official Site"
                    subtitle="Tour dates & press kit"
                    icon={<Globe className="h-5 w-5" />}
                  />
                </ChannelList>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </ComponentPreview>
    </div>
  );
}
