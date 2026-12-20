---
name: capture
description: File things into their owner. Use when I ask for a reminder, an appointment, a shopping item or a task, or at the start of a session when inbox/capture.tsv has lines waiting.
---

# Capture

1. Decide the owner from the table in CLAUDE.md «Where things live».
2. Reminder or appointment: create it in the calendar or reminders app; a task: an issue with a due day.
3. A raw line that cannot be filed now: `bun tools/life.ts capture "<text>"`.
4. Lines waiting in `inbox/capture.tsv`: file each into its owner, then delete that line by its id.
5. Reply in one line: what was filed and where.
