import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const SortTools = ({ onAction }) => {
  const [selectedOnly, setSelectedOnly] = useState(false);

  return (
    <div className="space-y-4 mt-4">
      <div className="flex items-center space-x-2 text-sm text-text-primary mb-2">
        <input 
          type="checkbox" 
          checked={selectedOnly} 
          onChange={(e) => setSelectedOnly(e.target.checked)} 
          className="rounded text-accent-cyan" 
        />
        <span>Apply to selected range only (if applicable)</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        <Button variant="panel" onClick={() => onAction('sort', { type: 'sortAsc' })}>↑ Sort A→Z</Button>
        <Button variant="panel" onClick={() => onAction('sort', { type: 'sortDesc' })}>↓ Sort Z→A</Button>
        <Button variant="panel" onClick={() => onAction('sort', { type: 'sortByLength' })}># Sort by Length</Button>
        <Button variant="panel" onClick={() => onAction('sort', { type: 'shuffle' })}>🔀 Shuffle</Button>
        <Button variant="panel" onClick={() => onAction('sort', { type: 'reverseLines' })}>↕ Reverse Lines</Button>
      </div>
    </div>
  );
};
