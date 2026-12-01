# Insights

This folder holds the **insights**: everything the project has learned, decided or measured, in one shape. Each insight is one file, `I1.md`, `I2.md`..., and every file has the same sections:

| Section | What it says |
|---|---|
| **Insight** | What we learned, in two or three sentences |
| **Sources** | Where it comes from: quotes, documents, tests, with how many people stand behind it |
| **Severity** | A number from 0 to 4 (see `../standards/severity-levels.md`), and why. Leave it empty if it is not rated yet |
| **Limitations** | What the sources do not tell us |
| **Implication** | What it means for the design or the decision, and what to do next |
| **Links** | The other insights it supports, contradicts or depends on |

At the top of each file: `title`, `area` (a topic), `severity`, `resolution` (open, fixed, accepted or deferred: it matters when severity is 3 or 4), `strength` (strong, medium or weak: how well the sources back it), `links`, `principles` and `aliases` (old codes, so older notes still find the insight).

## Add an insight

```bash
python3 ../../toolkit/tools/new-item.py --title "..." --links I1,I6 --severity 2 --source "..."
```

Or copy `_templates/_template-insight.md` to `I<next number>.md` and fill it in. A code is unique across the whole project.

The report shows the insights in the **Insights** section as cards, a tree grouped by area, and a table. It warns by itself about an insight with no source, no link or an unresolved severity 3 or 4.

`project-log.md` is the decision log: one line per decision with its reason, and the insight codes behind it. This `README.md` does not show in the report.
