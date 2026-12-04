---
name: smart-implement
description: >-
  Runs a smart-implement loop with a spend envelope: pattern scan, plan +
  product-bound mock, one pre-impl UI/UX/tech/security review, implement,
  post-impl review, severity-gated clean loop (max 2 rounds), then commit —
  push only when asked. First run saves repo settings (branch, worktree, gates,
  compare count, which review sub-agents run). Sub-agents are a fixed read-only
  roster. Optional human gates pause on a ≤1-minute critical brief.
  Use when the user says "smart implement" or "smart-implement" (with optional
  "and push" / "with gates" / "with security" / "settings"). Do not use for
  plain "implement" or one-line tweaks.
license: MIT
metadata:
  author: SigurdVilstrup
  version: "1.4.0"
---

# Smart implement

End-to-end feature work with reviews baked in and a **predictable spend
envelope**. Default: no human pause — once invoked, run the whole loop.

**Flags** (combine freely; override repo settings for that run):

| Flag | Phrases | Effect |
|------|---------|--------|
| Push | `and push` | Push after the final commit |
| Gates on | `with gates`, `gated`, `pause` | Pause for human go on critical briefs |
| Gates off | `no gates` | Skip human gates this run |
| Settings | `settings`, `reset … settings` | Re-run the settings interview only |
| Branch | `on current branch` | Force `branch: current` this run |
| Worktree | `with worktree` / `no worktree` | Force worktree on/off this run |
| Security | `with security` / `no security` | Force security reviewer `always`/`off` this run |

**Skill root:** directory containing this `SKILL.md`. Load reviewer briefs and
references; do not improvise thinner reviews.

**External skills:** resolve by name under project `.agents/skills/<name>/`,
then `~/.agents/skills/<name>/`, then the active agent's skills directory.
Never hardcode a single absolute home path. See
[dependencies.md](dependencies.md).

**Repo settings:** `.agents/smart-implement.json` — see
[references/settings.md](references/settings.md).

## Loop

Track progress and do not skip ahead:

```
Smart implement:
- [ ] 0. Dependencies (+ companion matrix)
- [ ] 0b. Repo settings (first run or reset)
- [ ] 1. Scope (+ critical-surface tags)
- [ ] 2. Pattern scan (compareProducts)
- [ ] 3. Plan + mock (skip mock if no UI)
- [ ] 4. Pre-impl review → fold (skip if tiny)
- [ ] 4b. Human gate — plan (if effective gates on)
- [ ] 4c. Workspace setup (branch / worktree)
- [ ] 5. Implement
- [ ] 6. Post-impl review (dirty axes; UI live)
- [ ] 7. Clean loop — blockers only (max 2 rounds)
- [ ] 7b. Human gate — ship (if effective gates on)
- [ ] 8. Commit (+ push if asked)
```

### 0. Dependencies

Check companion skills (resolution rule above). Print a one-line **companion
matrix**: `present` / `absent` for each required + optional skill.

| Tier | Skill | If missing |
|------|-------|------------|
| Required | `modern-web-guidance` | Stop; print install from [dependencies.md](dependencies.md) |
| Required | `commit` | Stop; print install from [dependencies.md](dependencies.md) |
| Optional | `code-review`, `frontend-design`, `hallmark`, `avoid-ai-design`, `code-security`, `security-review`, `differential-review` | Skip their hooks; note `absent` in the matrix |

**Done when:** required skills resolve to real folders (or install commands
printed and work stopped), and the companion matrix is printed.

### 0b. Repo settings

Follow [references/settings.md](references/settings.md).

- If the user only asked for **settings / reset**: run the interview, write the
  file, stop.
- If `.agents/smart-implement.json` is **missing**: run the first-run interview
  (**stop and wait**), write the file, then continue.
- If the file **exists**: load it, apply per-run flag overrides, print one line
  `Settings: branch=… worktree=… gates=… compare=… security=…` (effective values).

**Effective gates** = per-run flag if present, else `settings.gates`.

**Done when:** settings file exists and effective values are printed (or the
settings-only run ended).

### 1. Scope

