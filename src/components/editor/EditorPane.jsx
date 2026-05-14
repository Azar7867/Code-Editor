import React, { useState, useRef, useEffect } from 'react';
import { InputEditor } from './InputEditor';
import { OutputEditor } from './OutputEditor';
import { DiffViewer } from './DiffViewer';
import { Copy } from 'lucide-react';
import toast from 'react-hot-toast';

export const EditorPane = ({ showDiff, input, output, onInputChange, outputKey }) => {
  const [activeLine, setActiveLine] = useState(1);
  const containerRef = useRef(null);
  const [dividerPos, setDividerPos] = useState(50);
  const isDragging = useRef(false);
  const [mobileTab, setMobileTab] = useState('input');

  // Auto-switch to output tab on mobile when a new transformation runs
  useEffect(() => {
    if (outputKey && window.innerWidth < 768) {
      setMobileTab('output');
    }
  }, [outputKey]);

  useEffect(() => {
    const handleMove = (e) => {
      if (!isDragging.current || !containerRef.current) return;
      e.preventDefault();
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const pos = ((clientX - rect.left) / rect.width) * 100;
      if (pos > 10 && pos < 90) setDividerPos(pos);
    };

    const handleUp = () => {
      isDragging.current = false;
      document.body.style.cursor = 'default';
      document.body.style.userSelect = '';
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleUp);
    document.addEventListener('touchmove', handleMove, { passive: false });
    document.addEventListener('touchend', handleUp);
    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('touchend', handleUp);
    };
  }, []);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const copyOutput = () => {
    if (!output) return toast.error('No output to copy');
    navigator.clipboard.writeText(output);
    toast.success('Output copied!');
  };

  if (showDiff) {
    return <DiffViewer original={input} modified={output} />;
  }

  return (
    <>
      {/* ── MOBILE: tabbed layout (< md) ── */}
      <div className="flex flex-col h-full md:hidden">
        {/* Tab switcher */}
        <div className="flex border-b border-border bg-bg-surface shrink-0">
          <button
            onClick={() => setMobileTab('input')}
            className={`flex-1 py-2 text-sm font-semibold transition-colors ${
              mobileTab === 'input'
                ? 'text-accent-cyan border-b-2 border-accent-cyan bg-editor-bg'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            ✏️ Input
          </button>
          <button
            onClick={() => setMobileTab('output')}
            className={`flex-1 py-2 text-sm font-semibold transition-colors relative ${
              mobileTab === 'output'
                ? 'text-accent-cyan border-b-2 border-accent-cyan bg-editor-bg'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            ⚡ Output
            {output && mobileTab !== 'output' && (
              <span className="absolute top-1.5 right-4 w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            )}
          </button>
        </div>

        {/* Pane content */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {mobileTab === 'input' ? (
            <InputEditor
              value={input}
              onChange={onInputChange}
              activeLine={activeLine}
              setActiveLine={setActiveLine}
            />
          ) : (
            <div className="relative h-full">
              <OutputEditor value={output} />
              {/* Copy button for output on mobile */}
              {output && (
                <button
                  onClick={copyOutput}
                  className="absolute bottom-4 right-4 z-10 bg-accent-cyan text-white p-2.5 rounded-full shadow-lg transition-all hover:scale-105"
                  title="Copy output"
                >
                  <Copy className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── DESKTOP: side-by-side resizable layout (≥ md) ── */}
      <div className="hidden md:flex h-full w-full relative" ref={containerRef}>
        <div
          className="h-full flex flex-col overflow-hidden"
          style={{ width: `${dividerPos}%` }}
        >
          <InputEditor
            value={input}
            onChange={onInputChange}
            activeLine={activeLine}
            setActiveLine={setActiveLine}
          />
        </div>

        {/* Resizer */}
        <div
          className="w-1 h-full bg-border hover:bg-accent-cyan/60 active:bg-accent-cyan cursor-col-resize transition-colors z-10 shrink-0 flex items-center justify-center group"
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <div className="h-10 w-full bg-text-muted/40 group-hover:bg-accent-cyan/60 rounded-full transition-colors" />
        </div>

        <div
          className="h-full flex flex-col overflow-hidden flex-1"
        >
          <OutputEditor value={output} />
        </div>
      </div>
    </>
  );
};
