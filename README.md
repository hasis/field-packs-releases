# field-packs releases

Packs for the **OP-1 Field** on **OS 1.7.3** (the +0 and +1 releases both work) with Faust's [open-field](https://github.com/LaP0573/open-field), by
hasis. This repository holds the released pack files only (no sources). Eight releases:

**[The interactive guide](https://hasis.github.io/field-packs-releases/)**: every pack's gestures, step by step on a drawing of the Field, with the unit's own screen at each step.

## fx 1.6: effect packs

| Pack | What it does | Version |
| --- | --- | --- |
| [wagons](packs/wagons/README.md) | Seven effects in TE's own effect lists: BOOST, GATE, FREEZE, TAPE, JUNEAUX, ROTARY (a rotary speaker cabinet) and BEIGNET (a mastering sweetener: glue, tone, width, loud, a -1 dBFS limiter; presets). | 24 |
| [TUNE](packs/tune/README.md) (`tune.pack`) | Pitch correction on the live input (shift + HELP) with harmonies, and a TUNE effect. | 30 |

**Upgrading from fx 1.5.1: copy the new `wagons.pack` over the old one.** wagons 24 draws its pages the way TE draws its own effect pages: the effect's picture in the middle, the four values in the corners in the knobs' colours, and TE's FX OFF while it is off. BEIGNET's presets list looks like TE's effect list. The knobs that pick a setting (JUNEAUX's MODE, GATE's PATTERN, FREEZE's PITCH and FOLLOW, ROTARY's SPEED) move one setting a detent. The sound is the same. The new pages are by [@atticusmas](https://github.com/atticusmas). TUNE 30 is fx 1.5.1's file.

**Upgrading from fx 1.5: copy the new `tune.pack` over the old one.** TUNE 30 fixes MONITOR, which switched the input the wrong way (a live input went off, an off input stayed off).

**Upgrading from fx 1.4: copy the new `wagons.pack` over the old one.** wagons 23 (fx 1.5): BEIGNET at under half the cycles and GATE at a quarter, the same sound bit for bit; BOOST's budget 36,000 cycles; the effect pages are made when first shown (a faster start, less memory); BEIGNET's blank page fixed.

**snowtrain is retired** (December 2026; the fx 1.4 zip still holds snowtrain 24, fx 1.5 has none): delete `snowtrain.pack` from the unit. The effects ride Faust's fx train (the wagons pack's effects on its wagons) and the T3 effect list of each sound and the master.

Upgrading from fx 1.2: copy `wagons.pack` and delete `beignet.pack` (BEIGNET now lives in wagons; saved sounds and presets keep working).

GATE, FREEZE and TUNE follow CHERD's chord when CHERD is installed.

| wagons | | |
| --- | --- | --- |
| ![BOOST](docs/screenshots/wagons-boost.png) | ![GATE](docs/screenshots/wagons-gate.png) | ![FREEZE](docs/screenshots/wagons-freeze.png) |
| BOOST | GATE | FREEZE |
| ![TAPE](docs/screenshots/wagons-tape.png) | ![JUNEAUX](docs/screenshots/wagons-juneaux.png) | ![ROTARY](docs/screenshots/wagons-rotary.png) |
| TAPE | JUNEAUX | ROTARY |
| ![wagons on fx train](docs/screenshots/wagons-train.png) | | |
| on fx train: BOOST and JUNEAUX as wagons | | |

| BEIGNET (in wagons) | | TUNE |
| --- | --- | --- |
| ![BEIGNET](docs/screenshots/wagons-beignet.png) | ![BEIGNET's presets](docs/screenshots/wagons-beignet-presets.png) | ![TUNE](docs/screens/tune.png) |
| at POWDERED's values | its presets (HELP) | |
| ![BEIGNET, GOLDEN](docs/screenshots/wagons-beignet-golden.png) | ![BEIGNET, LOFI](docs/screenshots/wagons-beignet-lofi.png) | |
| GOLDEN loaded | LOFI loaded | |

Screens captured on an OP-1 Field.

## CHERD 57: the chord sequencer

[CHERD](packs/cherd/README.md) (`cherd.pack`, version 57; CHERD 37 was the release before): chords from one key, a
sequencer in the synth's sequencer list, with flavors, strum, comp, arp and a FEEL page. New since 37: **NEXT** (under
the chord's name, the likeliest next chords, by name, ranked on the key picture), fakebook spelling, and **LOCK** (HELP
held + a flavor key locks that flavor onto every chord). Chains are not in this release (coming in a later one). **[The CHERD manual](packs/cherd/MANUAL.md)**; a one-page
[quick start](docs/CHERD-quickstart.pdf). The chord font (Field Sans) is inside the pack: nothing else to copy.

