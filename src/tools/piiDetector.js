const SAMPLE_SIZE = 100;
const MATCH_THRESHOLD = 0.1; // 10% of sampled rows must match

const PATTERNS = {
  email: /\S+@\S+\.\S+/,
  phone: /(?:^\+?[\d\s+\-()]{8,15}$)/, // tighten phone to explicitly require string boundaries
  rut: /(?:^\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]$)/,
  dni: /(?:^\b\d{7,8}\b$)/,
};

// Simple check for YYYY-MM-DD or DD-MM-YYYY formats to avoid phone false positives
const isDatePattern = /^\d{2,4}[-/]\d{1,2}[-/]\d{2,4}(?:T\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?Z?)?$/;

/**
 * Scans columns in the parsed data for PII patterns.
 * Returns a map: { col_name: "email" | "phone" | "rut" | "dni" }
 */
export function detectPII(parsedData) {
  const { headers, rows } = parsedData;
  const pii_columns = {};

  headers.forEach((col) => {
    const sample = rows
      .slice(0, SAMPLE_SIZE)
      .map((r) => String(r[col] ?? '').trim())
      .filter((v) => v !== '' && !isDatePattern.test(v)); // Skip clear date patterns

    if (sample.length === 0) return;

    for (const [type, regex] of Object.entries(PATTERNS)) {
      const matchCount = sample.filter((v) => regex.test(v)).length;
      if (matchCount / sample.length >= MATCH_THRESHOLD) {
        pii_columns[col] = type;
        break; // Stop at first match per column
      }
    }
  });

  return pii_columns;
}
