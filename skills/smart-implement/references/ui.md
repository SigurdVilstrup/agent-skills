# UI reviewer grounding

Load this file when running the UI sub-agent. Do not invent a parallel design
system — the product already has one.

**External skills:** resolve `<name>` under project `.agents/skills/<name>/`,
then `~/.agents/skills/<name>/`, then the active agent's skills directory.
Skip a recommended/optional skill when it does not resolve.

## Must load (in order)

1. **Brand truth** — project-root `DESIGN.md` or `design.md` when present. Tokens,
   type, radius, spacing, and component rules there win.
2. **App feel** — open 2–3 nearby production screens (same surface family as the
   change). Match density, button placement, chrome, and motion to those — not to
   a generic “nice UI.”
3. **Anti-slop** — if `avoid-ai-design` resolves, read it in detect spirit (do
   not rewrite here), including its `references/ai-tells-catalog.md` when present.
4. **Critique lens** — if `impeccable` resolves, skim
   `<impeccable>/reference/critique-rubric.md` for cognitive-load and heuristic
   language. Use it as a checklist, not a full Impeccable run.
5. **Marketing-only** — if the surface is a landing/promo page (not app chrome),
   also consult `hallmark` and/or `frontend-design` when they resolve. Skip for
   Operate/app UI.

## Pixels

- **Pre-impl:** review the HTML mock at
  `.scratch/smart-implement/<slug>/mock.html` as if it shipped. Prefer rendering
  it (`html_preview` / `html_render`, or open in a browser) over reading source
  alone.
- **Post-impl:** review **live screenshots** from the device/browser walkthrough.
  Call out mock↔ship drift explicitly.

## Check

- Hierarchy, spacing, radius, type, color vs `DESIGN.md` / existing CSS variables
- Buttons: correct variant, place, radius, hit area; no third invented style
- Empty / loading / error states look intentional
- No AI-default chrome that fights the app (wrong palette, pill soup, decorative
  cards, inconsistent icons)
- Smallest fix per finding — do not redesign from scratch

## Report shape

Severity `blocker` / `should` / `nit`, screen or file refs, verdict
`clean` | `needs-work`. Under 400 words.
