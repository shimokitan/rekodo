import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  Badge,
} from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const TABLE_CODE = `import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
} from "@rekodo/react";

const records = [
  { id: "SMK-01", title: "Shimokita Sunset", format: "Vinyl 12\\"", rpm: "33 RPM", status: "In Stock" },
  { id: "SMK-02", title: "Kissaten Rain Session", format: "Cassette", rpm: "4.76 cm/s", status: "Limited" },
  { id: "SMK-03", title: "Shelter Live Rehearsal", format: "24-Bit FLAC", rpm: "96 kHz", status: "Digital" },
];

export function TableExample() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Catalog ID</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Format</TableHead>
          <TableHead>Speed</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-mono text-xs font-semibold">{r.id}</TableCell>
            <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">{r.title}</TableCell>
            <TableCell>{r.format}</TableCell>
            <TableCell className="font-mono text-xs">{r.rpm}</TableCell>
            <TableCell className="text-right">
              <Badge variant="primary">{r.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`;

const RECORDS = [
  { id: "SMK-01", title: "Shimokita Sunset", format: "Vinyl 12\"", rpm: "33 RPM", price: "¥3,800", status: "primary" as const, statusLabel: "In Stock" },
  { id: "SMK-02", title: "Kissaten Rain Session", format: "Cassette", rpm: "4.76 cm/s", price: "¥1,800", status: "warning" as const, statusLabel: "Limited" },
  { id: "SMK-03", title: "Shelter Live Rehearsal", format: "24-Bit FLAC", rpm: "96 kHz", price: "¥1,200", status: "default" as const, statusLabel: "Digital" },
  { id: "SMK-04", title: "Vintage Tube Amp Echoes", format: "Vinyl 7\"", rpm: "45 RPM", price: "¥2,200", status: "success" as const, statusLabel: "Repressed" },
];

export function TableDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Record Shop Catalog Table"
        description="Clean tabular data layout with header strip styling, monospace alignment, and custom scrollbar."
        filename="table-example.tsx"
        code={TABLE_CODE}
        minHeight={260}
      >
        <div className="w-full max-w-2xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Catalog</TableHead>
                <TableHead>Album Title</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Speed</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {RECORDS.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                    {item.id}
                  </TableCell>
                  <TableCell className="font-semibold text-zinc-950 dark:text-zinc-50">
                    {item.title}
                  </TableCell>
                  <TableCell className="text-xs text-zinc-600 dark:text-zinc-400">
                    {item.format}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-zinc-500">
                    {item.rpm}
                  </TableCell>
                  <TableCell className="font-mono text-xs font-medium text-right text-zinc-900 dark:text-zinc-100">
                    {item.price}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={item.status}>{item.statusLabel}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={4}>Catalog Total</TableCell>
                <TableCell className="font-mono text-xs text-right font-bold">
                  ¥9,000
                </TableCell>
                <TableCell className="text-right text-xs text-zinc-500">
                  4 Items
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </ComponentPreview>
    </div>
  );
}
