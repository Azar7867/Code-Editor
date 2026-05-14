import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, File as FileIcon } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

export const FileUploader = ({ isOpen, onClose, onUpload }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [file, setFile] = React.useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (selectedFile) => {
    // Check if valid extension
    const allowed = ['.txt', '.js', '.jsx', '.ts', '.tsx', '.json', '.html', '.css', '.md', '.py', '.java', '.cpp', '.xml', '.yaml', '.sql'];
    const ext = '.' + selectedFile.name.split('.').pop().toLowerCase();
    
    // We'll allow any file if we can read it as text, but could restrict here
    setFile(selectedFile);
  };

  const handleImport = () => {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      onUpload(e.target.result, file.name, file.name.split('.').pop());
      onClose();
      setFile(null);
    };
    reader.readAsText(file);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upload File">
      <div 
        className={`mt-4 p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all duration-300 ${
          isDragging 
            ? 'border-accent-cyan bg-accent-cyan/10 scale-[1.02] animate-glowPulse' 
            : 'border-border hover:border-accent-violet hover:bg-bg-elevated'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !file && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileSelect} 
          className="hidden" 
          accept=".txt,.js,.jsx,.ts,.tsx,.json,.html,.css,.md,.py,.java,.cpp,.xml,.yaml,.sql"
        />
        
        {file ? (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-accent-cyan/20 flex items-center justify-center mb-4">
              <FileIcon className="w-8 h-8 text-accent-cyan" />
            </div>
            <p className="text-text-primary font-medium">{file.name}</p>
            <p className="text-text-muted text-sm mt-1">
              {(file.size / 1024).toFixed(2)} KB • {file.name.split('.').pop().toUpperCase()}
            </p>
            <button 
              onClick={(e) => { e.stopPropagation(); setFile(null); }}
              className="mt-4 text-error text-sm hover:underline"
            >
              Remove file
            </button>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-bg-elevated flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-text-muted" />
            </div>
            <p className="text-text-primary font-medium text-lg">Click or drag file here</p>
            <p className="text-text-muted mt-2 text-center max-w-xs">
              Accepts .txt, .js, .json, .html, .css, .md and many other text formats.
            </p>
          </>
        )}
      </div>

      <div className="mt-8 flex justify-end space-x-3">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleImport} disabled={!file}>Import File</Button>
      </div>
    </Modal>
  );
};
