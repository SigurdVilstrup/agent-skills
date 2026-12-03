# agent-skills

Public agent skills from [SigurdVilstrup](https://github.com/SigurdVilstrup).

v1 ships one skill: **`smart-implement`** — end-to-end feature work with pattern scan, HTML mock, UI/UX/tech triple review, clean loop, then commit.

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

Recommended (sharper UI/UX reviews):

```bash
npx skills add pbakaus/impeccable -g --skill impeccable
```

## Use

Say **smart implement** (or **smart implement and push**) with the feature you want.

## Layout

```text
skills/
  smart-implement/
    SKILL.md
    reviewers.md
    references/
```
