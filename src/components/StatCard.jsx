/**
 * StatCard — displays statistical summary for one column.
 * stat: output of analyticsEngine for one column
 */
export default function StatCard({ name, stat }) {
  const nullPct = Math.round((stat.null_pct ?? 0) * 100);
  const isHighNull = nullPct > 80;

  return (
    <div className="stat-card">
      <div className="stat-card__header">
        <span className="stat-card__name" title={name}>{name}</span>
        <span className={`stat-card__badge stat-card__badge--${stat.type}`}>{stat.type}</span>
      </div>

      {stat.type === 'numeric' && (
        <div className="stat-card__body">
          <div className="stat-card__row"><span>Mean</span><strong>{stat.mean?.toLocaleString()}</strong></div>
          <div className="stat-card__row"><span>Median</span><strong>{stat.median?.toLocaleString()}</strong></div>
          <div className="stat-card__row"><span>Std Dev</span><strong>{stat.std?.toLocaleString()}</strong></div>
          <div className="stat-card__row"><span>Min</span><strong>{stat.min?.toLocaleString()}</strong></div>
          <div className="stat-card__row"><span>Max</span><strong>{stat.max?.toLocaleString()}</strong></div>
          <div className="stat-card__row"><span>Unique</span><strong>{stat.unique_count?.toLocaleString()}</strong></div>
        </div>
      )}

      {stat.type === 'categorical' && (
        <div className="stat-card__body">
          <div className="stat-card__row"><span>Unique</span><strong>{stat.unique_count?.toLocaleString()}</strong></div>
          <div className="stat-card__top-values">
            {stat.top_values?.slice(0, 5).map(({ name: val, count }) => (
              <div key={val} className="stat-card__top-row">
                <span className="stat-card__top-label" title={val}>{val}</span>
                <span className="stat-card__top-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stat.type === 'datetime' && (
        <div className="stat-card__body">
          <div className="stat-card__row"><span>Min Date</span><strong>{stat.min_date ? new Date(stat.min_date).toLocaleDateString() : '—'}</strong></div>
          <div className="stat-card__row"><span>Max Date</span><strong>{stat.max_date ? new Date(stat.max_date).toLocaleDateString() : '—'}</strong></div>
          <div className="stat-card__row"><span>Unique</span><strong>{stat.unique_count?.toLocaleString()}</strong></div>
        </div>
      )}

      <div className="stat-card__footer">
        <span className={`stat-card__null ${isHighNull ? 'stat-card__null--high' : ''}`}>
          Nulls: {nullPct}%
        </span>
        <div className="stat-card__null-bar">
          <div
            className="stat-card__null-fill"
            style={{ width: `${nullPct}%`, backgroundColor: isHighNull ? 'var(--color-danger)' : 'var(--color-accent)' }}
          />
        </div>
      </div>
    </div>
  );
}
