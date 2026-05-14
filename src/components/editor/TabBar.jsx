import React, { useRef, useEffect } from 'react';
import { X, Plus, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEditor } from '../../context/EditorContext';

export const TabBar = () => {
  const { tabs, activeTabId, setActiveTabId, addTab, removeTab } = useEditor();
  const scrollRef = useRef(null);

  useEffect(() => {
    // Scroll active tab into view if needed
    const activeEl = document.getElementById(`tab-${activeTabId}`);
    if (activeEl && scrollRef.current) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeTabId]);

  return (
    <div className="flex items-center bg-bg-surface border-b border-border overflow-hidden">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-x-auto flex items-center scrollbar-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <AnimatePresence initial={false}>
          {tabs.map((tab) => (
            <motion.div
              key={tab.id}
              id={`tab-${tab.id}`}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className={`flex items-center h-10 px-4 min-w-[120px] max-w-[200px] border-r border-border cursor-pointer relative group transition-colors select-none ${
                activeTabId === tab.id ? 'bg-editor-bg text-text-primary' : 'bg-bg-surface text-text-muted hover:bg-bg-elevated'
              }`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {activeTabId === tab.id && (
                <motion.div 
                  layoutId="active-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-cyan" 
                />
              )}
              
              <div className="flex-1 truncate text-sm flex items-center space-x-2">
                {tab.isDirty ? (
                  <Circle className="w-2 h-2 fill-accent-amber text-accent-amber shrink-0" />
                ) : (
                  <div className={`w-2 h-2 rounded-full shrink-0 ${activeTabId === tab.id ? 'bg-accent-cyan' : 'bg-text-muted/30'}`} />
                )}
                <span className="truncate">{tab.name}</span>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeTab(tab.id);
                }}
                className={`ml-2 p-1 rounded-sm opacity-0 group-hover:opacity-100 hover:bg-bg-elevated transition-all ${
                  tabs.length === 1 ? 'hidden' : ''
                }`}
                title="Close (Ctrl+W)"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <button
        onClick={addTab}
        className="h-10 px-4 flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-elevated border-l border-border transition-colors shrink-0"
        title="New Tab (Ctrl+T)"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
