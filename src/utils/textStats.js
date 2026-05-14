export const getStats = text => ({
  lines:      text ? text.split('\n').length : 0,
  words:      text ? text.match(/\S+/g)?.length ?? 0 : 0,
  chars:      text.length,
  charsNoSpc: text.replace(/\s/g,'').length,
});
