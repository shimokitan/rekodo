import React, { useState } from "react";
import { DatePicker, Calendar, type DateRange } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SINGLE_CODE = `import { useState } from "react";
import { DatePicker } from "@rekodo/react";

export function ReleaseDatePicker() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 1));
  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      placeholder="Pick release date..."
    />
  );
}`;

const RANGE_CODE = `import { useState } from "react";
import { DatePicker, type DateRange } from "@rekodo/react";

export function TourRangePicker() {
  const [range, setRange] = useState<DateRange>({
    from: new Date(2026, 11, 4),
    to: new Date(2026, 11, 12),
  });

  return (
    <DatePicker
      mode="range"
      range={range}
      onRangeChange={setRange}
      placeholder="Select tour dates..."
    />
  );
}`;

const CALENDAR_CODE = `import { useState } from "react";
import { Calendar } from "@rekodo/react";

export function InlineGigCalendar() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 18));
  return <Calendar value={date} onValueChange={setDate} />;
}`;

export function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 1));
  const [range, setRange] = useState<DateRange>({
    from: new Date(2026, 11, 4),
    to: new Date(2026, 11, 12),
  });
  const [inlineDate, setInlineDate] = useState<Date | null>(new Date(2026, 11, 18));
  const [size, setSize] = useState<"sm" | "default" | "lg">("default");

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Single Date Picker"
        description="Zero-dependency date picker with tabular mono formatting, quick month switcher, and Today/Clear controls."
        filename="date-picker-example.tsx"
        code={SINGLE_CODE}
        minHeight={260}
        onReset={() => {
          setDate(new Date(2026, 11, 1));
          setSize("default");
        }}
        controls={
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Size</span>
            <div className="inline-flex gap-1">
              {(["sm", "default", "lg"] as const).map((s) => (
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
        <div className="w-full max-w-xs space-y-2">
          <DatePicker
            value={date}
            onValueChange={setDate}
            size={size}
            placeholder="Pick release date..."
          />
          <p className="font-mono text-[11px] text-zinc-500">
            ISO: <span className="text-zinc-300">{date ? date.toISOString().slice(0, 10) : "none"}</span>
          </p>
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="range"
        title="Date Range Mode"
        description="Select a start and end date with live hover range preview — ideal for tour runs and studio bookings."
        filename="date-range-example.tsx"
        code={RANGE_CODE}
        minHeight={240}
        onReset={() =>
          setRange({
            from: new Date(2026, 11, 4),
            to: new Date(2026, 11, 12),
          })
        }
      >
        <div className="w-full max-w-xs">
          <DatePicker
            mode="range"
            range={range}
            onRangeChange={setRange}
            placeholder="Select tour dates..."
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="calendar"
        title="Standalone Inline Calendar"
        description="Use the exported Calendar primitive directly inside sidebars, booking sheets, or gig schedules."
        filename="calendar-inline.tsx"
        code={CALENDAR_CODE}
        minHeight={360}
        onReset={() => setInlineDate(new Date(2026, 11, 18))}
      >
        <Calendar value={inlineDate} onValueChange={setInlineDate} />
      </ComponentPreview>
    </div>
  );
}
