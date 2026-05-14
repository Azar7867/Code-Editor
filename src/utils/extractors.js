export const extractors = {
  emails:    t => [...new Set(t.match(/[\w.-]+@[\w.-]+\.\w{2,}/g)||[])],
  urls:      t => [...new Set(t.match(/https?:\/\/[^\s"'<>)]+/g)||[])],
  numbers:   t => [...(t.match(/-?\d+(\.\d+)?/g)||[])],
  hashtags:  t => [...(t.match(/#\w+/g)||[])],
  mentions:  t => [...(t.match(/@\w+/g)||[])],
  phones:    t => [...(t.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g)||[])],
  hexColors: t => [...(t.match(/#[0-9a-fA-F]{3,8}\b/g)||[])],
  ips:       t => [...(t.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g)||[])],
};

export const extractContent = (text, type) => extractors[type]?.(text).join('\n') ?? text;
