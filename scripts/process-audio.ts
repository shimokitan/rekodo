import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

/**
 * Processes the "Purrple Cat - Tranquil Trails" album with ffmpeg into:
 *   web/public/audio/tranquil-trails/
 *     cover.webp
 *     cover.jpg
 *     tracks.json
 *     tracks/<slug>/
 *       audio.mp3                 (Progressive 320 kbps MP3, stripped of embedded cover)
 *       hls/
 *         master.m3u8             (Adaptive HLS master playlist: 256k / 128k / 64k AAC)
 *         256k/index.m3u8 + seg_*.ts
 *         128k/index.m3u8 + seg_*.ts
 *         64k/index.m3u8  + seg_*.ts
 *       dash/
 *         manifest.mpd            (Adaptive MPEG-DASH manifest: 256k / 128k / 64k AAC fMP4)
 *         init-stream*.m4s + chunk-stream*.m4s
 *
 * Ready to serve locally at /audio/tranquil-trails and upload directly to Cloudflare R2.
 */

const WEB_ROOT = resolve(import.meta.dir, "..");
const REPO_ROOT = resolve(WEB_ROOT, "..");
const SOURCE_DIR = resolve(
  REPO_ROOT,
  process.env.AUDIO_SOURCE_DIR ?? "Purrple Cat - Tranquil Trails"
);
const OUT_DIR = resolve(
  WEB_ROOT,
  process.env.AUDIO_OUT_DIR ?? "public/audio/tranquil-trails"
);

const PEAKS_ONLY = process.argv.includes("--peaks-only");
const PEAK_BARS = 96;

interface TrackMeta {
  index: number;
  id: string;
  slug: string;
  title: string;
  artist: string;
  album: string;
  year: string;
  genre: string;
  duration: number;
  mp3: string;
  hls: string;
  dash: string;
  peaks: number[];
}

function extractPeaks(filePath: string, bars = PEAK_BARS): number[] {
  const res = spawnSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      filePath,
      "-map",
      "0:a:0",
      "-vn",
      "-ac",
      "1",
      "-ar",
      "8000",
      "-f",
      "s16le",
      "pipe:1",
    ],
    { maxBuffer: 64 * 1024 * 1024 }
  );
  if (res.status !== 0) {
    throw new Error(`ffmpeg peaks extraction failed: ${res.stderr?.toString()}`);
  }

  const buf = res.stdout;
  const totalSamples = Math.floor(buf.length / 2);
  if (totalSamples === 0) return Array(bars).fill(0.2);

  const samplesPerBar = Math.max(1, Math.floor(totalSamples / bars));
  const raw: number[] = [];
  let maxVal = 0;

  for (let b = 0; b < bars; b++) {
    const start = b * samplesPerBar;
    const end = b === bars - 1 ? totalSamples : Math.min(totalSamples, start + samplesPerBar);
    let sumSq = 0;
    let count = 0;
    for (let i = start; i < end; i++) {
      const sample = buf.readInt16LE(i * 2) / 32768;
      sumSq += sample * sample;
      count++;
    }
    const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
    raw.push(rms);
    if (rms > maxVal) maxVal = rms;
  }

  const norm = maxVal > 0 ? maxVal : 1;
  return raw.map((v) => Number(Math.max(0.06, Math.min(1, v / norm)).toFixed(3)));
}

