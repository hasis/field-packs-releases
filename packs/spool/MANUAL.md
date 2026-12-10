# SPOOL

A synth engine that plays SoundFonts (`.sf2`) and SFZ instruments you copy onto the OP-1 Field. Nothing is converted on a computer: drop the file in, pick a preset, play. SPOOL is a player only: it never writes to your files.

> This is a beta. If something does not load or sounds wrong, tell me which file: [report it here](https://github.com/hasis/field-packs-releases/issues).

## Put a SoundFont on the unit

1. Connect the unit by USB, press `shift` + `COM` and choose MTP (`T4`).
2. On the computer, open the unit with your MTP app. Beside the unit's own folders there is one named **spool**.
3. Copy the `.sf2` into **spool** as it is.
4. Leave MTP mode on the unit. SPOOL reads its folder again after every transfer.

> Keep file names to 39 characters or fewer, and put files straight into **spool**: folders inside it are not read. ZIP files are not read either: unpack them first.

## Pick SPOOL

`synth`, then `shift` + `T1`

Choose **SPOOL** in the engine list, then press `T1` for its page. With nothing loaded it is silent.

## Load a preset

Turn `blue` or press it to open the list.

- `blue`: step through the families. Each SoundFont is one family, named after its file
- `ochre`: step through that SoundFont's presets, in bank then program order
- `orange`: press to go back to the instrument that is playing

hold `shift`, turn `ochre`

jumps 16 presets at a time. Press `ochre` or `blue` to load the preset shown. Only that preset's samples are read from the file, so a large SoundFont is fine as long as the preset you pick fits.

## Play

On the playing page `ochre` sets the level, drawn as an ochre bar. Turn `blue` to go back to the list.

The instrument that was playing is loaded again the next time the unit starts.

## SFZ instruments

SPOOL also plays SFZ maps with their WAV files:

- a flat instrument: copy the `.sfz` and its WAVs into **spool**
- an instrument with folders inside: pack it as an uncompressed `.tar` (keep the paths as they are) and copy the one file

SFZ instruments are listed before the SoundFonts. If you also have SMPL, SPOOL lists what is in SMPL's folder too, so what you record or edit there plays here.

## What fits

| | |
|---|---|
| Sample memory | 31 MiB for the instrument that plays; 16 or 15 MiB when other packs have taken memory first |
| SoundFonts | up to 16, with up to 1,024 presets each |
| SFZ | up to 64 maps, 1,024 regions and 256 WAVs a map |
| Sample data | 16-bit (24-bit SoundFonts are not read) |

> A preset larger than the memory loads the samples that fit: the other keys stay silent, and the page says how many loaded and how much the preset needs. If the page says **Exceeds sample RAM** for small instruments too, the unit could not give SPOOL its memory at start: remove a pack you do not use and restart.

## What a SoundFont keeps

Read: key and velocity ranges, root key, tuning, sample start, end and loop points, loop modes, the volume envelope's attack and release, attenuation, pan.

Left out: the filter, LFOs, modulators, the modulation envelope, and the rest of the volume envelope. A note plays one zone, so of stacked layers only the first sounds. A stereo pair plays as one stereo sample.
