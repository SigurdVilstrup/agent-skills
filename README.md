# agent-skills

Public agent skills from [SigurdVilstrup](https://github.com/SigurdVilstrup).

v1.5 ships two skills.

**`smart-implement`** — end-to-end feature work with a
spend envelope (pattern scan, plan + mock, UI/UX/tech/security reviews,
severity-gated clean loop, commit). First run saves **repo settings** (branch,
worktree, gates, compare count, which sub-agents run). Reviewers are a fixed
roster with a read-only spawn contract. Optional **human gates** pause on a
≤1-minute critical brief.

**`drain-the-sea`** — the opposite of MVP slicing. Since building is cheap,
research and scope the *whole* feature first (repo read, landscape research,
whole-picture sweep, interview), then produce a heavily diagrammed, text-light
**pitch** (one-page show or slide deck) with clickable front-end mocks in shared iPhone / iPad / Mac / browser frames that
expose what you hadn't thought of. A sceptical, field-specialised PM and an
adamant UI designer review the pitch and mocks, and the pitch is updated to
match before you see it. You say go / trim / no; on go it builds all
of it in vertical slices. `drain the sea <feature>` (flags: `deck`,
`pitch only`, `no review`, `no gate`, `and push`). No companion dependencies.

Companion skills are **not** vendored here. Install them separately
([skills/smart-implement/dependencies.md](skills/smart-implement/dependencies.md)).

## Install

```bash
npx skills add SigurdVilstrup/agent-skills -g --skill smart-implement
npx skills add SigurdVilstrup/agent-skills -g --skill drain-the-sea
```

Then install the required companions:

```bash
npx skills add GoogleChrome/modern-web-guidance -g --skill modern-web-guidance
npx skills add mattpocock/skills -g --skill commit
```

Optional security reviewer companions:

```bash
npx skills add semgrep/skills -g --skill code-security
npx skills add getsentry/skills -g --skill security-review
npx skills add trailofbits/skills -g --skill differential-review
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
| `agents.ui/ux/tech.enabled` | `true` | Which core review sub-agents may spawn |
| `agents.security.mode` | `auto` | Security reviewer mode: `auto` (risk/surface-triggered), `always`, or `off` |
| `agents.researcher` | `inline` | Run pattern/scope research in-parent or via `researcher` sub-agent |
| `agents.model` | `inherit` | Model for all smart-implement sub-agents |

Sub-agent rules (roster, prompt envelope, read-only, no nesting):
[skills/smart-implement/reviewers.md](skills/smart-implement/reviewers.md).

Per-run flags override (`with gates`, `no gates`, `with security`,
`no security`, `on current branch`, `with worktree`, `no worktree`, `and push`).

Gates pause before implement and before commit with a scannable critical brief
(auth / shared / db / secrets / risks). Reply `go`, `change: …`, or `stop`.

## Layout

```text
skills/
  drain-the-sea/
    SKILL.md
    reviewers.md
    references/
      pitch.md
      pm.md
      designer.md
    assets/
      frames.css   # iPhone / iPad / Mac / browser frames
      frames.js    # mock state switcher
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
      security.md
```
