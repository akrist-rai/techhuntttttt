import { json } from "@sveltejs/kit";
import { clubs, userForToken } from "$lib/server/state.js";

function bearer(request) {
  const auth = request.headers.get("authorization") ?? "";
  return auth.startsWith("Bearer ") ? auth.slice(7) : null;
}

export function GET({ request }) {
  const token = bearer(request);
  const email = token ? userForToken(token) : null;
  if (!email) return json({ error: "unauthorized" }, { status: 401 });
  return json([...clubs].map(([id, c]) => ({ id, name: c.name })));
}
