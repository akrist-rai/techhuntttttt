import { readFile } from "node:fs/promises";
import { join } from "node:path";

const UPLOADS = join(process.cwd(), "uploads");

export async function GET({ params }) {
  try {
    const buf = await readFile(join(UPLOADS, params.filename));
    return new Response(buf, {
      headers: { "Content-Type": "application/octet-stream" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
