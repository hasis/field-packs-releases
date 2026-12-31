# guide

The packs' gestures, played on a line drawing of the OP-1 Field. Plain static files: `index.html`, `style.css`,
`guide.js`, `packs.json`, `img/`. No build, no dependencies; relative paths only, so it works from GitHub Pages too.

## Run

```
python3 -m http.server 8765 --directory guide
```

then open http://localhost:8765/ (`#cherd` etc. opens that pack's card).

## Add a pack

Add an entry to `packs.json`, screenshots (480x216 or 960x432 PNG) to `img/`:

```jsonc
{
  "id": "markers",                 // the pack's folder in packs/ (the README link)
  "name": "markers",
  "version": 113,
  "line": "One line, as in catalog.json.",
  "gestures": [
    {
      "title": "Time zoom",
      "does": "What it does, from the pack's README.",
      "steps": [
        { "say": "Hold HELP, turn the 2nd knob", "hold": ["help"], "turn": ["k2+"], "shot": "img/markers-zoom.png" }
      ]
    }
  ]
}
```

A step: `say` (shown under the device; 1st..4th are coloured as their knob), and any of `hold` (lit solid),
`press` (pulses), `turn` (`k1+` .. `k4-`: an arrow around the knob, + clockwise), `shot` (shown in the screen).

Names, as the probe's: `help metro synth drum tape mixer t1..t4 s1..s8 seq lift drop cut rec play stop left right
shift mic com k1..k4` (the knobs; held or pressed = their click) and the keyboard `f3 f#3 g3 .. e5`.

Headers and display text are in Field Sans, CHERD's font: `font/PetalumaScript.otf`, Petaluma Script (c) 2018
Steinberg Media Technologies GmbH, SIL Open Font License 1.1 (`font/OFL.txt`), shipped unmodified and named "Field Sans"
only in the CSS. Body text is the system font.

Gestures and words come from the packs' READMEs and CHANGELOG.md only.

A pack may carry `section` (its heading; packs are listed in order, a heading where it changes), `shot` (a card picture),
`looks` ([{id, name, version, line, shot}], a group card's looks), `beta: true` (a beta tag and note) and `doc` (the docs link, a path after github.com/hasis/field-packs-releases/blob/, e.g. `beta/packs/smpl/MANUAL.md`; default main's README). A step may carry `why`: one or two plain sentences under the step text, for a control that needs explaining (CHERD's Spread, Flow, FEEL).

Light / dark: the system setting, or the header toggle (kept in localStorage). Colours are CSS custom properties in `style.css` (`:root` and `:root[data-theme="dark"]`); the device and the shots look the same in both.
