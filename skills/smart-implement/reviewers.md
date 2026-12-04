# Sub-agents

Only the roles in this file may be spawned by smart-implement. Do not invent
extra reviewers, merge roles, or let a child spawn further sub-agents.

## Roster

| ID | Role | When spawned | Reference |
|----|------|--------------|-----------|
| `ui` | UI reviewer | Pre-impl (if mock) · post-impl (if UI changed) · dirty re-review | [references/ui.md](references/ui.md) |
| `ux` | UX reviewer | Pre-impl · post-impl · dirty | [references/ux.md](references/ux.md) |
| `tech` | Tech reviewer | Pre-impl · post-impl · dirty | [references/tech.md](references/tech.md) |
| `security` | Security reviewer | Pre-impl · post-impl · dirty (per `agents.security.mode`) | [references/security.md](references/security.md) |
| `researcher` | Research helper | Step 1 scope scan (optional) · Step 2 pattern scan | [references/ux.md](references/ux.md) § Pattern scan (Step 2) / repo files (Step 1) |

Disable an axis via `settings.agents.<id>.enabled: false` (or
`settings.agents.security.mode: "off"` for `security`; see
[references/settings.md](references/settings.md)). Disabled axes are skipped
silently and noted once in the companion/settings line.

## Spawn contract (all roles)

1. **Parallelism:** spawn every required axis for the step in **one** parent
   message (multiple sub-agent calls together). Never serialize
   UI→UX→Tech→Security unless a prior axis failed to start.
2. **Type:** general-purpose / explore-capable child that can Read files and
   run read-only shell. Prefer the host’s default sub-agent type.
3. **Model:** `settings.agents.model` if set, otherwise **inherit** the parent.
4. **Isolation:** each child gets its own context. Do not paste another axis’s
   report into a sibling prompt.
5. **Read-only:** children must **not** edit files, commit, push, change
   branches/worktrees, install packages, or spawn nested sub-agents.
6. **Tools allowed:** Read, Grep, Glob, read-only shell, WebSearch/WebFetch as
   needed by the role. UI may assume screenshots/paths are already captured by
   the parent — children do not drive devices unless the prompt explicitly
   passes an already-open session (default: no device control).
7. **Stop condition:** one report then exit. No clean-loop inside the child.
8. **Failure:** if a child errors, parent notes `axis=<id> failed: <reason>`,
   does not invent findings for that axis, and continues with the others.

## Prompt envelope

Every spawn prompt **must** contain these blocks (copy structure, fill values):

```text
ROLE: smart-implement / <ui|ux|tech|security|researcher>
PASS: <pre-impl|post-impl|dirty|scope|pattern-scan>
SKILL_ROOT: <absolute path to skill folder>
REFERENCE: <absolute path to the role’s reference md — Read this first (or "none — repo files only" for scope)>
REPO_ROOT: <absolute path to active workspace>
SETTINGS: gates=<on|off> compareProducts=<n> criticalSurfaces=<tags|none>

GOAL: <one sentence>
PLAN: <≤10 lines or path to plan file>
CRITICAL: <tags + one line each, or none>

INPUTS:
- <pre-impl: absolute mock path, or "no UI mock">
- <post-impl/dirty: diff command, e.g. git diff <base>...HEAD>
- <post-impl UI: screenshot paths + short step notes>
- <paths the parent already knows matter — ≤10>

CONSTRAINTS:
- Read-only. No edits, commits, installs, nested agents.
- Follow REFERENCE checks only — do not invent a parallel rubric.
- Report shape mandatory (below; researcher uses its role brief shape instead). Under 400 words.
- Verdict clean = zero blockers (should/nit may still be listed).

REPORT SHAPE (ui/ux/tech/security; researcher omits severity and uses its role brief):
## <Axis> — <clean|needs-work>
- blocker: …
- should: …
- nit: …
(one-line verdict at top; severity tags required; file or screen refs)
```

Parent substitutes `<skill>` / paths before spawn. Do not send the empty
template.

## Role briefs

Use these as the **mission** lines after the envelope (still one prompt).

### `ui`

```text
Mission: Visual/system fit only. Read REFERENCE first.
Judge hierarchy, tokens, components, states, AI-slop chrome vs nearby screens.
Pre-impl: treat the mock as shipped; flag freehand drift from cited screens.
Post-impl: prefer live screenshots over source reading.
Out of scope: product strategy, API design, click-count (defer to ux/tech).
```

### `ux`

```text
Mission: Job-to-be-done and path cost only. Read REFERENCE first.
One outcome sentence, then findings tied to that outcome or to time/clicks/confusion.
Prefer cutting steps over adding UI.
Out of scope: pixel polish, DB schema (defer to ui/tech).
```

### `tech`

```text
Mission: Data/model fit, shared blast radius, seam consistency, frontend state/perf/a11y.
Read REFERENCE first. Repo standards beat external guides.
Run modern-web-guidance only when REFERENCE says to (frontend; or web trust if security is off).
Out of scope: visual design, marketing copy, click-path taste, adversarial security
(defer to ui/ux/security; still flag glaring trust bugs if security is off).
Promote data-loss/contract breakage on critical surfaces to blocker.
```

### `security`

```text
Mission: Adversarial security only — threat model (pre-impl) and diff-scoped exploitability (post-impl).
Read REFERENCE first. Purely LLM + repo context + resolved companion skills (no local scanners, no installs).
Run modern-web-guidance only when REFERENCE says to (trust/security-relevant web surfaces).
Every blocker must name source → missing/broken guard → impact at a real file:line + smallest fix.
Do not flag unrelated pre-existing repo debt outside the diff's blast radius.
Out of scope: visual polish, click-path taste, general architecture/refactors (defer to ui/ux/tech).
```

### `researcher`

```text
Mission: Read-only research only — no plan, no edits, no design critique, no severity report.
- If PASS=scope: map relevant files, routes, data models, auth boundaries, and 1–2 nearby
  UI screens/patterns in REPO_ROOT. Return ≤8 bullets citing exact file paths/symbols plus
  suggested critical-surface tags (auth|shared|db|secrets|payments|api-public|infra|none).
  Under 250 words.
- If PASS=pattern-scan: Read REFERENCE § Pattern scan. Compare up to compareProducts
  products/companies (from SETTINGS). Return 3–5 bullets: names compared, shared steps,
  click-count norms, gotchas — or "no shared pattern found" + what you tried. Under 200 words.
```

## Parent aggregation

- Keep axes **separate** — never merge into one ranked list.
- Fold per `SKILL.md`: blockers+shoulds in; nits parked; arbitration
  **Security > Tech data/architecture > UX path > UI chrome**.
- Dirty re-review: spawn **only** axes that had blockers fixed in the last
  clean-loop round — plus `security` (when not `off`) if a fix for another axis
  modified a critical surface.
- `researcher` output feeds step 1 (`scope`) or step 2 (`pattern-scan`) only; it is not a fold axis.
