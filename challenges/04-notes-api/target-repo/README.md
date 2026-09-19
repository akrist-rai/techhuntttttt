# notes-api

Backend for the GreenLeaf Notes beta. Bare-bones on purpose — we're
optimizing for shipping something Rhea can demo, not for winning any
architecture awards.

## Running it

```bash
bun run server.js
# -> notes-api listening on http://localhost:4021
```

## Endpoints

- `GET /notes` — your own notes (send `X-User: <username>`)
- `GET /notes/:id` — a single note by ID

## Known issues

Filed this as a bug against myself before I forget again:

> **IDOR on `/notes/:id`** — filed by d.marsh
>
> `/notes/:id` doesn't check that the note you're asking for actually
> belongs to the user in `X-User`. Anyone can just walk the ID space.
> Repro from testing against staging this morning:
>
> ```
> $ curl -s http://staging.greenleaf.internal:4021/notes/1 -H "X-User: guest"
> {"requestedAs":"guest","note":{"id":1,"owner":"admin","content":"beta invite gate is still open, rotate before launch — flag{1d0r_1s_n3v3r_j5t_th30ry}"}}
> ```
>
> That's admin's note. As a `guest`. Need to add an ownership check
> before this goes anywhere near production. Opening this as a TODO,
> not fixing tonight — demo's in six hours and this at least *works*.

## TODO

- [ ] Ownership check on `/notes/:id` (see Known issues above)
- [ ] Actual auth instead of an `X-User` header anyone can set to
      whatever they want
- [ ] Tests (lol)
