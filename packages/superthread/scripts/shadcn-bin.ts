// The package's pinned shadcn, found by module resolution from packages/superthread. Bun installs it
// under packages/superthread/node_modules only while another workspace pins a different version;
// when the versions match it hoists one copy to the root, so a fixed node_modules path breaks.
import { dirname, join } from "node:path";

const pkg = join(import.meta.dir, "..");

export function shadcnPackage(): { manifest: string; bin: string } {
  const manifest = Bun.resolveSync("shadcn/package.json", pkg);
  const { bin } = require(manifest) as { bin: string | Record<string, string> };
  const entry = typeof bin === "string" ? bin : bin.shadcn;
  return { manifest, bin: join(dirname(manifest), entry) };
}
