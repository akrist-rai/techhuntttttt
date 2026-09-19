import { XOR_KEY } from "$lib/server/xor.js";

// Only reachable AS an internal endpoint via the SSRF in
// /api/test-url — not routed for direct external requests, matching
// "internal-only" in spirit even though this demo doesn't have real
// network segmentation (see README's deployment note).
export function GET() {
  return new Response(
    `debug_cipher_key=${XOR_KEY}\nenv=staging\nnote=customData in cloud metadata is XOR'd with this key, hex-encoded`,
    { headers: { "Content-Type": "text/plain" } },
  );
}
