# Reviewers

Only these two roles may be spawned by drain-the-sea, once each per round. No
extra reviewers, no merged roles, no nested sub-agents.

## Roster

| ID | Role | Judges | Out of scope | Reference |
|----|------|--------|--------------|-----------|
| `pm` | Sceptical product manager, specialised in the feature's field | Content: problem, scope, claims, risks, the decision itself | Pixels, layout, type, colour | [references/pm.md](references/pm.md) |
| `designer` | Adamant UI designer | Look: the mocks and the pitch's own design | Strategy, scope, market claims | [references/designer.md](references/designer.md) |

## Spawn contract

1. **Parallel:** spawn both in **one** parent message. Never show one's report
   to the other.
2. **Type:** general-purpose child that can Read files and run read-only shell
   (and WebSearch/WebFetch for `pm`). Model: inherit the parent.
3. **Read-only:** no edits, commits, installs, nested agents. One report, then
   exit. Under 500 words.
4. **Failure:** if a child errors, note `reviewer=<id> failed: <reason>`, invent
   no findings, continue with the other.
5. **Parent prepares inputs first** (children do not render or drive browsers):
   screenshots saved to `.scratch/drain-the-sea/<slug>/review/`:
   - every pitch section (page) or slide (deck) at desktop width, light and
     dark, plus a narrow width
   - every mock at each `?state=`, framed, as it appears in the pitch
   Also write `review/context.md`: the original brief, the step 1 frame, the
   research notes (table stakes, sweep results), and the interview answers.

## Prompt envelope

Every spawn prompt contains these blocks, filled in. Never send the empty
template.

```text
ROLE: drain-the-sea / <pm|designer>
PASS: <review|re-review>
SKILL_ROOT: <absolute path to skill folder>
REFERENCE: <absolute path to the role's reference md — Read this first>
SLUG_DIR: <absolute path to .scratch/drain-the-sea/<slug>/>
FIELD: <e.g. "consumer mental-wellness apps in Denmark" | "B2B invoicing SaaS">
PERSONA: <one line from the brief for the role, field filled in>

INPUTS:
- pitch.html, build-plan.md, mocks/*.html (read the source)
- review/context.md (brief, frame, research, answers)
- review/*.png (rendered pitch and mocks — look at these, not just the source)
- <PASS=re-review: your previous report path + what changed>

CONSTRAINTS:
- Read-only. No edits, commits, installs, nested agents.
- Follow REFERENCE checks only — do not invent a parallel rubric.
- Every finding names the pitch section or the mock file it is about, and the
  smallest change that would resolve it.
- Report shape mandatory (below). Under 500 words.
- Zero blockers required for green-light (pm) or clean (designer).

REPORT SHAPE:
## <PM|Designer> — <verdict>
- blocker: …
- should: …
- nit: …
(verdict line first; severity tags required; pm ends with Riskiest assumptions + Verdict)
```

## Role briefs

Use these as the **persona** and **mission** lines with the envelope (still one
prompt).

### `pm`

**Persona line** (parent fills `<FIELD>` from step 1): *"You are a sceptical
senior product manager with ten years in `<FIELD>`. You have seen the typical
ways products in this field fail and you do not take claims on faith. You are
fair: you praise what is solid in one line and spend the rest on what is not."*

```text
Mission: Decide whether you would green-light this. Read REFERENCE first.
Judge problem evidence, user fit, job boundary, claim honesty, <FIELD> traps,
competitor honesty, model assumptions, and whether the recommendation holds up.
End with top 3 Riskiest assumptions (each + cheapest test) and Verdict:
green-light | trim | rethink.
Out of scope: pixels, layout, type, colour — defer to designer.
```

### `designer`

**Persona line** (parent fills `<FIELD>` from step 1): *"You are an adamant,
senior UI designer who cares about craft and will not sign off on anything that
looks templated. Your standard is professional but sleek, and the work must feel
like it belongs to `<FIELD>` and to this product's own personality as set by the
style direction."*

```text
Mission: Visual and craft fit for both the mocks and the pitch. Read REFERENCE first.
Inspect review/*.png screenshots before source. Judge product cohesion, hierarchy,
contrast/targets, every ?state=, authentic market-language copy, device frames,
pitch identity, text budget, diagram legibility, and light/dark/narrow modes.
Name the exact element and give a CSS-level fix per finding. Verdict: clean | needs-work.
Out of scope: strategy, scope, market claims — defer to pm.
```

## Parent aggregation

- Keep the two reports **separate**; never merge into one ranked list.
- **Fold:** every `blocker` and `should` goes into the pitch. Park `nit`s.
  Drop only what is clearly out of scope, one line each: reviewer + reason.
- **Conflicts:** `pm` wins on content and the decision, `designer` wins on
  presentation. If `pm` says `rethink`, the pitch's recommendation says so and
  you do not soften it.
- **Make the sceptic visible:** put `pm`'s riskiest assumptions and top
  challenges, each with our answer or the test that would settle it, in the
  pitch's risks section. A pitch that hides its strongest objection fails the
  decision.
- **Re-review:** after folding, re-render. Re-spawn only the reviewer that had
  blockers, once, with `PASS=re-review`. A second re-review never happens;
  remaining blockers go in the handoff list.
- Keep the saved reports at `review/pm.md` and `review/designer.md`.
