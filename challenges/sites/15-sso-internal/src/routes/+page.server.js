import { verifyToken } from "$lib/server/token.js";

export function load({ cookies }) {
  const raw = cookies.get("session") ?? null;
  const payload = raw ? verifyToken(raw) : null;
  return { raw, payload };
}
