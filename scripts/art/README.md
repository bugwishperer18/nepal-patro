# Drawings

The pictures in `art/` are drawn by the code here. They are original artwork, and the site only loads the finished WebP files, so there is still no build step.

- `folk.mjs`, `cast.mjs`, `nature.mjs`: people, dress, instruments, buildings, animals.
- `scenes.mjs`, `months.mjs`: the twelve monthly paintings.
- `spots.mjs`: small drawings for the other pages.
- `pages.mjs`: a scene per page, and small festival, tool and rashi drawings. They are WebP files 480 by 260 or 120 by 120 at twice the size.
- `ink.mjs`: the ink line and watercolour. The ground is transparent, so one file works on light and dark paper.
- `render.mjs`, `encode.py`: draw everything, or only the names given.
- `share.mjs`: `build/social-preview.png`, the picture shown when someone shares the link.

```sh
node scripts/art/render.mjs 'month-*'
```

This needs Playwright's Chromium (or `CHROMIUM=/path/to/chrome`) and Python with Pillow.

Each month has three files: `month-NAME.webp` (1605 by 900), `-phone` (880 by 550) and `-small` (352 by 216).

In a scene, everything drawn after `FRONT` keeps its full colour where the paint fades into the paper. Put people and objects after it.