| | |
| --- | --- |
| ![CHERD](docs/screens/cherd.png) | ![CHERD, another flavor](docs/screens/cherd2.png) |

## recstart 15: sound starts the recording

[recstart](packs/recstart/README.md) (`recstart.pack`, version 15): with REC held on a stopped tape, TE starts the take
on the first key; recstart starts it on the first **sound** over TE's input THRESHOLD too. For an MPC, a drum machine or
any gear on line in or USB: hold REC, start your gear, and the take begins with its first sound. While it waits,
WAITING: INPUT shows in the top right corner of the tape screen, with the level. Settings > PACKS > RECSTART: auto start
on / off, threshold TE or -60 to -24 dBFS. No files of its own; a one-page [quick start](docs/recstart-quickstart.pdf).
**New in recstart 15** (`recstart-15.zip`; thanks @atticusmas): armed (shift + REC, let go) works as REC held does: the
first key or the first sound starts the take; and a take the sound starts waits until shift is let go, so it never
records backward. Upgrading from recstart 13: copy the new `recstart.pack` over the old one.

## usage 13: which packs you use

[usage](packs/usage/README.md) (`usage.pack`, version 13) counts the minutes each pack is used and ranks them on a page in
settings (shift + COM, T1, 1st knob to PACKS, 2nd knob to USAGE, click the 2nd knob), so the packs you never touch can come
off the unit. It shows numbers only. Nothing about the music is kept: no notes, no tapes, no sound names. Minutes and
starts work on any base; the cost columns (sound, screen, memory) need a base that exports `op1f_usage_of` (base 81 or
later of my own base), on Faust's stock base the page says so. A one-page [quick start](docs/quickstart/usage.pdf).

**New in usage 13:** MINUTES now counts only the time sound or notes went through a pack. An open page no longer counts.
Upgrading from usage 12: copy the new `usage.pack` over the old one.

