# SOP: Analytics Engine (`src/tools/analyticsEngine.js`)

## Goal
Derive statistical insights from the parsed CSV Intermediate Shape.

## Type Inference Rules
| Priority | Condition | Assigned Type |
|----------|-----------|---------------|
| 1 | >80% of values parseable as `Date` | `datetime` |
| 2 | >80% of values parseable as `Number` | `numeric` |
| 3 | Otherwise | `categorical` |

## Per-Column Stats
- **numeric**: mean, median, std, min, max, null_pct, unique_count
- **categorical**: top_values (top 10 by frequency), unique_count, null_pct
- **datetime**: min_date, max_date, null_pct

## Correlation Guard (Rule #8 from gemini.md)
- Only compute Pearson correlation between **numeric** column pairs.
- If either column has fewer than 30 **valid (non-null)** rows → set result to `null` (render as `—`).
- Formula: standard Pearson r.

## Output (appended to payload)
```json
{
  "summary_stats": { "col": { "type": "numeric", "mean": 0 } },
  "correlations": { "matrix": { "col1_col2": 0.87 } }
}
```

## Self-Annealing Notes
> Inserted errors and learnings here after failures in Phase 5.
