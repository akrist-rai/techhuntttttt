# guestbook

Tiny drop-in guestbook widget, `localStorage`-backed so it doesn't need
a backend. One of like 200 weekend projects, most of which don't even
have READMEs, but I use this one myself so it gets a little more care.

## Usage

Just open `guestbook.html`. Entries persist in `localStorage`.

## Known issues

Reported this to myself in an issue I never actually filed:

> Entries render via `innerHTML` with zero escaping (`guestbook.html`,
> the `render()` function). Anyone who signs the book can drop a
> `<script>` or an `<img onerror=...>` and it runs for every single
> person who opens the page after them. Confirmed with:
>
> ```html
> <img src=x onerror="document.title='flag{st0r3d_xss_str1kes_ag41n}'">
> ```
>
> Signed that in as a "name" once to see what would happen — sure
> enough, page title changed for the next tester who loaded it. Never
> got around to swapping `innerHTML` for `textContent` since this was
> only ever meant for my own site where I trust whoever's signing it
> (mostly just me testing things, lol).

## TODO

- [ ] `textContent` instead of `innerHTML`, obviously
- [ ] Maybe rate-limit entries
- [ ] Stop using `localStorage` as a database
