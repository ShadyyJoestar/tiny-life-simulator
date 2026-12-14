import { useState } from 'react';
import { createDefaultGameState } from '../domain/default-state';
import type { GameState } from '../domain/types';

function formatClock(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export default function App() {
  const [gameState] = useState<GameState>(() => createDefaultGameState());

  return (
    <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '1.5rem 1rem' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.5rem' }}>Tiny Life Simulator</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Player: <strong>{gameState.characterName}</strong>
          </p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
            Day {gameState.day} — {formatClock(gameState.minutes)}
          </div>
          <div style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
            Money: ${gameState.money}
          </div>
        </div>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
        }}
      >
        {/* 1. Status Area */}
        <section
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
          }}
        >
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Needs & Skills</h2>
          <ul style={{ listStyle: 'none', display: 'grid', gap: '0.5rem', marginBottom: '1rem' }}>
            <li>Energy: {gameState.needs.energy} / 100</li>
            <li>Hunger: {gameState.needs.hunger} / 100</li>
            <li>Happiness: {gameState.needs.happiness} / 100</li>
            <li>Social: {gameState.needs.social} / 100</li>
          </ul>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.75rem 0' }} />
          <ul style={{ listStyle: 'none', display: 'grid', gap: '0.4rem', fontSize: '0.95rem' }}>
            <li>Programming: {gameState.skills.programming}</li>
            <li>Creativity: {gameState.skills.creativity}</li>
            <li>Communication: {gameState.skills.communication}</li>
            <li>Fitness: {gameState.skills.fitness}</li>
          </ul>
        </section>

        {/* 2. World Area */}
        <section
          style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Small Apartment</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              A quiet desk, a bed in the corner, and enough coffee to survive another day.
            </p>
          </div>
          <div
            style={{
              marginTop: '1.5rem',
              padding: '0.75rem',
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}
          >
            Latest Log: {gameState.activityLog[0]?.summary}
          </div>
        </section>

        {/* 3. Action Area */}
        <section
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
          }}
        >
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Activities</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Activity system will be unlocked in Milestone 3.
          </p>
        </section>
      </div>
    </main>
  );
}