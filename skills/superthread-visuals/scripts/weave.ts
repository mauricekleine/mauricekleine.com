#!/usr/bin/env bun
/**
 * Superthread Woven Textile Halftone Press (zero-dependency Bun + ffmpeg).
 *
 * Applies an orthogonal 0/90-degree warp-and-weft textile halftone screen with
 * plain-weave alternation, mineral ink chroma compensation, warm linen stock,
 * Superthread key anchor (#16181D), and delicate bright/dark hairline preservation.
 *
 * Usage:
 *   bun scripts/weave.ts --src input.png --out print.webp [--width 1440] [--height 810] [--pitch 5.0] [--seed 17] [--quality 86] [--data-uri]
 */
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

function hash2(x: number, y: number, seed: number): number {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function vnoise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function probeSize(srcPath: string): { width: number; height: number } {
  const res = spawnSync(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", srcPath],
    { encoding: "utf8" }
  );
  if (res.status !== 0) {
    throw new Error(`ffprobe failed: ${res.stderr}`);
  }
  const [wStr, hStr] = res.stdout.trim().split("x");
  const width = Number(wStr);
  const height = Number(hStr);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 2 || height < 2) {
    throw new Error(`Could not read dimensions from ${srcPath}: ${res.stdout}`);
  }
  return { width, height };
}

function decodeImage(srcPath: string, width: number, height: number): Uint8Array {
  const vf = `scale=${width}:${height}:force_original_aspect_ratio=increase:flags=lanczos,crop=${width}:${height}`;
  const res = spawnSync(
    "ffmpeg",
    ["-v", "error", "-i", srcPath, "-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    { maxBuffer: width * height * 3 + 2 * 1024 * 1024 }
  );
  if (res.status !== 0) {
    throw new Error(`ffmpeg decode failed: ${res.stderr?.toString()}`);
  }
  return new Uint8Array(res.stdout);
}

function encodeImage(rgb: Uint8Array, width: number, height: number, outPath: string, quality: number): void {
  const args = [
    "-v",
    "error",
    "-y",
    "-f",
    "rawvideo",
    "-pix_fmt",
    "rgb24",
    "-s",
    `${width}x${height}`,
    "-i",
    "-",
  ];
  if (outPath.toLowerCase().endsWith(".webp")) {
    args.push("-c:v", "libwebp", "-quality", String(quality));
  } else if (outPath.toLowerCase().endsWith(".jpg") || outPath.toLowerCase().endsWith(".jpeg")) {
    args.push("-q:v", "2");
  }
  args.push(outPath);
  const res = spawnSync("ffmpeg", args, { input: rgb });
  if (res.status !== 0) {
    throw new Error(`ffmpeg encode failed: ${res.stderr?.toString()}`);
  }
}

export interface WeaveOptions {
  src: string;
  out: string;
  width?: number;
  height?: number;
  pitch?: number;
  seed?: number;
  quality?: number;
}

export function pressWovenPrint(opts: WeaveOptions): { width: number; height: number; out: string } {
  const probed = probeSize(opts.src);
  const width = opts.width ?? 1440;
  const height = opts.height ?? Math.max(2, Math.round((probed.height * width) / probed.width));
  const pitch = opts.pitch ?? 5.0;
  const seed = opts.seed ?? 17;
  const quality = opts.quality ?? 86;

  const src = decodeImage(opts.src, width, height);
  const n = width * height;

  const lum = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * 3;
    lum[i] = (0.299 * src[o]! + 0.587 * src[o + 1]! + 0.114 * src[o + 2]!) / 255;
  }

  // 5-tap separable local mean for delicate fine-feature detection
  const tmp = new Float32Array(n);
  const blur = new Float32Array(n);
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const xm2 = x > 1 ? x - 2 : 0;
      const xm1 = x > 0 ? x - 1 : 0;
      const xp1 = x + 1 < width ? x + 1 : width - 1;
      const xp2 = x + 2 < width ? x + 2 : width - 1;
      tmp[row + x] =
        (lum[row + xm2]! + lum[row + xm1]! * 2 + lum[row + x]! * 2 + lum[row + xp1]! * 2 + lum[row + xp2]!) / 8;
    }
  }
  for (let y = 0; y < height; y++) {
    const ym2 = (y > 1 ? y - 2 : 0) * width;
    const ym1 = (y > 0 ? y - 1 : 0) * width;
    const y0 = y * width;
    const yp1 = (y + 1 < height ? y + 1 : height - 1) * width;
    const yp2 = (y + 2 < height ? y + 2 : height - 1) * width;
    for (let x = 0; x < width; x++) {
      blur[y0 + x] =
        (tmp[ym2 + x]! + tmp[ym1 + x]! * 2 + tmp[y0 + x]! * 2 + tmp[yp1 + x]! * 2 + tmp[yp2 + x]!) / 8;
    }
  }

  const out = new Uint8Array(n * 3);
  // Warm linen stock (#F6F0E3) and Superthread key ink (#16181D)
  const sr = 0.965;
  const sg = 0.941;
  const sb = 0.89;
  const kr = 0.086;
  const kg = 0.094;
  const kb = 0.114;
  const freq = (Math.PI * 2) / pitch;

  for (let y = 0; y < height; y++) {
    const v = y * freq;
    const cosV = Math.cos(v);
    const sinV2 = Math.sin(v * 0.5);
    const weftThread = cosV > 0 ? Math.pow(cosV, 4) * 0.07 : 0;
    const row = y * width;

    for (let x = 0; x < width; x++) {
      const idx = row + x;
      const o = idx * 3;
      const r = src[o]! / 255;
      const g = src[o + 1]! / 255;
      const b = src[o + 2]! / 255;
      const L = lum[idx]!;

      const dr = Math.max(0, sr - r);
      const dg = Math.max(0, sg - g);
      const db = Math.max(0, sb - b);
      const maxAbs = Math.max(dr, dg, db);
      const meanAbs = (dr + dg + db) / 3;
      const coverage = clamp(0.56 * maxAbs + 0.44 * meanAbs);
      const covScreen = Math.pow(coverage, 0.85) * 0.91;

      // Boost pigment away from paper stock so screened areas retain mineral saturation
      const boost = 1 / Math.pow(Math.max(coverage, 0.16), 0.54);
      let pr = clamp(sr - (sr - r) * boost);
      let pg = clamp(sg - (sg - g) * boost);
      let pb = clamp(sb - (sb - b) * boost);

      // Anchor deepest shadows to Superthread key ink
      const darkPull = smoothstep(0.2, 0.05, L) * 0.48;
      pr = pr * (1 - darkPull) + kr * darkPull;
      pg = pg * (1 - darkPull) + kg * darkPull;
      pb = pb * (1 - darkPull) + kb * darkPull;

      // Orthogonal 0/90-degree warp-and-weft textile screen
      const u = x * freq;
      const cosU = Math.cos(u);
      const warpThread = cosU > 0 ? Math.pow(cosU, 4) * 0.07 : 0;
      const gridScreen = 0.5 + 0.25 * (cosU + cosV);
      const weaveAlt = 0.085 * Math.sin(u * 0.5) * sinV2;
      const tooth = (vnoise(x * 0.36, y * 0.36, seed) * 0.65 + hash2(x, y, seed + 3) * 0.35 - 0.5) * 0.17;

      const screen = clamp(gridScreen + weaveAlt + warpThread + weftThread + tooth, 0.03, 0.97);
      const dotAlpha = smoothstep(-0.155, 0.155, covScreen - screen);

      const velvetDark = smoothstep(0.16, 0.03, L) * 0.72;
      const alpha = Math.max(dotAlpha, velvetDark);

      const pGrain = (hash2(x, y, seed + 99) - 0.5) * 0.038;
      const iGrain = (vnoise(x * 0.2, y * 0.2, seed + 173) - 0.5) * 0.038;

      const stR = clamp(sr + pGrain);
      const stG = clamp(sg + pGrain);
      const stB = clamp(sb + pGrain);

      let fr = clamp(stR * (1 - alpha) + (pr + iGrain) * alpha);
      let fg = clamp(stG * (1 - alpha) + (pg + iGrain) * alpha);
      let fb = clamp(stB * (1 - alpha) + (pb + iGrain) * alpha);

      // Preserve delicate bright astronomical hairlines (orbital rings, meridians, stars)
      const brightLine = smoothstep(0.045, 0.18, L - blur[idx]!) * 0.88;
      if (brightLine > 0.01) {
        fr = fr * (1 - brightLine) + r * brightLine;
        fg = fg * (1 - brightLine) + g * brightLine;
        fb = fb * (1 - brightLine) + b * brightLine;
      }

      // Gently preserve whisper-thin dark tension lines without creating comic outlines
      const darkLine = smoothstep(0.08, 0.24, blur[idx]! - L) * 0.62;
      if (darkLine > 0.01) {
        fr = fr * (1 - darkLine) + pr * darkLine;
        fg = fg * (1 - darkLine) + pg * darkLine;
        fb = fb * (1 - darkLine) + pb * darkLine;
      }

      out[o] = (clamp(fr) * 255 + 0.5) | 0;
      out[o + 1] = (clamp(fg) * 255 + 0.5) | 0;
      out[o + 2] = (clamp(fb) * 255 + 0.5) | 0;
    }
  }

  encodeImage(out, width, height, opts.out, quality);
  return { width, height, out: opts.out };
}

