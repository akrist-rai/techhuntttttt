import { json } from "@sveltejs/kit";
import { users, tokenFor, SIGNUP_TOKEN } from "$lib/server/state.js";

// Never linked anywhere in the UI. The token is only discoverable in
// the shipped client bundle (/assets/app.bundle.js) — mirrors
// techincalcommittee-main's real `/admin/register?token=SIGNUP_TOKEN`
// route exactly, including 404ing (not 401/403) on a wrong/missing
// token so the route doesn't out itself to anyone probing blind.
export async function POST({ request }) {
  const { token, email, password } = await request.json();
  if (token !== SIGNUP_TOKEN) {
    return json({ error: "not found" }, { status: 404 });
  }
  if (users.has(email)) {
    return json({ error: "already exists" }, { status: 409 });
  }
  users.set(email, { password, role: "editor" });
  return json({
    ok: true,
    email,
    role: "editor",
    token: tokenFor(email),
    flag: "flag{f0rc3d_br0ws1ng_p4ys_0ff}",
  });
}
