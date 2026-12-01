import React, { useState } from "react";
import { Tracklist, type TracklistItem } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const SAMPLE_TRACKS: TracklistItem[] = [
  {
    id: "1",
    title: "Rain Over Shimokitazawa",
    artist: "Kissaten Quartet",
    duration: "04:18",
    format: "FLAC",
  },
  {
    id: "2",
    title: "Neon Alleyway Echoes",
    artist: "Setagaya Tape Club",
    duration: "03:42",
    format: "24-BIT",
  },
  {
    id: "3",
    title: "Late Night Espresso",
    artist: "Vinyl & Velvet",
    duration: "05:06",
    format: "VINYL",
  },
  {
    id: "4",
    title: "Odakyu Line at 2AM",
    artist: "Shibuya Lo-Fi Syndicate",
    duration: "03:55",
    format: "FLAC",
  },
];

const TRACKLIST_CODE = `import { useState } from "react";
import { Tracklist } from "@rekodo/react";

const tracks = [
  { id: "1", title: "Rain Over Shimokitazawa", artist: "Kissaten Quartet", duration: "04:18", format: "FLAC" },
  { id: "2", title: "Neon Alleyway Echoes", artist: "Setagaya Tape Club", duration: "03:42", format: "24-BIT" },
  { id: "3", title: "Late Night Espresso", artist: "Vinyl & Velvet", duration: "05:06", format: "VINYL" },
];

export function TracklistExample() {
  const [activeId, setActiveId] = useState("1");
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <Tracklist
      tracks={tracks}
      activeTrackId={activeId}
      isPlaying={isPlaying}
      onSelectTrack={(track) => {
        if (track.id === activeId) setIsPlaying((p) => !p);
        else {
          setActiveId(track.id);
          setIsPlaying(true);
        }
      }}
    />
  );
}`;

export function TracklistDemo() {
  const [activeId, setActiveId] = useState("1");
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Tracklist"
        description="Click any row to switch the active track or toggle playback with a live Equalizer indicator."
        filename="tracklist-example.tsx"
        code={TRACKLIST_CODE}
        minHeight={320}
        onReset={() => {
          setActiveId("1");
          setIsPlaying(true);
        }}
      >
        <div className="w-full max-w-lg">
          <Tracklist
            tracks={SAMPLE_TRACKS}
            activeTrackId={activeId}
            isPlaying={isPlaying}
            onSelectTrack={(track) => {
              if (track.id === activeId) setIsPlaying((p) => !p);
              else {
                setActiveId(track.id);
                setIsPlaying(true);
              }
            }}
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
