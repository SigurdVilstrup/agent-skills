# Pitch spec

The pitch answers one question for the reader: **should we build this, yes or
no?** It is looked at, not read. Diagrams and real front-end mocks carry the
content; text is captions and callouts.

Files in `.scratch/drain-the-sea/<feature-slug>/`:

```
pitch.html        the one-page show or the deck (see formats)
mocks/*.html      product-bound front-end mocks, one per surface/flow
build-plan.md     machine-facing plan for step 7 (see bottom)
```

## Formats

- **page** (default): one scrolling HTML page, one full-width band per
  section, sticky mini-nav, each band led by a diagram or mock.
- **deck** (`deck` flag or user asked for slides): the same sections as
  16:9 slides, arrow-key and click navigation, one idea per slide, fullscreen
  friendly, print-to-PDF clean.

Both are single HTML files: inline CSS and JS, inline SVG diagrams, no build
step. Mocks are embedded as framed live screens in the shared device frames below,
so the reader can click them. If the host offers a
slides or publishing tool, you may build the deck there instead and share it;
its format rules win. Such tools often forbid `<iframe>` and scripts: put the
mock's markup directly inside `.frame__screen`, scale it with the same
frame, and drop the state pills (show states as separate frames instead).

## Text budget

- No paragraph longer than 2 lines. Captions ≤ 15 words. Callouts ≤ 25.
- A section with no diagram and no mock does not ship; draw something or cut it.
- Numbers, labels and arrows beat sentences. If you wrote a bullet list of 4+
  items, turn it into a matrix, a map, or a flow.

## Sections, in order

Each has a **visual first**; text under it. Rows marked *new product* apply
when there is no existing app (greenfield); skip them for a feature in an
existing product.

| # | Section | Visual |
|---|---------|--------|
| 1 | **The ask** | One-line verdict up front: recommendation (build / don't / build trimmed), size in slices, headline risk. Hero mock of the finished feature beside it |
| 2 | **The problem** *(new product)* | Two or three problem cards with an icon each, ending in one bridge line to the product |
| 3 | **The job** | Actor journey diagram: where the job starts, where it gets painful today, where this feature lands |
| 4 | **The product in three** *(new product)* | Three pillars (e.g. Talk / Do / Keep), one icon, one line each |
| 5 | **Landscape** | Comparison matrix: 3–5 products × table-stakes / differentiator rows, with ours as a column. Screenshots or sketches of how they do the key screen |
| 6 | **The whole picture** | System map: every surface, actor, data store and integration this touches, drawn as boxes and arrows, new vs existing colour-coded |
| 7 | **Flows** | One state or sequence diagram per actor job, failure branches included, each next to its clickable mock |
| 8 | **The product** | Mock gallery: copy left (3 short lines), device frames right. Key screens first, then states from the sweep (empty, loading, error, denied, mobile). The state switcher is visible. One slide/band per pillar or flow |
| 9 | **How it works** | A 3–5 step flow with a real worked example flowing through the boxes (input → step → step → output), plus one line on what is stored where |
| 10 | **Why this approach** | Side-by-side table against the obvious alternative (what a reader would otherwise assume we build), ours highlighted |
| 11 | **What we hadn't thought of** | The fold pass from the mocks: small mock crops with arrows and a one-line "found this" each (screens, states, settings, permissions, copy) |
| 12 | **Trust, rules and safety** | Icon rows (data, regulation, age, abuse/crisis, accessibility) beside the mock of the edge case itself, e.g. the crisis or denied screen |
| 13 | **Scope map** | In / out visual (grid or concentric rings), each out item with a reason chip. This is where the boundary from step 1 shows |
| 14 | **Under the hood** | Data-model and architecture diagram with real file/route names; migration of existing data as a before/after. For a new product: how data is stored and synced |
| 15 | **Audience and model** *(new product)* | Who it is for, how it pays, as segments and a simple model diagram; numbers only as `[placeholders]` |
| 16 | **Build plan and roadmap** | Timeline of vertical slices, each with the checks that gate it; for a new product, extend it into a dated roadmap with `[dates]` |
| 17 | **Risks and cost** | 3–5 risk cards (what, likelihood, mitigation), the sceptic's top challenges with our answer or the cheapest test that would settle each, and the open questions |
| 18 | **Decision** | Big, plain: **Go** / **Trim** (pick what to cut) / **No**. Restates the ask, scope size and top risk. For a new product, include "the ask" (what you need from the reader) with `[placeholders]` |

Deck: sections 1, 6, 8, 13, 16, 18 are mandatory slides; the others merge or
split as needed (about 12–16 slides total). Page: all that apply. Put the
product's mock slides in the first half, before the business material.

## Diagram rules

- Inline SVG or HTML/CSS; no external diagram libraries or images that need a
  network. Works offline, in light and dark.
- Use the project's colours and fonts for mocks (product-bound). Give the pitch
  its own clean chrome; if `frontend-design` is installed, use it for the
  pitch shell only, never for the mocks.
- One diagram, one message. Label every arrow. Colour carries meaning: new /
  existing / out of scope, with a legend.
- Pick the diagram that fits: journey (actor), state machine (lifecycle),
  sequence (integration), box-and-arrow (system), matrix (comparison), timeline
  (plan).

## Style direction (set before any mock)

- **Existing product:** read 1–2 production screens and reuse their tokens.
- **New product (no code to copy):** write a 5-line style direction from the
  brief first, then make every mock and the pitch shell follow it: palette
  (hex, 1 dark + 1 light + 1–2 accents), type pair, shape and material
  language (e.g. soft clay, flat, glass), motion feel, and the mascot or logo
  if there is one (draw it as inline SVG once, reuse it everywhere, and look at
  a render: a mascot that reads as the wrong animal gets redrawn).
- Honour stated taste ("calm, not Material, not glass") literally; the style
  direction line says what it is *not* as well as what it is.
- Use the market's own language in the mocks: for a Danish product every
  string in the app is Danish and realistic (names, places, times), not
  English or lorem ipsum. Explain in captions or notes in the reader's
  language.
- Stage motion on arrival (items rising in with a small stagger, within about
  a second); pointer-free, nothing flashing, nothing looping beside text.

## Honesty in the content

- **Never invent a statistic, price, market size, date or quote.** Use
  `[bracketed placeholders]` (`[€__]`, `[date]`) and list them in the handoff.
- **Fact-check the brief.** If the user's premise is off (a date, a name, a
  fact about the market), keep going with the right fact and flag the
  correction in the handoff.
