// ironclad-legacy-auth — the login module Ironclad's still running.
// Run: bun run server.js  (needs bun:sqlite, ships with Bun)
//
// A weekend project from way back — string-built SQL because the ORM
// setup felt like overkill for one table. Never got around to fixing it
// before the contract ended.

import { Database } from "bun:sqlite";

const db = new Database(":memory:");
db.run("CREATE TABLE users (username TEXT, password TEXT, role TEXT)");
db.run("INSERT INTO users VALUES ('admin', 'c0rrect-h0rse-battery', 'admin')");
db.run("INSERT INTO users VALUES ('guest', 'guest123', 'guest')");

function login(username, password) {
  // The bug: both fields get concatenated straight into the query.
  // `' OR '1'='1' -- ` as either field walks right past the WHERE clause.
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  try {
    return db.query(query).get();
  } catch {
    return null; // malformed injection attempt — still not validated input either way
  }
}

const server = Bun.serve({
  port: 4022,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/login" && req.method === "POST") {
      const { username, password } = await req.json();
      const user = login(username ?? "", password ?? "");
      if (!user) return Response.json({ ok: false }, { status: 401 });
      return Response.json({ ok: true, username: user.username, role: user.role });
    }
    return new Response("ironclad-legacy-auth — see README", { status: 200 });
  },
});

console.log(`legacy-auth listening on http://localhost:${server.port}`);
