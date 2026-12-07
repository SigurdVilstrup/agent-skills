---
name: drain-the-sea
description: >-
  Use when the user says "drain the sea" or "drain-the-sea", or asks for the
  whole feature instead of an MVP, wants the big-picture version of something,
  or wants a feature fully researched and pitched, with diagrams and front-end
  mocks, so they can decide yes or no before it is built end to end. Not for
  one-line tweaks or when the user explicitly asks for the smallest possible
  slice.
license: MIT
metadata:
  author: SigurdVilstrup
  version: "1.1.0"
---

# Drain the sea

Old rule: cut the feature down to the smallest valuable slice, because building
was expensive. With AI, building is cheap and **understanding the whole thing is
the scarce part**. So do the opposite: look at the full picture first, then
decide, then build all of it.

This is "boil the ocean" on purpose, with a boundary. The sea is the **whole
job the feature's users are trying to get done**, not every neighbouring
feature.

**The end goal is a decision.** The main output is a heavily diagrammed,
text-light **pitch** with real front-end mocks, so the user can say yes or no
to the whole feature in a few minutes. Building starts only after that yes.

**Flags** (phrases in the request):

| Flag | Effect |
|------|--------|
| `page` (default) / `deck` | Pitch format: one-page scrolling show, or a slide deck |
| `pitch only` | Stop after the decision; build nothing |
| `no review` | Skip the PM and designer reviews (step 5b) |
| `no gate` | Skip the decision pause at step 6 |
| `and push` | Push after the final commit |

## Loop

```
Drain the sea:
- [ ] 1. Frame the sea
- [ ] 2. Read the repo
- [ ] 3. Research the landscape
- [ ] 4. Interview
- [ ] 5. Pitch: diagrams + mocks, then fold what the mocks revealed
- [ ] 5b. Review: sceptical PM + adamant UI designer, fold, re-check
- [ ] 6. Decision gate: go / trim / no
- [ ] 7. Build all of it, slice by slice
- [ ] 8. Verify against the pitch
```

Work in `.scratch/drain-the-sea/<feature-slug>/`. Read-only research
sub-agents are fine for steps 2–3; the only other sub-agents are the two
reviewers in [reviewers.md](reviewers.md) (step 5b). No sub-agent spawns another.

### 1. Frame the sea

Restate the request as the **job**, not the ticket: who is trying to get what
done, and what does "done" look like for them end to end? Name the actors
(user, admin, API consumer, ops) and the boundary: what is inside this job and
what is a different job. Write 3–5 lines.

Boundary test: *would an actor in this job get stuck or surprised without it?*
Yes → inside. No, it serves a different job → outside, shown in the pitch's
scope map with a reason.

**Done when:** job, actors, and inside/outside boundary are written down.

### 2. Read the repo

Find what already exists: related code, data model, auth boundaries, design
tokens and components, nearby screens, prior art for the same pattern, and
half-built or abandoned versions of this feature. Reuse before inventing.

No repo or a brand-new product? Say so, skip the code read, and plan a style
direction instead (see [references/pitch.md](references/pitch.md)).

**Done when:** you can cite real files for the data model, the API shape, and
the UI patterns the feature will sit in, or you named the project greenfield.

### 3. Research the landscape

Look at 3–5 mature products or well-known implementations of the full thing,
not their landing pages: how they handle the whole lifecycle. Extract
**table stakes** (everyone has it), **differentiators**, and **things users
complain about**. Add anything the web turns up about edge cases, standards, or
legal/compliance angles.

Then run the **whole-picture sweep** over your frame, one line each, `n/a`
allowed but only with a reason:

- **Lifecycle:** create, view, edit, delete/archive, restore, duplicate, bulk
- **States:** empty, loading, partial, error, offline, stale, over-limit
- **Actors and permissions:** who sees/does what, who is blocked, admin override
- **Surfaces:** every screen, modal, email, notification, API, CLI, export
- **Data:** shape, migration of existing data, retention, import/export, audit
- **Money / trust:** billing, quotas, PII, abuse, rate limits
- **Rules and safety:** regulation (GDPR and similar), age limits, harm or
  crisis paths, content liability, what the product must never do
- **Reach:** mobile, keyboard, screen reader, i18n, slow network
- **Operate:** settings, feature flag, metrics, logs, support tooling, docs

**Done when:** table-stakes list exists and every sweep line has an entry.

### 4. Interview

Ask only what changes the shape of the pitch and cannot be read from the repo
or research. Batch up to 5 questions in one message, each with your
recommended default so the user can answer `defaults`. Include the pitch
format (`page` or `deck`) if the user did not say. **Stop and wait.**

Good: scope-defining forks, audience, constraints, taste calls, "do you want
X, which most products in this space have". Bad: anything step 2 or 3 already
answered.

**Done when:** answers are in, or the user said `defaults`.

### 5. Pitch