function parseArgs(argv: string[]) {
  const args = new Map<string, string>();
  const flags = new Set<string>();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith("--")) {
      args.set(key, next);
      i++;
    } else {
      flags.add(key);
    }
  }
  return { args, flags };
}

if (import.meta.main) {
  const { args, flags } = parseArgs(process.argv.slice(2));
  const src = args.get("src");
  const out = args.get("out");
  if (!src || !out || flags.has("help")) {
    console.error(
      "Usage: bun scripts/weave.ts --src <input> --out <output.webp|output.png> [--width 1440] [--height 810] [--pitch 5.0] [--seed 17] [--quality 86] [--data-uri] [--data-uri-out <file>]"
    );
    process.exit(flags.has("help") ? 0 : 1);
  }
  const result = pressWovenPrint({
    src,
    out,
    width: args.has("width") ? Number(args.get("width")) : undefined,
    height: args.has("height") ? Number(args.get("height")) : undefined,
    pitch: args.has("pitch") ? Number(args.get("pitch")) : undefined,
    seed: args.has("seed") ? Number(args.get("seed")) : undefined,
    quality: args.has("quality") ? Number(args.get("quality")) : undefined,
  });

  if (flags.has("data-uri") || args.has("data-uri-out")) {
    const ext = out.toLowerCase().endsWith(".png")
      ? "image/png"
      : out.toLowerCase().endsWith(".jpg") || out.toLowerCase().endsWith(".jpeg")
        ? "image/jpeg"
        : "image/webp";
    const uri = `data:${ext};base64,${readFileSync(out).toString("base64")}`;
    const uriOut = args.get("data-uri-out");
    if (uriOut) {
      writeFileSync(uriOut, uri);
      console.log(`Pressed ${result.width}x${result.height} -> ${out} (data URI written to ${uriOut})`);
    } else {
      console.log(uri);
    }
  } else {
    console.log(`Pressed ${result.width}x${result.height} -> ${out}`);
  }
}
