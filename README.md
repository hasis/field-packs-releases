# field-packs

Packs for the **OP-1 Field** by hasis. They add to the tape screen, the mixer and the input, and run on Faust's
[open-field](https://github.com/LaP0573/open-field).

**[Interactive guide](https://hasis.github.io/field-packs-releases/)**: every gesture, step by step, on a drawing of the Field.

![The tape screen in 89MPH: segment readouts, markers' flags, dot-matrix lanes](docs/screens/tape-views/89mph-tape.png)

## Packs

**Tape**

| Pack | What it does | Needs |
| --- | --- | --- |
| [lanes](packs/lanes/README.md) | Waveforms in the clips, a height zoom, tall lanes | |
| [markers](packs/markers/README.md) | Up to 16 markers a tape: name, cue, jump, loop, move a section | |
| [perform](packs/perform/README.md) | The markers as a set list, and a song arranger | markers |
| [punch](packs/punch/README.md) | 14 punch-in effects on the white keys | perform or vu |
| [themes](packs/themes/README.md) + [theme_89mph](packs/theme_89mph/README.md) | The tape screen, PERFORM and the mixer as a car head unit | each other |
| [recstart](packs/recstart/README.md) | Hold REC, and the first sound on the input starts the take | |

**Input**

| Pack | What it does | Needs |
| --- | --- | --- |
| [tune](packs/tune/README.md) | Pitch correction and harmonies on the live input, and as an effect | |

**Mixer**

| Pack | What it does | Needs |
| --- | --- | --- |
| [vu](packs/vu/README.md) | Visualizers on the mixer's levels page; HELP picks the look | one look or more |

Looks for vu: [SUNDOWN](packs/vu_sundown/README.md), [SPECTRUM](packs/vu_spectrum/README.md),
[CLASSIC](packs/vu_classic/README.md), [LCD](packs/vu_lcd/README.md), [VU](packs/vu_meter/README.md),
[GOOD TIMES](packs/vu_goodtimes/README.md), [SCOPE](packs/vu_scope/README.md). Copy only the ones you like.

| SUNDOWN | SPECTRUM | LCD |
| --- | --- | --- |
| ![SUNDOWN](packs/vu_sundown/pictures/sundown_vu34.gif) | ![SPECTRUM](packs/vu_spectrum/pictures/spectrum_vu34.gif) | ![LCD](packs/vu_lcd/pictures/lcd_vu34.gif) |

## Install

You need an OP-1 Field on **OS 1.7.3** (+0 or +1) with open-field installed.

1. Tick the packs on open-field's install page, or download the `.pack` files from [`packs/`](packs).
2. For downloaded files: put the unit in disk mode, copy them into its `packs` folder, leave disk mode, switch off and on.

To update, copy the new file over the old one. [`packs/`](packs) always has the newest version of each.

**If something goes wrong:** hold **HELP** while you switch the unit on and no pack loads. Then delete the pack that misbehaves.

## More

- [Player's Guide](docs/PLAYERS-GUIDE.md)
- [Changelog](CHANGELOG.md)
- Questions and sounds: [Discussions](https://github.com/hasis/field-packs-releases/discussions). Bugs: [Issues](https://github.com/hasis/field-packs-releases/issues).

Not made, endorsed or supported by Teenage Engineering ([NOTICE](NOTICE)). open-field changes your unit's firmware, so
this is at your own risk. A pack can read and write the files on your unit: take packs only from people you trust.

MIT, 2026 hasis ([LICENSE](LICENSE)). Third-party parts: [THIRD-PARTY.md](THIRD-PARTY.md).
