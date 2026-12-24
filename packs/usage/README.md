# usage

**Quick start (one page):** [docs/quickstart/usage.pdf](../../docs/quickstart/usage.pdf) ([preview](../../docs/quickstart/usage.png)).

A silent usage observer: which packs get played, so the ones that don't can come off the unit. Since usage 2 it has one page, in settings (below); with the page closed it draws nothing.

## What it counts

Everything goes into `user/pf/usage/usage.txt` (the folder `usage` in disk mode). The file is rewritten a minute
after the start, then every 5 minutes, and once when the power popup shows. Each write is atomic (the base writes a
temporary file and renames it), so a power cut loses at most the last 5 minutes. The counts carry on across starts.
A pack that leaves the unit keeps its line.

| Count | How it is seen |
| --- | --- |
| a pack's page on screen (s), times opened | the frame's `page` card; on the sequencer's screen (mode 7) it counts as sequencer time |
| engine: synth slots riding it (slot seconds), the current synth slot riding it while the synth is the instrument (s), notes played on it | `op1f_riding` on the other pack's card, `op1f_seq_slot` |
| effect: slots riding it, on the master (s), active (s), notes through it | the same; "active" = on the master, on the current synth slot, or on any drum slot while on the drum |
| LFO layer: slots riding it (slot seconds) | the same |
| a tape view or look that says it is showing (s) | vu painting the mixer, themes' console / 89MPH, lanes drawing (its console look or its native view), each asked weakly by name; perform's face while it is on, in every mode (its face is a switch: the song drives the tape while the synth is played), whichever pack draws it |
| sound: seconds its effects, engines, LFO layers or stages really ran (usage 7) | the base's measuring unit (`op1f_usage_of`, exported from base 81 of my own base): a pack with sound parts whose share of the sound's time in the period is 2 per mille or more. The base counts an effect's or engine's cycles to the pack that owns it, wherever it ran: any synth or drum track, the master, a wagon of fx train (`op1f_rack_run`; a wagon that is bypassed does not run), muted or selected alike |
| totals: starts, seconds on, per mode, notes begun (synth / drum / other) | the frame's `mode`, a notes ask |
| what each pack offers | its card: `f` frame, `i` input (a page), `p` pictures, `s` sequencer, `n` notes, `t` stage, `e` effect, `g` engine, `l` LFO layer, `d` drum engine |

Nothing about the music is kept: no note numbers, no tapes, no names of sounds.

## The page on the unit (usage 5)

