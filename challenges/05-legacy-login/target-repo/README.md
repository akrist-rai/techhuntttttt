# ironclad-legacy-auth

The login backend I built Ironclad back in 2019. They're still running
it apparently (someone from their team emailed me about it last month —
oops). Posting the source here since I never handed it over cleanly and
figure future-me will want to remember how this worked.

## Running it

```bash
bun run server.js
# -> legacy-auth listening on http://localhost:4022
```

## Endpoint

`POST /login` with `{ "username": "...", "password": "..." }`.

## Known issues (from my old notes, never filed anywhere official)

> Both fields go straight into a raw SQL string — no parameterization,
> no escaping. Tested this against my local copy before I forgot about
> it:
>
> ```
> $ curl -s http://localhost:4022/login -X POST \
>     -H "Content-Type: application/json" \
>     -d '{"username":"admin'"'"' -- ","password":"anything"}'
> {"ok":true,"username":"admin","role":"admin"}
> ```
>
> Yeah. That's a straight auth bypass — `' -- ` comments out the password
> check entirely. Should be an easy fix (parameterized queries, or at
> minimum escape the input) but I don't think anyone at Ironclad's
> technical enough to have noticed. Leaving this here as a reminder to
> either fix it properly or tell them to stop using it.
>
> flag{sq1_1nj3ct10n_1s_f0r3v3r}

## TODO

- [ ] Parameterize the query (see Known issues)
- [ ] Actually tell Ironclad about this
- [ ] Stop doing unpaid contract cleanup on my own time
