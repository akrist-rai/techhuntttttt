import { json } from "@sveltejs/kit";
import { clubs, userForToken } from "$lib/server/state.js";

function bearer(request) {
  const auth = request.headers.get("authorization") ?? "";
  return auth.startsWith("Bearer ") ? auth.slice(7) : null;
}

// The bug: any valid token can read ANY club's notes — no
// `club.ownerEmail === session.email` check anywhere. And since a
// "valid token" just means `md5(someKnownEmail)`, you don't even need
// that other user's password: the export endpoint hands you
// admin@ridgeline.committee's email address, and md5() is all it takes
// to mint their session token yourself.
export function GET({ request, params }) {
  const token = bearer(request);
  const email = token ? userForToken(token) : null;
  if (!email) return json({ error: "unauthorized" }, { status: 401 });

  const club = clubs.get(Number(params.id));
  if (!club) return json({ error: "not found" }, { status: 404 });
  return json({ requestedAs: email, club: club.name, notes: club.notes });
}
