import React, { useState, useEffect } from 'react';
import { useEditor } from '../../context/EditorContext';
import { getStats } from '../../utils/textStats';
import { Activity } from 'lucide-react';

export const StatsPanel = () => {
  const { activeTab } = useEditor();
  const [stats, setStats] = useState({ lines: 0, words: 0, chars: 0, charsNoSpc: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats(getStats(activeTab?.content || ''));
    }, 300);
    return () => clearTimeout(timer);
  }, [activeTab?.content]);

  return (
    <div className="bg-bg-elevated rounded-lg p-3 border border-border">
      <div className="flex items-center space-x-2 mb-2 text-text-primary font-semibold text-sm">
        <Activity className="w-4 h-4 text-accent-cyan" />
        <span>Live Stats</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex flex-col">
          <span className="text-text-muted">Lines</span>
          <span className="font-mono text-text-primary">{stats.lines.toLocaleString()}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted">Words</span>
          <span className="font-mono text-text-primary">{stats.words.toLocaleString()}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted">Characters</span>
          <span className="font-mono text-text-primary">{stats.chars.toLocaleString()}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted">No Spaces</span>
          <span className="font-mono text-text-primary">{stats.charsNoSpc.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
