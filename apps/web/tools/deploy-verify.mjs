import { spawnSync } from "node:child_process";

function git(...args) {
  const result = spawnSync("git", args, { encoding: "utf8" });
  return { ok: result.status === 0, output: result.stdout.trim(), error: result.stderr.trim() };
}

const SHARE_PATHS = ["apps/share", "packages/superthread", "package.json", "bun.lock"];

async function waitFor(site, deadline, timeout) {
  let observed;
  while (true) {
    try {
      const response = await fetch(`${site.url}?verify=${Date.now()}`, {
        headers: { "cache-control": "no-cache" },
        signal: AbortSignal.timeout(10_000),
      });
      if (response.ok) {
        const sha = (await response.json()).sha;
        observed = `live SHA ${sha ?? "missing"}`;
        if (/^[0-9a-f]{40}$/.test(sha)) {
          if (!git("cat-file", "-e", `${sha}^{commit}`).ok) git("fetch", "--quiet", "origin", "main");
          if (git("merge-base", "--is-ancestor", site.target, sha).ok) {
            process.stdout.write(`${site.name} ${sha} contains ${site.target}.\n`);
            return;
          }
        }
      } else observed = `live signal returned HTTP ${response.status}`;
    } catch (error) {
      observed = `live signal unavailable: ${error instanceof Error ? error.message : String(error)}`;
    }
    if (Date.now() >= deadline) throw new Error(`${site.name} timed out after ${timeout}s; ${observed}`);
    await new Promise((resolve) => setTimeout(resolve, Math.min(15_000, deadline - Date.now())));
  }
}

try {
  const target = process.argv[2];
  if (process.argv.length !== 3 || !/^[0-9a-f]{40}$/.test(target ?? "")) {
    throw new Error("expected one full 40-character commit SHA");
  }
  const timeout = Number(process.env.DEPLOY_VERIFY_TIMEOUT ?? 1200);
  if (!Number.isSafeInteger(timeout) || timeout < 1) {
    throw new Error("DEPLOY_VERIFY_TIMEOUT must be a positive number of seconds");
  }
  const fetched = git("fetch", "--quiet", "origin", "main");
  if (!fetched.ok) throw new Error(`could not fetch origin/main: ${fetched.error}`);
  if (
    !git("cat-file", "-e", `${target}^{commit}`).ok ||
    !git("merge-base", "--is-ancestor", target, "origin/main").ok
  ) {
    throw new Error(`${target} is not a commit on origin/main`);
  }

  // Wolkie builds the web and superthread sites on every merge, so each must contain the target. Workers Builds
  // deploys the share Worker only when its paths change, so it must contain the newest commit at or before the
  // target that touched them.
  const sites = [
    { name: "Web (Wolkie)", url: "https://www.mauricekleine.com/api/deploy.json", target },
    { name: "Superthread (Wolkie)", url: "https://superthread.mauricekleine.com/api/deploy.json", target },
  ];
  const share = git("log", "-1", "--format=%H", target, "--", ...SHARE_PATHS);
  if (!share.ok) throw new Error(`could not read share history: ${share.error}`);
  if (share.output) {
    sites.push({ name: "Share Worker", url: "https://share.mauricekleine.com/_health", target: share.output });
  }

  const deadline = Date.now() + timeout * 1000;
  for (const site of sites) await waitFor(site, deadline, timeout);
  for (const [source, target] of [
    ["mauricekleine.com", "www.mauricekleine.com"],
    ["mauricekleine-com.wolkie.dev", "www.mauricekleine.com"],
    ["superthread.wolkie.dev", "superthread.mauricekleine.com"],
  ]) {
    const path = "/robots.txt?from=deploy&tag=a%2Fb";
    const response = await fetch(`https://${source}${path}`, {
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.status !== 308 || response.headers.get("location") !== `https://${target}${path}`) {
      throw new Error(`Expected ${source} to redirect directly to ${target} with the path and query intact`);
    }
  }
} catch (error) {
  process.stderr.write(
    `deploy:verify: ${String(error instanceof Error ? error.message : error).replace(/\s+/g, " ")}\n`,
  );
  process.exitCode = 1;
}
