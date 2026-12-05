# recstart.pack

**Quick start (one page):** [docs/recstart-quickstart.pdf](../../docs/recstart-quickstart.pdf).

**recstart: sound starts the recording.** With REC held and the tape stopped, TE starts recording on the first key.
recstart lets **incoming sound** start it too: when the input goes over TE's THRESHOLD, it presses PLAY for you. Good for
an MPC, a drum machine or any gear on line in or USB: hold REC, start your gear, and the take begins with its first
sound.

**Armed is REC held** (14). Arm with shift + REC and let go, and the first key starts the take, as with REC held. On
TE's own an armed take starts only on PLAY or a MIDI note. The sound starts an armed take at once too, as with REC held.

**The sound's start waits for shift's release** (15). recstart starts the take by pressing PLAY for you, and TE reads
a key pressed while shift is held as shift + that key: shift + PLAY plays in reverse. With the input already loud at
shift + REC, 13 and 14 pressed PLAY about 30 ms after REC, shift still down, and the armed take recorded backward. 15
presses nothing while shift is held; the take starts as you let go of shift, forward.

Version 15, level 6, for OS 1.7.3 (the +0 and +1 releases both work) with open-field 0.24 (base 42) with loader N1 or N2,
or an older base from 38. Released as **recstart 15** (`recstart-15.zip`; recstart 13 was the release before).

Screenshots: none yet. Its only drawing is a small flash in the top right corner of TE's tape screen while it
waits, saying what it waits for: WAITING: INPUT TE -24 (TE's THRESHOLD) or WAITING: INPUT -36 dB (its own). It
stands aside while a pack paints the tape screen with a header of its own (deck: `op1f_lanes_active` 1), whose
transport word says ARM there and whose input meter stands where the flash would be.

## Gestures

1. Stop the tape, pick an audio track, and have a source on the input (TE's input screen: line in, USB or the mic).
2. Set TE's **THRESHOLD** on the input screen (its knob: -24 to 0, -12 by default; the knob's number x 2 is dBFS, so
   -48 to 0 dBFS). recstart uses the same level, or its own (Settings below).
3. Hold **REC**, or arm: shift + REC, then let go (it stays armed). recstart shows **WAITING: INPUT** and the level
   (TE -24, or -36 dB) in the top right corner of the tape screen. A key still starts the take, as on TE's own with
   REC held, and armed too (14).
4. Play your source. The first sound over the threshold starts the take: recstart presses PLAY for you, once per wait.

When the take starts the flash goes. Let go of REC before any sound and nothing happens (armed stays armed until STOP).
Hold REC or arm again to wait again.

## What starts the take

With the tape stopped. Seen in an emulator of the Field running the 1.7.3+0 image, with a unit's disk and packs.

| Input | REC held | Armed, TE alone (and recstart 13) | Armed, recstart 15 |
| --- | --- | --- | --- |
| A key of the keyboard (synth or drum, tape or synth screen, loop on) | starts at the key | nothing, stays armed | starts at the key |
| PLAY | starts at once | starts; after TE's count-in when it is on | as TE |
| A MIDI note in (on TE's MIDI channel) | starts at once | starts; after the count-in when it is on | as TE |
| The input key | starts a take that ends when REC is let go | starts a take | as TE |
| Sound over the threshold (auto start on) | starts at once | starts; after the count-in when it is on; backward while shift is still held (13) | starts at once, forward; while shift is still held, as it is let go |
| REC again | - | nothing | as TE |
| STOP | cancels | disarms | as TE |

A take started by a key begins where the head stood at the key, the same whether REC is held or the tape is armed: the
key goes through TE's own start in both.

## Where it meets the firmware



Knobs are the 1st to 4th encoder from the left; "A + B" means hold A, then press B.

## Settings

In TE's settings (shift + COM, then T1), PACKS, RECSTART (the base keeps them in `user/pf/.options`):

| Option | Choices | What it does |
| --- | --- | --- |
| auto start | **on** / off | off: sound no longer starts a take and there is no flash (miditracks then says WAITING: KEY OR PLAY); a key still starts an armed take, as with REC held |
| threshold | **TE**, -60, -54, -48, -42, -36, -30, -24 | TE: TE's THRESHOLD (-48 to 0 dBFS). A number: recstart's own level in dBFS, below TE's reach down to -60 |

Eight words is the most a list may have; for a level above -24 dBFS use TE's THRESHOLD. On a base before 32 there is no
settings entry: auto start on, threshold TE.

## Needs and works with

- Needs: base.pack (level 6; the settings entry on any base from 32, open-field's stock bases included). Nothing else: it draws its own waiting flash.
- Works with (optional, none needed): cherd (recstart's PLAY goes through CHERD's key entry when both are there; nothing
  to set); deck, a tape screen of its own (while it paints its header the flash stands aside: that
  header says ARM).

## Bases

Runs the same on open-field 0.24 (base 42) with loader N1 or N2, or an older base from 38 (the settings entry from base 32 on; a base without options leaves
the ask aside: auto start on, threshold TE).

## Files on the unit

None of its own. Its two settings are lines `recstart/auto start=...`, `recstart/threshold=...` in the base's
`user/pf/.options`.

## Install

With the install page of open-field (its packs section, once listed), or by hand: unit in disk mode, copy
`recstart.pack` into the folder `packs` (drive mode: `user/pk`), leave disk mode, switch the unit off and on. **Holding
HELP while switching on starts with no packs.**

**Remove:** delete `recstart.pack` from `packs` and restart. It leaves nothing behind.
