import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const JsonTools = ({ onAction }) => {
  const [indent, setIndent] = useState('2');

  return (
    <div className="space-y-4 mt-4">
      <div className="flex items-center space-x-4 mb-4">
        <label className="text-sm text-text-muted">Indent:</label>
        <div className="flex space-x-4 text-sm text-text-primary">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="json-indent" value="2" checked={indent === '2'} onChange={(e) => setIndent(e.target.value)} className="text-accent-cyan" />
            <span>2 Spaces</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="json-indent" value="4" checked={indent === '4'} onChange={(e) => setIndent(e.target.value)} className="text-accent-cyan" />
            <span>4 Spaces</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="json-indent" value="tab" checked={indent === 'tab'} onChange={(e) => setIndent(e.target.value)} className="text-accent-cyan" />
            <span>Tab</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        <Button variant="panel" onClick={() => onAction('json', { type: 'beautify', indent })}>✨ Beautify JSON</Button>
        <Button variant="panel" onClick={() => onAction('json', { type: 'minify' })}>📦 Minify JSON</Button>
        <Button variant="panel" onClick={() => onAction('json', { type: 'validate' })}>✅ Validate JSON</Button>
        <Button variant="panel" onClick={() => onAction('json', { type: 'toObject' })}>JSON → JS Object</Button>
        <Button variant="panel" onClick={() => onAction('json', { type: 'extractKeys' })}>Extract Keys</Button>
      </div>
    </div>
  );
};
