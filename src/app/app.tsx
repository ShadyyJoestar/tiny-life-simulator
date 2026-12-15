import { useState } from 'react';
import { CharacterSetup } from '../components/character-setup';
import { createDefaultGameState } from '../domain/default-state';
import { applyNeedEffects, getNeedStatus } from '../domain/needs';
import { advanceMinutes, canFitInCurrentDay, formatClock, getTimePeriod } from '../domain/time';
import type { GameState } from '../domain/types';

export default function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);

  if (!gameState) {
    return (
      <CharacterSetup
        onStart={(characterName) => setGameState(createDefaultGameState(characterName))}
      />
    );
  }

  const timePeriod = getTimePeriod(gameState.minutes);

  function handleTestAdvanceTime() {
    setGameState((prev) => {
      if (!prev || !canFitInCurrentDay(prev.minutes, 60)) return prev;
      return {
        ...prev,
        minutes: advanceMinutes(prev.minutes, 60),
        needs: applyNeedEffects(prev.needs, { energy: -8, hunger: -10 }),
      };
    });
  }

  function handleTestNormalizeBounds() {
    setGameState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        needs: applyNeedEffects(prev.needs, { energy: 500, hunger: -500 }),
      };
    });
  }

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
            Player: <strong>{gameState.characterName}</strong>{' '}
            <button
              type="button"
              onClick={() => setGameState(null)}
              style={{
                marginLeft: '0.5rem',
                padding: '0.15rem 0.5rem',
                fontSize: '0.78rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              Change Name
            </button>
          </p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
            Day {gameState.day} — {formatClock(gameState.minutes)} ({timePeriod})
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
            <li>
              Energy: {gameState.needs.energy} / 100 ({getNeedStatus(gameState.needs.energy)})
            </li>
            <li>
              Hunger: {gameState.needs.hunger} / 100 ({getNeedStatus(gameState.needs.hunger)})
            </li>
            <li>
              Happiness: {gameState.needs.happiness} / 100 ({getNeedStatus(gameState.needs.happiness)})
            </li>
            <li>
              Social: {gameState.needs.social} / 100 ({getNeedStatus(gameState.needs.social)})
            </li>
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

        {/* 3. Action Area (Milestone 2 Test Controls) */}
        <section
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
          }}
        >
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Activities (M2 Test)</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Temporary controls to verify time progression and 0–100 needs clamping.
          </p>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={handleTestAdvanceTime}
              style={{
                padding: '0.6rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-subtle)',
                fontWeight: 600,
              }}
            >
              Simulate +1 Hour (-8 Energy, -10 Hunger)
            </button>
            <button
              type="button"
              onClick={handleTestNormalizeBounds}
              style={{
                padding: '0.6rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-subtle)',
                fontWeight: 600,
              }}
            >
              Test Bounds (+500 Energy, -500 Hunger)
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}