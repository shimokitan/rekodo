import { Label } from "@rekodo/react";

export function LabelDemo() {
  return (
    <div className="flex flex-col items-start gap-5 p-4">
      <Label title="Rekodo" subtitle="レコード" />

      <div className="flex flex-wrap items-center gap-4">
        <Label title="Rekodo" subtitle="レコード" accent="violet" />
        <Label title="Rekodo" subtitle="レコード" accent="rose" />
        <Label title="Rekodo" subtitle="レコード" accent="amber" />
        <Label title="Rekodo" subtitle="レコード" accent="cyan" />
      </div>

      <div className="flex flex-wrap items-baseline gap-4">
        <Label title="Rekodo" subtitle="レコード" size="sm" />
        <Label title="Rekodo" subtitle="レコード" size="default" />
        <Label title="Rekodo" subtitle="レコード" size="lg" />
      </div>
    </div>
  );
}
