# Third-party notices

The packs are MIT ([LICENSE](LICENSE)), 2026 hasis, except for the parts below built into them, which keep their own
licences.

| Part | In | Licence |
| --- | --- | --- |
| OP-XY SDK headers (integer types, fixed-point helpers), Open-XY contributors | `tune.pack` | MIT, [licenses/open-xy.txt](licenses/open-xy.txt) |
| The pitch tracking and correction of TUNE (`tuner.hpp`), from the Auto Tune extension by **Kristaps Dreija** in [xy-machines](https://github.com/kristapskristaps/xy-machines) (release tag `autotune-v0.2.0`): the sound of TUNE | `tune.pack` | MIT, [licenses/xy-machines.txt](licenses/xy-machines.txt) |

**Published science, no code.** The clarinet's reed and bore follow the model published by Ph. Guillemain, J. Kergomard and Th. Voinier, "Real-time synthesis of clarinet-like instruments using digital impedance
models", J. Acoust. Soc. Am. 118 (1), 2005.
The code is hasis's own, written from the paper's equations; no code was taken from the paper's authors or from any other
synthesizer. clarinet.pack holds no third-party code.

**Published descriptions, no code.** boarder is written from published descriptions of how tonewheel organs and
transistor combo organs work, inspired by setBfree's published design. The code, tables and sounds are hasis's own;
no code was taken from any organ, emulation or open-source organ project (setBfree's included); boarder.pack holds no third-party code.

**open-field.** Every pack is a pack for [open-field](https://github.com/LaP0573/open-field) by Faust (LaP0573): its
base, loader, pack format and build tools make these packs possible (MIT). The packs here were built with its stock
tools (vu.pack, lanes.pack, themes.pack and miditracks.pack with tools that add option words and files per tape,
open-field PRs #56 / #55, pending; on a base without them those asks are left aside).

**Not included.** No Teenage Engineering firmware, firmware bytes or unit files are in these packs or this repository.

**Whose work this is.** Every pack here was written by hasis: TUNE's page and harmonies, the engines (the clarinet, boarder), recstart, the tape views (lanes, themes and its looks 89MPH and CONSOLE, perform, punch, markers, miditracks;
the punch-in effects and the looks' art are our own, no code taken from any effect, DJ mixer or console), vu and its
looks (the characters BELLA and ANDY, the looks' art and the old desktop players' looks are our own riffs: no names,
logos, skins or assets of theirs).
The only parts by others are the ones in the table above.
