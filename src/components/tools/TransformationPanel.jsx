import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight } from 'lucide-react';

// Import all tool components
import { RemoveTools } from './RemoveTools';
import { CaseTools } from './CaseTools';
import { SearchReplacePanel } from './SearchReplacePanel';
import { LineRangePanel } from './LineRangePanel';
import { SortTools } from './SortTools';
import { TrimTools } from './TrimTools';
import { CommentRemover } from './CommentRemover';
import { JsonTools } from './JsonTools';
import { CodeBeautifier } from './CodeBeautifier';
import { ExtractTools } from './ExtractTools';
import { SpecialCharTools } from './SpecialCharTools';
import { EncodeTools } from './EncodeTools';

const sections = [
  { id: 'remove', title: '1. Remove Operations', component: RemoveTools, color: 'border-l-error' },
  { id: 'case', title: '2. Case Transformation', component: CaseTools, color: 'border-l-accent-cyan' },
  { id: 'search', title: '3. Search & Replace', component: SearchReplacePanel, color: 'border-l-accent-amber' },
  { id: 'range', title: '4. Line Range Operations', component: LineRangePanel, color: 'border-l-accent-violet' },
  { id: 'sort', title: '5. Sort & Organize', component: SortTools, color: 'border-l-success' },
  { id: 'trim', title: '6. Trim & Clean', component: TrimTools, color: 'border-l-accent-cyan' },
  { id: 'comment', title: '7. Comment Remover', component: CommentRemover, color: 'border-l-error' },
  { id: 'json', title: '8. JSON Tools', component: JsonTools, color: 'border-l-accent-amber' },
  { id: 'format', title: '9. Code Beautifier', component: CodeBeautifier, color: 'border-l-accent-violet' },
  { id: 'extract', title: '10. Extract Tools', component: ExtractTools, color: 'border-l-success' },
  { id: 'special', title: '11. Special Characters', component: SpecialCharTools, color: 'border-l-error' },
  { id: 'encode', title: '12. Encode / Decode', component: EncodeTools, color: 'border-l-accent-cyan' },
];

export const TransformationPanel = ({ activeSection, onAction }) => {
  const [openSections, setOpenSections] = useState({ [activeSection || 'remove']: true });

  React.useEffect(() => {
    if (activeSection) {
      setOpenSections(prev => ({ ...prev, [activeSection]: true }));
      // Wait for render then scroll
      setTimeout(() => {
        const el = document.getElementById(`section-${activeSection}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [activeSection]);

  const toggleSection = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="h-64 border-t border-border bg-bg-surface overflow-y-auto pb-8">
      <div className="max-w-4xl mx-auto p-4 space-y-2 relative">
        {sections.map(({ id, title, component: Component, color }) => (
          <div key={id} id={`section-${id}`} className={`glass-panel rounded-lg overflow-hidden border border-border border-l-4 ${color}`}>
            <button
              onClick={() => toggleSection(id)}
              className="w-full px-4 py-3 flex items-center justify-between bg-bg-surface/50 hover:bg-bg-elevated transition-colors text-left"
            >
              <span className="font-heading font-semibold text-sm">{title}</span>
              {openSections[id] ? <ChevronDown className="w-4 h-4 text-text-muted" /> : <ChevronRight className="w-4 h-4 text-text-muted" />}
            </button>
            <AnimatePresence>
              {openSections[id] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
                >
                  <div className="p-4 pt-0 border-t border-border/50 bg-bg-surface/30">
                    <Component onAction={onAction} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
