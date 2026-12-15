import { useState } from 'react';
import { ActivityList } from '../components/activity-list';
import { CharacterSetup } from '../components/character-setup';
import { ACTIVITIES } from '../data/activities';
import { createDefaultGameState } from '../domain/default-state';
import { getNeedStatus } from '../domain/needs';
import { performActivity } from '../domain/simulation';
import { formatClock, getTimePeriod } from '../domain/time';
import type {
  ActivityDefinition,
  GameState,
  SimulationFeedback,
} from '../domain/types';

export default function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [feedback, setFeedback] = useState<SimulationFeedback | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!gameState) {
    return (
      <CharacterSetup
        onStart={(characterName) => {
          setGameState(createDefaultGameState(characterName));
          setFeedback(null);
          setErrorMessage(null);
        }}
      />
    );
  }

  const timePeriod = getTimePeriod(gameState.minutes);

  function handleSelectActivity(activity: ActivityDefinition) {
    if (!gameState) return;

    const result = performActivity(gameState, activity);
    if (!result.success) {
      setErrorMessage(result.reason);
      setFeedback(null);
      return;
    }

    setGameState(result.state);
    setFeedback(result.feedback);
    setErrorMessage(null);
  }

  return (
    <main style={{ maxWidth: '1150px', margin: '0 auto', padding: '1.5rem 1rem' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1rem',
          alignItems: 'start',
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
              Energy: <strong>{gameState.needs.energy}</strong> / 100 ({getNeedStatus(gameState.needs.energy)})
            </li>
            <li>
              Hunger: <strong>{gameState.needs.hunger}</strong> / 100 ({getNeedStatus(gameState.needs.hunger)})
            </li>
            <li>
              Happiness: <strong>{gameState.needs.happiness}</strong> / 100 ({getNeedStatus(gameState.needs.happiness)})
            </li>
            <li>
              Social: <strong>{gameState.needs.social}</strong> / 100 ({getNeedStatus(gameState.needs.social)})
            </li>
          </ul>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.75rem 0' }} />
          <ul style={{ listStyle: 'none', display: 'grid', gap: '0.4rem', fontSize: '0.95rem' }}>
            <li>Programming: <strong>{gameState.skills.programming}</strong></li>
            <li>Creativity: <strong>{gameState.skills.creativity}</strong></li>
            <li>Communication: <strong>{gameState.skills.communication}</strong></li>
            <li>Fitness: <strong>{gameState.skills.fitness}</strong></li>
          </ul>
        </section>

        {/* 2. World & Activity Log Area */}
        <section
          style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            display: 'grid',
            gap: '1rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Small Apartment</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              A quiet desk, a bed in the corner, and enough coffee to survive another day.
            </p>
          </div>

          <div
            style={{
              padding: '0.85rem',
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
            }}
          >
            <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Recent Activity Log</h3>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.45rem', fontSize: '0.83rem' }}>
              {gameState.activityLog.slice(0, 6).map((entry) => (
                <li
                  key={entry.id}
                  style={{
                    paddingBottom: '0.4rem',
                    borderBottom: '1px solid var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--text-primary)' }}>
                    [{formatClock(entry.minutes)}] {entry.title}:
                  </strong>{' '}
                  {entry.summary}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Action Area */}
        <ActivityList
          state={gameState}
          activities={ACTIVITIES}
          feedback={feedback}
          errorMessage={errorMessage}
          onSelectActivity={handleSelectActivity}
        />
      </div>
    </main>
  );
}