export const downloadFile = (content, filename, ext) => {
  const mime = {txt:'text/plain',json:'application/json',js:'text/javascript',html:'text/html',css:'text/css',md:'text/markdown'};
  const blob = new Blob([content], { type: mime[ext]||'text/plain' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${filename}.${ext}` });
  a.click(); URL.revokeObjectURL(a.href);
};
