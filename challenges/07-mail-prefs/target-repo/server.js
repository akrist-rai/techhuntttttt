// wavelength-prefs — the subscriber preferences backend.
// Run: bun run server.js
//
// Session cookie identifies the subscriber; there's deliberately no
// anti-CSRF token anywhere on the change-preferences endpoint (we
// figured, who's going to bother forging a request to unsubscribe
// someone from a podcast). Famous last words.

const subscribers = new Map([["listener-42", { subscribed: true, digestFrequency: "weekly" }]]);

function sessionUser(req) {
  const cookie = req.headers.get("cookie") ?? "";
  const match = cookie.match(/session=([^;]+)/);
  return match ? match[1] : null;
}

const server = Bun.serve({
  port: 4024,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/prefs" && req.method === "GET") {
      const user = sessionUser(req);
      const prefs = user ? subscribers.get(user) : null;
      return Response.json({ user, prefs });
    }

    // The bug: state-changing, cookie-authenticated, and reachable via a
    // plain form POST from any origin — no CSRF token, no
    // SameSite=strict, no re-auth. A malicious page can silently
    // resubscribe/unsubscribe a logged-in victim just by getting them to
    // load a hidden auto-submitting form.
    if (url.pathname === "/prefs/unsubscribe" && req.method === "POST") {
      const user = sessionUser(req);
      if (!user || !subscribers.has(user)) {
        return Response.json({ ok: false }, { status: 401 });
      }
      subscribers.get(user).subscribed = false;
      return Response.json({ ok: true, user, subscribed: false });
    }

    if (url.pathname === "/" ) {
      return new Response(
        "wavelength-prefs — cookie yourself in with `Cookie: session=listener-42` and try /prefs",
        { status: 200 },
      );
    }

    return new Response("not found", { status: 404 });
  },
});

console.log(`wavelength-prefs listening on http://localhost:${server.port}`);
