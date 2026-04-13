# SOP: CSV Parser (`src/tools/csvParser.js`)

## Goal
Parse a user-uploaded CSV file in the browser and produce the Intermediate Shape defined in `gemini.md`.

## Inputs
- `File` object from browser FileReader / drag-and-drop

## Rules (from gemini.md)
1. **50 MB hard limit** — If `file.size > 52_428_800`, throw a user-facing error immediately. Do not parse.
2. **Encoding** — Rely on PapaParse's auto-detection (defaults to UTF-8).
3. **Duplicate headers** — After parsing, scan headers array. For each duplicate, append `_1`, `_2`, etc. Log renamed columns into `meta.duplicate_headers_renamed`.
4. **Null calculation** — For each column, count blank/null/undefined values → compute `null_pct = nullCount / totalRows`.
5. **PapaParse config** — Use `header: true`, `skipEmptyLines: true`, `dynamicTyping: true`.

## Output Shape
```json
{
  "headers": ["col1", "col2"],
  "rows": [["val", "val"]],
  "meta": {
    "total_rows": 0,
    "total_cols": 0,
    "duplicate_headers_renamed": ["price → price_1"],
    "null_pct_per_col": { "col1": 0.12 },
    "warnings": []
  }
}
```

## Error Handling
- File > 50 MB → return `{ error: "FILE_TOO_LARGE" }` — caller shows user message.
- Parse error → return `{ error: "PARSE_ERROR", message: e.message }`.

## Self-Annealing Notes
> Inserted errors and learnings here after failures in Phase 5.
