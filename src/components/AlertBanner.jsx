import { useState } from 'react';

/**
 * AlertBanner — displays a single alert with dismiss support.
 * level: "warning" | "danger"
 */
export default function AlertBanner({ level, col, reason, message }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const isWarning = level === 'warning';
  const icon = isWarning ? '⚠️' : '🔴';
  const label = isWarning ? 'WARNING' : 'DANGER';

  const reasonMap = {
    high_null: `Column "${col}" has >80% null values`,
    pii: `Column "${col}" contains potential PII (${message})`,
    duplicate_header: `Duplicate header renamed: ${message}`,
  };

  return (
    <div className={`alert-banner alert-banner--${level}`} role="alert">
      <span className="alert-banner__icon">{icon}</span>
      <span className="alert-banner__label">{label}</span>
      <span className="alert-banner__text">{reasonMap[reason] || message}</span>
      <button
        className="alert-banner__dismiss"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss alert"
      >
        ×
      </button>
    </div>
  );
}
