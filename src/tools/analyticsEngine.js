const MIN_VALID_ROWS = 30; // Correlation guard from gemini.md rule #8

/* ─── Type Inference ─────────────────────────────────────────────── */

function inferType(values) {
  const nonNull = values.filter((v) => v !== null && v !== undefined && v !== '');
  if (nonNull.length === 0) return 'categorical';

  const numericCount = nonNull.filter((v) => typeof v === 'number' && !isNaN(v)).length;
  if (numericCount / nonNull.length > 0.8) return 'numeric';

  const dateCount = nonNull.filter((v) => {
    const d = new Date(v);
    return !isNaN(d.getTime()) && typeof v === 'string' && v.length > 4;
  }).length;
  if (dateCount / nonNull.length > 0.8) return 'datetime';

  return 'categorical';
}

/* ─── Numeric Stats ──────────────────────────────────────────────── */

function numericStats(values, nullPct) {
  const nums = values.filter((v) => typeof v === 'number' && !isNaN(v)).sort((a, b) => a - b);
  if (nums.length === 0) return { type: 'numeric', null_pct: nullPct, unique_count: 0 };

  const sum = nums.reduce((a, b) => a + b, 0);
  const mean = sum / nums.length;
  const median =
    nums.length % 2 === 0
      ? (nums[nums.length / 2 - 1] + nums[nums.length / 2]) / 2
      : nums[Math.floor(nums.length / 2)];
  const variance = nums.reduce((acc, v) => acc + (v - mean) ** 2, 0) / nums.length;

  return {
    type: 'numeric',
    mean: +mean.toFixed(4),
    median: +median.toFixed(4),
    std: +Math.sqrt(variance).toFixed(4),
    min: nums[0],
    max: nums[nums.length - 1],
    null_pct: nullPct,
    unique_count: new Set(nums).size,
  };
}

/* ─── Categorical Stats ──────────────────────────────────────────── */

function categoricalStats(values, nullPct) {
  const freq = {};
  values.forEach((v) => {
    if (v !== null && v !== undefined && v !== '') {
      freq[v] = (freq[v] || 0) + 1;
    }
  });
  const top_values = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));

  return {
    type: 'categorical',
    top_values,
    unique_count: Object.keys(freq).length,
    null_pct: nullPct,
  };
}

/* ─── Datetime Stats ─────────────────────────────────────────────── */

function datetimeStats(values, nullPct) {
  const dates = values
    .filter((v) => v !== null && v !== undefined && v !== '')
    .map((v) => new Date(v))
    .filter((d) => !isNaN(d.getTime()))
    .sort((a, b) => a - b);

  return {
    type: 'datetime',
    min_date: dates[0]?.toISOString() ?? null,
    max_date: dates[dates.length - 1]?.toISOString() ?? null,
    null_pct: nullPct,
    unique_count: new Set(dates.map((d) => d.toISOString())).size,
  };
}

/* ─── Pearson Correlation ────────────────────────────────────────── */

function pearson(colA, colB) {
  const pairs = colA
    .map((a, i) => [a, colB[i]])
    .filter(([a, b]) => typeof a === 'number' && typeof b === 'number' && !isNaN(a) && !isNaN(b));

  if (pairs.length < MIN_VALID_ROWS) return null; // Guarded

  const n = pairs.length;
  const meanA = pairs.reduce((s, [a]) => s + a, 0) / n;
  const meanB = pairs.reduce((s, [, b]) => s + b, 0) / n;
  const num = pairs.reduce((s, [a, b]) => s + (a - meanA) * (b - meanB), 0);
  const denA = Math.sqrt(pairs.reduce((s, [a]) => s + (a - meanA) ** 2, 0));
  const denB = Math.sqrt(pairs.reduce((s, [, b]) => s + (b - meanB) ** 2, 0));
  if (denA === 0 || denB === 0) return null;

  return +(num / (denA * denB)).toFixed(4);
}

/* ─── Main Export ────────────────────────────────────────────────── */

export function runAnalytics(parsedData) {
  const { headers, rows, meta } = parsedData;
  const { null_pct_per_col } = meta;

  // Build column value arrays
  const colValues = {};
  headers.forEach((h) => {
    colValues[h] = rows.map((r) => r[h]);
  });

  // Compute types and stats
  const summary_stats = {};
  const colTypes = {};
  headers.forEach((h) => {
    const type = inferType(colValues[h]);
    colTypes[h] = type;
    const nullPct = null_pct_per_col[h] ?? 0;
    if (type === 'numeric') summary_stats[h] = numericStats(colValues[h], nullPct);
    else if (type === 'datetime') summary_stats[h] = datetimeStats(colValues[h], nullPct);
    else summary_stats[h] = categoricalStats(colValues[h], nullPct);
  });

  // Compute guarded correlation matrix
  const numericCols = headers.filter((h) => colTypes[h] === 'numeric');
  const matrix = {};
  for (let i = 0; i < numericCols.length; i++) {
    for (let j = i + 1; j < numericCols.length; j++) {
      const key = `${numericCols[i]}__${numericCols[j]}`;
      matrix[key] = pearson(colValues[numericCols[i]], colValues[numericCols[j]]);
    }
  }

  return {
    summary_stats,
    col_types: colTypes,
    correlations: {
      guarded: true,
      min_valid_rows: MIN_VALID_ROWS,
      numeric_cols: numericCols,
      matrix,
    },
  };
}