- Anything from memory that someone could act on (phone numbers, legal
  articles, regulations, prices) is marked "verify before use" in the notes and
  the handoff.
- Say what you chose in their place (working product name, placeholder URL,
  a literal reading of an ambiguous ask such as an animal) so they can swap it.

## Notes

Every section/slide carries 2–4 lines of **notes** (speaker notes in a deck,
a collapsible "notes" line in the page): what it shows, what is mock data,
what is a placeholder, what to verify. Notes hold the explanation so the
slide can stay visual.

## Device frames (use these for every mock)

Every mock in the pitch goes inside a shared frame so the whole pitch looks
like one product. Inline [../assets/frames.css](../assets/frames.css) into
`pitch.html`'s `<style>` and [../assets/frames.js](../assets/frames.js) into
its `<script>`; do not restyle or invent frames.

| Variant | Use for | Screen size (px) |
|---------|---------|------------------|
| `frame--iphone` | Phone apps, mobile web, responsive mobile state | 390×844 |
| `frame--ipad` | Tablet layouts | 820×1180 |
| `frame--mac` | Desktop/native apps (title in `data-title`) | 1280×800 |
| `frame--browser` | Web apps (URL in `data-title`) | 1280×800 |

```html
<figure class="frame frame--iphone" style="--s:.55"
        data-states="default,empty,loading,error,denied">
  <div class="frame__screen"><iframe src="mocks/home.html" title="Home"></iframe></div>
  <figcaption>Home, first run</figcaption>
</figure>

<figure class="frame frame--browser" style="--s:.5">
  <div class="frame__screen" data-title="app.example.com/inbox">
    <iframe src="mocks/inbox.html" title="Inbox"></iframe>
  </div>
  <figcaption>Inbox on desktop</figcaption>
</figure>
```

- `--s` scales the frame (phones ~.5–.6, desktop ~.4–.5); keep the same `--s`
  per variant across the pitch.
- `data-states` adds the clickable state pills (they set `?state=`); the mock
  must honour that parameter.
- Pair an `--iphone` and a `--browser` of the same flow side by side when the
  feature spans both. Mocks must fit the screen size with no scrollbars at
  rest.
- Frames are the only place mocks appear: no loose screenshots, no cropped
  boxes without a frame, except the "what we hadn't thought of" crops, which
  are cut from a framed mock with a callout arrow.

## Mock rules

- Self-contained HTML, built from 1–2 cited production screens' tokens and
  classnames (cite them in an HTML comment at the top).
- Real-looking content, not lorem ipsum; at least the happy path and the
  states from the sweep, switchable via `?state=empty|loading|error|denied`.
- Works at mobile width; opens as a complete screen, not a fragment.

## Checking the pitch

The same renders feed the reviewers (see `reviewers.md`): save them as
`review/*.png` rather than rendering twice.

Open `pitch.html` in a browser preview, scroll or step through every section,
and fix: overflow, unreadable diagrams, broken mock frames, a section that is
mostly text. Check dark and light and a narrow width. Every mock frame must
load and be clickable.

## build-plan.md (for step 7, not for the reader)

Short, plain markdown the builder follows after the go: in-scope list (from
the scope map), ordered slices (scope, files, check commands), data/API
changes with paths, follow-ups parked. Step 8 appends **What shipped**:
matches, deviations with reasons, follow-ups.
