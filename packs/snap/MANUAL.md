# snap

Snap puts what you record on the tape's grid. Notes you play while the tape records wait for the next grid line. Audio snap does the same for sound: what comes in from line in, the mic, USB or the synth is moved onto the grid, a phrase at a time. Each tape keeps its own grid.

> Audio snap is off until you switch it on. With it off, the tape records sound exactly as it always did.

## Choose the grid

`tape`, then press `grey`

Each press steps to the next grid, and a flash on the tape screen names it: **SNAP 1/16**.

| Grid | Lines |
|---|---|
| OFF | snap does nothing |
| 1/16, 1/8, 1/4, 1/32 | straight |
| 1/8T, 1/16T | triplets |

The grid follows the tape's tempo and is kept with the tape: load another tape and it has its own.

> The same grid can be set in settings (see below), and on CHERD's FEEL page with a press of `ochre`.

## Notes: what snap does

While the tape records, a note you play on the keys or over MIDI waits for the next grid line and sounds there. You hear it on the line, and that is what the tape records.

- A note only ever moves later, never earlier.
- A note up to 25 ms after a line sounds at once.
- A chord stays together: keys pressed within 25 ms go to the same line.
- The same key hit twice before the next line sounds once. For fast repeats pick a finer grid.
- A note is as long as you held it: its end moves with its start.
- Notes a sequencer plays are never held back.
- What you recorded before stays as it is: snap works while you record, not afterwards.

With the tape stopped or only playing, snap leaves your notes alone.

## With a sequencer on

A sequencer that is switched on takes the keys before snap sees them.

- **CHERD** snaps by itself, on the same grid.
- **Chief of Staff** 37 or newer: what you play into the staff waits for the grid. What the cars play from it keeps its own timing.
- **Any other sequencer**: snap does nothing to it. Switch it off to play straight onto the tape.

## Switch audio snap on

`shift` + `COM`, then `T1`

1. Go down to **PACKS**, below the unit's own six sections.
2. Choose **snap** and press `ochre` to open it.
3. Set **audio** to **on**. The line above it, **grid**, is the same grid as on the tape screen.
4. Press `T1` twice to leave settings.

> Wait a second or two before you switch the unit off: a setting changed in the last moment is not kept.

## Audio: what audio snap does

Record on the tape as usual. When a phrase starts after a short silence, snap measures how far its first sound is from the nearest grid line and moves the whole phrase by that much, **earlier or later**.

- You hear yourself as you played. Only the recording moves.
- A phrase moves by up to 93 ms. A hit further off than that stays where you played it.
- The move happens inside the silence before the phrase, so a held note is never cut or repeated.
- Notes inside a phrase keep your own feel: only the phrase's start is put on the line.
- A soft attack or a swell moves in one piece, from where it begins to rise.

Audio snap uses the grid you chose for the notes. With the grid **OFF**, audio snap does nothing.

## What counts as a phrase

A phrase starts at the first sound after 50 ms of silence. So:

- Play with gaps, and every hit or line is put on the grid.
- Play without gaps, and everything keeps the move of the phrase's first sound.
- A quiet sound never starts a phrase. It keeps the move of the phrase before.
- Over a steady hum or hiss, hits need about half a second between them to count as new phrases.

## Where audio snap does less

| Case | What happens |
|---|---|
| The first tenth of a second of the tape | Phrases only move later |
| A loop that starts at the tape's very start, or shorter than 0.2 s | Phrases only move later |
| Tape speed other than normal, or reverse | The tape records as always |
| Tracks 5 to 8 (with 8 tracks) | The tape records as always |
| Live playing over a sequencer on one track | Both move together |

## Limits

- Audio snap moves phrases, not every note: it does not straighten the timing inside a run of notes.
- The last 0.2 s of a take, and 0.1 s after each turn of a loop, are written by snap itself. They may sound a touch brighter than the rest.
- A phrase moved earlier than the point you punched in lies just before the take's clip.
- Switching audio snap off, or changing the loop, in the middle of a take puts 0.2 ms of sound late at that moment.
