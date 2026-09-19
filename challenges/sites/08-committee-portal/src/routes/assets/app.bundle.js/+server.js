import { SIGNUP_TOKEN } from "$lib/server/state.js";

// Minified-looking client bundle with the signup token embedded — this
// is the actual "recon target" for committee-devportal, not the API
// route itself (which nobody would find without this).
export function GET() {
  const body = `(function(){"use strict";var a={registerEndpoint:"/api/register",signupToken:"${SIGNUP_TOKEN}",clubsEndpoint:"/api/clubs"};window.__RVTC_CONFIG__=a})();`;
  return new Response(body, { headers: { "Content-Type": "application/javascript" } });
}
