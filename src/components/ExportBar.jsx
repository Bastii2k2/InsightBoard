import { useState } from 'react';
import { exportToPDF, exportToPNG } from '../tools/exportEngine';

export default function ExportBar({ filename = 'insightboard-report' }) {
  const [loading, setLoading] = useState(null); // 'pdf' | 'png' | null

  async function handleExport(type) {
    setLoading(type);
    try {
      if (type === 'pdf') await exportToPDF(`${filename}.pdf`);
      else await exportToPNG(`${filename}.png`);
    } catch (e) {
      console.error('Export failed:', e);
      alert('Export failed. Please try again.');
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="export-bar">
      <span className="export-bar__label">Export Report:</span>
      <button
        className="export-bar__btn export-bar__btn--pdf"
        onClick={() => handleExport('pdf')}
        disabled={loading !== null}
      >
        {loading === 'pdf' ? '⏳ Generating...' : '📄 Export PDF'}
      </button>
      <button
        className="export-bar__btn export-bar__btn--png"
        onClick={() => handleExport('png')}
        disabled={loading !== null}
      >
        {loading === 'png' ? '⏳ Generating...' : '🖼️ Export PNG'}
      </button>
    </div>
  );
}
