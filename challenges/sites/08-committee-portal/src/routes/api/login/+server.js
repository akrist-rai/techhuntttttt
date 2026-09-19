import { json } from "@sveltejs/kit";
import { users, tokenFor } from "$lib/server/state.js";

// Nothing hashed, nothing salted — `===` on the raw password. The
// "leak" that hands you a working plaintext credential is the
// (deliberately still-live) legacy backup export at
// /api/debug/export-users.
export async function POST({ request }) {
  const { email, password } = await request.json();
  const user = users.get(email);
  if (!user || password !== user.password) {
    return json({ ok: false }, { status: 401 });
  }
  return json({
    ok: true,
    email,
    role: user.role,
    token: tokenFor(email),
    // The win condition for committee-portal isn't "be an admin" — it's
    // "get in with a credential that was never supposed to be readable
    // in the first place." Any successful login earns it.
    flag: "flag{pl41ntext_p4sswords_str1ke_ag41n}",
  });
}
