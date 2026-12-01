import React from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@rekodo/react";
import { Disc3, MapPin, Music2 } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const STATION_CODE = `import { Breadcrumb } from "@rekodo/react";

export function StationBreadcrumb() {
  return (
    <Breadcrumb
      variant="station"
      items={[
        { label: "Shimokitazawa", href: "#station" },
        { label: "Artists", href: "#artists" },
        { label: "Yoru no Machi", href: "#artist" },
        { label: "After Hours EP" },
      ]}
    />
  );
}`;

const ALLEY_CODE = `import { Breadcrumb } from "@rekodo/react";
import { MapPin, Disc3, Music2 } from "lucide-react";

export function AlleyBreadcrumb() {
  return (
    <Breadcrumb
      variant="alley"
      items={[
        { label: "South Exit", href: "#south", icon: <MapPin className="h-3 w-3" /> },
        { label: "Shelter", href: "#shelter", icon: <Disc3 className="h-3 w-3" /> },
        { label: "Tonight's Setlist", icon: <Music2 className="h-3 w-3" /> },
      ]}
    />
  );
}`;

const COMPOSABLE_CODE = `import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@rekodo/react";

export function MinimalBreadcrumb() {
  return (
    <Breadcrumb variant="minimal">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#docs">Docs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#layout">Layout &amp; Surfaces</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`;

export function BreadcrumbDemo() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        id="station"
        title="Station Line (Default)"
        description="Inspired by Shimokitazawa's Odakyu & Inokashira transit stops — connected route nodes with a glowing violet active stop."
        filename="station-breadcrumb.tsx"
        code={STATION_CODE}
        minHeight={160}
      >
        <Breadcrumb
          variant="station"
          items={[
            { label: "Shimokitazawa", href: "#station" },
            { label: "Artists", href: "#artists" },
            { label: "Yoru no Machi", href: "#artist" },
            { label: "After Hours EP" },
          ]}
        />
      </ComponentPreview>

      <ComponentPreview
        id="alley"
        title="Alley Signpost"
        description="Nocturnal glass strip with diagonal slash dividers, optional icons, and a violet edge highlight on the active stop."
        filename="alley-breadcrumb.tsx"
        code={ALLEY_CODE}
        minHeight={160}
      >
        <Breadcrumb
          variant="alley"
          items={[
            { label: "South Exit", href: "#south", icon: <MapPin className="h-3 w-3" /> },
            { label: "Shelter", href: "#shelter", icon: <Disc3 className="h-3 w-3" /> },
            { label: "Tonight's Setlist", icon: <Music2 className="h-3 w-3" /> },
          ]}
        />
      </ComponentPreview>

      <ComponentPreview
        id="minimal"
        title="Minimal & Composable"
        description="Borderless inline trail using composable subcomponents for compact headers and documentation pages."
        filename="minimal-breadcrumb.tsx"
        code={COMPOSABLE_CODE}
        minHeight={140}
      >
        <Breadcrumb variant="minimal">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#docs">Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#layout">Layout &amp; Surfaces</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </ComponentPreview>
    </div>
  );
}
