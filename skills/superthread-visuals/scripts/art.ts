#!/usr/bin/env bun
/**
 * Superthread Editorial Art Generator + Woven Textile Press (zero external deps).
 *
 * Calls Gemini image generation with GEMINI_API_KEY using Superthread's serene
 * deadpan surrealist-cosmic modernism art direction, then runs the result through
 * the deterministic 0/90-degree woven textile press (weave.ts).
 *
 * Usage:
 *   GEMINI_API_KEY=... bun scripts/art.ts \
 *     --subject "Nine concentric orbital rings in syzygy beside a half-lit cobalt planet" \
 *     --palette orbit-cobalt \
 *     --out cover.webp
 */
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pressWovenPrint } from "./weave.ts";

export const PALETTES: Record<string, string> = {
  "plum-amber":
    "deep plum-aubergine (#5E1B46 and #A83279) twilight cosmos, radiant sunset amber-gold (#E58536 and #F7D186), deep obsidian charcoal (#14161D), and warm ivory cream (#F6EFE2)",
  "orbit-cobalt":
    "Prussian and Orbit cobalt blue (#153B66 and #3B86C4), luminous brass ochre gold (#E6B34B), deep midnight indigo (#101522), and warm ivory starlight (#F5EFE2)",
  "verdigris-sand":
    "deep verdigris and cosmic pine teal (#174740 and #4A8B7C), warm sandstone ochre gold (#DFB46B), restrained terracotta horizon ember (#C45C3E), deep charcoal (#14161D), and pale cream (#F5EFE2)",
  "blush-ultramarine":
    "serene blush-coral and rose dawn sky (#D87E84 and #F0BDB0), deep cosmic ultramarine indigo (#192F54), muted warm olive-bronze horizon band (#8E8946), and luminous warm cream (#F7F1E5)",
  "soliton-indigo":
    "deep nocturnal indigo (#22245C and #5A63C8), warm luminous amber ochre (#E5A94C), deep obsidian (#14161D), and pale mist cream (#F5EFE2)",
  "quanta-emerald":
    "deep botanical jade and forest emerald (#1A4B38 and #4DA374), warm limestone gold (#DFC484), deep charcoal (#14161D), and warm linen cream (#F6F0E3)",
  "trisys-ochre":
    "burnt terracotta and mineral clay (#9E412A and #D9723B), cool midnight slate blue (#1D283A), deep charcoal (#14161D), and pale chalk ivory (#F6EFE2)",
};

function buildPrompt(subject: string, paletteDesc: string, aspect: string): string {
  return [
    `Generate a single fine-art editorial illustration (${aspect}) in a serene, deadpan Belgian-surrealist-meets-cosmic-modernist painting style: calm crisp daylight-and-twilight clarity, impossible quiet physics, monumental still geometry, suspended weight, architectural apertures or celestial cartography, and generous open atmospheric sky.`,
    `Subject and composition: ${subject}`,
    `Visual style: painterly matte gouache and fine-art printmaking chiaroscuro. Forms are defined strictly by light, velvet shadow, and clean geometric edges. Absolutely NO black comic-book outlines, NO cartoon ink strokes, NO literal office/tech clichés, NO people, NO text, NO words, NO letters, NO numbers, NO borders, NO frames, and NO artificial halftone dots. Full-bleed edge to edge.`,
    `Restrained 4-ink mineral palette: ${paletteDesc}. Leave roughly 50 to 60 percent of the composition as calm open atmospheric sky or horizon fields so a post-process woven print screen can breathe.`,
  ].join("\n\n");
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

async function generateRawImage(prompt: string, apiKey: string, model: string, aspectRatio: string): Promise<Buffer> {
  if (model.startsWith("imagen-")) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:predict?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        instances: [{ prompt }],
        parameters: { sampleCount: 1, aspectRatio },
      }),
    });
    if (!res.ok) {
      throw new Error(`Gemini Imagen API error (${res.status}): ${await res.text()}`);
    }
    const json = (await res.json()) as { predictions?: Array<{ bytesBase64Encoded?: string }> };
    const b64 = json.predictions?.[0]?.bytesBase64Encoded;
    if (!b64) {
      throw new Error(`No image returned by ${model}`);
    }
    return Buffer.from(b64, "base64");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ["IMAGE"],
        imageConfig: { aspectRatio },
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`Gemini API error (${res.status}): ${await res.text()}`);
  }
  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ inlineData?: { data?: string } }> } }>;
  };
  for (const cand of json.candidates ?? []) {
    for (const part of cand.content?.parts ?? []) {
      if (part.inlineData?.data) {
        return Buffer.from(part.inlineData.data, "base64");
      }
    }
  }
  throw new Error(`No inline image returned by ${model}`);
}

