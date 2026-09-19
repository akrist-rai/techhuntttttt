import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

// process.cwd()-relative, same convention as /preview and netdiag's
// flagctl — run the built server from this site's own directory.
const UPLOADS = join(process.cwd(), "uploads");

export async function POST({ request }) {
  await mkdir(UPLOADS, { recursive: true });
  let filename, content;
  try {
    ({ filename, content } = await request.json());
  } catch {
    return new Response("ERROR: invalid body", { status: 400 });
  }
  if (!filename || typeof filename !== "string") {
    return new Response("ERROR: filename required", { status: 400 });
  }
  // The bug: no extension allowlist, no filename sanitization at all
  // (no rejecting shell metacharacters, no basename-only enforcement).
  // This alone is already a real "unrestricted file upload" finding —
  // what makes it exploitable for RCE is /preview reusing this same
  // untrusted filename in a shell command.
  await writeFile(join(UPLOADS, filename), content ?? "");
  return new Response(`Uploaded: ${filename}`);
}
