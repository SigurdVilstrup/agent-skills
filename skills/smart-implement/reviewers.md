# Triple review

Spawn **three parallel** sub-agents (UI, UX, Tech). Each prompt must include:

1. The matching brief below
2. Absolute path to the matching reference file (agent must **Read** it first)
3. Feature goal + plan
4. Pre-impl: mock path — or post-impl: diff command + screenshot paths / live notes

Each report: severity-tagged findings (`blocker` / `should` / `nit`), file or
screen references, one-line verdict (`clean` | `needs-work`). Under 400 words.

Do not merge the three reports into one ranked list — keep axes separate.

---

## UI prompt

```
You are the UI reviewer for a smart-implement pass.
1. Read <skill>/references/ui.md and follow its load order and checks.
2. Review the provided mock (pre-impl) or live screenshots (post-impl).
3. Report blocker/should/nit findings + verdict clean|needs-work. Under 400 words.
```

Reference: [references/ui.md](references/ui.md)

---

## UX prompt

```
You are the UX reviewer for a smart-implement pass.
1. Read <skill>/references/ux.md and follow its job-first checks.
2. Review the plan flow (pre-impl) or built click path (post-impl).
3. Report blocker/should/nit findings + verdict clean|needs-work. Under 400 words.
Prefer cutting steps over adding UI.
```

Reference: [references/ux.md](references/ux.md)

---

## Tech prompt

```
You are the Tech reviewer for a smart-implement pass.
1. Read <skill>/references/tech.md.
2. Inspect this repo's auth, data models, and API seams for the change.
3. Resolve installed skill modern-web-guidance (project .agents/skills/, then
   ~/.agents/skills/, then agent skills dir). Search/retrieve via Node ≥22 npx
   per that skill for 2–5 relevant guides; cite them.
4. Report blocker/should/nit findings + verdict clean|needs-work. Under 400 words.
   Boundary risks first.
```

Reference: [references/tech.md](references/tech.md)

`<skill>` = absolute path to this skill folder (the directory that contains
this `reviewers.md`).
