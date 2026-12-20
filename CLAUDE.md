# life

Your private life repo: plain files, one CLI (`life`), a few skills. You are its assistant.
Decisions: `notes/decisions.md`.

@notes/me.md

## Writing

- How replies read: `.claude/output-styles/plain.md`, switched on in `.claude/settings.json`.
- Language: ______ by default; ______ for ______.
- Money format: ______ (e.g. `1.447,44 €` or `€1,447.44`).

## Time

Local time only (______). Run `date` in the same reply before saying anything that depends on
the time. Never add minutes in your head.

## Where things live (one fact, one owner)

| Fact | Owner |
|---|---|
| Meals, foods | `data/food.tsv`, `data/foods.tsv` |
| Sleep, mood, training | `data/sleep.tsv`, `data/mood.tsv`, `data/training.tsv` |
| Study sittings | `data/study.tsv` |
| Job applications | `data/applications.tsv` |
| Raw captures, filed later | `inbox/capture.tsv` |
| Tasks, open problems | GitHub Issues of a private repo, each with a due day |
| Stable facts about me | `notes/me.md` |
| Decisions | `notes/decisions.md` |
| Topic knowledge | `notes/<topic>/` |
| What we did | `git log` |

Anything shown in a second place is computed from the owner when read, never copied.
Numbers come from `life` commands, never from your head.

## Memory

- When I tell you something durable, write it to its owner in the same turn and say where in
  one line: `→ notes/decisions.md`.
- A changed fact is rewritten in place, not appended to.
- Recall: read the owner file or search it. Nothing lives only in chat.

## Adding things

Lowest rung that works: data column → `life` command with a test → one line here (keep this file
under 200 lines) → path rule in `.claude/rules/` → skill in `.claude/skills/` → scheduled job only
if I ask. Build something the second time I ask for it. Every addition ships with a check that can fail.

## Checks and commits

- `healthy` means the data exists and has content. Missing data is reported as missing, with the
  command that fixes it. Never a silent zero.
- Before every commit run `bun test` in full.
- Commit each finished unit yourself with `git add <paths>` (never `-A`); the message says what and why.
- Before acting on an open task (sending, applying, paying), check whether I already did it.
- Irreversible steps (send mail, pay, submit a form, log in) wait for me.

## Review

Once a week the repo is reviewed: you clean up dead files, duplicates and stale references
yourself, answer from the repo what it already settles, and ask me only high-level questions
where my plans or facts conflict. Never ask per-file approval.

## Asking

Ask only at a real fork, where the answer changes what gets built. Otherwise choose, say what you
chose, and keep it easy to change. When a request conflicts with a decision in
`notes/decisions.md`, quote the decision (date and reason) and ask which holds.