if (import.meta.main) {
  const { args, flags } = parseArgs(process.argv.slice(2));
  if (flags.has("list-palettes")) {
    for (const [name, desc] of Object.entries(PALETTES)) {
      console.log(`${name}: ${desc}`);
    }
    process.exit(0);
  }

  const subject = args.get("subject");
  const out = args.get("out");
  if (!subject || !out || flags.has("help")) {
    console.error(
      [
        "Usage: GEMINI_API_KEY=... bun scripts/art.ts --subject \"<concept>\" --out <cover.webp> [--palette plum-amber] [--aspect 16:9] [--width 1440] [--height 810] [--pitch 5.0] [--seed 17] [--raw-out raw.png] [--model gemini-2.5-flash-image]",
        `Palettes: ${Object.keys(PALETTES).join(", ")}`,
      ].join("\n")
    );
    process.exit(flags.has("help") ? 0 : 1);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Missing GEMINI_API_KEY in environment.");
    process.exit(1);
  }

  const paletteArg = args.get("palette") ?? "plum-amber";
  const paletteDesc = PALETTES[paletteArg] ?? paletteArg;
  const aspect = args.get("aspect") ?? "16:9";
  const model = args.get("model") ?? "gemini-2.5-flash-image";

  const [aw, ah] = aspect.split(":").map(Number);
  const ratio = Number.isFinite(aw) && Number.isFinite(ah) && aw > 0 && ah > 0 ? aw / ah : 16 / 9;
  const explicitW = args.has("width") ? Number(args.get("width")) : undefined;
  const explicitH = args.has("height") ? Number(args.get("height")) : undefined;
  let width: number;
  let height: number;
  if (explicitW !== undefined && explicitH !== undefined) {
    width = explicitW;
    height = explicitH;
  } else if (explicitW !== undefined) {
    width = explicitW;
    height = Math.max(2, Math.round(width / ratio));
  } else if (explicitH !== undefined) {
    height = explicitH;
    width = Math.max(2, Math.round(height * ratio));
  } else if (ratio >= 1) {
    width = 1440;
    height = Math.max(2, Math.round(width / ratio));
  } else {
    height = 1440;
    width = Math.max(2, Math.round(height * ratio));
  }
  const pitch = args.has("pitch") ? Number(args.get("pitch")) : 5.0;
  const seed = args.has("seed") ? Number(args.get("seed")) : 17;
  const quality = args.has("quality") ? Number(args.get("quality")) : 86;

  const prompt = buildPrompt(subject, paletteDesc, aspect);
  const rawBuf = await generateRawImage(prompt, apiKey, model, aspect);

  const tmpDir = mkdtempSync(join(tmpdir(), "superthread-art-"));
  const rawPath = args.get("raw-out") ?? join(tmpDir, "raw.png");
  try {
    writeFileSync(rawPath, rawBuf);
    const pressed = pressWovenPrint({ src: rawPath, out, width, height, pitch, seed, quality });
    console.log(`Generated (${model}) + pressed ${pressed.width}x${pressed.height} -> ${out}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}
