export const removeCommandLines = (text, customPatterns = []) => {
  const defaults = [
    /^\s*(npm|npx|yarn|pnpm)\s+.*/,
    /^\s*(git)\s+.*/,
    /^\s*(cd|mkdir|ls|pwd|touch|rm|mv|cp)\s+.*/,
    /^\s*(pip|pip3|python|python3)\s+.*/,
    /^\s*(node|deno|bun)\s+.*/,
    /^\s*\$\s+.*/,
    /^\s*>\s+.*/,
  ];
  const all = [...defaults, ...customPatterns.map(p => new RegExp(p))];
  return text.split('\n').filter(l => !all.some(r => r.test(l))).join('\n');
};

export const removeSpecificWord = (text, word, {exact=true, caseSensitive=false, selectedLines=null, replaceAll=true, useRegex=false}={}) => {
  let flags = caseSensitive ? '' : 'i';
  if (replaceAll) flags += 'g';
  
  let pat;
  if (useRegex) {
    try {
      pat = new RegExp(word, flags);
    } catch (e) {
      return text; // Invalid regex, return original
    }
  } else {
    const esc = word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    pat = exact ? new RegExp(`\\b${esc}\\b`,flags) : new RegExp(esc,flags);
  }

  if (selectedLines) {
    const lines = text.split('\n');
    for (let i = selectedLines.start-1; i < selectedLines.end; i++) {
      lines[i] = lines[i].replace(pat,'');
    }
    return lines.join('\n');
  }
  return text.replace(pat,'');
};

export const removeEmptyLines = text => text.split('\n').filter(l => l.trim()!=='').join('\n');
export const removeDuplicateLines = text => [...new Set(text.split('\n'))].join('\n');
