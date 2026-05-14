import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const SearchReplacePanel = ({ onAction }) => {
  const [find, setFind] = useState('');
  const [replace, setReplace] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  return (
    <div className="space-y-4 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Find</label>
          <input 
            type="text" 
            value={find}
            onChange={(e) => setFind(e.target.value)}
            placeholder="Text to find..."
            className="w-full bg-bg-elevated border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-accent-cyan"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Replace with</label>
          <input 
            type="text" 
            value={replace}
            onChange={(e) => setReplace(e.target.value)}
            placeholder="Replacement text..."
            className="w-full bg-bg-elevated border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-accent-cyan"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-text-primary">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} className="rounded text-accent-cyan" />
          <span>Case Sensitive</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="checkbox" checked={wholeWord} onChange={(e) => setWholeWord(e.target.checked)} className="rounded text-accent-cyan" />
          <span>Whole Word</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="checkbox" checked={useRegex} onChange={(e) => setUseRegex(e.target.checked)} className="rounded text-accent-cyan" />
          <span>Use Regex</span>
        </label>
      </div>

      <div className="flex space-x-2 pt-2">
        <Button 
          onClick={() => onAction('replaceText', { find, replace, caseSensitive, wholeWord, useRegex, replaceAll: false })}
          disabled={!find}
        >
          Replace
        </Button>
        <Button 
          variant="ghost"
          onClick={() => onAction('replaceText', { find, replace, caseSensitive, wholeWord, useRegex, replaceAll: true })}
          disabled={!find}
        >
          Replace All
        </Button>
      </div>
    </div>
  );
};
