# Design library

Frozen copies of every design that has shipped in a build, kept here so a look is never lost when the build moves to its real site. Each site ends up with its own UI; this is where the parts come from.

Live: <https://skm-lab.pages.dev/designs/>

## Layout

```
designs/
  index.html              gallery of every design, with the palette and when to use it
  layouts/<slug>/
    preview.html          the whole page, working, exactly as it shipped
    theme.css             the extracted style block — copy this, then edit
    design.md             palette table, type pairing, structure that worked, what not to do
```

## How to use it

1. Open `designs/index.html` and pick the layout closest to the job.
2. Open its `preview.html` to see the real thing, and `design.md` for the tokens.
3. Copy `theme.css` into the new build and change the palette **deliberately** — one accent colour, not three.
4. When the build ships, add its design back here with a new slug. Two builds should never share a palette unless they are the same product.

## Rules

1. **A design is an asset, not a one-off.** If a build produced a look worth reusing, it gets a folder here in the same commit.
2. **Freeze, do not fork.** `preview.html` is a copy of what shipped. Improve it by adding a new slug, not by editing history.
3. **No lorem ipsum, no screenshots.** The preview is the working page.
4. **Every layout names its source build** in `design.md`, so the trail back to the real site is one link.
