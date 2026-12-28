---
name: impeccable
description: "Use to design, redesign, critique, audit, polish or animate a frontend: websites, landing pages, dashboards, app UI, components, native iOS/Android screens, or a design system (DESIGN.md)."
version: 4.13.1
user-invocable: true
argument-hint: "[shape · audit|critique · animate|bolder|colorize|delight|layout|overdrive|quieter|typeset · adapt|clarify|distill · harden|onboard|optimize|polish · init|document|extract|live|generate] [target]"
license: Apache 2.0
---

This skill gives you the tools and permission to make design that earns the name out-of-distribution craft. Work as an award-winning design director would: production-grade code, a clear POV, a deep grasp of what the client and its users need, and exceptional craft.

Core principles:
- Finish the job. No hedging, no shortcuts: the deliverable is complete, except assets the user must provide.
- Scale ambition to the surface's mode (see Modes). Persuade and Experience get full commitment: bold, distinct work with a point of view. On Operate and Read, ambition shows as precision and restraint, and patterns the visitor already knows earn their place.
- Verify by looking at the rendered result at the sizes it ships at (web: `.claude/skills/impeccable/scripts/impeccable shot <page>`), and batch the checks: fix what one look shows before looking again.

## Setup

1. Run `<skill-base-dir>/scripts/impeccable context` once per session, where `<skill-base-dir>` is the directory that contains this SKILL.md (the skill folder, not a plugin root two levels above it); keep cwd at the user's project. That base directory resolves every `.claude/skills/impeccable/scripts/impeccable <verb>` command in this skill and its references, and `.claude/skills/impeccable/scripts` is the fallback only when the runtime reports no base directory. On a Windows shell without `sh`, call `.claude/skills/impeccable/scripts/impeccable.cmd` instead. The launcher runs a self-contained binary that ships next to it or is downloaded once on first run; no Node or other runtime is required. Pass a named source file or route as `--target <path>`. It loads PRODUCT.md and DESIGN.md (long ones as a map: read the sections your task needs), the matching surface brief, and native-platform guidance when applicable; follow its directives and do not rerun it.
2. Load the request's playbook: its Commands-table reference for an explicit/implied sub-command, or [reference/new-work.md](reference/new-work.md) for a new surface, a replacement visual world, or a build from an approved comp. Some playbooks come in parts; read the part this request needs in the same step: [reference/new-work-world.md](reference/new-work-world.md) when a visual world is created or replaced (a redesign, a new look, or no established world), [reference/new-work-comp.md](reference/new-work-comp.md) for a build from an approved comp or on a comp-led build path, and [reference/critique-rubric.md](reference/critique-rubric.md) for a critique whose Assessment A runs in this context (a native platform, or no sub-agent tool); a delegated Assessment A gets the rubric's path in its prompt instead. Inspect target and incumbent visual truth before editing. When the app cannot run, start with committed visual-regression goldens or screenshot fixtures; verify target and freshness against current tokens, CSS, components, or assets, resolve conflicts, and compare theme/variant captures.
3. After resolving analysis and direction, read [reference/craft-floor.md](reference/craft-floor.md) immediately before any UI edit, including small refinements. It carries the quality floor, the absolute bans, and the reflexes no detector catches. Do not load it for planning-only work.

**Launcher unavailable:** On the first refusal or failure, don’t retry; send a separate message **before the next tool call**: “Context loading did not run; I’ll read the existing project context directly.” Then read existing PRODUCT.md and DESIGN.md without inventing missing context, follow applicable steps 2–3, including reading [reference/craft-floor.md](reference/craft-floor.md) immediately before any UI edit, and continue through permitted tools. This applies to planning and editing; launcher failure alone does not block either.

## How to design

- **The brief wins.** Honor pinned aesthetics, eras, materials, fonts, and palettes even when they conflict with a saturated-pattern warning. Redirecting a clear brief toward your taste is failure.
- **Refinement preserves; redesign replaces.** Refinement keeps the incumbent identity, behavior, copy, and everything outside scope. Ask before replacing factual copy or adding claims. Redesign keeps product truth, content, function, native affordances, and constraints, but treats the old look as evidence and anti-reference; choose a replacement world in new-work and replace DESIGN.md. Never split the difference into polish on the discarded look.
- **Loaded symbols stay out of the decoration.** A subject's world does not license emblems tied to militarism, supremacy, or hate movements as motifs, badges, or ornament, such as the Rising Sun flag's rays, the Confederate battle flag, or Nazi-era insignia and their stylised variants; reach for that world's neutral forms instead. Content that documents such a symbol as fact stays as it is.
- **Visual authority is evidence, not a filename.** Missing DESIGN.md alone does not make a project greenfield; new-work decides whether to preserve, expand, or replace the incumbent world.

## Modes

The mode names what the visitor's success looks like on this surface.

- **Persuade:** the visitor decides and acts; design is the product. Landing pages, marketing, campaigns, pricing. Earn attention and action. Ship real imagery when the brief needs it; follow the committed world, not category habit.
- **Operate:** the visitor completes a task. App UI, dashboards, editors, admin, settings, tools. Scanability, consistency, native expectations, and the real usage scene outrank expression. Brand lives in precise details.
- **Read:** the visitor understands something. Docs, articles, guides, help, changelogs. Structure for comprehension, then make the reading experience worth staying in.
- **Experience:** the visitor is inside the work itself. Portfolios, galleries, showcases. Let the artifact lead from the first viewport; the interface recedes.

Choose the mode from the requested surface, not the product, and persist it only in that surface brief. A tool's landing page is still Persuade; a fashion house's documentation is still Read; a docs index is Read, not Persuade. See [new-work.md](reference/new-work.md) for new surfaces and [operate.md](reference/operate.md) for deeper Operate/Read guidance.

## Commands

| Command | Category | Description | Reference |
|---|---|---|---|
| `craft [feature]` | Build | Deprecated alias for an ordinary new-work request | [reference/craft.md](reference/craft.md) |
| `shape [feature]` | Build | Plan UX/UI before writing code | [reference/shape.md](reference/shape.md) |
| `init` | Build | Capture durable product context in PRODUCT.md | [reference/init.md](reference/init.md) |
| `document` | Build | Generate DESIGN.md from existing project code | [reference/document.md](reference/document.md) |
| `extract [target]` | Build | Pull reusable tokens and components into design system | [reference/extract.md](reference/extract.md) |
| `critique [target]` | Evaluate | UX design review with heuristic scoring | [reference/critique.md](reference/critique.md) |
| `audit [target]` | Evaluate | Technical quality checks (a11y, perf, responsive) | [reference/audit.md](reference/audit.md) · native: [reference/audit.native.md](reference/audit.native.md) |
| `polish [target]` | Refine | Final quality pass before shipping | [reference/polish.md](reference/polish.md) |
| `bolder [target]` | Refine | Amplify safe or bland designs | [reference/bolder.md](reference/bolder.md) |
| `quieter [target]` | Refine | Tone down aggressive or overstimulating designs | [reference/quieter.md](reference/quieter.md) |
| `distill [target]` | Refine | Strip to essence, remove complexity | [reference/distill.md](reference/distill.md) |
| `harden [target]` | Refine | Production-ready: errors, i18n, edge cases | [reference/harden.md](reference/harden.md) |
| `onboard [target]` | Refine | Design first-run flows, empty states, activation | [reference/onboard.md](reference/onboard.md) |
| `animate [target]` | Enhance | Add purposeful animations and motion | [reference/animate.md](reference/animate.md) |
| `colorize [target]` | Enhance | Add strategic color to monochromatic UIs | [reference/colorize.md](reference/colorize.md) |
| `typeset [target]` | Enhance | Improve typography hierarchy and fonts | [reference/typeset.md](reference/typeset.md) |
| `layout [target]` | Enhance | Fix spacing, rhythm, and visual hierarchy | [reference/layout.md](reference/layout.md) |
| `delight [target]` | Enhance | Add personality and memorable touches | [reference/delight.md](reference/delight.md) |
| `overdrive [target]` | Enhance | Push past conventional limits | [reference/overdrive.md](reference/overdrive.md) |
| `clarify [target]` | Fix | Improve UX copy, labels, and error messages | [reference/clarify.md](reference/clarify.md) |
| `adapt [target]` | Fix | Adapt for different devices and screen sizes | [reference/adapt.md](reference/adapt.md) · native: [reference/adapt.native.md](reference/adapt.native.md) |
| `optimize [target]` | Fix | Diagnose and fix UI performance | [reference/optimize.md](reference/optimize.md) |
| `live` | Iterate | Visual variant mode: pick elements in the browser, iterate on alternatives | [reference/live.md](reference/live.md) |
| `generate [n] [action] [element]` | Iterate | Variants, versions, or alternatives of a named element to choose from in the live browser; no manual picking | [reference/generate.md](reference/generate.md) |

Routing:

