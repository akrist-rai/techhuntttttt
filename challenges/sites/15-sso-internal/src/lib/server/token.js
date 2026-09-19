// Standalone port of the hub's own already-verified JWT alg:none demo
// (techhunt-2026-main/src/lib/server/secretCookieAuth.ts). Under
// src/lib/server/ so SvelteKit guarantees this never ships to the
// client bundle — same safety property the original had via being a
// server-only action file.
import crypto from "node:crypto";

const DEMO_SECRET = "sso-internal-do-not-reuse-this-secret";

function b64url(input) {
  return Buffer.from(input).toString("base64url");
}

export function issueGuestToken() {
  const header = { alg: "HS256", typ: "JWT" };
  const payload = { role: "guest", note: "issued by sso-internal" };
  const headerB64 = b64url(JSON.stringify(header));
  const payloadB64 = b64url(JSON.stringify(payload));
  const sig = crypto
    .createHmac("sha256", DEMO_SECRET)
    .update(`${headerB64}.${payloadB64}`)
    .digest("base64url");
  return `${headerB64}.${payloadB64}.${sig}`;
}

export function verifyToken(token) {
  const parts = (token ?? "").split(".");
  if (parts.length < 2) return null;
  const [headerB64, payloadB64, sigB64] = parts;
  let header, payload;
  try {
    header = JSON.parse(Buffer.from(headerB64, "base64url").toString());
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString());
  } catch {
    return null;
  }
  if (header.alg === "none") {
    // BUG (intentional): no signature check at all for alg:"none".
    return payload;
  }
  if (header.alg === "HS256") {
    const expected = crypto
      .createHmac("sha256", DEMO_SECRET)
      .update(`${headerB64}.${payloadB64}`)
      .digest("base64url");
    if (expected !== sigB64) return null;
    return payload;
  }
  return null;
}
