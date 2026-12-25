# seqslots

Each synth slot remembers its own sequencer. Put CHERD on slot 1 and ENDLESS on slot 2, and each one comes back when you
switch slots. It works with the built-in sequencers and with packs.

For the OP-1 Field, OS 1.7.3, with Faust's open-field installed. It needs no other pack.

## Use it

There is nothing to set.

1. Go to a synth slot.
2. Pick a sequencer as you always do: `shift` + the sequencer key, turn the 1st knob, press the sequencer key.
3. Do the same on another slot. From now on each slot brings back its own, also after a restart.

## Good to know

- A slot where you never picked one keeps whatever is running.
- If a pattern is playing, it stops when you go to a slot with a different sequencer.
- A note held with HOLD keeps ringing until you go back to its slot, same as without the pack.
- If a slot's sequencer pack is no longer on the unit, nothing changes. Put the pack back and the slot has it again.
- The drum still has one sequencer.

## Start over

In disk mode, delete `slots.txt` in the folder `seqslots`, then restart.
