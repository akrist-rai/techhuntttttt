# music

Raw source clips for "name that game"-style challenges — a track goes
here, a player listens and names the game it's the soundtrack of, the
flag is the game's name. `01-name-that-game/` is the challenge built
around `music1.mp3`; see that folder's README.md for the actual
challenge writeup and flag TODO.

## Naming convention

Add new tracks as `music2.mp3`, `music3.mp3`, ... — sequential, no
gaps, matching the order you want them turned into challenges.

Each new track becomes its own **separate** numbered challenge (not a
new round bolted onto `01-name-that-game`) — see that folder's own
TODO for what that involves (bump the `04-16` range again, add a new
`content.ts` entry). Metadata (ID3 tags, artist/title) should stay
stripped on every track the way `music1.mp3` already is — the point is
recognizing the music itself, not reading it off a tag.