![usage's page](docs/screenshots/usage-page.png)

## engines 3: lilith, the clarinet and boarder, synth engines

Three engines in the unit's engine list (shift + T1), **native**: they render in the unit's own voices through
open-field's engine interface, so TE's T3 effect and fx train apply to them directly, as to TE's own engines.
TE's velocity sets lilith's loudness; TE's pitch bend and glide move the clarinet hole by hole. Saved sounds keep working.

**New in engines 3** (`engines-3.zip`): the **clarinet** plays every note at one level and as loud as TE's own engines,
with a new face and TE's knob row; **boarder**'s bend (shift + arrow) no longer clicks, it is 7.5 dB louder and costs
about a third less, with a new face and the same knob row. lilith is engines 2's file.
**Upgrading from engines 2: copy the new `clarinet.pack` and `boarder.pack` over the old ones.** They need base 37 or
later (open-field 0.19): an older base leaves them out.

| Pack | What it does | Version |
| --- | --- | --- |
| [lilith](packs/lilith/README.md) | A mono virtual-analog bass engine: two oscillators into a Moog-style ladder filter with its own decay envelope, an animated face, ten sounds. [Manual](packs/lilith/MANUAL.md), [quick start](docs/lilith-quickstart.pdf). | 16 |
| [clarinet](packs/clarinet/README.md) | A clarinet: a physical model of the reed and the bore, not samples, an animated face, five sounds. One voice; long notes breathe, slurs change holes. [Manual](packs/clarinet/MANUAL.md), [quick start](docs/clarinet-quickstart.pdf). | 23 |
| [boarder](packs/boarder/README.md) | An organ, six voices: tonewheels (nine drawbars, percussion, key click, scanner vibrato and chorus, a driven preamp) and two combo-organ modes; twenty sounds and a pianist on T1. Made for the ROTARY wagon. [Manual](packs/boarder/MANUAL.md), [quick start](docs/boarder-quickstart.pdf). | 33 |

The engines sit at TE's own engine level; the clarinet's and boarder's sounds have a raised volume. Sounds an earlier
version wrote into `user/synth_presets/<engine>/` stay as they were: delete that folder before you restart to get these.
**synthbus is no longer needed:** if `synthbus.pack` is on your unit, delete it.

| lilith | clarinet | boarder |
| --- | --- | --- |
| ![lilith's face](docs/screenshots/lilith-face.png) | ![the clarinet's face](docs/screenshots/clarinet-face.png) | ![boarder's face](docs/screenshots/boarder-face-chord.png) |

## vu 36: visualizers on the mixer

[vu](packs/vu/README.md) (`vu.pack`, version 39) paints the master mix (after the master effect) on TE's mixer levels
page. **HELP** on the levels page opens a picker of the looks installed (1st knob moves, click picks, HELP closes); a tap
of the mixer key (let go within 0.3 s) turns the picked look on / off (OFF = TE's own mixer). On a look the 1st to 4th knobs turn TE's master EQ
(LOW, MID, HIGH, ALL). With punch 3+ and **punch keys** on, the white keys hold punch's effects on a look (the effect's
name small at the top left; turning its knobs shows one thin line of values at the bottom). With markers 94+, shift +
a key on a look cues that marker as on the tape screen.

**Pick the one or two looks you like and copy just those plus vu.pack; the zip has all ten to choose from.** The core
looks are SUNDOWN, SPECTRUM, CLASSIC, LCD and VU; CONSOLE, BELLA, ANDY, GOOD TIMES and SCOPE are optional extras.

![SUNDOWN (vu_sundown): a synthwave sunset over mirrored mountains made of the bands, on the host with a full mix](packs/vu_sundown/pictures/sundown_vu34.gif)

| | | |
| --- | --- | --- |
| ![SPECTRUM](packs/vu_spectrum/pictures/spectrum_vu34.gif) | ![CLASSIC](packs/vu_classic/pictures/classic_vu34.gif) | ![LCD](packs/vu_lcd/pictures/lcd_vu34.gif) |
| SPECTRUM (core) | CLASSIC (core) | LCD (core) |
| ![VU](packs/vu_meter/pictures/meter_vu34.gif) | ![CONSOLE](packs/vu_console/pictures/console_vu34.gif) | ![ANDY](packs/vu_andy/pictures/andy_vu34.gif) |
| VU (core) | CONSOLE (optional) | ANDY (optional) |

All ten looks, three moments each: [packs/vu/pictures/looks_vu34.png](packs/vu/pictures/looks_vu34.png); each look's README has its GIF.

| Pack | Looks | Version |
| --- | --- | --- |
| [vu](packs/vu/README.md) (needed) | none of its own: the analysis, HELP's picker, the tap, the EQ knobs, the settings | 36 |
| **core** | | |
| [vu_sundown](packs/vu_sundown/README.md) | SUNDOWN: a synthwave sunset over mirrored mountains made of the bands (in vu_spectrum until 5) | 1 |
| [vu_spectrum](packs/vu_spectrum/README.md) | SPECTRUM: an LED analyser | 6 |
| [vu_classic](packs/vu_classic/README.md) | CLASSIC: thin bars with peak caps, or the wave as dots / lines | 4 |
| [vu_lcd](packs/vu_lcd/README.md) | LCD: a backlit dot-matrix panel with the tape, the BPM and 30 bars | 5 |
| [vu_meter](packs/vu_meter/README.md) | VU: two needle meters with PEAK lamps | 4 |
| **optional** | | |
| [vu_console](packs/vu_console/README.md) (optional) | CONSOLE: a retro sci-fi computer panel: a rounded frame and colour blocks, pill bars, a radar sweep with blips, scrolling hex, readouts | 4 |
| [vu_bella](packs/vu_bella/README.md) (optional) | BELLA: MARY BELLE the cow dancing on a 90s car stereo's LED panel | 10 |
| [vu_andy](packs/vu_andy/README.md) (optional) | ANDY: an orange tabby in a red 26 jersey who does the Griddy, plops when it goes quiet and MEOWs (our cat, Andruella Robertson) | 8 |
| [vu_goodtimes](packs/vu_goodtimes/README.md) (optional) | GOOD TIMES: a feedback picture kicked by the beats | 3 |
| [vu_scope](packs/vu_scope/README.md) (optional) | SCOPE: the wave, a goniometer and a phase bar | 3 |

Settings under settings > packs > vu: **EQ knobs** (on) and **punch keys** (off; with punch 3 the white keys hold its
effects on a look). On / OFF and the picked look are kept in `user/pf/vu/look.txt` (every base). **look** (the picked look) and **classic** (CLASSIC's
style: bars / dots / lines) appear in settings on bases with option words (open-field PR #56, pending); on
other bases those two rows don't show, HELP's picker picks the look and CLASSIC draws bars.
The looks are vu 34's (the same files); upgrading from vu 34: copy the new `vu.pack` over the old one.
The tap does not clash with Faust's sidechain (shift + mixer).

## seq 20: TE's sequencers, extended

Two packs for TE's own sequencers, named after seqbank's version, and seqbank's six banks of patterns.

| Pack | What it does | Version |
| --- | --- | --- |
| [seqx](packs/seqx/README.md) | Probability, ratchet and note length for each note of TE's PATTERN sequencer, synth and drum: hold a note's key, turn the 2nd, 3rd or 4th knob. CHERD CHORDS (on at first): with CHERD a synth step becomes CHERD's chord. | 6 |
| [seqbank](packs/seqbank/README.md) | Banks of patterns: HELP on PATTERN, ENDLESS or FINGER opens 8 genres of 16 patterns (FINGER: 9 groups, with JAZZ and an empty YOURS for your own); turning loads one as TE plays; save your own. | 20 |

**The banks are files, not packs.** `seq-20.zip` holds them in its folder `seqbank/` (also in
[packs/seqbank/banks](packs/seqbank/banks)). After seqbank has started once, the unit shows a folder `seqbank` in disk
mode (drive mode: `user/pf/seqbank/`): copy the six `.sqb` files into it. **If you saved patterns of your own into a
bank, copy the unit's old `.sqb` files to your computer first:** the new files replace them. seqbank 20 still reads the
old banks; seqbank 19 cannot read the new FINGER banks, so update the pack too. The FINGER patterns are my own
programming (no TE patterns); every slot is named by its style, never after a song or an artist.

## tape views 9: lanes, markers, PERFORM, punch-in effects, looks, MIDI tracks

Packs for the **tape screen**. Take the ones for what you want:

| You want | Copy |
| --- | --- |
| TE's tape screen with waveforms, a height zoom and tall lanes | `lanes.pack` |
| Markers: set, name, cue, jump, loop the parts of a song | `markers.pack` |
| + the PERFORM face (a set list, a song arranger) and punch-in effects | + `perform.pack`, `punch.pack` |
| + a look for the tape screen, the PERFORM face and the mixer | + `themes.pack` and **one** look (`theme_89mph.pack` or `theme_console.pack`) |
| MIDI tracks on the tape | `miditracks.pack` (its insert browser needs `seqbank.pack` 20, in the seq 20 release) |

| 89MPH | CONSOLE | No look (lanes and markers on TE's screen) |
| --- | --- | --- |
| ![The tape screen in 89MPH: segment readouts, markers' flags, dot-matrix lanes](docs/screens/tape-views/89mph-tape.png) | ![The tape screen in CONSOLE: an elbow header, pill lanes with waveforms](docs/screens/tape-views/console-tape.png) | ![TE's tape screen with lanes' waveforms and markers' flags](docs/screens/tape-views/off-tape.png) |
| ![The PERFORM face in 89MPH: the markers as a set list](docs/screens/tape-views/89mph-perform.png) | ![The PERFORM face in CONSOLE](docs/screens/tape-views/console-perform.png) | ![A punch-in effect (VERB) held on the PERFORM face, its four knobs shown](docs/screens/tape-views/89mph-punch.png) |
| ![The mixer in 89MPH](docs/screens/tape-views/89mph-mixer.png) | ![The mixer in CONSOLE](docs/screens/tape-views/console-mixer.png) | |

| Pack | What it does | Version |
| --- | --- | --- |
| [lanes](packs/lanes/README.md) | Waveforms in TE's clip bars; HELP + 4th turn: 8 / 4 / 2 / 1 tracks; **tall lanes** (settings, off at first): tall lanes on TE's own tape screen, TE's loop sign, speed and input meter top right (not with a theme on the tape screen; with markers its flags hang above the moved ruler). A cut between two touching clips shows. | 126 |
| [markers](packs/markers/README.md) | Up to 16 markers a tape: set, name, cue, jump, loop, move a section; a smooth time zoom, 0.25 to 32 bars. Needs nothing else. | 131 |
| [perform](packs/perform/README.md) | The 4th knob's click: PERFORM, the markers as a set list; the song arranger and its EDIT. **Needs markers.** | 15 |
| [punch](packs/punch/README.md) | 14 punch-in effects held on the white keys on the PERFORM face; each lets go over its own RELEASE time. | 10 |
| [themes](packs/themes/README.md) | Draws the tape screen, the PERFORM face and the mixer in a look. **Needs a look.** | 41 |
| [theme_89mph](packs/theme_89mph/README.md) | The look 89MPH: a car head unit's segment readouts and dot-matrix lanes; the mixer too. Needs themes. | 16 |
| [theme_console](packs/theme_console/README.md) | The look CONSOLE: an elbow header and pill lanes. Needs themes. | 11 |
| [miditracks](packs/miditracks/README.md) | Any tape track can be a MIDI track: record notes, play them to the synth, the drum, MIDI out; PUNCH lanes, a ROUTING page. Needs nothing else. | 76 |

Every pack works alone except perform (needs markers) and a look (needs themes); each one that is there adds to the
others (flags and notes drawn in a look, effects on the face, PUNCH lanes, ...).

**Works with / without** (each pack loaded alone with the base, checked with the loader's simulation on Faust's stock
base 54, with and without 8 tracks):

| Pack | Needs | Without ... |
| --- | --- | --- |
| lanes | nothing | markers: no flags (lanes then does the time zoom, HELP + 2nd turn, itself: 1 to 32 bars, doubling); miditracks: no notes; 8 tracks: 4 lanes. Tall lanes stay off under a theme; with markers the flags hang above the moved ruler |
| markers | nothing | lanes / themes: flags in TE's own layout; perform: no song; punch: program changes go on to TE; 8 tracks: a 4-track tape (moves carry tracks 5-8 only with 8 tracks) |
| perform | **markers** (does not load without it) | themes: its own plain face; punch: no effects on the face |
| punch | nothing to load, but **perform or vu to play**: the keys work on perform's face (plain or in a look) or on a vu look with vu's **punch keys** on, not on TE's mixer page | perform and vu: only a PUNCH lane (miditracks) plays the effects; program changes count only while a face is up |
| themes | **one look** (theme_89mph or theme_console) | a look: TE's screens; lanes: no waveform, no height zoom; markers: no flags, sections or cue; perform: no face |
| theme_89mph, theme_console | **themes** (alone they load and do nothing) | |
| miditracks | nothing: **any** tape track can be a MIDI track (1-4 too; shift + 4th click) | 8 tracks: tracks 1-4 only (8 tracks adds 5-8; with our 8 tracks 13 / 14 they also follow the mixer's mutes, with Faust's 8 tracks they can't be muted); lanes: draws its notes itself; seqbank: no insert browser; punch: a PUNCH track is silent |

**The theme setting** needs a base with option words. Faust's stock base 54 has them: settings > PACKS > themes >
**theme** picks off / 89MPH / CONSOLE (only the looks installed). On an older base (open-field 0.24 = base 42, and
older) there is no theme setting: the look is **on whenever it is installed**. Install **one** look there; to get TE's
screen back, remove themes.pack.

**Copied tapes:** a copy of a tape has its MIDI notes, markers, song and punch settings. lanes' waveforms are not copied;
they fill in again as the tape plays. A new tape starts empty.

**Upgrading from tape views 8:** copy the new `themes.pack` and `theme_89mph.pack` over the ones you have; the other packs
have not changed. Tape chords on the tape screen need the CHERD 163 beta. Tested on open-field 0.58 (base 88).

## Betas

Packs that work on my unit but have not had enough players yet. Each is a pre-release with its `.pack` and manual; they
live on the [`beta`](https://github.com/hasis/field-packs-releases/tree/beta) branch. If something breaks, tell me in
[the issues](https://github.com/hasis/field-packs-releases/issues).

- **SMPL 41**: a sampler engine for the synth and drum tracks. It plays SFZ instruments and SoundFonts you copy onto the
  unit, and edits them on the unit: record a key, trim it, pitch it, lock it to the tempo, sample a whole synth over MIDI.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/smpl-41-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/smpl/MANUAL.md)
- **SPOOL 12**: the same player as SMPL with no editor and 31 MiB of sample memory, for big SoundFonts.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/spool-12-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/spool/MANUAL.md)
- **BTLS 26**: a sequencer of chance. You set how likely each note is, and at every step a spinning bottle picks one.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/btls-26-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/btls/MANUAL.md)
- **Chief of Staff 37**: up to four sequencers in a row on the synth or the drum, drawn as a staff: chords into an
  arpeggio, or a split that sends each hand a different way.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/chief-of-staff-37-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/chief%20of%20staff/MANUAL.md)
- **CHERD 163**: chords from single keys, in your key and scale. pianoman puts chords on the left keys and a lead that
  follows them on the right, and the tape remembers the chords you record. It works with Chief of Staff.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/cherd-163-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/cherd/MANUAL.md)
- **seqslots 2**: each synth slot remembers its own sequencer, and it comes back when you switch slots.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/seqslots-2-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/seqslots/MANUAL.md)
- **snap 9**: quantize while you record. Pick a grid with the 3rd knob's click on the tape screen, and the notes you play
  wait for the next grid line. Works with CHERD and Chief of Staff 37.
  [Pre-release](https://github.com/hasis/field-packs-releases/releases/tag/snap-9-beta) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/snap/MANUAL.md)
- **seqbank 20**: banks of patterns for TE's PATTERN, ENDLESS and FINGER. `help` on a sequencer opens 8 genres of 16;
  turning loads one while it plays. Released in seq 20; a beta on the install page.
  [Release](https://github.com/hasis/field-packs-releases/releases/tag/seq-20) ·
  [manual](https://github.com/hasis/field-packs-releases/blob/beta/packs/seqbank/MANUAL.md)

| SMPL | | |
| --- | --- | --- |
| ![SMPL playing an instrument](docs/screens/betas/smpl-playing.png) | ![SMPL's browser](docs/screens/betas/smpl-browse.png) | ![SMPL editing a key](docs/screens/betas/smpl-edit.png) |
| playing | browsing the instruments | editing a key |

| BTLS | |
| --- | --- |
| ![BTLS playing](docs/screens/betas/btls-playing.png) | ![BTLS's saved patterns](docs/screens/betas/btls-patterns.png) |
| playing: the bottle lands on Gb2 | saved patterns |

| Chief of Staff | |
| --- | --- |
| ![Chief of Staff's staff](docs/screens/betas/chief-of-staff-staff.png) | ![Chief of Staff's presets](docs/screens/betas/chief-of-staff-presets.png) |
| a split: one hand into CHERD, the other into MAQAM | the presets |

| CHERD |
| --- |
| ![CHERD playing G7](docs/screens/betas/cherd-chord.png) |
| G7, with the next chords to try |

Screens captured on an OP-1 Field.

## Install

1. **Requirements:** an OP-1 Field on **OS 1.7.3** (the +0 and +1 releases both work) with open-field installed by Faust's install page
   (it puts the loader and `base.pack` on the unit; open-field's `docs/guide.md`): open-field 0.24 (base 42) with
   loader N1 or N2, or an older base from 38. Nothing else. The packs are built with open-field's stock tools.
2. Download the zip of the release you want from this repository's **Releases** and unzip it (check the files
   against `SHA256SUMS` if you like); each zip's own README.md says what is in it. Or take the `.pack` files from
   [`packs/`](packs) here.
3. Put the unit into disk mode and copy the `.pack` files into the unit's folder **`packs`** (in the bootloader's drive
   mode: `user/pk`). Take only the ones you want.
4. Leave disk mode and switch the unit off and on. (seq 20's banks: see its section above.)

Or, once the packs are listed there, tick them on Faust's install page ([catalog.json](catalog.json) holds the entries).
**If something goes wrong:** hold **HELP** while you switch the unit on and no pack loads; then delete the file that
misbehaves.

How to play them: **[the Player's Guide](docs/PLAYERS-GUIDE.md)** and each pack's README.

**Support:** this repository's Discussions (questions, sounds, presets) and Issues (bugs).

**Unofficial.** Not made, endorsed or supported by Teenage Engineering, and not affiliated with them ([NOTICE](NOTICE)).
**At your own risk:** open-field changes your unit's firmware (see its guide). **A pack is a program that can read and
write the files on your unit: take packs only from people you trust.**

## Licence

MIT, [LICENSE](LICENSE), 2026 hasis. Third-party parts keep their own licences: [THIRD-PARTY.md](THIRD-PARTY.md)
(Field Sans inside cherd.pack, OFL: [OFL.txt](OFL.txt); the clarinet's and boarder's published sources). Not affiliated with Moog Music: "Moog-style" names a filter style only. History: [CHANGELOG.md](CHANGELOG.md).
