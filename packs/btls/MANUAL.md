# BTLS

A sequencer of chance for the synth track. You do not play notes in: you say how likely each note is, and at every step a spinning bottle lands on one of them. The wheel shows the odds: a wide slice is a likely note, a thin one a rare one, and one slice is REST.

> This is a beta. If something breaks or reads badly, tell me: [report it here](https://github.com/hasis/field-packs-releases/issues).

## Open it

`synth`, then `shift` + the sequencer key

Choose **BTLS** in the sequencer list. Press the sequencer key for its page.

## Play

Hold a key. BTLS plays from step 1 and the notes are counted from that key. Another key moves the root. Let go of the last key and it stops.

The bottle points at the note that landed, its slice lights up, and the note is written large at the right. The grid at the left is the loop: the notes that landed in this pass.

## The four knobs

- `blue`: NOTE, which slice you have in hand (the blue band round the wheel)
- `ochre`: CHANCE, how wide that slice is, 0 to 16
- `grey`: RATCHET, how often that note repeats 2 to 4 times inside its step (the pegs on its slice)
- `orange`: MUTATE, how much the odds drift by themselves at every new pass

With MUTATE on, a slice that has drifted gets an orange edge, and the slice in hand shows a dashed line where you left it.

## The three buttons

The buttons beside the knobs are what a press of that knob does. Filled means on.

- `ochre`: SCALE, opens the scale and key page
- `grey`: LOCK, the loop repeats exactly as it just played and MUTATE rests
- `orange`: HOLD, it keeps playing with no key held

## Scale and key

Press `ochre`.

- `blue`: the scale
- `ochre`: the key, or HELD KEY to follow the key you hold

Press `ochre` again to go back. With CHERD installed, FROM CHERD follows its key and scale.

## The shift layer

Hold `shift` and turn:

- `blue`: LENGTH, 1 to 16 steps
- `ochre`: SWING, 50 to 75
- `grey`: RATE, from whole notes to 1/32, straight and triplet
- `orange`: SEED, 00 to 99: the same seed gives the same run of throws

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
| 45 | MUTATE |
| 29 | 64 or more: let go of all MIDI values |

Turning a knob on the unit takes over from the MIDI value.
