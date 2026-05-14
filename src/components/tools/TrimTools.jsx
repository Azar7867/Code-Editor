import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const TrimTools = ({ onAction }) => {
  const [indentSize, setIndentSize] = useState('2');

  return (
    <div className="space-y-4 mt-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        <Button variant="panel" onClick={() => onAction('trim', { type: 'trimLeading' })}>Trim Leading</Button>
        <Button variant="panel" onClick={() => onAction('trim', { type: 'trimTrailing' })}>Trim Trailing</Button>
        <Button variant="panel" onClick={() => onAction('trim', { type: 'trimBoth' })}>Trim Both</Button>
        <Button variant="panel" onClick={() => onAction('trim', { type: 'normalizeSpaces' })}>Normalize Spaces</Button>
        <Button variant="panel" onClick={() => onAction('trim', { type: 'removeTabs' })}>Remove Tabs</Button>
        <Button variant="panel" onClick={() => onAction('trim', { type: 'removeExtraBlankLines' })}>Remove Extra Blank Lines</Button>
        <Button variant="panel" onClick={() => onAction('trim', { type: 'removeAllWhitespace' })}>Remove All Whitespace</Button>
      </div>

      <div className="pt-4 border-t border-border/50 flex flex-wrap items-center gap-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-muted">Indent Size:</label>
          <input 
            type="number" 
            value={indentSize}
            onChange={(e) => setIndentSize(e.target.value)}
            className="w-16 bg-bg-elevated border border-border rounded px-2 py-1 text-sm focus:outline-none"
            min="1"
            max="8"
          />
        </div>
        <div className="flex space-x-2">
          <Button variant="ghost" onClick={() => onAction('trim', { type: 'tabsToSpaces', size: parseInt(indentSize) })}>Tabs → Spaces</Button>
          <Button variant="ghost" onClick={() => onAction('trim', { type: 'spacesToTabs', size: parseInt(indentSize) })}>Spaces → Tabs</Button>
        </div>
      </div>
    </div>
  );
};
