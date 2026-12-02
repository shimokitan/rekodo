import { createHash, createHmac } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

/**
 * Uploads processed video assets (`public/video/sprite-fight`) to Cloudflare R2
 * using S3-compatible AWS Signature V4 (zero external dependencies).
 *
 * Required environment variables:
 *   R2_ACCOUNT_ID          Cloudflare Account ID
 *   R2_ACCESS_KEY_ID       R2 API Token Access Key ID
 *   R2_SECRET_ACCESS_KEY   R2 API Token Secret Access Key
 *   R2_BUCKET              Target R2 bucket name
 *
 * Optional environment variables:
 *   R2_PREFIX              Object key prefix (default: "video/sprite-fight")
 *   R2_SOURCE_DIR          Local directory to upload (default: "public/video/sprite-fight")
 *   R2_CONCURRENCY         Parallel uploads (default: 8)
 *
 * Usage:
 *   bun run upload:r2 -- --dry-run
 *   bun run upload:r2
 */

const ROOT = resolve(import.meta.dir, "..");
const DRY_RUN = process.argv.includes("--dry-run");

const MIME_BY_EXT: Record<string, string> = {
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".ogg": "audio/ogg",
  ".opus": "audio/opus",
  ".flac": "audio/flac",
  ".wav": "audio/wav",
  ".m3u8": "application/vnd.apple.mpegurl",
  ".ts": "video/mp2t",
  ".mpd": "application/dash+xml",
  ".m4s": "video/iso.segment",
  ".vtt": "text/vtt; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
};

const IMMUTABLE_EXTS = new Set([
  ".ts",
  ".m4s",
  ".mp4",
  ".mp3",
  ".m4a",
  ".aac",
  ".ogg",
  ".opus",
  ".flac",
  ".wav",
  ".webp",
  ".jpg",
  ".jpeg",
  ".png",
]);

function sha256Hex(data: Uint8Array | string): string {
  return createHash("sha256").update(data).digest("hex");
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return createHmac("sha256", key).update(data).digest();
}

function getSigningKey(secretKey: string, dateStamp: string, region: string, service: string): Buffer {
  const kDate = hmacSha256(`AWS4${secretKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  return hmacSha256(kService, "aws4_request");
}

function collectFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...collectFiles(full));
    } else if (st.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function encodeRfc3986Path(path: string): string {
  return path
    .split("/")
    .map((seg) =>
      encodeURIComponent(seg).replace(
        /[!'()*]/g,
        (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
      )
    )
    .join("/");
}

async function uploadObject(opts: {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  key: string;
  body: Buffer;
  contentType: string;
  cacheControl: string;
}) {
  const { accountId, accessKeyId, secretAccessKey, bucket, key, body, contentType, cacheControl } =
    opts;

  const host = `${accountId}.r2.cloudflarestorage.com`;
  const region = "auto";
  const service = "s3";
  const canonicalUri = `/${encodeRfc3986Path(`${bucket}/${key}`)}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(body);

  const canonicalHeaders =
    `cache-control:${cacheControl}\n` +
    `content-type:${contentType}\n` +
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;

  const signedHeaders = "cache-control;content-type;host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const signingKey = getSigningKey(secretAccessKey, dateStamp, region, service);
  const signature = createHmac("sha256", signingKey).update(stringToSign).digest("hex");
  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const res = await fetch(`https://${host}${canonicalUri}`, {
    method: "PUT",
    headers: {
      "Cache-Control": cacheControl,
      "Content-Type": contentType,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
    body,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`PUT ${key} failed (${res.status} ${res.statusText}): ${errText}`);
  }
}

async function main() {
  const isAudio = process.argv.includes("--audio");
  const defaultSourceDir = isAudio ? "public/audio/tranquil-trails" : "public/video/sprite-fight";
  const defaultPrefix = isAudio ? "audio/tranquil-trails" : "video/sprite-fight";

  const sourceDir = resolve(ROOT, process.env.R2_SOURCE_DIR ?? defaultSourceDir);
  const prefix = (process.env.R2_PREFIX ?? defaultPrefix).replace(/^\/+|\/+$/g, "");
  const concurrency = Math.max(1, Number(process.env.R2_CONCURRENCY ?? "8") || 8);

  const files = collectFiles(sourceDir);
  if (files.length === 0) {
    console.error(`No files found in ${sourceDir}`);
    process.exit(1);
  }

  let totalBytes = 0;
  const tasks = files.map((filePath) => {
    const rel = relative(sourceDir, filePath).replace(/\\/g, "/");
    const key = prefix ? `${prefix}/${rel}` : rel;
    const ext = extname(filePath).toLowerCase();
    const contentType = MIME_BY_EXT[ext] ?? "application/octet-stream";
    const cacheControl = IMMUTABLE_EXTS.has(ext)
      ? "public, max-age=31536000, immutable"
      : "public, max-age=300";
    const size = statSync(filePath).size;
    totalBytes += size;
    return { filePath, key, contentType, cacheControl, size };
  });

  const totalMb = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(
    `${DRY_RUN ? "[DRY RUN] " : ""}Prepared ${tasks.length} files (${totalMb} MB) from ${sourceDir} -> prefix "${prefix}"`
  );

  if (DRY_RUN) {
    for (const t of tasks.slice(0, 15)) {
      console.log(`  ${t.key}  (${t.contentType}, ${t.cacheControl})`);
    }
    if (tasks.length > 15) {
      console.log(`  ... and ${tasks.length - 15} more files`);
    }
    return;
  }

  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
    console.error(
      "Missing R2 credentials. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, and R2_BUCKET."
    );
    process.exit(1);
  }

  let completed = 0;
  let cursor = 0;

  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, async () => {
    while (cursor < tasks.length) {
      const idx = cursor++;
      const task = tasks[idx];
      const body = readFileSync(task.filePath);
      await uploadObject({
        accountId,
        accessKeyId,
        secretAccessKey,
        bucket,
        key: task.key,
        body,
        contentType: task.contentType,
        cacheControl: task.cacheControl,
      });
      completed++;
      if (completed % 25 === 0 || completed === tasks.length) {
        console.log(`Uploaded ${completed}/${tasks.length} (${task.key})`);
      }
    }
  });

  await Promise.all(workers);
  const publicBase = (process.env.R2_PUBLIC_URL ?? "https://cdn.rekodo.shimokitan.live").replace(
    /\/+$/,
    ""
  );
  console.log(`Done! Uploaded ${completed} files (${totalMb} MB) to R2 bucket "${bucket}".`);
  console.log(`Public base URL: ${publicBase}/${prefix}`);
  if (isAudio) {
    console.log(`  Cover : ${publicBase}/${prefix}/cover.webp`);
    console.log(`  Index : ${publicBase}/${prefix}/tracks.json`);
    console.log(`  Set PUBLIC_AUDIO_BASE_URL=${publicBase}/${prefix} to serve from R2.`);
  } else {
    console.log(`  MP4 : ${publicBase}/${prefix}/full.mp4`);
    console.log(`  HLS : ${publicBase}/${prefix}/master.m3u8`);
    console.log(`  DASH: ${publicBase}/${prefix}/dash/manifest.mpd`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
