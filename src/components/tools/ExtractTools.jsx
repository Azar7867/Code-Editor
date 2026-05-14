import React from 'react';
import { Button } from '../ui/Button';

export const ExtractTools = ({ onAction }) => {
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
      <Button variant="panel" onClick={() => onAction('extract', 'emails')}>📧 Emails</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'urls')}>🔗 URLs</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'numbers')}>🔢 Numbers</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'hashtags')}># Hashtags</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'mentions')}>@ Mentions</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'phones')}>📞 Phones</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'hexColors')}>🎨 Hex Colors</Button>
      <Button variant="panel" onClick={() => onAction('extract', 'ips')}>🌐 IP Addresses</Button>
    </div>
  );
};
