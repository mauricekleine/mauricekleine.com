import { writeFileSync } from "node:fs";
import { nav, type NavEntry } from "../src/site/nav.ts";

const DEFAULT_BASE_URL = "https://superthread.mauricekleine.com";

export function indexableEntries(entries: readonly NavEntry[] = nav): readonly NavEntry[] {
  return entries.filter((entry) => entry.section !== "Mock pages");
}

export function renderSitemap(baseUrl = process.env.SUPERTHREAD_BASE_URL || DEFAULT_BASE_URL): string {
  const origin = baseUrl.replace(/\/+$/, "");
  const urls = indexableEntries().map((entry) => `  <url><loc>${origin}${entry.path}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

export function generateSitemap(outFile: string, baseUrl?: string): void {
  writeFileSync(outFile, renderSitemap(baseUrl));
}
