import { redirect } from "@sveltejs/kit";
import { issueGuestToken } from "$lib/server/token.js";

export function POST({ cookies, url }) {
  cookies.set("session", issueGuestToken(), {
    path: "/",
    // Deliberately NOT httpOnly — the whole point is the player reads
    // and edits this value themselves.
    httpOnly: false,
    sameSite: "lax",
  });
  redirect(303, `/${url.search}`);
}
