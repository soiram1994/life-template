---
paths: data/**
---

# Data tables

- Tab-separated, one header row, dates as YYYY-MM-DD in local time.
- Append rows; never rewrite or delete a past row unless I say it was wrong.
- A new column goes at the end, with a test in tests/ that reads it.
