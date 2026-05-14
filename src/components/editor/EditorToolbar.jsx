import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Upload, Copy, Download, Undo, Redo, RotateCcw, SplitSquareHorizontal, Edit2 } from 'lucide-react';
import { useEditor } from '../../context/EditorContext';
import { ThemeToggle } from '../ui/ThemeToggle';
import toast from 'react-hot-toast';
import { FileUploader } from './FileUploader';
import { downloadFile } from '../../utils/exportUtils';

export const EditorToolbar = ({ onUndo, onRedo, canUndo, canRedo, onClear, toggleDiff, showDiff }) => {
  const { activeTab, renameTab, updateTab } = useEditor();
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [uploaderOpen, setUploaderOpen] = useState(false);

  const startEditingName = () => {
    setNameInput(activeTab.name);
    setIsEditingName(true);
  };

  const saveName = () => {
    if (nameInput.trim()) {
      renameTab(activeTab.id, nameInput.trim());
    }
    setIsEditingName(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') saveName();
    if (e.key === 'Escape') setIsEditingName(false);
  };

  const copyOutput = () => {
    if (!activeTab.output) return toast.error('Nothing to copy');
    navigator.clipboard.writeText(activeTab.output);
    toast.success('Copied to clipboard');
  };

  const handleDownload = (ext) => {
    if (!activeTab.output && !activeTab.content) return toast.error('Nothing to download');
    const content = activeTab.output || activeTab.content;
    const name = activeTab.name === 'Untitled' ? 'codeforge-export' : activeTab.name.split('.')[0];
    downloadFile(content, name, ext);
    toast.success(`Downloaded ${name}.${ext}`);
  };

  const handleUpload = (content, filename, ext) => {
    updateTab(activeTab.id, { 
      content, 
      name: filename,
      language: ext 
    });
    toast.success(`Imported ${filename}`);
  };

  return (
    <>
      <div className="sticky top-0 z-30 h-14 bg-bg-surface/80 backdrop-blur-md border-b border-border flex items-center justify-between px-2 md:px-4 overflow-x-auto scrollbar-none whitespace-nowrap">
        <div className="flex items-center space-x-2 md:space-x-4 shrink-0">
          <Zap className="w-5 h-5 text-accent-cyan hidden md:block" />
          
          <div className="flex items-center space-x-2">
            {isEditingName ? (
              <input
                autoFocus
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onBlur={saveName}
                onKeyDown={handleKeyDown}
                className="bg-bg-elevated border border-accent-cyan rounded px-2 py-1 text-sm text-text-primary focus:outline-none w-32"
              />
            ) : (
              <div 
                className="flex items-center space-x-2 cursor-pointer hover:bg-bg-elevated px-2 py-1 rounded transition-colors group"
                onClick={startEditingName}
                title="Click to rename"
              >
                <span className="font-medium text-sm text-text-primary">{activeTab?.name || 'Untitled'}</span>
                <Edit2 className="w-3 h-3 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            )}
            
            <select
              value={activeTab?.language || 'txt'}
              onChange={(e) => updateTab(activeTab.id, { language: e.target.value })}
              className="bg-bg-elevated border border-border rounded px-2 py-1 text-xs text-text-muted focus:outline-none focus:border-accent-cyan cursor-pointer"
            >
              <option value="txt">TXT</option>
              <option value="js">JS</option>
              <option value="jsx">JSX</option>
              <option value="ts">TS</option>
              <option value="tsx">TSX</option>
              <option value="json">JSON</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="md">MD</option>
              <option value="py">Python</option>
              <option value="java">Java</option>
              <option value="sql">SQL</option>
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-1 md:space-x-2 shrink-0 ml-4">
          <ToolbarButton icon={<Upload size={16} />} label="Upload" onClick={() => setUploaderOpen(true)} />
          <ToolbarButton icon={<Copy size={16} />} label="Copy Output" onClick={copyOutput} />
          
          <div className="relative group">
            <ToolbarButton icon={<Download size={16} />} label="Download ▾" />
            <div className="absolute right-0 mt-1 w-40 glass-panel rounded-md shadow-xl py-1 hidden group-hover:block z-50">
              {['txt', 'js', 'json', 'html', 'css', 'md'].map(ext => (
                <button
                  key={ext}
                  onClick={() => handleDownload(ext)}
                  className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-accent-cyan/20 transition-colors uppercase"
                >
                  Download as {ext}
                </button>
              ))}
            </div>
          </div>

          <div className="w-px h-6 bg-border mx-1 md:mx-2" />

          <ToolbarButton icon={<Undo size={16} />} label="Undo" onClick={onUndo} disabled={!canUndo} />
          <ToolbarButton icon={<Redo size={16} />} label="Redo" onClick={onRedo} disabled={!canRedo} />
          <ToolbarButton icon={<RotateCcw size={16} />} label="Clear" onClick={onClear} />
          <ToolbarButton 
            icon={<SplitSquareHorizontal size={16} />} 
            label="Diff" 
            onClick={toggleDiff} 
            active={showDiff}
          />
          
          <div className="ml-2 pl-2 border-l border-border">
            <ThemeToggle />
          </div>
        </div>
      </div>
      
      <FileUploader 
        isOpen={uploaderOpen} 
        onClose={() => setUploaderOpen(false)} 
        onUpload={handleUpload} 
      />
    </>
  );
};

const ToolbarButton = ({ icon, label, onClick, disabled, active }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={label}
    className={`p-2 rounded-md transition-colors flex items-center justify-center
      ${disabled ? 'opacity-50 cursor-not-allowed text-text-muted' : 
        active ? 'bg-accent-cyan/20 text-accent-cyan' : 
        'text-text-muted hover:text-text-primary hover:bg-bg-elevated'}`}
  >
    {icon}
    <span className="sr-only">{label}</span>
  </button>
);
