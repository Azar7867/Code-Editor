import React, { useRef, useEffect, useState } from 'react';
import { LineNumbers } from './LineNumbers';
import { useEditor } from '../../context/EditorContext';

export const InputEditor = ({ onChange, value, activeLine, setActiveLine }) => {
  const { activeTab } = useEditor();
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    setLineCount(value.split('\n').length);
  }, [value]);

  const handleScroll = (e) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.target.scrollTop;
    }
  };

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);
      
      // Need a timeout to let React update the textarea value before moving cursor
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
    
    // Update active line
    setTimeout(() => {
      if (textareaRef.current) {
        const textBeforeCursor = textareaRef.current.value.substring(0, textareaRef.current.selectionStart);
        const currentLine = textBeforeCursor.split('\n').length;
        setActiveLine(currentLine);
      }
    }, 0);
  };

  const handleClick = () => {
    if (textareaRef.current) {
      const textBeforeCursor = textareaRef.current.value.substring(0, textareaRef.current.selectionStart);
      const currentLine = textBeforeCursor.split('\n').length;
      setActiveLine(currentLine);
    }
  };

  return (
    <div className="flex h-full w-full bg-editor-bg overflow-hidden relative group">
      <LineNumbers count={lineCount} activeLine={activeLine} scrollRef={lineNumbersRef} />
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
        onKeyUp={handleClick}
        className="editor-textarea"
        placeholder="// Paste your code or text here..."
        spellCheck="false"
      />
    </div>
  );
};
