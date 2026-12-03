# agent-skills

Public agent skills from [SigurdVilstrup](https://github.com/SigurdVilstrup).

v1.3 ships one skill: **`smart-implement`** — end-to-end feature work with a
spend envelope (pattern scan, plan + mock, reviews, severity-gated clean loop,
commit). First run saves **repo settings** (branch, worktree, gates, compare
count, which sub-agents run). Reviewers are a fixed roster with a read-only
spawn contract. Optional **human gates** pause on a ≤1-minute critical brief.

Companion skills are **not** vendored here. Install them separately
([skills/smart-implement/dependencies.md](skills/smart-implement/dependencies.md)).

## Install

```bash
npx skills add SigurdVilstrup/agent-skills -g --skill smart-implement
```

Then install the required companions:

```bash
npx skills add GoogleChrome/modern-web-guidance -g --skill modern-web-guidance
npx skills add mattpocock/skills -g --skill commit
```

## Use

```text
smart implement <feature>
smart implement and push <feature>
smart implement with gates <feature>
smart implement settings
```

### First-run settings

Saved to `.agents/smart-implement.json`:

| Setting | Default | Purpose |
|---------|---------|---------|
| `branch` | `new` | Create `smart/<slug>` before implement, or stay on current |
| `worktree` | `off` | Optional sibling `git worktree` for isolation |
| `gates` | `off` | Default human plan/ship pauses |
| `compareProducts` | `3` | Products/companies in the pattern scan |
| `agents.ui/ux/tech.enabled` | `true` | Which review sub-agents may spawn |
| `agents.researcher` | `inline` | Run pattern/scope research in-parent or via `researcher` sub-agent |
| `agents.model` | `inherit` | Model for all smart-implement sub-agents |

Sub-agent rules (roster, prompt envelope, read-only, no nesting):
[skills/smart-implement/reviewers.md](skills/smart-implement/reviewers.md).

Per-run flags override (`with gates`, `no gates`, `on current branch`,
`with worktree`, `no worktree`, `and push`).

Gates pause before implement and before commit with a scannable critical brief
(auth / shared / db / secrets / risks). Reply `go`, `change: …`, or `stop`.

## Layout

```text
skills/
  smart-implement/
    SKILL.md
    dependencies.md
    reviewers.md
    references/
      settings.md
      gate.md
      ui.md
      ux.md
      tech.md
```
