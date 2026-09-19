import { json } from "@sveltejs/kit";

export function GET() {
  // Fresh object literal every request — but if Object.prototype has
  // been polluted (via /api/settings), this one inherits whatever got
  // planted on it. Note: this only works if the same process handles
  // both requests — see README.md's deployment note on why this site
  // needs a persistent-process host, not serverless.
  const ctx = {};
  if (ctx.grantsAdmin === true) {
    return json({ admin: true, flag: "flag{prot0_p0llut10n_g0es_gl0b4l}" });
  }
  return json({ admin: false });
}
