# Repo settings

Persisted per project at **`.agents/smart-implement.json`** (repo root).
Commit it when the team shares defaults; otherwise local-only is fine.

## Schema

```json
{
  "version": 3,
  "branch": "new",
  "worktree": "off",
  "gates": "off",
  "compareProducts": 3,
  "agents": {
    "model": "inherit",
    "researcher": "inline",
    "ui": { "enabled": true },
    "ux": { "enabled": true },
    "tech": { "enabled": true },
    "security": { "mode": "auto" }
  }
}
```

### Workspace

| Key | Values | Default | Meaning |
|-----|--------|---------|---------|
| `branch` | `new` \| `current` | `new` | `new` = create/switch a feature branch before implement. `current` = stay on whatever branch is checked out. |
| `worktree` | `off` \| `new` | `off` | `new` = `git worktree add` a sibling checkout on a new branch, then continue the loop there. `off` = stay in this checkout. |
| `gates` | `off` \| `on` | `off` | Default human gates for this repo. Per-run flags still override. |
| `compareProducts` | integer ≥ 1 | `3` | How many products/companies the pattern scan should compare. |

**Constraint:** if `worktree` is `new`, treat `branch` as `new` (a worktree always gets its own branch).

### Agents

Full spawn rules live in [../reviewers.md](../reviewers.md). Settings only
choose **which** roles run and how pattern scan is executed.

| Key | Values | Default | Meaning |
|-----|--------|---------|---------|
| `agents.model` | `inherit` \| host model id | `inherit` | Model for every smart-implement sub-agent. |
| `agents.researcher` | `inline` \| `subagent` | `inline` | `inline` = parent runs scope + cheap compare. `subagent` = spawn `researcher` in step 2 (and optionally step 1 scope on unfamiliar repos). |
| `agents.ui.enabled` | bool | `true` | Allow UI reviewer spawns when the step needs UI. |
| `agents.ux.enabled` | bool | `true` | Allow UX reviewer spawns. |
| `agents.tech.enabled` | bool | `true` | Allow Tech reviewer spawns. |
| `agents.security.mode` | `auto` \| `always` \| `off` | `auto` | `auto` = spawn when `criticalSurfaces != none` or plan/diff touches routes, handlers, auth, DB/queries, external HTTP, file/HTML sinks, manifests/lockfiles, or CI/infra (skip pure styling/copy/docs). `always` = spawn on every non-tiny pre-impl and every post-impl pass. `off` = skip (`tech` falls back to flagging glaring trust blockers). |

If an axis is disabled, skip it and note `agents.<id>=off` (or `security=off`)
in the settings line. Do not substitute a different role.

**Migration:**
- v1 (no `agents` key): add the defaults above (preserve existing workspace
  keys) and bump `version` to `3`.
- v2 (no `agents.security` key): add `"security": { "mode": "auto" }` (preserve
  existing keys) and bump `version` to `3`.

## First-run interview (step 0b)

When the settings file is **missing**, **stop** and ask these questions in one
short message (defaults in parentheses). Do not continue the loop until the
user answers (or says `defaults`).

```text
Smart-implement settings → .agents/smart-implement.json

Workspace
1. Branch each run? [new] / current
2. Worktree each run? [off] / new
3. Human gates by default? [off] / on
4. Pattern compare — products/companies? [3]

Agents (see reviewers.md roster: ui, ux, tech, security, researcher)
5. Core reviewers enabled? [all] / or list e.g. ux,tech
6. Security reviewer? [auto] / always / off
7. Researcher (pattern scan + optional scope) via? [inline] / subagent
8. Sub-agent model? [inherit] / <model id>

Reply like: new, off, on, 3, all, auto, inline, inherit
Or: defaults
```

Then write the JSON file and print one confirmation line.
Re-run the interview when the user says `smart implement settings` /
`reset smart-implement settings` (overwrite the file).

## Effective flags

| Concern | Resolution |
|---------|------------|
| Gates | Per-run `with gates` / `gated` / `pause` → on. Per-run `no gates` → off. Else use `settings.gates`. |
| Push | Per-run only (`and push`). Not a repo setting. |
| Compare count | `settings.compareProducts` (default 3). |
| Branch / worktree | Settings, unless overridden: `on current branch`, `with worktree`, `no worktree`. |
| Reviewer axes | Settings `agents.*.enabled`; no per-run flag unless the user names an axis to skip. |
| Security mode | Per-run `with security` → `always`, `no security` → `off`. Else use `settings.agents.security.mode` (default `auto`). |
| Researcher mode | `settings.agents.researcher`. |
| Model | `settings.agents.model`. |

## Workspace setup (before implement)

Run once after the plan is approved (after step 4b, or after fold when gates
are off) and **before** step 5.

### Branch name

`smart/<feature-slug>` from the feature title (lowercase, hyphens, ≤50 chars).

### Base

Default branch of the repo (`main` / `master` / `git symbolic-ref refs/remotes/origin/HEAD`),
or the current branch if already on a feature branch the user asked to keep.

### `worktree: off`, `branch: new`

```bash
git checkout -b smart/<feature-slug>
# or: git switch -c smart/<feature-slug>
```

If the branch already exists, switch to it (do not recreate).

### `worktree: off`, `branch: current`

No git branch action.

### `worktree: new`

```bash
git worktree add -b smart/<feature-slug> ../<repo-name>-<feature-slug> <base>
```

Then **continue all later steps with cwd = that worktree**. Say the path once.
Never create a worktree inside `.scratch/` or inside the main repo tree.

If the worktree/branch already exists, reuse it (`git worktree list`) instead of
failing.

### After setup

Print one line:
`Workspace: branch=<name> worktree=<path|none> gates=<on|off> compare=<n> agents=<ui,ux,tech> security=<auto|always|off> researcher=<inline|subagent> model=<…>`
