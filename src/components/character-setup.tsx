import { useState, type FormEvent } from 'react';
import { DEFAULT_CHARACTER_NAME } from '../domain/default-state';

type CharacterSetupProps = {
  onStart: (characterName: string) => void;
};

export function CharacterSetup({ onStart }: CharacterSetupProps) {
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
          maxWidth: '420px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '1.75rem',
        }}
      >
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Tiny Life Simulator</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
          Every action changes the day. Set your character&apos;s name to begin.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.9rem' }}>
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
                padding: '0.65rem 0.8rem',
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
              padding: '0.7rem 1rem',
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