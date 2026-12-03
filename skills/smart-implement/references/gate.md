# Human gate briefs

Use only when the **Gates** flag is on (`with gates` / `gated` / `pause`).
Each brief must be scannable in **≤1 minute** — hard cap **~150 words** / ~20
lines. No essays, no full plan paste, no stacked reviewer dumps.

## Critical surfaces (tag every touch)

Mark each that the change touches; omit clean categories:

| Tag | Examples |
|-----|----------|
| `auth` | login, sessions, tokens, roles, permissions, RLS, middleware |
| `shared` | packages/libs/services/hooks used by ≥2 features or app-wide |
| `db` | schema, migrations, datamodel, invariants, indexes |
| `secrets` | env secrets, key handling, PII storage/logging |
| `payments` | billing, checkout, entitlements |
| `api-public` | externally consumed API / webhook contracts |
| `infra` | CI, deploy, auth config, edge/network trust |

If none: write `Critical surfaces: none`.

## Risk lines

Only material risks — prefer trust, data loss, lockout, breakage of shared
callers, irreversible migrate. One line each. Prefix severity:

- `BLOCKER:` must fix or human explicitly accepts
- `WATCH:` noteworthy but not blocking

No risk theater. If none: `Risks: none flagged`.

## Plan brief (step 4b)

Output exactly this shape (fill brackets; delete empty optional lines):

```text
## Gate — plan: <feature slug>
Reply: go | change: <edits> | stop

Critical surfaces: <tags or none>
- <tag>: <one-line what changes>   ← one bullet per tag only

Risks:
- BLOCKER: …
- WATCH: …

Plan (≤5 lines):
1. …
2. …

Deferred: <nits / out-of-scope one-liners, or none>
```

Do **not** include mock HTML, full file lists, or reviewer prose. Link at most
3 hot files if a tag needs an anchor (`path/to/file`).

## Ship brief (step 7b)

```text
## Gate — ship: <feature slug>
Reply: go | change: <edits> | stop

Critical surfaces: <tags or none>
Diff hotspots: <≤5 paths>

Risks left:
- BLOCKER: …   ← must be empty before go commits
- WATCH: …

Checks: <named commands + pass/fail>
Follow-ups: <parked should/nit, or none>
```

## Rules

- Prefer omission over detail — if the human needs depth, they ask.
- Never bury a `BLOCKER` under prose.
- Rebuild the brief after `change:` only when surfaces or risks actually
  changed; otherwise confirm the delta in one line and wait for `go` again.
