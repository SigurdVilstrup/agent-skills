# External dependencies

Companions are **not** shipped with this skill. Resolve each by name under
project `.agents/skills/<name>/`, then `~/.agents/skills/<name>/`, then the
active agent's skills directory.

## Required

| Skill | Why | Install |
|-------|-----|---------|
| `modern-web-guidance` | Tech reviewer grounding (search/retrieve) | `npx skills add GoogleChrome/modern-web-guidance -g --skill modern-web-guidance` |
| `commit` | Step 8 commit conventions | `npx skills add mattpocock/skills -g --skill commit` |

`modern-web-guidance` also needs **Node ≥ 22** for its CLI (`npx modern-web-guidance@latest …`).

## Recommended

| Skill | Why | Install |
|-------|-----|---------|
| `impeccable` | Critique rubric for UI/UX reviewers | `npx skills add pbakaus/impeccable -g --skill impeccable` |

Missing recommended → thinner reviews; the loop still runs.

## Optional

| Skill | Why | Install |
|-------|-----|---------|
| `code-review` | Smell baseline for Tech | `npx skills add mattpocock/skills -g --skill code-review` |
| `frontend-design` | Marketing / new-surface UI | `npx skills add anthropics/skills -g --skill frontend-design` |
| `hallmark` | Marketing / landing UI | `npx skills add nutlope/hallmark -g --skill hallmark` |
| `avoid-ai-design` | Extra anti-slop catalog | Install if you maintain one; skipped when absent |

## Runtime (not skills)

- Git (commit / optional push)
- Device / browser tools for live UI review when the host provides them; otherwise HTML mock fallback
