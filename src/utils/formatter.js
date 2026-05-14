import beautify from 'js-beautify';

export const formatCode = (code, language, options = {}) => {
  const defaultOptions = {
    indent_size: 2,
    space_in_empty_paren: true,
    preserve_newlines: true,
    max_preserve_newlines: 2,
    ...options
  };

  try {
    switch (language) {
      case 'js':
      case 'jsx':
      case 'ts':
      case 'tsx':
      case 'json':
        return beautify.js(code, defaultOptions);
      case 'html':
      case 'xml':
        return beautify.html(code, defaultOptions);
      case 'css':
        return beautify.css(code, defaultOptions);
      default:
        return code;
    }
  } catch (err) {
    console.error('Formatting error:', err);
    return code;
  }
};
