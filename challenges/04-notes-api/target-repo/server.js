// notes-api — quick backend for the GreenLeaf beta.
// Run: bun run server.js  (or: node server.js, no deps beyond Bun/Node http)
//
// NOTE (Devlin, sprint 4): ownership checks are still a TODO — see
// README "Known issues". Don't point this at anything real yet.

// Real seed data lives in the beta DB, not committed here — this is just
// enough to run the server locally against something. See README "Known
// issues" for what was actually found running this against staging.
const notes = [
  { id: 1, owner: "admin", content: "<redacted for local seed — not the real beta content>" },
  { id: 2, owner: "rhea", content: "Pitch deck v3 feedback: cut slide 4, nobody cares about our TAM slide this early." },
  { id: 3, owner: "devlin", content: "remember to actually add auth before demo day" },
];

const server = Bun.serve({
  port: 4021,
  fetch(req) {
    const url = new URL(req.url);
    const match = url.pathname.match(/^\/notes\/(\d+)$/);

    if (match) {
      // The bug: this app has a login concept (`ownerHeader` below) but
      // never actually checks it against the note being requested. Any
      // authenticated user can read any note by walking the numeric ID
      // space — a textbook IDOR/BOLA (OWASP API1:2023, Broken Object
      // Level Authorization).
      const ownerHeader = req.headers.get("x-user") ?? "anonymous";
      const id = Number(match[1]);
      const note = notes.find((n) => n.id === id);
      if (!note) {
        return Response.json({ error: "not found" }, { status: 404 });
      }
      return Response.json({ requestedAs: ownerHeader, note });
    }

    if (url.pathname === "/notes" && req.method === "GET") {
      const ownerHeader = req.headers.get("x-user") ?? "anonymous";
      const mine = notes.filter((n) => n.owner === ownerHeader);
      return Response.json({ notes: mine });
    }

    return new Response("notes-api — see README", { status: 200 });
  },
});

console.log(`notes-api listening on http://localhost:${server.port}`);
