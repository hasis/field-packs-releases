# BTLS

A sequencer of chance for the synth track. You do not play notes in: you say how likely each note is, and at every step a spinning bottle lands on one of them. The wheel shows the odds: a wide slice is a likely note, a thin one a rare one, and one slice is REST.

> This is a beta. If something breaks or reads badly, tell me: [report it here](https://github.com/hasis/field-packs-releases/issues).

## Open it

`synth`, then `shift` + the sequencer key

Choose **BTLS** in the sequencer list. Press the sequencer key for its page.

Each synth slot keeps its own pattern: change the slot and the pattern changes with it.

## Play

Hold a key. BTLS plays from step 1 and the notes are counted from that key. Another key moves the root. Let go of the last key and it stops.

The bottle points at the note that landed, its slice lights up, and the note is written large at the right. The grid at the left is the loop: the notes that landed in this pass.

## The four knobs

- `blue`: NOTE, which slice you have in hand (the blue band round the wheel)
- `ochre`: CHANCE, how wide that slice is, 0 to 16
- `grey`: RATCHET, how often that note repeats 2 to 4 times inside its step (the pegs on its slice)
- `orange`: VARY (btls 25, once MUTATE), 0 to 100: the BTLS phrase is kept from pass to pass, and VARY is the chance, a step at a time, that a step throws new dice at the next pass. 0 keeps the loop exactly, 20 (the start value) moves a few steps each time round, 100 throws every step anew every pass, as BTLS played before. A start, a stop or a new key keeps the phrase (a new key transposes it); a new seed (shift + the 4th click) or a slot starts a new one.

(Before btls 25 the levels drifted and the slices showed it; they no longer move by themselves: the variation is in the dice.)

## The three buttons

The buttons beside the knobs are what a press of that knob does. Filled means on.

- `ochre`: SCALE, opens the scale and key page
- `grey`: LOCK, three states by the click: off; RHYTHM (the same steps sound, the same rests and ratchets and gates, the notes go on varying); ALL (the loop repeats exactly as it just played and VARY rests).
- `orange`: HOLD, it keeps playing with no key held

## Scale and key

Press `ochre`.

- `blue`: the scale
- `ochre`: the key, or HELD KEY to follow the key you hold
- `grey`: RANGE, 1 to 3 octaves
- `orange`: JUMP, how often a note goes up an octave or two (of 16). It needs RANGE 2 or 3.

Press `ochre` again to go back. With CHERD installed, FROM CHERD follows its key and scale.

## The shift layer

Hold `shift` and turn:

- `blue`: LENGTH, 1 to 16 steps
- `ochre`: SWING, 50 to 75
- `grey`: RATE, from whole notes to 1/32, straight and triplet
- `orange`: GATE (btls 24): how long each note sounds of its step: 25%, 50% (as before), 75%, 100% (legato), or RANDOM, a mix of the four from the seed (LOCK repeats it). The seed is no longer a knob: shift + the 4th click throws a new one (NEW DICE: SEED 42), and the same seed still gives the same run of throws

- **Accents** (btls 25): a note's velocity follows where its step falls in the beat: strong on the beat, medium on the off-eighth, lighter between, a few points either way from the dice, and a ratchet's later hits are softer. Whether the sound answers velocity depends on the engine.
hold `shift`, press `orange`

throws a new seed.

## Saved patterns

`help`

opens the bank of 16 patterns.

- `blue`: pick a slot, press to load it

hold `shift`, press `blue`

saves the pattern into the slot. A full slot asks you to press again to replace it. `help` goes back.

## MIDI control

On MIDI channel 1, with MIDI in enabled on the unit:

| CC | What it sets |
|---|---|
| 16 to 27 | the chance of notes 1 to 12 |
| 28 | the chance of REST |
| 33 to 44 | the ratchet of notes 1 to 12 |
| 45 | VARY |
| 29 | 64 or more: let go of all MIDI values |

Turning a knob on the unit takes over from the MIDI value.
