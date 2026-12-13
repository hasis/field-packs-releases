# miditracks

Any tape track can be a MIDI track: record notes against the tape and play them to the synth, the drum or MIDI out.
Part of **tape views 5.2**. Version 57. Needs nothing else. Works with seqbank 20 (the insert browser; from the seq 20 release), themes (notes
drawn in the lanes), [punch](../punch/README.md) (PUNCH lanes), seqx (note lengths in EDIT), cherd. Any track 1-4 can
be a MIDI track without 8 tracks; 8 tracks adds tracks 5-8 (with our 8 tracks 13 / 14 they follow the mixer's mutes).
Without lanes it draws its notes itself; without punch a PUNCH track is silent.

## Play (tape screen)

| Gesture | Does |
| --- | --- |
| **shift + 4th click** | the selected track AUDIO <-> MIDI (flash e.g. `T2 CH1 SYNTH`) |
| **REC held** on a MIDI track | record: play keys or send MIDI in. Playing without REC only auditions |
| **shift + 1st click** | the insert browser (needs seqbank): genres, slots, NOW / MIDI FILES. In it, **3rd knob** = MIDI channel, **4th knob** = output: **MIDI, SYNTH, DRUM, BOTH, PUNCH**. A click on a slot inserts it (tape stopped) |
| **shift + 2nd click** | insert the last pick again |
| **4th knob held + 3rd click** | the ROUTING page of the selected MIDI track: 1st knob CHANNEL (1-16), 2nd OUTPUT (MIDI, SYNTH, DRUM, BOTH, PUNCH), 3rd TO TRACK (off or an audio track, kept with the tape; its click is GO: that track is selected, the MIDI track plays on to the synth, so REC + PLAY records it there), 4th TRANSPOSE. HELP, T1-T4, the tape key or the same gesture close it |
| **3rd knob held + turn** (tape stopped) | TRANSPOSE the loop (or the bar under the play-head): a step of CHERD's scale a detent (no CHERD: semitones; shift too: semitones). One TE undo takes the hold back |
| **shift + 3rd click**, twice within 1.5 s | clear the whole MIDI track (tape stopped) |
| mute, LIFT / DROP, TE's undo | as on an audio track |
| PATTERN screen: **shift + 4th click** | EDIT: the MIDI track's bar in TE's grid; again: write it back; shift + 4th turn: next bar |

Without seqbank there is no browser: on a MIDI track, shift + 1st / 2nd turn set its channel / output.

**PUNCH** (output): the track's notes hold punch's effects while the tape plays (the note = the effect's key). Hold REC on
a PUNCH track and the knobs you turn on a held effect are recorded too; they move again as the tape plays. Has passed
the computer tests only so far.

## Files on the unit

`user/pf/miditracks/tape<N>.mtk`, one a tape. **These files do not follow TE's tape copy and delete** (open-field
PR #55, files per tape, was closed): the base does not copy or remove them. miditracks catches a copy itself
when the original tape has been loaded once with miditracks installed (a tape copied before that starts empty), and a
deleted tape's file stays on the unit until a new tape takes that number (it starts empty). With Faust's 8 tracks a MIDI track on
5-8 can't be muted.
