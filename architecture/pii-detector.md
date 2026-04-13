# SOP: PII Detector (`src/tools/piiDetector.js`)

## Goal
Detect columns that likely contain Personally Identifiable Information (PII) and flag them with danger alerts.

## Sampling Strategy
- Sample up to **100 rows** per column (performance).
- A column is flagged if **≥10% of sampled rows** match any pattern.

## Regex Patterns
| PII Type | Regex | Notes |
|----------|-------|-------|
| Email | `/\S+@\S+\.\S+/` | Standard email format |
| Phone | `/\+?[\d\s\-().]{7,15}/` | International/local formats |
| RUT (Chile) | `/\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]/` | Chilean ID format |
| DNI (Argentina) | `/\b\d{7,8}\b/` | 7-8 digit national ID |

## Output
```json
{
  "pii_columns": {
    "email_col": "email",
    "phone_col": "phone",
    "rut_col": "rut"
  }
}
```

## Self-Annealing Notes
> Inserted errors and learnings here after failures in Phase 5.