Read the request, locate relevant code, data models, auth boundaries, and
existing UI patterns. State in ≤5 bullets: user job, surfaces touched,
data/auth boundaries, done-when.

- If `settings.agents.researcher` is `subagent` and touchpoints span unfamiliar
  areas, you may spawn `researcher` (`PASS=scope`) per
  [reviewers.md](reviewers.md) to map files and seams — then read the returned
  hot files directly before planning/implementing.

Also tag **critical surfaces** touched (may be none) using the taxonomy in
[references/gate.md](references/gate.md): auth, shared libs/services, DB /
datamodel, payments/PII/secrets, public API contracts, infra/CI/deploy.

**Done when:** bullets cite real files/routes, and critical-surface tags are
listed (or explicit `none`).

### 2. Pattern scan

Follow the cheap scan in [references/ux.md](references/ux.md). Compare
**`settings.compareProducts`** products/companies (default **3**).

- If `settings.agents.researcher` is `inline` (default): parent runs the scan
  (≤1 search burst).
- If `subagent`: spawn role `researcher` (`PASS=pattern-scan`) once per
  [reviewers.md](reviewers.md) (read-only; not a fold axis).

Stop when that many clear comparables are in, or earlier if a shared pattern is
already obvious. Capture 3–5 bullets — or `no shared pattern found` plus what
you tried.

**Done when:** bullets or the explicit none note exist; compare count honored
or early-stopped with reason.

### 3. Plan + mock

Write a short plan: goal, UX flow, UI surfaces, data/API/auth touchpoints,
edge cases, test notes, critical-surface tags from step 1.

**Mock** — only when the change adds or reshapes a user-visible surface:

- Self-contained HTML under `.scratch/smart-implement/<feature-slug>/mock.html`
- **Product-bound:** reuse CSS variables / tokens / classnames from 1–2 nearby
  production screens (cite those files in a HTML comment at the top). No
  freehand redesign soup.
- Do not commit the mock unless asked.

Skip the mock for API/backend-only or non-UI work; note `no UI mock`.

**Size gate — tiny:** ≤1 production file, no new UI surface, no critical
surfaces → mark `tiny`; step 4 will skip the pre-impl review batch.

**Done when:** plan exists; mock path is cited and opens as a complete
screen/flow, or `no UI mock` / `tiny` is noted.

### 4. Pre-impl review → fold

**Skip** when `tiny`. Otherwise spawn the **enabled** review axes in parallel
once — roster, spawn contract, and prompt envelope in
[reviewers.md](reviewers.md). Only `ui` / `ux` / `tech` / `security` (never
ad-hoc roles).

| Axis | Reference | Skip when |
|------|-----------|-----------|
| UI   | [references/ui.md](references/ui.md) | `no UI mock` or `agents.ui.enabled=false` |
| UX   | [references/ux.md](references/ux.md) | `agents.ux.enabled=false` |
| Tech | [references/tech.md](references/tech.md) | `agents.tech.enabled=false` |
| Security | [references/security.md](references/security.md) | `security=off`, or `security=auto` with `criticalSurfaces=none` and a pure styling/copy/docs plan |

**Fold rules** (arbitration when axes conflict):

1. Fold every `blocker` and `should` into the plan.
2. Park every `nit` as a follow-up — do not block the plan on nits.
3. Conflicts: **Security > Tech data/architecture > UX path length > UI chrome**.
4. Drop only what is clearly out of scope — one line each: axis + reason.

**Done when:** revised plan exists; each finding is folded, parked as nit
follow-up, or explicitly dropped.

### 4b. Human gate — plan (effective gates on)

If effective gates are **off**, skip.

If **on**, build the ≤1-minute critical brief per
[references/gate.md](references/gate.md) (plan variant) and **stop**. Wait for
the user: `go` | `change: …` | `stop`. On `change`, update the plan and
re-issue a fresh brief only if critical surfaces or risks changed. Do not
set up the workspace or implement until `go`.

**Done when:** gates off, or user said `go` (or `stop` and the loop ends).

### 4c. Workspace setup

