# seqbank

Banks of patterns for TE's own sequencers: PATTERN, ENDLESS and FINGER, on the synth and the drum. `help` on a sequencer page opens a bank of genres, 16 patterns in each. Turning loads a pattern at once, so you hear it while the sequencer plays.

> This is a beta. If something breaks or reads badly, tell me: [report it here](https://github.com/hasis/field-packs-releases/issues).

## Put the banks on the unit

The patterns are six bank files, not part of the pack. Without them each bank starts empty and fills with what you save.

1. Install seqbank, switch the unit off and on, and open a sequencer once.
2. Get the six `.sqb` files from [the seq 20 release](https://github.com/hasis/field-packs-releases/releases/tag/seq-20) (`seq-20.zip`, its folder **seqbank**).
3. Connect the unit in disk mode. Beside **packs** there is now a folder named **seqbank**: copy the six files into it.
4. Leave disk mode.

> If you saved patterns of your own into a bank, copy the unit's old `.sqb` files to your computer first: the new files replace them.

## Open a bank

`synth` or `drum`, then the sequencer key

Choose PATTERN, ENDLESS or FINGER, then press `help`. The page lists the genres: 8 of them, and 9 in FINGER.

- `blue`: turn to pick a genre, press to enter it

## Try the patterns

Inside a genre, turning loads the pattern under the cursor at once. An empty slot brings back the pattern you had.

- `blue`: turn to load a slot, press to keep it and close

`help` goes back to the genres and brings your own pattern back. `help` again closes the bank. A mode key, or anything else that closes the page, also brings your pattern back. The bank reopens on the last genre and slot.

With CHERD installed, a synth pattern lands in CHERD's key.

## Save your own

hold `shift`, press `blue`

saves the pattern you had before you opened the bank into the slot under the cursor, named "mine" and a number. A full slot asks you to press again to replace it. FINGER's 9th genre, YOURS, is empty, for your saves. ENDLESS's 9th genre is ACID: 13 acid slots. FINGER's acid drums: HOUSE 9 acid house, HOUSE 10 acid chicago, TECHNO 9 acid techno, 14 keys of grooves and fills each.

The banks are shared by every project. A save is written into the bank file on the unit, so keep a copy if you want the factory slots back.

## What is in the banks

- PATTERN and ENDLESS: genre grooves, step-grid takes on well-known drum breaks, and synth lines in each genre's idiom
- FINGER: my own programming, 7 genres of 4 grooves in 4 flavours (HOUSE and TECHNO: plain and thin only), then JAZZ, then YOURS. Every key is 4, 8, 16 or 32 steps, and two keys held play together

ENDLESS's ACID slots play two bars: a 303 line, then the line with a run down. Some notes are held into the next one (a slide): with veffglide's GLIDE on FINGERED and the synth's portamento up, those glide and the others start on their pitch; legato play mode keeps the envelope from restarting on them.

In FINGER's JAZZ swing slots (ride, brushes, waltz, la pompe, bebop, 2-feel, ballad) a step is an 8th: set the tempo to half the jazz tempo. A pompe at 180 is the unit at 90.

> No slot is named after a song, an artist or a label: each is named by its style.

## Works with

- CHERD: a synth pattern lands in its key
- seqx: a slot's probability, ratchet and length come back with the slot
- miditracks: its insert browser reads the PATTERN and ENDLESS banks
