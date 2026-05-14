import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const LineRangePanel = ({ onAction }) => {
  const [startLine, setStartLine] = useState('');
  const [endLine, setEndLine] = useState('');

  const getRange = () => {
    const s = parseInt(startLine);
    const e = parseInt(endLine);
    if (!isNaN(s) && !isNaN(e) && s > 0 && e >= s) {
      return { start: s, end: e };
    }
    return null;
  };

  const handleAction = (type) => {
    const range = getRange();
    if (range) {
      onAction('lineRange', { type, range });
    }
  };

  return (
    <div className="space-y-4 mt-4">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-muted">Start Line:</label>
          <input 
            type="number" 
            min="1"
            value={startLine}
            onChange={(e) => setStartLine(e.target.value)}
            className="w-20 bg-bg-elevated border border-border rounded px-2 py-1.5 text-sm focus:outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-muted">End Line:</label>
          <input 
            type="number" 
            min="1"
            value={endLine}
            onChange={(e) => setEndLine(e.target.value)}
            className="w-20 bg-bg-elevated border border-border rounded px-2 py-1.5 text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-2">
        <Button variant="panel" className="text-error hover:text-error" onClick={() => handleAction('delete')}>Delete Range</Button>
        <Button variant="panel" onClick={() => handleAction('lowercase')}>Lowercase</Button>
        <Button variant="panel" onClick={() => handleAction('uppercase')}>Uppercase</Button>
        <Button variant="panel" onClick={() => handleAction('trim')}>Trim</Button>
        <Button variant="panel" onClick={() => handleAction('copy')}>Copy Range</Button>
        <Button variant="panel" onClick={() => handleAction('reverse')}>Reverse</Button>
        <Button variant="panel" onClick={() => handleAction('duplicate')}>Duplicate</Button>
        <Button variant="panel" className="text-accent-cyan" onClick={() => handleAction('extractNew')}>Extract as New Tab</Button>
      </div>
    </div>
  );
};
