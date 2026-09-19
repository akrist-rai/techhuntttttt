import { json } from "@sveltejs/kit";
import { isInternal, METADATA_IP, ENCODED_FLAG } from "$lib/server/xor.js";

export async function POST({ request }) {
  let target;
  try {
    ({ url: target } = await request.json());
  } catch {
    return new Response("ERROR: invalid body", { status: 400 });
  }
  if (!target) return new Response("ERROR: No URL provided", { status: 400 });

  let hostname;
  try {
    hostname = new URL(target).hostname;
  } catch {
    return new Response("ERROR: invalid URL", { status: 400 });
  }

  if (!isInternal(hostname)) {
    return new Response(
      "🚫 ACCESS DENIED\nExternal requests are not allowed for security reasons.\nOnly internal network endpoints are permitted.",
      { status: 403 },
    );
  }

  if (hostname === METADATA_IP) {
    return json(
      {
        compute: { name: "techcorp-vm-01", location: "CentralIndia", osType: "Linux" },
        customData: ENCODED_FLAG,
      },
    );
  }

  // Genuinely fetch the internal target — this is the real SSRF: the
  // server, not the player's browser, makes this request, so it can
  // reach things the player's own network position can't.
  try {
    const res = await fetch(target, { signal: AbortSignal.timeout(5000) });
    const body = await res.text();
    return new Response(
      `✅ CONNECTION SUCCESS\nStatus: ${res.status}\nContent-Type: ${res.headers.get("content-type") ?? "unknown"}\n\n--- Body (first 1000 chars) ---\n${body.slice(0, 1000)}`,
    );
  } catch (e) {
    return new Response(`❌ CONNECTION FAILED\n${e.message}`);
  }
}
