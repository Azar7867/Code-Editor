export const findMatches = (text, query, {caseSensitive=false, wholeWord=false, useRegex=false}={}) => {
  if (!query) return { count:0, positions:[], pattern:null };
  const flags = caseSensitive ? 'g' : 'gi';
  const esc = query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const wb = wholeWord ? '\\b' : '';
  const pattern = useRegex ? new RegExp(query, flags) : new RegExp(`${wb}${esc}${wb}`, flags);
  const positions = [];
  let m;
  while ((m = pattern.exec(text)) !== null) positions.push({ index: m.index, length: m[0].length });
  return { count: positions.length, positions, pattern };
};

export const replaceText = (text, find, replace, {replaceAll=false, ...opts}={}) => {
  const { pattern } = findMatches(text, find, opts);
  if (!pattern) return text;
  return replaceAll ? text.replace(pattern, replace) : text.replace(pattern, replace);
};
