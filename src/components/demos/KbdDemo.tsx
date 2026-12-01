import React from "react";
import { Kbd } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const KBD_CODE = `import { Kbd } from "@rekodo/react";

export function KbdShortcuts() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-500">
      <span className="inline-flex items-center gap-1.5">
        Search <Kbd>Ctrl</Kbd><Kbd>K</Kbd>
      </span>
      <span className="inline-flex items-center gap-1.5">
        Play / Pause <Kbd variant="primary">Space</Kbd>
      </span>
      <span className="inline-flex items-center gap-1.5">
        Hardware Mode <Kbd variant="chunky">F1</Kbd>
      </span>
      <span className="inline-flex items-center gap-1.5">
        Exit <Kbd variant="subtle">Esc</Kbd>
      </span>
    </div>
  );
}`;

export function KbdDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="shortcuts"
        title="Tactile Hardware Keycaps"
        description="General mechanical switch-style keycaps with tactile bottom bevels and universal shortcut labels."
        filename="kbd-shortcuts.tsx"
        code={KBD_CODE}
        minHeight={180}
      >
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            Search <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </span>
          <span className="inline-flex items-center gap-1.5">
            Play / Pause <Kbd variant="primary">Space</Kbd>
          </span>
          <span className="inline-flex items-center gap-1.5">
            Hardware Mode <Kbd variant="chunky">F1</Kbd>
          </span>
          <span className="inline-flex items-center gap-1.5">
            Exit <Kbd variant="subtle">Esc</Kbd>
          </span>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="variants"
        title="Keycap Styles"
        description="Four tactile styles: Default mechanical, Subtle inset, Primary illuminated, and Chunky hardware synth cap."
        filename="kbd-variants.tsx"
        code={`<div className="flex items-center gap-3">
  <Kbd variant="default">Ctrl</Kbd>
  <Kbd variant="chunky">Alt</Kbd>
  <Kbd variant="primary">Space</Kbd>
  <Kbd variant="subtle">Esc</Kbd>
</div>`}
        minHeight={150}
      >
        <div className="flex items-center justify-center gap-3">
          <Kbd variant="default">Ctrl</Kbd>
          <Kbd variant="chunky">Alt</Kbd>
          <Kbd variant="primary">Space</Kbd>
          <Kbd variant="subtle">Esc</Kbd>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="sizes"
        title="Sizes"
        description="Small, default, and large keycap scales for toolbars, inputs, and synthesizer panels."
        filename="kbd-sizes.tsx"
        code={`<div className="flex items-center gap-3">
  <Kbd size="sm">Ctrl</Kbd>
  <Kbd size="default">Ctrl</Kbd>
  <Kbd size="lg">Ctrl</Kbd>
</div>`}
        minHeight={150}
      >
        <div className="flex items-center justify-center gap-3">
          <Kbd size="sm">Ctrl</Kbd>
          <Kbd size="default">Ctrl</Kbd>
          <Kbd size="lg">Ctrl</Kbd>
        </div>
      </ComponentPreview>
    </div>
  );
}

