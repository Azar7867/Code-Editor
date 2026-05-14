import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const RemoveTools = ({ onAction }) => {
  const [customPattern, setCustomPattern] = useState('');
  const [autoDetect, setAutoDetect] = useState(true);
  
  const [removeWord, setRemoveWord] = useState('');
  const [exactMatch, setExactMatch] = useState(true);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      {/* Remove Command Lines */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Command Lines</h4>
        <div className="flex flex-col space-y-2">
          <input 
            type="text" 
            placeholder="Custom pattern (regex)..." 
            value={customPattern}
            onChange={(e) => setCustomPattern(e.target.value)}
            className="w-full bg-bg-elevated border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-accent-cyan"
          />
          <label className="flex items-center space-x-2 text-sm text-text-primary cursor-pointer">
            <input 
              type="checkbox" 
              checked={autoDetect}
              onChange={(e) => setAutoDetect(e.target.checked)}
              className="rounded border-border bg-bg-elevated text-accent-cyan focus:ring-accent-cyan"
            />
            <span>Auto-detect common CLI patterns (npm, git, etc.)</span>
          </label>
          <Button 
            variant="danger" 
            onClick={() => onAction('removeCommandLines', { customPatterns: customPattern ? [customPattern] : [], autoDetect })}
            className="mt-2"
          >
            Remove Command Lines
          </Button>
        </div>
      </div>

      {/* Remove Specific Word */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Specific Word/Pattern</h4>
        <div className="flex flex-col space-y-2">
          <input 
            type="text" 
            placeholder="Word or pattern to remove..." 
            value={removeWord}
            onChange={(e) => setRemoveWord(e.target.value)}
            className="w-full bg-bg-elevated border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-error"
          />
          <div className="flex flex-wrap gap-4 text-sm text-text-primary">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={exactMatch} onChange={(e) => setExactMatch(e.target.checked)} className="rounded text-accent-cyan" />
              <span>Exact word</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} className="rounded text-accent-cyan" />
              <span>Case sensitive</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={useRegex} onChange={(e) => setUseRegex(e.target.checked)} className="rounded text-accent-cyan" />
              <span>Use Regex</span>
            </label>
          </div>
          <div className="flex space-x-2 mt-2">
            <Button variant="danger" className="flex-1" onClick={() => onAction('removeWord', { word: removeWord, exact: exactMatch, caseSensitive, useRegex, replaceAll: false })}>Remove First</Button>
            <Button variant="danger" className="flex-1" onClick={() => onAction('removeWord', { word: removeWord, exact: exactMatch, caseSensitive, useRegex, replaceAll: true })}>Remove All</Button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="md:col-span-2 space-y-3 pt-4 border-t border-border/50">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">Quick Actions</h4>
        <div className="flex flex-wrap gap-2">
          <Button variant="panel" className="w-auto" onClick={() => onAction('removeEmptyLines')}>Remove Empty Lines</Button>
          <Button variant="panel" className="w-auto" onClick={() => onAction('removeDuplicateLines')}>Remove Duplicate Lines</Button>
        </div>
      </div>
    </div>
  );
};
