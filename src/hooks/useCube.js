import { useState, useCallback, useRef } from 'react';
import { initCube, applyMove, scrambleCube, solveMoves, isSolved } from '../utils/cubeLogic';

export function useCube() {
  const [cubeState, setCubeState] = useState(() => initCube());
  const [isAnimating, setIsAnimating] = useState(false);
  const [moveCount, setMoveCount] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isSolvedState, setIsSolvedState] = useState(true);
  const scrambleMovesRef = useRef([]);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const startTimer = useCallback(() => {
    if (!timerRunning) {
      setTimerRunning(true);
      startTimeRef.current = Date.now() - elapsedTime * 1000;
      timerRef.current = setInterval(() => {
        setElapsedTime(((Date.now() - startTimeRef.current) / 1000));
      }, 100);
    }
  }, [timerRunning, elapsedTime]);

  const stopTimer = useCallback(() => {
    setTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const resetTimer = useCallback(() => {
    stopTimer();
    setElapsedTime(0);
  }, [stopTimer]);

  const makeMove = useCallback((move) => {
    setCubeState(prev => {
      const next = applyMove(prev, move);
      setIsSolvedState(isSolved(next));
      if (isSolved(next)) stopTimer();
      return next;
    });
    setMoveCount(c => c + 1);
  }, [stopTimer]);

  const scramble = useCallback(() => {
    if (isAnimating) return;
    resetTimer();
    const { cube, moves } = scrambleCube(initCube(), 20);
    scrambleMovesRef.current = moves;
    setCubeState(cube);
    setMoveCount(0);
    setIsSolvedState(false);
    startTimer();
  }, [isAnimating, resetTimer, startTimer]);

  const reset = useCallback(() => {
    if (isAnimating) return;
    setCubeState(initCube());
    setMoveCount(0);
    setIsSolvedState(true);
    resetTimer();
    scrambleMovesRef.current = [];
  }, [isAnimating, resetTimer]);

  const solve = useCallback(async () => {
    if (isAnimating || scrambleMovesRef.current.length === 0) return;
    setIsAnimating(true);
    const solution = solveMoves(scrambleMovesRef.current);
    for (const move of solution) {
      await new Promise(r => setTimeout(r, 180));
      setCubeState(prev => applyMove(prev, move));
      setMoveCount(c => c + 1);
    }
    scrambleMovesRef.current = [];
    setIsSolvedState(true);
    stopTimer();
    setIsAnimating(false);
  }, [isAnimating, stopTimer]);

  return {
    cubeState,
    makeMove,
    scramble,
    reset,
    solve,
    isAnimating,
    moveCount,
    elapsedTime,
    timerRunning,
    isSolved: isSolvedState,
  };
}
