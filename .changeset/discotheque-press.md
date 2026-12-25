---
'@trentesix/discotheque': minor
'@trentesix/core': minor
---

Discothèque is redrawn to read as a professional tool while staying bold. Its colours are warm black, ivory, vermilion and mustard, checked in both themes; `--link` is the action colour, and `--rust` is a true red kept for errors. Corners are 3 to 6px, outlines and dividers are 1px, offset shadows are smaller, and the springs land without a visible bounce. Archivo replaces Karla for text, and Fraunces replaces Bagel Fat One for empty states, so the package depends on `@fontsource-variable/archivo` and no longer on Karla or Bagel Fat One. A look value can be given per theme (`{ "light", "dark" }`). New variables a look may set, which component CSS reads with its own size as the fallback: `--h-*` (control heights), `--r-8`, `--r-6`, `--r-5` and `--r-pill` (small corners), `--p-field` (space above and below a field's text) and `--display-axes` (the display face's variable axes, which rich text now applies). `switchLights()` takes `{ back: true }`: the old theme shrinks into the switch, for turning the lights off.
