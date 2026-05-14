import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const SpecialCharTools = ({ onAction }) => {
  const [customChars, setCustomChars] = useState('');

  return (
    <div className="space-y-4 mt-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end mb-4">
        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Remove Specific Characters</label>
          <input 
            type="text" 
            placeholder="e.g. !@#$%" 
            value={customChars}
            onChange={(e) => setCustomChars(e.target.value)}
            className="w-full bg-bg-elevated border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-accent-cyan"
          />
        </div>
        <Button 
          onClick={() => onAction('special', { type: 'custom', chars: customChars })}
          disabled={!customChars}
        >
          Apply
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        <Button variant="panel" onClick={() => onAction('special', { type: 'removeSymbols' })}>Remove All Symbols</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'removeNumbers' })}>Remove Numbers</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'removeLetters' })}>Remove Letters</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'keepLetters' })}>Keep Only Letters</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'keepNumbers' })}>Keep Only Numbers</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'keepAlphanumeric' })}>Keep Alphanumeric</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'removePunctuation' })}>Remove Punctuation</Button>
        <Button variant="panel" onClick={() => onAction('special', { type: 'removeEmoji' })}>Remove Emoji</Button>
      </div>
    </div>
  );
};