Build the pitch per [references/pitch.md](references/pitch.md): section list,
text budget, diagram rules, mock rules, and the format. Order of work:

1. **Style direction** for a new product (palette, type, material, mascot);
   for an existing one, the tokens from step 2.
2. **Mocks** (`mocks/*.html`): one per surface or flow, product-bound to
   real tokens and components from step 2, covering the sweep's states, not just
   the happy path, and shown only inside the shared iPhone / iPad / Mac /
   browser frames from `assets/`. Skip only for work with no UI.
3. **Fold pass (required):** click through each flow, then write down what the
   mocks revealed: screens, states, copy, settings, permissions you had not
   thought of. Fold them into scope and the system map. One pass; do not loop
   mocks forever.
4. **Assemble `pitch.html`** with the diagrams, mock frames, scope map and
   decision section, then write `build-plan.md`.
5. **Check it** in a browser preview: every section renders, every mock loads,
   no section is mostly text.

**Done when:** `pitch.html` opens cleanly in light, dark, and narrow width;
every in-scope surface has a framed mock (or `no UI`); the "What we hadn't
thought of" section is filled (or says what was checked and found nothing);
`build-plan.md` exists.

### 5b. Review and revise

Skip with `no review`. Otherwise follow [reviewers.md](reviewers.md):

1. Render the pitch (light, dark, narrow) and every mock state to
   `review/*.png`, and write `review/context.md`.
2. Spawn **both** reviewers in one message: `pm` ([references/pm.md](references/pm.md) —
   a sceptical product manager specialised in this feature's field) and
   `designer` ([references/designer.md](references/designer.md) — an adamant UI
   designer who wants it professional, sleek, and true to this product).
3. **Update the pitch to match the findings:** fold every blocker and should
   (PM → content, scope, claims, risks, recommendation; designer → mocks and
   the pitch's own design), park nits, show the PM's riskiest assumptions in
   the risks section, and let the PM's verdict set the recommendation.
4. Re-render, then re-spawn only a reviewer that had blockers, once. Leftover
   blockers go in the handoff list.

**Done when:** both reviews are saved in `review/`, every blocker and should is
folded or dropped with a one-line reason, the pitch re-renders cleanly, and the
recommendation matches the PM's verdict.

### 6. Decision gate

Unless `no gate`: give the user the **path to `pitch.html`** (open it in the
browser preview if the host has one) plus a 4-line summary: recommendation,
scope size in slices, top risk, biggest open question. Add the **handoff
list**: reviewer verdicts and any unresolved blockers, placeholders left blank, user claims you corrected, facts to verify,
and names/choices you made for them. **Stop.** Reply options:
`go` | `trim: …` | `change: …` | `no`.

Only the user cuts scope; you never trim silently. On `trim` or `change`,
update mocks, pitch and plan, then ask again if the shape moved. On `no`, keep
the pitch and stop.

`pitch only` ends here.

**Done when:** `go`, or `no gate` was set.

### 7. Build all of it

Build the full in-scope list from `build-plan.md`: vertical slices, each
leaving the app working and the checks green. Per slice: implement, run the
project's typecheck/tests (name the commands, require exit 0), commit via the
`commit` skill if installed, otherwise Conventional Commits.

- Match the mocks and local patterns.
- Something new turns up mid-build: inside the boundary and needed to complete
  the job → add it to the plan and build it. Outside → park it as a follow-up.
- Do not stop at "good enough for a first version". The in-scope list is the
  definition of done.

**Done when:** every in-scope item is built or explicitly moved to follow-ups
with a reason, and each slice's checks exited 0.

### 8. Verify against the pitch

Run the app and walk each flow from the pitch end to end, compare the live UI
to the mocks (web preview first; device tools only for native repos), and check
the listed states and edge cases. Append **What shipped** to `build-plan.md`:
matches, deviations with reasons, follow-ups.

If `smart-implement` is installed, offer its review loop on the full diff.

Push only with `and push` (`git push -u origin HEAD`, never force).

**Done when:** each flow was walked live, deviations are recorded, and the user
has the pitch path.

## Rules

- Never invent figures, dates or quotes; placeholders and a handoff list
  instead. Correct wrong premises out loud.
- The reviewers' job is to make the pitch honest and good, not to approve it:
  never trim a finding to keep the recommendation positive.
- Mocks speak the product's language and look like the product, not like
  this skill.
- Never start by proposing a smaller version. Scope reductions come from the
  user at the gate, not from you.
- The pitch is looked at, not read: every section leads with a diagram or a
  mock, text is captions. A text wall means redo the section.
- Mocks are the main discovery tool and the hero of the pitch. Skipping the
  fold pass wastes them.
- The pitch must make a yes or a no easy: recommendation up front, scope and
  risk visible, decision section at the end.
- Keep `.scratch/` out of commits unless the user asks to keep the pitch.
- If the plan passes a size a human cannot judge at the gate (roughly more
  than 8 slices), say so and propose sequential drains instead of trimming.
