import { readFile } from "node:fs/promises";
import { join } from "node:path";

// `data/` sits at this site's project root, alongside package.json.
// Resolved via process.cwd() rather than import.meta.url — the built
// adapter-node bundle moves this file's compiled location under
// build/server/, so a path computed relative to *this source file* on
// disk would be wrong at runtime. process.cwd() works correctly in both
// `npm run dev` and the built server, as long as the built server is
// started from this site's own directory (see README's deployment
// note — same convention netdiag's flagctl resolution uses).
const SHARED_DIR = join(process.cwd(), "data", "shared");

export async function GET({ url }) {
  // Filename travels as a query param rather than a URL path segment
  // specifically because `new URL()` normalizes `..` dot-segments out
  // of `pathname` before any app code sees them (try it:
  // `new URL("http://x/a/../b").pathname` is just "/b") — a
  // path-segment version of this endpoint wouldn't actually be
  // exploitable. A query value is an opaque string, not subject to that
  // normalization.
  const name = url.searchParams.get("name") ?? "";
  // The bug: `name` is joined onto SHARED_DIR with plain string
  // concatenation, not `path.join` + a resolved-path containment check.
  // `../private/secret.txt` walks straight out.
  const target = SHARED_DIR + "/" + name;
  try {
    const content = await readFile(target, "utf8");
    return new Response(content);
  } catch {
    return new Response("404: file not found", { status: 404 });
  }
}
