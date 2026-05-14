import { useState, useCallback } from 'react';

export const useHistory = (init = '') => {
  const [history, setHistory] = useState([init]);
  const [idx, setIdx] = useState(0);

  const push = useCallback(s => {
    setHistory(h => {
      const n = [...h.slice(0, idx+1), s].slice(-50);
      setIdx(n.length - 1);
      return n;
    });
  }, [idx]);

  const undo = useCallback(() => setIdx(i => Math.max(0, i-1)), []);
  const redo = useCallback(() => setIdx(i => Math.min(history.length-1, i+1)), [history.length]);

  return { current: history[idx], canUndo: idx>0, canRedo: idx<history.length-1, push, undo, redo, setHistory, setIdx };
};
