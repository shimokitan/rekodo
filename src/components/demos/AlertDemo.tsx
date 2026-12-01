import React, { useState } from "react";
import { Alert, Button } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const VARIANTS_CODE = `import { Alert } from "@rekodo/react";

export function AlertVariants() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <Alert title="Deck Ready">Turntable calibrated at 33.3 RPM.</Alert>
      <Alert variant="info" title="Now Pressing">Limited Shimokitazawa vinyl edition available.</Alert>
      <Alert variant="success" title="Synced">Playlist exported to local audio cache.</Alert>
      <Alert variant="warning" title="Stylus Wear">Consider replacing the cartridge after 800 hours.</Alert>
      <Alert variant="danger" title="Signal Lost">Unable to reach audio stream endpoint.</Alert>
    </div>
  );
}`;

export function AlertDemo() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="variants"
        title="Semantic Variants"
        description="Uses all four Shimokita semantic status tokens: info, success, warning, and danger."
        filename="alert-variants.tsx"
        code={VARIANTS_CODE}
        minHeight={320}
      >
        <div className="w-full max-w-lg space-y-3">
          <Alert title="Deck Ready">Turntable calibrated at 33.3 RPM.</Alert>
          <Alert variant="info" title="Now Pressing">
            Limited Shimokitazawa vinyl edition available.
          </Alert>
          <Alert variant="success" title="Synced">
            Playlist exported to local audio cache.
          </Alert>
          <Alert variant="warning" title="Stylus Wear">
            Consider replacing the cartridge after 800 hours.
          </Alert>
          <Alert variant="danger" title="Signal Lost">
            Unable to reach audio stream endpoint.
          </Alert>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="dismissible"
        title="Dismissible Alert"
        description="Pass dismissible and onDismiss to allow users to close inline banners."
        filename="alert-dismissible.tsx"
        code={`<Alert variant="info" title="Heads Up" dismissible onDismiss={() => setDismissed(true)}>
  Press ⌘K anywhere to open quick search.
</Alert>`}
        minHeight={160}
        onReset={() => setDismissed(false)}
      >
        <div className="w-full max-w-lg flex justify-center">
          {dismissed ? (
            <Button variant="outline" size="sm" onClick={() => setDismissed(false)}>
              Restore Alert
            </Button>
          ) : (
            <Alert
              variant="info"
              title="Heads Up"
              dismissible
              onDismiss={() => setDismissed(true)}
            >
              Press Ctrl + K anywhere to open quick search.
            </Alert>
          )}
        </div>
      </ComponentPreview>
    </div>
  );
}
