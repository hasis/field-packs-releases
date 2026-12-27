# Chief of Staff

A score your notes run through, on the synth and the drum. What you play goes in at the left of the staff, up to four cars change it one after another, and what leaves the last car is what sounds: a chord car into an arpeggio car, or a split that sends your left hand one way and your right hand another.

![The staff: a CHERD car into an ARP car](pictures/train-cherd-arp.png)

## Open it

`synth` or `drum`, then `shift` + the sequencer key

Choose **chiefofstaff** in the sequencer list and switch it on. Press the sequencer key for its page. With no cars it plays the keys as they are.

If you had seqtrain 22 or older chosen, choose it once again after the update: the unit remembered the choice by the old name.

The pack's file is `chief of staff.pack`. If your unit still has `seqtrain.pack` (version 25 or older), remove it when you install this one: your trains and presets stay.

Each synth slot keeps its own train: change the slot and the train changes with it.

## The staff page

A five-line staff runs across the page. Each knob has one car on it, a block in the knob's colour, from left to right.

- `blue`: the 1st car
- `ochre`: the 2nd car
- `grey`: the 3rd car
- `orange`: the 4th car

| Do this with a car's knob | What happens |
|---|---|
| turn | picks what the car is; a box of dashes with a plus is an empty place |
| press | opens the car's values; press again to go back |
| hold (0.4 s) | switches the car off or on |
| hold `shift` and turn | moves the car one place |

A bright car plays. A dark car passes its notes on unchanged: the staff runs straight through it, and the word under it says why: OFF, NOT HERE, IN USE, NEEDS CHERD, NO NOTES, SYNTH ONLY.

While you play, each note is a bright head on the staff, on the line or space of its pitch. A key goes in white. What comes out of a car has that car's colour: a chord out of CHERD as a stack, an arpeggio one head after another. Each head draws a tail of light along its line, and a yellow lamp over a car burns while notes leave it.

![Playing: an arpeggio leaving the ARP car](pictures/playing.png)

## What a car can be

| Car | What it does |
|---|---|
| CHERD | every note becomes the chord CHERD would play on it, in CHERD's key and scale. Needs cherd.pack |
| ARP | the notes held are played one after another on the clock |
| SPLIT | sends the notes two ways, lane A and lane B. One in a train |
| TE ARP | hands the notes to the unit's own arpeggio. Synth only, and the last car of its lane |
| TRANSPOSE | moves every note up or down, by semitones and octaves |

On a base that can run one sequencer inside another, a car can also be any other sequencer pack on the unit (BTLS, PENDULUM, MAQAM and so on), by its name. Faust's stock base does not do this yet.

## An ARP car's values

Press the ARP car's knob.

- `blue`: DIRECTION, up, down, up and down, random, or the order you pressed the keys
- `ochre`: STEP, how long each note's step is, 1/4 to 1/32, with triplets
- `grey`: NOTE LENGTH, 10 to 100 percent of a step
- `orange`: OCTAVES, 1 to 4

![An ARP car's values](pictures/car-arp.png)

The picture under the knobs shows the steps it plays when you hold C, E and G.

## A CHERD car's values

Press `shift` and the CHERD car's knob. (A plain press opens CHERD's own page when cherd.pack is 58 or newer; the sequencer key comes back to the train.)

- `blue`: CHORD COLOUR, none or one of CHERD's flavors, as if its key were held
- `ochre`: OCTAVE, the chord two octaves down to two up

The key, the scale and the way chords are spread are set on CHERD's own page, and so are **arp, strum, comp, swing and human**: the car is played by CHERD itself (cherd.pack 77 or newer), and the cars after it get its notes one by one as they are timed. CHERD plays one car at a time: a second CHERD car that holds notes while the first does, on either train or a MIDI track, plays plain block chords, as does every car with an older cherd.pack or while CHERD itself is the synth's sequencer. When the CHERD car is the first car that plays on the synth's train, the left octave of keys picks flavors and the right octave plays roots, as on CHERD (cherd.pack 61 or newer; with an older one every key plays a chord).

## A SPLIT car

A SPLIT forks the staff with a brace: lane A above, lane B below. The lines under it say which notes go where.

![A SPLIT: low keys as played, high keys into CHERD and ARP](pictures/train-split-hands.png)

Press the SPLIT car's knob for its values.

- `blue`: SPLIT BY, key, velocity, or BOTH (every note goes to A and to B)
- `ochre`: SPLIT POINT, the note or the velocity where B begins; with BOTH, how many octaves B is moved
- `grey`: BRANCH B, the car lane B starts at, or none (B goes straight out); the cars between the SPLIT and that car are lane A
- `orange`: LOW KEYS GO TO, lane A or lane B (not used with BOTH)

![A SPLIT's values](pictures/car-split.png)

A lane without a car plays its notes as you played them.

## Where SPLIT's lanes go

Each lane of a SPLIT can play here, go out over MIDI on a channel of its own, or both. On the SPLIT's values page hold `shift`:

- `blue` (1st knob): where lane A goes
- `ochre` (2nd knob): where lane B goes

Each turns through HERE, MIDI 1 to MIDI 16, and HERE + MIDI 1 to HERE + MIDI 16. HERE is this synth. A lane on MIDI plays through the unit's MIDI out (USB and Bluetooth), so a second instrument can take, say, the arpeggio while the chord stays here.

While a lane goes out over MIDI, the notes played here are not sent out over MIDI as well. When the sequencer stops or the train changes shape, the MIDI notes end too.

## A TRANSPOSE car

Press the TRANSPOSE car's knob.

- `blue`: SEMITONES, -12 to +12
- `ochre`: OCTAVES, -3 to +3

A new TRANSPOSE car starts at +1 octave. A note held while you turn it ends where it began.

**A chord held low, its arpeggio higher:** CHERD, then a SPLIT by BOTH with B the same (B 0), then on lane B a
TRANSPOSE and an arpeggio (ARP, or a sequencer such as anchorarp). Lane A plays CHERD's chord as it is; lane B moves the
same chord up and arpeggiates it.

## A TE ARP car

The notes that reach it are played by the unit's own arpeggio, on its own settings. The car's values page shows those settings and cannot change them. To change them, choose the unit's arpeggio in the sequencer list, set it there, then choose chiefofstaff again.

## Presets

`help`

opens 16 slots. The train of the slot in hand is drawn under the list.

- `blue`: pick a slot, press to load it

hold `shift`, press `blue`

saves the train into the slot. A full slot asks you to press again to replace it. `help` goes back.

![The presets](pictures/presets.png)

Nine trains come with the pack: CHERD ARP, SPLIT HANDS, SPLIT BASS, CHERD UPDN, ARP > CHERD, SOFT LOUD, PAD + ARP, CHERD + ARP, CHERD + TE ARP.

## A train on a MIDI tape track

With miditracks.pack 48 or newer, each MIDI track of the tape can have its own train.

On the mixer, hold `shift` and press the knob of a MIDI track. The same page opens for that track. The mixer key goes back.

The train shapes what the track plays back. The notes on tape stay as you recorded them.

## Files

The trains and presets are text files in the pack's folder, `seqtrain`: `train.txt`, and `01.txt` to `16.txt` for the presets.

> A train changes only the notes. Each car keeps its own settings, and CHERD's page stays CHERD's.

## With snap

With snap installed and its grid on (tape screen, press `grey`), what you play into the staff while the tape records waits for the next grid line, from the keys and over MIDI. What the cars play after that is their own timing. Not recording: you play as always.

## With your tapes

Each tape keeps its own trains. A new tape starts with none. A copy of a tape has the original's.
