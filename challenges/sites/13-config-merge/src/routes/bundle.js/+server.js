// This is the artifact the RE step is actually about — a "minified
// server bundle" a curious visitor might find linked from an error page
// or a source map reference, spelling out the exact check in plain(ish)
// text once you unminify it. Served as plain text at /bundle.js (this
// route directory's dotted name maps directly to that URL path).
const BUNDLE = `function m(t,s){for(var k in s){if(s[k]!==null&&typeof s[k]==="object"){if(!t[k])t[k]={};m(t[k],s[k])}else{t[k]=s[k]}}return t}
function whoami(){var ctx={};if(ctx.grantsAdmin===true){return{admin:true,flag:"flag{prot0_p0llut10n_g0es_gl0b4l}"}}return{admin:false}}
module.exports={merge:m,whoami:whoami};`;

export function GET() {
  return new Response(BUNDLE, { headers: { "Content-Type": "application/javascript" } });
}
