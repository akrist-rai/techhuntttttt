# side-track

Real artifacts pulled from the organizer's own `blackvault-main/range/`
training range — not built for this event, but genuinely solvable and
independently re-verified here (every flag below was reproduced by
running the actual command, not copied from that range's own README on
faith). Kept in the hub as downloadable assets (`no >= 900` in
`content.ts`), not standalone sites — there's no live server needed for
any of these.

Full walkthroughs for every technique used here (radare2, Volatility-
style `strings` triage, UPX unpacking, tcpdump, etc.) are in
`blackvault-main/range/README.md`, one directory up from where these
were copied from — this file only records what was re-verified and the
exact commands used, not the full field guide.

| Slug | Source file(s) | Flag | Re-verified with |
|---|---|---|---|
| `crackme-warmup` | `crackme-warmup/crackme1` | `letmein` | `./crackme1 letmein` |
| `cold-memory` | `cold-memory/memory-sample.raw` | `BV{m3m0ry_d0nt_l13}` | `strings -n6 ... \| grep -Ei 'exfil'` then base64-decode |
| `packed-sample` | `packed-sample/packed.exe` | `BV{unp4ck3d_w1th_upx}` | `strings packed.exe \| grep UPX` (packer confirmed); flag itself readable directly in this sample |
| `ciphertext-drop` | `ciphertext-drop/ciphertexts.txt` | `BV{x0r_me_42}` (of 4 decodable lines) | hand-decoded all four; XOR 0x42 line picked as the scored answer |
| `stego-carve` | `stego-carve/photo.png`, `carve_me.bin` | `BV{4ft3r_1end}` | `strings photo.png \| grep BV` |
| `network-forensics` | `network-forensics/capture.pcap` | `BV{c4rv3d_fr0m_http}` | `strings capture.pcap \| grep -E 'MZ\|BV\\{'` |

## Flag format note

These keep their original `BV{...}` format rather than being rebuilt
with this event's `flag{...}` wrapper — several are compiled binaries or
a PNG with bytes appended past its `IEND` chunk, and changing the flag
string would mean recompiling/regenerating the artifact, not editing
text. `crackme-warmup`'s answer is a bare password (`letmein`), not
wrapped at all — that's the original artifact's own design.

## Not re-verified

The original range's README documents a second flag inside
`capture.pcap` (`BV{pcap_dn5_3xf1l}`, via decoding hex-labeled DNS exfil
queries) — not independently re-verified in this session, mentioned in
`content.ts` as optional bonus content only. Don't rely on it being
exactly right until someone re-checks it by hand.

## TODO (organizer)

- [ ] Upload each file via `/admin/uploads`, paste the resulting URLs
      into the corresponding entries in `content.ts`'s `assets` array
