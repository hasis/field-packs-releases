# fx wagons (wagons.pack)

**Quick start (one page):** docs/quickstart/wagons.pdf (preview).

*Part of [field-packs](../../README.md): this folder is hasis/fx-wagons, brought in with its history. From the
repository's root: `OPEN_FIELD=<open-field> make wagons` (or `make check` for every pack); inside this folder its own
`make pack` / `make check` work as before. The built file: [`dist/wagons.pack`](../wagons.pack).*

Part of the **fx** release (wagons 24 in fx 1.6, its pages in the layout of TE's own effect pages; wagons 23 in fx 1.5 and 1.5.1; wagons 18 in fx 1.3 and 1.4; wagons 17 in fx 1.2). Since wagons 20 an effect's page is made the first time it is opened, one slow frame, instead of all seven at the unit's start; since wagons 22 and 23 BEIGNET and GATE cost under half and a quarter of the cycles, the same sound bit for bit (CHANGELOG.md). Seven effects for the OP-1 Field, in one pack for [open-field](https://github.com/LaP0573/open-field) 0.12 (OS 1.7.3):
**BOOST, GATE, FREEZE, TAPE, JUNEAUX, ROTARY and BEIGNET** (ROTARY since wagons 15, fx 1.2; [BEIGNET](#beignet-a-mastering-sweetener),
a mastering sweetener for the master slot, since wagons 18: it was `beignet.pack`, see [Install](#install)). Each one joins the unit's own effect lists (T3) for every synth sound, drum
sound and the master, is saved with the sound, can be moved by the LFOs, and shows a faceplate of its own that moves
with the sound.

![JUNEAUX's faceplate](pictures/page-juneaux.png)

## Screenshots

wagons 24's pages, captured on an OP-1 Field: each effect on a wagon of fx train 29, opened with a tap, at its
starting values. The renders of the older faceplates are in [`pictures/`](pictures).

| | |
|---|---|
| ![BOOST](../../docs/screenshots/wagons-boost.png) | ![GATE](../../docs/screenshots/wagons-gate.png) |
| **BOOST** | **GATE** |
| ![FREEZE](../../docs/screenshots/wagons-freeze.png) | ![TAPE](../../docs/screenshots/wagons-tape.png) |
| **FREEZE** | **TAPE** |
| ![JUNEAUX](../../docs/screenshots/wagons-juneaux.png) | ![ROTARY](../../docs/screenshots/wagons-rotary.png) |
| **JUNEAUX** | **ROTARY** |
| ![BEIGNET](../../docs/screenshots/wagons-beignet.png) | ![BEIGNET's presets](../../docs/screenshots/wagons-beignet-presets.png) |
| **BEIGNET** at POWDERED's values | **BEIGNET**'s presets (HELP) |
| ![BEIGNET, GOLDEN](../../docs/screenshots/wagons-beignet-golden.png) | ![BEIGNET, LOFI](../../docs/screenshots/wagons-beignet-lofi.png) |
| **BEIGNET**, GOLDEN loaded | **BEIGNET**, LOFI loaded |
| ![fx train](../../docs/screenshots/wagons-train.png) | |
| **On fx train**: BOOST and JUNEAUX as wagons, with their own pictures. | |

## The effects

Knobs are named by position, 1st to 4th encoder from the left. Values in words are what the page shows; the others
are 0 to 100 %.

| Effect | Rides on | 1st | 2nd | 3rd | 4th |
| --- | --- | --- | --- | --- | --- |
| **BOOST** | punch | DRIVE | TONE | LEVEL | MIX |
| **GATE** | nitro | DEPTH | PATTERN | LENGTH | SMOOTH |
| **FREEZE** | grid | HOLD | PITCH | FOLLOW | SMEAR |
| **TAPE** | phone | WOW | FLUTTER | SATURATE | AGE |
| **JUNEAUX** | cwo | MODE | MIX | DEPTH | TONE |
| **ROTARY** | cwo | SPEED | DRIVE | BALANCE | ACCEL |
| **BEIGNET** | punch | GLUE | TONE | WIDTH | LOUD |

"Rides on" is the unit's own effect each one stands in for: a sound saved with a wagons effect plays that effect, dry,
on a unit without the pack.

- **BOOST**, a booster pedal (`src/fx_boost.h`). DRIVE: gain into a soft clip, x1 to x50 (0 to +34 dB, the low half of
  the knob is the fine part), with a little asymmetry that grows with it. TONE: a tilt after the clip, 0 dark (about
  2 kHz lowpass), 50 % flat, 100 % highs +6 dB. LEVEL: output x0.25 to x4 (-12 to +12 dB), rounding off at full scale.
  MIX: dry to wet. Default: a push of about +9 dB with a little hair, good for engines that sit quiet.
- **GATE**, a gate locked to the bar (`src/fx_special.cpp`). DEPTH: how far it shuts. PATTERN: `1/4`, `1/8`, `1/16`,
  `1/8t`, `stab` (the offbeats), `chrl` (charleston: the one and the and of two), `sync` (syncopated), `trnc`
  (a trance gate); the page has room for four letters. LENGTH: each opening, 10 to 100 % of the gap to the next hit. SMOOTH: the
  edges, about 0.2 ms to 12 ms. It reads the unit's own tempo and beat counter, so its pattern starts on the bar and
  follows tempo changes.
- **FREEZE**, holds a moment as a pad (`src/fx_special.cpp`). HOLD: up from 0 catches what is playing and holds it
  (grains over the frozen buffer), the wetter the higher; at 0 (`off`) it lets go. PITCH: -12 to +12 semitones. FOLLOW:
  `on` moves the held pad with CHERD's chord root, `off` keeps it. SMEAR: shorter grains, about 180 ms down to 34 ms,
  grainier and more blurred.
- **TAPE**, a worn tape machine for mellotron-ish keys and pads (`src/fx_tape_wagon.h`). WOW: slow pitch sway. FLUTTER:
  fast pitch tremble. SATURATE: drive x1 to x1.75 into a rounded, level-matched curve (warmth and compression, never
  fuzz). AGE: the top rolls off to about 3 kHz, hiss up to about -54 dBFS, and over its upper half short dropouts.
- **JUNEAUX**, the Juno-60 chorus (`src/fx_juno.h`). MODE: `i` (0.513 Hz), `ii` (0.863 Hz), `i+ii` (9.75 Hz, mono), shown
  as the lights over the buttons I and II. MIX: up to the original's balance. DEPTH: x0 to x2 around the mode's sweep.
  TONE: the low-pass after the line, about 7.5 kHz at the centre.
- **ROTARY**, a rotary speaker (`src/fx_rotary.h`). A treble horn and a bass drum
  split at about 800 Hz, each heard through two mics 110 degrees apart as a moving delay (Doppler) and a moving level,
  the horn darker when it turns away; mono in, stereo out. SPEED: `brake` (stopped), `chorale` (slow: horn 0.8 Hz, drum
  0.7 Hz), `tremolo` (fast: 6.75 and 5.9 Hz), three settings, so one detent flips slow and fast; the rotors ramp there with
  their own weight, the horn in about a second, the drum in about five, the two turning opposite ways. An LFO on SPEED
  switches it too (the settings hold a margin, so a value resting on a boundary does not flap). DRIVE: the cabinet's
  amp, gain x1 to x10 into a soft clip at about the same level. BALANCE: drum to horn, even at 50 %. ACCEL: the rotors'
  weight, ramps four times slower at 0 and four times faster at 100 %. The page shows the horn alone as a cartoon (a fat body, a big round
  bell, a bulbous hub on a stubby post) turning at the rotor's own speed and ramping as the sound does, with swooshes
  when it spins fast; SPEED's row names it. Made from published
  descriptions of the cabinet (Smith, Serafin, Abel and Berners, DAFx 2002).
- **BEIGNET**, a mastering sweetener (`src/beignet.h`), with a presets page: [its own section below](#beignet-a-mastering-sweetener).

### Faceplates

Open an effect's page as any T3 page; leave it with T3. Each knob's part of the drawing is in that knob's colour and
named in words, so nothing hangs on telling colours apart. TAPE's reels turn, GATE's doors swing under a playhead in
time with the tempo, FREEZE's flake grows with HOLD, BOOST's rocket lights its exhaust with DRIVE, ROTARY's horn spins up
and down at the rotor's speed.

| | |
| --- | --- |
| ![TAPE](pictures/page-tape.png) | ![GATE](pictures/page-gate.png) |
| ![FREEZE](pictures/page-freeze.png) | ![TAPE worn](pictures/page-tape-worn.png) |
| ![ROTARY](pictures/page-rotary.png) | |

The pictures are drawn on a Mac from the same picture files the unit draws (`python3 -I src/face.py preview`).

### On fx train

With fx train 18 or later (proposed to open-field, not in Faust's release yet) each effect carries its own wagon picture on the train
(`pack/wagon_px.h`, drawn from `src/wagon_art.h`). With Faust's fx train 17 (stock), or a pack built with the stock tools,
the train draws the TE effect each one rides. The sound is the same either way.

## BEIGNET: a mastering sweetener

Pick it in **TE's master effect slot** (mixer, T3): it makes the whole tape mix sound finished. Like every
level-8 effect it is also in each synth and drum sound's T3 list and on fx train's wagons. It is saved
with the master (or the sound) and the LFOs can move it. Its T3 page is a powdered beignet that changes with the knobs.
Until wagons 18 it was a pack of its own, `beignet.pack` (beignet 1 to 3); the sound, the page, the presets and their
files are the same (its process is beignet 3's, instruction for instruction).

**On Faust's fx train 18 the page does not open from a wagon.** BEIGNET plays on a wagon, but a tap on a wagon that holds
any pack's effect opens nothing: that is fx train 18's own rule (its README, and open-field's level-8 page), the same for
every pack effect, not something BEIGNET can change. The train keeps that wagon's four values itself, and the base only
shows an effect's page for a sound's or the master's own slot. To see and turn BEIGNET's page, pick it as the sound's
own effect (shift + T3) or on the master (mixer, T3). fx train 16 and 17 did open it (a tap made the wagon the sound's
own effect). fx train 18 does not offer pack effects on the wagon under
the lamp, and skips any effect that would put the train over its budget (200,000 cycles; BEIGNET declares 40,000 since wagons 22, 75,000 before), so
BEIGNET is only sometimes in a wagon's list.

![BEIGNET's faceplate, POWDERED](pictures/beignet/page-powdered.png)

### The knobs

Knobs are named by position, 1st to 4th encoder from the left.

| Knob | 0 | middle | top | The page shows |
| --- | --- | --- | --- | --- |
| 1st **GLUE** | off (1:1) | 1.6:1, threshold -19 dBFS | 4:1, -28 dBFS | % |
| 2nd **TONE** | -6 dB tilt (dark) | flat | +6 dB tilt, +4 dB air at 10 kHz | tilt, `-6.0db` .. `+6.0db` |
| 3rd **WIDTH** | mono | as it came | sides x2, lows mono | side gain, `x0.00` .. `x2.00` |
| 4th **LOUD** | limiter only | +2.5 dB drive, 35 % saturation | +10 dB, 70 % saturation | % |

- **GLUE**: a bus compressor. It listens to the mix's mid, high-passed at 80 Hz so the kick doesn't pump it. Soft knee,
  attack 15 ms, a release that gets slower the longer it compresses. Makeup gain is 3/4 of what it takes off at
  -12 dBFS, at most +6 dB.
- **TONE**: a tilt around 1 kHz, with an air shelf at 10 kHz on the bright half.
- **WIDTH**: mid/side. The lows below about 200 Hz never get wider, and from x1.5 up they are mono.
- **LOUD**: drive into a soft saturator, then the limiter.
- **The limiter is always on**: -1 dBFS ceiling on samples and half-sample points, 1.45 ms lookahead (one block of
  latency). Nothing gets past -1 dBFS, whatever the knobs do.

### Presets

On BEIGNET's page, **HELP** opens the list of 32 slots:

- **1st knob turn**: moves the cursor (the cursor's row is inverted).
- **1st knob click**: loads the slot. The four knobs jump to its values, which are saved with the master or the
  sound like a turn of each knob.
- **shift + 1st knob click**: saves the four knobs into the slot. A full slot only saves at the second shift + click
  (`AGAIN TO REPLACE`). The new preset takes the name of the preset it came from, or `my NN`.
- **HELP** or **T3**: back to the face.

A box beside the cursor says what a click just did (`LOADED`, `SAVED`, `EMPTY`, `NOT SAVED`). With the list closed,
every knob is TE's again: GLUE keeps its fine turn with shift.

The presets are files, one a slot: `user/pf/beignet/01.txt` .. `32.txt`, in the folder `beignet` the computer sees in
disk mode. Each holds two lines: the name, then GLUE TONE WIDTH LOUD (0..32767). The nine factory presets are written
once into a folder with no preset file in it (`factory.txt` then says so). After that you can rename, edit or delete
them on the disk, and nothing of yours is written over. The face shows the name of the preset whose values the knobs
hold, else the one last loaded or saved there (or the nearest), with `*` once a knob differs from it.

![The presets page](pictures/beignet/page-presets.png)

The factory presets:

| Preset | GLUE | TONE | WIDTH | LOUD | What it does |
| --- | --- | --- | --- | --- | --- |
| **PLAIN** | 0 % | 0db | x1.00 | 0 % | only the -1 dBFS safety limiter |
| **POWDERED** (when picked) | 31 % | +0.8db | x1.16 | 43 % | the gentle one: a little glue, a touch of air and width, a few dB louder |
| **GOLDEN** | 61 % | -3.8db | x0.92 | 61 % | warm and dark: tilted down, glued, saturated, a touch narrower |
| **CRISPY** | 37 % | +4.6db | x1.34 | 67 % | bright: highs and air forward, wider, loud |
| **PUFFY** | 24 % | +1.3db | x2.00 | 43 % | very wide: sides x2, the lows mono |
| **LOFI** | 85 % | -6.0db | x0.24 | 92 % | dark, nearly mono, squashed and saturated |
| **CLUB** | 67 % | +0.6db | x1.28 | 98 % | loud and punchy: heavy drive, firm glue, lows narrowed |
| **DRUM BUS** | 98 % | +1.0db | x1.00 | 79 % | the full 4:1 glue with saturation, for a drums-only tape |
| **EXTRA SUGAR** | 73 % | +2.8db | x1.46 | 100 % | everything up: the loudest preset |

The factory set is `src/presets.json`.

### The faceplate

Open it as any T3 page and leave it with T3. One beignet on folded paper. Every knob changes its shape, so you can read
it without telling colours apart:

- 1st **GLUE**: puffier, taller
- 2nd **TONE**: the crust goes from pale to golden to dark fried
- 3rd **WIDTH**: wider
- 4th **LOUD**: more powdered sugar. A cap grows down the top, grains pile up, and from about 3/4 the sugar spills
  onto the paper

Each knob also has a box in its own colour along the bottom, with its name, its value in words and a 10-segment bar.

**On / off.** T3 switches BEIGNET on and off, as with TE's own effects. The base draws no notice over a page that stands
in for TE's, so BEIGNET draws its own: `FX OFF` or `FX ON` in the middle for a moment at the switch, and `OFF` beside
the title for as long as it's off.

![Every preset and a few knob states](pictures/beignet/overview.png)

The pictures are drawn on a Mac from the same picture file the unit uses (`make preview`, `src/bn_face.py`). The texts are in a
stand-in font; the unit draws its own small letters.

### Cost

- **Declared 40,000 cycles a block** since wagons 22 (it was 75,000). Read on a unit, wagons 21 took 45,600 cycles a
  block on average and 52,500 at most, 7.9 % and 9.1 % of a block's 580,600. Wagons 22 makes the same sound, bit for bit
  (`make check` compares every sample with wagons 21's code, `src/bn_ref.h`), in stages: about 19,300 on average and
  24,500 at most, 29,700 at most while the limiter works (3.3 %, 4.2 %, 5.1 %), by the emulator's cycle model, which reads
  wagons 21 as 47,700 and 52,900. Not yet read on a unit. About 6,000 of those cycles are the caches filling (state and
  code come from DDR every block), which no arithmetic saves. `make cycles OPEN_FIELD=...` (`src/bn_cycles.sh`) counts
  each stage's loop: 15 instructions a frame the side chain, 21 a channel GLUE + TONE (13 with TONE flat), 23 WIDTH (19
  at x1), 43 a channel LOUD (17 at LOUD 0), 22 a half-sample point (none while the level stays under -5.4 dBFS), 15 the
  limiter (10 at rest); the one loop of wagons 21 took about 420 a frame and 78 a point.
- Memory: 1,408 bytes a place (`sizeof(BnState)` is 1,400). No big buffers.
- In wagons 18 its faceplate is about 88 KB of the pack, and its code and data about 13.5 KB of the loader's room (it
  shares the helpers, the letters and FX OFF / FX ON with the six: 2.6 KB less room, 3.2 KB less file, than beignet.pack and wagons 17 apart).

## Install

1. open-field on the unit (open-field 0.24 (base 42) with loader N1 or N2, or an older base from 38; its install page puts on the loader and `base.pack`).
2. Copy `wagons.pack` (from the fx 1 release zip, or built) into the folder `packs` the unit shows in disk mode
   (`user/pk` on its disk), or tick it on open-field's install page once it is listed there.
3. Leave disk mode and switch the unit off and on. The seven effects are in T3's lists (BEIGNET sorted by name,
   before `cwo`).

**Upgrading from fx 1.2 (wagons 17 and beignet.pack): delete `beignet.pack`.** BEIGNET is in wagons 18. A sound,
master or tape saved with BEIGNET keeps it, as the base keeps a sound's effect by the effect's name, still `beignet`;
its presets stay where they were (`user/pf/beignet/`, the folder `beignet`), now wagons'. If `beignet.pack` stays on the
unit nothing clashes: the base gives an effect's name to the first pack in the order of the files' names
(`beignet.pack`) and leaves wagons' BEIGNET aside (a line on the log), and wagons' BEIGNET then touches no file and
shows no page. It is the old file that plays, so delete it.

Holding the help key while switching on starts the unit with no packs. Delete the file to remove the effects. A
sound saved with one plays the effect it rides, switched off or dry, on a unit without the pack.

### Needs

- An OP-1 Field on **OS 1.7.3** (the +0 and +1 releases both work) with open-field: `base.pack` level 10
  (open-field 0.24 (base 42) with loader N1 or N2, or an older base from 38). Nothing else.
- Optional: [CHERD](../cherd) (`cherd.pack`). When it is on the unit, FREEZE's FOLLOW moves with
  its chord; without it FREEZE holds its pitch.

