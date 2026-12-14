#!/usr/bin/env bun
/**
 * Add an unscreened painting to the header artwork gallery artifact
 * (superthread/header-artwork-raw), embedding the file byte for byte.
 *
 * Usage:
 *   bun scripts/gallery.ts --raw cover.raw.png --title "Doorway to a daylight sky" \
 *     --artifact personal/technology-manifesto [--label "Technology manifesto"] \
 *     [--date 2026-12-01] [--gallery <dir>]
 *
 * --artifact names the artifact the painting heads; re-adding the same artifact
 * replaces its painting. --label defaults to that artifact's title from the
 * local store. --gallery defaults to `mk artifacts path superthread/header-artwork-raw`.
 * Publish the gallery afterwards with `mk artifacts publish <gallery>`.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const GALLERY = "superthread/header-artwork-raw";
const BASE = "https://artifacts.mauricekleine.com/";
const START = "<!-- gallery:start -->";
const END = "<!-- gallery:end -->";

function parseArgs(argv: string[]) {
  const args = new Map<string, string>();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (a.startsWith("--") && argv[i + 1] && !argv[i + 1]!.startsWith("--")) {
      args.set(a.slice(2), argv[++i]!);
    }
  }
  return args;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function mimeOf(buf: Buffer): string {
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf[0] === 0xff && buf[1] === 0xd8) return "image/jpeg";
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "image/webp";
  throw new Error("Painting must be a PNG, JPEG or WebP file");
}

function dimensionsOf(path: string): [number, number] {
  const r = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", path], { encoding: "utf8" });
  const m = /^(\d+)x(\d+)/.exec(r.stdout.trim());
  if (!m) throw new Error(`ffprobe could not read ${path}: ${r.stderr}`);
  return [Number(m[1]), Number(m[2])];
}

function galleryDir(): string {
  const r = spawnSync("mk", ["artifacts", "path", GALLERY], { encoding: "utf8" });
  const dir = r.stdout.trim();
  if (r.status !== 0 || !dir) throw new Error(`Cannot locate ${GALLERY}; pass --gallery or run mk artifacts pull ${GALLERY}`);
  return dir;
}

function storeTitle(artifact: string): string | undefined {
  for (const root of [join(homedir(), "artifacts"), join(homedir(), "Artifacts.noindex")]) {
    const p = join(root, artifact, "artifact.json");
    if (existsSync(p)) return JSON.parse(readFileSync(p, "utf8")).title;
  }
  return undefined;
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) throw new Error(`Invalid --date ${iso}; use YYYY-MM-DD`);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

if (import.meta.main) {
  const args = parseArgs(process.argv.slice(2));
  const raw = args.get("raw");
  const title = args.get("title");
  const artifact = args.get("artifact")?.replace(/^\/+|\/+$/g, "");
  if (!raw || !title || !artifact || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(artifact)) {
    console.error('Usage: bun scripts/gallery.ts --raw <painting> --title "<name>" --artifact <project/slug> [--label "<artifact title>"] [--date YYYY-MM-DD] [--gallery <dir>]');
    process.exit(1);
  }
  const label = args.get("label") ?? storeTitle(artifact);
  if (!label) {
    console.error(`No local artifact.json for ${artifact}; pass --label`);
    process.exit(1);
  }
  const date = formatDate(args.get("date") ?? new Date().toISOString().slice(0, 10));
  const dir = args.get("gallery") ?? galleryDir();
  const indexPath = join(dir, "index.html");

  const buf = readFileSync(raw);
  const mime = mimeOf(buf);
  const [w, h] = dimensionsOf(raw);
  const figure = [
    `<figure class="plate" data-artifact="${artifact}">`,
    `  <button class="frame" type="button" aria-label="View ${esc(title)} full size"><img src="data:${mime};base64,${buf.toString("base64")}" width="${w}" height="${h}" alt="${esc(title)}" loading="lazy" decoding="async"></button>`,
    `  <figcaption><span class="name">${esc(title)}</span><span class="src"><a href="${BASE}${artifact}/">${esc(label)}</a> · ${date} · ${w}×${h}</span></figcaption>`,
    `</figure>`,
  ].join("\n");

  const html = readFileSync(indexPath, "utf8");
  const s = html.indexOf(START);
  const e = html.indexOf(END);
  if (s < 0 || e < s) throw new Error(`${indexPath} lacks the ${START} / ${END} markers`);
  const figures = (html.slice(s + START.length, e).match(/<figure class="plate"[\s\S]*?<\/figure>/g) ?? []).filter(
    (f) => !f.startsWith(`<figure class="plate" data-artifact="${artifact}"`),
  );
  const replaced = figures.length < (html.slice(s, e).match(/<figure class="plate"/g) ?? []).length;
  const body = [figure, ...figures].join("\n");
  writeFileSync(indexPath, `${html.slice(0, s + START.length)}\n${body}\n${html.slice(e)}`);
  console.log(`${replaced ? "Replaced" : "Added"} ${artifact} in ${indexPath} (${figures.length + 1} paintings). Publish with: mk artifacts publish ${dir}`);
}
