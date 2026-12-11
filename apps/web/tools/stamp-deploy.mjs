import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

// Records the commit a build comes from at /api/deploy.json, so deploy:verify can check what production runs.
// A Wolkie build takes the full SHA Wolkie sets in WOLKIE_COMMIT_SHA; a local build takes HEAD.
const fullSha = /^[0-9a-f]{40}$/;

/**
 * @param {Record<string, string | undefined>} env
 * @param {(...args: string[]) => string} git
 */
export function deploySha(env, git) {
  const sha = env.WOLKIE_COMMIT_SHA || git("rev-parse", "HEAD");
  if (!fullSha.test(sha)) throw new Error("build commit is not a full SHA");
  return sha;
}

export const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

if (import.meta.main) {
  const directory = resolve(dirname(fileURLToPath(import.meta.url)), "../public/api");
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, "deploy.json"), `${JSON.stringify({ sha: deploySha(process.env, git) })}\n`);
}
