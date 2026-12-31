# markers

Markers on the tape: set, name, cue, jump, loop and move sections. Part of **tape views 10**. Version 131. Needs nothing
else; [perform](../perform/README.md) needs it. With lanes' tall lanes the flags hang above the moved ruler;
without lanes or themes they sit in TE's own layout; without
punch, program changes go on to TE; without 8 tracks a move carries tracks 1-4.

| On TE's tape screen (with lanes) | In the 89MPH look |
| --- | --- |
| ![Markers' flags DROP and PRE over TE's tape screen, the loop between them](markers-tape.png) | ![Markers in 89MPH: the part playing, the loop, the flags](89mph-tape.png) |

Up to 16 markers a tape, one a keyboard key, kept inside the tape itself. On the tape screen:

| Gesture | Does |
| --- | --- |
| **HELP + a key** | set that key's marker at the play-head, on the beat |
| keep HELP held, turn the **1st knob** | name it: INTRO, VERSE, PRE, CHORUS, BRIDGE, BREAK, BUILD, DROP, SOLO, OUTRO, or a letter |
| **HELP + shift + key** | clear it |
| **shift + a marked key** | cue it: the tape goes there when the current section ends |
| the same twice quickly | jump now |
| shift + marked key **held 0.5 s** | loop that section (hold again inside that loop: release; inside a longer loop it loops this section) |
| **HELP + left / right arrow** | previous / next marker |
| **HELP + 2nd turn** | time zoom: a detent moves the view by an eighth of an octave, 0.25 to 32 bars across (flash `VIEW 5.7 BARS`) |
| **HELP + 2nd click** | the time zoom back to AUTO |
| HELP held: **3rd click, 3rd turn, 3rd click** | arrange: pick a section, move it, commit (tape stopped). One TE undo takes it back |
| any screen: **TAPE held + marked key** | the same cue |

A key that already has a marker is not moved: clear it, then set it. **Arrange moves audio on the tape**: try it on a
copy of a tape first. The markers live in TE's own tape file, so TE's tape copy and delete carry them on any base.

**Mute pads:** with the pad lights on (settings > PACKS > markers > *pad lights*), 8 more pads of a controller mute
tracks 1-8 (notes 44-51 on the pads' channel, or program changes 9-16); a pad is lit while its track plays. Tracks 5-8
need 8 tracks. `user/pf/markers/pads.txt` changes the notes and the channel.
