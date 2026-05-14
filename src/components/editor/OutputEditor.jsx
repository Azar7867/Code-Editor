import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { LineNumbers } from './LineNumbers';

export const OutputEditor = ({ value }) => {
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const [lineCount, setLineCount] = useState(1);
  const controls = useAnimation();

  useEffect(() => {
    setLineCount((value || '').split('\n').length);
    if (value) {
      controls.start({
        boxShadow: ['inset 0 0 0px rgba(0,217,255,0)', 'inset 0 0 20px rgba(0,217,255,0.2)', 'inset 0 0 0px rgba(0,217,255,0)'],
        transition: { duration: 0.8 }
      });
    }
  }, [value, controls]);

  const handleScroll = (e) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.target.scrollTop;
    }
  };

  return (
    <motion.div 
      animate={controls}
      className="flex h-full w-full bg-editor-bg overflow-hidden relative"
    >
      <LineNumbers count={lineCount} scrollRef={lineNumbersRef} />
      <textarea
        ref={textareaRef}
        value={value || ''}
        readOnly
        onScroll={handleScroll}
        className="editor-textarea text-text-muted"
        placeholder="// Transformed output will appear here..."
        spellCheck="false"
      />
    </motion.div>
  );
};
