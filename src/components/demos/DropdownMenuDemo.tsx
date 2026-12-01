import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  Button,
} from "@rekodo/react";
import { MoreHorizontal, ListPlus, Disc3, Download, Trash2 } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const DROPDOWN_CODE = `import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  Button,
} from "@rekodo/react";
import { MoreHorizontal, ListPlus, Disc3, Download, Trash2 } from "lucide-react";

export function DropdownExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild={false}>
        <Button variant="outline">
          Track Actions
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Playback</DropdownMenuLabel>
        <DropdownMenuItem icon={<ListPlus className="h-3.5 w-3.5" />} shortcut="Q">
          Add to Queue
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Disc3 className="h-3.5 w-3.5" />} shortcut="L">
          View Liner Notes
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Download className="h-3.5 w-3.5" />}>
          Export FLAC
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive icon={<Trash2 className="h-3.5 w-3.5" />}>
          Remove Track
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`;

export function DropdownMenuDemo() {
  const [lastAction, setLastAction] = useState<string | null>(null);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Dropdown Menu"
        description="Composable action menu with section labels, icons, keyboard hints, and destructive actions."
        filename="dropdown-menu-example.tsx"
        code={DROPDOWN_CODE}
        minHeight={280}
        onReset={() => setLastAction(null)}
      >
        <div className="flex flex-col items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
              Track Actions
              <MoreHorizontal className="h-4 w-4 text-zinc-500" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Playback</DropdownMenuLabel>
              <DropdownMenuItem
                icon={<ListPlus className="h-3.5 w-3.5" />}
                shortcut="Q"
                onClick={() => setLastAction("Added to queue")}
              >
                Add to Queue
              </DropdownMenuItem>
              <DropdownMenuItem
                icon={<Disc3 className="h-3.5 w-3.5" />}
                shortcut="L"
                onClick={() => setLastAction("Opened liner notes")}
              >
                View Liner Notes
              </DropdownMenuItem>
              <DropdownMenuItem
                icon={<Download className="h-3.5 w-3.5" />}
                onClick={() => setLastAction("Exporting 24-bit FLAC")}
              >
                Export FLAC
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                destructive
                icon={<Trash2 className="h-3.5 w-3.5" />}
                onClick={() => setLastAction("Removed track")}
              >
                Remove Track
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {lastAction && (
            <span className="font-mono text-xs text-violet-600 dark:text-violet-400">
              Action: {lastAction}
            </span>
          )}
        </div>
      </ComponentPreview>
    </div>
  );
}
