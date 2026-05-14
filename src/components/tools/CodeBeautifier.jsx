import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const CodeBeautifier = ({ onAction }) => {
  const [language, setLanguage] = useState('js');
  const [indentSize, setIndentSize] = useState('2');
  const [singleQuotes, setSingleQuotes] = useState(false);

  return (
    <div className="space-y-4 mt-4">
      <div className="flex flex-wrap gap-4 items-center mb-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-muted">Language:</label>
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-bg-elevated border border-border rounded px-2 py-1 text-sm focus:outline-none focus:border-accent-cyan"
          >
            <option value="js">JavaScript / TypeScript</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="json">JSON</option>
            <option value="xml">XML</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="text-sm text-text-muted">Indent:</label>
          <input 
            type="number" 
            value={indentSize}
            onChange={(e) => setIndentSize(e.target.value)}
            className="w-16 bg-bg-elevated border border-border rounded px-2 py-1 text-sm focus:outline-none"
            min="1"
            max="8"
          />
        </div>

        <label className="flex items-center space-x-2 text-sm text-text-primary cursor-pointer">
          <input type="checkbox" checked={singleQuotes} onChange={(e) => setSingleQuotes(e.target.checked)} className="rounded text-accent-cyan" />
          <span>Use Single Quotes</span>
        </label>
      </div>

      <div className="flex space-x-2">
        <Button onClick={() => onAction('format', { language, options: { indent_size: parseInt(indentSize), space_in_empty_paren: true, 'quotes': singleQuotes ? 'single' : 'double' } })}>
          ✨ Beautify
        </Button>
        <Button variant="ghost" onClick={() => onAction('minify', { language })}>
          📦 Minify
        </Button>
      </div>
    </div>
  );
};
