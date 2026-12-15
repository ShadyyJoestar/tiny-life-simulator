import { formatDuration } from '../domain/time';
import type { DailySummaryData } from '../domain/types';

type DailySummaryModalProps = {
  summary: DailySummaryData;
  currentDay: number;
  onContinue: () => void;
};

function formatSigned(val: number): string {
  if (val > 0) return `+${val}`;
  return String(val);
}

export function DailySummaryModal({
  summary,
  currentDay,
  onContinue,
}: DailySummaryModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-summary-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(28, 24, 21, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.18)',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: '0.74rem',
            fontWeight: 700,
            padding: '0.18rem 0.55rem',
            borderRadius: '999px',
            background: '#e5f0e8',
            color: '#2d593a',
            marginBottom: '0.6rem',
          }}
        >
          END OF DAY {summary.day}
        </div>

        <h2 id="daily-summary-title" style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>
          Day {summary.day} Summary
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1rem' }}>
          {summary.morningNote}
        </p>

        <div
          style={{
            background: 'var(--bg-page)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.9rem',
            display: 'grid',
            gap: '0.45rem',
            fontSize: '0.88rem',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Activities Completed:</span>
            <strong>{summary.activitiesCount}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Active Time Spent:</span>
            <strong>{formatDuration(summary.totalMinutesSpent)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Money Earned / Spent:</span>
            <strong>
              +${summary.moneyEarned} / -${summary.moneySpent}
            </strong>
          </div>
          <hr
            style={{
              border: 'none',
              borderTop: '1px solid var(--border-color)',
              margin: '0.25rem 0',
            }}
          />
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Net Needs Yesterday: Energy ({formatSigned(summary.netNeedsChange.energy)}), Hunger (
            {formatSigned(summary.netNeedsChange.hunger)}), Happiness (
            {formatSigned(summary.netNeedsChange.happiness)}), Social (
            {formatSigned(summary.netNeedsChange.social)})
          </div>
          {summary.eventsOccurred.length > 0 && (
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Events: <strong>{summary.eventsOccurred.join(', ')}</strong>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onContinue}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: 'var(--accent-primary)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.95rem',
          }}
        >
          Start Day {currentDay}
        </button>
      </div>
    </div>
  );
}