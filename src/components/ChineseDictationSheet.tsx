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
  Download
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { ANCIENT_POEMS } from '../data/ancientPoemsData';
import { DEFAULT_ARTICLES } from '../data/defaultArticles';
import { POEM_KEY_SENTENCES_MAP } from '../data/poemKeySentencesData';
import { getArticleKeySentences } from '../data/keySentencesData';
import { matchesPinyinOrText, getPinyinInitials } from '../utils/pinyinUtils';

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
  initialItem?: {
    type: 'poem' | 'wenyan';
    mode?: 'translation' | 'fill_blank';
    data: any;
  } | null;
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

// 统一标准：将古诗单行分割为前后半句
function splitPoemLineToPair(line: string, index: number): DictationLinePair {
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

  return {
    id: `pair_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 6)}`,
    frontText: index % 2 === 0 ? front : '',
    backText: index % 2 === 0 ? '' : back,
    punctuation: punct,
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
  // 默写表版面模式：'translation_twocol' (两列译文默写表，重点背诵直达默认) | 'fill_blank' (句式挖空默写表)
  const [sheetFormat, setSheetFormat] = useState<'translation_twocol' | 'fill_blank'>(() => {
    if (initialItem && (initialItem.mode === 'translation' || initialItem.type === 'wenyan')) {
      return 'translation_twocol';
    }
    return 'translation_twocol';
  });

  // 试卷大标题
  const [sheetTitle, setSheetTitle] = useState('中考语文 古诗文重点名句译文默写测试卷');

  // 用于导出高清 PNG 图片的 ref 与状态
  const paperRef = useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  // 统一的已选默写篇目列表
  const [entries, setEntries] = useState<DictationEntry[]>([]);
  // 当前处于编辑状态的篇目索引
  const [activeEntryIndex, setActiveEntryIndex] = useState<number>(0);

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
      pairs = dbItem.rawLines.map((line, idx) => splitPoemLineToPair(line, idx));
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

  // 响应来自古诗研习或文言文背诵/阅读页面的直接跳转导入请求
  useEffect(() => {
    if (!initialItem) return;

    if (initialItem.type === 'poem' && initialItem.data) {
      const p = initialItem.data;
      const pairs = (p.lines || []).map((line: string, idx: number) => splitPoemLineToPair(line, idx));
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
      setSheetFormat('translation_twocol');
      setSheetTitle(`《${p.title}》 中考重点名句译文默写过关表`);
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
      setSheetFormat('translation_twocol');
      setSheetTitle(`《${art.title}》 文言文重点名句译文默写测试卷`);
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

  // 导出 4K/300DPI 极清 PNG 图片供用户下载
  const handleExportImage = async () => {
    if (!paperRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(paperRef.current, {
        quality: 0.98,
        pixelRatio: 3,
        backgroundColor: '#ffffff',
        cacheBust: true,
      });
      const link = document.createElement('a');
      const safeTitle = (sheetTitle || '古诗文默写测试卷').trim().replace(/[\\/:*?"<>|]/g, '_');
      link.download = `${safeTitle}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Failed to export image:', err);
      alert('导出高清图片失败，请重试');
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

  // 将全部译文默写题均匀平分成左列 (Col 1) 与 右列 (Col 2)
  const translationHalf = Math.ceil(allFlatTranslationItems.length / 2);
  const col1TranslationItems = allFlatTranslationItems.slice(0, translationHalf);
  const col2TranslationItems = allFlatTranslationItems.slice(translationHalf);

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] flex flex-col font-serif select-none pb-12">
      <style>{`
        @media print {
          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
          .print-paper {
            box-shadow: none !important;
            border: 2px solid black !important;
            margin: 0 auto !important;
            padding: 20mm 16mm !important;
            width: 100% !important;
            page-break-after: always !important;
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
              disabled={entries.length === 0}
              className="px-3 py-2 rounded-xl bg-white hover:bg-[#F3ECE0] text-[#4A3B2C] border border-[#DDD0BC] text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-40"
              title="使用系统打印"
            >
              <Printer className="w-4 h-4 text-[#7C2D12]" />
              <span className="hidden sm:inline">打印</span>
            </button>
            <button
              type="button"
              onClick={handleExportImage}
              disabled={entries.length === 0 || isExporting}
              className="px-4 py-2 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-40 transition-all"
              title="直接生成最清晰的原图高清图供用户下载"
            >
              <Download className="w-4 h-4 text-emerald-300" />
              <span>{isExporting ? '生成高清图...' : '导出图片'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 主体操作区 */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-5 space-y-6 flex-1">
        {/* 1. 篇目搜索栏与格式选择器 */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4 no-print">
          
          {/* 版面格式直观切换按键（两列译文默写表 vs 句式挖空默写表） */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF6EC] p-3 rounded-xl border border-[#E8DEC9]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A33526]" />
              <span className="text-xs sm:text-sm font-bold text-[#3B2F23]">试卷默写排版格式：</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSheetFormat('translation_twocol');
                  setSheetTitle('中考语文 古诗文重点名句译文默写测试卷');
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sheetFormat === 'translation_twocol'
                    ? 'bg-[#A33526] text-white shadow-xs scale-102 font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>两列译文默写表 (重点背诵直达)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSheetFormat('fill_blank');
                  setSheetTitle('中考语文 古诗文必背名句默写过关测试');
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  sheetFormat === 'fill_blank'
                    ? 'bg-[#A33526] text-white shadow-xs scale-102 font-bold'
                    : 'bg-white text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                }`}
              >
                <Underline className="w-3.5 h-3.5" />
                <span>句式挖空默写表</span>
              </button>
            </div>
          </div>

          {/* 篇目检索输入框 */}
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
        </div>

        {/* 2. 篇目切换与微调编辑区 */}
        {entries.length > 0 && currentEntry && (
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
                    /* 句式挖空快捷策略切换 */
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
        )}

        {/* 3. 试卷预览区与打印格式 (标准 A4 白底黑字、黑边框，固定 800px 宽度保证手机/竖屏/电脑/导出图片 100% 格式无缝一致) */}
        <div className="bg-[#EBE7DF] p-3 sm:p-6 rounded-2xl border border-[#D8CEBF] flex justify-center overflow-x-auto w-full">
          <div
            ref={paperRef}
            className="print-paper bg-white text-black border-2 border-black p-8 sm:p-10 w-[800px] min-h-[1130px] flex flex-col justify-between shadow-2xl shrink-0 font-serif select-text"
          >
            {entries.length === 0 ? (
              <div className="py-24 text-center text-neutral-400 font-serif font-bold text-base space-y-2">
                <p>暂无添加默写篇目</p>
                <p className="text-xs font-normal">请在上方搜索栏输入篇名、作者或拼音首字母（如 gch / sx / lsm）选用古诗文</p>
              </div>
            ) : sheetFormat === 'translation_twocol' ? (
              /* ==================== 格式一：两列译文默写表 (重点背诵直达格式) ==================== */
              <div className="space-y-5">
                {/* 试卷标头 */}
                <div className="border-b-2 border-black pb-3 space-y-2 text-center">
                  <h2 className="text-2xl font-black tracking-widest text-black">
                    {sheetTitle}
                  </h2>
                  <div className="flex items-center justify-between text-sm font-sans pt-1 px-4">
                    <span className="font-bold">两列译文默写 · 考前必背名句全过关</span>
                    <div className="flex items-center gap-6 font-mono font-bold">
                      <span>姓名：__________</span>
                      <span>班级：__________</span>
                      <span>得分：__________</span>
                    </div>
                  </div>
                </div>

                {/* 核心两列结构 + 中间一条很长的黑竖线默认 */}
                <div className="relative pt-2 min-h-[820px]">
                  {/* 中间贯穿顶底的长竖线 */}
                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-black pointer-events-none" />

                  <div className="grid grid-cols-2 gap-x-8 items-start">
                    {/* 左列 Column 1 */}
                    <div className="space-y-4 pr-3">
                      {col1TranslationItems.map((item) => (
                        <div key={item.id} className="space-y-1.5">
                          {/* 句子原文 */}
                          <div className="font-serif font-bold text-sm leading-snug text-black break-words">
                            <span className="font-mono font-bold mr-1">({item.globalIndex + 1})</span>
                            <span>{item.original}</span>
                          </div>

                          {/* 译文填空划线 (按手写预估行数 1 行或 2 行换行展示) */}
                          <div className="space-y-2 pt-0.5">
                            {Array.from({ length: item.lines }).map((_, lIdx) => (
                              <div
                                key={lIdx}
                                className="w-full border-b border-black min-h-[22px]"
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 右列 Column 2 */}
                    <div className="space-y-4 pl-3">
                      {col2TranslationItems.map((item) => (
                        <div key={item.id} className="space-y-1.5">
                          {/* 句子原文 */}
                          <div className="font-serif font-bold text-sm leading-snug text-black break-words">
                            <span className="font-mono font-bold mr-1">({item.globalIndex + 1})</span>
                            <span>{item.original}</span>
                          </div>

                          {/* 译文填空划线 (按手写预估行数 1 行或 2 行换行展示) */}
                          <div className="space-y-2 pt-0.5">
                            {Array.from({ length: item.lines }).map((_, lIdx) => (
                              <div
                                key={lIdx}
                                className="w-full border-b border-black min-h-[22px]"
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* ==================== 格式二：句式挖空默写表 (原经典模式) ==================== */
              <div className="space-y-6">
                {/* 试卷标头 */}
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

                {/* 所有篇目内容按序号整洁合并排版 */}
                <div className="space-y-6">
                  {entries.map((entry, eIdx) => {
                    const chineseNums = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
                    const numLabel = chineseNums[eIdx] || String(eIdx + 1);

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
                                className="flex items-baseline text-sm leading-relaxed tracking-wider font-serif"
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
              </div>
            )}

            {/* 试卷底部 */}
            <div className="border-t border-black pt-3 mt-8 flex items-center justify-between text-xs text-black font-mono font-bold">
              <span>初中语文核心古诗文名句名篇默写测试卷</span>
              <span>第 1 页 · 满分 100 分</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChineseDictationSheet;
