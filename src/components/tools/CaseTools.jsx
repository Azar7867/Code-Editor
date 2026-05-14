import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const CaseTools = ({ onAction }) => {
  const [scope, setScope] = useState('entire');
  const [startLine, setStartLine] = useState('');
  const [endLine, setEndLine] = useState('');

  const handleAction = (type) => {
    let lineRange = null;
    if (scope === 'range') {
      const start = parseInt(startLine);
      const end = parseInt(endLine);
      if (!isNaN(start) && !isNaN(end) && start > 0 && end >= start) {
        lineRange = { start, end };
      }
    }
    onAction('transformCase', { type, lineRange });
  };

  return (
    <div className="space-y-4 mt-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <label className="text-sm text-text-muted">Scope:</label>
        <select 
          value={scope} 
          onChange={(e) => setScope(e.target.value)}
          className="bg-bg-elevated border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-accent-cyan"
        >
          <option value="entire">Entire text</option>
          <option value="range">Line range</option>
        </select>
        
        {scope === 'range' && (
          <div className="flex items-center space-x-2">
            <input 
              type="number" 
              placeholder="From" 
              value={startLine}
              onChange={(e) => setStartLine(e.target.value)}
              className="w-20 bg-bg-elevated border border-border rounded px-2 py-1.5 text-sm focus:outline-none"
            />
            <span className="text-text-muted">to</span>
            <input 
              type="number" 
              placeholder="To" 
              value={endLine}
              onChange={(e) => setEndLine(e.target.value)}
              className="w-20 bg-bg-elevated border border-border rounded px-2 py-1.5 text-sm focus:outline-none"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
        <Button variant="panel" onClick={() => handleAction('lowercase')}>abc lowercase</Button>
        <Button variant="panel" onClick={() => handleAction('uppercase')}>ABC UPPERCASE</Button>
        <Button variant="panel" onClick={() => handleAction('capitalize')}>Abc Capitalize</Button>
        <Button variant="panel" onClick={() => handleAction('titleCase')}>Title Case</Button>
        <Button variant="panel" onClick={() => handleAction('sentenceCase')}>Sentence case</Button>
        <Button variant="panel" onClick={() => handleAction('toggleCase')}>tOGGLE cASE</Button>
        <Button variant="panel" onClick={() => handleAction('camelCase')}>camelCase</Button>
        <Button variant="panel" onClick={() => handleAction('snakeCase')}>snake_case</Button>
        <Button variant="panel" onClick={() => handleAction('kebabCase')}>kebab-case</Button>
        <Button variant="panel" onClick={() => handleAction('screamingSnake')}>SCREAMING_SNAKE</Button>
      </div>
    </div>
  );
};
