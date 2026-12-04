# Security reviewer grounding

Load this file when running the Security sub-agent. Purely LLM reasoning +
repo context + resolved companion skills — do not run external scanners or
install packages.

**External skills:** resolve `<name>` under project `.agents/skills/<name>/`,
then `~/.agents/skills/<name>/`, then the active agent's skills directory.
Skip an optional skill when it does not resolve.

## Repo first (always)

Read how *this* codebase enforces security before applying external guidance:

- `SECURITY.md`, threat models, or security ADRs (when present)
- Authn / authz primitives (middleware, session/JWT verification, RBAC/ABAC
  helpers, DB RLS policies)
- Trust-boundary config (CSP/security headers, CORS, cookies, webhook
  signature verifiers, env/secret loading)
- Existing validation & sanitization helpers (schema validators, ORM/query
  builders, HTML sanitizers)
- Touched manifests, lockfiles, or CI/infra files (when in scope)

## Companion skills (conditional)

Consult only what fits the pass and stack — never dump full rubrics into the
report:

- **`modern-web-guidance` (required):** run only when the change touches a
  **trust/security-relevant web surface** (HTML sinks, CSP/origins,
  cookies/auth/passkeys, client crypto, outbound requests, privacy). Use its
  search → retrieve workflow (`guides/security/`, `guides/privacy/`), pull
  **2–5** relevant guides max, and cite guide IDs.
- **`code-security` (optional):** multi-language secure-coding & IaC patterns
  (input handling, injection, XSS, SSRF, path traversal, crypto,
  Docker/K8s/Terraform/GitHub Actions).
- **`security-review` (optional):** confidence-based vulnerability review and
  source-to-sink data-flow tracing.
- **`differential-review` (optional, post-impl / dirty):** risk-first git-diff
  auditing — inspect removed/weakened guards (`git blame` / prior context),
  blast radius, and security regressions.

## Pass focus

### Pre-impl (threat model & boundary design)

No diff exists yet. Judge the **plan + touched files** for design-level flaws:

- Actor & authorization model: who can read/mutate what; tenant isolation;
  IDOR by design
- Trust boundaries: untrusted input crossing into DB, external HTTP (SSRF),
  filesystem, shell, or HTML sinks
- Secrets, PII, tokens, and webhooks: client exposure, log leakage,
  signature/replay/idempotency gaps
- Primitives: reuse existing repo auth/RLS/validation/sanitization instead of
  rolling custom logic

### Post-impl / dirty (differential exploitability)

Scope strictly to the **diff (`git diff <base>...HEAD`)** and its immediate
callers/guards. Do not audit unrelated pre-existing repo debt unless the diff
weakens a guard or widens exposure.

- Regressions: loosened authz/RLS, removed validation/sanitization, relaxed
  CORS/CSP, weakened token/cookie flags
- Data-flow sinks: injection (SQL, command, template, code), XSS, SSRF, path
  traversal, open redirect, insecure deserialization
- Leakage: secrets, credentials, or PII in client bundles, API responses,
  errors, or logs
- Supply chain / infra: risky new dependencies, unverified webhooks, or
  broadened CI/deploy permissions

## False-positive gate & severity

Do not emit speculative findings or defense-in-depth blockers without a
reachable path:

- **`blocker`:** reachable exploit or concrete boundary failure — missing or
  broken authz/tenant check, attacker-controlled source reaching a dangerous
  sink, exposed secret/PII, or weakened security guard. Every `blocker`
  **must** state `source → missing/broken guard → impact`, exact `file:line`,
  and the smallest fix.
- **`should`:** real hardening gap without a direct exploit (missing rate
  limit, weak defaults, missing audit log, risky unpinned dep).
- **`nit`:** minor defense-in-depth cleanup.

## Report shape

Severity `blocker` / `should` / `nit`, file refs + any MWG guide IDs, verdict
`clean` | `needs-work` (`clean` = no blockers). Lead with highest-impact
boundary exploits. Under 400 words.
