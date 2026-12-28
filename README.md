# impeccable + patch

English | [中文](README.zh-CN.md)

[impeccable](https://github.com/pbakaus/impeccable) 4.13.1 by Paul Bakaus, with 79 extra rules appended to `SKILL.md`. This is an unofficial, modified copy, not the upstream project.

Each extra rule comes from a real design session where the user found a problem the skill had not stopped. Each rule is written as Cause → Fix → Verify. The full text is in [`patch.md`](patch.md).

1. Build the world's devices at full strength on the first pass.
2. Study real comparable sites before choosing a world.
3. After a rejected round, evolve the incumbent before proposing a rebuild.
4. Confirm the era before building a physical-metaphor world.
5. Check the page's horizontal balance, not only overflow.
6. A semantic colour must appear wherever its label appears; result pages lead with the usable output.
7. Data-driven rows need a count limit; check the share card with the largest real count.
8. Content links, images and code in rendered markdown stay on the page and inside the column.
9. A brand metaphor goes in the mark and the accents, not in the reading surface.
10. A red circle on an icon's corner reads as a notification badge.
11. A selection mode's action bar appears when the mode turns on, not after the first pick.
12. On a phone the main object gets most of the screen; controls collapse to one row each.
13. Automatic language detection still needs a visible manual switch.
14. Beside a film, one ruled column (question, line, chapters); re-check every layout variant after a shared edit.
15. A learning product's look is chosen by the learner's mood, not by the school metaphor.
16. Every band of the page gets the design pass, the footer included.
17. For a series, decide the address of each unit before the first link is public.
18. A page that only routes still answers what, how and what next; the header names the content type.
19. A relation map draws every relation it claims, and joined items sit together.
20. A home screen states each fact once; keep the glance chart and cut its copies.
21. Model the domain process with the user before a stage becomes a "jam".
22. Measure contrast where the text sits, not at the gradient stop a scanner picks.
23. Headline lettering comes from the same medium as the art it sits on; a reference's typeface is part of its look.
24. Centre an icon inside a filled shape by layout and measure the centring; a baseline offset is for inline icons only.
25. In running text, emphasis is the accent colour at regular weight; bold is for labels and headings.
26. Squeeze adjacent full-width punctuation, and set date ranges in a face with a real en dash; polish in enlarged crops, not full pages.
27. On a second request for the same component, render every state and get a look from a reviewer that did not make it; a rearrangement is not a redesign.
28. Check a floating card by where it is, not only by its text, and take its screenshot when it has stopped moving.
29. Read a note about what is missing next to the controls on the same card; name only what is really absent, with one name per thing.
30. Choose a logo from candidates drawn at every shipped size on light and dark grounds; ask of each what else it looks like.
31. Settings store each value on input and say so on the row; a credential gets a free test; a form survives a redraw.
32. A control added to another product's interface sits beside that product's own control for the same job, in its button box; not in a free corner, not inside the content it controls.
33. Records the user keeps apart get one set per view (a row of sets with counts, no "all"); the list, search, secondary sections and export all belong to the open set.
34. Check a switch's off state for 3:1 contrast on both grounds; a switch that waits on another dims and says so; keycaps stay out of the accessible name.
35. When the user is the judge, the answer buttons share one style; a readout beside a growing element takes its final layout from the start; on short phones the main action is in the first screen.
36. A button's label stays on one line: a row inside a container that breaks text anywhere wraps whole items; the browser test checks every button for a label on two lines.
37. A CJK or Thai heading breaks at phrases, never inside a word: wrap each piece after a comma, full stop or space in an inline-block span; Japanese gets `word-break: auto-phrase`; check the hero in zh, ja and th at 1440 and 390.
38. A heading of no-wrap steps takes its size from the longest step; check each step's right edge against its column, not only page overflow.
39. Feature screenshots zoom to the key region on a phone instead of shrinking the whole frame; check at 390 that the key UI is whole.
40. Text with three tiers (the focus, its translation, the context around it) gets three clearly different greys; the context never shares the secondary line's grey. Measure each tier's contrast on its background: the steps differ visibly and the lowest still passes AA.
41. Walk every feature as a user: close each overlay every way and check the host page after; every loading state has a time limit, a message and a retry.
42. A works index shows the real works: capture every work's first viewport before choosing a direction and use the captures as the imagery; never replace a work with a drawn emblem.
43. A canvas that fills a phone screen lets the page scroll past it (`touch-action: pan-y`, never `none`); test it with a real touch swipe, not synthetic pointer events.
44. Sweep a header across every width (320–1300 px, 10 px steps) in every language: nav labels never wrap (`white-space: nowrap`), and below the width where the widest language fits, items become icons or go behind one button.
45. A select draws its own chevron beside its text; focus and hover rules set `background-color`, never the `background` shorthand that wipes it.
46. Loading bars only hold an empty place: once part of an answer has arrived, show it and put one quiet status line under it.
47. A latin-only brand face is used only for latin-script UI languages: switch the whole stack to the system face by `:lang()` for Chinese, Japanese, Korean, Thai and Vietnamese, so digits and latin words never stand in a second face inside a CJK line.
48. A caption that belongs to one grid item lives in that item's cell, never in a parallel grid with the same column count: a breakpoint that reflows the items then reflows the captions too.
49. When choosing an answer also moves on, say so in one line above the choices; where nothing follows, say only what the choice records. The key that moves on elsewhere also works on the empty page after the queue.
50. One icon keeps one meaning across the product and its site; before adding one, check it against the stock icons it could be mistaken for (two stacked rectangles read as "copy").
51. A click on an item in an overview view (a map, a chart, a sky) opens its detail on a card in that view, with its neighbours one click away; it never switches the page to another view. Every group in the overview carries a name.
52. A page-wide Space or Enter shortcut never overrides a focused button; a key that first shows something acts on it only after it has been up for a moment, and never on a held key.
53. A control that can only fail in the current setup (missing key, account, model) is left out; one line says what it would add and links to where to enable it, and the controls return without a reload.
54. A control that removes itself on activation hands the focus to the content that replaced it (a focusable container, no outline), never to a button the same key could press on release.
55. A summary card says each thing once: who asks whom, the questions, why it needs a judgment, then only what the judgment still needs; near-synonym sections merge, empty ones are hidden.
56. A highlight that moves through running text (spoken part, current row, selected tab) changes colour, background or underline only, never weight, padding or letter-spacing, so no word moves.
57. Dimming a part (context lines, past items) lowers its emphasis, not its function: it keeps the same click, select and menu actions, and they act on its own data.
58. A view that redraws when data arrives holds its redraws while a pointer is down on it, so a press is never lost to a rebuilt or moved button.
59. A value that consecutive rows share (a sentence's translation, a date) is printed once for the group, under its last row.
60. A screen about one object gives the object the middle and at least a third of the first viewport; panels stand at the edges and never cover its centre. On a page that teaches, the lesson continues below that first screen.
61. A value that belongs to a part is drawn at the part: a leader line, a pin, or a two-way highlight between a row and its part.
62. When the object carries the colour, the chrome keeps to one accent, one card shape and two faces; state colours appear only on a state. A line diagram does not carry the colour: draw it in colours that mean something.
63. Every value on a demo screen is one an operator could read out: formatted identifiers, units, times and totals that agree; real-world facts come from a source. A page that sells never invents stock, scarcity or delivery times.
64. An interactive stage names its gestures (drag, zoom, keys) in one line on the stage, and gives each one a button.
65. An object screen gets its look from a picture before code, even when it is a working screen; with no image model, a static comp of the first viewport comes first.
66. The ground is chosen against the object's tone (30 points of lightness apart) and the object casts one soft contact shadow; dark is never chosen because the subject is technical.
67. CJK body text sets its line length in `ic` (about 40ic), not `ch`.
68. CJK and Latin are spaced one way across the site: `text-autospace` or typed spaces, never both.
69. A number and its unit never break across a line (no-break space).
70. A centred CJK heading does not centre its trailing full-width mark.
71. Inline code matches the body text's x-height (`font-size-adjust`).
72. A language switch draws its labels in the system font, so a page does not download a CJK webfont for it.
73. A popup comes from one headless-primitive wrapper per kind and renders in a portal; z-index ranks only the 2–3 in-page layers.
74. Colours come only from tokens, in CSS and in script alike, checked by lint from the first commit.
75. A UI text role shares its font stack across controls and independent documents. Check the rendered Chinese, Latin and numeric glyphs.
76. Test enlarged text and fallback fonts at the first layout and after reflow.
77. Keep label boxes clear of shifted hit centres and verify which item opens on tap.
78. Before the first screenshot round, a product screen passes ten checks against the AI look: no side bar on cards, no extra text, no modal over a modal, plain copy, delete what nobody would miss, badges only for exceptions, no layout shift, the whole row clickable, the order real apps use, a skeleton shaped like the loaded screen.
79. A UI change goes to the reviewer as one HTML page: before and after side by side for every theme, language and width, from real builds, with the options and why one was chosen.

## Local type and layout checks

Run `npm test` from this checkout with Playwright and Chromium available. Set `PLAYWRIGHT` to the absolute path of Playwright’s `index.mjs` to use another install. The test checks that `patch.md` and the loaded skill match, then exercises good and broken states in offline fixtures.

Use [inspect-type.mjs](skills/impeccable/scripts/inspect-type.mjs) from a Playwright test on a Chromium page. `inspectType(page, selectors)` returns the computed family, pixel size and actual fonts with glyph counts for each unique selector. `assertRenderedFonts(samples, allowed)` takes approved platform families per selector. Compare successive root sizes with `assertTextGrowth(before, after, selectors)`. See the [test](tests/type-layout.mjs) for examples. The browser checks run when invoked and leave the upstream hook unchanged.

## Blind test result

Same model (claude-sonnet-5-5), same one-line user requests, only the installed skill changes. 6 conditions × 6 tasks × 2 runs = 72 pages. Two reviewers (Claude and Codex) compared screenshots in pairs without knowing which skill made which page. A win counts only when both reviewers pick the same page.

| Condition | Score | vs. no skill (W-T-L, 12 games) |
|---|---|---|
| impeccable + this patch | 0.73 | 8-4-0 |
| impeccable 4.8.0 | 0.67 | 9-2-1 |
| Anthropic frontend-design | 0.54 | 6-5-1 |
| taste-skill | 0.44 | 5-5-2 |
| hallmark | 0.33 | 4-6-2 |
| no skill | 0.28 | — |

Head to head, this patch against plain impeccable is 3 wins, 7 ties and 2 losses. **The difference is within the error.** Do not expect better pages than upstream impeccable from this patch alone. The rules target problems that show up over several review rounds with a user (direction choice, layout balance, links and images), which a one-shot test does not measure.

The tested text named the original project and quoted the user. The published text removes those details. The rules are unchanged.

## Install

```bash
npx github:wifecooky/impeccable
```

This installs the same things as `npx impeccable@4.13.1 install` into `~/.claude` (or `$CLAUDE_CONFIG_DIR`), with the patch already in `SKILL.md`:

- the skill: `skills/impeccable/`
- the 5 upstream agents: `agents/`
- the upstream design detector hook: 3 entries in `settings.json`. Other settings are kept, and a backup is written to `settings.json.bak`.

Options:

- `--force`: replace an existing `~/.claude/skills/impeccable`, for example one installed by upstream.
- `--no-hooks`: install without the hook. On Windows the hook is always skipped.

Without npm:

```bash
git clone https://github.com/wifecooky/impeccable.git
cp -R impeccable/skills/impeccable ~/.claude/skills/
mkdir -p ~/.claude/agents && cp impeccable/agents/*.md ~/.claude/agents/
```

This copies the skill and the agents, but not the hook.

Use it like upstream: `/impeccable build a landing page for a coffee shop…`

The upstream installer (`npx impeccable install` or `update`) overwrites `SKILL.md` and removes the patch. Run `npx github:wifecooky/impeccable --force` again afterwards.

## License

Apache License 2.0, the same as upstream. See [`LICENSE`](LICENSE) and [`NOTICE.md`](NOTICE.md) for the attribution and the list of changes.
