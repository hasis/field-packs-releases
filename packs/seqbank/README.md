# seqbank.pack

**Quick start (one page):** docs/quickstart/seqbank.pdf (preview).

**seqbank: banks of patterns.** Banks of patterns for PATTERN, ENDLESS and FINGER (synth and drum): HELP on a sequencer screen opens 8 genres of
16 slots (128 a bank; FINGER: 9 groups, JAZZ and an empty YOURS). Turning loads a slot at once, so you hear it while TE plays.

Version 20, level 6, for OS 1.7.3 (the +0 and +1 releases both work) with open-field 0.24 (base 42) with loader N1 or N2, or an older base from 38. 20: a bank file may name its groups and hold a 9th (file
version 2, below); the bank's check is ~4x faster (a 64 KB FINGER bank's open took one 27 ms display frame on 19).
The release **seq 20** carries version 20 (with seqx 6), with its six banks.

## Screenshots

A render of the page from its own picture over the banks in `banks/` (`python3 -I packs/seqbank/face.py preview packs/seqbank/banks <folder>`; the texts in a stand-in font).

| | |
|---|---|
| ![seqbank page](../../docs/screenshots/seqbank-bank.png) |  |
| **HELP on PATTERN** (render): a genre of the synth bank, the cursor in the middle. |  |

## Gestures

On the **PATTERN**, **ENDLESS** or **FINGER** screen:

| Gesture | Does |
| --- | --- |
| HELP | open the bank (TE's help does not show there) |
| 1st turn / 1st click (genres) | pick a genre / enter it |
| 1st turn (slots) | load the slot under the cursor at once (an empty slot brings back your pattern) |
| 1st click (slots) | keep what is loaded and close |
| shift + 1st click | save your pattern from before into the slot ("mine NN"; a full slot says "again to replace") |
| HELP (slots / genres) | back to the genres and your pattern restored / close |

A mode key, or anything that closes the page, brings your old pattern back. It reopens on the last genre and slot.
With CHERD installed, a synth pattern lands in CHERD's key.

Knobs are the 1st to 4th encoder from the left; "A + B" means hold A, then press B. The full guide: [docs/PLAYERS-GUIDE.md](../../docs/PLAYERS-GUIDE.md).

## Needs and works with

- Needs: base.pack (level 6). Its banks: the six `.sqb` files in its folder `seqbank` (see below). Without them each
  bank starts empty and fills with what you save.
- Works with (optional, none needed): cherd (a synth pattern lands in CHERD's key), seqx (a slot's probability, ratchet
  and length come back with the slot). It offers `op1f_seqbank_browse` and `op1f_seqbank_peek` to other packs (an insert
  browser and its preview).

## Bases

Runs the same on open-field 0.24 (base 42) with loader N1 or N2, or an older base from 38.

## Files on the unit

`user/pf/seqbank/*.sqb`: six banks (pattern / endless / finger x synth / drum), 128 slots each in 8 genres of 16 (FINGER: 144 in 9),
shared by every project. In disk mode the folder shows as **`seqbank`** beside `packs` (once seqbank has started once).
The release zip holds the six banks in its folder `seqbank/` (and the releases repository in `packs/seqbank/banks/`):
copy them into that folder. A bank you save into is
written back there; keep a copy if you want the factory slots again. `bank.py build <library> <out>` makes them from a
library of patterns; `bank.py ls` / `rename` look into one.

**Slot names changed in seqbank 18.** No slot is named after a song, an artist, a person or a label any more; the
patterns are the same, slot for slot. A bank already on the unit keeps its old names (and any slot you saved) until you
copy the new banks over it.

## Install

With the install page of open-field (its packs section, once listed), or by hand:

1. Unit in disk mode: copy `seqbank.pack` into the folder `packs` (drive mode: `user/pk`). Leave disk mode, switch the
   unit off and on.
2. Disk mode again: copy the six `.sqb` files from the zip's `seqbank/` folder into the folder `seqbank` (drive mode:
   `user/pf/seqbank/`). Leave disk mode.

**Holding HELP while switching on starts with no packs.** **Remove:** delete `seqbank.pack`; the folder `seqbank` with
your banks stays until you delete it.

