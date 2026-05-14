import React from 'react';
import { motion } from 'framer-motion';

export const DiffViewer = ({ original, modified }) => {
  const diffLines = () => {
    const origLines = (original || '').split('\n');
    const modLines = (modified || '').split('\n');
    const maxLines = Math.max(origLines.length, modLines.length);
    const lines = [];
    
    let changesCount = 0;

    for (let i = 0; i < maxLines; i++) {
      const o = origLines[i] !== undefined ? origLines[i] : null;
      const m = modLines[i] !== undefined ? modLines[i] : null;

      if (o === m && o !== null) {
        lines.push({ type: 'unchanged', num: i + 1, content: o });
      } else {
        if (o !== null) {
          lines.push({ type: 'removed', num: i + 1, content: o });
          changesCount++;
        }
        if (m !== null) {
          lines.push({ type: 'added', num: i + 1, content: m });
          changesCount++;
        }
      }
    }

    return { lines, changesCount };
  };

  const { lines, changesCount } = diffLines();

  return (
    <div className="flex h-full w-full bg-editor-bg overflow-hidden relative flex-col">
      <div className="absolute top-4 right-4 z-10 glass-panel px-3 py-1 rounded-full text-xs font-mono border border-border text-text-primary">
        {changesCount} changes detected
      </div>
      <div className="flex-1 overflow-auto p-4 font-mono text-[14px] leading-relaxed">
        {lines.map((line, idx) => (
          <div 
            key={idx} 
            className={`flex whitespace-pre ${
              line.type === 'removed' ? 'diff-removed text-error' : 
              line.type === 'added' ? 'diff-added text-success' : 
              'text-text-primary'
            }`}
          >
            <div className="w-12 shrink-0 select-none text-text-muted text-right pr-4 border-r border-border mr-4">
              {line.type !== 'added' ? line.num : ''}
            </div>
            <div className="flex-1">
              {line.type === 'removed' ? '- ' : line.type === 'added' ? '+ ' : '  '}
              {line.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
