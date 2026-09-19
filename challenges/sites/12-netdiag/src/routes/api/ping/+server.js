import { exec } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(exec);

// The bug: `host` is interpolated directly into a shell command string
// handed to `exec` (which always runs via `/bin/sh -c`). `;
// ./flagctl --auth-code=1337-h4x` (or `$(...)`/backticks) rides straight
// through — no allowlist, no escaping, no switching to execFile with an
// argument array.
//
// `./flagctl` resolves relative to the Node process's own working
// directory (not this file's location — see README's deployment note)
// — run the built server from this site's own root, where `flagctl`
// sits alongside `package.json`.
export async function POST({ request }) {
  let host;
  try {
    ({ host } = await request.json());
  } catch {
    return new Response("ERROR: invalid body", { status: 400 });
  }
  if (!host || typeof host !== "string") {
    return new Response("ERROR: no host provided", { status: 400 });
  }
  try {
    const { stdout, stderr } = await execAsync(
      `ping -c 1 -W 1 ${host} 2>&1 || true`,
      { timeout: 5000 },
    );
    return new Response(stdout + stderr || "(no output)");
  } catch (e) {
    return new Response(`ERROR: ${e.message}`, { status: 500 });
  }
}
