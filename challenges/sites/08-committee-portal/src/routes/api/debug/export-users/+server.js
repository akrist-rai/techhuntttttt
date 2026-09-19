import { json } from "@sveltejs/kit";
import { users } from "$lib/server/state.js";

// Old backup export, meant to be pulled after migrating to the new ops
// dashboard — nobody actually removed it. Not linked from the site's
// nav, but not auth-gated either.
export function GET() {
  return json([...users].map(([email, u]) => ({ email, password: u.password, role: u.role })));
}
