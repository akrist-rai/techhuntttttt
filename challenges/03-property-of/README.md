# property-of

Beginner-track opener. A single image (`badge.jpg`) whose flag lives in
its EXIF `ImageDescription` field, not anywhere visible on the image
itself. Findable with a file's "Properties"/"Get Info" panel or any
free online EXIF viewer — no install, no command line required (though
`exiftool badge.jpg` or `strings badge.jpg | grep flag` both work too,
for anyone who does have tooling handy).

Asset-only, same model as `../side-track/`: no live site, just upload
`badge.jpg` via `/admin/uploads`.

Flag: `flag{3x1f_d4t4_1s_publ1c_1nf0}` — verified round-tripping via
`PIL.Image.getexif()` and independently via `strings badge.jpg`.

## Solve path

1. Download `badge.jpg`.
2. Check its metadata/properties (OS file info panel, or any free
   online EXIF viewer) rather than just looking at the picture.
3. Read the flag out of the "Description"/"ImageDescription" field.

## TODO (organizer)

- [ ] Upload `badge.jpg` via `/admin/uploads`, paste the URL into this
      entry's `assets` array in the hub's `content.ts`
