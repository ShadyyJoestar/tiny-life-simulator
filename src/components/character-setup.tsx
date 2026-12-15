import { useState, type FormEvent } from 'react';
import { DEFAULT_CHARACTER_NAME } from '../domain/default-state';

type CharacterSetupProps = {
  noticeMessage?: string | null;
  onStart: (characterName: string) => void;
};

export function CharacterSetup({ noticeMessage, onStart }: CharacterSetupProps) {
  const [nameInput, setNameInput] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const finalName = nameInput.trim() || DEFAULT_CHARACTER_NAME;
    onStart(finalName);
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem 1rem',
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '1.85rem',
          boxShadow: '0 8px 24px rgba(43, 38, 35, 0.06)',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '0.2rem 0.55rem',
            borderRadius: '999px',
            background: 'var(--bg-subtle)',
            color: 'var(--text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 700,
            marginBottom: '0.6rem',
          }}
        >
          COZY LIFE SIMULATION
        </div>

        <h1 style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>Tiny Life Simulator</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
          Every action changes the day. Every day shapes the life. Name your character to move into
          your apartment.
        </p>

        {noticeMessage && (
          <div
            role="alert"
            style={{
              marginBottom: '1rem',
              padding: '0.65rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              background: '#fdf0ed',
              border: '1px solid #e6b8af',
              color: '#8a2c1c',
              fontSize: '0.83rem',
            }}
          >
            {noticeMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.95rem' }}>
          <label style={{ display: 'grid', gap: '0.4rem', fontSize: '0.9rem', fontWeight: 600 }}>
            Character Name
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={`e.g. ${DEFAULT_CHARACTER_NAME}`}
              maxLength={24}
              autoFocus
              style={{
                padding: '0.68rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-page)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                fontFamily: 'inherit',
              }}
            />
          </label>

          <button
            type="submit"
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              background: 'var(--accent-primary)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            Start Day 1
          </button>
        </form>
      </section>
    </main>
  );
}