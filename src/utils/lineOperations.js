export const lineOperations = {
  sortAsc: text => text.split('\n').sort().join('\n'),
  sortDesc: text => text.split('\n').sort().reverse().join('\n'),
  sortByLength: text => text.split('\n').sort((a, b) => a.length - b.length).join('\n'),
  shuffle: text => {
    const lines = text.split('\n');
    for (let i = lines.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lines[i], lines[j]] = [lines[j], lines[i]];
    }
    return lines.join('\n');
  },
  reverseLines: text => text.split('\n').reverse().join('\n'),
  trimLeading: text => text.split('\n').map(l => l.replace(/^\s+/, '')).join('\n'),
  trimTrailing: text => text.split('\n').map(l => l.replace(/\s+$/, '')).join('\n'),
  trimBoth: text => text.split('\n').map(l => l.trim()).join('\n'),
  normalizeSpaces: text => text.split('\n').map(l => l.replace(/\s+/g, ' ')).join('\n'),
  removeTabs: text => text.replace(/\t/g, ''),
  tabsToSpaces: (text, size = 2) => text.replace(/\t/g, ' '.repeat(size)),
  spacesToTabs: (text, size = 2) => text.replace(new RegExp(` {${size}}`, 'g'), '\t'),
  removeExtraBlankLines: text => text.replace(/\n\s*\n\s*\n/g, '\n\n'),
  removeAllWhitespace: text => text.replace(/\s+/g, ''),
};
