# life-template

A starting point for a private «life repo»: plain files that hold every fact about your days once,
one small command-line tool that reads and writes them, and Claude Code as the assistant that
works in it.

**What it does, on one page:** [Life repo overview](https://claude.ai/artifact/X4sNWF1KCTudS6NuFXgskk)

## How to start

1. Use this template, clone it **as a private repo** (it will hold your life), and open it with Claude Code.
2. Fill the blanks in `notes/me.md` and the owner table in `CLAUDE.md`.
3. Talk to it. When you tell it something durable, it writes it to the file that owns it.
4. When you ask for the same thing twice, it adds a command to `tools/life.ts` with a test.

```
bun tools/life.ts today      # what is logged today, per table
bun test                     # run before every commit
```

## Layout

| Path | Holds |
|---|---|
| `CLAUDE.md` | the assistant's instructions: where each fact lives, how to write, how to commit |
| `notes/me.md` | stable facts about you (loaded into every session) |
| `notes/decisions.md` | decisions, dated, with your reason in your own words |
| `notes/<topic>/` | topic knowledge and research |
| `data/*.tsv` | logs: food, sleep, mood, training, study, applications |
| `inbox/capture.tsv` | raw lines captured on the go, filed later |
| `tools/` · `tests/` | the `life` tool and its tests |
| `.claude/` | reply style, skills |
| `ops/pi/` | an example scheduled job for a small home server (systemd) |

Tasks live in GitHub Issues of a separate private repo, each with a due day.

## Rules worth keeping

- One fact, one owner. Anything shown in a second place is computed when read.
- Numbers come from the tool, never from the model's memory. Missing data is reported as missing.
- Irreversible steps (send, pay, submit) wait for you.
- A weekly review cleans up by itself and asks you only high-level questions.

Requires [Bun](https://bun.sh) and Claude Code.
