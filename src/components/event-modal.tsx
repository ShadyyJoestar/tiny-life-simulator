import type { EventChoice, GameEvent } from '../domain/types';

type EventModalProps = {
  event: GameEvent;
  onChoose: (choice: EventChoice) => void;
};

export function EventModal({ event, onChoose }: EventModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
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
            background: '#f5ead6',
            color: '#7d5618',
            marginBottom: '0.6rem',
          }}
        >
          RANDOM EVENT
        </div>

        <h2 id="event-modal-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
          {event.title}
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.2rem' }}>
          {event.description}
        </p>

        <div style={{ display: 'grid', gap: '0.55rem' }}>
          {event.choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice)}
              style={{
                textAlign: 'left',
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-page)',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
              }}
            >
              {choice.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}