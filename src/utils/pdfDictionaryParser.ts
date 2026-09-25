// PDF / TXT / JSON 自定义字典文件极速解析与映射引擎
// 支持用户上传任意 PDF 字典或词汇表，自动解析为中英双向映射字典，并持久化到本地内存与缓存

import * as pdfjsLib from 'pdfjs-dist';

// 设置本地 worker 或内联配置，保证在无外网/免 VPN 下正常解析
if (typeof window !== 'undefined' && 'Worker' in window) {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
  } catch {
    // ignore
  }
}

export interface ParsedDictItem {
  word: string;
  meaning: string;
  pos?: string;
  phonetic?: string;
}

export interface CustomDictionaryStore {
  name: string;
  importedAt: number;
  totalWords: number;
  items: ParsedDictItem[];
}

const STORAGE_KEY = 'user_custom_pdf_dictionary_mapping_v1';

// 从本地存储读取用户导入的字典库
export function getStoredCustomDictionary(): CustomDictionaryStore | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore
  }
  return null;
}

// 保存用户导入的字典库
export function saveCustomDictionary(store: CustomDictionaryStore) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    console.error('Failed to save custom dictionary to localStorage:', err);
  }
}

// 清空用户导入的字典库
export function clearCustomDictionary() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

// 从一行文本中智能解析中英文词条
export function parseDictionaryLine(line: string): ParsedDictItem | null {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length < 2) return null;

  // 1. 匹配格式: word /phonetic/ pos. meaning (如: improve /ɪmˈpruːv/ v. 提高，改善)
  const pattern1 = /^([a-zA-Z\s'-]+?)\s+\/([^/]+)\/\s*(?:([a-z]+\.?)\s*)?([\u4e00-\u9fa5].+)$/;
  const m1 = trimmed.match(pattern1);
  if (m1) {
    return {
      word: m1[1].trim(),
      phonetic: `/${m1[2].trim()}/`,
      pos: m1[3]?.trim() || '词汇',
      meaning: m1[4].trim(),
    };
  }

  // 2. 匹配格式: word [phonetic] pos. meaning (如: apple [ˈæpl] n. 苹果)
  const pattern2 = /^([a-zA-Z\s'-]+?)\s+\[([^\]]+)\]\s*(?:([a-z]+\.?)\s*)?([\u4e00-\u9fa5].+)$/;
  const m2 = trimmed.match(pattern2);
  if (m2) {
    return {
      word: m2[1].trim(),
      phonetic: `[${m2[2].trim()}]`,
      pos: m2[3]?.trim() || '词汇',
      meaning: m2[4].trim(),
    };
  }

  // 3. 匹配格式: word pos. meaning (如: study v. 学习，研究)
  const pattern3 = /^([a-zA-Z\s'-]+?)\s+([a-z]+\.?)\s*([\u4e00-\u9fa5].+)$/;
  const m3 = trimmed.match(pattern3);
  if (m3) {
    return {
      word: m3[1].trim(),
      pos: m3[2].trim(),
      meaning: m3[3].trim(),
    };
  }

  // 4. 匹配格式: word : meaning 或 word —— meaning 或 word \t meaning 或 word 对应中文
  const pattern4 = /^([a-zA-Z\s'-]+?)\s*[:：——\t\s-]\s*([\u4e00-\u9fa5].+)$/;
  const m4 = trimmed.match(pattern4);
  if (m4) {
    return {
      word: m4[1].trim(),
      meaning: m4[2].trim(),
      pos: '词汇',
    };
  }

  // 5. 中文在前，英文在后 (如: 苹果 apple)
  const pattern5 = /^([\u4e00-\u9fa5]+)\s*[:：——\t\s-]\s*([a-zA-Z\s'-]+)$/;
  const m5 = trimmed.match(pattern5);
  if (m5) {
    return {
      word: m5[2].trim(),
      meaning: m5[1].trim(),
      pos: '词汇',
    };
  }

  return null;
}

// 解析 TXT / 复制粘贴文本字典
export function parseTextDictionary(
  textContent: string,
  dictName = '自定义文本字典'
): CustomDictionaryStore {
  const lines = textContent.split(/\r?\n/);
  const items: ParsedDictItem[] = [];
  const seen = new Set<string>();

  for (const line of lines) {
    const item = parseDictionaryLine(line);
    if (item && !seen.has(item.word.toLowerCase())) {
      seen.add(item.word.toLowerCase());
      items.push(item);
    }
  }

  return {
    name: dictName,
    importedAt: Date.now(),
    totalWords: items.length,
    items,
  };
}

// 解析 PDF 字典文件
export async function parsePdfDictionaryFile(
  file: File,
  onProgress?: (current: number, total: number) => void
): Promise<CustomDictionaryStore> {
  const arrayBuffer = await file.arrayBuffer();
  // @ts-ignore
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  const items: ParsedDictItem[] = [];
  const seen = new Set<string>();

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();
    
    // 按行重组文本
    const lineMap: Record<number, string[]> = {};
    for (const item of textContent.items as any[]) {
      const y = Math.round(item.transform[5]);
      if (!lineMap[y]) lineMap[y] = [];
      lineMap[y].push(item.str);
    }

    // 倒序 y 轴排列为从上到下的各行
    const sortedY = Object.keys(lineMap)
      .map(Number)
      .sort((a, b) => b - a);

    for (const y of sortedY) {
      const lineStr = lineMap[y].join(' ').trim();
      if (lineStr) {
        const parsed = parseDictionaryLine(lineStr);
        if (parsed && !seen.has(parsed.word.toLowerCase())) {
          seen.add(parsed.word.toLowerCase());
          items.push(parsed);
        }
      }
    }

    if (onProgress) {
      onProgress(pageNum, numPages);
    }
  }

  const result: CustomDictionaryStore = {
    name: file.name.replace(/\.[^/.]+$/, ''),
    importedAt: Date.now(),
    totalWords: items.length,
    items,
  };

  saveCustomDictionary(result);
  return result;
}
