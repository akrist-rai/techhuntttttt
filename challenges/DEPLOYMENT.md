# Deploying the 16 main-track challenges — organizer plan

## Why this needed a plan

13 of the 16 main-track challenges are genuinely separate frontends (per
the corrected architecture — see the main plan's §3.1). Deployed
naively, that's 13 separate deploy runs, 13 separate places to remember
"did I set the hub URL right," and 13 separate repos to keep in sync
with the shared flag-submission contract. This plan is the difference
between that and one command (per hosting target — see the adapter
split below). The other 3 (`01-03`, the new beginner-track openers — see
"The 3 new asset-only openers" below) need no deploy at all.

## Status: all 13 sites built, none deployed; 3 new openers scaffolded

Every one of the 13 numbered-site challenges has a real SvelteKit +
Tailwind v4 app under `sites/`, independently exploited by hand against
its own built production server (not just dev mode) — see each site's
own README.md for its specific verified solve path. None are actually
deployed to a live URL yet; every `site_url` in the hub's `content.ts`
is still `null`. The 3 new openers (`01-name-that-game`,
`02-view-source`, `03-property-of`) are asset-only — no site to deploy,
just an upload to the hub via `/admin/uploads` (same as `side-track/`) —
see their own README.md files.

## The monorepo layout

```
challenges/
├── package.json          # npm workspaces root
├── packages/
│   └── ui/                # @techhunt/ui — shared Svelte component library
│       └── src/
│           ├── HuntFlagForm.svelte   # the ONE flag-submission widget every site uses
│           ├── Ambient.svelte        # grain+vignette overlay, ported from techincalcommittee-main
│           └── BootTerminal.svelte   # cold-boot intro, ported from fightclub-akrist-main
├── 01-name-that-game/      # NOT a site — asset-only opener, see "3 new openers" below
├── 02-view-source/         # NOT a site — asset-only opener
├── 03-property-of/         # NOT a site — asset-only opener
├── music/                  # music1.mp3, music2.mp3, ... — raw source for 01-name-that-game
├── sites/
│   ├── 04-notes-api/            # adapter-vercel — static content only
│   ├── 05-legacy-login/         # adapter-vercel
│   ├── 06-guestbook/            # adapter-vercel
│   ├── 07-mail-prefs/           # adapter-vercel
│   ├── 08-committee-portal/     # adapter-node — shared in-memory state (serves #8/9/11)
│   ├── 10-techcorp/             # adapter-node — self-loopback SSRF fetch
│   ├── 12-netdiag/              # adapter-node — spawns `ping` + a bundled binary
│   ├── 13-config-merge/         # adapter-node — process-global prototype pollution
│   ├── 14-filedrop/             # adapter-node — dynamic runtime file path, not statically traceable
│   ├── 15-sso-internal/         # adapter-vercel
│   └── 16-the-vault/            # adapter-node — writes+reads uploads/, executes a bundled binary
├── side-track/             # NOT deployed sites — downloadable bonus artifacts, hub-hosted
└── scripts/
    └── deploy-all.sh
```

## The 3 new asset-only openers (`01-03`)

Added as a beginner on-ramp ahead of the 13 sites above — no cyber
tooling, no code, just looking closely at something and reading. Same
"no live site, upload an asset to the hub" model as `side-track/`,
just numbered into the main sequence (`no: 1-3`) instead of the `no >=
900` side track, since these ARE meant to gate/precede the rest rather
than sit off to the side. See each folder's own README.md:

- **`01-name-that-game`** — identify the video game a soundtrack clip
  (`music/music1.mp3`, more to follow as `music2.mp3`, etc.) is from;
  flag is the game's name. Flag not set yet — needs the organizer to
  confirm the actual track/game per file (see that README's TODO).
- **`02-view-source`** — a static `page.html`; the flag is sitting in an
  HTML comment, findable with nothing but "View Page Source"
  (Ctrl+U/⌘-Opt-U or right-click → View Page Source) — no browser
  devtools needed.
- **`03-property-of`** — a `badge.jpg`; the flag is in the image's EXIF
  `ImageDescription` field, findable with any free online EXIF
  viewer or a file-properties panel, no install required.

One `npm install` at the `challenges/` root installs every site's
dependencies AND links `@techhunt/ui` locally via npm workspaces —
there's exactly one `node_modules` tree for the whole monorepo, not 13.

## The adapter split — read this before deploying

Six sites — `08-committee-portal`, `10-techcorp`, `12-netdiag`,
`13-config-merge`, `14-filedrop`, `16-the-vault` — use
`@sveltejs/adapter-node` instead of `adapter-vercel`, and **need a real,
always-on process** (Render, a VM, Fly — anything that isn't
serverless). This wasn't a style choice; each one hit a genuine
serverless-incompatibility while being ported, discovered by actually
building and testing them, not assumed upfront:

- **committee-portal** shares one in-memory `users`/`clubs` map across
  its three pages (register a user on one page, read them back on
  another) — only holds together if the same process serves every
  request.
- **config-merge**'s entire bug is a JS engine's `Object.prototype`
  getting polluted in one request and read back in another — same
  same-process requirement, just via a language-level global instead of
  an app-level one.
- **techcorp**'s SSRF demo fetches its own `http://localhost:<port>/...`
  — there's no listening port to loop back to inside a serverless
  invocation, only inside a real running server.
- **netdiag** and **the-vault** both `exec()` a bundled binary
  (`flagctl`, `vault`) — needs a real filesystem the binary sits on and
  an OS that actually has `ping`/`file` installed, not a guarantee on
  every serverless runtime image.
- **filedrop** builds its vulnerable file path from user input at
  request time — Vercel's build-time file-tracing can't see which files
  a dynamic path might touch, so it can't bundle them; a real
  always-present filesystem sidesteps the problem entirely.

The other five (`04-07`, `15`) have no cross-request state and no
filesystem/exec dependency, so `adapter-vercel` is fine — and simpler
where it works.

## What's shared vs. what's per-site

**Shared** (`packages/ui`): the flag-submission behavior — reading the
`t` token from the URL, POSTing to `/api/challenges/submit`, showing the
result, surfacing `unlocked.entry_url` on success. Every site imports
`HuntFlagForm` from `@techhunt/ui` and gets this for free; fixing a bug
in the submission flow means editing one file, not 13.

**Per-site** (each site's own `src/routes/layout.css`): the actual
theme — colors, fonts, layout. `HuntFlagForm` renders using CSS custom
properties (`--hunt-accent`, `--hunt-panel`, `--hunt-border`, etc.)
rather than hardcoded Tailwind color classes, specifically so the shared
component still looks native to whatever theme a given site defines,
matching the "13 different frontends, each its own style" requirement —
shared behavior, never a shared look.

**Per-site, not committed** (`.env`, gitignored — `.env.example` is
committed instead): `PUBLIC_HUB_ORIGIN`, the one thing every site needs
to know to talk to the shared backend. Read via SvelteKit's
`$env/static/public`, so pointing a site at the real production hub is
an environment variable set on the hosting platform, not a code change.

## Real code borrowed from the user's other projects

Three sibling repos (`fightclub-akrist-main`, `fmab-main`,
`techincalcommittee-main` — not part of this monorepo, live one level up
alongside it) supplied actual code, not just thematic inspiration:

- **`packages/ui/src/Ambient.svelte`** — the grain/vignette overlay is a
  verbatim port (markup, CSS, `@keyframes grain`) of
  `techincalcommittee-main/src/index.css`'s `.amb-grain`/`.amb-vignette`,
  which that project's own comments trace back to
  `fightclub-akrist-main/FightClub.jsx`'s `.grain`/`.vig`. Used by
  `08-committee-portal`, `15-sso-internal`, and `16-the-vault`.
- **`packages/ui/src/BootTerminal.svelte`** — a Svelte 5 rewrite of
  `fightclub-akrist-main/FightClub.jsx`'s `Boot` component: same
  line-by-line typed-log behavior, click-anywhere-to-skip, and the exact
  `.boot`/`.blk` cursor CSS. Used by `16-the-vault` as its pre-upload
  intro; each site passes its own `lines` prop instead of Fight Club's
  hardcoded copy.
- **`sites/08-committee-portal/src/routes/layout.css`** — the theme's
  tokens and `.chip`/`.btn` primitives are ported verbatim from
  `techincalcommittee-main/src/index.css`'s own "cinematic design
  language" block, not a fresh reskin — appropriate since #8/9/11's bugs
  are already patterned on that real app.
- **`sites/15-sso-internal/src/lib/ClassifiedMemo.svelte`** — a Svelte
  port of `fightclub-akrist-main/FightClub.jsx`'s `Redact`/`Dossier`
  components (same CSS classes, same always-fails "declassify" gag),
  repurposed as a decoy: reading its redactions doesn't help, forging
  your own `alg:none` token does.

`fmab-main` (Fullmetal Alchemist Brotherhood fan site) was read in full
— its `Gate.jsx` toll/unlock interaction and `Cover.jsx` boot sequence —
but its components are tightly coupled to bespoke libs (`motion/react`,
`lib/sfx.js`, `lib/circles.jsx`) and anime-specific content, so nothing
from it shipped verbatim; `fightclub-akrist-main`'s plainer, dependency-
free components ported more directly instead.

## Adding a new site

```bash
cd challenges/sites
npx sv create --template minimal --types jsdoc \
  --add "tailwindcss=plugins:none" "sveltekit-adapter=adapter:vercel" \
  --no-install your-slug
cd your-slug
# add "@techhunt/ui": "*" to dependencies in package.json
echo "PUBLIC_HUB_ORIGIN=http://localhost:3000" > .env
echo "PUBLIC_HUB_ORIGIN=http://localhost:3000" > .env.example
cd ../.. && npm install   # re-run at the challenges/ root to link the new site
```

If the site needs cross-request state, a self-referential fetch, or to
execute a bundled binary/access a dynamic filesystem path — swap to
`adapter-node` per the section above (`npm install --save-dev
@sveltejs/adapter-node --workspace=sites/your-slug`, then swap the
import in `vite.config.js` and remove the vercel adapter from
`package.json`).

## One-command deploy

```bash
npm run deploy:all
```

runs `scripts/deploy-all.sh`, which loops every directory under `sites/`
and runs `vercel --prod` in each. This currently assumes every site
deploys to Vercel — it does NOT yet branch on the adapter-node sites
needing a different target (Render doesn't have an equivalent one-CLI-command
deploy the same way; typically a git-connected auto-deploy per service
instead). Treat the script as correct for the six `adapter-vercel`
sites today, and as a TODO for wiring in the `adapter-node` ones once
you've picked how you're standing up Render (or wherever) for them —
each is linked to its own project the first time via `vercel link` /
Render's own git-connect flow, same as any normal project; this script
doesn't create projects, just deploys already-linked ones.

For full CI automation instead of running this by hand, the Vercel-side
half of this works as a GitHub Actions job matrix (one job per site
directory, `vercel --prod --token=$VERCEL_TOKEN` in each) triggered on
push — not set up yet.

## Reusing your own existing deployed sites

Three of your own repos came up as candidate material:

- **`techincalcommittee-main`** — this is real, already-deployed, and its
  actual bugs (plaintext password compare, a hidden `/admin/register`
  route, broken object-level access control) are exactly what challenges
  #8/9/11 are built around. Right now those three challenges run against
  a **fresh recreation** (`sites/08-committee-portal`) rather than your
  real deployment — deliberately, so a live CTF's traffic (including
  anything that mutates data, like the broken-access-control exploit)
  never touches your actual production instance/database. If you'd
  rather point the real challenges at your real live URL instead, that's
  a one-line change (set `site_url` in the hub's `content.ts` to your
  real Vercel URL) — just confirm you're fine with CTF traffic
  (stored-XSS-style edits, role-check bypasses, session-token forgery
  attempts) hitting your actual deployed data before switching, since
  there's no automatic reset between teams that way.
- **`fightclub-akrist-main`** and **`fmab-main`** — pure front-end fan
  pages, no backend, nothing to exploit. Used as OSINT decoy content
  instead: `legacy-login`'s vendor-credit clue (the OSINT trail for
  challenge #5) now mentions that the same GitHub handle's other pinned
  repos are unrelated side projects ("a fight-club fan page, something
  called the-gate-of-truth") — real, findable, and deliberately not the
  answer, adding investigative noise the way a real OSINT hunt would.
  Push your actual `fight-club`/`the-gate-of-truth` repos under that
  same GitHub handle (`rfalk-dev`, or whatever you actually name it) to
  make this trail real rather than just descriptive text.

## Images

A first pass of your `good stuff/` folder's art is in: `04-notes-api`
uses `Burning - Inspired by Van Gogh.jpeg` as its hero banner,
`05-legacy-login` uses one of the untitled cityscape pieces as a header
backdrop. Picked for being generic/atmospheric rather than tied to a
specific recognizable character, and for working as a wide crop (most of
the folder is phone-wallpaper portrait orientation, which fits a card
thumbnail better than a hero banner). The other 11 sites don't use one
yet — not every site needs one, but worth a pass if you want more visual
variety across the set.

## What's not done yet

- **Nothing is deployed.** All 13 are built and verified locally; none
  have a real URL yet. That's the actual next step.
- `scripts/deploy-all.sh` only handles the Vercel-hosted six; the
  Render-bound six need their deploy flow wired in (see "One-command
  deploy" above).
- No CI/CD wiring yet (GitHub Actions matrix deploy).
- The GH-Actions-SSH path for `the-vault` (optional, not required to
  solve it) is scaffolded but untested — see that site's own README.
