import { useMemo } from 'react';
import { runAnalytics } from '../tools/analyticsEngine';
import { detectPII } from '../tools/piiDetector';
import AlertBanner from '../components/AlertBanner';
import StatCard from '../components/StatCard';
import ChartPanel from '../components/ChartPanel';
import CorrelationMatrix from '../components/CorrelationMatrix';
import ExportBar from '../components/ExportBar';

export default function DashboardPage({ parsedData, filename, onReset }) {
  const { headers, rows, meta } = parsedData;

  const analytics = useMemo(() => runAnalytics(parsedData), [parsedData]);
  const piiColumns = useMemo(() => detectPII(parsedData), [parsedData]);

  // Build alert list
  const alerts = [];
  meta.duplicate_headers_renamed.forEach((msg) => {
    alerts.push({ level: 'warning', reason: 'duplicate_header', message: msg });
  });
  headers.forEach((h) => {
    if ((meta.null_pct_per_col[h] ?? 0) > 0.8) {
      alerts.push({ level: 'warning', col: h, reason: 'high_null' });
    }
  });
  Object.entries(piiColumns).forEach(([col, type]) => {
    alerts.push({ level: 'danger', col, reason: 'pii', message: type });
  });

  const baseFilename = filename?.replace('.csv', '') ?? 'insightboard-report';

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span className="sidebar__logo-mark">IB</span>
          <span className="sidebar__brand-name">InsightBoard</span>
        </div>
        <nav className="sidebar__nav">
          <a href="#overview" className="sidebar__nav-item sidebar__nav-item--active">📊 Overview</a>
          <a href="#charts" className="sidebar__nav-item">📈 Charts</a>
          <a href="#correlations" className="sidebar__nav-item">🔗 Correlations</a>
        </nav>
        <div className="sidebar__meta">
          <p className="sidebar__filename" title={filename}>{filename}</p>
          <p className="sidebar__fileinfo">{meta.total_rows.toLocaleString()} rows · {meta.total_cols} columns</p>
          <button className="sidebar__reset-btn" onClick={onReset}>← Upload new file</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="dashboard__main" id="dashboard-export">
        {/* Top bar */}
        <header className="dashboard__header">
          <div>
            <h2 className="dashboard__heading">Analytics Report</h2>
            <p className="dashboard__subheading">{filename} · Generated {new Date().toLocaleDateString()}</p>
          </div>
          <ExportBar filename={baseFilename} />
        </header>

        {/* Alerts */}
        {alerts.length > 0 && (
          <section className="dashboard__alerts" aria-label="Data quality alerts">
            {alerts.map((a, i) => (
              <AlertBanner key={i} {...a} />
            ))}
          </section>
        )}

        {/* Summary stat cards */}
        <section id="overview" className="dashboard__section">
          <h3 className="dashboard__section-title">Column Summary</h3>
          <div className="stat-grid">
            {headers.map((h) => (
              analytics.summary_stats[h] && (
                <StatCard key={h} name={h} stat={analytics.summary_stats[h]} />
              )
            ))}
          </div>
        </section>

        {/* Charts */}
        <section id="charts" className="dashboard__section">
          <h3 className="dashboard__section-title">Data Distributions</h3>
          <div className="chart-grid">
            {headers.map((h) => (
              analytics.summary_stats[h] && (
                <ChartPanel key={h} name={h} stat={analytics.summary_stats[h]} rows={rows} />
              )
            ))}
          </div>
        </section>

        {/* Correlation Matrix */}
        <section id="correlations" className="dashboard__section">
          <CorrelationMatrix correlations={analytics.correlations} />
        </section>
      </main>
    </div>
  );
}
