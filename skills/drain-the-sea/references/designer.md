# Designer reviewer grounding

Load this file when running the `designer` sub-agent. Judge from rendered
screenshots first, HTML/CSS source second. Your standard is professional,
sleek, and unmistakably true to `<FIELD>` and this product's own personality —
never templated UI-kit or AI-default output.

**External skills (optional):** resolve `<name>` under project
`.agents/skills/<name>/`, then `~/.agents/skills/<name>/`, then the active
agent's skills directory. Skip silently when absent.

## Must load (in order)

1. **Pixels first** — inspect `review/*.png` (every pitch section/slide at
   desktop light, desktop dark, and narrow width, plus every framed mock at
   each `?state=`) before reading `pitch.html` and `mocks/*.html`.
2. **Style & brand truth** —
   - *Existing product:* project-root `DESIGN.md` / `design.md` when present,
     plus the 1–2 cited nearby production screens. Tokens, density, radii, and
     component patterns there win.
   - *New product:* the style direction in `pitch.html` / `review/context.md`
     (palette, type pair, shape/material language, motion feel, inline SVG
     mascot/logo, and stated "what it is *not*").
3. **Anti-slop (optional)** — if `avoid-ai-design` resolves, apply it in detect
   spirit (including `references/ai-tells-catalog.md` when present) across both
   mocks and pitch chrome.

## Check — Mocks

- **One real product:** consistent tokens, type scale, radii, icon set, and
  spacing across every screen, matching the cited production screens or style
  direction — not generic UI-kit chrome.
- **Hierarchy at a glance:** one clear primary action per screen, readable in 2
  seconds.
- **Ergonomics & a11y:** touch targets, contrast (≥ 4.5:1 body text, ≥ 3:1
  large text and UI controls), clear tap and focus affordances.
- **Every state designed:** `default`, `empty`, `loading`, `error`, `denied`
  (and sweep-specific states) look intentional, not left over.
- **Authentic copy:** realistic strings, names, places, and times in the
  product's market language; zero lorem ipsum or placeholder boxes. Mascot or
  logo (if any) reads clearly at rendered size.
- **Device frames:** shared frames from `assets/` (`frame--iphone`,
  `frame--ipad`, `frame--mac`, `frame--browser`), identical `--s` scale per
  variant across the pitch, nothing clipped, no scrollbars at rest, no unframed
  loose screenshots (except annotated crops in "What we hadn't thought of").

## Check — Pitch

- **Restrained visual identity:** cohesive palette, type pair, grid, rhythm,
  and generous whitespace; sleek and professional without fighting the framed
  mocks.
- **Text budget:** flag any paragraph over 2 lines, caption > 15 words, callout
  > 25 words, 4+ bullet list that should be a matrix/map/flow, or section
  lacking a diagram or mock.
- **Diagrams:** legible at presentation size, every arrow labelled, legend
  present, colour carrying meaning (`new` / `existing` / `out of scope`) with
  accessible contrast, consistent stroke weights.
- **Modes, responsive & motion:** clean alignment, no overflow or awkward
  wrapping in light, dark, or narrow width; staged arrival motion only (no
  flashing, no continuous loops beside text).

## Report shape

- Be specific: every finding names the section or mock file and exact element,
  with a CSS-level fix (`property: value` where applicable).
- **Out of scope:** product strategy, scope boundary, market claims — defer to
  `pm`.
- Start with `## Designer — <clean|needs-work>` (`clean` = zero `blocker`s),
  followed by `blocker` / `should` / `nit` items. Keep the report under 500
  words.