## The banks

`banks/` holds the six bank files (128 slots each, 8 genre groups). ENDLESS and PATTERN are built from `library/` with
`python3 -I packs/seqbank/bank.py build packs/seqbank/library packs/seqbank/banks`: genre grooves, step-grid takes on
well-known drum breaks, and idiomatic synth lines (no copied melodies).

**FINGER** is our own programming, written for this pack (no TE patterns, no transcriptions):
`python3 -I packs/seqbank/finger_gen.py build packs/seqbank/banks [<preview folder>]`.

- Groups 1-7, 16 slots each: 4 grooves of the genre x 4 flavours (plain / ghost / half / busy; house and techno:
  plain / accent / busy / thin), named like `boom bap c ghost`, each groove with its own swing.
- **Group 8 is JAZZ, group 9 YOURS (16 empty slots for your saves)** in the FINGER banks, named in the file:
  jazz ride 64 / 68, brushes 62, brushes walk 66, waltz brushes, waltz ride 66, django pompe 66 / 62, bebop 66,
  bebop bombs 68, walk 2-feel, ballad 66, bossa 50 / 54, samba light 52, second line 58. In the swing slots (ride,
  brushes, waltz, django, bebop, 2-feel, ballad) **a step is an 8th**, so the swing is a jazz triplet swing: set the
  tempo to half the jazz tempo (a 180 la pompe = the unit at 90). Bossa, samba and second line count 16ths. The waltz
  slots are in 3: every key 6, 12 or 24 steps.
- Drum keys: 1 the kick alone, 2-4 grooves (3: two or four bars with a pickup / bomb at the end), 5-8 backbeat or
  comping, hats, percussion or ride, open hat or cross-stick, 9-14 fills. Synth keys: 1-4 bass lines on chords 1-4 of
  the slot's progression (jazz: walking lines root-3rd-5th-approach in four shapes, two-feel, la pompe, bossa
  root-5th), 5-6 stabs / comping (jazz: la pompe, Charleston, four to the bar, pads), 7 a pulse (jazz: the dim passing
  chord), 8-9 arpeggios, 10-13 lines (jazz: bebop fragments), 14 a two-note shimmer. Written on C (minor swing: m6
  shells, dominant 7ths), so with CHERD they land in its key.
- Every key is 4, 8, 16 or 32 steps (waltz 6 / 12 / 24), every groove has its kick and every bass key its note on
  step 1, at most 2 notes a step, and the play mode is 1, TE's factory value, which TE's FINGER page shows as **JOIN**: two held keys play **together**. Drum and synth banks share
  slot names for easy switching; each stands alone.
- TE's factory set is used only by the host test (`finger_gen.py stock`, read from your own content file at test time).

The FINGER presets of seqbank 19 and before used play mode 0 (TE's page: REPLACE; two held keys play one after the other) with keys of 3, 5, 6, 12
and 31 steps: an 8-step key joined with a 16-step one makes 24 steps, so every other bar the groove's kick fell on beat
3. To keep the old banks, rename them on the unit (seqbank opens only `finger-drum.sqb` / `finger-synth.sqb`), e.g. into
`seqbank/old/`; they are also in the repository's history (main 81ec9ae).

**Install order (seqbank 20).** The FINGER banks are bank file version 2: seqbank 19 and before refuse them whole (the
page says "bank file not usable" and never writes the file), so install seqbank 20 first or together with them. Old
(version 1) files still load in seqbank 20, with the fixed group names.

## The bank file

`seqbank_core.h` has the layout. Version 1 (the six banks before seqbank 20, and every bank seqbank makes itself): 16
bytes of head (`SQBK`, version, kind, drum, 0, size, CRC-32), 128 entries of name[20] + size, the slots' bytes. Version 2
(seqbank 20): byte 7 is the groups G (8 or 9), G x 16 entries, then G group names of 20 bytes (empty: the fixed name),
then the slots' bytes. `bank.write(..., names=[...])` writes version 2; `bank.py ls` shows the names. miditracks reads
PATTERN and ENDLESS banks and needs version 1: those stay version 1.
