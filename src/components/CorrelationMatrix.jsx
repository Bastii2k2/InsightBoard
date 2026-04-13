/**
 * CorrelationMatrix — renders a guarded heatmap grid of pairwise Pearson correlations.
 * Cells with null (insufficient data) show "—".
 */
export default function CorrelationMatrix({ correlations }) {
  if (!correlations) return null;
  const { numeric_cols, matrix } = correlations;
  if (!numeric_cols || numeric_cols.length < 2) return null;

  function getColor(val) {
    if (val === null) return 'var(--color-surface)';
    if (val > 0) {
      const intensity = Math.round(val * 180);
      return `rgb(${20}, ${80}, ${intensity + 75})`;
    } else {
      const intensity = Math.round(Math.abs(val) * 180);
      return `rgb(${intensity + 75}, ${30}, ${30})`;
    }
  }

  function getCellValue(colA, colB) {
    if (colA === colB) return 1;
    const key1 = `${colA}__${colB}`;
    const key2 = `${colB}__${colA}`;
    return matrix[key1] !== undefined ? matrix[key1] : matrix[key2] !== undefined ? matrix[key2] : null;
  }

  return (
    <div className="correlation-matrix">
      <h3 className="correlation-matrix__title">Correlation Matrix</h3>
      <p className="correlation-matrix__subtitle">
        Pearson r — cells with &lt;{correlations.min_valid_rows} valid rows shown as —
      </p>
      <div className="correlation-matrix__scroll">
        <table className="correlation-matrix__table">
          <thead>
            <tr>
              <th />
              {numeric_cols.map((c) => (
                <th key={c} title={c} className="correlation-matrix__col-label">
                  <span>{c}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {numeric_cols.map((rowCol) => (
              <tr key={rowCol}>
                <td className="correlation-matrix__row-label" title={rowCol}>
                  {rowCol}
                </td>
                {numeric_cols.map((colCol) => {
                  const val = getCellValue(rowCol, colCol);
                  return (
                    <td
                      key={colCol}
                      className="correlation-matrix__cell"
                      style={{ backgroundColor: getColor(val) }}
                      title={val !== null ? `r = ${val}` : 'Insufficient data'}
                    >
                      <span style={{ color: val !== null && Math.abs(val) > 0.4 ? '#fff' : 'var(--color-text-primary)' }}>
                        {val !== null ? val.toFixed(2) : '—'}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
