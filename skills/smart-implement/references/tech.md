# Tech reviewer grounding

Load this file when running the Tech sub-agent.

**External skills:** resolve `<name>` under project `.agents/skills/<name>/`,
then `~/.agents/skills/<name>/`, then the active agent's skills directory.

## Repo first (always)

Read how *this* codebase does the touched concerns before applying external
guidance:

- Authn / authz / identity (who can do what; where trust is enforced)
- Data models, migrations, invariants, persistence
- API / route / handler shapes and error contracts
- Validation layers (client vs edge vs server)
- Existing seams and modules — prefer them over new ones
- Shared libs/services — blast radius if this change breaks callers

Optional smell lens: if `code-review` resolves, use its smell baseline
(judgment calls only; repo standards win).

## Modern Web Guidance (conditional)

Run MWG only when the change touches **frontend UI/CSS/client JS** or a
**trust/security-relevant web surface**. Otherwise skip MWG and stay repo-first.

Prefer the **installed** `modern-web-guidance` skill (guides under `guides/`).
Read its `SKILL.md` for the search → retrieve workflow; do not invent guide IDs.

**CLI** (Node **≥ 22**):

```bash
export DISABLE_TELEMETRY=1
npx -y modern-web-guidance@latest search "<2–5 word capability query>"
npx -y modern-web-guidance@latest retrieve "<id1,id2>"
```

Query rules (from the skill): action-oriented English, one capability per
search, no framework/product nouns. After `retrieve`, if output is large or you
already know an id, you may also `Read` the matching file under the installed
skill's `guides/` directory.

**Fallback** if CLI unavailable: browse/Read local guides by topic folder, or
WebFetch from https://github.com/GoogleChrome/modern-web-guidance. Apply only
what fits this stack — no cargo-cult.

Pull **2–5** relevant guides max; cite IDs or titles in the report.

`legacy-scan` only when modernizing legacy patterns broadly — not for a normal
feature review.

## Check

- Critical boundaries: trust edges, validation at the right layer, no
  secret/PII leakage to the client
- Data model fit: types, migrations, invariants, idempotency
- Shared-module blast radius
- Backend/API consistency with existing routes/handlers
- Frontend (when in scope): state ownership, loading/error handling, a11y
  basics, performance footguns
- Testability at the seams the plan/diff touches
- Speculative generality or duplicated logic introduced by the change

Report **boundary risks first**, style nits last. Promote trust/data-loss issues
on critical surfaces to `blocker`.

## Report shape

Severity `blocker` / `should` / `nit`, file refs + any MWG guide IDs, verdict
`clean` | `needs-work` (`clean` = no blockers). Under 400 words.
