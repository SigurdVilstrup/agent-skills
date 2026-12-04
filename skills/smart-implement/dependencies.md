# External dependencies

Companions are **not** shipped with this skill. Resolve each by name under
project `.agents/skills/<name>/`, then `~/.agents/skills/<name>/`, then the
active agent's skills directory.

## Required

| Skill | Why | Install |
|-------|-----|---------|
| `modern-web-guidance` | Tech + Security reviewer grounding (search/retrieve) | `npx skills add GoogleChrome/modern-web-guidance -g --skill modern-web-guidance` |
| `commit` | Step 8 commit conventions | `npx skills add mattpocock/skills -g --skill commit` |

`modern-web-guidance` also needs **Node ≥ 22** for its CLI (`npx modern-web-guidance@latest …`).

## Optional

| Skill | Why | Install |
|-------|-----|---------|
| `code-review` | Smell baseline for Tech | `npx skills add mattpocock/skills -g --skill code-review` |
| `frontend-design` | Marketing / new-surface UI | `npx skills add anthropics/skills -g --skill frontend-design` |
| `hallmark` | Marketing / landing UI | `npx skills add nutlope/hallmark -g --skill hallmark` |
| `avoid-ai-design` | Extra anti-slop catalog | Install if you maintain one; skipped when absent |
| `code-security` | Multi-language & IaC secure-coding rules for Security | `npx skills add semgrep/skills -g --skill code-security` |
| `security-review` | Confidence-based data-flow vulnerability review for Security | `npx skills add getsentry/skills -g --skill security-review` |
| `differential-review` | Risk-first git-diff security regression review for Security | `npx skills add trailofbits/skills -g --skill differential-review` |

## Runtime (not skills)

- Git (commit / optional push; optional `git worktree` when settings say so)
- Repo settings file: `.agents/smart-implement.json` (created on first run)
- Browser preview tools for live UI review (default); device tools when the
  repo is native / Capacitor / RN; otherwise HTML mock fallback
- Human chat replies for first-run settings and when gates are on
  (`go` / `change` / `stop`)
