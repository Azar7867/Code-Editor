import React from 'react';
import { Button } from '../ui/Button';

export const EncodeTools = ({ onAction }) => {
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
      <Button variant="panel" onClick={() => onAction('encode', { type: 'base64encode' })}>Base64 Encode</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'base64decode' })}>Base64 Decode</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'urlencode' })}>URL Encode</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'urldecode' })}>URL Decode</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'htmlencode' })}>HTML Encode</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'htmldecode' })}>HTML Decode</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'unicodeescape' })}>Unicode Escape</Button>
      <Button variant="panel" onClick={() => onAction('encode', { type: 'unicodeunescape' })}>Unicode Unescape</Button>
    </div>
  );
};
