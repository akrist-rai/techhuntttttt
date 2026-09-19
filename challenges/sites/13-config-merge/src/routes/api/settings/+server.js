import { json } from "@sveltejs/kit";
import { merge } from "$lib/server/merge.js";

export async function POST({ request }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid JSON" }, { status: 400 });
  }
  const cfg = merge({}, body);
  return json({ ok: true, cfg });
}
