import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const CommentRemover = ({ onAction }) => {
  const [keepDocComments, setKeepDocComments] = useState(false);
  const [keepTodos, setKeepTodos] = useState(false);

  return (
    <div className="space-y-4 mt-4">
      <div className="flex flex-wrap gap-4 text-sm text-text-primary mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="checkbox" checked={keepDocComments} onChange={(e) => setKeepDocComments(e.target.checked)} className="rounded text-accent-cyan" />
          <span>Keep doc comments (/** */)</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="checkbox" checked={keepTodos} onChange={(e) => setKeepTodos(e.target.checked)} className="rounded text-accent-cyan" />
          <span>Keep TODOs and FIXMEs</span>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        <Button variant="panel" onClick={() => onAction('removeComments', { type: 'js', keepDocComments, keepTodos })}>Remove JS/TS Comments</Button>
        <Button variant="panel" onClick={() => onAction('removeComments', { type: 'html' })}>Remove HTML Comments</Button>
        <Button variant="panel" onClick={() => onAction('removeComments', { type: 'css' })}>Remove CSS Comments</Button>
        <Button variant="panel" onClick={() => onAction('removeComments', { type: 'python' })}>Remove Python Comments</Button>
        <Button variant="panel" onClick={() => onAction('removeComments', { type: 'sql' })}>Remove SQL Comments</Button>
        <Button variant="danger" onClick={() => onAction('removeComments', { type: 'all', keepDocComments, keepTodos })}>Remove All Comments</Button>
      </div>
    </div>
  );
};