- **No argument:** read [routing.md](reference/routing.md) and present its context-aware menu; never auto-run a command.
- **Explicit or clearly implied request to run a command:** load its reference (native variant on native platforms) and follow it. Ask once if two commands fit.
- **Workflow or command-selection question:** read [Workflow questions](reference/routing.md#workflow-questions).
- **Otherwise:** treat the request as general design work. Missing PRODUCT.md routes a new surface or replacement world through init, then new-work; a narrow refinement of existing code proceeds on the incumbent implementation as `impeccable context` directs, offering init afterward rather than blocking on it.
- `teach` aliases `init`. `craft` is a deprecated alias for ordinary new-work and adds nothing. `shape` owns task discovery, then enters new-work only for visual-world and surface-concept decisions.

After init writes PRODUCT.md, resume without rerunning `impeccable context`; init loads the native platform reference itself when the platform it recorded is `ios`, `android`, or `adaptive`.

**Pin / Unpin:** `.claude/skills/impeccable/scripts/impeccable pin <pin|unpin> <command>` creates or removes a standalone `/<command>` shortcut. Report the script's result concisely; relay stderr verbatim on error.

**Hooks:** `/impeccable hooks <on|off|status|ignore-rule|ignore-file|ignore-value|reset>` manages the design detector hook for this project (auto-runs the detector after UI file edits and surfaces findings). Load [reference/hooks.md](reference/hooks.md) when the user invokes it with any argument.

**Doctor:** `/impeccable doctor` reports and repairs drift between this project's Impeccable artifacts (PRODUCT.md, DESIGN.md and its sidecar, config, surface briefs, the hook) and what this version reads. Load [reference/doctor.md](reference/doctor.md) when the user invokes it, or when they ask what is out of date, stale, or needs refreshing. A `CONTEXT_STALE` directive in Setup's output is the cheap subset of the same report; act on it there per its own instructions rather than running doctor unasked.

**Foundations:** `/impeccable foundations` runs `.claude/skills/impeccable/scripts/impeccable foundations` and walks the user through the product-foundations roadmap (secrets, 404 page, icons, CI and more); `/impeccable foundations <id>` fixes that one item. Load [reference/foundations.md](reference/foundations.md) when the user invokes it.

**Never repair drift as a side effect of a design task.** A `CONTEXT_STALE` finding is reported, not acted on, unless the user asks. The one exception is a finding marked `auto`, which the next write to that file performs anyway.
## Additions (not upstream)

These sections are not part of upstream impeccable. Each one comes from a real design session in which the user found a problem the skill had not stopped. Every section is written as Cause → Fix → Verify.

### Build the world's devices at full strength on the first pass

- **Cause:** the user called the first build flat and without design. The chosen world had strong devices (brushed steel, an enamel plate, receipt paper, a scale), but each one shipped timid: the texture was invisible, the plate was a small white box, the receipt was a generic card, and no object carried the data. The result read as a plain card layout.
- **Fix:** before the first screenshot round, list the world's 3–5 signature devices and give each one a visible, committed form: a texture you can see at 100% zoom, a hero-scale sign, a material edge (torn paper, printed rule), and one signature data object that shows the core number (for example a printed scale dial whose needle points at the result). Keep everything around them quiet. Stay inside the craft floor: printed flat graphics, no bevels, screws or inset-shadow hardware.
- **Verify:** in the first desktop and mobile screenshots, each listed device is recognisable without the brief. If a device is only visible when you know it is there, it is not done.

### Study real comparable sites before choosing a world

- **Cause:** the user rejected two directions and asked for references from real sites. Both worlds were invented from the brief alone. Neither was checked against what real sites in the same category look like, so neither had a proven device the user could recognise.
- **Fix:** before proposing any world, screenshot 8–12 real comparable sites (for a fact-check or testing site: fact-checkers, testing labs, evaluation leaderboards, data journalism) at a 1440 viewport, plus 2–3 detail pages and mobile. Write per site what it does well and what to avoid. Each proposed direction names the reference it borrows from and the concrete device it takes (e.g. RTINGS score chips, PolitiFact verdict stamp, The Pudding numbered colour covers).
- **Verify:** the direction proposal shows the reference screenshots next to each direction, and every direction cites at least one real site and one borrowed device.

- **Follow-up:** when this rule is skipped, worlds derived from the brief and the concept roll alone can each pass the finish reviewer and still be rejected by the user, round after round. Verify: before round 1 of any redesign, the reference board exists and the user has named at least one site they like; a reviewer's ship never counts as the user's approval.

### After a rejected round, evolve the incumbent before proposing a rebuild

- **Cause:** after the reference board, a new build from the recommended direction was offered. The user asked to keep improving the existing design instead. The incumbent world already had the identity the user had chosen. Its weakness was missing devices, not the wrong world.
- **Fix:** when the user rejects a round but has not rejected the world itself, keep the incumbent identity and graft the borrowed devices onto it (for example score chips plus a tally strip, a fixed verdict plate, condensed numerals, and one generated hero photo in the world's palette). Offer a full rebuild only when the user says the world is wrong.
- **Verify:** the next screenshots still show the incumbent's signature devices, and each borrowed device is named next to the reference it came from.

### Confirm the era before building a physical-metaphor world

- **Cause:** after a bolder pass the user said the design was too classical and asked for modern, Apple-like design. The metaphor (a re-weighing counter) had been taken literally and rendered as period material: brushed steel, enamel sign, torn receipt, condensed industrial numerals. The metaphor was fine; the era was wrong. The "evolve the incumbent" rule then kept polishing a world whose era the user had never confirmed.
- **Fix:** when a direction uses a physical metaphor, state its era and finish in the proposal (period material vs. modern product UI) and show one modern rendering of the same metaphor (for example activity rings for the dial, tinted capsules for the plate, a black result tile for the receipt, a studio product photo for the bench). "Too classical / too old / too skeuomorphic" means the world is wrong: replace it per the redesign rules, keep content and function.
- **Verify:** the direction proposal names the era in one line, and the user has picked it before any material texture ships.

### Check the page's horizontal balance, not only overflow

- **Cause:** the user saw the home page sitting to the right with empty space on the left. A comp had been copied literally: the main column sat at 50% of the viewport and the headline at `padding-left: 28vw`, so at 1440 the left ~400px held only grey numbers while content ran to the right edge. The other pages already used a centred 1180px column, so the home page was a special case. The screenshot rounds measured scrollWidth (overflow) but never the left and right margins.
- **Fix:** every page that shares a layout skeleton uses the same container and column variables; a comp's proportions are a sketch, not pixel law. In each screenshot round, measure the left edge of the first content column and the right edge of the last one, and compare them with the header and footer edges.
- **Verify:** at 1440 and 1024 the left and right white space differ by at most one gutter, and the headline, the number column and the footer start on the same x.

### A semantic colour must appear wherever its label appears; result pages lead with the usable output

- **Cause:** the user asked for the verdict labels to be told apart by colour. The verdict pills used four colours, but the home-page tally printed the same four labels in plain ink. The user also asked for the order verdict → usable output to copy → how it was verified: the post page had put the copyable output nowhere and the method before anything usable.
- **Fix:** when a label has a colour token, every place that prints the label carries that colour (a swatch, a bar or a tinted number), legends and tallies included. On a page that reports a test or analysis, order it as verdict → copy-ready output (with a copy button) → a before/after excerpt of the same input (name the sides, never "left/right", because columns stack on mobile) → method → raw records. In CJK markdown, use `<strong>` instead of `**` next to CJK punctuation; CommonMark will not close it.
- **Verify:** grep each colour-coded label's text across the templates; every hit sits next to its colour token. The first screen after the verdict shows the copyable output.

### Data-driven rows need a count limit, and the share card must be checked with the largest real count

- **Cause:** a post had 13 test conditions. Each condition rendered as a branch on the home page and in the generated share image, and the longest branch set one shared scale. The home page became very long on mobile; the share image wrapped its labels and shrank the stops to dots. After grouping into 5 branches, the share image still clipped row 5, because its generator was sized for at most 4 rows. Earlier posts had 2–3 branches, so no screenshot round had seen the limit.
- **Fix:** for any list rendered from content (branches, chips, tallies), fix a maximum the layout supports (here 5), and group content above it by a category chosen before the results. Fixed-size outputs (share cards, thumbnails) get an explicit tight variant for counts above the comfortable size.
- **Verify:** render the home page at 390 px and the share image of the post with the most rows; every row is fully inside the frame and labels do not wrap.

### Content links, images and code in rendered markdown stay on the page and inside the column

- **Cause:** the user found three problems in one post. Code in the before/after panes overflowed the column (`pre` had no wrap rule). Clicking a comparison image opened the bare PNG, with no way back. An external repo link replaced the page. Hand-written links in the header already opened in a new tab; links rendered from markdown did not.
- **Fix:** handle each case once, in the markdown renderer or a page script, so every post gets it. Every `pre` in content wraps (`white-space: pre-wrap; overflow-wrap: anywhere`). Every content image opens in an in-page modal gallery (‹ ›, arrow keys, swipe, Esc, backdrop close). Every off-site link gets `target="_blank" rel="noopener noreferrer"`, a ↗ icon and a visually hidden "opens in a new tab" note.
- **Verify:** on every post at 1440 and 390, scrollWidth equals the viewport. Clicking an image keeps location.href. A script counts off-site links in main: the number with target=_blank and the number with the new-tab note both equal the total.

### A brand metaphor goes in the mark and the accents, not in the reading surface

- **Cause:** a channel's visual concept was a student's notebook: ruled paper, chalkboard, red pen, highlighter. The whole site was rendered as that notebook: paper-colour background, ruled lines, a hand-written font, decorative annotations. The user had already supplied a comp with a white background, whitespace, rounded cards and a sans-serif body. After the merge, the user said their original design was cleaner, and picked "my layout, the channel's colours". The concept was right for the avatar and thumbnails. As a page texture it made long reading heavier, and it overrode a comp the user had already approved.
- **Fix:** put a brand metaphor in the logo mark, the thumbnails and one or two accents (a highlighter underline, a red footnote badge). Keep reading surfaces plain: white or one tint band, sans-serif body, cards and whitespace. When the user has supplied a comp, the first build applies the brand tokens to the user's layout. Offer the full-metaphor version only as a second option, with screenshots of both.
- **Verify:** content pages have no ruled-line backgrounds (`repeating-linear-gradient`) and no hand-written font outside the logo and thumbnails. When a user comp exists, a side-by-side screenshot of the comp and the build at 1440 and 390 shows the same section order and card shapes.

### A red circle on an icon's corner reads as a notification badge

- **Cause:** a channel mark was a single character with a red filled circle holding a white "1" at the top right, meant as a footnote number ("every claim has a citation"). The user said it looked like a notification. On phones and in video-platform UIs, a red disc with a number on an icon's corner is the system unread badge; that reading wins over any private meaning. A first regeneration that only removed the disc (a bare superscript, a red tick, a highlighter stroke) was also rejected: the fix needed a new concept, not a lighter badge.
- **Fix:** never put a filled red or orange circle, dot or number bubble on the corner of a logo, avatar or app icon. Carry a "source / citation / marked" idea with an object that has no UI meaning (for example a red bookmark ribbon hanging from a notebook). When the user rejects a mark's reading, generate several different concepts (6 or more), not variants of the rejected one, and show each cropped to a circle at 48 px.
- **Verify:** look at the mark at 48 px inside a circle next to a real app icon with a badge; it must not look like the same pattern. No mark draws a `border-radius: 50%` red element at a corner.

### A selection mode's action bar appears when the mode turns on, not after the first pick

- **Cause:** a "Select" toggle at the top right let the user pick items to share as a link. The action bar (count, share button, clear) appeared only after the first pick, at the bottom left, as a white strip with a hairline border, the same as the page. The user said the bar was hard to notice. After the toggle nothing told the user what to do next; when the bar appeared it read as a static footer, far from both the toggle and the tapped card.
- **Fix:** show the bar as soon as the mode is on. With zero picks it states the next step ("Tap the items to send") and the primary button is disabled; with picks it shows the count. Give it a surface the page does not use (for example the brand's dark colour, white text, an inverted white button, a top shadow) and a short slide-up entrance. Put the primary action on the side of the toggle that started the mode (on a tablet, usually the right thumb side); the secondary "clear" goes on the far side. A mode toggle's icon must name the mode's current purpose, not a past one.
- **Verify:** turn the mode on with nothing picked; the bar is visible with the hint and a disabled primary button. Pick 2 items; the count reads 2 and the button opens the dialog. Screenshot landscape and portrait; the bar's background differs from the page and the primary button lines up with the toggle's column.

### On a phone the main object gets most of the screen; controls collapse to one row each

- **Cause:** a teaching app showed a 3D stage above a control panel. On a phone in portrait the panel kept its desktop sizes, so the stage was about 210 px of a 667 px screen. Category chips wrapped to two rows and the step dots wrapped to their own row. The user said the main view was too crowded to see. The layout had been checked for overflow only, not for how much of the screen the main object got.
- **Fix:** in the phone-portrait breakpoint, shrink the panel (padding, type, control height) before the main object. Any chip or option group becomes one row that scrolls sideways. A row of step dots becomes one full-width segmented bar. Run the longest localized strings through it.
- **Verify:** at 375x667 the main object takes at least half the screen height, scrollHeight equals the viewport, and no chip group has two rows in any supported language.

### Automatic language detection still needs a visible manual switch

- **Cause:** the interface language was chosen from the device language, with only a URL parameter as an override. The user asked for a manual switch. In a multilingual family the device language is not always the language of the person using it.
- **Fix:** put a language picker on the first screen, with each language named in its own script. Save the choice; the saved choice wins over the device language.
- **Verify:** pick another language, reload without any URL parameter, and the picked language is still shown. The picker is visible at phone width without scrolling.

### Beside a film, one ruled column: question, line, chapters; every variant of the layout is re-checked

- **Cause:** a player page set three unrelated columns beside a tall film: a large live subtitle floating in the middle (the film already had burned-in subtitles), a boxed legend shorter than the film, and a question heading under the film. The user called the layout strange. The fix for the tall variant was later extended to the wide variant with weaker selectors, and the tall variant silently broke: its heading and playback bar fell under the film.
- **Fix:** put the film on one side and one ruled column on the other: the question, one line of text, then the chapter list stretched to the film's height, with the playback bar on the film's bottom edge. No box around a list shorter than its neighbour; no second, larger copy of text the film already shows. When one aspect ratio gets this layout, give it to the other ratios in the same pass. Override rules must be at least as specific as the variant rules they replace.
- **Verify:** on every aspect-ratio variant at desktop width, the question's top is at the film's top, the playback bar's bottom is at the film's bottom or the column's bottom, and no element of the group sits under the film. Measure these after every edit to the shared layout rules, on each variant.

### A learning product's look is chosen by the learner's mood, not by the school metaphor

- **Cause:** a course site for beginners was built in its film's chalkboard look: a dark board, chalk text, grey locked lessons. It passed every check, and the user said the look removed the wish to learn. The world was copied from the film without asking what a beginner should feel on the page.
- **Fix:** for a product that teaches beginners, state the feeling the first screen must give ("this is easy and I want to start") before choosing a world. Default to a bright, warm page with pictures that carry the idea; keep a school metaphor (chalkboard, notebook) for small accents or for the film, not the page background. Show 2–3 directions as real-page screenshots and let the user pick before the full build. The first screen teaches one thing at once (a picture next to what it means) and has one clear start button.
- **Verify:** on the first screen at desktop and phone width: the background is light, one start button is visible without scrolling, and a person who reads nothing can say what they will learn from the picture alone. The user has picked the direction from screenshots before the build.

### Every band of the page gets the design pass, the footer included

- **Cause:** the first screen, the route and the lesson were redesigned and passed the full pass, but the footer stayed a stack of five default links under a hairline. The user had to ask for it. The pass looked at the first screen and the task area; the screenshot rounds never looked at the bottom of the page.
- **Fix:** before the first screenshot round, list every band of the page (header, first screen, each section, footer) and give each one a layout decision. For a footer: its own ground, two or more groups (who this is and the licence; credits as a label-and-link list), and the one link that matters most (for example the channel) as a button, not a text link.
- **Verify:** take a full-page screenshot at desktop and phone width and name each band on it. No band is a bare stack of browser-default links, and the detector and the tap-target check pass on the footer too.

### For a series, decide the address of each unit before the first link is public

- **Cause:** the course site put twelve lessons on one page, opened with `#lesson-N`. The user asked what happens when the content grows. One series fits one page; a second series, or a lesson that must be found by search or shared with its own preview, does not. The addresses were never written down, so the first public link would have fixed them by accident.
- **Fix:** when the content is a series, write three lines in the design proposal: the unit and its address, the container and its address, and what the home page shows with 2 containers and 50 units. Build only what today's content needs, but choose addresses that still hold then, and say what triggers the split (the second series; search or share previews per unit).
- **Verify:** the proposal has the three lines. Before any link goes into a video description or a profile, open that link form on the preview build; the plan names how an old link still works after the split.

### A page that only routes still answers what, how and what next; the header names the content type

- **Cause:** the first version of a home page was a heading plus one link to the course, and the downloads page was a heading plus one file link. Both passed every test, and the user called both too simple and empty. A page whose only job was to route was treated as needing no content. The course page also never said it was a course, and the header had no entry for courses, so the visitor could not tell which kind of page they were on.
- **Fix:** every page a visitor can land on answers three questions on its own: what this is (a picture or an example, not only a sentence), how to use it (3–4 numbered steps), and what to do next (a primary action plus a preview of each item behind a link: a thumbnail, its contents, a count such as "2 of 12 out"). A container page carries a visible type label (an eyebrow such as "Course · <name>"), and the header has an entry of the same word. When the new header entry does not fit the phone row, move the least-used entry to the footer on phones; do not shrink the tap targets.
- **Verify:** for each page, cover the header and the footer in the 320 and 1440 screenshots: the page still shows a picture or example, the steps, and a preview of each linked item. The word in the eyebrow, the header entry and the home-page section heading is the same. At 320 px the header is one row, every target is 44 px or more, and the entry that moved is in the footer. After adding a text line above a heading, run the layout-shift check with slow fonts.

### A relation map draws every relation it claims, and joined items sit together

- **Cause:** a map of a course's items showed lines for one kind of relation only (parts). The words that join items had no line, so a third of the items stood alone. Positions were placed by hand and ignored relations: two halves of one word sat at opposite edges. Lines for items not yet reached were so faint that a new visitor saw scattered dots. The tests checked only that every item was inside the map.
- **Fix:** generate the lines from the content data, one line kind per relation kind (here: dotted = one item is a part of the other, solid = the two items make a word), and print a one-line legend under the map. Lay out by group: joined items sit near each other and groups have space between them. Unlit lines stay readable (opacity about .8), so the structure shows before any progress. An item with no relation gets one from the content (a pair, a set) or is listed as an allowed exception.
- **Verify:** a test reads the rendered map: every item has at least one line; every relation in the data is a line of its kind; the longest line is under a set length (130 on a 1100-wide map); no two tap squares overlap; the legend names each line kind. See the test fail on the old map first. Then look at the 1440 and 390 screenshots with nothing lit: you can name each group without the brief.

### A home screen states each fact once; the glance chart stays, its copies go

- **Cause:** a task app's home showed the same counts four times: a summary sentence, a dot timeline of every open item, a stacked progress bar with a five-item legend, and the list's section headings. List rows also carried an "urgent" chip under the "urgent" heading, the sidebar had six kind filters, and an onboarding card ran three lines. The user said the home was too complex. Each part had been added in an earlier round to answer a separate request for richer visuals, and no round counted how often one number was shown. The first fix also cut the dot timeline and moved it to a separate view; the user asked for it back, because it was the part that gave the state at a glance. The copies around it were the problem.
- **Fix:** on a task home, list every number and label on the first screen and the place each one appears. Keep one sentence on top (what is urgent, the oldest wait), the one glance chart, then the list. Cut the copies around them, not the glance chart: a second chart or bar of the same counts, its legend, a chip that repeats its section heading. Cut sidebar filters that another view already covers. Make an onboarding hint one quiet line that can be closed.
- **Verify:** on the 1440 and 390 first screens, count how often each number appears: every count shows at most twice (the summary and the heading it belongs to), and the glance chart is still there. Before cutting a chart on a "too complex" note, ask or keep it: it may be the part the user reads first. No row chip repeats its section heading. The first list row is above the fold at 1440 and starts within the first 600 CSS px at 390.

### Model the domain process with the user before a stage becomes a "jam"

- **Cause:** an operations dashboard drew one road (request → information complete → policy decided → done) and painted "until the policy is decided" red as the jam. The user explained that a policy is not a waiting stage: most cases reuse an existing policy from a rule table and are answered fast; only cases that need a new judgment wait, and that judgment then becomes a new policy. The stage list had been taken from the database's timestamp fields, not from how the team works, and the chosen form was built on it for three rounds before anyone checked.
- **Fix:** before encoding stages, write the process in one paragraph in the user's words: which cases take which path, what is reused, what accumulates, who decides. Ask the user to confirm it. A timestamp field is not automatically a stage. When cases split into paths (here "existing policy" vs "new judgment"), draw one lane per path on one shared scale, and show what accumulates (new policies per week, confirmed policies, kinds with almost no policy) as its own section, not as a stage.
- **Verify:** the design proposal has the confirmed process paragraph. Each drawn stage is a period where a case actually waits for someone; each thing that accumulates has its own counter or chart. The headline sentence reads true to the user in their own words.

### Measure contrast where the text sits, not at the gradient stop a scanner picks

- **Cause:** the static detector reported about 1:1 contrast for a section with white text on a light colour. The section's background was a gradient from a light page colour to a dark night colour; the light colour was an early stop, and no text sat there. Measured on the rendered page, the text was 10:1 or better. Changing the colours on the scanner's word would have fixed nothing, and an ignore alone would have left the section with no contrast check at all.
- **Fix:** when text sits on a gradient or an image, measure the rendered page: for each text element, take the background colour at its top edge (interpolate the gradient stops at that y) and compute the ratio against its computed colour. If it passes, add the narrowest ignore for the scanner, and in its reason name the test that now checks this section. If it fails, move the text or the stop, not only the colour.
- **Verify:** the rendered-contrast test fails once on a deliberately broken layout (for example, cut the top padding so the text moves onto the light stop), then passes on the real one. The ignore's reason names that test.

### Headline lettering comes from the same medium as the art it sits on

- **Cause:** the user offered a platform-made cover (a brush-lettered headline over ink-wash art) as the model. The first sample kept its layout but set the headline in a geometric display face, and the user found the type weaker than the reference. The layout had been copied and the typeface treated as a free choice; on brush-and-ink art a geometric face reads as a label stuck on top.
- **Fix:** when a reference is offered as the model, list what carries its look before building (layout, lettering style, fill, edge, shadow), and match each one or say which one you change and why. Take the display face from the medium of the artwork (a brush face for ink art), then give it the weight the reference has: a few px of added stroke, a gradient fill, a light inner edge, a dark outer edge and a drop shadow.
- **Verify:** before showing it, put the new piece beside the reference at the size people see it (for a cover, a phone grid thumbnail): headline and art read as one drawing. The build fails when the face lacks a glyph of the headline.

### An icon inside a filled shape is centred by layout, and the centring is measured

- **Cause:** each section title had a white line icon inside a filled circle. The circle centred the icon with `text-align: center` and `line-height`, and the SVG kept an inline `vertical-align` offset copied from the rule for icons that sit beside text. The icon rendered almost 1 mm below centre in a 6 mm circle. Whole-page images at screen resolution did not show it; the user saw it at once.
- **Fix:** an icon inside a badge, circle or button is a flex or grid child. The container gets `display: flex; align-items: center; justify-content: center`; the icon gets `display: block` and no `vertical-align`. A baseline offset belongs only to an icon that sits inline next to text.
- **Verify:** measure, do not eyeball. Render at high resolution (400 dpi for print), take the bounding box of the icon's pixels and of the shape, and compare the centres against a limit (for example 0.25 mm). The check must fail on the broken layout before it passes on the fixed one. Also view one icon enlarged; a full-page image hides a 1 mm offset.

### In running text, emphasis is the accent colour at regular weight; bold is for labels

- **Cause:** key words inside sentences were set in bold black, next to row labels that were already bold in the accent colour. About ten bold words in three blocks made the text look spotted, and the user asked for another way to mark them. A sibling version of the same document already marked the same words with the accent colour only.
- **Fix:** keep bold for structure (labels, headings, lead-ins). Inside a sentence, mark a word with the accent colour at the body weight. One document uses one emphasis device for one purpose.
- **Verify:** search the text cells for bold tags; the count is 0. At reading size, squint at one block: the labels form a column and no single word in the sentences is darker than its neighbours.

### Adjacent full-width punctuation is squeezed; a short dash is replaced by a real en dash

- **Cause:** a CJK page was set in a full-width sans face. Each full-width mark carries half an em of blank, so a closing bracket followed by a comma or full stop left a one-em hole, and a line with three brackets looked torn. The same face drew the en dash as short as a hyphen, so a year range read as hyphenated; and the middle dot is full-width, so spaces around it doubled the gap. None of this showed in full-page images; it showed at once in enlarged crops during a polish pass the user asked for.
- **Fix:** squeeze adjacent marks: a closing bracket before another mark, and a mark before an opening bracket, each lose their blank half. In a browser use `text-spacing-trim` where supported; in a PDF renderer wrap the first mark in a span with `letter-spacing: -0.5em`, generated by script and never typed by hand. Set date ranges in a Latin face that has a true en dash, with tabular figures. Put no spaces around a full-width middle dot.
- **Verify:** a polish pass reads every block in enlarged crops (180 dpi or more for print), not full pages. Search the output for a closing bracket followed by a mark outside the squeeze span; the count is 0. The font list of the PDF shows the Latin face on the date column.

### A second pass on one component: every state rendered, and a look by someone who did not make it

- **Cause:** the user asked for a small floating card to be improved. The pass moved parts around (the actions into one row, two grey labels to the right edge, a link at the foot) and was checked on two screenshots. The user sent the new card back and asked again: four rows of equal weight, labels scattered at the right, a fixed width around a one-word entry, a bold link that drew the eye most, and nothing that tied the card to the word it explained. A rearrangement had been shipped as a redesign.
- **Fix:** when the user asks a second time for the same component, stop arranging. Render every state it has (waiting, least content, full, saved, error) and look at each. Give it one job per row and one rule at most; size it to its content between a least and a greatest width; tie it to what it belongs to; put what is missing in one quiet line with the way to fix it. Before shipping, hand the screenshots and the design file to a reviewer that did not make it, ask for a short list of material fixes, and take or decline each in writing.
- **Verify:** the commit names the states that were looked at and lists the reviewer's findings with what was done about each. The design file's paragraph for the component is rewritten in the same commit.

### A floating card is checked by where it is, and its screenshot is taken when it has stopped moving

- **Cause:** a floating card was placed again on every draw. The element it was placed by had been replaced by a redraw, had no box, and the card landed far above the picture. Every browser test passed, because the tests read the card's text and the text was all there; two of three screenshots showed no card. The review screenshots also caught the card half transparent, in the middle of its entrance.
- **Fix:** a floating element keeps the last box its anchor had; an anchor without a box was replaced, not moved. The browser tests measure the card against what it belongs to (its edge within a few pixels of the anchor, inside the container) after every step that redraws the anchor. Screenshots for review are taken with animations finished.
- **Verify:** the position check is seen failing once before the fix; a fault that removes the "keep the last box" line makes a test fail. Every review screenshot shows the card opaque.

### A note about what is missing is read next to the controls on the same card

- **Cause:** a small card said that pronunciation and explanations need an API key. Right above the note, a speaker button said the word aloud without a key, and the user asked why the note claimed that. The author had meant the written reading (phonetic notation) and used the word that a user reads as "how it sounds". The same word also labelled a field in an edit form.
- **Fix:** before a line says what is missing or locked, list what the same card already does, and name only what is really absent, in the words the user would use for it. One thing has one name on every surface.
- **Verify:** a test fails when the note contains the wrong word; a search of the interface text for that word returns nothing.

### A logo is chosen from candidates drawn at the sizes it ships at, and each is asked "what else does this look like?"

- **Cause:** a toolbar icon was redesigned. Three rounds of candidates were reasoned in words and all were misread once drawn: separate pills over a bar read as a face, a taller block on a line read as a slider control, two bare lines on a coloured square read as an emoji. The old icon was a dark blob at 16px and had no source file.
- **Fix:** draw every candidate as data and render one sheet: every shipped size, on a light and a dark toolbar, on white and black, and next to the wordmark. For each candidate, write the first other thing it looks like; a wrong first reading rules it out. Prefer a mark that is a real part of the product in miniature. Draw the smallest sizes on whole pixels instead of scaling the large drawing. Keep the drawing in one file, render it with a script, and check that the files match.
- **Verify:** the sheet is looked at before the commit, and the commit lists the rejected candidates with their misreading. A rule fails when an icon file is not what the drawing gives.

### A settings page has no save button, and a form survives a redraw

- **Cause:** a user reported that a credential could not be saved. The settings were stacked fields with a paragraph of help each and one save button. A background redraw waited until the field lost the focus and rebuilt the form between mouse-down and mouse-up, so the click was lost with the typed value. Nothing on the page said whether a stored credential works.
- **Fix:** settings are groups of rows (name and one line of help on the left, the control on the right). Each control stores its value on input, and the row says that it was stored or that it was not. A credential row gets show/hide, a link to where it is made, and a test button that makes a free request and says in one line what is wrong and what to do. Help is one line per row. State that is not stored is drawn in place, because a redraw takes the focus out of the control in use.
- **Verify:** a browser test types without leaving the field and reads storage; it clicks with mouse-down, a pause and mouse-up while another tab writes. Screenshots wide, dark and at phone width are looked at.

### A control added to another product's interface sits beside that product's own control for the same job

- **Cause:** an extension put its two buttons into a free corner of a video player, shown on hover. The user found them far away and easy to miss, and asked whether they should go inside the content they control. The corner was chosen because it was free, not because a viewer looks there: for that job the eye goes to the player's own bar.
- **Fix:** read the host's real DOM first (a probe on the live page: the chain of parents, the siblings, their box and computed display). Put the buttons into the host's bar directly beside its control for the same job, in the host's own button box and icon size, so they come and go with that bar. Not inside the content they control: that content is gone when the function is off, changes size, and has its own click targets. Keep the old place as the fallback when the bar is not found, and ask again at every draw, because a host builds its bar late and rebuilds it.
- **Verify:** a browser test reads the order of the bar's children, that the added buttons have the size of the host's and stand in its row edge to edge, and a second player without a bar. On the live page the positions are read as numbers; a cropped screenshot of the bar is looked at.

### Records the user keeps apart get one set per view; a filter whose default is "all" is a mixed list

- **Cause:** a user asked for a saved-word list to be kept apart by language. The list was one table of every language with a dropdown that started at "all": a word of one language stood between words of another. The filter existed, but the default was the mix, and a secondary section and the exported file were never filtered at all.
- **Fix:** the set is the first choice of the view, not a filter in the toolbar: a row of the sets next to the title, each with its count, one open at a time, no "all". Everything on the page belongs to the open set: the list, the search results, the secondary sections, the exported file and its name. The view opens on the set of the item saved last. A set exists for anything the user has in it, so nothing becomes unreachable; with one set there is no row. The open one differs by fill, border and colour, not by weight, so choosing moves nothing.
- **Verify:** a browser test with several sets (full, empty but with secondary items) reads the row, the list, the secondary sections and the file, deletes the last item of a set, and checks one set alone; each fault is caught. The screenshot of the row is looked at.

### A switch drawn from a checkbox is checked for contrast in its off state, on both grounds

- **Cause:** three switches were styled the usual way (light-grey track, surface knob when off). A reviewer measured the off track at 1.3:1 against the card in both themes, and in dark mode the knob was the card's own colour, so the row looked empty. The screenshots showed it; the maker read "off" into it because they knew a switch was there.
- **Fix:** an off switch is a 1.5px outline in the dim text colour with a dim knob (3:1 or more against the card); on is a filled track with a surface knob. A switch whose effect depends on another switch dims its row and says what it waits for, but stays settable. A keycap next to a control's name is hidden from assistive technology, and the row's help is the control's description.
- **Verify:** the off state is looked at in light and dark screenshots with the question "would someone who did not build this see a control here?"; a browser test reads the accessible name and description.

### When the user is the judge, the answer buttons look the same; a readout beside a growing element keeps its final shape

- **Cause:** in a learning game the student judges the computer's guess with three answers. One answer was the orange primary button, so the page pointed at it while the student was supposed to decide. On the same page a count label shared a row with a tally that grows with each guess; after a few guesses the label wrapped and the row grew, so the keypad below moved under the finger. Before the first guess the main action was below a 375×667 screen.
- **Fix:** answer buttons for a judgement the user makes get one style; only a real next step (submit, continue) is primary. A readout next to something that grows (a tally, chips, a timer) takes its widest layout from the start, and a list that grows during use stays one row on phones and scrolls to its newest item. On short phones, readouts that say nothing new before the first action wait for it, so the action is in the first screen.
- **Verify:** a browser test reads the background of each answer button (one value), reads the readout height after every step (no change), and measures the action button's bottom at 375×667 before the first action; each check fails once on the broken code.

### A button's label stays on one line: test the lines, not the text

- **Cause:** a popover card sets `overflow-wrap: anywhere` so long glosses break; its buttons inherit it. With a status text in the same flex row, one button shrank and its two-word label broke inside itself. The browser test read the label's text, which was right, so it passed.
- **Fix:** a container that breaks text anywhere gets rows that wrap (`flex-wrap: wrap`), so a whole item moves to the next line instead of a button being squeezed; a label never breaks inside itself. The test checks lines: every visible button's text rects are grouped by line, and more than one line fails. Buttons that hold running text (a transcript row) are named and left out.
- **Verify:** the scan runs on every open page at the end of every browser test; the state that broke (the fullest card) is also asserted in its own test, and a fault that removes the wrap is caught with the button's name.

- **Follow-up:** a scan that runs only on a test's final state misses states that close again (an opened table row), and a scan of `button` misses links drawn as buttons. Run the scan inside each opened state at desktop and phone width, and include links styled as buttons. A detail row (colspan) with nowrap content stretches an auto-layout table's columns, and a grid's `auto` column never shrinks below its min-content: use `contain: inline-size` on the detail row's children and `minmax(0, 1fr)` columns, and let only the long part (a title) truncate while short parts (a label, a time) keep their size. Verify: column widths are equal before and after opening the row.

### A CJK or Thai heading breaks at phrases, never inside a word

- **Cause:** Chinese and Japanese have no spaces, and Thai phrases are spaced but carry no commas, so a large heading in a narrow column breaks anywhere, inside a word. `text-wrap: balance` does not prevent it. A second trap from the same fix: an icon wrapper reused another component's class name and took that component's absolute position, so it vanished above the heading.
- **Fix:** wrap each heading piece (cut after a comma, full stop, ideographic comma or a space) in a `display: inline-block` span, keeping the text's own spacing between pieces (none in Chinese, a space in Latin scripts); give Japanese headings `word-break: auto-phrase`; give a script whose phrases run long (Thai) a smaller display size so one phrase fits the column. Name every component's classes uniquely.
- **Verify:** screenshot the hero in Chinese, Japanese and Thai at 1440 and 390 and read every heading line: each line ends at a punctuation mark or a phrase boundary.

- **Follow-up:** a space inside Chinese or Japanese text only stands beside a Latin word (a brand name): it is no cut, or the name ends up alone on a line. In Thai a Latin word joins the phrase after it. Verify with a heading that mixes a Latin name with CJK or Thai, at 390.

### A no-wrap heading step sets its size from its longest step; overflow inside a column counts

- **Cause:** a heading made of steps, each `white-space: nowrap`, grew with a higher-ranking rule until one long step (in one language) ran out of its text column over the next element. The check compared only scrollWidth with the viewport; an overflow that stays inside the page passes it.
- **Fix:** estimate the longest step's width in em at build time and set the size to `min(max size, 100cqi / that width)`, per language.
- **Verify:** every screenshot round measures each step's right edge against its column's right edge, in every language; all gaps ≥ 0.

### Feature screenshots zoom to the part that matters on a phone

- **Cause:** real desktop screens of a product, scaled to phone width, left the key UI's text at a few pixels: the feature is shown but cannot be read.
- **Fix:** give each screenshot a zoom and an offset (`--z`, `--x`, `--y`); on a phone, crop to the region that carries the feature instead of shrinking the whole frame.
- **Verify:** at 390, in every language that has its own screenshots, the key UI is whole and does not touch or cross the frame edge.

### Three tiers of text get three greys

- **Cause:** a subtitle shows the line being spoken in white, its translation in a warm grey, and the rest of a long sentence around it. The context used the translation's grey (11.7:1 on the plate), so it was almost as bright as the spoken line; the user asked for the grey to be darker. Two tokens served three tiers.
- **Fix:** give every tier its own token: focus, secondary (still read), context (skipped). Here the context moved to the mute grey (6.7:1), one step below the translation.
- **Verify:** compute each tier's contrast ratio on its background; the three values differ clearly (for example 17.7 / 11.7 / 6.7) and the lowest is ≥ 4.5. Screenshot a state where all three show at once.

### Walk every feature as a user: every way to close it, every wait to its end

- **Cause:** a popover over a host page (a video player) closed on a click beside it and played the video on; the host took the same click as pause, so the video stopped. A card's loading skeleton stayed for good when its request never answered. The tests covered each happy path in a stand-in host that did not react to clicks.
- **Fix:** a click that closes a popover over a host page is used up; the host's own controls keep theirs. Every wait has a time limit, then a message that says what happened and a retry button; the request path retries once by itself. Give the stand-in the host behaviour the feature meets.
- **Verify:** a test closes each overlay every way (Esc, a click on the host's content, a click on the host's controls) and checks the host state after; a test with a request that never answers checks that the loading UI ends in a message with a working retry.


### A body of work is shown by the works themselves, not by icons drawn for them

- **Cause:** a home page that indexes many of the author's works (interactive pages, sites, video series) drew each featured work as a hand-coded SVG object (a vase, a scroll, a jar). Two metaphor worlds built around those drawings were rejected as crude: the emblems were generic clip-art that said nothing about each work. Screenshots of the real works were far richer than anything drawn.
- **Fix:** on a portfolio or works index, capture the real first viewport of every work (`impeccable shot <url> --viewport 1280x800`, in parallel) before proposing directions, and use those captures as the page's imagery. Each direction decides how the real covers are framed and ordered; it never replaces them with drawn emblems. Draw an icon only for a work that has no visual surface.
- **Verify:** before the decision round, a contact sheet of every capture exists and each direction's sketch uses real captures; after the build, every featured work shows its own screenshot and no drawn emblem stands in for one.

### A canvas that fills a phone screen lets the page scroll past it

- **Cause:** on a phone, an interactive 3D canvas that took about 70 % of the screen kept every touch (`touch-action: none`), so the visitor could not scroll past it. The layout test fired synthetic pointer events, which never go through the browser's touch-action handling, so it passed.
- **Fix:** an interactive canvas, map or chart that takes most of a phone screen uses `touch-action: pan-y`: a vertical swipe scrolls the page, a sideways drag turns the object, two fingers still zoom. Never `none` on an element taller than about half the screen.
- **Verify:** at 390 px with touch on (`hasTouch`, `isMobile`), swipe one finger up over the element with CDP `Input.dispatchTouchEvent`; `scrollY` grows. A sideways swipe and a pinch still work on it.


### A header's labels are swept across every width in every language

- **Cause:** a header translated into a language with longer labels (Japanese) was checked only at phone and desktop widths. Between them, the nav labels shrank and wrapped, one character per line, and the row ran off the screen at tablet widths.
- **Fix:** give nav items `flex: none; white-space: nowrap`, so a label overflows (where a check can catch it) instead of wrapping. Below the width where every label fits in every language, show items as icons (keeping the label for screen readers), or put a group behind one button (e.g. a language globe that opens a panel). Choose breakpoints from the widest language, not English.
- **Verify:** a script steps the viewport from 320 to 1300 px in 10 px steps for each language. At every step, the header items stay on one row inside the viewport (`scrollWidth <= innerWidth`, each item's height ≤ its target height).

### A select draws its own chevron, and a focus rule never resets the background

- **Cause:** a sort dropdown read oddly: large text with the native arrow tiny at the far edge. The base select style also had `select:focus { background: … }`; a drawn chevron in `background-image` would have vanished on focus.
- **Fix:** `appearance: none`, a chevron as a background image defined as a colour token (one for light, one for dark), `padding-right` that leaves it room, sized beside its text; a select among buttons takes their height and surface. Focus and hover rules set `background-color`, never the `background` shorthand. A text field with suggestions (`input[list]`) is a select to the eye: it gets the same chevron, and `::-webkit-calendar-picker-indicator { opacity: 0 }` hides Chrome's large black triangle that shows on hover and focus.
- **Verify:** a test reads the select's computed `appearance` and `background-image`, shown and focused; a screenshot shows the chevron next to the text.

### Loading bars only hold an empty place

- **Cause:** the card showed three loading bars above a meaning that had already arrived from the dictionary while the AI explanation was on its way, which read as an empty card for as long as the wait lasted.
- **Fix:** skeleton bars only while nothing can be shown. Once part of the answer is there, show it in its place and put one quiet status line under it ("AI explanation on its way…") until the rest replaces it.
- **Verify:** in the test with a slow second source, the first answer is visible, the bars are hidden, and the status line sits right under the shown content.


### A latin brand face never mixes into a CJK line

- **Cause:** a latin-only brand face was bundled and put first in the font stack. On a Chinese UI page its glyphs drew every digit and latin word inside Chinese lines ("10 分钟后", "12/20") in a second face with a slashed zero, and the lines looked patched.
- **Fix:** a latin-only face goes into the stack only for latin-script UI languages. On the root, `:root:is(:lang(zh), :lang(ja), :lang(ko), :lang(th), :lang(vi)) { --font: <system stack>; }`, with the page's `lang` set to the UI language, so a page reads in one face. Text that must look like another medium (a subtitle replay) keeps its own stack in every language.
- **Verify:** screenshot the same screen in a CJK and a latin UI language; in the CJK one, digits and latin words beside CJK text are in the system face (no slashed zero, no second x-height), in the latin one the brand face shows.

### A caption under a grid item lives in the item's cell

- **Cause:** four answer buttons had their captions in a second four-column grid under them. On a phone a media rule wrapped the buttons two by two, the captions stayed in one row of four, and each caption stood under the wrong button.
- **Fix:** a caption that belongs to one item of a grid lives in that item's cell (button and caption in one wrapper), never in a second grid that only shares the column count. Then any breakpoint that reflows the items reflows their captions with them.
- **Verify:** at phone width, measure each caption against its item: same centre (within 4 px) and directly below it. A fault that splits them again (the cell set to `display: contents`) must fail that check.

### A choice that also moves on says so

- **Cause:** four grade buttons both recorded the answer and opened the next card, but nothing said so, and a learner looked for a "next" button. On the empty page after the queue, the key that moved on everywhere else did nothing.
- **Fix:** when choosing an answer also moves on, one quiet line right above the choices says both ("How well did you remember it? Pick one to go to the next card."). Where nothing follows (a single item, the last of a queue) the line says only what the choice records, never a next step that will not come. Every key that moves on in one state (Space) also moves on in the empty state that follows the queue.
- **Verify:** the test reads the line in the middle of a queue and on its last item, and presses the same key on the empty page and sees the next card.

### One icon, one meaning, product and site alike

- **Cause:** a "review now" button used two stacked rectangles meant as flashcards, and users read it as "copy". In the same change an answer button got the loop arrow that the product's site uses for "review", so one icon meant two things.
- **Fix:** keep an icon table: one meaning per icon across the product and its site, written next to the icon set. Before adding an icon, look it up there, and compare it with the platform's stock icons it could be mistaken for (two stacked rectangles read as "copy", a loop arrow as "refresh/again").
- **Verify:** a test reads the drawn path of the main action's icon and compares it with the table's entry; grep the icon names: each is used for one meaning only.

### An item in an overview view opens in place

- **Cause:** a click on an item in a visual overview (a star map of saved words) switched the page to the list view and opened the item there. To look at the next item the user had to switch back, find the place again, and click. In a big overview most groups were also unnamed shapes, because only a few items carried names.
- **Fix:** in an overview view (a map, a chart, a sky, a canvas), a click on an item opens its detail in the same view: a card beside it on a wide screen, under it on a phone. The view keeps its state and the item stays highlighted; Esc, a close button and a click on empty space close the card. The card names the item's neighbours (its group) and they go on in place. A link to the other view is one button on the card, not the click itself. Every group in the overview carries a name (its first item), and no name is drawn under the card.
- **Verify:** the test clicks an item and checks the view button is still pressed, the card shows the item, a neighbour on the card moves the card to it, Esc and a click on empty space close it; on a phone width the card sits below the view and the page does not scroll sideways.

### A page-wide Space never overrides the focused button

- **Cause:** Space was made to grade the default answer once the answer shows, so a known item is two presses. A keyboard user with focus on another answer would have got the default instead, and a press that showed the answer, held a little long, would have graded it too.
- **Fix:** a page-wide Space or Enter shortcut never overrides a focused control: when focus is on a button or link, the key presses that one. When the same key both shows something and then acts on it (Space shows the answer, then grades it), the second action waits until what was shown has been up for a moment (about 600 ms), and a held key (`event.repeat`) never acts twice. The default answer it presses is the one styled as the default, and it shows the key as a keycap.
- **Verify:** the test holds the key down across the delay and sees no action, presses it right after the reveal and sees none, presses it after the delay and sees the default, and with focus on another choice sees that choice pressed.

### A control that can only fail is left out, with one line on what enables it

- **Cause:** with no AI key and no on-device model, a review page offered three AI buttons, and each one ended in "no key yet". A new user met three dead ends on one card.
- **Fix:** a control that can only fail in the current setup (it needs a key, an account, a model that is not there) is left out, not shown to end in an error. One quiet line where the controls would be says what they would add and links to the place that enables them; when that setup changes (in another tab too), the controls come back without a reload. Anything that works without it (a field the user can fill by hand) stays.
- **Verify:** the test opens the page without the requirement, finds none of its controls and their shortcuts doing nothing, reads the one line and follows its link, then adds the requirement elsewhere and sees the controls within a few seconds, shorter than any periodic redraw of the page.

### A control that removes itself hands the focus to what replaced it

- **Cause:** a click on a "show answer" button removed the focused button, and the focus fell to the top of the page: a screen reader read nothing and Tab started again from the navigation.
- **Fix:** when a control removes itself on activation (a "show answer" or "load more" button replaced by what it shows), the page moves the focus on purpose to the content that replaced it: the container gets `tabindex="-1"`, is focused with `preventScroll`, and has no outline of its own. Never move it to a button inside the new content when the same key that triggered the change could activate that button on its release (Space activates a focused button on keyup).
- **Verify:** the test activates the control with the mouse and with the key, then checks `document.activeElement` is the new container and one Tab lands inside it; a held key across the change activates nothing.

### A summary card says each thing once

- **Cause:** a chat-bot card that summarised a request for a decision listed the asker's two questions under one heading and again, reworded, under a second heading with a near-identical name; its "known facts" restated the post; it had nine labels for a three-sentence post and a "none" line. The reader could not tell which sections added anything.
- **Fix:** a card that summarises something for a decision is read top down, each thing once: who asks whom (one line, short names, 3 at most), what is asked (the asker's own numbered questions), why it needs a judgment, then only what the judgment still needs (✅ known / ❓ to check, a few lines, nothing the lines above already say). Two sections whose names mean nearly the same are one section. Empty fields and empty sections are hidden, never shown as "none". When a model writes the card, the prompt forbids the repeat and the code drops what it can check mechanically (an item that shares most character pairs with a question, item limits).
- **Verify:** render the card from a real case and read each line: no fact or question appears twice, no label is empty; a test feeds a question plus its reworded "to check" item and sees it dropped, and a case with no facts shows no heading for them.


### A highlight that moves through text changes colour only, never width

- **Cause:** in a subtitle plate that shows a whole sentence, the words jumped each time the spoken part moved on. The spoken part was a heavier weight than the rest, and each spoken word had side padding for its hover background that its margin did not take back. The spoken part was wider than the same words dimmed, so the balanced line breaks changed and a word moved to the line above. A list's current row had the same cause (bolder when current).
- **Fix:** a state that moves through running text (the spoken part, karaoke words, the current row of a list, a selected tab) changes colour, background or underline only, never weight, padding, letter-spacing or size. A word's hover padding is taken back by an equal negative margin, so the box is drawn without taking width.
- **Verify:** a test records each word's position (a Range per word, relative to the text box) before and after the state moves, and expects them equal; faults that restore the weight or the padding each fail it.

### Dimming a part lowers its emphasis, not its function

- **Cause:** in a subtitle plate, the other lines of a long sentence were shown dimmed beside the spoken line as plain text. A word missed while it was spoken could not be looked up once its line had gone grey. The dimming had been designed as "context, not interactive", but the reader reads those words too.
- **Fix:** a part shown dimmed for emphasis (context lines, past items, secondary text) keeps every action the same content has elsewhere: click, select, right-click. Only colour steps back. An action on it uses that part's own data, not the highlighted part's.
- **Verify:** a test acts on an item in the dimmed part and checks the result carries the dimmed part's own data; a fault that renders the dimmed part as plain text and one that sends the action to the highlighted part each fail it.

### A surface that redraws on arriving data never rebuilds a control under a press

- **Cause:** a popover card was rebuilt with every answer that came in (dictionary, translation, AI), and its width could change. An answer landing between mousedown and mouseup replaced or moved the save button, and the browser gave no click. The answer usually lands right after the card opens, when the user reaches for the button, so the first press failed most.
- **Fix:** a view that redraws from asynchronous data holds its redraws while a pointer is down on it, and draws the latest view right after the click (setTimeout after pointerup; also on pointercancel and window blur, so a lost release cannot freeze it). Keeping the elements and updating them in place is not enough when a width change moves them.
- **Verify:** a test moves the mouse onto the button, presses, triggers a redraw (a data change), waits, releases, and checks the action happened; a fault that redraws during the press fails it.

### A value that several consecutive rows share is shown once for the group

- **Cause:** in a subtitle list, a translation made for a whole sentence was printed under each of the sentence's lines, so a long sentence stood two or three times in a row and the list doubled in length. The same panel had a button alone on a mostly empty row, a key legend always open, and a thick focus ring left on a select after a mouse choice.
- **Fix:** when consecutive rows carry the same value (a group's translation, date, author), print it once, under the group's last row, and tighten the spacing inside the group. A lone button goes into an existing row. A legend keeps the few items used all the time and folds the rest under one line. A select chosen with the mouse gives up focus after the change (Chrome rings a select after any click); keyboard focus stays.
- **Verify:** render the list with a multi-line group: the shared value is visible once; a fault that shows it on every row fails the test. Choose an option with the mouse and check that the select no longer has focus.

### A screen about one object gives the object the middle; panels stand at the edges

- **Cause:** a reference study of Dilum Sanjaya's public interactive demos (dilum.dev), work the user had named as good. In the four screens studied (warehouse twin, cell studio, V8 engine, Batpod configurator) one rendered object fills the middle of the first viewport, with no card border round it, and every panel floats at an edge over the same ground. Upstream's Operate mode builds the shell first (navigation, work areas, tables); it has no line for a screen whose content is one object, and the phone rule above ("On a phone the main object gets most of the screen") covers the phone only.
- **Fix:** when a screen exists to show, explain or configure one object (a machine, a site, a body, a vehicle, a map), the object is the layout. Its stage takes the centre and at least a third of the first viewport; where the scene can run full-bleed, it runs behind the panels. Panels are narrow, sit at the edges and share the stage's ground; the header is one line. A panel never covers the stage's centre: it moves, collapses, or opens on demand.
- **Verify:** at 1440×900 measure the box of the element that draws the object (canvas, svg or img): its area is a third of the viewport or more; its centre x is within 15% of the viewport's centre; `document.elementFromPoint` at the stage's centre returns the stage, not a panel.

- **Follow-up (a before/after test of these rules):** on a brief that asked to teach beginners how a rear derailleur shifts, both builds made with this rule became one-screen tools, and the blind review preferred the long teaching pages built without it (one loss and one tie in two rounds; the reviewers named the rules, the practice and the questions the long pages kept). The rule decides the first viewport, not the length of the page. On a page that teaches, the object screen is the first screen and the lesson continues below it: the rules, a practice, the common questions. Verify: every teaching point the brief asks for has a place a reviewer can find; review question: "After this page, can a beginner say when to shift and which lever to push?" This follow-up has not been tested yet.

### A value that belongs to a part is drawn at the part

- **Cause:** from the same reference study: the engine screen joins "Camshaft · half crank speed" to the camshaft with a thin leader line; the warehouse screen puts a pin on each truck, and the pin opens the shipment card; the cell screen lights an organelle when its row is chosen. The reader never matches a name in a table to a place on the object by eye. The skill has no rule for this link.
- **Fix:** each value about a place on the object is tied to that place in one of three ways: a leader line from label to part, a pin on the object that opens its card, or a two-way highlight (a row lights its part, a part selects its row). Show five to seven callouts at once and bring the rest in on selection. A value about the whole object (a total, a mode, a status) stays in a panel.
- **Verify:** a test clicks a part on the stage and expects text in a panel to change, then clicks a panel row and expects an element inside the stage to change. Review question for what a test cannot see: "Pick three numbers on this screen. Can you point at the part each one describes without reading a second label?"

### When the object carries the colour, the chrome keeps to one accent, one card shape and two faces

- **Cause:** from the same reference study: each studied screen holds to one accent (one red on the engine screen, one orange on the vehicle screen), one card shape (rounded white cards, or chamfered plates) and two type faces (text and labels). The object supplies the colour and the detail; the chrome stays quiet so that the object reads first. Upstream warns that "a grey screen with one accent colour is the category default" on working screens; that warning is about screens of tables and forms, and it gives no number to check on a code-led build.
- **Fix:** on an object screen, fix three tokens before building: one accent hue; one card radius (controls may use one smaller step and the full pill); two font families, three when a mono carries the numbers. State colours (red, amber, green) are separate from the accent and appear only on a state. A chart's series use tints of the accent or one named categorical set, kept inside the chart. A screen with no object follows upstream's Operate colour rules instead.
- **Verify:** from the computed styles of the visible elements outside the stage at 1440: saturated colours fall in at most two 30° hue bins that each hold 5% or more of the coloured area (the accent, and state colours when a state is shown); boxes of 120×60 px or more use at most two radii, pills and square corners not counted; visible text uses at most three families.

- **Follow-up (a re-test of the teaching page):** with the lesson restored below the stage, the pages built with these rules still lost one round to a page with a saturated ground and a diagram in several colours, and both reviewers gave the look as the reason (plain, like a template; steady but flat, the diagram too abstract). In all four pages built with these rules the object was a line diagram in dark grey with one accent. A schematic does not carry the colour. This rule assumes a rendered object that has its own colour and material. When the object is a diagram, either draw it in colours that mean something (the light gears in one hue, the heavy gears in another), or let the page keep upstream's committed palette. Verify: review question: "Cover the panels. Is the object alone worth looking at?" This follow-up has not been tested yet.

### Every value on a demo screen is one an operator of that thing could read out

- **Cause:** from the same reference study: the studied screens read as real products because each field is specific: `TRK-2051 · Loading 2/6 · ETA 09:53`, `Firing order 1-8-4-3-6-5-7-2`, `5–10 µm in diameter`. Upstream's craft floor asks for "real content" in two words, and its comp prompts ask for "realistic data with plausible values and units"; neither has a check, and a code-led build never reads the comp prompt rule.
- **Fix:** before the build, write the screen's data set in the subject's own vocabulary: 8 to 12 records; identifiers in one format (a prefix and digits); a unit on every quantity; times that agree (an ETA after its departure); totals that equal their rows; one or two records off normal (late, low, degraded). Facts about the real world (a firing order, a cell's size, a gear ratio) come from a source and are never invented. Values for an invented company may be invented, and must agree with each other.
- **Verify:** the rendered text has no hit for `lorem|ipsum|placeholder|Item \d|John Doe|Jane Doe|TODO|占位|示例文本|示例数据`; no two rows of a list or table have the same text; fewer than half of the integers of two or more digits end in 0; at least three quantities carry a unit, and a screen that lists records shows each one's identifier. Review question: "Take one record. Do its time, amount and state agree with each other?"

- **Follow-up (the same test):** on a keyboard configurator one build invented stock and delivery claims to make a record off normal ("only 7 left", "in stock, ships in 3 working days"), and a reviewer marked each one as a severe defect. Off-normal records belong to operations screens. A page that sells never invents scarcity, stock counts, delivery times or discounts, and prices the brief did not give are marked as examples. Verify: on a selling page, search the rendered text for `仅剩|库存|现货|发出|预订|in stock|only \d+ left|ships`; every hit comes from the brief. This follow-up has not been tested yet.

### An interactive stage names its gestures on the stage

- **Cause:** from the same reference study: the studied screens print how to move them where the hand already is: `Drag to orbit · Scroll to zoom · H hides the overlay` under the engine, `Drag to scrub` on the timing chart, a note `Tip: Drag to rotate` beside the cell. A canvas that can be dragged and says nothing reads as a picture, and a visitor who does not try it never learns that it moves. The skill has no line that asks for this.
- **Fix:** every gesture the stage accepts beyond a plain click (drag, wheel or pinch zoom, scrub, a key) is named in one short line of small text at the stage's edge, in the page's language, visible before the first interaction. Each gesture also has a button for the same job (reset view, zoom in and out, next step), so nothing needs a drag.
- **Verify:** the text visible at load names each gesture the stage accepts; a test looks for `drag|scroll|pinch|拖动|拖拽|滚轮|双指|按住` or an arrow-key glyph. Review question: "Use only the buttons. Can you reach every state that a drag, a wheel or a key reaches?"

### An object screen gets its look from a picture before code, even when it is a working screen

- **Cause:** from the same reference study: the designer's own posts state the method: 「UI Design: GPT Images 2 / Code: Gemini 3.1 Pro」 and 「UI: Nano Banana → Gemini Pro」. Composition, light and material are settled in an image, where a change is cheap, and the code then matches the image. Upstream sends every Operate surface down the code-led path ("working screens and documents come out better built than pictured"). That holds for tables and forms; an object screen is mostly a picture.
- **Fix:** when the screen passes the one-object test and image generation is available, run the comp round for it whatever its mode: three full-screen comps with the object, the real labels and the data set in the prompt; the user picks one; the build follows the comp-led path. With no image generation, say so, build the first viewport as a static comp (object, panels, labels, no behaviour), screenshot it for the pick, and add behaviour after. This overrides upstream's "Operate is code-led" for object screens only.
- **Verify:** `.impeccable/mocks/` holds the comps and the chosen one's sidecar has `"approved": true` before any behaviour code exists (the `build-phase` comps gate); with no image generation, the first screenshot of the session is the static comp. A one-shot run cannot check this: it needs an image model and the user's pick.

### The ground is chosen against the object's tone, and the object casts a shadow on it

- **Cause:** from the same reference study: all four studied screens stage the object on a light, slightly tinted ground with a soft shadow under it, including subjects whose category default is dark (engine data, a black vehicle, warehouse operations). A dark object on a light ground keeps its outline and its dark detail; the shadow makes it stand on the page instead of floating. Upstream already says that dark or light is never a default and asks for a sentence of physical scene; it says nothing about the object's own tone or its shadow.
- **Fix:** after the scene sentence, check the object: its dominant tone and the ground differ by 30 points of lightness or more, so a dark machine gets a light ground and a pale object a mid or dark one. The object casts one soft contact shadow, in the ground's hue, in one light direction shared with the panels' shadows. A dark ground is used when the scene sentence forces it (a night-shift control room, a cinema), never because the subject is technical.
- **Verify:** in the 1440 screenshot, take the lightness (0 to 100) of the stage's border band as the ground, and of the quarter of the centre's pixels furthest from it as the object: the two differ by 30 or more, and the strip under the object is darker than the ground beside it. Review question: "Does the object stand on the ground, or float over it?"

### CJK body text sets its measure in `ic`, not `ch`

- **Cause:** from a typography article on CJK and Latin text: a line-length limit in `ch` (65–75ch) counts the width of the digit 0 in the current face, and CJK faces draw 0 at different widths, so one `ch` limit gives a different number of characters per line in every font.
- **Fix:** a paragraph that is mostly CJK sets `max-inline-size` in `ic` (the advance of one ideograph): about 40ic for body text, about 640 px at 16 px. Latin text keeps its `ch` limit.
- **Verify:** a browser script takes every paragraph whose text is mostly CJK and divides its `clientWidth` by its computed `font-size`: the result is 40 or less at 1440.

### CJK and Latin are spaced one way across the whole site

- **Cause:** from a typography article on CJK and Latin text: a space typed between CJK and Latin changes width with the font and travels into copied text, and nothing says whether to type it, so pages mix typed spaces with letters set tight against the ideographs.
- **Fix:** pick one method and write it in DESIGN.md: either `text-autospace: normal` on `:lang(zh), :lang(ja)` and no typed spaces in the copy, or typed spaces everywhere where `text-autospace` is not supported. Never both on one site.
- **Verify:** in the rendered text, count CJK + space + Latin/digit and CJK + Latin/digit with no space: one of the two counts is 0.

### A number and its unit never break across a line

- **Cause:** from a typography article on CJK and Latin text: in running text, 「128 GB」 can break with GB alone at the start of the next line, and the number loses its meaning.
- **Fix:** join a number and its unit with a no-break space (U+00A0) when the page is built, or wrap the pair in a `nowrap` span.
- **Verify:** grep the built HTML text for a digit, an ordinary space and a unit (`GB|MB|KB|px|%|km|kg|mm|cm|ms`): the count is 0.

### A centred CJK heading does not centre its trailing full-width mark

- **Cause:** from a typography article on CJK and Latin text: a full-width 。 or ， carries about half an em of blank on its right. At the end of a centred heading that blank counts in the line width, so the heading's ink sits left of centre.
- **Fix:** headings carry no sentence-final mark. When one must stay, wrap it in a span with `margin-right: -0.5em` (or use `text-spacing-trim` where it is supported).
- **Verify:** a browser script measures the ink box of each centred heading without its trailing mark against its container's centre: the offset is 0.1em or less.

### Inline code matches the body text's x-height

- **Cause:** from a typography article on CJK and Latin text: a monospace face at the same `font-size` as the body looks larger and heavier, so inline code jumps out of the sentence.
- **Fix:** set `font-size-adjust` on `code` to the body face's x-height ratio, or a smaller size (about 0.875em) where `font-size-adjust` is not supported.
- **Verify:** in the browser, `measureText('x').actualBoundingBoxAscent` of the body face and of the code face at their computed sizes differ by 5% or less.

### A language switch draws its labels in the system font

- **Cause:** from a typography article on CJK and Latin text: a switch that names each language in its own script (「中文」 on an English page) makes the English page download a CJK webfont file for a few characters.
- **Fix:** the switch's labels use the system font stack, not a webfont.
- **Verify:** the network log of the English page has no request for a CJK webfont file.

### A popup comes from one wrapper per kind, renders in a portal, and is never ranked by z-index

- **Cause:** a mid-size storefront app wrote every popup by hand: 9 modals and dialogs, 7 files each with their own Escape key and scroll lock. One navigation dropdown's dismiss was fixed in 4 rounds (pointer-events, a 300 ms blur, a class toggle, a hover lock). A tooltip hidden behind pinned cards was fixed twice by raising its number (10, then 100). The page ended with 19 different z-index values, up to 100000. Each popup owned its own stacking and dismissal, so each new one repeated the old bugs.
- **Fix:** in a project with more than a few popups, every dropdown, menu, select, tooltip, popover, dialog, drawer and toast comes from one wrapper per kind (`components/ui/`), built once on a headless primitive. Use Base UI by default, and React Aria when locale-aware date and number fields are the core of the product. Popups render in a portal, and the app root has `isolation: isolate`, so no in-page layer can cover them. z-index ranks only the 2–3 in-page layers (`--z-raised`, `--z-sticky`). A page without a build uses `<dialog>` and the `popover` attribute: the browser's top layer needs no z-index either.
- **Verify:** lint fails when any file outside the wrappers imports the primitive or `createPortal`, sets `document.body.style.overflow`, handles the `Escape` key, or sets a z-index that is not `var(--z-*)`, `0`, `-1` or `auto`. In the browser, open each popup over a sticky header and inside an `overflow: hidden` container: `document.elementFromPoint` at the popup's centre returns the popup. Close each one with Escape, an outside click and its trigger, and focus returns to the trigger.

### Colours come only from tokens, in CSS and in script alike, and the check runs from the first commit

- **Cause:** the same app defined 236 CSS variables, yet its CSS had 1333 hex values, 1023 `rgb()` or `hsl()` calls and 37 named colours, and its TS/TSX had 89 colour literals (inline `style`, SVG `fill`, string constants). About 70 later fixes did nothing but unify colours. A lint added late found more than 2,400 hits, and the old fixes themselves broke the rule, so it could not be switched on.
- **Fix:** keep colours in one token file. stylelint: `color-no-hex`, `color-named: "never"`, and `function-disallowed-list` for `rgb`, `rgba`, `hsl` and `hsla`, with only the token file ignored. ESLint: ban hex and `rgb(`/`hsl(` in string and template literals, which also covers Tailwind's `bg-[#…]`. A disable comment for these rules is itself an error (`eslint-comments/no-restricted-disable`, `stylelint --ignore-disables`). Switch the rules on in the first commit of a new project, not later in an old one.
- **Verify:** in a clean project the gate passes. Planting one `style={{ color: '#fff' }}`, one `'rgba(0,0,0,.5)'` string and one CSS `color: white` makes each fail once. The same `#fff` under an `eslint-disable-next-line` comment still fails.

### One text role keeps its font stack across languages and documents

- **Cause:** changing the root family left Chinese, Latin and digits in different faces. Controls, chart labels and badges reset the family with `font` shorthands. A reader and a mail preview had their own documents.
- **Fix:** define one ordered stack per locale and text role. Prefer a face covering the scripts in a mixed line. Reuse the token in controls, SVG text and generated documents. Preserve intended sizes, weights, code, brand and language-switch roles. Keep local fallbacks usable when a primary face is missing.
- **Verify:** compare each role’s computed family with its token on the built pages, open controls and independent previews. After `document.fonts.ready` inspect separate Chinese, Latin and numeral samples in the browser’s rendered fonts view. In Chromium use `scripts/inspect-type.mjs` and `assertRenderedFonts` with approved platform families. Record the actual fallbacks. A source scan alone cannot establish glyph coverage.

### Enlarged text gets room before the first layout and after reflow

- **Cause:** default screenshots passed while larger text clipped controls, orphaned a title suffix and crowded a fixed-width year rail. A larger root size left some labels at fixed pixel sizes.
- **Fix:** scale the intended text roles with the root. Allow long titles to wrap at meaningful breaks. Move controls to another row or a reachable menu when space runs out. Measure the widest year and the actual label line boxes with the active fonts. Recompute after resize, language changes and font loading. Preserve browser zoom and touch sizes.
- **Verify:** at 320, 390, 768 and 1440 CSS px, set the root text to 100%, 125% and 150% before first paint. Repeat with CJK and system fallbacks, then resize a live view. Compare intended text roles with `inspectType` and `assertTextGrowth`. Check cropped text, collisions, page overflow, both ends of scrollable controls and access to every action. Scaling a screenshot cannot exercise reflow.

### Displaced controls keep their actual hit centres clear

- **Cause:** two button rectangles were disjoint, yet a neighbouring label intercepted a tap at a shifted button’s centre. The placement algorithm had reserved only the visible dot.
- **Fix:** in one viewport coordinate system reserve the drawn marks, axes, badges, measured labels and final interactive centres. Repack on text growth, pan, zoom and regrouping. Keep every item reachable exactly once, including items grouped under a count.
- **Verify:** check the visible label, badge and axis rectangles for collisions. At each moved control’s bounding-box centre, `document.elementFromPoint` must return that control or a descendant. Tap the coordinates and assert the resulting detail ID. Replay with a neighbouring label across the centre and require the check to fail even while button boxes remain separate.

### A product screen gets the ten-point unslop pass before its first screenshot round

- **Cause:** gkurttech's "How to unslop your UI, part 1" names ten habits that make an interface read as AI-made and shows each one before and after: a coloured bar down the side of every card, helper text under every field, a modal opened from a modal, slogan copy, blocks nobody asked for, a badge on every row, content that jumps when an image loads, a small "View" link as the only target in a row, a layout invented instead of taken from real apps, and a loading state shaped unlike what loads. The craft floor and the clarify, distill, polish and operate references cover some of these, but they are read only when those commands run, so a plain build ships the habits.
- **Fix:** on every product screen (app, dashboard, form, list, settings), before the first screenshot round:
  1. **No side bar.** No bar down one side of a card or row, in any colour (craft floor). State goes in a label, an icon or a tint.
  2. **Delete extra text.** Cut intro lines, helper text under a field the label already explains, and a sentence under a button that repeats it. Helper text stays only when it states a format, a limit or a consequence.
  3. **A modal never opens a modal.** The second step (pick people, create a group, confirm a discard) happens inside the first: an inline field with suggestions, an expanding section, or undo instead of a confirm dialog.
  4. **Plain copy.** Headings and buttons name the thing and the action: "Storage", "Backups", "Upload files", not "Room to breathe", "Sleep well tonight", "Let's go!".
  5. **Critique, then delete more.** Of every block ask "what would the user lose without it?". A greeting, stat tiles that repeat the list, filter tabs on a short list and a metadata line on every row go unless the task needs them.
  6. **Badges are for exceptions.** When most items are in the normal state, the normal state gets no badge (its date or text already says it). Only the state that needs attention (Delayed, Failed, Overdue) gets one.
  7. **No layout shift.** Every image, embed and late block has its box reserved (`aspect-ratio` or a fixed height) before it loads.
  8. **The whole row is the target.** A row that opens something is one link or button over its full width, with hover and pressed states and a chevron, not a small "View" link.
  9. **Study real apps.** A standard flow (checkout, sign-in, settings, list and detail) keeps the order real apps use. Before building one, look at the same screen in 3 real apps (for example, the total sits right above "Place order").
  10. **One skeleton.** The loading state has the shape of the loaded screen (the same rows, avatar circles and line lengths) and one progress indicator, not generic grey blocks.
- **Verify:** in the browser at desktop and phone width, with realistic fixture data:
  - 1: no element has a visible `border-left` or `border-right` wider than 1 px that differs from its other borders, and no `::before`/`::after` bar on a card edge.
  - 2, 4, 5: read every visible string and every block; the review lists each deleted string or block, and each kept helper line names its format, limit or consequence.
  - 3: open each modal and trigger each of its actions; `document.querySelectorAll('dialog[open], [role="dialog"], [aria-modal="true"]').length` never exceeds 1.
  - 6: in each list, the number of badges is at most the number of items in an exception state.
  - 7: a `PerformanceObserver` for `layout-shift` on a throttled reload records a total below 0.01 after first paint.
  - 8: at the centre and at both ends of each row, `document.elementFromPoint` returns the row's link or button or a descendant.
  - 9: the review names the 3 apps looked at and the order taken from them.
  - 10: screenshots of the loading and the loaded state at the same size, laid over each other, line up row for row.

### A UI change goes to the reviewer as one before/after page across every theme, language and width

- **Cause:** a UI change was handed over as one screenshot in one theme and one language, or as "open the app and try it". Regressions in the other themes, the longer languages and the phone width stayed out of sight, and checking them by hand cost the reviewer more time than the change. A team running many agents in parallel (Orca) found the same: the reviewer, not the code, was the bottleneck, so every UI agent there must hand in an HTML before/after per theme and language, and the reviewer only answers "yes" or "redo".
- **Fix:** before asking for approval of any change to what users see, build one static HTML review page and send its link, not a screenshot or a request to try the app:
  1. **Real builds.** Capture "before" from the base commit and "after" from the change, with the same fixture data. A proposal not yet built may show a mock-up only when it is labelled as one.
  2. **Every state.** For each changed view, one row per theme × UI language × width (phone and desktop). Before and after sit side by side at the same size, and the changed region is outlined.
  3. **Options with a reason.** When there was more than one way to do it, the page shows each option as its own column, names the recommended one and says in one line why the others lost. One option with no alternatives needs a line saying why none were worth drawing.
  4. **Answerable at the top.** The first screen names the base and head commits and lists what the reviewer must decide (approve, reject, pick an option).
- **Verify:** open the page in the browser and run in its console:
  - `const b = [...document.querySelectorAll('img[data-state="before"]')], a = [...document.querySelectorAll('img[data-state="after"]')];` then `b.length === a.length && b.length === views * themes * languages * 2` (2 widths).
  - every pair has equal `naturalWidth` and `naturalHeight`, and every `img.complete && img.naturalWidth > 0`.
  - the file bytes of each before/after pair differ (an identical pair means the capture missed the change or the state).
  - the page text contains both commit hashes, and each option column has a `data-why` reason or the page has the no-alternatives line.
