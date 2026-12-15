import { useEffect, useState } from 'react';
import { ACTIVITIES } from '../data/activities';
import { GAME_EVENTS } from '../data/events';
import { createDefaultGameState } from '../domain/default-state';
import {
  dismissDailySummary,
  performActivity,
  resolveActiveEvent,
} from '../domain/simulation';
import type {
  ActivityDefinition,
  EventChoice,
  GameState,
  SimulationFeedback,
} from '../domain/types';
import {
  clearSavedGame,
  loadGameFromStorage,
  saveGameToStorage,
} from '../storage/save-game';

export function useGame() {
  const [initialLoad] = useState(() => loadGameFromStorage());

  const [gameState, setGameState] = useState<GameState | null>(() =>
    initialLoad.status === 'loaded' ? initialLoad.state : null
  );
  const [feedback, setFeedback] = useState<SimulationFeedback | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(() =>
    initialLoad.status === 'corrupted' ? initialLoad.reason : null
  );

  useEffect(() => {
    if (initialLoad.status === 'corrupted') {
      clearSavedGame();
    }
  }, [initialLoad.status]);

  useEffect(() => {
    if (gameState) {
      saveGameToStorage(gameState);
    }
  }, [gameState]);

  function startNewGame(characterName: string) {
    const freshState = createDefaultGameState(characterName);
    setGameState(freshState);
    setFeedback(null);
    setErrorMessage(null);
    saveGameToStorage(freshState);
  }

  function handleSelectActivity(activity: ActivityDefinition) {
    if (!gameState) return;

    const result = performActivity(gameState, activity, GAME_EVENTS);
    if (!result.success) {
      setErrorMessage(result.reason);
      setFeedback(null);
      return;
    }

    setGameState(result.state);
    setFeedback(result.feedback);
    setErrorMessage(null);
  }

  function handleChooseEventOption(choice: EventChoice) {
    if (!gameState) return;

    const resolved = resolveActiveEvent(gameState, choice);
    setGameState(resolved.state);
    setFeedback(resolved.feedback);
    setErrorMessage(null);
  }

  function handleCloseDailySummary() {
    if (!gameState) return;
    setGameState((prev) => (prev ? dismissDailySummary(prev) : null));
  }

  function handleResetGame() {
    clearSavedGame();
    setGameState(null);
    setFeedback(null);
    setErrorMessage(null);
  }

  return {
    gameState,
    activities: ACTIVITIES,
    feedback,
    errorMessage,
    startNewGame,
    handleSelectActivity,
    handleChooseEventOption,
    handleCloseDailySummary,
    handleResetGame,
  };
}