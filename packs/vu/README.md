# VU (vu.pack)

Visualizers for the OP-1 Field's **mixer**. They show the **master mix** as you hear it, after the master effect. Version 39,
OS 1.7.3 (the +0 and +1 releases both work), open-field. **Needs at least one look pack.**

![SUNDOWN: a synthwave sunset over mirrored mountains made of the bands](../vu_sundown/pictures/sundown_vu34.gif)

| | | |
| --- | --- | --- |
| ![SPECTRUM](../vu_spectrum/pictures/spectrum_vu34.gif) | ![CLASSIC](../vu_classic/pictures/classic_vu34.gif) | ![LCD](../vu_lcd/pictures/lcd_vu34.gif) |
| SPECTRUM | CLASSIC | LCD |
| ![VU](../vu_meter/pictures/meter_vu34.gif) | ![GOOD TIMES](../vu_goodtimes/pictures/goodtimes_vu34.gif) | ![SCOPE](../vu_scope/pictures/scope_vu34.gif) |
| VU | GOOD TIMES | SCOPE |

## Looks

Each look is its own small pack. Copy `vu.pack` and only the looks you watch.

| Pack | Look | Room |
| --- | --- | --- |
| `vu.pack` (needed) | none of its own | 36 KB |
| [`vu_sundown.pack`](../vu_sundown/README.md) | SUNDOWN: a sunset over mountains made of the bands | 2 KB |
| [`vu_spectrum.pack`](../vu_spectrum/README.md) | SPECTRUM: an LED analyser | 2 KB |
| [`vu_classic.pack`](../vu_classic/README.md) | CLASSIC: thin bars with peak caps, or the wave as dots or lines | 3 KB |
| [`vu_lcd.pack`](../vu_lcd/README.md) | LCD: a dot-matrix panel with the tape, the BPM and 30 bars | 4 KB |
| [`vu_meter.pack`](../vu_meter/README.md) | VU: two needle meters with PEAK lamps | 8 KB |
| [`vu_goodtimes.pack`](../vu_goodtimes/README.md) | GOOD TIMES: a feedback picture kicked by the beats | 30 KB |
| [`vu_scope.pack`](../vu_scope/README.md) | SCOPE: the wave, a goniometer and a phase bar | 28 KB |

## Use

All of it is on the mixer's levels page.

| Gesture | Does |
| --- | --- |
| **HELP** | the picker: the 1st knob moves, a click picks that look and shows it, HELP again closes |
| **tap the mixer key** (let go within 0.3 s) | the picked look on / off; off is TE's mixer. Nothing picked yet: SUNDOWN, or the first look installed. `NO LOOKS` with no look pack |
| hold the mixer key | as on TE's mixer (with 8 tracks: tracks 5-8) |
| on a look: **1st..4th knob** | TE's master EQ: LOW, MID, HIGH, ALL (the three together) |
| on a look: a knob click | TE's levels page for 1.5 s, then the look again |
| on a look: **shift + a key** | cues that marker, as on the tape screen (with [markers](../markers/README.md)) |
| on a look, *punch keys* on: a white key | holds that punch-in effect (with [punch](../punch/README.md)); its knobs set its four values |

- The EQ values are TE's own, so TE's EQ page (T2) shows the same.
- While a punch effect is held, the looks change with it.
- CLIP shows in a box at the top right for 1 s after a sample at -0.1 dBFS or above.
- T1 to T4 and the mutes (shift + T1 to T4) work as before. A look steps back for TE's popups and for other packs' pages.
- Faust's sidechain is shift + mixer, so the tap does not clash with it.

## Settings

Settings > PACKS > vu:

| Option | Does |
| --- | --- |
| **EQ knobs** (on) | off: the knobs on a look stay TE's volumes |
| **punch keys** (off) | on: the white keys on a look hold punch's effects |
| **look** | the picked look, as in HELP's picker |
| **classic** | CLASSIC as bars, dots or lines; `NOT INSTALLED` without vu_classic |

**look** and **classic** need a base with option words (Faust's stock base 54 and later). On an older base those two rows
don't show: pick the look with HELP; CLASSIC draws bars.

## Files on the unit

`user/pf/vu/look.txt`: the picked look and on / off, so both come back at the next start. To drop a look, delete its pack.

The looks of the old desktop players are riffs in my own drawing: no names, logos, skins or assets of theirs.
