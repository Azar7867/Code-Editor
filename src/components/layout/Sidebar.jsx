import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, Type, Scissors, Search, AlignLeft, 
  ListOrdered, Delete, Code, Hash, Hash as HashIcon, Wrench
} from 'lucide-react';
import { StatsPanel } from '../tools/StatsPanel';

const sections = [
  { id: 'remove', icon: <Delete className="w-4 h-4" />, label: 'Remove Operations' },
  { id: 'case', icon: <Type className="w-4 h-4" />, label: 'Case Transformation' },
  { id: 'search', icon: <Search className="w-4 h-4" />, label: 'Search & Replace' },
  { id: 'range', icon: <AlignLeft className="w-4 h-4" />, label: 'Line Range' },
  { id: 'sort', icon: <ListOrdered className="w-4 h-4" />, label: 'Sort & Organize' },
  { id: 'trim', icon: <Scissors className="w-4 h-4" />, label: 'Trim & Clean' },
  { id: 'comment', icon: <Hash className="w-4 h-4" />, label: 'Comment Remover' },
  { id: 'json', icon: <Code className="w-4 h-4" />, label: 'JSON Tools' },
  { id: 'format', icon: <Wrench className="w-4 h-4" />, label: 'Code Beautifier' },
  { id: 'extract', icon: <Search className="w-4 h-4" />, label: 'Extract Tools' },
  { id: 'special', icon: <HashIcon className="w-4 h-4" />, label: 'Special Characters' },
  { id: 'encode', icon: <Code className="w-4 h-4" />, label: 'Encode / Decode' },
];

export const Sidebar = ({ onScrollToSection }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 64 : 280 }}
      className="hidden md:flex flex-col bg-bg-surface border-r border-border h-full relative"
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-bg-elevated border border-border rounded-r-md flex items-center justify-center hover:text-accent-cyan z-20"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      <div className="p-4 border-b border-border">
        {!isCollapsed ? (
          <StatsPanel />
        ) : (
          <div className="flex justify-center text-text-muted">
            <AlignLeft className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {!isCollapsed && <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 px-2">Tools</h4>}
        <div className="space-y-1">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => onScrollToSection(sec.id)}
              className="w-full flex items-center p-2 rounded-md hover:bg-bg-elevated text-text-muted hover:text-accent-cyan transition-colors group"
              title={isCollapsed ? sec.label : undefined}
            >
              <div className="shrink-0">{sec.icon}</div>
              {!isCollapsed && <span className="ml-3 text-sm truncate">{sec.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </motion.aside>
  );
};
