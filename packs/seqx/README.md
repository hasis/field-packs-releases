# seqx.pack

**Quick start (one page):** docs/quickstart/seqx.pdf (preview).

**seqx: per-step extras for PATTERN.** Probability, ratchet and note length for the notes of TE's PATTERN sequencer,
synth and drum: a hat that drops out now and then, a snare roll in one step, a bass note that rings for four steps.

Version 6, level 6, for OS 1.7.3 (the +0 and +1 releases both work) with open-field 0.24 (base 42) with loader N1 or N2, or an older base from 38 (6: CHERD CHORDS on at first when cherd.pack is installed; a choice already made in settings stays; 5: chord steps and CHERD's chains as the PATTERN, with cherd.pack 51 or later; 4: the file's 13 KB copy in level-6 working memory, built -Os). The release **seq 20** carries version 6 (with seqbank 20).

Screenshots: none yet (the lane and the marks are drawn into TE's own PATTERN screen).

## Gestures

On the **PATTERN** screen (synth or drum):

| Gesture | Does |
| --- | --- |
| 1st turn | TE's cursor: pick the step |
| hold a key that has a note on that step + 2nd turn | **probability**: 100, 75, 50, 25 % |
| hold the key + 3rd turn | **ratchet**: 1 to 4 hits in the step |
| hold the key + 4th turn | **length**: 1 to 16 steps (TE's own notes are always one step) |
| hold several keys + a turn | one turn for all their notes on the step (a chord) |
| settings > PACKS > seqx > CHERD CHORDS on (seqx 6: on at first), then a synth key enters a note | **chord steps** (seqx 5): the note becomes CHERD's chord on that root (cherd.pack 51: its Key, Scale, Flow, Spread and LOCKs as set), its other notes written into the step's cells, folded into the two octaves. Erase the root (shift + key) and the notes it brought go too. One chord a step. seqx 6: on at first, whenever cherd.pack is there (seqx 5: off at first); settings > PACKS > seqx turns it off, and a choice made there stays |
| CHERD: HELP + 3rd click (internal CHERD builds only; CHERD 56 has no chains) | CHERD's chain becomes the synth PATTERN (seqx 5: `op1f_seqx_pattern`): the chords' notes on their steps, their lengths as seqx's lengths, 16 steps from the first |

With no key held, or no note of the held key on the step, every knob is TE's. To take the extras off a note, turn the
knobs back to 100 %, X1, 1; TE's erase (shift + key) takes the note and its extras.

Knobs are the 1st to 4th encoder from the left; "A + B" means hold A, then press B.

## What you see

- **The lane**, under TE's grid, while a key is held (after a quarter second, or at a turn) or when the key you pressed
  last has extras; otherwise the screen stays TE's. The lane shows that key's 16 steps large: TE's own hit is a small
  tick; a hit with extras is a block, as many bars as hits (ratchet), filled as high as its chance, a line along the
  bottom as far as it sounds (length). The key's name is on the left (drum rows by the stock kit's role: KICK, SNARE,
  HAT ...; synth rows by note); a box marks the cursor's step.
- **The marks** on the grid, for every note: the dot cut to its chance, one tick a hit beside it, a bar as far as the
  note sounds.
- **The strip**: while a held key has a note on the cursor's step, the top band names the knobs in their order, STEP
  and key, PROB, RATCHET, LENGTH, with the values. TE's own values are dim; the knob being turned is underlined; `--`
  where a chord's notes differ. Nothing hangs on colour.

## Needs and works with

- Needs: base.pack (level 4). Nothing else.
- Works with (optional, none needed): seqbank (a slot's extras come back with the slot: they follow the pattern by a sum
  of its cells; nothing of seqbank's changes).

## How it works

TE's player ends every note at the next step. seqx stands at four places of that player: the cell read of a step's
pass answers "no note" when the chance says no; further ratchet hits go into TE's own play buffer; a long note's end
is put back until one step before its end. TE starts and ends every note itself, so a stop, a key and a new hit end a
long note as they end any note.

## Files on the unit

`user/pf/seqx/seqx.bin` (made by the pack): the extras of the current synth and drum patterns and of the last 16
patterns a side that had any. One file for the whole unit, as TE keeps its patterns: the extras find their pattern by
its notes. Delete it to forget every extra.

## Install

With the install page of open-field (its packs section, once listed), or by hand: unit in disk mode, copy `seqx.pack`
into the folder `packs` (drive mode: `user/pk`), leave disk mode, switch the unit off and on. **Holding HELP while
switching on starts with no packs.**

**Remove:** delete `seqx.pack` (and `user/pf/seqx/` for the saved extras). Without seqx, TE plays the patterns as
plain one-step notes.
