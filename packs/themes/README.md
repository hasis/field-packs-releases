# themes

Draws the tape screen, the PERFORM face and TE's mixer levels page in a look. Part of **tape views 10**.

Version 43, OS 1.7.3 (the +0 and +1 releases both work), open-field. **Needs a look pack**: [theme_89mph](../theme_89mph/README.md) and / or
[theme_console](../theme_console/README.md). themes alone has no look of its own: with no look on, every screen is TE's. Without lanes a look has no waveform and
no height zoom; without markers no flags, sections or cue; without perform no PERFORM face.

| 89MPH | CONSOLE |
| --- | --- |
| ![The tape screen in 89MPH](89mph-tape.png) | ![The tape screen in CONSOLE](console-tape.png) |
| ![The PERFORM face in 89MPH](89mph-perform.png) | ![The PERFORM face in CONSOLE](console-perform.png) |

## Choosing a look

- **On a base with option words (Faust's stock base 54 and later):** settings > PACKS > themes > **theme**: off, or one
  of the looks installed (89MPH, CONSOLE). Off = TE's own tape screen (with lanes' waveform, zoom and tall lanes).
- **On an older base (open-field 0.24, base 42, and older):** there is **no theme setting** (that base does not show
  settings with words). The look is **on whenever installed**: the look packs you install decide it. Install **one**
  look pack only; to go back to TE's screen, remove themes.pack (or the look).

## What a look draws

- The **tape screen**: header (time, bar.beat, transport, tempo, the selected track), marker flags, ruler, loop, 8 lanes
  with clips, MIDI notes (lanes adds the waveform and the height zoom). A cut between two touching clips shows as a
  2 px gap; TE's selected clip (the one TE draws red) is marked. Muted tracks 5-8 show muted with 8 tracks.
- A cue's countdown in whole bars, then the last bar's beats (`IN 2 BARS`, `IN 3 BEATS`).
- A PUNCH lane's recorded knob moves as a thin stepped line in the effect's block; the face names RELEASE while it is
  turned.
- The **PERFORM face** (with perform): the parts as a set list, the song, EDIT, the punch-in strip.
- **Tape automation's level page** (themes 32, with Faust's tape automation 13 or later): while TAPE is held, the look
  keeps its header and draws the selected track's levels and fades in its own style.
- **TE's mixer** levels page in the 89MPH look (CONSOLE leaves the mixer TE's).
- TE's count-in while it counts (`COUNT 3`), in the look's own letters.
- It steps back for TE's dialogs and menus; engines, sequencers and CHERD are never drawn over.

The word at the right edge says what the 4th knob's click does: `4TH: PERFORM` on the tape screen, `4TH: LANES` on the face.

## Known limits

- A look costs more processor time than TE's screen; 89MPH the most. If the unit feels slow, try CONSOLE or off.
- **The stopped screen held** (themes 34): with the tape stopped and no key or knob touched for 2 s, themes asks the base
  to leave TE's tape screen as it stands (89MPH stopped: 1.38 M cycles a frame to ~0.17 M on my unit). This needs a
  base with `op1f_screen_hold`, which is not in Faust's base yet (it will be offered upstream); on today's bases it
  draws as themes 32 did. On such a base 89MPH stopped costs 0.73 ms a frame on my unit (themes 36).
- **The busy rule** (themes 36 with lanes 117, markers 114, miditracks 58): the packs say when a flash is up (the zoom's
  word, a marker's flash, miditracks' words, the record level), so a held screen never freezes it. This needs a base
  with `op1f_screen_busy`, also not in Faust's base yet; on today's bases the packs draw as before. A pack that never
  makes the call can leave its flash on the held screen for up to ~2 s.
- The 89MPH mixer shows tracks 5-8 (hold the mixer key) only with an 8 tracks that hands over their levels (our 8
  tracks 13, not public yet); otherwise tracks 1-4.
