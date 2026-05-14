import React from 'react';

export const LineNumbers = ({ count, activeLine, onLineClick, scrollRef }) => {
  const lines = Array.from({ length: Math.max(1, count) }, (_, i) => i + 1);

  return (
    <div 
      className="editor-line-numbers overflow-hidden" 
      ref={scrollRef}
      style={{ willChange: 'transform' }}
    >
      <div className="flex flex-col">
        {lines.map(line => (
          <div
            key={line}
            className={`editor-line-number ${activeLine === line ? 'active' : ''}`}
            onClick={() => onLineClick?.(line)}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};
