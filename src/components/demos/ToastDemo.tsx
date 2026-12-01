import React from "react";
import { toast, Toaster, Button } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const TOAST_CODE = `import { toast, Toaster, Button } from "@rekodo/react";

export function ToastExample() {
  return (
    <>
      <Toaster position="bottom-right" />
      <div className="flex flex-wrap gap-2.5">
        <Button onClick={() => toast.success("Track Added", "Added to late night kissaten playlist.")}>
          Success
        </Button>
        <Button variant="secondary" onClick={() => toast.error("Stylus Error", "Could not track lead-in groove.")}>
          Error
        </Button>
        <Button variant="outline" onClick={() => toast.info("Syncing Deck", "Buffering 24-bit audio stream.")}>
          Info
        </Button>
      </div>
    </>
  );
}`;

export function ToastDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Toast Feedback"
        description="Portal-rendered notification stack with auto-dismiss timers, action buttons, and status icons."
        filename="toast-example.tsx"
        code={TOAST_CODE}
        minHeight={200}
      >
        <Toaster position="bottom-right" />
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={() =>
              toast.success("Track Added", "Saved to late-night kissaten playlist.")
            }
          >
            Trigger Success
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              toast.error("Turntable Error", "Failed to calibrate 45 RPM speed.")
            }
          >
            Trigger Error
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.info("Streaming FLAC", "Buffering 24-bit audio stream from Tokyo.")
            }
          >
            Trigger Info
          </Button>
        </div>
      </ComponentPreview>
    </div>
  );
}
