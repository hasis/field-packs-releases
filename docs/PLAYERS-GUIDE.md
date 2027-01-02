# OP-1 Field: Player's Guide to field-packs

Everything the released packs add to the OP-1 Field, and how to play them: OS 1.7.3 (+0 or +1) with Faust's open-field. Sections: 1 install, 2 TUNE, 3 recstart, 4 vu (the mixer's visualizers), 5 the tape screen (lanes, markers, perform, punch, themes). Everything runs on Faust's stock open-field. Gestures were checked against each pack's input code (flash words are quoted as the code prints them).

**How to read the gestures**

- **Knobs** are the **1st, 2nd, 3rd and 4th encoder from the left**. "Turn" means turn the knob; "click" means press it.
- **A + B** means hold A, then press B.
- **T1-T4** are the four page keys under the screen (T1 the sound's engine, T3 its effect). The mode keys are synth, drum, tape and mixer.
- Key names: **HELP** (the ? key), **REC**, **PLAY**, **STOP**, **shift**, **LIFT**, **DROP**, **left / right arrows** (<< and >>), **TAPE** (the tape mode key).
- TE's own gestures stay TE's. Only the gestures listed here are new.

---

## Cheat sheet

### Any screen
| Gesture | Does | Pack |
|---|---|---|
| REC held, tape stopped (audio track) | WAITING: INPUT and the level; sound over the threshold (TE's input THRESHOLD or recstart's own) starts the take | recstart |
| shift + REC, let go (armed), tape stopped | the same as REC held: WAITING: INPUT; the first key or sound over the threshold starts the take (14; on TE's own only PLAY or a MIDI note starts an armed take); the sound's start waits until shift is let go (15) | recstart |
| shift + HELP | the TUNE page (shift + HELP or plain HELP closes it); tune 29: not on the tape screen while markers is there (markers' HELP there) | tune |
| HELP at power-on | safe start: no packs load | base |

### Synth screens
| Gesture | Does | Pack |
|---|---|---|
| T3 list | TUNE | tune |

### Tape screen
| Gesture | Does | Pack |
| --- | --- | --- |
| HELP + 4th turn | height zoom: 8 / 4 / 2 / 1 tracks (right = more), following the selected track | lanes |
| HELP + 4th turn, option *tall lanes* on (settings > packs > lanes) | tall 8 / 4 / 2 / 1 tracks, then TAPE (TE's screen, 8 rows), then TAPE 1-4 / 5-8 | lanes |
| HELP + a key | set that key's marker at the play-head, on the beat (keep HELP, turn the 1st knob: its name) | markers |
| HELP + shift + key | clear that marker | markers |
| shift + marked key | cue it (plays when this section ends); twice quickly: jump now; held 0.5 s: loop it | markers |
| HELP + left / right arrow | previous / next marker | markers |
| HELP + 2nd turn | time zoom: an eighth of an octave a detent, 0.25 to 32 bars (lanes without markers: 1 to 32, doubling) | markers |
| HELP + 2nd click | time zoom back to AUTO | markers |
| HELP held: 3rd click, 3rd turn, 3rd click | arrange: pick a section, move it, commit (tape stopped; one undo takes it back) | markers |
| TAPE held + marked key (any screen) | cue that marker | markers |
| 4th click | tape screen <-> the PERFORM face | perform |
| PERFORM: hold HELP (HELP + 4th click keeps it) | EDIT the song: knobs PICK / MOVE / TIMES / BARS, clicks CUE / X2 (3rd) / done (4th) | perform |
| PERFORM: hold one of the 14 white keys from the lowest F (+ 1st..4th turn) | a punch-in effect while held (and its four values) | punch |
| PERFORM: a white key held + shift + 4th turn | that effect's RELEASE: 1/64 of a beat to 2 bars | punch |

### Mixer
| Gesture | Does | Pack |
| --- | --- | --- |
| HELP (levels page up) | the look picker: 1st knob moves, a click picks, HELP closes | vu |
| tap the mixer key (levels page up) | the picked vu look on / off | vu |
| mixer key, theme 89MPH | TE's mixer in the 89MPH look | themes |
| 1st..4th turn on a look | TE's master EQ: LOW, MID, HIGH, ALL | vu |

---

## 1. Install, safe start, logs

**Install** open-field first (0.24, base 42, with loader N1 or N2; older bases from 38 work too), with its install page ([open-field](https://github.com/LaP0573/open-field), `docs/guide.md`). Then take the packs you want:

- **With the install page's packs section**, once these packs are in its catalog.
- **The releases:** download the zip of the release you want from [the releases repository](https://github.com/hasis/field-packs-releases/releases), unzip, and copy the `.pack` files from its `packs/` folder (each zip's README says what is in it). Coming from fx 1.0: delete `autotune.pack` (TUNE is `tune.pack` now; with both there the loader keeps `autotune.pack` and leaves `tune.pack` out).
- **By hand:** put the unit into disk mode, copy the `.pack` files (from the release zip, or built) into the folder `packs`, leave disk mode, switch the unit off and on. In the bootloader's drive mode the folder is `user/pk`. To take a pack away, delete its file there.

**Safe start.** Hold **HELP** while you power on. No packs load. Use this when a pack stops the unit from starting; the disk mode still shows the folder `packs`, so you can delete or replace the file.

**Logs.** Every pack writes to TE's log (`/logs` on the unit, read over dev-mode MTP).

---

## 2. TUNE: pitch correction (tune.pack)

**shift + HELP** in any mode opens the TUNE page. Plain HELP or shift + HELP closes it. Since tune 29, on the tape screen while markers.pack is there, shift + HELP is markers' (HELP + shift + key clears a marker): open TUNE from any other screen.

| Knob | Turn | Click |
|---|---|---|
| 1st | **TUNE**, 15 steps, shown as "bypass" then 7 % to 100 %; shift + turn: **KEY** (chromatic, C-B major, C-B minor) | - |
| 2nd | **RETUNE**: smooth / hard | - |
| 3rd | **HARMONY**: off, 3rd up, 3rd down, double, thirds, triad, octaves, choir | **SNAP**: AUTO, SCALE, KEY |
| 4th | **BLEND**, 7 steps, shown as 0 % to 100 % (harmony level) | **MONITOR** on / off |

- **SNAP** here is where the target notes come from. Pick **KEY** to use the key you set. **AUTO** and **SCALE** read a chord pack that is no longer offered; without it every semitone counts. The page does not print AUTO / SCALE / KEY: its bottom line shows the result, a key's name or "chromatic". With no key set, a 3rd click leaves the line unchanged.
- The 1st and 2nd clicks do nothing on this page.
- **MONITOR** sends the tuned voice through the synth bus, so T3 and fx train play on it. It only works in synth mode, and it also turns TE's input on.
- It starts bypassed at power-on. Settings last for the session only.

**TUNE as an effect:** TUNE is also in TE's T3 lists. Its page shows these knobs, as TE's knobs move them. The bottom line then starts with "effect" and has no MONITOR (that belongs to the input).

---

## 3. recstart: sound starts the recording (recstart.pack)

Normally, with REC held and the tape stopped, TE starts recording on the first key. recstart lets **incoming sound**
start it too: good for an MPC, a drum machine or any gear on line in or USB.

1. Stop the tape and pick an audio track. Have a source on the input (recstart looks only at the input's level).
2. Set TE's **THRESHOLD** on the input screen (-24 to 0; -12 by default; the number x 2 is dBFS). recstart uses the
   same level, or its own (below).
3. Hold **REC**, or arm with **shift + REC** and let go. **WAITING: INPUT** and the level it waits for (TE -24: TE's THRESHOLD in dBFS; -36 dB: its own) show in the top right corner of the tape screen. A key still starts the take,
   as on TE's own with REC held, and armed too: on TE's own an armed take starts only on PLAY or a MIDI note (recstart 14).
4. The first sound over the threshold starts the take: recstart presses PLAY for you, once per wait. Armed, it starts at once too (no count-in), as with REC held, once shift is let go: TE takes PLAY with shift held as shift + PLAY, which runs the tape in reverse (recstart 15).

The flash goes when the take starts. While deck paints the tape screen, its header shows ARM and the input's level, and
the flash stays away.

Settings (shift + COM, T1, PACKS, RECSTART): **auto start** on / off (off: sound no longer starts a take; a key still starts an armed take, as with REC held) and **threshold**:
TE (the default: TE's THRESHOLD) or its own -60, -54, -48, -42, -36, -30 or -24 dBFS, quieter than TE's knob reaches.
The base keeps them; no files of its own.

---

## 4. vu: visualizers on the mixer (vu.pack and its looks)

vu paints the **master mix** (after the master effect, summed) on TE's mixer levels page. `vu.pack` is the host; each
look is a small pack of its own, so copy only the looks you want: SUNDOWN, SPECTRUM, CLASSIC, LCD,
VU, GOOD TIMES and SCOPE. With no look pack a tap says NO LOOKS.

| Pack | Look |
| --- | --- |
| `vu_sundown.pack` | **SUNDOWN**: a synthwave sunset over mirrored mountains made of the bands (in vu_spectrum until version 5) |
| `vu_spectrum.pack` | **SPECTRUM**: an LED analyser, 32 bands, falling peaks |
| `vu_classic.pack` | **CLASSIC**: 64 thin bars with peak caps, or the wave as dots or lines |
| `vu_lcd.pack` | **LCD**: a backlit dot-matrix panel with the tape, the BPM and 30 bars |
| `vu_meter.pack` | **VU**: two needle meters with PEAK lamps |
| `vu_goodtimes.pack` | **GOOD TIMES**: a feedback picture kicked by the beats, four presets |
| `vu_scope.pack` | **SCOPE**: the wave, a goniometer and a phase bar on phosphor screens |

| Where | Gesture | Does |
| --- | --- | --- |
| mixer, levels page up | **HELP** | a picker of the looks installed: the 1st knob moves, a click picks that look and shows it, HELP again closes |
| mixer, levels page up | **tap the mixer key** (let go within 0.3 s) | the picked look on / off (off: TE's mixer). Nothing picked yet: SUNDOWN, or the first look installed |
| mixer, levels page up | hold the mixer key | TE's (and 8 tracks') own: a hold is never a tap |
| on a look | **1st..4th turn** | TE's master EQ: LOW, MID, HIGH, ALL (the three together); one thin line at the bottom shows the values, gone 1.5 s after the last turn |
| on a look, punch keys on | hold a white key | that punch effect (needs punch 3): its name small at the top left, no strip; turning its knobs shows the thin line of its four values |
| on a look | **shift + a key** | markers' cue as on the tape screen: a press cues, twice jumps, held loops; the marker's name flashes (needs markers 94+) |
| on a look | knob click | TE's levels page for 1.5 s, then the look again |
| settings > packs > vu | **EQ knobs** (on) | off: the knobs stay TE's volumes on a look |
| settings > packs > vu | **classic** (bars; on a base with option words) | CLASSIC as bars, dots or lines; NOT INSTALLED without vu_classic |
| settings > packs > vu | **punch keys** (off) | on: the white keys hold punch's effects on a look (punch 3 or later) |
| settings > packs > vu | **look** (on a base with option words) | the picked look by name, from the looks installed |

**look** and **classic** appear in settings on bases with option words (Faust's stock base 54 and later). On older bases
those two rows don't show: HELP's picker picks the look and CLASSIC draws bars; everything else is the same. On / OFF and
the picked look are kept in `user/pf/vu/look.txt` and come back at the next start. **The mixer key's tap does not clash
with Faust's sidechain**, which uses shift + mixer.

TE's mixer still works: T1..T4, shift + T1..T4 (mutes), holding the mixer key, shift + a knob click. vu stands back for
TE's popups, any pack's page and the base's top page. With OFF you get TE's mixer (or lanes') as before. To drop a
look, delete its pack.

---

## 5. tape views: the tape screen

Packs for the tape screen, built to be taken in steps: **lanes** alone (waveforms, zoom, tall lanes, TE's look);
**+ markers + perform and punch** (sections, the PERFORM face, punch-in effects); **+ themes and theme_89mph** (the full
look). perform needs markers; themes and theme_89mph need each other. Everything
here is on the **tape screen** unless it says otherwise. Settings: shift + COM, the PACKS row, the pack.

### 5.1 lanes: waveforms, the height zoom and tall lanes (lanes.pack)

- **Waveform:** settings > PACKS > lanes > **waveform** on. Clips show their level a column, inside TE's clip bars (or
  in the look, with themes). Only what the tape has played since the switch is known; the rest is a dotted middle line
  until it plays. Kept per tape after that.
- **wave fill** on: with the tape stopped the rest of the tape is read in the background (about 80 s for 2 minutes of tape).
- **HELP + 4th turn:** 8 / 4 / 2 / 1 tracks; the page follows the selected track (TE's track keys scroll it). Flash:
  `LANES 8`, `LANES 5-8`, `LANE 6`.
- **tall lanes** (settings > PACKS > lanes, off at first; lanes 93, with markers since lanes 94, without the small deck since lanes 99): on TE's own tape screen TE's header stays, its
  ruler moves up under it and the lanes fill the screen below (8 tracks: about 15 px a lane instead of 5), with the
  waveform; TE's loop sign and speed per cent sit top right beside TE's input meter, TE's timecode stays in its place. HELP + 4th turn then runs tall 8 / 4 / 2 / 1,
  `TAPE` (TE's screen with its 8 rows), `TAPE 1-4` / `TAPE 5-8`. Off while a theme paints the tape screen. With markers.pack
  installed (markers 96) its flags hang above the moved ruler.
- Two clips touching on a track (a cut) keep TE's own colours, so the cut shows (lanes 101).
- Without markers, HELP + 2nd turn is lanes' own time zoom: 1 to 32 bars, doubling.
- On TE's own screen a clip narrower than about 8 px may show no waveform.

### 5.2 markers: sections on the tape (markers.pack)

Up to 16 markers a tape, one a keyboard key, kept in the tape.

- **Set:** HELP + a key, at the play-head, snapped to the beat. A key that has one is not moved (`A IS VERSE 5.1`);
  a beat that holds one is refused (`TAKEN: INTRO`). With 16 set: `MARKERS FULL`.
- **Name:** keep HELP held and turn the 1st knob: INTRO, VERSE, PRE, CHORUS, BRIDGE, BREAK, BUILD, DROP, SOLO, OUTRO, or
  a letter. HELP + 1st turn alone renames the section under the play-head.
- **Clear:** HELP + shift + key (`A CLEARED`). To move a marker: clear it, set it again.
- **Play:** shift + a marked key cues it (`A CUED`): the tape goes there when the section ends, without a gap; stopped,
  at once. Twice within 0.3 s: jump now. Held 0.5 s: loop that section (hold again inside it to release). From any
  screen: hold TAPE + the key.
- **Move:** HELP + left / right arrow: previous / next marker.
- **Zoom:** HELP + 2nd turn: each detent an eighth of an octave, 0.25 to 32 bars across (`VIEW 5.7 BARS`); from AUTO
  the first detent lands on 4 bars (in) or 8 (out). HELP + 2nd click: AUTO again (markers 99).
- **Mute pads** (markers 97, 98): with *pad lights* on, notes 44-51 (or program changes 9-16) on the pads' channel
  mute tracks 1-8; a pad is lit while its track plays (5-8 need 8 tracks). `user/pf/markers/pads.txt` sets the notes.
- **Arrange** (tape stopped, HELP held throughout): 3rd click picks the section, 3rd turn moves it, 3rd click commits.
  This moves audio on the tape; one TE undo takes it back. Try it on a copy of a tape first.

### 5.3 perform: the PERFORM face and the song (perform.pack, needs markers)

- **4th click** (no shift, no HELP): tape screen <-> PERFORM. Kept after a restart. With the theme off you get
  perform's plain face; with a look, the look draws it in full.
- The rows are the markers in tape order: name, bar, length. The playing part: a solid triangle, its bar filling up. The
  cued one: a hollow triangle and `IN bars.beats`. Played parts are dim.
- **The song:** up to 8 rows, each a section, played x1..x8, HOLD or SKIP, for its own length or a number of bars; an
  END row (STOP, LOOP, ON). While the face is PERFORM the song plays, on any screen; a tape nobody arranged plays as it lies.
  A cue (shift + key, a program change) still works: the song carries on from there.
- **EDIT:** hold HELP (HELP + 4th click keeps it; the 4th click or a HELP tap closes it).

| Gesture | Does |
| --- | --- |
| 1st turn / click | PICK a row / CUE it (twice quickly: now) |
| 2nd turn | MOVE the row |
| 3rd turn / click | TIMES: SKIP, x1..x8, HOLD (END: STOP, LOOP, ON) / X2 |
| 4th turn | BARS: a bar shorter / longer than the section |
| TE's undo / redo | each edit is one step of TE's undo |

### 5.4 punch: punch-in effects (punch.pack)

On the PERFORM face, hold one of the **14 white keys from the lowest F**: LP, HP, JET, CRUSH, GATE, RISE, DUB, VERB,
STUTR, GLITCH, DIVE, PUMP, ISO, SCRATCH. Up to 4 at once (a 5th shows FULL). While a key is held, the 1st..4th knobs set
its four values (1st where / time, 2nd character, 3rd shape, 4th depth; ISO: LOW, MID, HIGH, crossover); the last key
pressed owns them; kept per tape. **RELEASE** (punch 5): shift + the 4th knob while the key is held sets how long the
effect takes to go back to dry after you let go, 1/64 of a beat to 2 bars (the face says RELEASE). Program changes 25-32 / 57-62 hold, 49-56 / 65-70 release, while the face is up. The
effects go to the speaker and outputs, not to a tape recording. While EDIT is open the keys are not effects.

### 5.5 themes and its look (themes.pack + theme_89mph.pack)

- **A base with option words (Faust's stock base 54 and later):** settings > PACKS > themes > **theme**: off / 89MPH.
  **An older base (open-field 0.24, base 42):** no setting; the look is on whenever installed.
- A cut between two touching clips shows as a 2 px gap; TE's selected clip is marked (lit, framed in white). A cue counts down in whole bars, then beats (`IN 2 BARS`).
- TE's count-in shows in the look while it counts (`COUNT 3`).
- **89MPH:** segment readouts (the section's name, bar.beat, time), lamps PLAY / LOOP / CUE, a status line with the
  tape's speed while it plays and where the tape goes next (`STOP TO <section> <bar.beat>`: where a second STOP takes
  it), dot-matrix lanes; the PERFORM face as a head unit; and **TE's mixer** levels page in the same look
  (meters with held peaks, pan, volume, MUTE).
- The word at the right edge says what the 4th click does: `4TH: PERFORM` / `4TH: LANES`. A look steps back for TE's
  dialogs; engines and sequencers are never drawn over.

### 5.6 Bases: the theme setting and files per tape

- **No theme setting on a base without option words** (open-field 0.24 and older; Faust's stock base 54 has them): the
  look is on whenever a look pack is installed.
- **lanes' waveforms don't follow TE's tape copy and delete:** a copied tape fills its waveforms in again as it plays.
  markers, perform and punch keep their data inside the tape and follow on any base.
- With Faust's 8 tracks: the 89MPH mixer shows tracks 1-4 (muted tracks 5-8
  show muted in the lanes since lanes 104 / themes 19).

---

## 6. Notes

- **Where files live:** each pack keeps its files under `user/pf/<pack>/`, visible in disk mode.
