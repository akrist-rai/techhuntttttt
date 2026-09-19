# wavelength-prefs

The subscriber preferences service behind Wavelength's "manage your
subscription" page. We built this ourselves instead of paying for a
mailing-list SaaS. It shows.

## Running it

```bash
bun run server.js
# -> wavelength-prefs listening on http://localhost:4024
```

## Endpoints

- `GET /prefs` — your prefs (cookie: `session=<subscriber-id>`)
- `POST /prefs/unsubscribe` — unsubscribes the cookie'd user

## Known issues

Left as a comment in the PR that never got reviewed:

> `/prefs/unsubscribe` is a plain cookie-authenticated POST with no CSRF
> token, no `SameSite=strict`, nothing. `exploit.html` in this repo is
> the whole PoC — host it anywhere, get a logged-in subscriber to open
> it, and it silently unsubscribes them the moment the page loads. No
> JS needed on their end, no confirmation dialog, nothing.
>
> Tested against a local run:
>
> ```
> $ curl -s http://localhost:4024/prefs -H "Cookie: session=listener-42"
> {"user":"listener-42","prefs":{"subscribed":true,"digestFrequency":"weekly"}}
> $ open exploit.html   # victim's browser, already logged in
> $ curl -s http://localhost:4024/prefs -H "Cookie: session=listener-42"
> {"user":"listener-42","prefs":{"subscribed":false,"digestFrequency":"weekly"}}
> ```
>
> Flipped `subscribed` without the victim doing anything but opening a
> page. flag{cr0ss_s1te_r3quests_ar3nt_fr33}

## TODO

- [ ] Add a CSRF token to every state-changing route, not just this one
- [ ] `SameSite=strict` on the session cookie at minimum
- [ ] Re-review that PR someone opened three months ago