Open it: **shift + COM**, then **T1** (settings), the list **PACKS** (turn the 1st knob), the pack **USAGE** (turn the 2nd knob), click the 2nd knob (the emulator run of usage 12 on Faust's stock base 79 opened it that way). On the page, the 1st knob scrolls (one line a detent), a
**click** of the 1st knob switches the order, **T1** goes back to the pack list. Needs the base's `open` for a pack's
own page (base 32 on); the costs need a base that exports `op1f_usage_of`: base 81 and later of my own base; upstream's base 79 has the measuring unit but does not export it, so there the foot says NEEDS BASE 81+ and the page shows minutes only.

Data only, no advice. One header line: USAGE, the hours the unit has been on, the starts, and the order in words (ORDER: MINUTES
or ORDER: COST); the sorted column is underlined, and "% AVG 1 MIN" names what the two % columns are. Then the column names and the packs, ten rows at a time. The foot says what "-" means ("- NOT COUNTED"),
the keys to know ("1ST KNOB: SORT" is its click, on a base without costs "NEEDS BASE 81+" instead; turning scrolls; "T1: BACK" leaves the page) and the rows on screen as a range ("17-26 OF 26"). A notice
takes a place only when it is true: NOT SAVING in the header (`usage.txt` could not be read as the pack's own: counting
goes on, nothing is written over the file), and NO COST ON THIS BASE in place of the cost column names (a base that does not export `op1f_usage_of`).
Only packs that are on the unit now are listed; a pack that has left keeps its counts in `usage.txt`, where the report
still sees them.

**Order.** (README only, not on the screen) MINUTES: the pack with the most time first, then most notes, then name. COST: the larger of a pack's SOUND % and
SCREEN % (the screen does not say so), biggest first, then minutes, then name. The order is made when the page opens and when it is switched, and then
it stays: the numbers move while you read, the rows do not.

**A row:** the name, **MINUTES** (the time your sound or notes went through it, see "What counts as use"; "<1" under a
minute, 0 for counted but none), **SOUND %** (its share of the sound's time), **SCREEN %** (its share of the display
thread's time) and **MEM K** (its loaded size plus its working memory, in KB). SOUND and SCREEN are the words of the base's
PERFS pages, and the three figures come from the same measuring unit (`op1f_usage_of`). They are a running
average (not named on the screen) with a window of about a minute (1/64 of the way to each new reading, once a second),
started from the first reading 30 s after the start. So they do not read low early on; they start as one reading, and a
spike in that first reading lingers for a few minutes. Until the first reading the SOUND column shows WAIT on the first row. The base
does not hand out its costs before that (it leaves the start's own frames out). If the base has no `op1f_usage_of` the header says NO COST ON THIS BASE once and the columns stay empty. 

**What counts as use** (usage 13), once a second:

- a synth engine: a note is held or began in the last 3 seconds, on the slot that has it, and the output is not silent (over -60 dBFS at the master's end)
- a drum engine: the same with a drum note, while the engine really runs
- an effect or LFO: the same on its slot; on the master or in a train's wagon, whenever the output is not silent
- a sequencer: it is the chosen one (or a car in Chief of Staff) and a note began in the last 3 seconds; CHERD's car counts with the train once CHERD has a chord

Limits: a note you play by hand through a chosen sequencer counts for it; with a synth and a drum sequencer both chosen, a note counts for both; an effect
on a synth slot fed only by the live input (TUNE while you sing) has no notes, so it is not counted there; sequencers need base 82 or later.

**MINUTES is "-" for a pack no sound or notes can be seen going through**: looks, tools, tape hooks, and packs that are only a stage (punch, insert).
(Until usage 12 the rule was:) **MINUTES is "-" for a pack the counts cannot see**: one played by hotkeys or tape hooks (the report's `HOTKEY` set:
markers, lanes, punch, snap, tapein, shot, themes, loopback, seqx, tape automation, meter, and this pack) or one that
offers nothing the counts watch (a helper). "-" means not counted, not unused; 0 means counted and none. If such a pack
did get counted time (its page was opened), the number shows.

What the page does not have: the logs' evidence the report adds (effects run inside fx train's wagons, sequencer ticks,
drum voices, vu's looks), and any dependency between packs. The report's `--lean` on a computer does the drop
suggestions.

## The report on a computer

```
python3 -I packs/usage/usage_report.py usage.txt <the unit's logs folder or files>
```

- `usage.txt`: the folder `usage` in disk mode (or MTP).
- Without MTP: at every start the pack puts the counts so far on the log (`usage: t|...`, `p|...`, `i|...`). The
  door fetches the logs over MIDI: `node door_cli.mjs logs <dir>` (open-field's tools/door),
  then `usage_report.py <dir>`. Those counts run up to the start before.
- Cost comes from the logs: each pack's frame call (us a frame, `cards: '<pack>' frame call`) and its engines',
  effects', stages', LFO waves' and drum voices' cycles a block (`this period` lines). The logs also show use the
  counts cannot see: sequencer ticks, effects run inside another pack (fx train's wagons), drum voices rendered,
  vu's looks.

It groups the packs: **used a lot** (30 minutes with it, or 2% of the time on), **rarely**, **never** (it offers
something the counts can see and none happened), **not seen by the counts** (helpers, and the packs played by hotkeys
or tape hooks: markers, lanes, punch, snap, tapein, shot, themes, loopback, seqx, tape automation, meter, the `HOTKEY` set in
`usage_report.py`, read from their READMEs; their page or kind letters say nothing about use, and the pack sees no key another pack
takes first, so `never` would be a guess. Decide by hand; `--lean` keeps them, and `--drop-unseen` drops them only if asked). Then **costly and seldom played**: never or rarely played, and 200 us or more a frame or 20,000 cycles a
block or more on average. Those are the first to drop.

### A lean set

```
OPEN_FIELD=<an open-field checkout> python3 -I packs/usage/usage_report.py usage.txt <logs> --lean <set dir> <new set dir> [--apply] [--drop-unseen]
```

It drops the packs never played, and the seldom played ones that are costly. Each pack is found by the name its own
file carries (`fourloop` is `4loop.pack`). A pack that a kept pack needs stays. It is never dropped: `base`, `zprobe`,
`markers` (zprobe needs it), `hide engines`, the packs the counts cannot see (unless `--drop-unseen`), and packs not
in the counts at all. Without `--apply` it only prints what it would drop and why. With `--apply` it copies the rest
into the new folder, checks with `tools/loadsim.py` that every kept pack loads, and prints the door's install command.
`USAGE_SET=<set> bash tools/test_pack.sh usage` checks it over a real set with made-up counts.

## What the base does not offer (a base change, not made)

- **The drum engine on a drum slot.** `op1f_riding` has no row for drum engines (kind 12), and the drum's own ride
  record (`op1f_drum_rides`, `op1f_drum_voices_rides`) is not exported. The logs' `drum voices:` lines show the
  engines that sound. Page-only drum engines show nothing.
- **The sequencer chosen for the synth / drum and whether it runs.** Not exported (`op1f_seq_switches` is the base's
  own; `user/pf/.seq` and `.seqslots` lie outside a pack's folders). The pack sees a sequencer's page on the
  sequencer's screen. The logs' `seq: ... this period` lines show the ticks.
- **The current drum slot.** Not exported. Drum effects count as active on any drum slot while the drum is the
  instrument.
- **fx train's wagons** (effects a pack runs at its own places) are not visible to another pack. The logs' `effect:`
  lines count their blocks.
- **Each pack's cost** is kept by the base (frame calls, engine / effect / stage timers), and the logs have it per call.
  From base 81 of my base a pack can read the measured shares (`op1f_usage_of`): the page uses them. The report still takes the
  cost from the logs (us a frame, cycles a block), which are exact; the page's percentages are of the same thing.
- `op1f_riding` on another pack's card works on base 65h (the helper finds any card the base has in use), but its
  header says "this pack's" ask. A base that checked the caller would leave engines, effects and LFOs at 0.

## What counts as time with a pack (usage 7)

Page + sequencer's screen + LFO + view seconds, plus the larger of (a) the seconds its effect or engine was on the master or the
selected slot and (b) the seconds its sound work really ran anywhere (`sound_s`). A pack's effect or engine that sounds
on another track, or inside an fx train wagon, is counted by (b). On a base without `op1f_usage_of` only (a) exists.

Not counted, and why: **a running sequencer** is only counted while its page is on screen (`seq_s`). The base exports no
per-sequencer running signal: `op1f_seq_slot` is the synth slot in view, `op1f_seq_other` hands out the other packs' tables
(whose `playing()` the base does not let a pack call), and the period's tick count is only written to the log (`seq: '<name>'
this period: N tick(s)`, build_r6_seq.cpp `taken[n][C_TICKS]`). Smallest base change: put that tick count, or a running flag,
per card into `Op1fUsage` (module/build_b75_usage.h). The report still reads it from the logs. A hotkey pack's key calls also
cost the base a few cycles, which is why `sound_s` needs a pack with sound parts and 2 per mille or more of the period.

## Version

- **usage 13**: MINUTES counts only use: the seconds in which sound or notes went through the pack. An open page, a look and an idling stage add nothing. One more column in `usage.txt` (`use_s`, last), from 0 at the update; the older counts stay in the file, the page no longer shows them.
- **usage 1**: first version; the report's lean set (`--lean`).
- **usage 2**: the page in settings > PACKS > USAGE, with groups and a drop hint; `usage` joins the report's hotkey set and `--lean`'s keepers.
- **usage 12** (card redone again: 5 lines at 28 px were too large, 12 small lines too much text): the middle, ONE size, 16 px in the unit's own font (the page's text is 10; the card never goes below 12), a title and 7 plain lines, 6 px margins, 26 px apart: `USAGE: WHAT YOU USE` (the brightest: white, underlined) then, in a dimmer grey, `MINUTES = TIME IN USE`, `SOUND % = AUDIO LOAD`, `SCREEN % = DRAWING LOAD`, `MEM K = MEMORY HELD`, `HIGH % = HEAVY PACK`, `0 = NEVER USED, - = NOT COUNTED`, `T1: BACK   HELP: CLOSE`. Each line is what the code does: MINUTES is `us_active` (page, sequencer screen, LFO, look, and the time its effects or engines really ran); SOUND % and SCREEN % are the base's measured shares of the processor and of the display thread (`sound_now`, `screen_now`); MEM K is `itself + working`; "0" is a counted pack with no time (MINUTES; every count is kept across starts, so 0 = never used), "-" a pack the counts cannot see (and the `-` row of a pack with no memory record). That the % columns are a running average of about a minute is on the page's header ("% AVG 1 MIN") and above, not on the card (no room). 1ST KNOB: SORT is the page's own foot. The widest line is 467 of 468 px. Host test: 7 to 8 lines, size 12 to 16, all inside the margins, one white element only (title and its rule) in the drawn pixels; it needs the unit's font (`tools/test_pack.sh usage` sets `NT_FONT` to open-field's `local/stock-content/op_font_34.svg` unless it is set). Host render: `usage12_help_card.png` (SOURCE: host render of the pack's own drawing code, fixture data).
- **usage 11** (card redone: the first one had too much text, too small): HELP (a tap, as seqbank's page takes it) on the page shows a help card of 5 short lines in the unit's own font at 28 px (the page's text is 10), 6 px margins: "MINUTES: TIME IN USE", "% = LOAD, LAST MIN", "- = NOT COUNTED", "1ST KNOB: SORT", "T1: BACK". HELP again or T1 closes the card (T1 again leaves the page); the page's order, scroll and sort stay as they were. The card does not explain NOT SAVING or NEEDS BASE 81+; see below. No foot hint ("HELP: WHAT IS THIS" is 154 px and the foot has 13 px free). Host render: `usage11_help_card.png` (SOURCE: host render of the pack's own drawing code, fixture data).
  - **Leaving the page** (T1 must not be the only way out): the page takes only the 1st knob's turn (scroll) and click (sort), HELP (the card), T1, and their ups; every other key (SYNTH, DRUM, TAPE, MIXER, the sequencer keys, REC, shift + HELP, the other knobs) goes on to TE, which changes the screen and the base closes the page. The card is closed and no tap is left over; the sort stays.
  - **NOT SAVING, what to do**: `usage.txt` could not be read as the pack's own, so nothing is written over it. Delete `usage.txt` in `user/pf/usage` and restart: the pack saves again and the counts start over. The log line for NOT SAVING says the same.
- **usage 10** (stock-base emulator test, base 79): with no `op1f_usage_of` the sort click does nothing, so the foot drops "1ST KNOB: SORT" and says "NEEDS BASE 81+" (128 px) in its place; on my base the foot is as before.
- **usage 9** (hardware check of usage 8): the foot names the way out ("T1: BACK") and the sort hint is shortened to "1ST KNOB: SORT" to make room (125 + 124 + 66 px, the range keeps 92); while the page is up the pack's own row does not count the page's redraw in SOUND % and SCREEN % (it kept 3 to 13 % there), the row keeps its earlier value.
- **usage 8** (design audit, 2026-12-16): the page keeps 6 px clear of the screen's edges (rows 15 px apart, ten still); the header always starts USAGE (hours as "12.3 H", then the starts); NOT SAVING is framed in a 1 px box; the sorted column is underlined (MINUTES, or SOUND % and SCREEN % in cost order); once the costs are read the header says "% AVG 1 MIN" (what the two % columns are); until then the first row of the SOUND column says WAIT (not dots), the order word says MINUTES and the cost order is made the moment the costs arrive. Host render: `USAGE_SHOTS=<folder> NT_FONT=<op_font_34.svg> bash tools/test_pack.sh usage`.
- **usage 7**: effects and engines count as with it when they really ran (any track, the master, a wagon), from the base's measuring unit, not only on the selected slot or the master. One more column in `usage.txt` (`sound_s`, last); older lines still read. Sequencers: no running signal is exported by the base (above).
- **usage 6**: perform's face counts in every mode, not only the tape mode; lanes counts for its native view as well as its console look.
- **usage 5**: a one-line header and ten rows, the legend for '-' and the one key in the foot, packs that left the unit not listed, the window and the cost rule in this README only.
- **usage 4**: fixes from the page's review: '...' until the first cost read (no false 'no cost' in the first 30 s), SOUND % / SCREEN % with the window said (README only since usage 5), the foot as a range, a steady order (made on open and on sort), a cost order on the 1st knob's click, a legend for '-', '<1' under a minute, NOT SAVING when usage.txt cannot be read.
- **usage 3**: the page simplified to data: one list by minutes ("-" for packs the counts cannot see), audio and screen share, memory; no grouping, thresholds or drop hints. `bash tools/test_pack.sh usage` checks the page's rows and minutes against the report's order on `fixture_usage.txt`; `USAGE_SHOTS=<folder> NT_FONT=<op_font_34.svg>` also writes the page as PNGs.
