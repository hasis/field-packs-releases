# Changelog

**Withdrawn 2026-12-31:** CHERD, lilith, wagons (with BEIGNET), usage, seqbank and every beta (BTLS, Chief of Staff, seqslots, SMPL,
snap, SPOOL, ZOHAR). The entries below keep their history; the files are no longer here.

**Old releases removed 2027-01-02:** only the newest release of each set is kept. The newest version of every pack is in `packs/`.

## tape views 10, 2026-12-31

`tape-views-10.zip`: **lanes 129** and **themes 43**; the other packs are tape views 9's files. Built with open-field's
stock tools (base 88).

- Full tapes scroll smoothly. With eight tracks full of clips, 89MPH and TALL used to drop to half the frames while playing.
- The screen no longer freezes for up to a second while drum samples load.
- 89MPH and DECK: the thin strip of clip colour under the last track is gone.
- MIDITRACKS and the CONSOLE look are retired and no longer in the zip.

## tape views 9, 2026-12-27

`tape-views-9.zip`: **themes 42** and **theme_89mph 17**; the other packs are tape views 8's files. Built with open-field's
stock tools (base 88).

- 89MPH: the waveforms no longer flicker while the tape rolls ([#1](https://github.com/hasis/field-packs-releases/issues/1)).
- 89MPH: the TRK box under the BPM is gone.

## tape views 8, 2026-12-25

`tape-views-8.zip`: **lanes 126**, **markers 131**, **miditracks 76**, **perform 15**, **punch 10**, **themes 41**,
**theme_89mph 16** and theme_console 11 (not changed). Built with open-field's stock tools (base 88).

- MIDI tracks take a count-in: shift + REC, then PLAY.
- SPLIT cuts a MIDI clip, LIFT takes just that piece, and the cut shows.
- A copied tape keeps its MIDI notes.
- DECK shows the real tempo when the tape speed changes, by [@atticusmas](https://github.com/atticusmas).
- PERFORM: the song is the tape's markers, each once. COPY, OUT and ADD are gone; SKIP leaves a part out.
- Tape chords on the tape screen, with the CHERD 163 beta.

## usage 13, 2026-12-24

`usage-13.zip`: **usage 13**, built with open-field's stock tools. MINUTES now counts only the time sound or notes went
through a pack. An open page no longer counts. The new minutes start from 0; the older counts stay in `usage.txt`.

## usage 12, 2026-12-16

The first usage release, `usage-12.zip`: **usage 12** (`usage.pack`), built with open-field's stock tools (the file my
unit runs). A page in settings (PACKS > USAGE) lists the packs on the unit by the minutes you used them; HELP on the
page shows what each column means. The counts are kept in the folder `usage` (`usage.txt`); nothing about the music is
kept. On a base that exports `op1f_usage_of` (base 81 or later of my own base) the page also shows each pack's sound,
screen and memory cost and sorts by it; on Faust's stock base it shows minutes and starts, and the foot says NEEDS BASE
81+. Packs played only by hotkeys or tape hooks cannot be counted: their minutes show a dash, which means "not counted".

## tape views 7, 2026-12-14

`tape-views-7.zip`: **themes 36**, **lanes 117**, **markers 114** and **miditracks 58**; perform 11, punch 8, theme_89mph 14
and theme_console 11 are tape views 6's files. Built with open-field's stock tools (base 65).

- **89MPH cheaper while the tape plays** (themes 35, [#53](https://github.com/hasis/field-packs/issues/53)): the
  header's time and bar.beat are drawn field by field, not as whole strips. On my unit 89MPH playing went from ~2.93 M
  cycles a frame to ~2.08 M (themes' frame 6.0 ms to 5.2 ms). This works on any base.
- **The busy rule** (lanes 117, markers 114, miditracks 58, themes 36, #53): the packs say when a flash is up (the
  zoom's word, a marker's flash, miditracks' words, the record level), so a held screen never freezes it. Stopped, with
  the hold, 89MPH costs 0.73 ms a frame on my unit. **The stopped hold and the busy call need a base with
  `op1f_screen_hold` / `op1f_screen_busy`, which are not in Faust's base yet** (they will be offered upstream). On
  today's bases the packs draw as before. A pack that never makes the call can leave its flash on the held screen for
  up to ~2 s.

Seen on my unit: all tape tests pass with these four packs. themes 36 and markers 114 are the unit's files byte for
byte; lanes 117 and miditracks 58 are the same code as the unit's (built with my base's tools, which add one ask the
stock base does not know).

Upgrade: copy `lanes.pack`, `markers.pack`, `miditracks.pack` and `themes.pack` over the old ones.

## tape views 6, 2026-12-14

`tape-views-6.zip`: **lanes 116** and **themes 34**; markers 113, perform 11, punch 8, theme_89mph 14, theme_console 11
and miditracks 57 are tape views 5.2's files. Built with open-field's stock tools (base 65).

- **Tall lanes cheaper to draw** (lanes 116, [#53](https://github.com/hasis/field-packs/issues/53)): a column is drawn
  only where it changes, the header's input meter is redrawn only when it moves, the SNAP word is found once. Emulator,
  tall lanes, 8 tracks, a full tape: 2.15 M cycles a frame to 1.84 M. The picture is the same.
- **No blank waveforms after an undo** (lanes 115, [#63](https://github.com/hasis/field-packs/issues/63)): on TE's own
  tape view the waveforms no longer vanish for a moment after TE's UNDO popup.
- **89MPH: the stopped screen held** (themes 34, #53): with the tape stopped and no key or knob touched for 2 s, themes
  asks the base to leave TE's tape screen as it stands. On my unit (base 76h with the hold) 89MPH stopped went from
  1.38 M cycles a frame to ~0.17 M. **This needs a base with `op1f_screen_hold`, which is not in Faust's base yet** (it
  will be offered upstream). On today's bases themes 34 draws as themes 32 did.
- **Fewer columns redrawn while the tape scrolls** (themes 34): the play-head is a layer over the kept picture, so a
  scrolled frame draws fewer columns again. Emulator, full tape playing: themes' draw 1.43 M to 1.24 M a frame. The
  frames are the same as themes 32's.

Seen on my unit: all tape tests pass with lanes 116 and themes 34, the undo leaves no blank waveform. themes 34 is the
unit's file byte for byte; lanes 116 is the same code as the unit's (built with my base's tools, which add one ask the
stock base does not know).

Upgrade: copy `lanes.pack` and `themes.pack` over the old ones.

## tape views 5.2, 2026-12-13

`tape-views-5.2.zip`: **miditracks 57**; lanes 114, markers 113, themes 32, perform 11, punch 8, theme_89mph 14 and
theme_console 11 are tape views 5's files. Built with open-field's stock tools (base 65).

- **The ROUTING page** (miditracks 57, [#42](https://github.com/hasis/field-packs/issues/42)): on the tape screen, a
  MIDI track selected, hold the 4th knob pressed and press the 3rd. The page shows where the track goes (`T6 > SYNTH >
  T7`) and a knob for each setting: 1st CHANNEL (1-16), 2nd OUTPUT (MIDI, SYNTH, DRUM, BOTH, PUNCH: PUNCH is no longer
  behind the insert browser), 3rd TO TRACK (off or an audio track, kept with the tape), 4th TRANSPOSE (as the 3rd
  knob's hold; one TE undo takes a visit back). The 3rd knob's click is GO: the page closes and that track is
  selected; the MIDI track plays on to the synth, so you hear it there and REC + PLAY records it onto that track. HELP,
  T1-T4, the tape key or the same gesture close it. GO only selects the track: hearing or recording on another track
  while the MIDI track stays selected is not built. The insert browser still sets channel and output too.

Seen on my unit (the same code, built with my base's tools): the page opens, its knobs and GO work.

Upgrade: copy `miditracks.pack` over the old one. Going back to miditracks 56 or older resets the settings of a MIDI
track that has a TO TRACK, its mute included.

## seq 20, 2026-12-13 (withdrawn 2026-12-29)

The first seq release, `seq-20.zip`, named after seqbank's version: **seqx 6** and **seqbank 20**, with seqbank's six
banks (`seqbank/*.sqb`, copied into the unit's folder `seqbank`, drive mode `user/pf/seqbank/`). Built with
open-field's stock tools; both packs are the files my unit runs.

- **seqx 6** (`seqx.pack`): probability (100 / 75 / 50 / 25 %), ratchet (1 to 4 hits) and note length (1 to 16 steps)
  for each note of TE's PATTERN sequencer, synth and drum. Hold a note's key on the cursor's step and turn the 2nd, 3rd
  or 4th knob; a lane under TE's grid shows the key's steps. Saved in `user/pf/seqx/seqx.bin`. **CHERD CHORDS**
  (settings > packs > seqx, **on** at first): with CHERD a synth step plays CHERD's chord, and CHERD's chain can become
  the PATTERN.
- **seqbank 20** (`seqbank.pack`): HELP on PATTERN, ENDLESS or FINGER opens a bank of 8 genres of 16 patterns; turning
  loads a slot as TE plays, click keeps it, shift + click saves yours. FINGER has 9 groups: 7 genres, **JAZZ** (ride,
  brushes, waltz, la pompe, bebop, bossa, samba ...) and **YOURS** (16 empty slots for your own). New FINGER banks:
  my own patterns, TE's play mode JOIN (its factory value), every key 4 / 8 / 16 / 32 steps with the downbeat on step
  1. The bank file's version 2 names its groups; seqbank 20 reads the old version 1 banks too, seqbank 19 refuses the
  new FINGER banks (update the pack). Synth patterns land in CHERD's key; seqx's extras come back with a slot. No slot
  names a song, an artist, a person or a label.

If you saved patterns of your own into a bank, copy the unit's `.sqb` files to your computer before you copy the new
banks over them.

## tape views 5.1, 2026-12-12

`tape-views-5.1.zip`: **miditracks 56**, a hotfix; lanes 114, markers 113, themes 32, perform 11, punch 8, theme_89mph
14 and theme_console 11 are tape views 5's files. Built with open-field's stock tools (base 65).

- **MIDI tracks on the stock base** (miditracks 56): miditracks 55 asked the base for its working memory as the 4th
  of its asks, but the stock tools leave one ask out (files per tape), so there the memory is the 3rd and the pack never
  had it: no MIDI tracks, and shift + the 4th click did nothing. It now finds the memory by its kind. Reported by
  [@dzwerg](https://github.com/dzwerg) in [open-field#279](https://github.com/LaP0573/open-field/issues/279).

Seen on a unit: miditracks 55 from tape views 5 makes no MIDI track; this file, the same unit, does.

Upgrade: copy `miditracks.pack` over the old one.

## tape views 5, 2026-12-11

`tape-views-5.zip`: **lanes 114**, **markers 113**, **themes 32**; perform 11, punch 8, theme_89mph 14, theme_console 11
and miditracks 55 are tape views 4's files. All built with open-field's stock tools (base 65); markers 113 and themes
32 are byte for byte the files on my unit. Since tape views 4:

- **Tape automation's level page in the looks** (themes 32): with Faust's tape automation 13, holding TAPE on the
  tape screen shows its level page drawn in 89MPH or CONSOLE, under the look's own header.
- **Nothing painted over tape automation's page** (lanes 114, markers 112): lanes' waveforms and markers' flags step
  aside while the page is up.
- **A hold inside a longer loop** (markers 113): when the loop playing spans several sections, holding one of them
  loops that section. Before, it said UNLOOP and the tape ran on.

Seen on a unit: themes 32's page (the tape automation play test), markers 113's hold inside a longer loop (it cues the
section, lands and loops it), lanes 114 and markers 113 running in my set.

Upgrade: copy `lanes.pack`, `markers.pack` and `themes.pack` over the old ones.

## fx 1.6, 2026-12-11

`fx-1.6.zip`: **wagons 24** and TUNE 30 (fx 1.5.1's file). Both built with open-field's stock tools (base 65); wagons 24
is byte for byte the file on my unit. wagons 24's pages are by [@atticusmas](https://github.com/atticusmas):

- **TE's effect-page layout:** each effect's picture in the middle, the four values in the corners in the knobs'
  colours (blue, ochre, grey, orange), numbers 0 to 99 in TE's letters; BOOST's MIX is TE's ten-bar column.
- **Switched off**, the page dims under TE's own FX OFF, as TE's effects do.
- **BEIGNET's presets list** looks like TE's effect list; the second click on a preset asks `replace?`.
- **Knobs that pick a setting move one setting a detent:** JUNEAUX's MODE, GATE's PATTERN, FREEZE's PITCH (a semitone)
  and FOLLOW, ROTARY's SPEED. FREEZE's FOLLOW took 24 to 51 detents to flip before.
- **The sound is wagons 23's**, and the pages take less time to draw.

Upgrade: copy the new `wagons.pack` over the old one.

## tape views 4, 2026-12-10

`tape-views-4.zip`: lanes 113 (tape views 3's), **markers 111**, **perform 11**, punch 8 (tape views 2's),
**themes 31** with **theme_89mph 14** and theme_console 11 (tape views 3's), **miditracks 55**. All built with
open-field's stock tools (base 65). Beside the zip, **vu 39** as one file, `packs/vu.pack` (its looks are unchanged).
Since tape views 3:

- **Markers at the play-head in FREE tempo** (markers 111): with the tape's tempo mode FREE, HELP + a key puts the
  marker exactly where the play-head is. In the synced modes it snaps to the beat as before. Tapes marked by either
  version open in the other.
- **The record level on the looks** (themes 29 and 30): the level set with the orange knob on the tape screen shows
  as an orange cap on the input meter in 89MPH and CONSOLE, and as a number (0 to 100) while the knob turns and for a
  moment after.
- **89MPH reads better** (theme_89mph 14): clips outside the section that is playing were faint green dots; they are
  about two thirds brighter. The orange section and the selected clip are as before.
- **TAPE held belongs to tape automation** (themes 31, perform 11, miditracks 55): with Faust's tape automation
  installed, holding TAPE leaves the screen to its level page and the 4th knob's click to it; these packs stop
  painting and stop taking that click while TAPE is down.
- **VU gets its audio beside fx train and punch** (themes 31, vu 39): the two packs' sound stages declare 10,000
  cycles each (20,000 and 24,000 before; they use about 8,500 at most). On a stock base that is the difference between
  VU showing NO AUDIO TAP and VU working when fx train and punch are installed too. vu 39 also holds vu 38's EQ turns
  recorded and played with a PUNCH track.

Seen on a unit: themes 30's cap and number, theme_89mph 14, themes 31 and vu 39 with the tape playing (no block over
the new figures), TAPE held with tape automation. Not seen on a unit: markers 111 in FREE tempo (the emulator and
computer tests).

Upgrade: copy the new files over the old ones.

## tape views 3, 2026-12-09

`tape-views-3.zip`: **lanes 113**, **markers 110**, **perform 10**, punch 8 (tape views 2's), **themes 28** with
**theme_89mph 13** and **theme_console 11**, miditracks 54 (tape views 2's). All built with open-field's stock tools
(base 65). Since tape views 2:

- **DECK, a second look for tall lanes** (lanes 110 to 112, by @atticusmas): settings > PACKS > lanes > **look**. A
  header in TE's own letters (tape, timecode, bar and beat, tempo, section, loop, what comes next), 4 or 8 numbered
  lanes with waveforms, no reels. Tall lanes also on the stock 4-track screen.
- **Track names** (markers 104, lanes 107, themes 21): HELP + the 3rd turn names the selected track (DRM, BAS, GTR,
  KEY, PAD ...), kept in the tape, shown on TE's screen and in both looks.
- **The song on the PERFORM face** (perform 7 to 10, markers 107 and 108, themes 25 to 27): the timer is the song's
  playtime; one hit on another part queues it, a second makes it next, and nothing jumps in the middle of a section;
  the song is kept in its tape now (before, it was lost at a restart).
- **lanes on TE's screen** (109): no `INPUT OFF` words, the input meter greyed instead; `SNAP 1/16` small by the
  timecode; lanes' words in the Field's own font.
- **A new empty tape starts with TE's loop off** (markers 109).
- **With Faust's current packs** (lanes 113, markers 110, themes 28): the lanes and both looks tell the base where
  their rows are, so tape automation's marks land on them (base 55 on); the waveforms and flags of tracks 5-8 work
  with 8 tracks 17 and later.

Not seen on a unit: tape automation's marks over the lanes (emulator only); the waveforms of tracks 5-8 with 8 tracks
17 on (computer tests only).

Upgrade: copy the new files over the old ones. Files kept per tape (lanes' waveforms, miditracks' notes) still don't
follow TE's tape copy and delete; DECK's own files do.

## recstart 15, 2026-12-05

`recstart-15.zip`: **recstart 15**, built with open-field's stock tools. Since recstart 13, both by @atticusmas:

- 14: **armed is REC held.** Arm with shift + REC and let go, and the first key starts the take, as with REC held (on
  TE's own an armed take starts only on PLAY or a MIDI note). Sound starts an armed take at once too, with no count-in.
  The key start does not ask auto start: with auto start off, an armed take still starts on a key.
- 15: **never backward.** With the input already loud at shift + REC, the take could start while shift was still
  down, and TE took that as shift + PLAY: it recorded in reverse. Now the sound's start waits until shift is let go.

Upgrade: copy `recstart.pack` over the old one. Its settings stay.

## engines 3, 2026-12-05

`engines-3.zip`: lilith 16 (engines 2's file), **clarinet 23** and **boarder 33**. Built with open-field's stock tools
(bases 37 to 56 build the same bytes); the three files are the ones my unit runs. The clarinet and boarder now need
**base 37 or later** (open-field 0.19: they keep their page's picture between frames); an older base leaves them out.

- **clarinet** (since 16): every note at one level, where the low register sat 15 to 20 dB under the high one (17); as
  loud as TE's own engines, under a limiter that looks ahead (19, and 2.6 dB more in 23); a slur costs less (20); a new face, the instrument rising across the page, alive with what it plays, over TE's
  knob row (21); Eb, Ab, Bb in the note names (22).
- **boarder** (since 22): the bend (shift + arrow) no longer clicks and crackles: a held key ignores it, as a tonewheel
  does (24; reported by @Vestax222, issue #1); the same sound at about two thirds of the cycles (25); a new face, the
  pianist at a theatre console whose pipes glow, over TE's knob row (26 to 29); the page repaints only what changed
  (30); 7.5 dB louder, to sit with TE's own engines (31), with no crackle on full registrations (33). With a CHERD
  later than CHERD 57 its chord shows in a box on the face (32).

Upgrade: copy `clarinet.pack` and `boarder.pack` over the old ones; saved sounds keep working. The clarinet's five sounds
have a higher volume (18): delete the folder `user/synth_presets/clarinet/` before you restart to get them.

## tape views 2, 2026-12-04

`tape-views-2.zip`: **lanes 106**, **markers 99**, perform 6 (tape views 1's file), **punch 8**, **themes 20** with
**theme_89mph 9** and **theme_console 9**, **miditracks 54**. All eight built with open-field's stock tools; on Faust's
stock base 54 the theme setting shows (settings > PACKS > themes > **theme**). Since tape views 1:

- **The time zoom** (markers 99, with lanes 106, themes 20, miditracks 54): HELP + 2nd turn moves by an eighth of an
  octave a detent, 0.25 to 32 bars, flashed as `VIEW 5.7 BARS`; HELP + the 2nd knob's click is AUTO again.
- **lanes:** tall lanes without the small deck: TE's loop sign, speed and input meter top right, the timecode in TE's
  place (99); touching clips keep TE's own colours and a cut shows (101); a faster tape screen (102, 103); the MIC word
  the right way round, tracks 5-8 muted with Faust's 8 tracks (104); a stale waveform mends itself (105).
- **themes and the looks:** the 89MPH timer no longer lags while recording (13, 14); TE's loop and the tape's speed in
  89MPH, the second STOP explained (`STOP TO ...`, 15); RELEASE named on the face (16); the countdown in bars then
  beats, the speed in the status line (17, 18); a cut as a 2 px gap, the selected clip shown, the MIC word fixed, tracks
  5-8 muted (19). theme_89mph 9 and theme_console 9 go with themes 19 and later.
- **punch:** DUB no longer goes silent on a long hold with WET low (4); **RELEASE**: shift + the 4th knob while a key is
  held sets how long that effect takes to go back to dry (5); knob moves recorded into PUNCH lanes (6); the face says
  RELEASE while it is turned (7); the knob values kept with the tape under a name of punch's own (8): values a tape
  holds from before carry over.
- **markers:** 8 mute pads over MIDI, by note or by program change (97, 98).
- **miditracks:** TRANSPOSE a section (3rd knob held + turn, 49); knob automation in a PUNCH lane (51, 52); a selected
  MIDI track is heard (53).

Upgrade: copy the new files over the old ones. Files kept per tape (lanes' waveforms, miditracks' notes) still don't
follow TE's tape copy and delete.

## fx 1.5.1, 2026-12-02

TUNE 30: MONITOR switched the input the wrong way round (a live input went off, an off input stayed off). Fixed.
wagons 23 is fx 1.5's file.

## fx 1.5, 2026-12-02

**wagons 23** and TUNE 29 (fx 1.3's file); **snowtrain is retired**: delete `snowtrain.pack`. The effects ride Faust's
fx train (the wagons pack's effects on its wagons) and the T3 effect list of each sound and the master. In wagons since
fx 1.4's 18:

- 19: TAPE's soft clip costs less.
- 20: the effect pages are made the first time each is shown: a faster start and less memory for the session.
- 21: BEIGNET's page no longer stays blank (issue #54).
- 22: BEIGNET at under half the cycles, the same sound bit for bit.
- 23: GATE at a quarter of the cycles, the same sound bit for bit (on the unit: about 3,000 cycles a block, 8,900 at
  most; wagons 22 took 13,800 / 27,800). BOOST declares 36,000 cycles (was 30,000).

Upgrade: copy `wagons.pack` over the old one.

## fx 1.4, 2026-11-27

A hotfix: **snowtrain 24**. Changing a tape track's wagon (for example a delay to another effect, or to none) could buzz
loudly and restart or freeze the unit; every snowtrain since 10 had it, fx 1.3's snowtrain 20 too. A wagon's effect now
runs only on its own values, and a new effect's values are in place before it starts. Also in snowtrain 24 (from 21 and
22): a pack engine past the 32nd pack file shows its name on the locomotive (loader N2), and on a track's train T1..T4
step to track 1..4's (the shown track's key again: 5..8); a track's train opened with keys held stays up. wagons 18 and
TUNE 29 are fx 1.3's files. Upgrade: copy `snowtrain.pack` over the old one.

## vu 36, 2026-11-27

`vu-36.zip`: only `vu.pack` is new (34 -> 36; vu 35 was never released), the looks are vu 34's files. **HELP** on the
mixer's levels page opens a picker of the looks installed (1st knob moves, a click picks, HELP closes; shift + HELP
stays TUNE's). A **tap of the mixer key** now turns the picked look on and off (OFF = TE's own mixer) instead of
stepping through the looks. Nothing picked yet: SUNDOWN or the first look installed; the picked look's pack removed:
the first look installed. On / OFF and the pick come back at the next start (`user/pf/vu/look.txt`, every base); on a
base with option words, settings > packs > vu > look is the picked look. Upgrade: copy `vu.pack` over the old one.

## tape views 1, 2026-11-27

The tape screen, in `tape-views-1.zip`: **lanes 98** (waveforms, a height zoom and, new, **tall lanes** on TE's own
tape screen: settings > PACKS > lanes, off at first; TE's deck small in the centre, the timecode top right; with markers too), **markers 96** (markers: set, name, cue, jump,
loop, move; a new tape no longer takes an old tape's markers; over tall lanes its flags hang above the moved ruler), **perform 6** (the PERFORM face and the song arranger), **punch 3** (14
punch-in effects on the white keys), **themes 11** with the looks **theme_89mph 5** (89MPH) and **theme_console 6**
(CONSOLE; TE's count-in shows in the look), **miditracks 47** (MIDI tracks on the tape, outputs MIDI / SYNTH / DRUM /
BOTH / PUNCH; CHERD's chains onto a MIDI track). On open-field's stock base there is no theme setting (the look
installed is on) and the files kept per tape don't follow TE's copy and delete. Replaces the pre-release
lanes-87-experimental.

## vu 34, 2026-11-26

The first vu release: the mixer's visualizers, in `vu-34.zip`, named after `vu.pack`'s version. **vu 34** (`vu.pack`) is
the host; each look is its own pack. Core: **vu_sundown 1** (SUNDOWN, a synthwave sunset over mirrored mountains made of
the bands), **vu_spectrum 6** (SPECTRUM), **vu_classic 4**, **vu_lcd 5**, **vu_meter 4** (VU). Optional: **vu_console 4**
(CONSOLE, a retro sci-fi computer panel), **vu_bella 10** (BELLA), **vu_andy 8** (ANDY), **vu_goodtimes 3** (GOOD TIMES)
and **vu_scope 3** (SCOPE). Tap the mixer key on the levels page for the next look; the
knobs on a look turn TE's master EQ. With punch 3+ the white keys hold punch's effects on a look: no strip while held,
one thin line while its knobs turn. With markers 94+, shift + a key on a look cues a marker. Settings under settings >
packs > vu: EQ knobs (on), punch keys (off), and on bases with option words look (by name) and classic (bars / dots /
lines); on other bases those two rows don't show and the tap changes the look (`user/pf/vu/look.txt` keeps it).
Pick the one or two looks you like and copy just those plus vu.pack; the zip has all ten to choose from.

## engines 2, 2026-11-26

The first engines release, `engines-2.zip`: **lilith 16**, **clarinet 16** and **boarder 22**, synth engines in the
unit's engine list, **native**: they render in the unit's own voices through open-field's engine interface. TE's T3
effect, snowtrain and fx train apply to them directly (synthbus is no longer needed: delete `synthbus.pack` if you have
it); TE's velocity changes lilith's loudness; TE's pitch bend and glide reach the clarinet, hole by hole. The engines sit
at TE's engine level; the clarinet's and boarder's sounds have a raised volume (sounds an earlier version wrote into
`user/synth_presets/<engine>/` stay: delete that folder to get the new ones). Saved sounds keep working.

## CHERD 57 and recstart 13, 2026-11-26

**CHERD 57** (`cherd-57.zip`, cherd.pack 57; named after the pack's version, as CHERD 37 was). Since CHERD 37: **NEXT**
(the likeliest next chords by name under the chord, ranked on the key picture), fakebook spelling, every held flavor
combination named and sounded, **LOCK** (HELP held + a flavor key; LOCK / UNLOCK flashes on the top line), HELP on
CHERD's page is CHERD's alone, OCT shown under the 4th knob, about 60 KB less room. Chains are not in this release.

**recstart 13** (`recstart-13.zip`), a new pack: with REC held on a stopped tape, the first sound over the input
threshold starts the take. WAITING: INPUT flash with the level; settings > PACKS > RECSTART: auto start, threshold (TE
or -60 to -24 dBFS).

## fx 1.1 and CHERD 37, 2026-11-24

**fx 1.1:** snowtrain 17, wagons 13, beignet 2 (the fx 1.0 files, byte for byte) and **TUNE 28**, whose file is now
`tune.pack` (formerly autotune.pack). The page, the effect `tune` and its sound are the same; sounds that use the
effect keep it. **Upgrading:** delete `autotune.pack` from the unit's `packs` folder when you copy `tune.pack`; with
both there the loader runs the earlier file by name (`autotune.pack`) and leaves `tune.pack` out. TUNE keeps no files
and no settings, so nothing resets.

**CHERD 37** is its own release (it was the optional partner in fx 1.0): `cherd-37.zip` with cherd.pack 37 (the same
file as in fx 1.0), the CHERD manual, LICENSE, NOTICE, THIRD-PARTY, OFL.txt (Field Sans) and SHA256SUMS. GATE, FREEZE
and TUNE still follow its chord when it is installed.

## fx 1.0, 2026-11-24

The first release: snowtrain 17, wagons 13, beignet 2, TUNE 27, and cherd 37 as their optional partner.

- **snowtrain 17:** graceful on Faust's stock base (a new rack record only once the knob rests; NO MEMORY less often,
  a restart clears it), tape track trains hidden where stock 8 tracks would leave them silent.
- **wagons 13:** GATE lighter (30000 cycles declared), TAPE declares 84000.
- **beignet 2:** presets page, FX OFF / FX ON flash.
- **TUNE 27:** the page titled TUNE.
- **cherd 37:** settings follow the tape; the chord font is Field Sans (from Petaluma Script, OFL), inside the pack.
