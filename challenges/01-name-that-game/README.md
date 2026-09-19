# name-that-game

Beginner-track opener, no cyber tooling at all: listen to a short
soundtrack clip and name the video game it's from. Asset-only, same
"no live site, upload to the hub" model as `../side-track/`, just
numbered into the main sequence (`no: 1`) instead of the `no >= 900`
side track — this one's meant to be the very first thing a player sees.

Source clip lives in `../music/music1.mp3` (see that folder's own
README.md for the naming convention future tracks follow). Not
duplicated here — reference it directly when uploading via
`/admin/uploads`, same as any side-track asset.

## Solve path

Listen to the track, recognize (or search a few identifying lyrics/
melody bars/instrument cues for) the game it's the soundtrack of, submit
`flag{<game_name>}`.

## TODO (organizer)

- [ ] Confirm which game `music/music1.mp3` is actually from — this
      wasn't guessable from the file itself (ID3/metadata was stripped
      deliberately, and the file needs to actually be heard, not just
      inspected)
- [ ] Set the real flag once confirmed, following the existing
      `flag{snake_case}` convention (e.g. `flag{hollow_knight}`,
      `flag{stardew_valley}`) — lowercase, spaces as underscores
- [ ] Upload `music/music1.mp3` via `/admin/uploads`, paste the URL into
      this entry's `assets` array in the hub's `content.ts`
- [ ] As more tracks are added (`music/music2.mp3`, `music3.mp3`, ...),
      each becomes its own new challenge entry (not a new round bolted
      onto this one) — bump `no` for the existing 3-16 range again when
      that happens, same two-phase rename this batch used
