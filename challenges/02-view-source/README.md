# view-source

Beginner-track opener. A single static page (`page.html`); the flag
sits in an HTML comment near the bottom of the file. No devtools, no
network requests, no code — just "View Page Source"
(Ctrl+U / right-click → View Page Source), the most basic recon habit
there is.

Asset-only, same model as `../side-track/`: no live site to deploy,
just upload `page.html` via `/admin/uploads` (or host it as a static
file the hub links to — either way the player just opens it in a
browser).

Flag: `flag{v13w_s0urce_1s_st1ll_0s1nt}` (already embedded in
`page.html`, verified by opening the file directly).

## Solve path

1. Open `page.html` in a browser.
2. View its source instead of just the rendered page.
3. Read the flag out of the HTML comment at the bottom.

## TODO (organizer)

- [ ] Upload `page.html` via `/admin/uploads`, paste the URL into this
      entry's `assets` array in the hub's `content.ts`
