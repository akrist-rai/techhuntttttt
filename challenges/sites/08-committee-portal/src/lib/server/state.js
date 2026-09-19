// In-memory state, shared across all three committee-portal challenges
// (committee-portal, committee-devportal, committee-orgchart) — same
// process, same module instance, matching the original Bun app's
// design. See README's deployment note for why this needs a
// persistent-process host (Render), not serverless.
import { createHash } from "node:crypto";

export function md5(s) {
  return createHash("md5").update(s).digest("hex");
}

// Passwords are plaintext, compared with `===` — mirrors
// techincalcommittee-main's real `api/auth/[action].ts` bug
// (`const valid = password === user.passwordHash`) exactly.
export const users = new Map([
  ["intern@ridgeline.committee", { password: "spring2026", role: "editor" }],
  ["admin@ridgeline.committee", { password: "r1dgel1ne-r00t-2026", role: "admin" }],
]);

export const clubs = new Map([
  [1, { name: "Robotics Club", ownerEmail: "intern@ridgeline.committee", notes: "Meeting moved to Thursdays." }],
  [2, { name: "Debate Society", ownerEmail: "intern@ridgeline.committee", notes: "Need a new podium." }],
  [
    99,
    {
      name: "Admin Ops",
      ownerEmail: "admin@ridgeline.committee",
      notes: "Rotate the export endpoint creds before next sprint. flag{brok3n_acc3ss_c0ntrol_ftw}",
    },
  ],
]);

export const SIGNUP_TOKEN = "RVTC-7f3a9c-onboard";

export function tokenFor(email) {
  return md5(email);
}

export function userForToken(token) {
  for (const [email] of users) {
    if (tokenFor(email) === token) return email;
  }
  return null;
}
