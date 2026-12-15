import { ActivityList } from '../components/activity-list';
import { CharacterSetup } from '../components/character-setup';
import { DailySummaryModal } from '../components/daily-summary-modal';
import { EventModal } from '../components/event-modal';
import { NeedsPanel } from '../components/needs-panel';
import { RoomScene } from '../components/room-scene';
import { formatClock, getTimePeriod } from '../domain/time';
import { useGame } from '../hooks/use-game';

export default function App() {
  const {
    gameState,
    activities,
    feedback,
    errorMessage,
    startNewGame,
    handleSelectActivity,
    handleChooseEventOption,
    handleCloseDailySummary,
    handleResetGame,
  } = useGame();

  if (!gameState) {
    return <CharacterSetup noticeMessage={errorMessage} onStart={startNewGame} />;
  }

  const timePeriod = getTimePeriod(gameState.minutes);

  function onConfirmReset() {
    const confirmed = window.confirm(
      'Reset your saved game and start over from Day 1? This cannot be undone.'
    );
    if (confirmed) {
      handleResetGame();
    }
  }

  return (
    <main style={{ maxWidth: '1180px', margin: '0 auto', padding: '1.5rem 1rem 3rem' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.85rem',
          marginBottom: '1.5rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.5rem' }}>Tiny Life Simulator</h1>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              marginTop: '0.15rem',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              Character: <strong style={{ color: 'var(--text-primary)' }}>{gameState.characterName}</strong>
            </span>
            <button
              type="button"
              onClick={onConfirmReset}
              style={{
                padding: '0.18rem 0.55rem',
                fontSize: '0.76rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              Reset Save
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700, fontSize: '1.12rem' }}>
            Day {gameState.day} — {formatClock(gameState.minutes)} ({timePeriod})
          </div>
          <div style={{ color: 'var(--accent-primary)', fontWeight: 700, fontSize: '1rem' }}>
            Money: ${gameState.money}
          </div>
        </div>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '1.1rem',
          alignItems: 'start',
        }}
      >
        {/* 1. Status Area */}
        <NeedsPanel needs={gameState.needs} skills={gameState.skills} />

        {/* 2. World & Log Area */}
        <RoomScene
          characterName={gameState.characterName}
          minutes={gameState.minutes}
          activityLog={gameState.activityLog}
        />

        {/* 3. Action Area */}
        <ActivityList
          state={gameState}
          activities={activities}
          feedback={feedback}
          errorMessage={errorMessage}
          onSelectActivity={handleSelectActivity}
        />
      </div>

      {gameState.activeEvent && (
        <EventModal event={gameState.activeEvent} onChoose={handleChooseEventOption} />
      )}

      {gameState.pendingDailySummary && (
        <DailySummaryModal
          summary={gameState.pendingDailySummary}
          currentDay={gameState.day}
          onContinue={handleCloseDailySummary}
        />
      )}
    </main>
  );
}