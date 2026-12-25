# CHERD manual

**Chords from a key, a scale and a genre, on the OP-1 Field.** cherd.pack 163, for OP-1 Field OS 1.7.3 (the +0 and +1 releases both work) with Faust's
[open-field](https://github.com/LaP0573/open-field) installed.

Press one key and a whole chord plays. The left hand picks what kind of chord, the right hand picks the root. CHERD
knows the key and the scale you are in, so one finger already plays the right chord; a genre dresses it; the left hand
bends it wherever you want. On the Field, CHERD is a synth sequencer: it plays chords on whatever synth the slot has.

Knobs are named by position: the **1st knob** is the leftmost encoder, the **4th** the rightmost. A **click** is a press
on the encoder. **A + B** means hold A, then press B. The chord logic is the same as hasis's OP-XY Cherd, so both play the same chords.

**Contents:** 1 Quick start · 2 The keyboard · 3 The controls · 4 Building chords · 5 Alt, the altered dominants ·
6 Spice · 7 Flow, the genres · 8 Scales · 9 Strum, comp and feel · 10 Arpeggios · 11 Reading the screen ·
12 Playing real tunes · 13 Modes at a glance · 14 Install, settings, limits · 15 Reference card

## 1. Quick start

1. Copy `cherd.pack` into the unit's folder `packs` (chapter 14) and switch the unit off and on.
2. In synth mode, open the sequencer list (shift + the sequencer key) and pick **CHERD**. Any synth
   engine works. With the sequencer off, keys play single notes as usual (the page says SEQ OFF - KEYS PLAY NOTES).
3. On the CHERD page set the Key (1st knob) and the Scale (2nd knob). Start with Key C and Scale major.
4. Press a key in the right-hand octave. You play the chord that belongs to that note in your key: C gives C, D gives
   Dm, G gives G, B gives Bdim.
5. Hold a left-hand key while you press a root to change the chord: hold 7th and C becomes Cmaj7; hold minor and it
   becomes Cm.
6. Turn the 4th knob, Flow, to a genre (try jazz) and the same keys play fuller chords with no extra fingers.

> **The idea in one line.** With no left key held, CHERD plays the chord your key and scale give that note. A left key
> overrides it. Flow dresses what you did not choose. Alt turns any root into a dominant, altered.

### What stays the same wherever you are

- Left-hand keys never sound. They only change the chord (held chords change under your finger).
- Smooth is on from the start: each chord takes the inversion nearest the last one, so changes move by steps. That also means
  the same chord can have a different top note depending on the chord before it (Go7 after Fm7 sits lower than Go7 after
  Bb7), with Flow off too. For the same voicing every time, click the 1st knob (the FEEL page) and turn the 1st knob to
  jump.
- The octave arrows move the chords, as on TE's own keyboard.
- A left key held when you strike a root stays with that chord until you let go of the root, so lifting the left hand
  early does not change it. A left key pressed after the strike only lasts while you hold it (tap sus4 over a chord,
  let go to resolve).
- Every chord depends only on where its root sits in the key, so a tune can be moved to any key by changing the Key knob.
- The page names the chord it plays in fakebook style: ^7 major seventh, -7 minor seventh, O7 half-diminished,
  o7 diminished, + augmented.
- **Recording is deliberate.** With REC held, the left-hand flavor keys go to CHERD only and never start the tape; only
  a root, the chord that sounds, starts the recording.
- Every setting is saved, and follows the tape (chapter 14).

## 2. The keyboard

The Field's 24 keys run F to E twice. CHERD splits them in the middle: the lower octave (at the current octave setting) holds the flavors, the upper one the roots.

### Left octave: twelve silent keys

| Key | Role | What it does |
|---|---|---|
| F | add6 | adds the major sixth, on any chord |
| F# | dim | diminished (b3, b5) |
| G | sus2 | suspended second (1 2 5, on any root) |
| G# | minor | minor third |
| A | sus4 | suspended fourth (1 4 5, on any root) |
| A# | major | major third |
| B | add9 | adds the ninth |
| C | 9th | seventh and ninth |
| C# | **ALT** | altered dominant (chapter 5) |
| D | 7th | adds the seventh |
| D# | dom7 | dominant seventh |
| E | Spice | the rich chord (chapter 6) |

### Right octave: the roots

The key you press is the root of the chord. The twelve notes are the twelve roots, from F to E, and the chord that sounds is built on that note's pitch class. The octave arrows shift both halves together (-4 to +4), even over a held chord: it keeps sounding and the next chord plays in the new octave; the octave shows for a moment as a small **+1**, **-2** or **0** beside the chord name.

### Qualities and extensions

Five keys pick the **quality** of the triad: `major` `minor` `dim` `sus2` `sus4`. If you hold two, the latest wins. The others are **extensions**; they stack, and any number can be held at once.

## 3. The controls

On the CHERD page the four encoders are CHERD's. Turn them to set a value; **click** them for the extras.

### Main page

| Knob | Name | Choices | What it does |
|---|---|---|---|
| 1st | Key | C G D A E B Gb Db Ab Eb Bb F | The key you play in. The keys run round the circle of fifths, so one step is a neighbouring key. |
| 2nd | Scale | off + 34 scales | Which notes are in the key. With a scale set, each root gets its diatonic chord. Off plays plain major chords. |
| 3rd | Spread | close, open, wide, bass, lead | The shape of the chord; lead: single notes locked to the Key and Scale, several held are named as a chord. |
| 4th | Flow | 12 genres | A genre that dresses the chords you did not choose: off, color, jazz, pop, soul, gospel, bossa, ambient, blues, rock, monk, django. |

### Clicks and keys

| Gesture | Does | Shown |
|---|---|---|
| 1st click | the FEEL page on / off | the top line shows smooth, swing, human and the comp pattern |
| 2nd click | strum: off, up, down, alt. Held and turned: the strum's gap (chapter 9). On the FEEL page: SNAP (below) | UP 1/64, DOWN 1/64 or ALT 1/64 under the 2nd knob |
| 3rd click | comp on / off (the pattern is picked on the FEEL page) | the pattern's name under the 3rd knob |
| 4th click | **Key + Scale lock** on / off: while locked the 1st and 2nd knobs do nothing, so a bump cannot move the key under a tape | a padlock left of the Key |
| HELP tapped | one step back from the FEEL page; on the main page the **song sheet**: this tape's chords in a line, under the names of its markers (markers.pack). 1st knob scrolls, 1st click twice clears the tape's chords, HELP closes | |
| HELP held 0.4 s, nothing else pressed | shows what HELP does in this mode, each job under its knob: a turn between two arrowheads, a click in a box. It goes as soon as you use one; letting go then does nothing. Not in Lead, and not with hints off | the panel above the keys |
| HELP held + the Spice key | LOCK SPICE: Spice stays on every chord until HELP + Spice again (below); HELP + any other left key does nothing | |
| HELP + the 3rd click (or shift + the 3rd click) | PIANOMAN on / off (chapter 2, pianoman): the left keys chords, the right keys a lead; the 3rd knob's spread shapes the chords. (The plain 3rd click is comp, as ever.) | PIANOMAN ON / OFF on the top line |

### FEEL page

Click the 1st knob: the knobs become the feel of the playing. Click it again (or HELP) to go back.

| Knob | Name | Choices | What it does |
|---|---|---|---|
| 1st | Smooth | smooth (default), jump | Smooth picks the inversion nearest the last chord, so changes move by steps; with five notes it drops the fifth, as a pianist does. On the Bass shape it plays a close chord led over the root an octave below. Jump builds every chord up from its root. |
| 2nd | Swing | even, swing, trip | Moves comp off-beats late (about 58%, or a full triplet). Lilt swings a little by itself; this adds more. |
| 3rd | Human | tight, loose, drunk | Small differences in loudness and timing from string to string and hit to hit, like a real hand. |
| 4th | Comp | stab, chrl, pump (default), sync, pompe, lilt | Which rhythm the 3rd click turns on (chapter 9). Shown top right. |

**SNAP** (the 2nd click on the FEEL page): OFF, 1/16, 1/8, 1/4, 1/32, 1/8T, 1/16T, shown under the 2nd knob. While the
tape records, the chords you play wait for the next grid line. With snap.pack on the unit this is snap's own setting
(per tape, the same as the tape screen's 3rd click); without it CHERD keeps its own.

### Voicing shapes

| Shape | Sounds like |
|---|---|
| close | All notes within about an octave above the root. The default. |
| open | Root, fifth, then the third an octave up: a spread, airy chord. |
| wide | Upper extensions lifted an octave; triads double the fifth. |
| bass | Wide, plus the root an octave below: a chord with a bass note under it. With Smooth, a close chord led over that root. |

### Lead

The **lead** step turns the keyboard into single notes locked to the Key and Scale, for a melody. All 24 keys play,
left octave included, and the left keys no longer pick chords. **Chromatic in key:** the 24 keys play 24 different, consecutive notes of
the scale, rising key by key from the first scale note at or above F (the first key's own note), no repeats and no gaps, on into the next octave.
A scale of 7 notes spans three and a half octaves on the 24 keys; a pentatonic, four and more. (A note from outside the keyboard, such as a sequencer's or
a car's, still takes the nearest scale note, the lower one on a tie.)

**Lead plays the Scale you set**, whatever the Flow: G major plays G A B C D E F#. Want the blues F? Set
the Scale to mixolydian (or blues). With Scale off it plays the Key's major scale.

**Bebop scales under a chord:** bopD, bopM and bopDo are a mode plus one passing note. While Lead follows a chord, that
passing note has no key unless the chord contains it. With no chord to follow all eight notes play.

**The lead under a chord.** A chord made of the Scale's own notes gets the Scale: that is what a key is (Amaj9,
B-9 and E9 under E mixolydian; C under G major keeps its F#, marked). A chord with a note from **outside** the Scale brings its
own scale, and the Key only fills what the chord leaves open:

1. the chord's notes always have keys; a chord note takes the place of the Scale's note of the same letter (Fm in C: Ab for A);
2. a Scale note that is the **other version of a note the chord states** has no key: the minor third under a major third
   (D# under Cmaj7's E), the major third over a minor chord's third, the major seventh over a b7 (A over Bb7's Ab), the b7 under
   a major seventh, and the raised fourth under a perfect fifth (F# under Cmaj7's G). A dominant seventh keeps its raised fourth
   (F7 under Key E: B, the lydian dominant), and a diminished chord keeps all the Scale's notes (C#o7 in C major: C# D E F G A Bb,
   the notes of the dominant it stands for);
3. the plain note beside it takes its place when that place is empty: the 2nd for a wrong third, the 4th for a raised fourth,
   the 6th for a wrong seventh.

So Key E mixolydian (or bopD) over **Cmaj7** plays G A B C D E F: C major, no D#, no F#. Over **F7**: F G A B C D Eb. Over
**Fm in C major**: F G Ab Bb C D E (F melodic minor; before 160 it had B). Over **Bb7 in A minor**: Bb C D E F G Ab (before: A,
no G). A dominant from outside the key keeps the key's b9 and b13 (E7 in C major: F and C), as before. The seven places stay
seven, so a key moves a semitone at most from chord to chord.
Checked over every chord CHERD can make, in every Key and Scale: `lead_test.cpp` (303,348 chords; `lead_test cases` prints
the notes per key before and after).

**The page shows what every key plays**: in Lead every key of both octaves is lit and labelled with the note it plays
(C major: F G A B C D E, then F again an octave up on the 8th key). The note just played is the bright one.

Set the chords' synth slot to a chord spread and another slot (a clarinet, say) to lead: Key, Scale and Flow are one set
for every slot, so the lead slot follows the chords.

### Lead names chords and guesses the key

- **Hold two or more keys and the big name is the chord they make**, lowest note as the bass, in CHERD's own symbols
  spelled for the Key and Scale. One note shows as before. The name stays after the keys go up. Notes from MIDI tracks count.
- **Scale off is a piano** in Lead: every key plays its own note.
  Play, and read the chord you found.
- **The key guess:** Lead listens to what you play (and to MIDI tracks) and guesses the Key and Scale. The 4th knob
  (Flow, which has no job in Lead) picks among the top three guesses, shown top right in orange (`key ?` until it has
  heard enough). **HELP + the 4th click** sets the Key and Scale to the guess; refused while the lock is on.

### Lead on the perform face

On perform's face the white keys are punch's effects. With punch 9 or later, Lead plays its run there on the ten black keys alone, left to right,
in key and following the tape's chord, with no gaps. Off that face (or without punch) all 24 keys play the run as before.

### Avoid notes

Under a chord (pianoman's or the tape's), a lead note that sits **a semitone below a chord tone** is an avoid note: its
letter on the page turns orange with a dot under it. It still plays (fun to throw in). A dominant's b9 and b13 are not
marked: those are the tensions a dominant is played with. What separates a marked note from a wrong one: a marked note could be a colour of the chord (the major 7th under the
root, the 9th under a minor third, the 13th under a dominant's 7th); a wrong one contradicts a note the chord already states
(the lead under a chord, above) and has no key under a chord from outside the Scale.

### pianoman

**HELP + the 3rd click** (or **shift + the 3rd click**) turns pianoman on and off (PIANOMAN ON / OFF flashes on the top line; it is saved with
the tape). It works over the chord spread the 3rd knob is on, so close, open, wide and bass shape its chords (the page reads `pno close`).
**Lead overrides it:** with the 3rd knob on lead all 24 keys are the lead, and no chords are played or written.

- **The left twelve keys are CHERD's root keys.** Each plays exactly the chord the same root plays in a chord mode (the spread the 3rd knob
  sets): your Key, Scale and **Flow**, and **Spice** when it is locked (HELP + the Spice key, as everywhere). The strum and comp clicks
  work on them as usual. The screen is the normal CHERD page, but the chord side (the big name, the chord's notes under the left keys, NEXT's
  rank boxes with the next chords suggested) sits on the **left half**.
- **The right twelve keys are a lead** in your Key and Scale: twelve different notes, one a key, going up from the first note of the scale at or above F,
  never the same note twice. The scale bends to the **last chord you struck** and stays bent (latched) after you let go, until the sequencer stops. The right half of the screen is
  the lead's note letters.
- Knobs as in the chord modes: 1st Key (circle of fifths), 2nd Scale, 3rd the zone, 4th **Flow** (it is what makes NEXT's suggestions; there is no semitone transposing).
  The octave arrows move both hands. HELP + a left key does nothing apart from HELP + Spice. A HELP tap opens the song sheet.
- When chord and lead together pass the synth's six voices, the oldest chord gives up a tone (a doubled pitch first, then the fifth, then the top).
- **An octave for each hand**: HELP + the 2nd knob moves the left hand's chords, HELP + the 3rd the right hand's lead, from one octave down to two up (the top line says CHORDS OCT -1 / LEAD OCT +1; saved with the tape's settings). With the lead up one and the chords down one, the chords stay below the lead on every spread, so a Chief of Staff train of CHERD, then a SPLIT by note (between C5 and E5), can send the chords to one car (an ARP) and the lead to another (BTLS).
- **Mute the left hand:** HELP + the 1st click. The left keys still pick the chord, show it and bend the lead to it, but make no
  sound (the page says `LEFT HAND MUTED`). Click again to unmute. Off at every start.

- **Spice lock:** HELP + the left E locks or unlocks Spice, silently, as in the other modes.
- With miditracks, REC on a MIDI track (SYNTH) keeps the pianoman keys and plays them back through pianoman; with pianoman off the track is silent.
  A MIDI keyboard sending the unit the same notes plays pianoman as the keys do. The unit's own MIDI tracks go straight to the synth, past CHERD.

### Tape chords

**The tape remembers your chords, and the lead follows them.** Turn pianoman on, hold REC and play chords with the left hand. Each chord is
kept with its place on the tape, muted left hand too. Then switch to another synth with CHERD on it and play the lead (pianoman's right
hand, or the lead spread's 24 keys): it follows the chord on the tape at the playhead, whether the tape rolls, loops or stands still. The
page shows that chord's name, dim, at the right end of the lead keys.

- Only pianoman's left hand writes chords, and only while the tape records. A chord you play live wins until the tape's next chord.
- **Record a part again** and its chords are replaced from the take's start up to the last chord you play. A take with no chords erases nothing.
- **One track writes a tape's chords:** the track of the first one. Chords on other tracks sound but are not kept.
- **To start over:** tap HELP for the song sheet, then the 1st click twice. That clears this tape's chords and frees them for any track. It
  cannot be undone.
- **They follow edits** (with miditracks 71 or later): LIFT the writing track's clip and its chords go with it, DROP puts them down where the clip
  lands, and TE's undo and redo bring them back. Without miditracks they stay where they were recorded.
- **They show on the tape screen** (with markers 117 or later) in the 89MPH look and on TE's own tape screen. DECK, TALL and CONSOLE do not
  show them yet.
- Two switches in the unit's settings (shift + COM, then T1, PACKS, cherd): `chord markers` (the chords on the tape screen) and `follow chords`
  (the lead follows the tape). Both are on at first.
- 256 chords a tape. They are saved with the tape and copied when you copy it.

## 4. Building chords

Hold any combination of left keys, then press a root. This is what each combination plays on C, with Scale off and Flow off, so you can see the chord itself. The numbers are the notes above the root.

| Hold | Chord on C | Notes |
|---|---|---|
| (none) | C | 1 3 5 |
| Major | C | 1 3 5 |
| Minor | C- | 1 b3 5 |
| Dim | Co | 1 b3 b5 |
| Sus2 | CSUS2 | 1 2 5 |
| Sus4 | CSUS4 | 1 4 5 |
| 7th | C^7 | 1 3 5 7 |
| Minor + 7th | C-7 | 1 b3 5 b7 |
| Major + 7th | C^7 | 1 3 5 7 |
| Dom7 | C7 | 1 3 5 b7 |
| Sus4 + 7th | C7SUS4 | 1 4 5 b7 |
| Sus4 + 9th | C9SUS4 | 1 4 5 b7 9 |
| Sus4 + 7th + add6 | C13SUS4 | 1 4 5 b7 13 |
| Sus2 + 7th | C7SUS2 | 1 2 5 b7 |
| Sus2 + add6 | C6SUS2 | 1 2 5 6 |
| Dim + 7th | CO7 | 1 b3 b5 b7 |
| Dim + add6 | Co7 | 1 b3 b5 6 |
| Dim + 9th | CO9 | 1 b3 b5 b7 9 |
| 9th | C^9 | 1 3 5 7 9 |
| Minor + 9th | C-9 | 1 b3 5 b7 9 |
| Major + 9th | C^9 | 1 3 5 7 9 |
| add9 | CADD9 | 1 3 5 9 |
| add6 | C6 | 1 3 5 6 |
| Minor + add6 | C-6 | 1 b3 5 6 |
| Minor + add9 + add6 | C-6/9 | 1 b3 5 6 9 |
| add9 + add6 | C6/9 | 1 3 5 6 9 |
| Dom7 + add6 | C13 | 1 3 5 b7 13 |
| Major + 7th + add6 | C^13 | 1 3 5 7 13 |
| Minor + 7th + add6 | C-13 | 1 b3 5 b7 13 |
| Spice | C^13 | 1 3 7 9 13 |
| Minor + Spice | C-11 | 1 b3 b7 9 11 |
| Major + Spice | C^13 | 1 3 7 9 13 |
| Alt | C7b9 | 1 3 5 b7 b9 |
| Alt + add9 | C7#9 | 1 3 5 b7 #9 |
| Alt + add6 | C7#5 | 1 3 #5 b7 |
| Alt + Dim | C7b5 | 1 3 b5 b7 |
| Alt + Sus4 | C7#11 | 1 3 5 b7 #11 |
| Alt + Sus4 + add9 | C7#9#11 | 1 3 5 b7 #9 #11 |
| Alt + 9th + add9 | C7ALT | 1 3 b7 b9 #9 |
| Alt + 9th + Sus4 | C7b9#11 | 1 3 5 b7 b9 #11 |
| Alt + add9 + add6 | C7#5#9 | 1 3 #5 b7 #9 |
| Alt + Spice | C7ALT | 1 3 b7 b9 #9 b13 |

**The voicing on the page.** While a chord sounds, the left octave's dots on the page show its notes, each at
its key from F to E (all octaves folded together): the root white, the others grey. The chord's lowest note is a square,
the others round, so an inversion moves the square. Held and locked flavors are not drawn
then, and the right octave's keys do not light the chord; they keep their letters and NEXT. With no chord sounding the
left dots show the flavors held and locked. In Lead there is no voicing.

### The rules in short

- Quality + 7th: minor + 7th is m7, major + 7th is always maj7, sus4 + 7th is 7sus4, dim + 7th is half-diminished (m7b5).
- Dom7 is always the dominant seventh. 9th is the seventh plus the ninth. add9 and add6 add just their note.
- **LOCK SPICE:** hold HELP and press the Spice key (the E, the last left key) to keep Spice on every chord, as if you held it, until HELP + Spice again. **HELP + any other left key does nothing**: no lock, no flavor, no sound. A locked Spice is a large white dot on the E key (while no chord sounds), and LOCK SPICE (UNLOCK SPICE) is flashed on the top line for a moment; the dots ripple through its colours as while it is held. The lock is saved with the tape; locks of other flavors in older settings are dropped when read.
- **Every key you hold sounds**, and the name says exactly those notes. A sixth beside a seventh is a thirteenth (dom7 + add6 is C13). The only notes left out, on purpose: Spice's fifth; the ninth over Sus2 (it is the second itself); with no quality held, the 9th key's ninth where the scale's is a flat or sharp nine, and add6 over an augmented triad.
- Sus2 and Sus4 are fixed, as Major, Minor and Dim are: 1 2 5 and 1 4 5 on any root, even where the key's own second or fourth is another note (Esus2 in C major has F#). add6 is the major sixth on any degree (Am6 in C major; on a diminished triad it makes the diminished seventh). Over Dim and the suspensions the seventh is the flat one.
- No quality held: extensions stack on the chord your key and scale give that note, so they stay in the scale.
- With a quality held: extensions stack on that triad.
- Flow stays underneath: a genre's colour (a seventh, a ninth, a suspension) joins what you hold.

## 5. Alt: the altered dominants

> Alt is the key at C# in the left octave. Hold it with a root and the root becomes a dominant seventh, altered. It ignores the key, the scale and the genre: a dominant is a dominant anywhere, so Alt plays the same chord on that root every time.

Alt alone plays the 7b9, the most common alteration. Each other key beside it then adds the altered twin of what it normally adds:

| Hold with Alt | Alteration | On C | Notes |
|---|---|---|---|
| (nothing) | flat nine | C7b9 | 3 5 b7 b9 |
| 9th | flat nine (said out loud) | C7b9 | 3 5 b7 b9 |
| add9 or minor | sharp nine | C7#9 | 3 5 b7 #9 |
| add6 | sharp five | C7#5 | 3 #5 b7 |
| dim | flat five | C7b5 | 3 b5 b7 |
| sus4 | sharp eleven | C7#11 | 3 5 b7 #11 |
| add9 + add6 | sharp nine and sharp five | C7#5#9 | 3 #5 b7 #9 |
| 9th + add6 | flat nine and sharp five | C7#5b9 | 3 #5 b7 b9 |
| dim + add9 | flat five and sharp nine | C7b5#9 | 3 b5 b7 #9 |
| sus4 + 9th | sharp eleven and flat nine | C7b9#11 | 3 5 b7 b9 #11 |
| Spice | the full altered chord | C7ALT | 3 b7 b9 #9 b13 (no fifth) |

7th, dom7, major and sus2 add nothing under Alt: the chord is a dominant already. The keys stack fully: sus4 + add9 is C7#9#11, dim + add6 both altered fifths (C7ALT). A chord with both ninths is a 7alt and has no natural fifth; a chord is five notes above its root, so with both ninths and the sharp five the flat five (or sharp eleven) gives way. Spice with Alt is always the full altered chord.

### Why it works this way

Each key does what you already know, one half-step altered. 9th gives the ninth, so Alt makes it the flat ninth. add9 adds the ninth, so Alt makes it sharp. Minor, whose third is the sharp nine over a major third, gives the sharp nine too. The dim key's flat five becomes the flat five of the dominant.

### Where you will use it

- V in a minor key: Alt alone, G7b9 resolving to Cm.
- Secondary dominants: hold Alt (or dom7) on the root before the chord you are heading for: D7b9 before Gm.
- Tritone substitutions: Alt + dim, or Alt alone, on the root a tritone from the V.
- Altered V: Alt + add9 + add6 for the 7#5(#9) that many minor tunes write.

## 6. Spice

> Spice is the E key. It plays the full, rich version of the chord for that note: a seventh chord with its ninth, and on major and dominant chords the thirteenth (on minor chords the eleventh) in place of the fifth.

On C major with Flow off every degree gets the Spice chord of its mode:

| Degree | Chord | What Spice plays | Why |
|---|---|---|---|
| I (C) | Cmaj13 | 3 7 9 13 | a major chord takes the thirteenth |
| ii (D) | Dm11 | b3 b7 9 11 | a minor chord takes the eleventh |
| iii (E) | Em7 | b3 5 b7 | the flat ninth over iii is an avoid note, so it is left out |
| IV (F) | Fmaj13 | 3 7 9 13 | lydian: the thirteenth is available |
| V (G) | G13 | 3 b7 9 13 | a dominant takes the thirteenth |
| vi (A) | Am11 | b3 b7 9 11 | a minor chord takes the eleventh |
| vii (B) | Bm7b5 | b3 b5 b7 | no ninth over a diminished fifth |

### Spice follows the key and the scale

Spice only plays notes that belong to the scale, so it always sounds right in the key. Where the scale gives a dominant its flat nine (the V of harmonic minor, the I of Phrygian dominant) that flat nine is the chord's colour, so Spice plays the 7b9 there, not a plain seventh. Spice is never thinner than the 7th: where a major seventh chord's scale has no natural ninth (the bVI of harmonic minor, the bII of Phrygian dominant) it takes the sharp eleven the scale does give: Abmaj7(#11) in C harmonic minor.

### Spice and Flow

With Flow off, Spice is always the full chord. With Flow on, Spice follows the chord's job: the full chord on the V and on a chord that resolves down a fifth, the ninth chord on the IV, the seventh chord on the ii and vi, and the plain triad on the I at rest, the iii and the vii. So a run of Spice chords leans toward the dominant and settles on the tonic, as a tune does.

A genre that gives a chord its own quality (django's and blues' dominant sevenths, gospel's and ambient's suspensions) keeps that under Spice, and Spice adds its ninth and thirteenth from the Scale: in F minor django's five is C7(b9) (C E G Bb Db), in G major its six is E9. Before 163 both were 13 chords with notes from outside the key (C13 in F minor: D and A). Where the Scale has the natural ninth and thirteenth nothing changed (D13 in G major, the blues' C13 and F13). A dominant seventh or a quality you hold yourself is fixed, as ever.

### Spice and Alt

Alt wins. Alt + Spice is the full altered chord (7ALT). Spice alone is the diatonic rich chord. When the Spice key is the last one you pressed, the page background starts to shimmer through seven colours while you hold it.

## 7. Flow: the genres

Flow dresses the chords you did not choose. It decides from the chord's job in the key (the one, the four, the five and so on), so it works in every scale. If you hold left keys, they win, and the genre's colour joins them.

| Flow | I | ii | iii | IV | V | vi | vii |
|---|---|---|---|---|---|---|---|
| off | C | D- | E- | F | G | A- | Bo |
| color | C | D- | E- | F | G7 | A- | Bo |
| jazz | C^9 | D-9 | E-7 | F^9 | G9 | A-9 | BO7 |
| pop | CADD9 | D- | E- | FADD9 | G | A- | Bo |
| soul | C^7 | D-7 | E-7 | F^7 | G7 | A-7 | Bo |
| gospel | C^9 | D-9 | E-7 | F^9 | GSUS4 | A-9 | BO7 |
| bossa | C6 | D-7 | E-7 | F6 | G9 | A-7 | BO7 |
| ambient | CADD9 | DSUS2 | ESUS4 | FADD9 | GSUS4 | ASUS2 | Bo |
| blues | C7 | D- | E- | F7 | G7 | A- | Bo |
| rock | C5 | D- | E- | F5 | G5 | A- | Bo |
| monk | C69 | D-9 | E-7 | F^#11 | G7b9 | A7b9 | BO7 |
| django | C69 | D-7 | E-7 | F69 | G7 | A7 | BO7 |

C major, each chord played alone. - is minor, ^ is major seventh, O7 is half-diminished, o a diminished triad.

### What each genre does

- off: plain diatonic triads.
- color: the five gets its seventh, and any chord a fifth below the last one gets its seventh (a resolution).
- jazz: a seventh chord on every degree, with the ninth where it is not a flat ninth. In a minor key the V is the dominant with its flat nine (G7b9 in C minor), the harmonic minor's tonic is a minor seventh, and the root a semitone above the tonic is the Neapolitan major seventh.
- pop: open triads with a ninth on the one and the four. soul: a seventh chord on every degree. gospel: ninths, and the five suspended. bossa: sixths on the one and four, a ninth on the five.
- ambient: suspended and open. blues: dominant sevenths on the one, four and five. rock: power chords on the one, four and five. monk: six-nine, major seventh sharp eleven, and flat nines on the dominants.
- django: the Django sound, taken from the Gypsy Jazz Songbook charts. The tonic is a six chord, never a seventh (C6/9, Am6), the minor four is a minor six (Dm6 in A minor), and the dominants are plain sevenths (E7, A7). A root outside the key is a dominant seventh leading in (Bb7 E7 Am, Eb7 D7 Gm6); a passing one, and the flat three of a major key, is a diminished seventh (G, Bbdim, Am7).

### Scale off with a genre

The genre plays in its own home scale: soul in dorian, ambient in lydian, rock in mixolydian, django in harmonic minor (Minor Swing, Dark Eyes), the others in major.

### A minor key, jazz

In A natural minor with Flow jazz the chords come out as A-9 BO7 C^9 D-9 E7b9 F^9 G9: the V is E7b9, the half-diminished is on the ii, and the tonic is a minor ninth.

## 8. Scales

Scale off plays plain major chords on every root. Set a scale and each root inside it gets its own chord stacked from the scale's notes; roots outside the scale get a sensible chord (a major chord, or a passing diminished one on the leading tone, the tritone and, in a minor key, the raised third and sixth: C#dim and F#m7b5 in A minor).

Harmonic minor is there for its major V and diminished vii; its i and III are the natural minor's (Am and C, not AmM7 and Caug). With Flow on color, the natural minor's V becomes the dominant seventh (E7 in A minor).

The bebop scales (bopD, bopM, bopDo) are a mode plus one passing note: their chords are the mode's (bebop dominant's tonic is C7, bebop dorian's Cm7). The altered scale (alt) is played over a dominant: its tonic is the altered dominant (C+ alone, C7#5 with the 7th, C7ALT with the 9th, Spice or Flow jazz). In scales that are not seven notes the 7th key looks for a real seventh first (half-whole diminished: C7) and takes the sixth only where there is none (pentatonic: C6).

| # | Header | Scale | Notes (from the tonic) |
|---|---|---|---|
| 1 | major | Major (Ionian) | 1 2 3 4 5 6 7 |
| 2 | minor | Natural minor (Aeolian) | 1 2 b3 4 5 b6 b7 |
| 3 | dor | Dorian | 1 2 b3 4 5 6 b7 |
| 4 | mixo | Mixolydian | 1 2 3 4 5 6 b7 |
| 5 | lyd | Lydian | 1 2 3 #4 5 6 7 |
| 6 | phr | Phrygian | 1 b2 b3 4 5 b6 b7 |
| 7 | loc | Locrian | 1 b2 b3 4 b5 b6 b7 |
| 8 | harm | Harmonic minor | 1 2 b3 4 5 b6 7 |
| 9 | mel | Melodic minor | 1 2 b3 4 5 6 7 |
| 10 | phrD | Phrygian dominant | 1 b2 3 4 5 b6 b7 |
| 11 | pent | Major pentatonic | 1 2 3 5 6 |
| 12 | mpent | Minor pentatonic | 1 b3 4 5 b7 |
| 13 | blues | Blues | 1 b3 4 b5 5 b7 |
| 14 | whole | Whole tone | 1 2 3 #4 #5 b7 |
| 15 | dimin | Diminished (whole-half) | 1 2 b3 4 b5 b6 6 7 |
| 16 | mblue | Major blues | 1 2 b3 3 5 6 |
| 17 | hmaj | Harmonic major | 1 2 3 4 5 b6 7 |
| 18 | lydD | Lydian dominant | 1 2 3 #4 5 6 b7 |
| 19 | alt | Altered | 1 b2 b3 3 b5 b6 b7 |
| 20 | dimHW | Diminished (half-whole) | 1 b2 b3 3 b5 5 6 b7 |
| 21 | hung | Hungarian minor | 1 2 b3 #4 5 b6 7 |
| 22 | dharm | Double harmonic | 1 b2 3 4 5 b6 7 |
| 23 | hira | Hirajoshi | 1 2 b3 5 b6 |
| 24 | insen | In sen | 1 b2 4 5 b7 |
| 25 | iwato | Iwato | 1 b2 4 b5 b7 |
| 26 | kumoi | Kumoi | 1 2 b3 5 6 |
| 27 | nikr | Nikriz | 1 2 b3 #4 5 6 b7 |
| 28 | bopD | Bebop dominant | 1 2 3 4 5 6 b7 7 |
| 29 | bopM | Bebop major | 1 2 3 4 5 b6 6 7 |
| 30 | bopDo | Bebop dorian | 1 2 b3 3 4 5 6 b7 |
| 31 | lydA | Lydian augmented | 1 2 3 #4 #5 6 7 |
| 32 | mixb6 | Mixolydian b6 | 1 2 3 4 5 b6 b7 |
| 33 | loc2 | Locrian #2 | 1 2 b3 4 b5 b6 b7 |
| 34 | dorb2 | Dorian b2 | 1 b2 b3 4 5 6 b7 |

Pentatonic and other five- and six-note scales take the major or minor third and the perfect fifth when the scale has them (C major pentatonic: C, Am, Dsus4), and stack what they have otherwise.

## 9. Strum, comp and feel

Click the 2nd knob for a **strum**: the notes of the chord start one after another instead of together. **Hold the 2nd
knob and turn it** to set the time between notes. It is a musical value, so it follows the tempo; how hard you
hit the key changes only the loudness. A turn while holding does not change the click's setting, and on the FEEL
page the 2nd knob is Swing.

| Gap | 1/256T | **1/128T** (default) | 1/128 | 1/64T | 1/64 | 1/32 | 1/16 |
|---|---|---|---|---|---|---|---|
| Ticks (96 a beat) | 1 | 2 | 3 | 4 | 6 | 12 | 24 |
| ms at 120 BPM | 5 | 10 | 16 | 21 | 31 | 63 | 125 |

A hand strums at 5 to 10 ms a string: 1/256T and 1/128T are strums, 1/64 and up are rolls and arpeggios. The first note of a strum is the loudest, each next a little softer.

The page shows the gap under the 2nd knob: UP 1/128T, and STRUM 1/128T while you set it. Each synth slot keeps its own.
The rakes of pompe and lilt are fixed and do not follow this setting.

### Directions

- UP: lowest note first.
- DOWN: highest note first.
- ALT: up, then down on the next chord, and so on.

### Comp: a held chord on a rhythm

Click the 3rd knob to turn comp on or off; pick the pattern with the 4th knob on the FEEL page. A held chord is played again and again on a one-bar rhythm, like a rhythm player comping. While the tape rolls it stays on the transport's bar, so a chord pressed a little late does not drag the groove late; with the tape stopped the bar starts with your first chord. The press itself is a short hit shaped like the pattern. Changing chords mid-bar keeps the groove. Every pattern has its accents, and its hits last a share of the beat, so it keeps its shape at every tempo. With strum on alt the hits go down and back, the way back lighter.

| Pattern | Rhythm | Feel |
|---|---|---|
| stab | the "and" of every beat, short | off-beat stabs (reggae, house) |
| chrl | beat 1 short, the "and" of 2 louder and rung | the charleston |
| pump | every beat, half a beat long, 1 and 3 leaning in | four on the floor |
| sync | 1, the "a" of 1 (ghosted), the "and" of 2, the "and" of 3 (rung) | a syncopated push |
| pompe | boom on every beat, chop on every "and", an upstroke before every boom, measured on a recording, see below | Django's la pompe |
| lilt | boom on every beat (rung), a late chick on every "and", a ghost upstroke between, see below | a lilting boom-chick |

### La pompe

The rhythm guitar of a gypsy-jazz band, taken from a recording, not from a description: the place, loudness and length of every stroke were measured on 29 boom-chop cycles of solo rhythm guitar at about 170, and pompe plays those numbers. It runs in 8ths: the boom on every beat, the chop on every "and", so one bar of tape is two bars of Django time (the recording's tempo is a tape at 85; at a tape's 100-120 it is 200-240 to his ear).

- **Boom** (his 1 and 3), on every beat: a downstroke over all the notes, leaning on the bass, a little softer than the chop (about 4 dB, not half) and darker, 0.40 of his beat long.
- **Chop** (his 2 and 4), on every "and", on the grid (the recording does not swing its chop): all the notes, the top side loudest, spread over 20-30 ms, 0.34 of his beat long, then silence.
- **Upstroke**: before every boom, 0.27 of his beat ahead (about 100 ms at the recording's tempo, a swung 16th): the two top notes, clearly softer (about 9 dB under the boom). It is a stroke of its own that leads into the boom ("ka-DUM, chk"); there is nothing before the chop.
- **The hand**: every hit has its own loudness, each independent of the last (the chop varies about 2.5 dB, boom and upstroke more), and lands up to 10 ms loose. There is no accent pattern across the bar: the recording has none that holds. This is there with Human at tight; Human adds its own scatter on top. Swing lays the chop back like any 8th off-beat.

Lengths and the upstroke's place follow the tempo. Use a synth patch with a short release, or the chops will smear; one that gets brighter when hit harder tells boom and chop apart best. Chords of four notes and more (Flow django, or a held flavor) give the strokes more to work with.

### Lilt

A boom-chick in 8ths with a lilt, softer and rounder than la pompe.

- **Boom**, on every beat, on the grid: the whole chord, a quick downstroke from the bass with the bass clearly loudest, ringing about two thirds of the 8th before the hand damps it. Beats 1 and 3 lean in.
- **Chick**, on every "and": the upper notes alone (the lowest is left out), louder, choked at once. It always sits a little late (about 54%), which is its lilt. The chicks on the "and" of 2 and 4 crack hardest; the last one of the bar is a little longer.
- **Ghost**: the hand's way back up, a very quiet upstroke on the two top notes a triplet 8th before each boom, a little stronger into beats 1 and 3 and strongest into the next bar.
- No two hits are quite the same: the hand's loudness drifts a little, and chick and ghost land up to 5 ms loose. This is there with Human at tight; Human adds its own scatter on top.

The lengths follow the tempo. Chords of four notes and more give the chick more to bite on.

### Feel (the FEEL page, 1st click)

- **Swing** moves comp off-beats late: swing is about 58%, trip a full triplet. Lilt has its own lilt already (the chick at about 54% with Swing at even); swing makes it about 60%, trip a full triplet. Pompe is straight at even.
- **Human** gives every string a slightly different loudness and start, and lets the whole hand land a touch late: loose is subtle, drunk is obvious. It applies to strums, comp hits and plain chords.
- **Smooth** (on by default) voice-leads: each chord takes the inversion closest to the one before, holding shared notes (C, then Am as C-E-A, then F as C-F-A, then G as B-D-G).

### Live changes

Hold a root and press or release a left key, or turn Key, Scale, Spread, Flow or Smooth: the held chord changes under your finger. Notes that stay keep sounding.

### Holding several chords

Hold two roots whose chords share notes (C and Em share E and G) and let go of one: the other keeps every note.

## 10. Arpeggios

CHERD has no arpeggiator of its own any more. In Chief of Staff, put an ARP car behind CHERD. The 4th click, which was the arp,
is now the Key + Scale lock: a slot saved with the arp on comes up locked.

## 11. Reading the screen

- Top line: the four knob values, each above its knob in its colour (Key, Scale, Spread, Flow), or on the FEEL page
  Smooth, Swing, Human and the comp pattern.
- The big name in the middle is the chord you are playing, in fakebook style (Field Sans, made from Petaluma Script):
  the root, a flat or sharp, then the chord's symbol. Notes are spelled by what they do: borrowed chords on the flat 2,
  3, 6 and 7 are flats (Eb, Ab, Bb), passing and raised ones sharps (C#dim, F#dim, G# in A minor).
- **Spelling**. A Key keeps one name whatever the Scale: C Db D Eb E F F# G Ab A Bb B for scales with a
  major third, the same with C# and G# for scales with a minor third. Every scale note has its own letter, so some keys
  show B#, E#, Cb, Fb or a double sharp (G# harmonic minor: F##; its V7 is D# F## A# C#). Pentatonic and blues scales
  are spelled from their parent scale (the blue note is the flat five). A borrowed chord that would need a double flat
  takes the plain letter (bVI in Db major is A). A diminished chord that comes down a semitone is flat (Em7 Ebo7 Dm7).
  The letters on the key picture follow the same spelling.
- Under the 1st knob: the chord's numeral. A dominant keeps its 7 (I7, V7), a secondary dominant is V/ii, a slashed o
  is half-diminished (viiø7), o7 a diminished seventh, + an augmented chord.
- Under the chord, each under its knob: the strum (2nd) and the comp pattern (3rd) when they are on; on
  the FEEL page, SNAP under the 2nd.
- The keyboard along the bottom shows the chord as it sounds. The root is brighter than the other notes.
- Holding a left key shows its name before you press a root. Holding Spice (the E) ripples the dots behind the name
  through seven colours.
- Before the first chord the page says **Cherd**. With the sequencer off it says SEQ OFF - KEYS PLAY NOTES.

### Chord symbols

| Shown | Meaning | Shown | Meaning |
|---|---|---|---|
| ^7 | major seventh | -7 | minor seventh |
| 7 | dominant seventh | O7 | half-diminished (m7b5) |
| 13, ^13, -11 | thirteenth, maj13, minor eleventh | 5 | power chord |
| 7b9 7#9 7#5 | altered dominants | 7ALT | full altered dominant |
| 7#5#9 7b5#9 7b9#11 7#5b9 7#9#11 | combined alterations | 7SUS4 | seventh, suspended fourth |
| 9SUS4 13SUS4 7SUS2 6SUS2 | suspended chords with extensions | -6/9 -13 | minor six-nine, minor thirteenth |
| O9 O13 | half-diminished with the ninth, thirteenth | 13(b9) ^13(#11) | Spice + add6 on a 7b9 / maj7#11 |

## 12. Playing real tunes

Pick the Key and Scale of the tune, set Flow to jazz, then play the roots. The diatonic chords come by themselves; hold a left key where a tune leaves the key.

| Tune shape | Setup | What you play |
|---|---|---|
| ii V I in major | Key C, Scale major, Flow jazz | D, G, C: you get Dm9, G9, Cmaj9 with nothing held. |
| minor ii V i | Key A, Scale minor, Flow jazz | B, E, A: Bm7b5, E7b9, Am9 with nothing held. |
| secondary dominant (D7 before Gm) | hold Alt or dom7 | press D: D7b9 or D7. |
| altered V (G7#5#9) | hold Alt + add9 + add6 | press G: G7#5#9. |
| borrowed minor (Ebm7 in C minor) | hold minor + 7th | press Eb: Ebm7. |
| 12-bar blues | Key C, Scale major, Flow blues | C, F, G: C7, F7, G7. |
| bossa | Key C, Scale major, Flow bossa | C, D, G: C6, Dm7, G9. |
| a groove, gypsy jazz | comp pattern pompe (FEEL page, 4th knob), comp on (3rd click), Flow django | hold the roots; the chord keeps time by itself. |

Checked against 21 tunes from The Real Book: Flow in jazz plays the right third and seventh for 63% of the chords on its own, the left hand reaches 99.8%, and with Alt the left hand reaches 99.7% of the exact chords, alterations included.

## 13. Modes at a glance

CHERD has several things that sound alike. This is what each one is for.

| Thing | What it is | When to use it |
|---|---|---|
| Scale | which notes are in the key | always: it decides each root's chord |
| Flow | a standing genre: dresses every chord you did *not* choose, by its job in the key | set and forget: jazz gives sevenths and ninths everywhere |
| Spice (E key) | a left key you hold *on purpose*: the richest version of this one chord | a moment of colour; with Flow on it adapts to the chord's job |
| Left keys | the exact chord, by hand: quality + extensions | when you want a specific chord |
| Alt (C# key) | turns the root into an altered dominant, ignoring key and genre | the V of a minor key, secondary dominants |
| Spread | the shape: close, open, wide, bass; or lead (pianoman: HELP + the 3rd click) | how wide the chord sits; lead for melodies; pianoman chords on the left, a lead on the right |
| Smooth | nearest inversion to the last chord | chord changes that move by steps |
| Strum | the notes one after another, a set gap apart | a guitar or harp gesture |
| Comp | a held chord repeated on a rhythm | a rhythm player under you; pompe for gypsy jazz, lilt for a softer boom-chick |
| Swing / Human | timing and touch of the comp and strum | make it groove, make it breathe |

### Spice or Flow jazz?

Flow is a setting: once on jazz, *every* chord you play without a left key gets its seventh and ninth, the right ones for its place in the key. Spice is a gesture: hold the E key and only the chords you play while holding it get the full treatment (seventh, ninth, and the thirteenth or eleventh). With Flow off, Spice is always the fullest chord; with Flow on, Spice follows the chord's job (full on the V, plain on the I at rest), so a run of Spice chords leans toward the dominant and settles on the tonic.

## 14. Install, settings, limits

### Install

CHERD is a pack for Faust's open-field, on an OP-1 Field running **OS 1.7.3** (the +0 and +1 releases both work).
Install open-field with its install page first. Then:

1. Unzip the release (check the files against `SHA256SUMS` if you like).
2. Put the unit into disk mode and copy `cherd.pack` into the unit's folder **`packs`** (in the bootloader's
   drive mode: `user/pk`).
3. Leave disk mode, switch the unit off and on.

Or tick it on open-field's install page. The chord font (Field Sans) is inside the pack:
nothing else to copy. **Safe start:** hold HELP while you switch the unit on and no pack loads; to take CHERD away, delete
`cherd.pack`.

### Settings: they follow the tape

- Key, Scale, Flow and Smooth are the song: one set for all synth slots. Spread, strum, comp, swing and human are the playing style: each synth slot keeps its own, so a pad on one slot and a pompe
  guitar on another keep theirs.
- All of them are kept **with the tape** (in the tape's own file): load another tape and its key, scale and styles come
  back. A tape that has none yet takes what is set when it loads.
- `user/pf/cherd/cherd.bin` holds the last settings changed: what a new tape starts with, and what the unit starts
  with.

### Works with (optional)

- **snap.pack:** FEEL's SNAP is then snap's per-tape setting.
- CHERD's scale and sounding chord reach other packs that ask for it: TUNE (tune.pack) tunes the voice to it, wagons'
  GATE and FREEZE follow it.

### Limits worth knowing

- CHERD plays chords only while it is the synth's sequencer and the sequencer is on; with it off, keys are plain notes.
- Synth slots only (not the drum).
- Cherd Play's "follow another track" and Cherd's Target (OP-XY) have no Field equivalent.

**In Chief of Staff's CHERD car** (31 or later). The car is played by CHERD itself: the page's strum,
comp, swing and human apply, and the train's later cars get the timed notes. One car at a time (a second CHERD car that
holds notes plays block chords).

## 15. Reference card

### Quality (latest wins)

`major` `minor` `dim` `sus2` `sus4`

### Extensions (stack)

`7th` `dom7` `9th` `add9` `add6` `Spice`

### Handy chords

| Chord | Hold |
|---|---|
| minor 7th | minor + 7th |
| major 7th | 7th |
| dominant 7th | dom7 |
| dominant 9th | dom7 + 9th |
| dominant 13th | dom7 + Spice |
| half-diminished | dim + 7th |
| diminished 7th | dim + add6 |
| 7sus4 | sus4 + 7th |
| 9sus4 | sus4 + 9th |
| minor 6/9 | minor + add9 + add6 |
| 13 (no ninth) | dom7 + add6 |
| minor 9th | minor + 9th |
| sixth / minor sixth | add6 / minor + add6 |

### Alt (altered dominants)

| Hold | Plays |
|---|---|
| Alt | 7b9 |
| Alt + add9 | 7#9 |
| Alt + add6 | 7#5 |
| Alt + dim | 7b5 |
| Alt + sus4 | 7#11 |
| Alt + add9 + add6 | 7#5#9 |
| Alt + Spice | 7ALT |

### Knobs and clicks

| Knob | Main page: turn | FEEL page: turn | Click |
|---|---|---|---|
| 1st | Key | Smooth | FEEL page on / off |
| 2nd | Scale | Swing | strum: off, up, down, alt; held + turned: its gap (on FEEL: SNAP) |
| 3rd | Spread (+ lead) | Human | comp on / off |
| 4th | Flow | Comp pattern | Key + Scale lock on / off |

| With HELP held | Does |
|---|---|
| nothing else, 0.4 s | shows what HELP does here |
| the Spice key | locks Spice on, or unlocks it |
| 3rd click | pianoman on / off |
| 1st click, in pianoman | mutes the left hand |
| 2nd / 3rd turn, in pianoman | the chords' octave / the lead's octave |
| 4th click, in lead | sets the Key and Scale lead has guessed |

HELP tapped steps back from the FEEL page; on the main page it opens the song sheet, and closes it.
