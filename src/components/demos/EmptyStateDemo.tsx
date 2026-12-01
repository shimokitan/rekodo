import React from "react";
import { EmptyState, Button } from "@rekodo/react";
import { Disc3, Plus, Music2 } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const EMPTY_CODE = `import { EmptyState, Button } from "@rekodo/react";
import { Disc3, Plus } from "lucide-react";

export function EmptyShelf() {
  return (
    <EmptyState
      icon={<Disc3 className="h-6 w-6 text-violet-500" />}
      title="No Vinyl Records Found"
      description="You haven't cataloged any vinyl pressings or tape releases into this shelf yet."
      action={
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Add First Pressing
        </Button>
      }
    />
  );
}`;

const MINIMAL_EMPTY_CODE = `import { EmptyState } from "@rekodo/react";
import { Music2 } from "lucide-react";

export function MinimalEmpty() {
  return (
    <EmptyState
      variant="minimal"
      icon={<Music2 className="h-7 w-7" />}
      description="No tracks queued for tonight's set yet."
    />
  );
}`;

export function EmptyStateDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Default Empty State"
        description="Dashed container with monospace heading, descriptive copy, and optional call-to-action slot."
        filename="empty-state-example.tsx"
        code={EMPTY_CODE}
        minHeight={260}
      >
        <div className="w-full max-w-md">
          <EmptyState
            icon={<Disc3 className="h-6 w-6 text-violet-500" />}
            title="No Vinyl Records Found"
            description="You haven't cataloged any vinyl pressings or tape releases into this shelf yet."
            action={
              <Button size="sm">
                <Plus className="h-4 w-4" />
                Add First Pressing
              </Button>
            }
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="minimal"
        title="Minimal Variant"
        description="Quiet, button-free empty state featuring only a dimmed icon and subtle description."
        filename="empty-state-minimal.tsx"
        code={MINIMAL_EMPTY_CODE}
        minHeight={200}
      >
        <div className="w-full max-w-md">
          <EmptyState
            variant="minimal"
            icon={<Music2 className="h-7 w-7" />}
            description="No tracks queued for tonight's set yet."
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
