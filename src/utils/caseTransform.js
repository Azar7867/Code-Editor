export const transformCase = (text, type, lineRange = null) => {
  const transforms = {
    lowercase:      s => s.toLowerCase(),
    uppercase:      s => s.toUpperCase(),
    capitalize:     s => s.replace(/\b\w/g, c => c.toUpperCase()),
    sentenceCase:   s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
    toggleCase:     s => [...s].map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(''),
    camelCase:      s => s.replace(/(?:^\w|[A-Z]|\b\w)/g, (w,i) => i===0 ? w.toLowerCase() : w.toUpperCase()).replace(/\s+/g,''),
    snakeCase:      s => s.toLowerCase().replace(/\s+/g,'_'),
    kebabCase:      s => s.toLowerCase().replace(/\s+/g,'-'),
    screamingSnake: s => s.toUpperCase().replace(/\s+/g,'_'),
    titleCase:      s => s.toLowerCase().replace(/(?:^|\s)\w/g, c => c.toUpperCase()),
  };
  const lines = text.split('\n');
  return lines.map((l, i) => {
    if (!lineRange || (i >= lineRange.start-1 && i < lineRange.end)) return (transforms[type] || (s=>s))(l);
    return l;
  }).join('\n');
};
