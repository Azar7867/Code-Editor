import React from 'react';

export const Kbd = ({ children }) => {
  return (
    <kbd className="px-2 py-1 text-xs font-mono font-semibold bg-bg-surface text-text-primary border border-border rounded-md shadow-sm">
      {children}
    </kbd>
  );
};
