import React from "react";
import { Tooltip, Button } from "@rekodo/react";
import { Play, Volume2, Share2, Disc3 } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const TOOLTIP_CODE = `import { Tooltip, Button } from "@rekodo/react";
import { Play, Volume2, Share2, Disc3 } from "lucide-react";

export function TooltipExample() {
  return (
    <div className="flex items-center gap-4">
      <Tooltip content="Play (Space)" side="top">
        <Button size="icon" variant="outline" aria-label="Play">
          <Play className="h-4 w-4" />
        </Button>
      </Tooltip>
      <Tooltip content="Mute Audio (M)" side="bottom">
        <Button size="icon" variant="outline" aria-label="Volume">
          <Volume2 className="h-4 w-4" />
        </Button>
      </Tooltip>
      <Tooltip content="Share Vinyl" side="right">
        <Button size="icon" variant="outline" aria-label="Share">
          <Share2 className="h-4 w-4" />
        </Button>
      </Tooltip>
    </div>
  );
}`;

export function TooltipDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Tooltips"
        description="Portal-rendered floating labels supporting top, bottom, left, and right positioning with customizable delay."
        filename="tooltip-example.tsx"
        code={TOOLTIP_CODE}
        minHeight={200}
      >
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Tooltip content="Play (Space)" side="top">
            <Button size="icon" variant="outline" aria-label="Play">
              <Play className="h-4 w-4" />
            </Button>
          </Tooltip>

          <Tooltip content="Mute Deck (M)" side="bottom">
            <Button size="icon" variant="outline" aria-label="Volume">
              <Volume2 className="h-4 w-4" />
            </Button>
          </Tooltip>

          <Tooltip content="Share Album" side="left">
            <Button size="icon" variant="outline" aria-label="Share">
              <Share2 className="h-4 w-4" />
            </Button>
          </Tooltip>

          <Tooltip content="Inspect Vinyl Matrix" side="right">
            <Button size="icon" variant="outline" aria-label="Inspect">
              <Disc3 className="h-4 w-4" />
            </Button>
          </Tooltip>
        </div>
      </ComponentPreview>
    </div>
  );
}
