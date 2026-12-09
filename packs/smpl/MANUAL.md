# SMPL

A sampler engine for the synth and drum tracks. It plays SFZ instruments and SoundFonts (`.sf2`) you copy onto the OP-1 Field, and it edits them on the unit: record a key, trim it, pitch it, lock it to the tempo, sample a whole synth over MIDI, save.

> This is a beta. If something does not load, sounds wrong or loses work, tell me what you did and with which file: [report it here](https://github.com/hasis/field-packs-releases/issues).

## Put an instrument on the unit

1. Connect the unit by USB, press `shift` + `COM` and choose MTP (`T4`).
2. On the computer, open the unit with your MTP app. Beside the unit's own folders there is one named **smpl**.
3. Copy the instrument into **smpl**: a `.sf2` as it is, or an `.sfz` with its WAVs, or loose WAVs to build from.
4. Leave MTP mode. SMPL reads its folder again after every transfer.

> Keep file names to 39 characters or fewer and put files straight into **smpl**: folders inside it are not read. An SFZ instrument with folders goes in as one uncompressed `.tar` (keep the paths as they are). ZIP files are not read.

## Pick SMPL and load

`synth`, then `shift` + `T1`

Choose **SMPL** in the engine list, then press `T1` for its page. With nothing loaded it shows an empty piece of linen and is silent. Turn or press `blue` for the list.

- `blue`: step through the families. SFZ instruments first, then each SoundFont as its own family
- `ochre`: step through the patches of that family
- `orange`: press to go back to the instrument that is playing

hold `shift`, turn `ochre`

jumps 16 patches at a time. Press `ochre` or `blue` to load. On the playing page `ochre` sets the level. The instrument that was playing comes back the next time the unit starts.

## Edit a key

Play the key you want to change, then press `grey`. Its waveform opens. The line under each knob, in the knob's colour, says what a press does on that page.

- `blue`: the start of the kept range
- `ochre`: the end of the kept range
- `grey`: pitch in semitones
- `orange`: lock the key to the unit's tempo

Hold `shift` for fine steps: single frames for start and end, cents for pitch, 0.1 BPM for tempo. Tap the key to hear the cut. Tap another key to edit that one.

> Tempo: the first turn of `orange` finds the sample's own tempo; after that it nudges it. The stretch is worked out in the background while the page says **fitting**; until it is done the key plays as recorded.

## Record a key

In the editor, press `ochre` (Record) to record the unit's input onto the key. Press `stop` or `ochre` again to finish; the take opens in the editor. A take is mono and up to about 12 seconds. `grey` cancels.

hold `shift`, press `rec`

records from a MIDI device instead: SMPL plays the key's note on it, records what comes back and keeps it from its first sound.

## Start an empty bank

Press `grey` under **New bank** on the empty page or in the list (with `shift` while an instrument plays). An empty key offers **Pick WAV** (from the loose WAVs in **smpl**) and **Record**.

## Sample a whole synth

hold `shift`, press `ochre`

opens Auto-sample. Connect a synth to the unit's MIDI out (USB or Bluetooth) and its sound to the unit's input. SMPL plays it note by note, records each note and builds a bank that loads by itself.

- `blue`: how long each note is held
- `ochre`: how long the tail rings after the note ends
- `grey`: a sample every 1, 2, 3 or 4 keys
- `orange`: press to start

The page says how long the run takes and whether it fits in memory. If no sound arrives within a second it stops and says **No input heard**.

## Save

Press `orange` in the editor. SMPL writes an SFZ map into **smpl**. Your original files are never changed: an edit of a SoundFont preset or of an instrument inside a `.tar` is saved as a new map that takes its place in the list, and the SoundFont or archive has to stay on the unit.

hold `shift`, press `orange`

on an edit in the list goes back to the original. Leaving the editor with unsaved changes asks: `ochre` discards, `grey` goes back to editing, `orange` saves.

## What fits

| | |
|---|---|
| Sample memory | 5 MiB for the instrument that plays |
| SFZ | up to 64 maps, 1,024 regions and 256 WAVs a map |
| SoundFonts | up to 16, with up to 1,024 presets each, 16-bit data |
| Loose WAVs | up to 256 in the browser |

> Need more room for big SoundFonts and no editing? SPOOL is the same player with 31 MiB and no editor, and it plays what is in SMPL's folder too.

## What is left out

SFZ: stacked layers (the first eligible region plays), includes and defines. SoundFonts: the filter, LFOs, modulators and most of the volume envelope beyond attack and release.
