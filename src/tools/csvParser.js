import Papa from 'papaparse';

const MAX_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB

/**
 * Renames duplicate headers by appending _1, _2, etc.
 * Returns { renamedHeaders, renames[] } where renames holds human-readable log entries.
 */
function deduplicateHeaders(headers) {
  const seen = {};
  const renamed = [];
  const result = headers.map((h) => {
    const base = h || 'column';
    if (seen[base] === undefined) {
      seen[base] = 0;
      return base;
    }
    seen[base] += 1;
    const newName = `${base}_${seen[base]}`;
    renamed.push(`${base} → ${newName}`);
    return newName;
  });
  return { renamedHeaders: result, renames: renamed };
}

/**
 * Computes null percentage per column.
 */
function computeNullPct(headers, rows) {
  const counts = {};
  headers.forEach((h) => (counts[h] = 0));
  rows.forEach((row) => {
    headers.forEach((h) => {
      const v = row[h];
      if (v === null || v === undefined || v === '') counts[h]++;
    });
  });
  const pct = {};
  headers.forEach((h) => {
    pct[h] = rows.length > 0 ? counts[h] / rows.length : 0;
  });
  return pct;
}

/**
 * Parse a CSV File object.
 * Returns the Intermediate Shape defined in gemini.md.
 */
export function parseCSV(file) {
  return new Promise((resolve) => {
    if (file.size > MAX_SIZE_BYTES) {
      resolve({ error: 'FILE_TOO_LARGE' });
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete(results) {
        if (results.errors.length > 0 && results.data.length === 0) {
          resolve({ error: 'PARSE_ERROR', message: results.errors[0].message });
          return;
        }

        const rawHeaders = results.meta.fields || [];
        const { renamedHeaders, renames } = deduplicateHeaders(rawHeaders);

        // Re-map rows to renamed headers if there were duplicates
        const rows = results.data.map((row) => {
          const newRow = {};
          rawHeaders.forEach((orig, i) => {
            newRow[renamedHeaders[i]] = row[orig];
          });
          return newRow;
        });

        const nullPct = computeNullPct(renamedHeaders, rows);
        const warnings = renamedHeaders
          .filter((h) => nullPct[h] > 0.8)
          .map((h) => `Column "${h}" has ${Math.round(nullPct[h] * 100)}% null values`);

        resolve({
          headers: renamedHeaders,
          rows,
          meta: {
            total_rows: rows.length,
            total_cols: renamedHeaders.length,
            duplicate_headers_renamed: renames,
            null_pct_per_col: nullPct,
            pii_columns: {},
            warnings,
          },
        });
      },
      error(err) {
        resolve({ error: 'PARSE_ERROR', message: err.message });
      },
    });
  });
}
