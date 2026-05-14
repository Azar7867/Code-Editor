export const removeJsComments = (text, {keepDocComments=false, keepTodos=false}={}) => {
  let r = text;
  // First remove JSX comments {/* ... */}
  r = r.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '');
  // Then standard single line
  r = r.replace(/\/\/[^\n]*/g, m => (keepTodos && /TODO|FIXME/i.test(m)) ? m : '');
  // Then standard multi line
  r = keepDocComments ? r.replace(/\/\*(?!\*[\s\S])[\s\S]*?\*\//g,'') : r.replace(/\/\*[\s\S]*?\*\//g,'');
  return r;
};

export const removeHtmlComments = t => t.replace(/<!--[\s\S]*?-->/g,'');
export const removeCssComments = t => t.replace(/\/\*[\s\S]*?\*\//g,'');
export const removePythonComments = t => t.split('\n').map(l => l.replace(/#[^!].*/,'')).join('\n');
export const removeSqlComments = t => t.replace(/--[^\n]*/g,'').replace(/\/\*[\s\S]*?\*\//g,'');
