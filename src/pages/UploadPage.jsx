import { useState, useCallback } from 'react';
import { parseCSV } from '../tools/csvParser';

export default function UploadPage({ onData }) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleFile(file) {
    if (!file) return;
    if (!file.name.match(/\.csv$/i)) {
      setError('Only CSV files are supported.');
      return;
    }
    setError(null);
    setLoading(true);
    const result = await parseCSV(file);
    setLoading(false);

    if (result.error === 'FILE_TOO_LARGE') {
      setError('This file exceeds the 50 MB limit. Please upload a smaller CSV.');
      return;
    }
    if (result.error) {
      setError(`Could not parse file: ${result.message}`);
      return;
    }
    onData(result, file.name);
  }

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  const onInputChange = (e) => handleFile(e.target.files[0]);

  return (
    <div className="upload-page">
      <div className="upload-page__hero">
        <div className="upload-page__logo">
          <span className="upload-page__logo-mark">IB</span>
        </div>
        <h1 className="upload-page__title">InsightBoard</h1>
        <p className="upload-page__subtitle">
          Upload any CSV and get an automated visual analytics report — 100% in your browser.
        </p>
      </div>

      <label
        className={`upload-zone ${dragging ? 'upload-zone--dragging' : ''} ${loading ? 'upload-zone--loading' : ''}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        htmlFor="csv-input"
        aria-label="CSV upload area"
      >
        {loading ? (
          <>
            <div className="upload-zone__spinner" />
            <p className="upload-zone__text">Analysing your data…</p>
          </>
        ) : (
          <>
            <div className="upload-zone__icon">📤</div>
            <p className="upload-zone__text">Drag & drop your CSV here</p>
            <p className="upload-zone__sub">or click to browse — max 50 MB</p>
          </>
        )}
        <input
          id="csv-input"
          type="file"
          accept=".csv"
          className="upload-zone__input"
          onChange={onInputChange}
          disabled={loading}
        />
      </label>

      {error && (
        <div className="upload-page__error" role="alert">
          ⚠️ {error}
        </div>
      )}

      <ul className="upload-page__features">
        <li>📊 Auto-generated charts per column type</li>
        <li>🔐 PII detection with privacy alerts</li>
        <li>📈 Guarded Pearson correlation matrix</li>
        <li>📄 One-click PDF or PNG export</li>
      </ul>
    </div>
  );
}
