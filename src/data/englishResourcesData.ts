// 英语资料分类中心数据定义与分类标准
// 纯本地化管理：视频与资料保留在用户本地桌面专属文件夹中，无需上传到云端服务器
// 分类严格限定为三种：单词（视频格式）、课文、阳光学评

export type EnglishResourceCategory = 'word' | 'text' | 'sunshine';

export interface EnglishResourceItem {
  id: string;
  title: string;
  category: EnglishResourceCategory; // 'word' (单词-视频) | 'text' (课文) | 'sunshine' (阳光学评)
  unitNumber: number; // 从文件名/标题解析的单元数字，用于自然升序排序
  type: 'video' | 'audio' | 'text';
  fileName: string; // 本地文件名称（如 Unit 1 单词.mp4）
  mediaUrl?: string; // 本地内存 ObjectURL（用于当前会话直接播放）
  description?: string;
  fileSize?: string;
  lastModified?: number;
  createdAt: number;
}

// 自然数字提取：从名称中提取 unit 序号（例如 "Unit 1", "二六沪教九上 Unit 3"）用于排序
export function extractUnitNumberFromTitle(title: string): number {
  const match = title.match(/unit\s*(\d+)/i);
  if (match && match[1]) {
    return parseInt(match[1], 10);
  }
  const numMatch = title.match(/(\d+)/);
  if (numMatch && numMatch[1]) {
    return parseInt(numMatch[1], 10);
  }
  const cnMatch = title.match(/第\s*([一二三四五六七八九十0-9]+)\s*单元/);
  if (cnMatch && cnMatch[1]) {
    const cnMap: Record<string, number> = {
      '一': 1, '二': 2, '三': 3, '四': 4, '五': 5,
      '六': 6, '七': 7, '八': 8, '九': 9, '十': 10,
    };
    if (cnMap[cnMatch[1]]) return cnMap[cnMatch[1]];
    const num = parseInt(cnMatch[1], 10);
    if (!isNaN(num)) return num;
  }
  return 999;
}

// 自动识别分类（严格三种：单词、课文、阳光学评；视频格式直接为单词）
export function detectCategoryFromFileName(fileName: string, mimeType?: string): EnglishResourceCategory {
  const lower = fileName.toLowerCase();
  
  // 1. 视频格式直接为单词
  if (
    mimeType?.startsWith('video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm') ||
    lower.endsWith('.mkv') ||
    lower.endsWith('.avi') ||
    lower.includes('单词') ||
    lower.includes('word')
  ) {
    return 'word';
  }

  // 2. 阳光学评
  if (
    lower.includes('阳光') ||
    lower.includes('学评') ||
    lower.includes('阳光学评') ||
    lower.includes('sunshine')
  ) {
    return 'sunshine';
  }

  // 3. 课文
  if (
    lower.includes('课文') ||
    lower.includes('text') ||
    lower.includes('reading') ||
    lower.includes('passage') ||
    lower.endsWith('.txt') ||
    lower.endsWith('.pdf') ||
    lower.endsWith('.doc') ||
    lower.endsWith('.docx')
  ) {
    return 'text';
  }

  // 默认音频如果有归为阳光学评，其它归课文
  if (mimeType?.startsWith('audio/') || lower.endsWith('.mp3') || lower.endsWith('.m4a') || lower.endsWith('.wav')) {
    return 'sunshine';
  }

  return 'text';
}

// 初始预设资料：空数组（完全无云端预置数据，所有内容保存在用户电脑专属文件夹中）
export const INITIAL_ENGLISH_RESOURCES: EnglishResourceItem[] = [];
