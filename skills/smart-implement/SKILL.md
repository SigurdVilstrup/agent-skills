---
name: smart-implement
description: >-
  Runs a smart-implement loop: pattern scan, plan with HTML mock, UI/UX/tech
  triple review, implement, live-device UI review, fix until clean (max 2
  rounds), then commit — push only when the user also asked to push. Use when
  the user says "smart implement", "smart-implement", or asks to implement
  something "in a smart way".
license: MIT
metadata:
  author: SigurdVilstrup
  version: "1.0.0"
---

# Smart implement

End-to-end feature work with reviews baked in. No acceptance gate — once
invoked, run the whole loop.

**Push flag:** if the user also said push (e.g. "smart implement and push"),
push after the final commit. Otherwise commit only.

**Skill root:** directory containing this `SKILL.md`. Reviewer briefs and
grounding live beside it — load them; do not improvise thinner reviews.

**External skills:** resolve by name under the project `.agents/skills/<name>/`,
then `~/.agents/skills/<name>/`, then the active agent's skills directory.
Never hardcode a single absolute home path. See
[dependencies.md](dependencies.md).

## Loop

Track progress and do not skip ahead:

```
Smart implement:
- [ ] 0. Dependencies
- [ ] 1. Scope
- [ ] 2. Pattern scan
- [ ] 3. Plan + mock
- [ ] 4. Pre-impl triple review → fold findings into plan
- [ ] 5. Implement
- [ ] 6. Post-impl triple review (UI live)
- [ ] 7. Clean loop (max 2 rounds)
- [ ] 8. Commit (+ push if asked)
```

### 0. Dependencies

Check installed companion skills (see resolution rule above).

| Tier | Skill | If missing |
|------|-------|------------|
| Required | `modern-web-guidance` | Stop; print install from [dependencies.md](dependencies.md) |
| Required | `commit` | Stop; print install from [dependencies.md](dependencies.md) |
| Recommended | `impeccable` | Note thinner UI/UX reviews; continue |
| Optional | `code-review`, `frontend-design`, `hallmark`, `avoid-ai-design` | Skip their hooks silently |

**Done when:** required skills resolve to real folders, or the user was told the
exact install commands and work stopped.

### 1. Scope

Read the request, locate the relevant code, data models, auth boundaries, and
existing UI patterns. State in ≤5 bullets: user job, surfaces touched, data/auth
boundaries, done-when.

**Done when:** those bullets exist and cite real files/routes.

### 2. Pattern scan

Follow the cheap scan in [references/ux.md](references/ux.md) (~2 minutes).
Capture 3–5 bullets: common steps, click-count norms, gotchas — or "no shared
pattern found."

**Done when:** bullets or the explicit none note exist.

### 3. Plan + mock

Write a short plan (goal, UX flow, UI surfaces, data/API/auth touchpoints,
edge cases, test notes).

Write a **self-contained HTML mock** of the new/changed UI for the UI
reviewer — not production code. Save under
`.scratch/smart-implement/<feature-slug>/mock.html`. Do not commit the mock
unless the user asks.

**Done when:** plan is written and the mock file opens as a complete screen/flow.

### 4. Pre-impl triple review

Spawn three parallel sub-agents per [reviewers.md](reviewers.md). Each must
**Read** its reference first:

| Axis | Reference |
|------|-----------|
| UI   | [references/ui.md](references/ui.md) |
| UX   | [references/ux.md](references/ux.md) |
| Tech | [references/tech.md](references/tech.md) |

Fold every actionable finding into the plan before coding. Drop only what is
clearly out of scope — note drops in one line each.

**Done when:** revised plan exists and each finding is accepted or explicitly
dropped.

### 5. Implement

Implement the revised plan in-repo. Match local patterns. Run the project's
usual typecheck/tests for the touched area.

**Done when:** feature works against the plan's done-when; targeted checks pass.

### 6. Post-impl triple review

Spawn the same three reviewers again on the **diff + running product**, same
prompts and references as step 4.

**UI is live:** prefer a real device walkthrough:

1. `device_list` → `device_open` (iOS Simulator or Android Emulator).
2. Boot/sync the app the repo normally uses (e.g. Capacitor/`npm run sync`,
   or the local web server if that is the surface).
3. Drive the happy path with the returned `agent-device` CLI; capture
   `device_screenshot` at each key step.
4. Pass screenshots + step notes into the UI reviewer.

Fallbacks, in order: browser preview of the running app → HTML mock only if
the app cannot run. Say which fallback you used.

**Done when:** three reports are in, UI report cites live screens (or named
fallback).

### 7. Clean loop

Fix every actionable finding. Re-run the triple review. Stop when clean, or
after **2** post-impl rounds — then list any remaining items as follow-ups
instead of looping further.

**Done when:** reviewers report clean, or two rounds done with leftovers listed.

### 8. Commit (+ push)

Commit via the installed `commit` skill (Conventional Commits, no amend, no
secrets). Include only the feature work — not `.scratch/` mocks unless asked.

If the push flag is set: `git push -u origin HEAD` (or plain `git push` when
tracking exists). Never force-push.

**Done when:** commit exists on the branch; push completed iff asked.

## Rules

- Plain "implement" is a different skill — do not steal that path.
- No plan-acceptance gate. Reviews refine; they do not pause for a human go.
- Keep pattern scan cheap; depth belongs in implementation and reviews.
- UI reviewer always needs pixels (mock pre-impl, live screens post-impl).
- Tech must use installed `modern-web-guidance` per
  [references/tech.md](references/tech.md) (search/retrieve via Node ≥22 npx).
- Reuse existing design skills via the UI/UX references — do not duplicate their
  rubrics into this skill.
