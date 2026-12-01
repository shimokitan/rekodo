import React, { useState } from "react";
import { Input, Kbd } from "@rekodo/react";
import { Search, Mail, Lock } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const VARIANTS_CODE = `import { Input } from "@rekodo/react";

export function InputVariants() {
  return (
    <div className="w-full max-w-sm space-y-5">
      <Input variant="default" placeholder="Default input..." />
      <Input variant="subtle" placeholder="Subtle surface..." />
      <Input variant="ghost" placeholder="Ghost borderless..." />
      <Input variant="underline" accent="violet" placeholder="Underline (violet)..." />
      <Input
        variant="underline"
        accent="rose"
        size="display"
        placeholder="SHIMOKITA_HANDLE"
      />
    </div>
  );
}`;

const ADORNMENTS_CODE = `import { useState } from "react";
import { Input, Kbd } from "@rekodo/react";
import { Search, Mail, Lock } from "lucide-react";

export function InputAdornments() {
  const [query, setQuery] = useState("Shimokitazawa");

  return (
    <div className="w-full max-w-sm space-y-3">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
        clearable
        leftElement={<Search className="h-4 w-4" />}
        rightElement={
          <span className="flex items-center gap-0.5">
            <Kbd size="sm">Ctrl</Kbd>
            <Kbd size="sm">K</Kbd>
          </span>
        }
        placeholder="Search vinyl catalog..."
      />
      <Input
        type="email"
        leftElement={<Mail className="h-4 w-4" />}
        placeholder="kissaten@shimokita.jp"
      />
      <Input
        type="password"
        invalid
        leftElement={<Lock className="h-4 w-4" />}
        defaultValue="invalid-key"
      />
    </div>
  );
}`;

export function InputDemo() {
  const [variant, setVariant] = useState<"default" | "subtle" | "ghost" | "underline">("default");
  const [accent, setAccent] = useState<"violet" | "rose">("violet");
  const [size, setSize] = useState<"sm" | "default" | "lg" | "display">("default");
  const [invalid, setInvalid] = useState(false);
  const [clearable, setClearable] = useState(true);
  const [text, setText] = useState("Midnight Jazz Vinyl");
  const [query, setQuery] = useState("Shimokitazawa");

  const playgroundCode = `import { Input } from "@rekodo/react";
import { Search } from "lucide-react";

export function Example() {
  return (
    <Input${variant !== "default" ? ` variant="${variant}"` : ""}${
    accent !== "violet" ? ` accent="${accent}"` : ""
  }${
    size !== "default" ? ` size="${size}"` : ""
  }${invalid ? " invalid" : ""}${clearable ? " clearable" : ""}
      leftElement={<Search className="h-4 w-4" />}
      placeholder="Search records..."
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Test variants, sizes, invalid state, and clearable controls."
        filename="input-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={() => {
          setVariant("default");
          setAccent("violet");
          setSize("default");
          setInvalid(false);
          setClearable(true);
          setText("Midnight Jazz Vinyl");
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Variant</span>
              <div className="inline-flex flex-wrap gap-1">
                {(["default", "subtle", "ghost", "underline"] as const).map((v) => (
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
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Accent</span>
              <div className="inline-flex gap-1">
                {(["violet", "rose"] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAccent(a)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer ${
                      accent === a
                        ? a === "rose"
                          ? "bg-rose-600 text-white"
                          : "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Size</span>
              <div className="inline-flex gap-1">
                {(["sm", "default", "lg", "display"] as const).map((s) => (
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
            <button
              type="button"
              onClick={() => setClearable((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                clearable
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Clearable: {clearable ? "On" : "Off"}
            </button>
            <button
              type="button"
              onClick={() => setInvalid((p) => !p)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                invalid
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Invalid: {invalid ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <div className="w-full max-w-sm">
          <Input
            variant={variant}
            accent={accent}
            size={size}
            invalid={invalid}
            clearable={clearable}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onClear={() => setText("")}
            leftElement={size === "display" ? undefined : <Search className="h-4 w-4" />}
            placeholder="Search records..."
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="variants"
        title="Variants"
        description="Four surface styles including sharp bottom-ruled underline and bold display fields."
        filename="input-variants.tsx"
        code={VARIANTS_CODE}
        minHeight={240}
      >
        <div className="w-full max-w-sm space-y-5">
          <Input variant="default" placeholder="Default input..." />
          <Input variant="subtle" placeholder="Subtle surface..." />
          <Input variant="ghost" placeholder="Ghost borderless..." />
          <Input variant="underline" accent="violet" placeholder="Underline (violet)..." />
          <Input
            variant="underline"
            accent="rose"
            size="display"
            placeholder="SHIMOKITA_HANDLE"
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="adornments"
        title="Adornments & Validation"
        description="Compose with icons, Kbd hints, clear buttons, and invalid borders."
        filename="input-adornments.tsx"
        code={ADORNMENTS_CODE}
        minHeight={220}
      >
        <div className="w-full max-w-sm space-y-3">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            clearable
            leftElement={<Search className="h-4 w-4" />}
            rightElement={
          <span className="flex items-center gap-0.5">
            <Kbd size="sm">Ctrl</Kbd>
            <Kbd size="sm">K</Kbd>
          </span>
        }
            placeholder="Search vinyl catalog..."
          />
          <Input
            type="email"
            leftElement={<Mail className="h-4 w-4" />}
            placeholder="kissaten@shimokita.jp"
          />
          <Input
            type="password"
            invalid
            leftElement={<Lock className="h-4 w-4" />}
            defaultValue="invalid-key"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
