import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';

/**
 * ChartPanel — renders the appropriate chart for a column
 * based on its inferred type.
 */
export default function ChartPanel({ name, stat, rows }) {
  if (!stat || !rows) return null;

  /* ── Numeric → Histogram (binned bar chart) ───────────────────── */
  if (stat.type === 'numeric') {
    const values = rows
      .map((r) => r[name])
      .filter((v) => typeof v === 'number' && !isNaN(v));

    if (values.length === 0) return <EmptyChart name={name} />;

    const binCount = Math.min(20, Math.ceil(Math.sqrt(values.length)));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const binSize = range / binCount;

    const bins = Array.from({ length: binCount }, (_, i) => ({
      label: `${(min + i * binSize).toFixed(1)}`,
      count: 0,
    }));
    values.forEach((v) => {
      const idx = Math.min(Math.floor((v - min) / binSize), binCount - 1);
      bins[idx].count++;
    });

    return (
      <div className="chart-panel">
        <h4 className="chart-panel__title">{name}</h4>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={bins} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="label" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="count" fill="var(--color-primary)" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  /* ── Categorical → Top-10 bar chart ──────────────────────────── */
  if (stat.type === 'categorical') {
    const data = (stat.top_values ?? []).slice(0, 10);
    if (data.length === 0) return <EmptyChart name={name} />;

    return (
      <div className="chart-panel">
        <h4 className="chart-panel__title">{name}</h4>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis type="number" tick={{ fontSize: 10 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={80} />
            <Tooltip />
            <Bar dataKey="count" radius={[0, 3, 3, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={i % 2 === 0 ? 'var(--color-primary)' : 'var(--color-secondary)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  /* ── Datetime → Counts over time (line chart) ─────────────────── */
  if (stat.type === 'datetime') {
    const countByYear = {};
    rows.forEach((r) => {
      const v = r[name];
      if (!v) return;
      const d = new Date(v);
      if (isNaN(d.getTime())) return;
      const yr = d.getFullYear();
      countByYear[yr] = (countByYear[yr] || 0) + 1;
    });
    const data = Object.entries(countByYear)
      .sort(([a], [b]) => a - b)
      .map(([year, count]) => ({ year, count }));

    if (data.length === 0) return <EmptyChart name={name} />;

    return (
      <div className="chart-panel">
        <h4 className="chart-panel__title">{name}</h4>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="year" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="var(--color-accent)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
}

function EmptyChart({ name }) {
  return (
    <div className="chart-panel chart-panel--empty">
      <h4 className="chart-panel__title">{name}</h4>
      <p className="chart-panel__empty-msg">No data to chart</p>
    </div>
  );
}
