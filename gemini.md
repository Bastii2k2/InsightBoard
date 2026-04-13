# gemini.md — Project Constitution
> ⚠️ This file is LAW. Do not modify unless a schema changes, a rule is added, or architecture is modified.

---

## 📛 Project Identity
- **Project Name:** InsightBoard
- **System Pilot:** Antigravity (B.L.A.S.T. Protocol)
- **Architecture:** A.N.T. 3-Layer (Architecture / Navigation / Tools)
- **Status:** 🟢 Phase 1 Blueprint — LOCKED

---

## 📐 Data Schema
> ✅ LOCKED — Defined 2026-04-13 after Blueprint Discovery.

### Input Schema
```json
{
  "file": {
    "type": "CSV",
    "source": "user_upload (browser FileReader API)",
    "max_size_mb": 50,
    "encoding": "UTF-8 (auto-detected)"
  },
  "session": {
    "scope": "client-side only",
    "isolation": "per browser tab / session storage"
  }
}
```

### Processed Intermediate Shape (in-memory)
```json
{
  "headers": ["col1", "col2", "..."],
  "rows": [["val", "val"], "..."],
  "meta": {
    "total_rows": 0,
    "total_cols": 0,
    "duplicate_headers_renamed": [],
    "null_pct_per_col": { "col1": 0.12 },
    "pii_columns": { "col1": "email" },
    "warnings": []
  }
}
```

### Output / Payload Schema (Dashboard)
```json
{
  "summary_stats": {
    "col_name": {
      "type": "numeric | categorical | datetime",
      "mean": 0, "median": 0, "std": 0,
      "min": 0, "max": 0,
      "null_pct": 0.0,
      "unique_count": 0
    }
  },
  "correlations": {
    "guarded": true,
    "min_valid_rows": 30,
    "matrix": { "col1_col2": 0.87 }
  },
  "charts": [
    { "type": "histogram | bar | line | scatter | heatmap", "col": "col_name" }
  ],
  "alerts": [
    { "level": "warning | danger", "col": "col_name", "reason": "high_null | pii | duplicate_header" }
  ],
  "export": {
    "formats": ["pdf", "png"],
    "engine": "jsPDF + html2canvas"
  }
}
```

---

## 📏 Behavioral Rules
> ✅ LOCKED — Defined 2026-04-13 from Discovery Q5.

| # | Rule | Status |
|---|------|--------|
| 1 | `gemini.md` is law. No tool is built before the schema is approved. | ✅ Active |
| 2 | All intermediate files go in `.tmp/` | ✅ Active |
| 3 | All secrets go in `.env` — never hardcoded | ✅ Active |
| 4 | If a Tool fails, follow the Self-Annealing loop before re-running | ✅ Active |
| 5 | Update `progress.md` after every meaningful task | ✅ Active |
| 6 | **File size limit:** Reject any CSV > 50 MB with a clear user-facing error message | ✅ Active |
| 7 | **Null column warning:** Columns with > 80% null values must display a warning badge | ✅ Active |
| 8 | **Correlation guard:** Do NOT compute correlations for column pairs with < 30 valid rows | ✅ Active |
| 9 | **Duplicate headers:** Detect duplicates on parse and auto-rename (e.g., `col`, `col_1`, `col_2`) | ✅ Active |
| 10 | **PII detection:** Flag columns matching email, phone, or RUT/DNI regex patterns with a danger alert | ✅ Active |
| 11 | **Session isolation:** All data lives in component state / sessionStorage — no shared global store between tabs | ✅ Active |
| 12 | **100% client-side:** Zero server calls. No external APIs for data processing. | ✅ Active |

---

## 🏗️ Architectural Invariants
- Layer 1 (`architecture/`): Markdown SOPs only. Update SOP before updating code.
- Layer 2 (Navigation): Routing logic only. No business logic here.
- Layer 3 (`tools/`): Deterministic Python scripts only. Atomic and testable.
- `.tmp/`: Ephemeral. All scraped/intermediate data. Safe to delete.
- `.env`: Secrets only. Never committed to version control.

---

## 🔗 Integrations
> ✅ LOCKED — No external integrations. 100% client-side.

| Library | Purpose | Source |
|---------|---------|--------|
| PapaParse | CSV parsing (browser-native) | npm |
| Recharts | Data visualization / charts | npm |
| jsPDF | PDF export engine | npm |
| html2canvas | DOM snapshot for image export | npm |
| React (Vite) | UI framework and build tool | npm |

---

## 📋 Maintenance Log
> Auto-updated during Phase 5: Trigger and Self-Annealing cycles.

| Date | Change | Reason |
|------|--------|---------|
| 2026-04-13 | `gemini.md` initialized | Protocol 0 execution |
| 2026-04-13 | Data schema locked (Input / Intermediate / Output) | Blueprint Phase 1 complete |
| 2026-04-13 | Behavioral rules 6–12 added from Discovery Q5 | Blueprint Phase 1 complete |
| 2026-04-13 | Integrations table confirmed: 100% client-side | Discovery Q2 answer |
| 2026-04-13 | 3-Layer Architecture built (React+Vite) | Phase 3 Architect complete |
| 2026-04-13 | Self-Annealing: Downgraded Vite 6 → 5 | rolldown binding missing on Node 22.7 |
| 2026-04-13 | Self-Annealing: Fixed PII phone regex matching dates | Phase 4 Stylize / QA |
| 2026-04-13 | `npm run build` executed → dashboard chunked | Phase 5 Trigger complete |

