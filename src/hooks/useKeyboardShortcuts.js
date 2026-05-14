import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Find matching shortcut
      for (const [keyCombination, callback] of Object.entries(shortcuts)) {
        const keys = keyCombination.split('+').map(k => k.trim().toLowerCase());
        
        const ctrlKey = keys.includes('ctrl') || keys.includes('cmd');
        const shiftKey = keys.includes('shift');
        const altKey = keys.includes('alt');
        
        const key = keys.find(k => k !== 'ctrl' && k !== 'cmd' && k !== 'shift' && k !== 'alt');
        
        if (
          e.ctrlKey === ctrlKey &&
          e.shiftKey === shiftKey &&
          e.altKey === altKey &&
          (e.key.toLowerCase() === key || (e.code && e.code.toLowerCase().replace('key', '') === key))
        ) {
          e.preventDefault();
          callback(e);
          return;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};
