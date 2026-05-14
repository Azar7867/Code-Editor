import { useState, useEffect } from 'react';

export const useLocalStorage = (key, init) => {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    const t = setTimeout(() => localStorage.setItem(key, JSON.stringify(val)), 500);
    return () => clearTimeout(t);
  }, [key, val]);

  return [val, setVal];
};
