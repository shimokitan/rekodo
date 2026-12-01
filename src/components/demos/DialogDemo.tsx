import React, { useState } from "react";
import { Dialog, Button, Input } from "@rekodo/react";
import { Disc3 } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const DIALOG_CODE = `import { useState } from "react";
import { Dialog, Button, Input } from "@rekodo/react";
import { Disc3 } from "lucide-react";

export function DialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add Vinyl Pressing</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="New Vinyl Pressing"
        description="Catalog a new indie pressing into your Shimokita shelf."
        icon={<Disc3 className="h-4 w-4" />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Save Record</Button>
          </>
        }
      >
        <div className="space-y-3">
          <Input placeholder="Album title (e.g. Midnight Kissaten)" />
          <Input placeholder="Artist / Label" />
        </div>
      </Dialog>
    </>
  );
}`;

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<"sm" | "default" | "lg" | "xl">("default");

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Dialog"
        description="Portal-rendered modal with backdrop blur, Escape-key close, and Shimokita technical header."
        filename="dialog-example.tsx"
        code={DIALOG_CODE}
        minHeight={200}
        onReset={() => {
          setOpen(false);
          setSize("default");
        }}
        controls={
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Size</span>
            <div className="inline-flex gap-1">
              {(["sm", "default", "lg", "xl"] as const).map((s) => (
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
        }
      >
        <Button onClick={() => setOpen(true)}>
          <Disc3 className="h-4 w-4" />
          Open Dialog ({size})
        </Button>

        <Dialog
          open={open}
          onOpenChange={setOpen}
          size={size}
          title="New Vinyl Pressing"
          description="Catalog a new indie pressing into your Shimokita record shelf."
          icon={<Disc3 className="h-4 w-4" />}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Save Record</Button>
            </>
          }
        >
          <div className="space-y-3">
            <Input placeholder="Album title (e.g. Midnight Kissaten)" />
            <Input placeholder="Artist / Independent Label" />
          </div>
        </Dialog>
      </ComponentPreview>
    </div>
  );
}
