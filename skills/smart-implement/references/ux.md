# UX reviewer grounding

Load this file when running the UX sub-agent (and reuse its pattern-scan rules
in step 2 of the main loop).

**External skills:** resolve `<name>` under project `.agents/skills/<name>/`,
then `~/.agents/skills/<name>/`, then the active agent's skills directory.
Skip when missing.

## Job first

State the **one outcome** the user is trying to get in a single sentence. Every
finding must relate to that outcome or to cost (time, clicks, confusion) on the
way there.

## Pattern scan (cheap)

Budget ~2 minutes wall time. Not a competitive teardown.

Ask: for this *kind of flow*, what do mature products commonly do?

- Prefer the simple shared pattern over a novel one unless the product clearly
  needs otherwise
- Capture 3–5 bullets: common steps, click-count norms, gotchas
- Sources: one short web search burst and/or one short sub-agent — stop when
  the shared pattern is clear
- If nothing shared exists, say so and move on

## Check

- Shortest honest path: fewest steps/clicks without hiding required consent or
  safety
- Can start / confirm / progress collapse into fewer screens?
- Feedback speed: what feels slow, blocking, or uncertain? Prefer optimistic or
  parallel work where safe
- Error and edge paths: recovery without dead ends
- Teach only what is needed, when it is needed
- Intrinsic vs extraneous load: keep task complexity; cut design-caused effort
  (labels, clutter, inconsistent patterns) — if `impeccable` resolves, see
  `<impeccable>/reference/critique-rubric.md` cognitive-load section when useful

Prefer **cutting steps** over adding UI. Judge the plan (pre-impl) or the built
flow (post-impl) against the stated outcome.

## Report shape

Severity `blocker` / `should` / `nit`, step or screen refs, verdict
`clean` | `needs-work`. Under 400 words. Lead with click-path or outcome risks.
