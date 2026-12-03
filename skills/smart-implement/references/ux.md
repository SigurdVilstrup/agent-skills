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

Budget: **≤1 web-search burst** (parent) **or** one `researcher` sub-agent
(`PASS=pattern-scan`) when `settings.agents.researcher` is `subagent` — see
[../reviewers.md](../reviewers.md).
Compare **`compareProducts`** products/companies from
[settings.md](settings.md) (default **3**). Stop when that many clear
comparables are in, or earlier if a shared pattern is already obvious. Not a
competitive teardown. Never spawn ad-hoc research agents beyond role
`researcher`.

Ask: for this *kind of flow*, what do mature products commonly do?

- Name the compared products/companies (up to `compareProducts`)
- Prefer the simple shared pattern over a novel one unless the product clearly
  needs otherwise
- Capture 3–5 bullets: common steps, click-count norms, gotchas
- If nothing shared exists, say so (and what you tried) and move on

## Check

- Shortest honest path: fewest steps/clicks without hiding required consent or
  safety
- Can start / confirm / progress collapse into fewer screens?
- Feedback speed: what feels slow, blocking, or uncertain? Prefer optimistic or
  parallel work where safe
- Error and edge paths: recovery without dead ends
- Teach only what is needed, when it is needed
- Intrinsic vs extraneous load: keep task complexity; cut design-caused effort
  (labels, clutter, inconsistent patterns)

Prefer **cutting steps** over adding UI. Judge the plan (pre-impl) or the built
flow (post-impl) against the stated outcome.

## Report shape

Severity `blocker` / `should` / `nit`, step or screen refs, verdict
`clean` | `needs-work` (`clean` = no blockers). Under 400 words. Lead with
click-path or outcome risks.
