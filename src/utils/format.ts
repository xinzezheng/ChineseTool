/**
 * 文言书名号与文本格式化工具
 * 严格防止双重书名号（如《《三峡》》），确保界面规范典雅
 */

export function cleanBookTitle(rawTitle: string): string {
  if (!rawTitle) return '';
  return rawTitle.replace(/^《+|》+$/g, '').trim();
}

export function displayBookTitle(rawTitle: string): string {
  const clean = cleanBookTitle(rawTitle);
  if (!clean) return '';
  return `《${clean}》`;
}
