import * as React from "react";
import { ProgressBar, Button } from "@rekodo/react";

export function ProgressBarDemo() {
  const [value, setValue] = React.useState(68);

  return (
    <div className="space-y-8">
      {/* Interactive Default */}
      <div className="space-y-4">
        <ProgressBar
          value={value}
          label="Mastering Tape Export"
          showValue
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setValue((v) => Math.max(0, v - 15))}
          >
            -15%
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setValue((v) => Math.min(100, v + 15))}
          >
            +15%
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setValue(0)}
          >
            Reset
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setValue(100)}
          >
            Complete
          </Button>
        </div>
      </div>

      {/* Variants */}
      <div className="grid gap-5 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-6">
        <ProgressBar
          value={74}
          variant="segmented"
          label="VU Level // Segmented"
          showValue
        />
        <ProgressBar
          value={52}
          variant="striped"
          label="Vinyl Rip // Striped"
          showValue
        />
        <ProgressBar
          value={85}
          variant="brutalist"
          size="lg"
          label="Pressing Queue // Brutalist"
          showValue
        />
        <ProgressBar
          value={78}
          variant="poster"
          accent="rose"
          label="Live House Tickets // Poster"
          showValue
        />
        <ProgressBar
          indeterminate
          label="Syncing Tracklist..."
          valueLabel="LIVE"
        />
      </div>
    </div>
  );
}
