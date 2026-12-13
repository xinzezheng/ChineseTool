import React, { useState, useRef, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Printer,
  Trash2,
  Plus,
  Search,
  BookOpen,
  Feather,
  FileText,
  RotateCcw,
  Check,
  Underline,
  Columns2,
  Sparkles,
  Layers,
  Edit3,
  Download,
  Type,
  Shuffle,
  ListChecks
} from 'lucide-react';
import { ANCIENT_POEMS } from '../data/ancientPoemsData';
import { DEFAULT_ARTICLES } from '../data/defaultArticles';
import { POEM_KEY_SENTENCES_MAP } from '../data/poemKeySentencesData';
import { getArticleKeySentences } from '../data/keySentencesData';
import { matchesPinyinOrText, getPinyinInitials } from '../utils/pinyinUtils';
import { GradeType, VolumeType } from '../types';
import {
  buildZiciChoiceQuestions,
  paginateZiciChoiceQuestions,
  ZiciChoiceControls,
  ZiciChoicePaperPages,
} from './ZiciChoiceSheet';

export interface DictationLinePair {
  id: string;
  frontText: string;
  backText: string;
  punctuation: string;
}

export interface TranslationDictationItem {
  id: string;
  original: string;
  translation: string;
  overrideLines?: number; // 0 表示按译文长度预估，1/2/3 表示手动强制定制行数
}

export interface DictationEntry {
  id: string;
  sourceId: string;
  type: 'poem' | 'wenyan';
  orderNumber: number;
  title: string;
  dynasty: string;
  author: string;
  pairs: DictationLinePair[];
  translationItems: TranslationDictationItem[];
}

interface ChineseDictationSheetProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
  initialItem?: any;
}

/**
 * 人类真实写字大小字数预估计算（A4 纸双列排版，单列宽约 85mm，标准 12pt 手写体一行约能容纳 15-18 个汉字）
 * 如果译文字数 <= 16 字 -> 预估提供 1 行空格划线给用户填写
 * 如果译文字数 > 16 字 -> 预估提供 2 行空格划线给用户填写
 */
export function estimateTranslationLines(translation: string): number {
  const len = (translation || '').trim().length;
  if (len === 0) return 1;
  if (len <= 16) return 1;
  return 2;
}

// 统一标准：解析古诗单行为前半句、后半句与标点
export function parsePoemCouplet(line: string) {
  const cleanLine = line.trim();
  const match = cleanLine.match(/^(.*?)[，,；;](.*?)[。？！?!]?$/);
  let front = '';
  let back = '';
  let punct = '。';

  if (match) {
    front = match[1].trim();
    back = match[2].trim();
    if (cleanLine.endsWith('？') || cleanLine.endsWith('?')) punct = '？';
    else if (cleanLine.endsWith('！') || cleanLine.endsWith('!')) punct = '！';
    else if (cleanLine.endsWith('；') || cleanLine.endsWith(';')) punct = '；';
  } else {
    if (cleanLine.length >= 6) {
      const half = Math.floor(cleanLine.length / 2);
      front = cleanLine.slice(0, half);
      back = cleanLine.slice(half).replace(/[。？！?!]/g, '');
    } else {
      front = cleanLine.replace(/[。？！?!]/g, '');
      back = '';
    }
  }

  return { front, back, punctuation: punct };
}

