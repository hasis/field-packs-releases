# Chief of Staff

A score your notes run through, on the synth and the drum. What you play goes in at the left of the staff, up to four cars change it one after another, and what leaves the last car is what sounds: a chord car into an arpeggio car, or a split that sends your left hand one way and your right hand another.

![The staff: a CHERD car into an ARP car](pictures/train-cherd-arp.png)

## Open it

`synth` or `drum`, then `shift` + the sequencer key

Choose **chiefofstaff** in the sequencer list and switch it on. Press the sequencer key for its page. With no cars it plays the keys as they are.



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

The key, the scale and the way chords are spread are set on CHERD's own page. When the CHERD car is the first car that plays on the synth's train, the left octave of keys picks flavors and the right octave plays roots, as on CHERD (cherd.pack 61 or newer; with an older one every key plays a chord).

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