function run(cmd: string, args: string[], cwd?: string): string {
  const res = spawnSync(cmd, args, {
    cwd,
    encoding: "utf-8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (res.status !== 0) {
    throw new Error(
      `${cmd} ${args.join(" ")} failed (exit ${res.status}):\n${res.stderr || res.stdout}`
    );
  }
  return res.stdout.trim();
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function probeTrack(filePath: string) {
  const out = run("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration:format_tags=title,artist,album,date,genre,track",
    "-of",
    "json",
    filePath,
  ]);
  const parsed = JSON.parse(out) as {
    format?: {
      duration?: string;
      tags?: Record<string, string>;
    };
  };
  const tags = parsed.format?.tags ?? {};
  const duration = Math.round(Number(parsed.format?.duration ?? "0"));
  return {
    duration,
    title: tags.title || basename(filePath),
    artist: tags.artist || "Purrple Cat",
    album: tags.album || "Tranquil Trails",
    year: tags.date || "2023",
    genre: tags.genre || "Lo-Fi",
  };
}

function processCover() {
  const coverSrc = join(SOURCE_DIR, "album.jpg");
  if (!existsSync(coverSrc)) {
    console.warn(`Cover image not found at ${coverSrc}, skipping.`);
    return;
  }

  console.log("Processing album cover -> cover.webp & cover.jpg");
  run("ffmpeg", [
    "-y",
    "-v",
    "error",
    "-i",
    coverSrc,
    "-vf",
    "scale=800:800:force_original_aspect_ratio=decrease",
    "-c:v",
    "libwebp",
    "-quality",
    "88",
    join(OUT_DIR, "cover.webp"),
  ]);

  run("ffmpeg", [
    "-y",
    "-v",
    "error",
    "-i",
    coverSrc,
    "-vf",
    "scale=800:800:force_original_aspect_ratio=decrease",
    "-q:v",
    "3",
    join(OUT_DIR, "cover.jpg"),
  ]);
}

function processTrack(filePath: string, trackIndex: number): TrackMeta {
  const info = probeTrack(filePath);
  const num = String(trackIndex + 1).padStart(2, "0");
  const slug = `${num}-${slugify(info.title)}`;
  const trackDir = join(OUT_DIR, "tracks", slug);
  const hlsDir = join(trackDir, "hls");
  const dashDir = join(trackDir, "dash");

  mkdirSync(join(hlsDir, "256k"), { recursive: true });
  mkdirSync(join(hlsDir, "128k"), { recursive: true });
  mkdirSync(join(hlsDir, "64k"), { recursive: true });
  mkdirSync(dashDir, { recursive: true });

  console.log(`[${num}] ${info.title} (${info.duration}s) -> ${slug}`);
  const peaks = extractPeaks(filePath);

  if (!PEAKS_ONLY) {
    // 1. Progressive MP3 (strip embedded cover art, stream-copy 320kbps MP3 audio)
    run("ffmpeg", [
      "-y",
      "-v",
      "error",
      "-i",
      filePath,
      "-map",
      "0:a:0",
      "-vn",
      "-c:a",
      "copy",
      "-id3v2_version",
      "3",
      join(trackDir, "audio.mp3"),
    ]);

    // 2. Adaptive HLS (256k / 128k / 64k AAC in MPEG-TS segments)
    const bitrates = [
      { name: "256k", bitrate: "256k", bandwidth: 262144, label: "256 kbps" },
      { name: "128k", bitrate: "128k", bandwidth: 131072, label: "128 kbps" },
      { name: "64k", bitrate: "64k", bandwidth: 65536, label: "64 kbps" },
    ] as const;

    for (const tier of bitrates) {
      const tierDir = join(hlsDir, tier.name);
      run("ffmpeg", [
        "-y",
        "-v",
        "error",
        "-i",
        filePath,
        "-map",
        "0:a:0",
        "-vn",
        "-c:a",
        "aac",
        "-b:a",
        tier.bitrate,
        "-ar",
        "44100",
        "-ac",
        "2",
        "-hls_time",
        "6",
        "-hls_playlist_type",
        "vod",
        "-hls_segment_filename",
        join(tierDir, "seg_%03d.ts"),
        join(tierDir, "index.m3u8"),
      ]);
    }

    const masterPlaylist = [
      "#EXTM3U",
      "#EXT-X-VERSION:3",
      ...bitrates.flatMap((tier) => [
        `#EXT-X-STREAM-INF:BANDWIDTH=${tier.bandwidth},CODECS="mp4a.40.2",NAME="${tier.label}"`,
        `${tier.name}/index.m3u8`,
      ]),
      "",
    ].join("\n");
    writeFileSync(join(hlsDir, "master.m3u8"), masterPlaylist, "utf-8");

    // 3. Adaptive MPEG-DASH (256k / 128k / 64k AAC fMP4 segments)
    run(
      "ffmpeg",
      [
        "-y",
        "-v",
        "error",
        "-i",
        filePath,
        "-map",
        "0:a:0",
        "-map",
        "0:a:0",
        "-map",
        "0:a:0",
        "-vn",
        "-c:a",
        "aac",
        "-ar",
        "44100",
        "-ac",
        "2",
        "-b:a:0",
        "256k",
        "-b:a:1",
        "128k",
        "-b:a:2",
        "64k",
        "-use_template",
        "1",
        "-use_timeline",
        "1",
        "-seg_duration",
        "6",
        "-init_seg_name",
        "init-stream$RepresentationID$.m4s",
        "-media_seg_name",
        "chunk-stream$RepresentationID$-$Number%05d$.m4s",
        "-adaptation_sets",
        "id=0,streams=a",
        "-f",
        "dash",
        "manifest.mpd",
      ],
      dashDir
    );
  }

  return {
    index: trackIndex + 1,
    id: slug,
    slug,
    title: info.title,
    artist: info.artist,
    album: info.album,
    year: info.year,
    genre: info.genre,
    duration: info.duration,
    mp3: `tracks/${slug}/audio.mp3`,
    hls: `tracks/${slug}/hls/master.m3u8`,
    dash: `tracks/${slug}/dash/manifest.mpd`,
    peaks,
  };
}

function main() {
  if (!existsSync(SOURCE_DIR)) {
    console.error(`Source album directory not found: ${SOURCE_DIR}`);
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  if (!PEAKS_ONLY) {
    processCover();
  }

  const sourceFiles = readdirSync(SOURCE_DIR)
    .filter((f) => /\.(bin|mp3|flac|wav|m4a|ogg)$/i.test(f))
    .sort((a, b) => a.localeCompare(b));

  if (sourceFiles.length === 0) {
    console.error(`No audio files found in ${SOURCE_DIR}`);
    process.exit(1);
  }

  const tracks: TrackMeta[] = [];
  for (let i = 0; i < sourceFiles.length; i++) {
    const filePath = join(SOURCE_DIR, sourceFiles[i]);
    tracks.push(processTrack(filePath, i));
  }

  const manifest = {
    album: "Tranquil Trails",
    albumUrl: "https://freemusicarchive.org/music/purrple-cat/tranquil-trails",
    artist: "Purrple Cat",
    year: "2023",
    genre: "Lo-Fi",
    source: "Free Music Archive",
    sourceUrl: "https://freemusicarchive.org/",
    license: "Creative Commons Attribution 4.0 International (CC BY 4.0)",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    cover: "cover.webp",
    tracks,
  };

  writeFileSync(
    join(OUT_DIR, "tracks.json"),
    JSON.stringify(manifest, null, 2) + "\n",
    "utf-8"
  );

  console.log(`\nDone! Processed ${tracks.length} tracks into ${OUT_DIR}`);
}

main();