// 统一标准：将古诗多行拆分成前后句对，支持乱序打乱顺序，并应用交替挖空
export function createPoemDictationPairs(
  lines: string[],
  shouldShuffle: boolean = false
): DictationLinePair[] {
  if (!lines || lines.length === 0) return [];

  const couplets = lines.map((line, origIdx) => ({
    ...parsePoemCouplet(line),
    origIdx,
  }));

  let processed = [...couplets];
  if (shouldShuffle && processed.length > 1) {
    // Fisher-Yates 随机重排
    for (let i = processed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [processed[i], processed[j]] = [processed[j], processed[i]];
    }
    // 确保打乱后顺序不与原顺序完全相同（长度>=2时）
    if (processed.every((c, idx) => c.origIdx === idx) && processed.length >= 2) {
      [processed[0], processed[1]] = [processed[1], processed[0]];
    }
  }

  return processed.map((c, idx) => ({
    id: `pair_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
    frontText: idx % 2 === 0 ? c.front : '',
    backText: idx % 2 === 0 ? '' : c.back,
    punctuation: c.punctuation,
  }));
}

// 保持兼容的单句解析器
function splitPoemLineToPair(line: string, index: number): DictationLinePair {
  const c = parsePoemCouplet(line);
  return {
    id: `pair_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 6)}`,
    frontText: index % 2 === 0 ? c.front : '',
    backText: index % 2 === 0 ? '' : c.back,
    punctuation: c.punctuation,
  };
}

// 统一标准：将文言文句子对或整句拆解为默写对
function splitWenyanSentenceToPair(original: string, index: number): DictationLinePair {
  const clean = original.trim();
  const match = clean.match(/^(.*?)[，,](.*?)[。？！?!；;]?$/);
  let front = '';
  let back = '';
  let punct = '。';

  if (match) {
    front = match[1].trim();
    back = match[2].trim();
    if (clean.endsWith('？') || clean.endsWith('?')) punct = '？';
    else if (clean.endsWith('！') || clean.endsWith('!')) punct = '！';
    else if (clean.endsWith('；') || clean.endsWith(';')) punct = '；';
  } else {
    if (clean.length > 8) {
      const half = Math.floor(clean.length / 2);
      front = clean.slice(0, half);
      back = clean.slice(half).replace(/[。？！?!；;]/g, '');
    } else {
      front = clean.replace(/[。？！?!；;]/g, '');
      back = '';
    }
  }

  return {
    id: `pair_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 6)}`,
    frontText: index % 2 === 0 ? front : '',
    backText: index % 2 === 0 ? '' : back,
    punctuation: punct,
  };
}

export const ChineseDictationSheet: React.FC<ChineseDictationSheetProps> = ({
  onBack,
  initialItem
}) => {
  // 默写表版面模式：'translation_twocol' | 'fill_blank' | 'recitation_twocol' | 'zici_choice'
  const [sheetFormat, setSheetFormat] = useState<'translation_twocol' | 'fill_blank' | 'recitation_twocol' | 'zici_choice'>(() => {
    if (initialItem && (initialItem.type === 'zici_choice' || initialItem.mode === 'zici_choice')) {
      return 'zici_choice';
    }
    if (initialItem && initialItem.mode) {
      if (initialItem.mode === 'fill_blank') return 'fill_blank';
      if (initialItem.mode === 'recitation_twocol') return 'recitation_twocol';
      if (initialItem.mode === 'translation' || initialItem.mode === 'translation_twocol') return 'translation_twocol';
    }
    if (initialItem && (initialItem.type === 'poem' || initialItem.type === 'batch_poem')) {
      return 'fill_blank';
    }
    if (initialItem && (initialItem.type === 'wenyan' || initialItem.type === 'batch_wenyan')) {
      return initialItem.mode || 'translation_twocol';
    }
    return 'translation_twocol';
  });

  // 试卷大标题
  const [sheetTitle, setSheetTitle] = useState(() => {
    if (initialItem && (initialItem.type === 'zici_choice' || initialItem.mode === 'zici_choice')) {
      return '中考语文 文言文重点字词六选一专项测试卷';
    }
    if (initialItem && (initialItem.type === 'poem' || initialItem.type === 'batch_poem')) {
      if (initialItem.data && initialItem.data.title) {
        return `《${initialItem.data.title}》 古诗上下句乱序默写测试卷`;
      }
      return '初中语文 选定古诗名篇上下句乱序默写测试卷';
    }
    if (initialItem && initialItem.mode === 'recitation_twocol') {
      return '中考语文 古诗文重点名句原文与译文对照背诵表';
    }
    return '中考语文 古诗文重点名句译文默写测试卷';
  });

  // 用于导出高清 PNG 图片的 ref 与多页 refs
  const paperRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  // 统一的已选默写篇目列表
  const [entries, setEntries] = useState<DictationEntry[]>([]);
  // 当前处于编辑状态的篇目索引
  const [activeEntryIndex, setActiveEntryIndex] = useState<number>(0);

  // 重点字词六选一专项测试配置
  const [ziciSelectedWords, setZiciSelectedWords] = useState<string[]>(() =>
    Array.isArray(initialItem?.selectedWords) ? [...initialItem.selectedWords] : []
  );
  const [ziciQuestionsPerWord, setZiciQuestionsPerWord] = useState<number>(() =>
    typeof initialItem?.questionsPerWord === 'number'
      ? Math.max(1, Math.min(20, initialItem.questionsPerWord))
      : 20
  );
  const [ziciShuffleOptions, setZiciShuffleOptions] = useState<boolean>(true);
  const [ziciShuffleSeed, setZiciShuffleSeed] = useState<number>(1);
  const [ziciShowAnswers, setZiciShowAnswers] = useState<boolean>(true);
  const [ziciScopedGrade, setZiciScopedGrade] = useState<GradeType | 'all'>(initialItem?.grade || 'all');
  const [ziciScopedVolume, setZiciScopedVolume] = useState<VolumeType | 'all'>(initialItem?.volume || 'all');
  const [ziciOnlyScopedScope, setZiciOnlyScopedScope] = useState<boolean>(false);

  // 全文搜索关键词
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // 综合古诗与文言文完整资料库
  const unifiedDatabase = useMemo(() => {
    const list: {
      id: string;
      sourceId: string;
      type: 'poem' | 'wenyan';
      title: string;
      dynasty: string;
      author: string;
      gradeLabel: string;
      pinyinInitials: string;
      authorInitials: string;
      rawLines?: string[];
      rawSentencePairs?: { original: string; translation?: string }[];
      keySentences?: { original?: string; sentence?: string; translation?: string }[];
    }[] = [];

    // 1. 全部初中古诗
    ANCIENT_POEMS.forEach((poem) => {
      const gradeMap: Record<string, string> = {
        grade7: '七年级',
        grade8: '八年级',
        grade9: '九年级',
      };
      const volMap: Record<string, string> = {
        vol1: '上册',
        vol2: '下册',
      };
      const gradeLabel = `${gradeMap[poem.grade] || ''}${volMap[poem.volume] || ''}`;
      const ks = POEM_KEY_SENTENCES_MAP[poem.id] || poem.keySentences || [];

      list.push({
        id: `db_poem_${poem.id}`,
        sourceId: poem.id,
        type: 'poem',
        title: poem.title,
        dynasty: poem.dynasty || '古代',
        author: poem.author,
        gradeLabel,
        pinyinInitials: getPinyinInitials(poem.title),
        authorInitials: getPinyinInitials(poem.author),
        rawLines: poem.lines,
        keySentences: ks.map((k: any) => ({
          original: k.sentence || k.original,
          translation: k.testPoint || k.translation || '（请结合诗意进行准确汉字白话译文背写）'
        }))
      });
    });

    // 2. 全部初中文言文
    DEFAULT_ARTICLES.forEach((art) => {
      const gradeMap: Record<string, string> = {
        grade7: '七年级',
        grade8: '八年级',
        grade9: '九年级',
      };
      const volMap: Record<string, string> = {
        vol1: '上册',
        vol2: '下册',
      };
      const gradeLabel = `${gradeMap[art.grade] || ''}${volMap[art.volume] || ''}`;
      const ks = getArticleKeySentences(art.id, art.keySentences);

      list.push({
        id: `db_wenyan_${art.id}`,
        sourceId: art.id,
        type: 'wenyan',
        title: art.title,
        dynasty: art.dynasty || '古代',
        author: art.author,
        gradeLabel,
        pinyinInitials: getPinyinInitials(art.title),
        authorInitials: getPinyinInitials(art.author),
        rawSentencePairs: art.sentencePairs,
        keySentences: ks.length > 0 ? ks : art.sentencePairs.map(s => ({ original: s.original, translation: s.translation }))
      });
    });

    return list;
  }, []);

  // 搜索过滤
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return unifiedDatabase.slice(0, 12);
    }

    return unifiedDatabase.filter((item) => {
      if (matchesPinyinOrText(item.title, q)) return true;
      if (matchesPinyinOrText(item.author, q)) return true;
      if (item.dynasty && item.dynasty.toLowerCase().includes(q)) return true;
      if (item.rawLines && item.rawLines.some((l) => l.toLowerCase().includes(q))) return true;
      if (item.rawSentencePairs && item.rawSentencePairs.some((s) => s.original.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [searchQuery, unifiedDatabase]);

  // 构建默认的 TranslationDictationItem 数组
  const buildTranslationItemsFromDbItem = (dbItem: (typeof unifiedDatabase)[0]): TranslationDictationItem[] => {
    if (dbItem.keySentences && dbItem.keySentences.length > 0) {
      return dbItem.keySentences.map((ks, idx) => ({
        id: `t_item_${Date.now()}_${idx}`,
        original: ks.original || ks.sentence || '',
        translation: ks.translation || '',
        overrideLines: 0
      }));
    }

    if (dbItem.rawSentencePairs && dbItem.rawSentencePairs.length > 0) {
      return dbItem.rawSentencePairs.map((s, idx) => ({
        id: `t_item_${Date.now()}_${idx}`,
        original: s.original,
        translation: s.translation || '',
        overrideLines: 0
      }));
    }

    if (dbItem.rawLines && dbItem.rawLines.length > 0) {
      return dbItem.rawLines.map((l, idx) => ({
        id: `t_item_${Date.now()}_${idx}`,
        original: l,
        translation: '（请结合诗词原意，准确翻译此句白话文）',
        overrideLines: 0
      }));
    }

    return [];
  };

  // 从数据库一键导入篇目
  const handleImportItem = (dbItem: (typeof unifiedDatabase)[0]) => {
    let pairs: DictationLinePair[] = [];
    if (dbItem.type === 'poem' && dbItem.rawLines) {
      pairs = createPoemDictationPairs(dbItem.rawLines, sheetFormat === 'fill_blank');
    } else if (dbItem.type === 'wenyan' && dbItem.rawSentencePairs) {
      pairs = dbItem.rawSentencePairs.map((s, idx) => splitWenyanSentenceToPair(s.original, idx));
    }

    const translationItems = buildTranslationItemsFromDbItem(dbItem);

    const newEntry: DictationEntry = {
      id: `entry_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      sourceId: dbItem.sourceId,
      type: dbItem.type,
      orderNumber: entries.length + 1,
      title: dbItem.title,
      dynasty: dbItem.dynasty,
      author: dbItem.author,
      pairs,
      translationItems
    };

    setEntries((prev) => [...prev, newEntry]);
    setActiveEntryIndex(entries.length);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  // 响应来自古诗研习或文言文背诵/阅读页面的直接跳转导入请求（包含批量导入）
  useEffect(() => {
    if (!initialItem) return;

    if (initialItem.type === 'batch_poem' && Array.isArray(initialItem.poems)) {
      const newEntries: DictationEntry[] = initialItem.poems.map((poem: any, index: number) => {
        const shouldShuffle = initialItem.shuffle !== false;
        const pairs = createPoemDictationPairs(poem.lines || [], shouldShuffle);
        const ks = POEM_KEY_SENTENCES_MAP[poem.id] || poem.keySentences || [];
        const translationItems: TranslationDictationItem[] = ks.length > 0
          ? ks.map((k: any, idx: number) => ({
              id: `t_poem_batch_${index}_${idx}`,
              original: k.sentence || k.original,
              translation: k.testPoint || k.translation || '',
              overrideLines: 0
            }))
          : (poem.lines || []).map((l: string, idx: number) => ({
              id: `t_poem_batch_${index}_${idx}`,
              original: l,
              translation: poem.translations?.[idx] || '',
              overrideLines: 0
            }));

        return {
          id: `entry_poem_batch_${index}_${Date.now()}`,
          sourceId: poem.id || `p-batch-${index}`,
          type: 'poem',
          orderNumber: index + 1,
          title: poem.title || '',
          dynasty: poem.dynasty || '',
          author: poem.author || '',
          pairs,
          translationItems
        };
      });

      setEntries(newEntries);
      setActiveEntryIndex(0);
      setSheetFormat('fill_blank');
      setSheetTitle(newEntries.length === 1 
        ? `《${newEntries[0].title}》 古诗上下句乱序默写测试卷` 
        : '中考语文 选定古诗名篇上下句乱序默写测试卷'
      );
    } else if (initialItem.type === 'batch_wenyan' && Array.isArray(initialItem.articles)) {
      const newEntries: DictationEntry[] = initialItem.articles.map((art: any, index: number) => {
        const sentencePairs = art.sentencePairs || [];
        const pairs = sentencePairs.map((s: any, idx: number) =>
          splitWenyanSentenceToPair(s.original || '', idx)
        );
        const ks = getArticleKeySentences(art.id, art.keySentences);
        const translationItems: TranslationDictationItem[] = ks.length > 0
          ? ks.map((k: any, idx: number) => ({
              id: `t_batch_${index}_${idx}`,
              original: k.original,
              translation: k.translation || '',
              overrideLines: 0
            }))
          : sentencePairs.map((s: any, idx: number) => ({
              id: `t_batch_${index}_${idx}`,
              original: s.original || '',
              translation: s.translation || '',
              overrideLines: 0
            }));

        return {
          id: `entry_batch_${index}_${Date.now()}`,
          sourceId: art.id || `w-batch-${index}`,
          type: 'wenyan',
          orderNumber: index + 1,
          title: art.title || '',
          dynasty: art.dynasty || '',
          author: art.author || '',
          pairs,
          translationItems
        };
      });

      setEntries(newEntries);
      setActiveEntryIndex(0);
      const fmt = initialItem.mode === 'recitation_twocol' ? 'recitation_twocol' : 'translation_twocol';
      setSheetFormat(fmt);
      setSheetTitle(fmt === 'recitation_twocol' ? '中考语文 选定文言文重点名句原文与译文对照背诵表' : '中考语文 选定文言文重点名句译文默写测试卷');
    } else if (initialItem.type === 'poem' && initialItem.data) {
      const p = initialItem.data;
      const shouldShuffle = initialItem.shuffle !== false;
      const pairs = createPoemDictationPairs(p.lines || [], shouldShuffle);
      const ks = POEM_KEY_SENTENCES_MAP[p.id] || p.keySentences || [];
      const translationItems: TranslationDictationItem[] = ks.length > 0
        ? ks.map((k: any, idx: number) => ({
            id: `t_init_${idx}`,
            original: k.sentence || k.original,
            translation: k.testPoint || k.translation || '',
            overrideLines: 0
          }))
        : (p.lines || []).map((l: string, idx: number) => ({
            id: `t_init_${idx}`,
            original: l,
            translation: p.translations?.[idx] || '',
            overrideLines: 0
          }));

      const newEntry: DictationEntry = {
        id: `entry_init_${Date.now()}`,
        sourceId: p.id || 'p-init',
        type: 'poem',
        orderNumber: 1,
        title: p.title || '',
        dynasty: p.dynasty || '',
        author: p.author || '',
        pairs,
        translationItems
      };
      setEntries([newEntry]);
      setActiveEntryIndex(0);
      const targetMode = initialItem.mode || 'fill_blank';
      setSheetFormat(targetMode);
      setSheetTitle(`《${p.title}》 古诗上下句乱序默写测试卷`);
    } else if (initialItem.type === 'wenyan' && initialItem.data) {
      const art = initialItem.data;
      const sentencePairs = art.sentencePairs || [];
      const pairs = sentencePairs.map((s: any, idx: number) =>
        splitWenyanSentenceToPair(s.original || '', idx)
      );

      const ks = getArticleKeySentences(art.id, art.keySentences);
      const translationItems: TranslationDictationItem[] = ks.length > 0
        ? ks.map((k: any, idx: number) => ({
            id: `t_init_${idx}`,
            original: k.original,
            translation: k.translation || '',
            overrideLines: 0
          }))
        : sentencePairs.map((s: any, idx: number) => ({
            id: `t_init_${idx}`,
            original: s.original || '',
            translation: s.translation || '',
            overrideLines: 0
          }));

      const newEntry: DictationEntry = {
        id: `entry_init_${Date.now()}`,
        sourceId: art.id || 'w-init',
        type: 'wenyan',
        orderNumber: 1,
        title: art.title || '',
        dynasty: art.dynasty || '',
        author: art.author || '',
        pairs,
        translationItems
      };
      setEntries([newEntry]);
      setActiveEntryIndex(0);
      const fmt = initialItem.mode === 'recitation_twocol' ? 'recitation_twocol' : 'translation_twocol';
      setSheetFormat(fmt);
      setSheetTitle(`《${art.title}》 文言文重点名句译文默写测试卷`);
    } else if (initialItem.type === 'zici_choice' || initialItem.mode === 'zici_choice') {
      setZiciSelectedWords(Array.isArray(initialItem.selectedWords) ? [...initialItem.selectedWords] : []);
      setZiciQuestionsPerWord(
        typeof initialItem.questionsPerWord === 'number'
          ? Math.max(1, Math.min(20, initialItem.questionsPerWord))
          : 20
      );
      setZiciScopedGrade(initialItem.grade || 'all');
      setZiciScopedVolume(initialItem.volume || 'all');
      setZiciOnlyScopedScope(false);
      setSheetFormat('zici_choice');
      setSheetTitle('中考语文 文言文重点字词六选一专项测试卷');
    }
  }, [initialItem]);

  // 当前正在微调的篇目
  const currentEntry = entries[activeEntryIndex] || null;

  // 更新当前篇目属性
  const handleUpdateCurrentEntry = (field: 'title' | 'dynasty' | 'author', val: string) => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      next[activeEntryIndex] = { ...next[activeEntryIndex], [field]: val };
      return next;
    });
  };

  // 更新某题句对的文本（挖空模式）
  const handleUpdatePairText = (
    pairIndex: number,
    field: 'frontText' | 'backText' | 'punctuation',
    val: string
  ) => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      const pairs = [...entry.pairs];
      pairs[pairIndex] = { ...pairs[pairIndex], [field]: val };
      entry.pairs = pairs;
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 更新某题译文默写项目的文本与强制行数（两列译文默写模式）
  const handleUpdateTranslationItem = (
    itemIndex: number,
    field: 'original' | 'translation' | 'overrideLines',
    val: any
  ) => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      const items = [...(entry.translationItems || [])];
      items[itemIndex] = { ...items[itemIndex], [field]: val };
      entry.translationItems = items;
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 添加一行译文默写题目
  const handleAddTranslationItem = () => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      entry.translationItems = [
        ...(entry.translationItems || []),
        {
          id: `t_item_${Date.now()}`,
          original: '',
          translation: '',
          overrideLines: 0
        }
      ];
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 删除某行译文默写题目
  const handleDeleteTranslationItem = (itemIndex: number) => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      entry.translationItems = (entry.translationItems || []).filter((_, idx) => idx !== itemIndex);
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 添加一行题句对 (挖空模式)
  const handleAddPair = () => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      entry.pairs = [
        ...entry.pairs,
        {
          id: `pair_${Date.now()}`,
          frontText: '',
          backText: '',
          punctuation: '。',
        },
      ];
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 删除某行题句对 (挖空模式)
  const handleDeletePair = (pairIndex: number) => {
    if (!currentEntry) return;
    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      entry.pairs = entry.pairs.filter((_, idx) => idx !== pairIndex);
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 挖空策略快速切换：交替挖空 / 全部挖空后句 / 全部挖空前句
  const handleApplyBlankMode = (mode: 'alternate' | 'allBack' | 'allFront') => {
    if (!currentEntry) return;

    const restored = currentEntry.pairs.map((p) => {
      const full = (p.frontText + p.backText).trim();
      return { full, punct: p.punctuation };
    });

    setEntries((prev) => {
      const next = [...prev];
      const entry = { ...next[activeEntryIndex] };
      entry.pairs = entry.pairs.map((p, idx) => {
        const item = restored[idx];
        const half = Math.floor(item.full.length / 2);
        const f = item.full.slice(0, half);
        const b = item.full.slice(half);

        if (mode === 'alternate') {
          return {
            ...p,
            frontText: idx % 2 === 0 ? f : '',
            backText: idx % 2 === 0 ? '' : b,
          };
        } else if (mode === 'allBack') {
          return {
            ...p,
            frontText: f,
            backText: '',
          };
        } else {
          return {
            ...p,
            frontText: '',
            backText: b,
          };
        }
      });
      next[activeEntryIndex] = entry;
      return next;
    });
  };

  // 乱序打乱当前篇目的句子顺序
  const handleShuffleCurrentPoemPairs = () => {
    if (!currentEntry) return;
    const dbItem = unifiedDatabase.find(
      (d) => d.sourceId === currentEntry.sourceId || d.title === currentEntry.title
    );
    let lines = dbItem?.rawLines;
    if (!lines || lines.length === 0) {
      lines = currentEntry.pairs.map((p) => {
        const f = p.frontText || '';
        const b = p.backText || '';
        return `${f}，${b}${p.punctuation || '。'}`;
      });
    }
    const newPairs = createPoemDictationPairs(lines, true);
    setEntries((prev) => {
      const next = [...prev];
      next[activeEntryIndex] = { ...next[activeEntryIndex], pairs: newPairs };
      return next;
    });
  };

  // 恢复当前篇目的正常先后顺序
  const handleRestoreCurrentPoemPairs = () => {
    if (!currentEntry) return;
    const dbItem = unifiedDatabase.find(
      (d) => d.sourceId === currentEntry.sourceId || d.title === currentEntry.title
    );
    let lines = dbItem?.rawLines;
    if (!lines || lines.length === 0) return;
    const newPairs = createPoemDictationPairs(lines, false);
    setEntries((prev) => {
      const next = [...prev];
      next[activeEntryIndex] = { ...next[activeEntryIndex], pairs: newPairs };
      return next;
    });
  };

  // 移除整篇篇目
  const handleDeleteEntry = (index: number) => {
    setEntries((prev) => {
      const next = prev.filter((_, i) => i !== index);
      return next.map((e, idx) => ({ ...e, orderNumber: idx + 1 }));
    });
    if (activeEntryIndex >= index && activeEntryIndex > 0) {
      setActiveEntryIndex((prev) => prev - 1);
    }
  };

  // 打印
  const handlePrint = () => {
    window.print();
  };

  // 导出 4K/300DPI 极清 PNG 图片供用户下载 (支持多页批量导出)
  const handleExportImage = async () => {
    const activePages = pageRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (activePages.length === 0 && paperRef.current) {
      activePages.push(paperRef.current);
    }
    if (activePages.length === 0) return;

    setExportError(null);
    setIsExporting(true);
    try {
      const { toPng } = await import('html-to-image');
      const safeTitle = (sheetTitle || '古诗文默写测试卷').trim().replace(/[\\/:*?"<>|]/g, '_');
      for (let i = 0; i < activePages.length; i++) {
        const el = activePages[i];
        const dataUrl = await toPng(el, {
          quality: 0.98,
          pixelRatio: 3,
          backgroundColor: '#ffffff',
          cacheBust: true,
        });
        const link = document.createElement('a');
        link.download = activePages.length > 1 ? `${safeTitle}_第${i + 1}页.png` : `${safeTitle}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (activePages.length > 1 && i < activePages.length - 1) {
          await new Promise((r) => setTimeout(r, 350));
        }
      }
    } catch (err) {
      console.error('Failed to export image:', err);
      setExportError('导出高清图片失败，请重试或改用打印另存为 PDF');
    } finally {
      setIsExporting(false);
    }
  };

  // 展开算好全部两列译文默写扁平化项目（充分充享 A4 纸两列空间，分左右两栏，中间贯穿一条很长的黑竖线）
  const allFlatTranslationItems = useMemo(() => {
    const flat: {
      id: string;
      globalIndex: number;
      entryTitle: string;
      original: string;
      translation: string;
      lines: number;
    }[] = [];

    let globalIdx = 0;
    entries.forEach((entry) => {
      const items = entry.translationItems || [];
      items.forEach((item) => {
        const lines =
          item.overrideLines && item.overrideLines > 0
            ? item.overrideLines
            : estimateTranslationLines(item.translation);

        flat.push({
          id: item.id,
          globalIndex: globalIdx,
          entryTitle: entry.title,
          original: item.original,
          translation: item.translation,
          lines,
        });
        globalIdx++;
      });
    });

    return flat;
  }, [entries]);

  // 单个默写/背诵条目所需高度预估 (基于字体密度模式与排版格式)
  const calcTranslationItemHeight = (
    item: { original: string; translation: string; lines: number },
    mode: 'large' | 'medium' | 'compact',
    format: 'translation_twocol' | 'recitation_twocol'
  ) => {
    const charsPerLine = mode === 'large' ? 19 : mode === 'medium' ? 22 : 25;
    const origLineH = mode === 'large' ? 26 : mode === 'medium' ? 22 : 18;
    const transLineH = mode === 'large' ? 24 : mode === 'medium' ? 20 : 16;
    const blankLineH = mode === 'large' ? 26 : mode === 'medium' ? 22 : 18;
    const itemPadding = mode === 'large' ? 14 : mode === 'medium' ? 9 : 6;

    // 原文行数 (考虑题号占用)
    const origLen = (item.original || '').length + 3;
    const origLines = Math.max(1, Math.ceil(origLen / charsPerLine));
    let itemH = origLines * origLineH + itemPadding;

    if (format === 'recitation_twocol') {
      // 译文行数 (考虑【译】标签占用)
      const transLen = (item.translation || '').length + 4;
      const transLines = Math.max(1, Math.ceil(transLen / charsPerLine));
      itemH += transLines * transLineH;
    } else {
      // 划线空格行数
      itemH += (item.lines || 1) * blankLineH;
    }
    return itemH;
  };

  // 检查给定的若干条目分左右两列排版后，是否能完全容纳在一页 A4 纸内
  const checkItemsFitInOnePage = (
    itemsSlice: { original: string; translation: string; lines: number }[],
    mode: 'large' | 'medium' | 'compact',
    format: 'translation_twocol' | 'recitation_twocol',
    maxColumnHeight: number = 820
  ) => {
    if (itemsSlice.length === 0) return true;
    const gapBetween = mode === 'large' ? 14 : mode === 'medium' ? 9 : 5;
    const half = Math.ceil(itemsSlice.length / 2);
    const c1 = itemsSlice.slice(0, half);
    const c2 = itemsSlice.slice(half);

    const h1 = c1.reduce((acc, it) => acc + calcTranslationItemHeight(it, mode, format), 0) + Math.max(0, c1.length - 1) * gapBetween;
    const h2 = c2.reduce((acc, it) => acc + calcTranslationItemHeight(it, mode, format), 0) + Math.max(0, c2.length - 1) * gapBetween;

    return Math.max(h1, h2) <= maxColumnHeight;
  };

  // 字体字号排版与单页/省纸策略：'auto' (智能单页自适应：1页内优先放大，超出时开第2页舒适排版) | 'large' (大字易读) | 'medium' (标准适中) | 'compact' (紧凑省纸)
  const [fontDensity, setFontDensity] = useState<'auto' | 'large' | 'medium' | 'compact'>('auto');

  // 重点字词六选一题目构建
  const ziciQuestions = useMemo(() => {
    if (sheetFormat !== 'zici_choice') return [];
    return buildZiciChoiceQuestions({
      selectedWords: ziciSelectedWords,
      questionsPerWord: ziciQuestionsPerWord,
      shuffleOptions: ziciShuffleOptions,
      shuffleSeed: ziciShuffleSeed,
      scopedGrade: ziciScopedGrade,
      scopedVolume: ziciScopedVolume,
      onlyScopedScope: ziciOnlyScopedScope,
    });
  }, [
    sheetFormat,
    ziciSelectedWords,
    ziciQuestionsPerWord,
    ziciShuffleOptions,
    ziciShuffleSeed,
    ziciScopedGrade,
    ziciScopedVolume,
    ziciOnlyScopedScope,
  ]);

  // 计算智能自适应字号策略：
  // 1. 若在1页内能容纳：优先最大化放大字号(large)；若放不下但medium能装下则用medium以节省纸张。
  // 计算智能自适应字号策略：
  // 核心原则：以“已铺满一页为主，先铺满一页，再调整字号大小，绝不留空”。
  // 字号只是选择字号，不影响页面排布，不管选大中小，都要先铺满页面。
  const resolvedDensity = useMemo<'large' | 'medium' | 'compact'>(() => {
    if (fontDensity !== 'auto') {
      return fontDensity;
    }

    if (sheetFormat === 'zici_choice') {
      if (ziciQuestions.length <= 8) return 'large';
      if (ziciQuestions.length <= 18) return 'medium';
      return 'compact';
    }

    if (sheetFormat === 'fill_blank') {
      const totalPairs = entries.reduce((acc, e) => acc + (e.pairs?.length || 0), 0);
      if (totalPairs <= 14) return 'large';
      if (totalPairs <= 22) return 'medium';
      return 'compact';
    }

    // 双列译文默写 (translation_twocol) 与 背诵表 (recitation_twocol)
    if (allFlatTranslationItems.length <= 14) return 'large';
    if (allFlatTranslationItems.length <= 22) return 'medium';
    return 'compact';
  }, [fontDensity, allFlatTranslationItems.length, sheetFormat, entries, ziciQuestions.length]);

  const paginatedZiciPages = useMemo(() => {
    if (sheetFormat !== 'zici_choice') return [];
    return paginateZiciChoiceQuestions(ziciQuestions, resolvedDensity);
  }, [sheetFormat, ziciQuestions, resolvedDensity]);

  // 将译文默写/背诵表项目贪心分割到各张 A4 纸：
  // 核心排版逻辑：严格按“先铺满一页”原则，第一张纸彻底装满到极限后，多余的才进入第二张纸，绝不均分导致两页都留白！
  // 字号只是选择字号，不影响页面排布：单页标准容量（<=26条）必须完整排在第 1 页！
  const paginatedTranslationPages = useMemo(() => {
    if (allFlatTranslationItems.length === 0) return [];

    const ITEMS_PER_FULL_PAGE = 26; // 单页双列最大容量 (每列 13 题)

    // 1. 若题量在单页标准容量内，坚决保在第 1 页完整呈现，绝不提前拆页留白
    if (allFlatTranslationItems.length <= ITEMS_PER_FULL_PAGE) {
      return [allFlatTranslationItems];
    }

    // 2. 超出单页时，必须严格贪心装满第一页（铺满 26 题），多出的才顺延至下一页
    const pages: typeof allFlatTranslationItems[] = [];
    let remaining = [...allFlatTranslationItems];

    while (remaining.length > 0) {
      const takeCount = Math.min(remaining.length, ITEMS_PER_FULL_PAGE);
      pages.push(remaining.slice(0, takeCount));
      remaining = remaining.slice(takeCount);
      if (pages.length > 20) break;
    }

    return pages;
  }, [allFlatTranslationItems]);

  // 古诗上下句挖空模式的分页处理：同样严格先铺满第 1 页（单页可容纳约 26 组句对）
  const paginatedFillBlankPages = useMemo(() => {
    if (entries.length === 0) return [];
    const totalPairs = entries.reduce((sum, e) => sum + (e.pairs?.length || 0), 0);
    if (totalPairs <= 26) {
      return [entries];
    }

    const pages: DictationEntry[][] = [];
    let curPage: DictationEntry[] = [];
    let curPairs = 0;
    for (const entry of entries) {
      const pairsCount = entry.pairs?.length || 0;
      if (curPage.length > 0 && curPairs + pairsCount > 26) {
        pages.push(curPage);
        curPage = [entry];
        curPairs = pairsCount;
      } else {
        curPage.push(entry);
        curPairs += pairsCount;
      }
    }
    if (curPage.length > 0) pages.push(curPage);
    return pages;
  }, [entries]);

  // 根据当前排版密度匹配具体样式配置
  const densityConfig = useMemo(() => {
    const isMultiPage =
      sheetFormat === 'zici_choice'
        ? paginatedZiciPages.length > 1
        : paginatedTranslationPages.length > 1;
    switch (resolvedDensity) {
      case 'large':
        return {
          label: '大字易读',
          badgeText: isMultiPage
            ? `已铺满第 1 页并开辟第 2 页 · 保持大字号`
            : '已优先铺满单页 · 大字号清晰舒展',
          badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          origText: 'text-[15.5px] leading-normal font-bold',
          transText: 'text-[15px] leading-relaxed font-normal',
          colSpace: 'space-y-3.5',
          itemSpace: 'space-y-1.5 pb-2.5',
          lineHeight: 'min-h-[28px]',
          lineSpace: 'space-y-2 pt-0.5',
          fillBlankText: 'text-[15.5px] leading-loose',
        };
      case 'medium':
        return {
          label: '标准适中',
          badgeText: isMultiPage
            ? `已铺满第 1 页并开辟第 2 页 · 保持适中字号`
            : '已优先铺满单页 · 标准考试字号',
          badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
          origText: 'text-sm leading-snug font-bold',
          transText: 'text-[13.5px] leading-normal font-normal',
          colSpace: 'space-y-3',
          itemSpace: 'space-y-1 pb-2',
          lineHeight: 'min-h-[24px]',
          lineSpace: 'space-y-1.5 pt-0.5',
          fillBlankText: 'text-sm leading-relaxed',
        };
      case 'compact':
      default:
        return {
          label: '紧凑高效',
          badgeText: isMultiPage
            ? `已铺满第 1 页并开辟第 2 页 · 紧凑排版`
            : '已优先铺满单页 · 紧凑版面整齐充实',
          badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
          origText: 'text-[12.5px] leading-tight font-bold',
          transText: 'text-[12px] leading-tight font-normal',
          colSpace: 'space-y-2',
          itemSpace: 'space-y-0.5 pb-1.5',
          lineHeight: 'min-h-[22px]',
          lineSpace: 'space-y-1 pt-0.5',
          fillBlankText: 'text-xs leading-normal',
        };
    }
  }, [resolvedDensity, paginatedTranslationPages.length, paginatedZiciPages.length, sheetFormat]);

  const activePageCount =
    sheetFormat === 'zici_choice'
      ? paginatedZiciPages.length
      : sheetFormat === 'fill_blank'
        ? paginatedFillBlankPages.length
        : paginatedTranslationPages.length;
  const hasPrintableContent =
    sheetFormat === 'zici_choice' ? ziciQuestions.length > 0 : entries.length > 0;
  pageRefs.current.length = Math.max(0, activePageCount);

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] flex flex-col font-serif select-none pb-12">
      <style>{`
        :root {
          color-scheme: light !important;
        }
        .print-paper,
        [data-dictation-paper] {
          color-scheme: light !important;
          forced-color-adjust: none !important;
          -webkit-forced-color-adjust: none !important;
          background-color: #ffffff !important;
          background: #ffffff !important;
          color: #000000 !important;
          border-color: #000000 !important;
        }
        .print-paper *,
        [data-dictation-paper] * {
          color-scheme: light !important;
          forced-color-adjust: none !important;
          -webkit-forced-color-adjust: none !important;
        }
        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm;
          }
          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            color-scheme: light !important;
          }
          .no-print {
            display: none !important;
          }
          .print-page-wrapper {
            background: white !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
            display: block !important;
          }
          .print-paper,
          [data-dictation-paper] {
            box-shadow: none !important;
            border: 2px solid black !important;
            margin: 0 auto !important;
            padding: 16mm 14mm !important;
            width: 100% !important;
            max-width: 190mm !important;
            min-height: 275mm !important;
            box-sizing: border-box !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            background-color: #ffffff !important;
            background: #ffffff !important;
            color: #000000 !important;
            color-scheme: light !important;
            forced-color-adjust: none !important;
            -webkit-forced-color-adjust: none !important;
          }
          .print-paper:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `}</style>

      {/* 顶部主导航栏 */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8DEC9] shadow-2xs py-2.5 px-4 sm:px-8 no-print">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#F3ECE0] text-[#7C2D12] border border-[#DDD0BC] transition-all cursor-pointer shadow-xs active:scale-95 flex items-center gap-1 text-xs sm:text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4 text-[#8C2E22]" />
              <span>返回</span>
            </button>
            <h1 className="text-base sm:text-xl font-bold text-[#1F1C18]">
              语文古诗文默写表
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-sans font-bold hidden sm:inline-block">
              古诗 + 文言文 合并生成
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              disabled={!hasPrintableContent}
              className="px-3 py-2 rounded-xl bg-white hover:bg-[#F3ECE0] text-[#4A3B2C] border border-[#DDD0BC] text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-40"
              title="使用系统打印"
            >
              <Printer className="w-4 h-4 text-[#7C2D12]" />
              <span className="hidden sm:inline">打印</span>
            </button>
            <button
              type="button"
              onClick={handleExportImage}
              disabled={!hasPrintableContent || isExporting}
              className="px-4 py-2 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-40 transition-all"
              title="直接生成最清晰的原图高清图供用户下载"
            >
              <Download className="w-4 h-4 text-emerald-300" />
              <span>
                {isExporting
                  ? '生成高清图...'
                  : activePageCount > 1
                    ? `导出图片 (共${activePageCount}页)`
                    : '导出图片'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 主体操作区 */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-5 space-y-6 flex-1">
        {exportError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-between no-print">
            <span>{exportError}</span>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="text-rose-700 hover:underline cursor-pointer"
            >
              关闭
            </button>
          </div>
        )}
        {/* 1. 篇目搜索栏与格式选择器 */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4 no-print">
          
          {/* 版面格式直观切换按键（默写排版：原文译文 vs 背诵译文 vs 古诗上下句） */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF6EC] p-3 rounded-xl border border-[#E8DEC9]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A33526]" />
              <span className="text-xs sm:text-sm font-bold text-[#3B2F23]">默写排版：</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setSheetFormat('translation_twocol');
                  setSheetTitle('中考语文 古诗文重点名句译文默写测试卷');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sheetFormat === 'translation_twocol'
                    ? 'bg-[#A33526] text-white shadow-xs scale-102 font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>原文译文</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSheetFormat('recitation_twocol');
                  setSheetTitle('中考语文 古诗文重点名句原文与译文对照背诵表');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sheetFormat === 'recitation_twocol'
                    ? 'bg-[#A33526] text-white shadow-xs scale-102 font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>背诵译文</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSheetFormat('fill_blank');
                  setSheetTitle('中考语文 古诗文必背名句默写过关测试');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sheetFormat === 'fill_blank'
                    ? 'bg-[#A33526] text-white shadow-xs scale-102 font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                <Underline className="w-3.5 h-3.5" />
                <span>古诗上下句</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSheetFormat('zici_choice');
                  setSheetTitle('中考语文 文言文重点字词六选一专项测试卷');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sheetFormat === 'zici_choice'
                    ? 'bg-[#A33526] text-white shadow-xs scale-102 font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>重点字词选择</span>
              </button>
            </div>
          </div>

          {/* 字体大小与单页/省纸适配控制 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF8F3] p-3 rounded-xl border border-[#E8DEC9]">
            <div className="flex items-center gap-2 flex-wrap">
              <Type className="w-4 h-4 text-[#8C2E22]" />
              <span className="text-xs sm:text-sm font-bold text-[#3B2F23]">译文字号：</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full border font-sans font-bold ${densityConfig.badgeColor}`}>
                {densityConfig.badgeText}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => setFontDensity('auto')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  fontDensity === 'auto'
                    ? 'bg-[#8C2E22] text-white shadow-xs font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
                title="智能策略：若在1页内能容纳则最大化放大译文字号；超出时自动紧凑排版节省纸张"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>智能单页自适应</span>
              </button>

              <button
                type="button"
                onClick={() => setFontDensity('large')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  fontDensity === 'large'
                    ? 'bg-[#8C2E22] text-white shadow-xs font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
                title="大字号舒适阅读背诵"
              >
                大字易读
              </button>

              <button
                type="button"
                onClick={() => setFontDensity('medium')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  fontDensity === 'medium'
                    ? 'bg-[#8C2E22] text-white shadow-xs font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                标准适中
              </button>

              <button
                type="button"
                onClick={() => setFontDensity('compact')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  fontDensity === 'compact'
                    ? 'bg-[#8C2E22] text-white shadow-xs font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
                title="紧凑排版，篇目较多时最大限度节省纸张"
              >
                紧凑省纸
              </button>
            </div>
          </div>

          {/* 篇目检索输入框（重点字词选择模式下隐藏篇目检索，由下方专项配置区接管） */}
          {sheetFormat !== 'zici_choice' && (
            <>
              <div className="relative">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setShowSearchResults(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSearchResults(true);
                    }}
                    placeholder="搜索古诗或文言文（支持汉字、作者或拼音首字母，如: gch 观沧海、sx 三峡、lsm 陋室铭、als 爱莲说...）"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD0BC] font-sans font-bold text-sm bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>

                {/* 搜索下拉结果浮层 */}
                {showSearchResults && (
                  <div className="absolute z-30 left-0 right-0 mt-2 bg-white rounded-2xl border border-[#D8CEBE] shadow-2xl p-3 max-h-80 overflow-y-auto space-y-1 font-sans">
                    <div className="flex items-center justify-between pb-2 border-b border-[#EFE8DD] text-xs font-bold text-[#736353]">
                      <span>共检索到 {searchResults.length} 篇课文（点击直接导入默写表）</span>
                      <button
                        type="button"
                        onClick={() => setShowSearchResults(false)}
                        className="text-neutral-400 hover:text-black cursor-pointer text-xs"
                      >
                        关闭
                      </button>
                    </div>

                    {searchResults.length === 0 ? (
                      <div className="py-6 text-center text-xs text-neutral-400 font-bold">
                        未找到相关课文，请尝试输入篇名关键词或拼音首字母（如 sx / lsm / als）
                      </div>
                    ) : (
                      searchResults.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => handleImportItem(item)}
                          className="p-2.5 rounded-xl hover:bg-[#FAF6EC] cursor-pointer transition-all flex items-center justify-between text-xs sm:text-sm border border-transparent hover:border-[#DDD0BC]"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                                item.type === 'poem'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {item.type === 'poem' ? '古诗' : '文言文'}
                            </span>
                            <span className="font-serif font-bold text-[#1F1C18]">
                              《{item.title}》
                            </span>
                            <span className="text-neutral-500 font-sans">
                              [{item.dynasty}] {item.author}
                            </span>
                            <span className="text-neutral-400 text-xs">
                              · {item.gradeLabel}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-neutral-400 bg-neutral-100 px-1.5 py-0.5 rounded">
                            首字母: {item.pinyinInitials}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* 快捷热门标签 */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
                <span className="font-bold text-[#6D5D4E] shrink-0">常考热搜:</span>
                {[
                  { label: '观沧海 (gch)', q: 'gch' },
                  { label: '三峡 (sx)', q: 'sx' },
                  { label: '陋室铭 (lsm)', q: 'lsm' },
                  { label: '爱莲说 (als)', q: 'als' },
                  { label: '出师表 (csb)', q: 'csb' },
                  { label: '岳阳楼记 (yylj)', q: 'yylj' },
                  { label: '醉翁亭记 (zwtj)', q: 'zwtj' },
                  { label: '水调歌头 (sdgt)', q: 'sdgt' },
                  { label: '桃花源记 (thyj)', q: 'thyj' },
                ].map((tag) => (
                  <button
                    key={tag.q}
                    type="button"
                    onClick={() => {
                      setSearchQuery(tag.q);
                      setShowSearchResults(true);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-[#FAF4EA] hover:bg-[#F3E7D5] text-[#7C3022] border border-[#E8DEC9] cursor-pointer shrink-0 font-bold"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* 2. 重点字词配置区 OR 篇目切换与微调编辑区 */}
        {sheetFormat === 'zici_choice' ? (
          <ZiciChoiceControls
            sheetTitle={sheetTitle}
            onSheetTitleChange={setSheetTitle}
            selectedWords={ziciSelectedWords}
            onAddWord={(w) =>
              setZiciSelectedWords((prev) => (prev.includes(w) ? prev : [...prev, w]))
            }
            onRemoveWord={(w) =>
              setZiciSelectedWords((prev) => prev.filter((item) => item !== w))
            }
            onMoveWord={(idx, dir) =>
              setZiciSelectedWords((prev) => {
                const targetIdx = idx + dir;
                if (targetIdx < 0 || targetIdx >= prev.length) return prev;
                const next = [...prev];
                [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
                return next;
              })
            }
            onClearWords={() => setZiciSelectedWords([])}
            questionsPerWord={ziciQuestionsPerWord}
            onQuestionsPerWordChange={(c) =>
              setZiciQuestionsPerWord(Math.max(1, Math.min(20, c)))
            }
            shuffleOptions={ziciShuffleOptions}
            onToggleShuffleOptions={() => setZiciShuffleOptions((prev) => !prev)}
            onReshuffleSeed={() => setZiciShuffleSeed((prev) => prev + 1)}
            showAnswers={ziciShowAnswers}
            onToggleShowAnswers={() => setZiciShowAnswers((prev) => !prev)}
            hasScopeFilter={ziciScopedGrade !== 'all' || ziciScopedVolume !== 'all'}
            onlyScopedScope={ziciOnlyScopedScope}
            onToggleOnlyScopedScope={() => setZiciOnlyScopedScope((prev) => !prev)}
            totalQuestions={ziciQuestions.length}
          />
        ) : (
          entries.length > 0 && currentEntry && (
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4 no-print">
            {/* 试卷大标题设置与篇目选项卡 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFE8DD] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#3B2F23] shrink-0">试卷大标题:</span>
                <input
                  type="text"
                  value={sheetTitle}
                  onChange={(e) => setSheetTitle(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#DDD0BC] font-serif font-bold text-sm text-black bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-red-600 w-72 sm:w-96"
                />
              </div>

              {/* 篇目选项卡按钮 */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {entries.map((ent, idx) => (
                  <button
                    key={ent.id}
                    type="button"
                    onClick={() => setActiveEntryIndex(idx)}
                    className={`px-3 py-1 rounded-xl text-xs sm:text-sm font-serif font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      activeEntryIndex === idx
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-[#FAF6EC] text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                    }`}
                  >
                    <span>{idx + 1}.</span>
                    <span>《{ent.title}》</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 当前选中篇目的微调配置 (篇名、朝代、作者) */}
            <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#EADCC8] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE0D0] pb-2.5">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bold text-sm text-red-700">
                    第 {activeEntryIndex + 1} 篇微调
                  </span>

                  <div className="flex items-center gap-1">
                    <label className="text-xs font-bold text-[#5A4B3C]">篇名:</label>
                    <input
                      type="text"
                      value={currentEntry.title}
                      onChange={(e) => handleUpdateCurrentEntry('title', e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-[#DDD0BC] text-xs font-bold bg-white w-32"
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <label className="text-xs font-bold text-[#5A4B3C]">朝代:</label>
                    <input
                      type="text"
                      value={currentEntry.dynasty}
                      onChange={(e) => handleUpdateCurrentEntry('dynasty', e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-[#DDD0BC] text-xs font-bold bg-white w-24"
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <label className="text-xs font-bold text-[#5A4B3C]">作者:</label>
                    <input
                      type="text"
                      value={currentEntry.author}
                      onChange={(e) => handleUpdateCurrentEntry('author', e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-[#DDD0BC] text-xs font-bold bg-white w-28"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {sheetFormat === 'fill_blank' ? (
                    /* 句式挖空快捷策略切换与诗句乱序控制 */
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#DDD0BC] text-xs">
                        <span className="text-[10px] text-neutral-500 font-bold px-1">挖空策略:</span>
                        <button
                          type="button"
                          onClick={() => handleApplyBlankMode('alternate')}
                          className="px-2 py-0.5 rounded text-[11px] font-bold hover:bg-neutral-100 text-neutral-700 cursor-pointer"
                        >
                          交替挖空
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyBlankMode('allBack')}
                          className="px-2 py-0.5 rounded text-[11px] font-bold hover:bg-neutral-100 text-neutral-700 cursor-pointer"
                        >
                          全挖后句
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyBlankMode('allFront')}
                          className="px-2 py-0.5 rounded text-[11px] font-bold hover:bg-neutral-100 text-neutral-700 cursor-pointer"
                        >
                          全挖前句
                        </button>
                      </div>

                      {/* 诗句乱序打乱与恢复顺序 */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#DDD0BC] text-xs">
                        <button
                          type="button"
                          onClick={handleShuffleCurrentPoemPairs}
                          className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FAF1F0] hover:bg-[#F3E2E0] text-[#963826] border border-[#ECCDC7] cursor-pointer flex items-center gap-1"
                          title="随机打乱当前古诗上下句出现顺序"
                        >
                          <Shuffle className="w-3 h-3" />
                          <span>重新打乱</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleRestoreCurrentPoemPairs}
                          className="px-2.5 py-0.5 rounded text-[11px] font-bold hover:bg-neutral-100 text-neutral-600 cursor-pointer flex items-center gap-1"
                          title="恢复当前诗篇的原始阅读顺序"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>原诗顺序</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* 两列译文默写加题按钮 */
                    <button
                      type="button"
                      onClick={handleAddTranslationItem}
                      className="px-3 py-1.5 rounded-lg bg-black text-white hover:bg-neutral-800 text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>加一译文题</span>
                    </button>
                  )}

                  {sheetFormat === 'fill_blank' && (
                    <button
                      type="button"
                      onClick={handleAddPair}
                      className="px-3 py-1.5 rounded-lg bg-black text-white hover:bg-neutral-800 text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>加一挖空题</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDeleteEntry(activeEntryIndex)}
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="删除该篇目"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 区分列表类型编辑 */}
              {sheetFormat === 'translation_twocol' ? (
                /* 两列译文默写编辑列表 */
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {(currentEntry.translationItems || []).map((tItem, tIdx) => {
                    const estimated = estimateTranslationLines(tItem.translation);
                    const currentLines = tItem.overrideLines && tItem.overrideLines > 0 ? tItem.overrideLines : estimated;

                    return (
                      <div
                        key={tItem.id}
                        className="p-3 rounded-lg bg-white border border-[#DDD0BC] text-xs space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-red-800 font-mono">
                            ({tIdx + 1}) 原文句子：
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-neutral-500 font-bold bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200">
                              译文长 {tItem.translation.length} 字 · 预估提供 <strong className="text-red-700">{estimated}</strong> 行空格
                            </span>
                            <select
                              value={tItem.overrideLines || 0}
                              onChange={(e) =>
                                handleUpdateTranslationItem(tIdx, 'overrideLines', parseInt(e.target.value, 10))
                              }
                              className="px-1.5 py-0.5 border border-[#DDD0BC] rounded font-bold text-[11px] bg-white cursor-pointer"
                              title="手动设定划线行数"
                            >
                              <option value={0}>自动计算 ({estimated}行)</option>
                              <option value={1}>强制 1 行</option>
                              <option value={2}>强制 2 行</option>
                              <option value={3}>强制 3 行</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteTranslationItem(tIdx)}
                              className="p-1 text-neutral-300 hover:text-rose-600 cursor-pointer"
                              title="删除这题"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <input
                          type="text"
                          value={tItem.original}
                          onChange={(e) => handleUpdateTranslationItem(tIdx, 'original', e.target.value)}
                          placeholder="请输入文言文或古诗原句..."
                          className="w-full px-2.5 py-1.5 rounded border border-[#DDD0BC] font-serif font-bold text-xs bg-[#FAF9F5]"
                        />

                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#8A5A2B] shrink-0">对应白话译文:</span>
                          <input
                            type="text"
                            value={tItem.translation}
                            onChange={(e) => handleUpdateTranslationItem(tIdx, 'translation', e.target.value)}
                            placeholder="请输入白话译文（系统将根据译文字数自动计算真实手写所需的空格行数）..."
                            className="w-full px-2.5 py-1.5 rounded border border-[#DDD0BC] font-sans text-xs bg-white"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* 句式挖空编辑列表 */
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {currentEntry.pairs.map((pair, pIdx) => (
                    <div
                      key={pair.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-white border border-[#DDD0BC] text-xs"
                    >
                      <span className="w-6 text-center font-bold text-neutral-400">
                        ({pIdx + 1})
                      </span>

                      <div className="flex-1 flex items-center gap-1">
                        <input
                          type="text"
                          value={pair.frontText}
                          onChange={(e) => handleUpdatePairText(pIdx, 'frontText', e.target.value)}
                          placeholder="前半句（留空则生成填空横线）"
                          className={`w-full px-2 py-1.5 rounded border text-xs font-serif font-bold ${
                            !pair.frontText ? 'bg-amber-50 border-amber-300' : 'bg-white border-[#DDD0BC]'
                          }`}
                        />
                      </div>

                      <span className="font-bold text-neutral-400">，</span>

                      <div className="flex-1 flex items-center gap-1">
                        <input
                          type="text"
                          value={pair.backText}
                          onChange={(e) => handleUpdatePairText(pIdx, 'backText', e.target.value)}
                          placeholder="后半句（留空则生成填空横线）"
                          className={`w-full px-2 py-1.5 rounded border text-xs font-serif font-bold ${
                            !pair.backText ? 'bg-amber-50 border-amber-300' : 'bg-white border-[#DDD0BC]'
                          }`}
                        />
                      </div>

                      <select
                        value={pair.punctuation}
                        onChange={(e) => handleUpdatePairText(pIdx, 'punctuation', e.target.value)}
                        className="p-1 rounded border border-[#DDD0BC] font-serif font-bold bg-white text-xs cursor-pointer"
                      >
                        <option value="。">。</option>
                        <option value="？">？</option>
                        <option value="！">！</option>
                        <option value="；">；</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeletePair(pIdx)}
                        className="p-1 text-neutral-300 hover:text-rose-600 cursor-pointer"
                        title="删除这行"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          )
        )}

        {/* 3. 试卷预览区与打印格式 (标准 A4 白底黑字、黑边框，满1张自动开第2张，绝不挤压紧凑) */}
        <div className="bg-[#EBE7DF] p-3 sm:p-6 rounded-2xl border border-[#D8CEBF] flex flex-col items-center gap-8 overflow-x-auto w-full print-page-wrapper">
          {sheetFormat === 'zici_choice' ? (
            <ZiciChoicePaperPages
              pages={paginatedZiciPages}
              sheetTitle={sheetTitle}
              density={resolvedDensity}
              showAnswers={ziciShowAnswers}
              registerPageRef={(pageIdx, el) => {
                pageRefs.current[pageIdx] = el;
                if (pageIdx === 0) paperRef.current = el;
              }}
            />
          ) : entries.length === 0 ? (
            <div
              ref={paperRef}
              data-dictation-paper="true"
              style={{ colorScheme: 'light', forcedColorAdjust: 'none', backgroundColor: '#ffffff', color: '#000000' }}
              className="print-paper bg-white text-black border-2 border-black p-8 sm:p-10 w-[800px] min-h-[1130px] flex flex-col justify-between shadow-2xl shrink-0 font-serif select-text"
            >
              <div className="py-24 text-center text-neutral-400 font-serif font-bold text-base space-y-2">
                <p>暂无添加默写篇目</p>
                <p className="text-xs font-normal">请在上方搜索栏输入篇名、作者或拼音首字母（如 gch / sx / lsm）选用古诗文</p>
              </div>
            </div>
          ) : sheetFormat === 'fill_blank' ? (
            paginatedFillBlankPages.map((pageEntries, pageIdx) => {
              const totalPages = paginatedFillBlankPages.length;
              return (
                <div key={pageIdx} className="flex flex-col items-center gap-2 w-full max-w-[800px]">
                  {/* 页面指示器 (预览时可见，打印时隐藏) */}
                  <div className="flex items-center justify-between w-full px-2 text-xs font-sans font-bold text-[#736353] no-print">
                    <div className="flex items-center gap-2">
                      <span className="bg-white/95 px-3 py-1 rounded-full border border-[#DDD0BC] shadow-2xs">
                        第 {pageIdx + 1} 页 / 共 {totalPages} 页
                      </span>
                      {pageIdx > 0 && (
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          已开辟第 {pageIdx + 1} 张A4纸 · 排版舒展
                        </span>
                      )}
                    </div>
                    <span className="text-neutral-400 font-mono">标准 A4 规格 (210mm × 297mm)</span>
                  </div>

                  <div
                    ref={(el) => {
                      pageRefs.current[pageIdx] = el;
                      if (pageIdx === 0) paperRef.current = el;
                    }}
                    data-dictation-paper="true"
                    style={{ colorScheme: 'light', forcedColorAdjust: 'none', backgroundColor: '#ffffff', color: '#000000' }}
                    className="print-paper bg-white text-black border-2 border-black p-8 sm:p-10 w-[800px] min-h-[1130px] flex flex-col justify-between shadow-2xl shrink-0 font-serif select-text"
                  >
                    {/* 试卷标头 */}
                    {pageIdx === 0 ? (
                      <div className="border-b-2 border-black pb-3 space-y-3 text-center">
                        <h2 className="text-2xl font-black tracking-widest text-black">
                          {sheetTitle}
                        </h2>
                        <div className="flex items-center justify-between text-sm font-sans pt-1 px-4">
                          <span>考前必背 · 限时默写过关</span>
                          <div className="flex items-center gap-6 font-mono font-bold">
                            <span>姓名：__________</span>
                            <span>班级：__________</span>
                            <span>得分：__________</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border-b-2 border-black pb-2.5 text-center">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-black tracking-wider text-black">
                            {sheetTitle} <span className="text-sm font-sans font-bold text-neutral-600">(续·第 {pageIdx + 1} 页)</span>
                          </h3>
                          <div className="flex items-center gap-6 text-sm font-sans font-mono font-bold">
                            <span>姓名：__________</span>
                            <span>班级：__________</span>
                            <span>得分：__________</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs font-sans text-neutral-600 pt-1">
                          <span>考前必背 · 限时默写过关</span>
                          <span>接上页内容</span>
                        </div>
                      </div>
                    )}

                    {/* 篇目内容：flex-1 flex flex-col justify-between 确保垂直撑满整页，绝不留空 */}
                    <div className="pt-3 flex-1 flex flex-col justify-between min-h-[860px]">
                      <div className="space-y-6">
                        {pageEntries.map((entry, eIdx) => {
                          const chineseNums = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
                          const globalEntryIdx = entries.findIndex((e) => e.id === entry.id);
                          const numLabel = chineseNums[globalEntryIdx >= 0 ? globalEntryIdx : eIdx] || String((globalEntryIdx >= 0 ? globalEntryIdx : eIdx) + 1);

                          return (
                            <div key={entry.id} className="space-y-3">
                              <div className="flex items-baseline gap-2 font-bold text-base border-b border-black/40 pb-1">
                                <span>{numLabel}、</span>
                                <span>《{entry.title}》</span>
                                {(entry.dynasty || entry.author) && (
                                  <span className="text-xs text-black font-sans font-normal">
                                    [{entry.dynasty}] {entry.author}
                                  </span>
                                )}
                              </div>

                              <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-1">
                                {entry.pairs.map((pair, pIdx) => {
                                  const isFrontBlank = !pair.frontText.trim();
                                  const isBackBlank = !pair.backText.trim();

                                  return (
                                    <div
                                      key={pair.id}
                                      className={`flex items-baseline ${densityConfig.fillBlankText} tracking-wider font-serif`}
                                    >
                                      <span className="text-xs font-mono font-bold mr-1.5 shrink-0">
                                        ({pIdx + 1})
                                      </span>

                                      {/* 前句 */}
                                      {isFrontBlank ? (
                                        <span className="inline-block border-b border-black min-w-[140px] mx-1 text-center" />
                                      ) : (
                                        <span>{pair.frontText}</span>
                                      )}

                                      <span>，</span>

                                      {/* 后句 */}
                                      {isBackBlank ? (
                                        <span className="inline-block border-b border-black min-w-[140px] mx-1 text-center" />
                                      ) : (
                                        <span>{pair.backText}</span>
                                      )}

                                      <span>{pair.punctuation || '。'}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* 绝不留空：当古诗文句对较少（如单篇或尾页）时，底部自动填充考试级名句纠错与强化巩固专区 */}
                      {(() => {
                        const pageTotalPairs = pageEntries.reduce((acc, e) => acc + (e.pairs?.length || 0), 0);
                        if (pageTotalPairs >= 20) return null;
                        const fillerRows = Math.max(4, Math.min(10, Math.floor((22 - pageTotalPairs) * 0.9)));
                        return (
                          <div className="mt-auto pt-5 border-t-2 border-black/80 space-y-3">
                            <div className="flex items-center justify-between text-xs font-sans font-bold text-black border-b border-black pb-1">
                              <span>【初中必背古诗文名句默写纠错与强化巩固专区】</span>
                              <span className="font-mono text-[10px] text-neutral-600">易错字形订正 · 通假字·生僻字识记批注</span>
                            </div>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-3 pt-1">
                              {Array.from({ length: fillerRows }).map((_, fIdx) => (
                                <div key={fIdx} className="flex items-end gap-2 text-xs font-mono text-neutral-600">
                                  <span className="shrink-0 font-bold">({fIdx + 1}) 错句订正:</span>
                                  <div className="flex-1 border-b border-dashed border-black h-5" />
                                  <span className="shrink-0 font-bold">易错字:</span>
                                  <div className="w-16 border-b border-black h-5" />
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* 页底 */}
                    <div className="border-t border-black pt-3 mt-6 flex items-center justify-between text-xs text-black font-mono font-bold">
                      <span>初中语文核心古诗文名句名篇默写测试卷</span>
                      <span>
                        第 {pageIdx + 1} 页 / 共 {totalPages} 页 · 满分 100 分
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            /* 原文译文 (translation_twocol) 与 背诵译文 (recitation_twocol) 多页独立渲染 */
            paginatedTranslationPages.map((pageItems, pageIdx) => {
              const totalPages = paginatedTranslationPages.length;
              const pageHalf = Math.ceil(pageItems.length / 2);
              const col1 = pageItems.slice(0, pageHalf);
              const col2 = pageItems.slice(pageHalf);

              return (
                <div key={pageIdx} className="flex flex-col items-center gap-2 w-full max-w-[800px]">
                  {/* 页面指示器 (预览时可见，打印时隐藏) */}
                  <div className="flex items-center justify-between w-full px-2 text-xs font-sans font-bold text-[#736353] no-print">
                    <div className="flex items-center gap-2">
                      <span className="bg-white/95 px-3 py-1 rounded-full border border-[#DDD0BC] shadow-2xs">
                        第 {pageIdx + 1} 页 / 共 {totalPages} 页
                      </span>
                      {pageIdx > 0 && (
                        <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                          已开辟第 {pageIdx + 1} 张A4纸 · 保持舒适字号不拥挤
                        </span>
                      )}
                    </div>
                    <span className="text-neutral-400 font-mono">标准 A4 规格 (210mm × 297mm)</span>
                  </div>

                  <div
                    ref={(el) => {
                      pageRefs.current[pageIdx] = el;
                      if (pageIdx === 0) paperRef.current = el;
                    }}
                    data-dictation-paper="true"
                    style={{ colorScheme: 'light', forcedColorAdjust: 'none', backgroundColor: '#ffffff', color: '#000000' }}
                    className="print-paper bg-white text-black border-2 border-black p-8 sm:p-10 w-[800px] min-h-[1130px] flex flex-col justify-between shadow-2xl shrink-0 font-serif select-text"
                  >
                    {/* 试卷标头 */}
                    {pageIdx === 0 ? (
                      <div className="border-b-2 border-black pb-3 space-y-2 text-center">
                        <h2 className="text-2xl font-black tracking-widest text-black">
                          {sheetTitle}
                        </h2>
                        <div className="flex items-center justify-between text-sm font-sans pt-1 px-4">
                          <span className="font-bold">
                            {sheetFormat === 'recitation_twocol'
                              ? '两列原文译文对照 · 考前精研与名句背诵'
                              : '两列译文默写 · 考前必背名句全过关'}
                          </span>
                          <div className="flex items-center gap-6 font-mono font-bold">
                            <span>姓名：__________</span>
                            <span>班级：__________</span>
                            {sheetFormat === 'translation_twocol' && <span>得分：__________</span>}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border-b-2 border-black pb-2.5 text-center">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-black tracking-wider text-black">
                            {sheetTitle} <span className="text-sm font-sans font-bold text-neutral-600">(续·第 {pageIdx + 1} 页)</span>
                          </h3>
                          <div className="flex items-center gap-6 text-sm font-sans font-mono font-bold">
                            <span>姓名：__________</span>
                            <span>班级：__________</span>
                            {sheetFormat === 'translation_twocol' && <span>得分：__________</span>}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs font-sans text-neutral-600 pt-1">
                          <span>
                            {sheetFormat === 'recitation_twocol'
                              ? '两列原文译文对照 · 考前精研与名句背诵'
                              : '两列译文默写 · 考前必背名句全过关'}
                          </span>
                          <span>接上页内容</span>
                        </div>
                      </div>
                    )}

                    {/* 核心两列结构 + 中间长黑竖线：垂直铺满整页 */}
                    <div className="relative pt-2 flex-1 flex flex-col justify-between min-h-[860px]">
                      {/* 中间贯穿顶底的长竖线 */}
                      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-black pointer-events-none" />

                      <div className="grid grid-cols-2 gap-x-8 items-stretch flex-1 min-h-[860px]">
                        {/* 左列：flex-col 撑满高度，题目少时底部自动填充纠错强化区 */}
                        <div className="flex flex-col justify-between h-full min-h-[860px] pr-3">
                          <div className={densityConfig.colSpace}>
                            {col1.map((item) => (
                              <div
                                key={item.id}
                                className={
                                  sheetFormat === 'recitation_twocol'
                                    ? `${densityConfig.itemSpace} border-b border-dashed border-neutral-300`
                                    : densityConfig.itemSpace
                                }
                              >
                                {/* 句子原文 */}
                                <div className={`font-serif ${densityConfig.origText} text-black break-words`}>
                                  <span className="font-mono font-bold mr-1">({item.globalIndex + 1})</span>
                                  <span>{item.original}</span>
                                </div>

                                {sheetFormat === 'recitation_twocol' ? (
                                  <div className={`font-sans ${densityConfig.transText} text-neutral-800 pl-3.5`}>
                                    <span className="font-bold text-[#8C2E22] mr-1">【译】</span>
                                    <span>{item.translation}</span>
                                  </div>
                                ) : (
                                  /* 译文填空划线 */
                                  <div className={densityConfig.lineSpace}>
                                    {Array.from({ length: item.lines }).map((_, lIdx) => (
                                      <div
                                        key={lIdx}
                                        className={`w-full border-b border-black ${densityConfig.lineHeight}`}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* 铺满下半部：绝不留空，根据题量动态铺满纠错与强化专区 */}
                          {col1.length < 13 && (
                            <div className="mt-auto pt-4 border-t-2 border-black/80 space-y-2">
                              <div className="flex items-center justify-between text-xs font-sans font-bold text-black border-b border-black pb-1">
                                <span>
                                  {sheetFormat === 'recitation_twocol'
                                    ? '【必背名句识记技巧与考点强化专栏】'
                                    : '【名句默写纠错与字形强化专区】'}
                                </span>
                                <span className="font-mono text-[10px] text-neutral-600">
                                  {sheetFormat === 'recitation_twocol' ? '背诵自查 · 考点速记' : '订正错字 · 强化笔画'}
                                </span>
                              </div>
                              <div className="space-y-2.5">
                                {Array.from({ length: Math.max(3, 11 - col1.length) }).map((_, fIdx) => (
                                  <div key={fIdx} className="flex items-end gap-2 text-xs font-mono text-neutral-600">
                                    <span className="shrink-0 font-bold">({fIdx + 1}) {sheetFormat === 'recitation_twocol' ? '重点句子:' : '错题原句:'}</span>
                                    <div className="flex-1 border-b border-dashed border-black h-5" />
                                    <span className="shrink-0 font-bold">{sheetFormat === 'recitation_twocol' ? '背诵批注:' : '订正:'}</span>
                                    <div className="w-20 border-b border-black h-5" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* 右列：flex-col 撑满高度，题目少时底部自动填充实词虚词考点批注栏 */}
                        <div className="flex flex-col justify-between h-full min-h-[860px] pl-3">
                          <div className={densityConfig.colSpace}>
                            {col2.map((item) => (
                              <div
                                key={item.id}
                                className={
                                  sheetFormat === 'recitation_twocol'
                                    ? `${densityConfig.itemSpace} border-b border-dashed border-neutral-300`
                                    : densityConfig.itemSpace
                                }
                              >
                                {/* 句子原文 */}
                                <div className={`font-serif ${densityConfig.origText} text-black break-words`}>
                                  <span className="font-mono font-bold mr-1">({item.globalIndex + 1})</span>
                                  <span>{item.original}</span>
                                </div>

                                {sheetFormat === 'recitation_twocol' ? (
                                  <div className={`font-sans ${densityConfig.transText} text-neutral-800 pl-3.5`}>
                                    <span className="font-bold text-[#8C2E22] mr-1">【译】</span>
                                    <span>{item.translation}</span>
                                  </div>
                                ) : (
                                  /* 译文填空划线 */
                                  <div className={densityConfig.lineSpace}>
                                    {Array.from({ length: item.lines }).map((_, lIdx) => (
                                      <div
                                        key={lIdx}
                                        className={`w-full border-b border-black ${densityConfig.lineHeight}`}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* 铺满下半部：绝不留空，根据题量动态铺满实词虚词解析与批注栏 */}
                          {col2.length < 13 && (
                            <div className="mt-auto pt-4 border-t-2 border-black/80 space-y-2">
                              <div className="flex items-center justify-between text-xs font-sans font-bold text-black border-b border-black pb-1">
                                <span>
                                  {sheetFormat === 'recitation_twocol'
                                    ? '【文言重点实词·词类活用·古今异义批注栏】'
                                    : '【重点实词虚词解析与考点批注栏】'}
                                </span>
                                <span className="font-mono text-[10px] text-neutral-600">重点词义 · 自测速记</span>
                              </div>
                              <div className="space-y-2.5">
                                {Array.from({ length: Math.max(3, 11 - col2.length) }).map((_, fIdx) => (
                                  <div key={fIdx} className="flex items-end gap-2 text-xs font-mono text-neutral-600">
                                    <span className="shrink-0 font-bold">[{fIdx + 1}] 核心字词:</span>
                                    <div className="w-16 border-b border-black h-5" />
                                    <span className="shrink-0 font-bold">释义/考点:</span>
                                    <div className="flex-1 border-b border-dashed border-black h-5" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 试卷底部 */}
                    <div className="border-t border-black pt-3 mt-6 flex items-center justify-between text-xs text-black font-mono font-bold">
                      <span>
                        {sheetFormat === 'recitation_twocol'
                          ? '初中语文核心古诗文名句名篇对照背诵表'
                          : '初中语文核心古诗文名句名篇默写测试卷'}
                      </span>
                      <span>
                        {fontDensity === 'auto' ? `单页智能适配(${densityConfig.label}) · ` : `${densityConfig.label} · `}
                        第 {pageIdx + 1} 页 / 共 {totalPages} 页
                        {sheetFormat === 'translation_twocol' && ' · 满分 100 分'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
};

export default ChineseDictationSheet;
