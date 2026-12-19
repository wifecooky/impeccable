# impeccable + patch

English | [中文](README.zh-CN.md)

[impeccable](https://github.com/pbakaus/impeccable) 4.13.1 by Paul Bakaus, with 10 extra rules appended to `SKILL.md`. This is an unofficial, modified copy, not the upstream project.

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