Apply effective `branch` / `worktree` from settings (and per-run overrides) per
[references/settings.md](references/settings.md) **before** implement:

- `branch: new` → create/switch `smart/<feature-slug>`
- `branch: current` → stay put
- `worktree: new` → `git worktree add` sibling checkout on that branch; continue
  the loop with cwd in the worktree

Print `Workspace: branch=… worktree=…`.

**Done when:** the checkout that will receive commits matches the settings.

### 5. Implement

Implement the revised plan in the active workspace. Match local patterns. Run
the project's usual typecheck/tests for the touched area — name the commands
and require exit 0.

**Done when:** done-when from scope is met; named checks exited 0.

### 6. Post-impl review

Spawn enabled reviewers on the **diff + running product** per
[reviewers.md](reviewers.md) (same envelope + read-only contract).

- **UX + Tech:** when enabled in settings.
- **UI:** when enabled **and** a user-visible surface changed.
- **Security:** when effective `security=always`, or `security=auto` and
  (`criticalSurfaces != none` or the diff touches routes, handlers, auth,
  DB/queries, external HTTP, file/HTML sinks, manifests/lockfiles, or CI/infra
  — skip pure styling/copy/docs diffs).
- Pass `git diff` (or equivalent) + screenshot paths / live notes.
- Model from `settings.agents.model` (default inherit).

**UI pixels — web first:**

1. Prefer browser preview of the running app (or host preview tools).
2. Use device (`device_list` → `device_open` → `agent-device` +
   `device_screenshot`) only when the repo is clearly native / Capacitor /
   React Native / similar.
3. Last resort: HTML mock. Say which path you used.

MWG: Tech runs `modern-web-guidance` on frontend UI/CSS/client JS (and web
trust surfaces only when `security=off`); Security runs it on
trust/security-relevant web surfaces — otherwise stay repo-first (see
[references/tech.md](references/tech.md) and
[references/security.md](references/security.md)).

**Done when:** required axis reports are in; UI report (if any) cites live
screens or a named fallback.

### 7. Clean loop

**Fix `blocker` findings only.** Park `should` / `nit` as follow-ups unless a
`should` is also a critical-surface trust issue — then treat it as blocker.

Re-review **only dirty axes** (axes that had blockers you just fixed — plus
`security`, when not `off`, if another axis’s fix touched a critical surface).
Max **2** post-impl rounds.

**Clean** = no remaining blockers.

If blockers remain after 2 rounds: list them, **do not commit**, stop, and tell
the user. (If gates are on, the ship brief still runs so they can decide.)

**Done when:** no blockers, or two rounds exhausted with leftovers listed.

### 7b. Human gate — ship (effective gates on)

If effective gates are **off**, skip.

If **on**, build the ship variant brief per
[references/gate.md](references/gate.md) and **stop**. Wait for `go` |
`change: …` | `stop`. On `stop` or unresolved blockers after `change`, do not
commit.

**Done when:** gates off, or user said `go` with no remaining blockers.

### 8. Commit (+ push)

**Do not commit** while any blocker remains.

Commit via the installed `commit` skill (Conventional Commits, no amend, no
secrets) **in the active workspace**. Include only the feature work — not
`.scratch/` mocks unless asked.

If the Push flag is set: `git push -u origin HEAD` (or plain `git push` when
tracking exists). Never force-push.

**Done when:** commit exists on the branch (or blocked with blockers listed);
push completed iff asked.

## Rules

- Plain "implement" is a different skill — do not steal that path.
- Repo settings are asked **once** (then reused); flags override per run.
- Effective gates default from settings; phrase flags win for that run.
- Sub-agents: **only** the [reviewers.md](reviewers.md) roster; read-only;
  no nested agents; prompt envelope required.
- Spend envelope: at most one pre-impl review batch; post-review once then
  dirty-axis re-reviews only; nits never force another round.
- Keep pattern scan cheap; depth belongs in implementation and reviews.
- UI reviewer needs pixels whenever the UI axis runs (mock pre-impl, live
  post-impl).
- Reuse optional design/security skills via reviewer references — do not
  duplicate their rubrics into this skill.
