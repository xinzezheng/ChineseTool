import React, { useState, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Download,
  Plus,
  Trash2,
  FileSpreadsheet,
  BookOpen
} from 'lucide-react';
import { COMPREHENSIVE_CORE_VOCAB } from '../data/comprehensiveCoreVocab';
import { EXPANDED_VOCAB_DB } from '../data/expandedVocab';
import { BUILTIN_ENGLISH_DICTIONARY } from '../data/englishDictionary';
import { RAW_UNIT_WORDS } from '../data/unitWordsData';
import { EnglishWordSelector } from './EnglishWordSelector';
import { WordEntry } from '../data/juniorEnglishVocabData';

export interface DictationItem {
  id: string;
  word: string;
  pos: string;
  meaning: string;
}

export type DictationMode =
  | 'en_to_zh' // 看英文写中文（图二标准）
  | 'zh_to_en' // 看中文写英文
  | 'all_filled' // 完整答案核对表
  | 'blank'; // 全空默写纸

// 初始默认提供 6 个空白位
const createInitialEmptyItems = (): DictationItem[] => {
  return Array.from({ length: 6 }).map((_, i) => ({
    id: `item_${Date.now()}_${i}`,
    word: '',
    pos: '',
    meaning: '',
  }));
};

// 常见英文单词词缀与后缀的词性智能识别启发式算法
function inferPosFromSuffix(word: string): string {
  const w = word.trim().toLowerCase();
  if (w.includes(' ')) return '短语';
  if (w.endsWith('tion') || w.endsWith('sion') || w.endsWith('ment') || w.endsWith('ness') ||
      w.endsWith('ance') || w.endsWith('ence') || w.endsWith('ity') || w.endsWith('ship') ||
      w.endsWith('ism') || w.endsWith('ist') || w.endsWith('er') || w.endsWith('or') ||
      w.endsWith('ee') || w.endsWith('dom') || w.endsWith('hood') || w.endsWith('logy') ||
      w.endsWith('cy')) {
    return 'n.';
  }
  if (w.endsWith('able') || w.endsWith('ible') || w.endsWith('ful') || w.endsWith('less') ||
      w.endsWith('ous') || w.endsWith('ious') || w.endsWith('ive') || w.endsWith('al') ||
      w.endsWith('ic') || w.endsWith('ical') || w.endsWith('ish') || w.endsWith('ent') ||
      w.endsWith('ant') || w.endsWith('ary')) {
    return 'adj.';
  }
  if (w.endsWith('ly') && !['family', 'ugly', 'lonely', 'friendly', 'lovely', 'likely'].includes(w)) {
    return 'adv.';
  }
  if (w.endsWith('ize') || w.endsWith('ise') || w.endsWith('ify') || w.endsWith('ate') || w.endsWith('en')) {
    return 'v.';
  }
  return '';
}

// 自动识别英文词性（综合词典库 + 词尾智能推断）
export function autoDetectPos(englishWord: string): string {
  const cleanWord = englishWord.trim().toLowerCase();
  if (!cleanWord) return '';

  if (cleanWord.includes(' ')) {
    return '短语';
  }

  // 1. 查找全面核心词汇库
  if (COMPREHENSIVE_CORE_VOCAB[cleanWord]?.pos) {
    return COMPREHENSIVE_CORE_VOCAB[cleanWord].pos;
  }

  // 2. 查找拓展词汇库
  if (EXPANDED_VOCAB_DB[cleanWord]?.pos) {
    return EXPANDED_VOCAB_DB[cleanWord].pos;
  }

  // 3. 查找内置牛津/权威词典库
  if (BUILTIN_ENGLISH_DICTIONARY[cleanWord]?.meanings?.[0]?.partOfSpeech) {
    return BUILTIN_ENGLISH_DICTIONARY[cleanWord].meanings[0].partOfSpeech;
  }

  // 4. 查找单元真实词表 (RAW_UNIT_WORDS)
  for (const list of Object.values(RAW_UNIT_WORDS)) {
    const found = list.find((it) => it.word.toLowerCase() === cleanWord);
    if (found?.pos) return found.pos;
  }

  // 5. 规则后缀启发式识别
  const rulePos = inferPosFromSuffix(cleanWord);
  if (rulePos) return rulePos;

  return 'n.';
}

/**
 * 解析用户输入的每一行：
 * 支持英文和中文一起输入时自动分离，且在未输入词性时自动推断词性
 */
export function parseInputLine(rawLine: string): { word: string; pos: string; meaning: string } {
  const line = rawLine.trim();
  if (!line) return { word: '', pos: '', meaning: '' };

  const chineseIndex = line.search(/[\u4e00-\u9fa5]/);

  if (chineseIndex !== -1) {
    const beforeChinese = line.slice(0, chineseIndex).trim();
    const chinesePart = line.slice(chineseIndex).trim();

    const posMatch = beforeChinese.match(/\b(n\.|v\.|adj\.|adv\.|pron\.|prep\.|conj\.|num\.|art\.|int\.|短语)\s*$/i);

    let enPart = beforeChinese;
    let posPart = '';

    if (posMatch) {
      posPart = posMatch[1];
      enPart = beforeChinese.slice(0, posMatch.index).trim();
    } else {
      posPart = autoDetectPos(beforeChinese);
    }

    return {
      word: enPart,
      pos: posPart,
      meaning: chinesePart,
    };
  }

  const tabParts = line.split(/[\t]+/).map((s) => s.trim());
  if (tabParts.length >= 3) {
    return {
      word: tabParts[0],
      pos: tabParts[1] || autoDetectPos(tabParts[0]),
      meaning: tabParts.slice(2).join(' '),
    };
  } else if (tabParts.length === 2) {
    return {
      word: tabParts[0],
      pos: autoDetectPos(tabParts[0]),
      meaning: tabParts[1],
    };
  }

  return {
    word: line,
    pos: autoDetectPos(line),
    meaning: '',
  };
}

interface EnglishDictationSheetProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const EnglishDictationSheet: React.FC<EnglishDictationSheetProps> = ({
  onBack,
}) => {
  // 1. 默写表大标题：一开始为空白
  const [title, setTitle] = useState<string>('');

  // 2. 默写模式
  const [mode, setMode] = useState<DictationMode>('en_to_zh');

  // 3. 词性开关（纯开关，无多余字）
  const [includePos, setIncludePos] = useState<boolean>(true);

  // 4. 单词列表：初始为空的 6 个空位
  const [items, setItems] = useState<DictationItem[]>(createInitialEmptyItems);

  // 5. 选择单词/短语独立全新页面状态
  const [isWordSelectorOpen, setIsWordSelectorOpen] = useState<boolean>(false);

  // 导出状态
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // 用于导出图片的 Canvas 引用
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  const activeItems = items;
  const totalCount = Math.max(activeItems.length, 6);

  // 每一页最多 40 个默写单词（双列时左栏 20 个，右栏 20 个）
  const WORDS_PER_PAGE = 40;
  const ROWS_MAIN = 20; // 每栏 20 行

  // 排版列数：single 单列铺满，double 双列（内容少时自动收成一列铺满全宽）
  const [columnMode, setColumnMode] = useState<'single' | 'double'>('double');
  // 单列每页容量（行高比双列略宽一档，故比 40 少）
  const ROWS_SINGLE_PAGE = 26;

  const rowsPerColumn = ROWS_MAIN;
  const pageCapacity = columnMode === 'single' ? ROWS_SINGLE_PAGE : WORDS_PER_PAGE;

  // 动态计算总页数
  const totalPages = Math.max(1, Math.ceil(Math.max(activeItems.length, 1) / pageCapacity));
  const [currentPage, setCurrentPage] = useState<number>(1);

  // 当前页的词汇
  const startIndex = (currentPage - 1) * pageCapacity;
  const pageItems = activeItems.slice(startIndex, startIndex + pageCapacity);

  /**
   * 列数自适应：
   *  - 单列模式永远 1 列，占满整页宽度
   *  - 双列模式下，内容不足一栏时也收成 1 列占满全宽，避免右半页一片空白
   *  这样「整页最后一行」总是落在右下角。
   */
  const effectiveColumns = columnMode === 'single'
    ? 1
    : (pageItems.length <= rowsPerColumn ? 1 : 2);

  // 分配每列的行：先铺满第一列，再进第二列
  const columnItems: DictationItem[][] = Array.from({ length: effectiveColumns }).map((_, cIdx) =>
    pageItems.slice(cIdx * rowsPerColumn, (cIdx + 1) * rowsPerColumn)
  );
  // 渲染行数：铺满整页，不足补空行，保证表格一直画到页面底部
  const rowsPerPage = columnMode === 'single' ? ROWS_SINGLE_PAGE : rowsPerColumn;

  // 添加单词/短语
  const handleAddRow = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `item_${Date.now()}_${prev.length}`,
        word: '',
        pos: '',
        meaning: '',
      },
    ]);
  };

  // 删除某行
  const handleDeleteRow = (index: number) => {
    setItems((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length === 0) {
        return createInitialEmptyItems();
      }
      return next;
    });
  };

  // 输入英文字段时智能感知中文并右移
  const handleUpdateWordField = (index: number, rawValue: string) => {
    if (/[\u4e00-\u9fa5]/.test(rawValue)) {
      const parsed = parseInputLine(rawValue);
      setItems((prev) => {
        const next = [...prev];
        next[index] = {
          ...next[index],
          word: parsed.word,
          pos: includePos ? (parsed.pos || next[index].pos || autoDetectPos(parsed.word)) : '',
          meaning: parsed.meaning || next[index].meaning,
        };
        return next;
      });
    } else {
      setItems((prev) => {
        const next = [...prev];
        const prevPos = next[index].pos;
        const inferred = includePos ? (!prevPos ? autoDetectPos(rawValue) : prevPos) : '';
        next[index] = {
          ...next[index],
          word: rawValue,
          pos: inferred,
        };
        return next;
      });
    }
  };

  // 更新某行常规属性
  const handleUpdateItem = (index: number, field: keyof DictationItem, value: string) => {
    setItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  // 选择单词/短语完成回调：自动填入快速编辑列表并生成对应默写表
  const handleApplySelectedWords = (selectedWords: WordEntry[], titleSuggestion: string) => {
    const newItems: DictationItem[] = selectedWords.map((w, idx) => ({
      id: `word_${Date.now()}_${idx}`,
      word: w.word,
      pos: includePos ? w.pos : '',
      meaning: w.meaning,
    }));

    setItems(newItems);
    if (titleSuggestion) {
      setTitle(titleSuggestion);
    }
    setIsWordSelectorOpen(false);
    setCurrentPage(1);
  };

  // 清空所有内容重置为 6 个空行
  const handleClearAll = () => {
    setTitle('');
    setItems(createInitialEmptyItems());
    setCurrentPage(1);
  };

  // 4K 超高清白底黑字黑框 Canvas 绘制（统一采用微软雅黑，字号全面放大方便观看）
  const generateDictationImage4K = useCallback((pageNum: number): Promise<string> => {
    return new Promise((resolve, reject) => {
      try {
        const canvas = canvasRef.current || document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        // 4K 极清分辨率（3200 × 4524 像素）
        const width = 3200;
        const height = 4524;
        canvas.width = width;
        canvas.height = height;

        // 统一全套微软雅黑字体定义
        const FONT_YAHEI = '"Microsoft YaHei", "微软雅黑", sans-serif';

        // 纯白底色
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);

        const marginX = 160;
        const marginTop = 130;
        const marginBottom = 120;
        const contentWidth = width - marginX * 2;

        // 标题（微软雅黑加粗黑字，居中）
        ctx.fillStyle = '#000000';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold 98px ${FONT_YAHEI}`;
        const displayTitle = title.trim();
        if (displayTitle) {
          ctx.fillText(displayTitle, width / 2, marginTop + 50);
        }

        // 纵向可用高度最大化利用
        const startY = displayTitle ? marginTop + 140 : marginTop + 30;
        const availableHeight = height - startY - marginBottom - 70;

        // 整页高度全部给主表：不含订正区，表格直接铺到页脚
        const totalTableHeight = availableHeight;

        // 列宽在绘制阶段按实际列数计算，这里只保留每列的行数切分
        const pStartIndex = (pageNum - 1) * pageCapacity;

        // 按当前页的列数切词：先铺满第一列，再进第二列
        const pColumnItems: DictationItem[][] = Array.from({ length: effectiveColumns }).map((_, cIdx) =>
          activeItems.slice(
            pStartIndex + cIdx * rowsPerColumn,
            pStartIndex + (cIdx + 1) * rowsPerColumn
          )
        );

        // 绘制单栏完整实线表格辅助函数
        const drawColumnGrid = (
          startX: number,
          colWidth: number,
          tableTopY: number,
          totalRows: number,
          rowH: number,
          isCorrection: boolean,
          colStartNum: number,
          colItems?: DictationItem[]
        ) => {
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 3.2;

          // 列宽按实际列数算：列少时每列更宽，内容自然更舒展
          const numColWidth = 130;
          const remainingWidth = colWidth - numColWidth;
          const enColWidth = includePos ? Math.round(remainingWidth * 0.42) : Math.round(remainingWidth * 0.50);
          const posColWidth = includePos ? Math.round(remainingWidth * 0.15) : 0;
          const zhColWidth = colWidth - numColWidth - enColWidth - posColWidth;

          const x1 = startX + numColWidth;
          const x2 = x1 + enColWidth;
          const x3 = x2 + posColWidth;
          const endX = startX + colWidth;
          const tHeight = rowH * (totalRows + 1);

          // 贯穿纵线
          ctx.beginPath();
          ctx.moveTo(x1, tableTopY);
          ctx.lineTo(x1, tableTopY + tHeight);
          ctx.moveTo(x2, tableTopY);
          ctx.lineTo(x2, tableTopY + tHeight);
          if (includePos) {
            ctx.moveTo(x3, tableTopY);
            ctx.lineTo(x3, tableTopY + tHeight);
          }
          ctx.stroke();

          // 横向连续实线
          for (let r = 0; r <= totalRows + 1; r++) {
            const currentY = tableTopY + r * rowH;
            ctx.beginPath();
            ctx.moveTo(startX, currentY);
            ctx.lineTo(endX, currentY);
            ctx.stroke();
          }

          // 表头文字 (微软雅黑加粗)
          ctx.fillStyle = '#000000';
          ctx.font = `bold 48px ${FONT_YAHEI}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const headerCenterY = tableTopY + rowH / 2;

          ctx.fillText('英文', x1 + enColWidth / 2, headerCenterY);
          if (includePos) {
            ctx.fillText('词性', x2 + posColWidth / 2, headerCenterY);
            ctx.fillText('中文', x3 + zhColWidth / 2, headerCenterY);
          } else {
            ctx.fillText('中文', x2 + zhColWidth / 2, headerCenterY);
          }

          // 数据行
          for (let r = 0; r < totalRows; r++) {
            const currentCenterY = tableTopY + (r + 1) * rowH + rowH / 2;
            const itemNum = colStartNum + r + 1;

            // 绘制序号（微软雅黑）
            ctx.font = `normal 44px ${FONT_YAHEI}`;
            ctx.textAlign = 'center';
            ctx.fillText(isCorrection ? `订${r + 1 + (colStartNum > 0 ? 5 : 0)}` : `${itemNum}`, startX + numColWidth / 2, currentCenterY);

            // 主表渲染单词内容
            if (!isCorrection && colItems) {
              const item = colItems[r];
              if (item) {
                // 英文单词放大渲染（优先使用大字号 52px，空间允许能大就大！）
                const shouldShowEn = mode === 'en_to_zh' || mode === 'all_filled';
                if (shouldShowEn && item.word) {
                  ctx.textAlign = 'left';
                  const maxEnW = enColWidth - 28;
                  const enText = item.word.trim();

                  // 1. 先尝试超清晰大字号 52px
                  ctx.font = `bold 52px ${FONT_YAHEI}`;
                  if (ctx.measureText(enText).width <= maxEnW) {
                    ctx.fillText(enText, x1 + 16, currentCenterY);
                  } else {
                    // 2. 次选清晰字号 46px
                    ctx.font = `bold 46px ${FONT_YAHEI}`;
                    if (ctx.measureText(enText).width <= maxEnW) {
                      ctx.fillText(enText, x1 + 16, currentCenterY);
                    } else {
                      // 3. 超过宽度，分行或自适应微调
                      const words = enText.split(' ');
                      if (words.length > 1) {
                        const mid = Math.ceil(words.length / 2);
                        const line1 = words.slice(0, mid).join(' ');
                        const line2 = words.slice(mid).join(' ');
                        ctx.font = `bold 38px ${FONT_YAHEI}`;
                        ctx.fillText(line1, x1 + 14, currentCenterY - 26);
                        ctx.fillText(line2, x1 + 14, currentCenterY + 26);
                      } else {
                        ctx.font = `bold 38px ${FONT_YAHEI}`;
                        ctx.fillText(enText, x1 + 14, currentCenterY);
                      }
                    }
                  }
                }

                // 词性（微软雅黑）
                if (includePos) {
                  const shouldShowPos = mode === 'all_filled';
                  if (shouldShowPos && item.pos) {
                    ctx.textAlign = 'center';
                    ctx.font = `normal 44px ${FONT_YAHEI}`;
                    ctx.fillText(item.pos.trim(), x2 + posColWidth / 2, currentCenterY);
                  }
                }

                // 中文释义（微软雅黑，加大字号 46px，方便观看）
                const zhColStartX = includePos ? x3 : x2;
                const shouldShowZh = mode === 'zh_to_en' || mode === 'all_filled';
                if (shouldShowZh && item.meaning) {
                  ctx.textAlign = 'left';
                  const maxZhW = zhColWidth - 28;
                  const zhText = item.meaning.trim();

                  ctx.font = `normal 46px ${FONT_YAHEI}`;
                  if (ctx.measureText(zhText).width <= maxZhW) {
                    ctx.fillText(zhText, zhColStartX + 16, currentCenterY);
                  } else {
                    // 折行
                    const midIndex = Math.floor(zhText.length / 2);
                    const line1 = zhText.slice(0, midIndex);
                    const line2 = zhText.slice(midIndex);
                    ctx.font = `normal 36px ${FONT_YAHEI}`;
                    ctx.fillText(line1, zhColStartX + 14, currentCenterY - 25);
                    ctx.fillText(line2, zhColStartX + 14, currentCenterY + 25);
                  }
                }
              }
            }
          }

          // 外边框连续闭合
          ctx.lineWidth = 4.0;
          ctx.strokeRect(startX, tableTopY, colWidth, tHeight);
        };

        // 1. 绘制主默写表：按当前列数铺满整页，不含任何订正区
        const cols = effectiveColumns;
        const colTableWidth = contentWidth / cols;
        const tableRows = rowsPerPage;
        const mainRowH = totalTableHeight / (tableRows + 1);

        for (let c = 0; c < cols; c++) {
          drawColumnGrid(
            marginX + colTableWidth * c,
            colTableWidth,
            startY,
            tableRows,
            mainRowH,
            false,
            pStartIndex + c * rowsPerColumn,
            pColumnItems[c] ?? []
          );
        }

        // 2. 底部实时变化的页码（微软雅黑）
        ctx.fillStyle = '#000000';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `normal 44px ${FONT_YAHEI}`;
        const dynamicFooter = `共${totalPages}页，第${pageNum}页`;
        ctx.fillText(dynamicFooter, width / 2, height - marginBottom + 40);

        resolve(canvas.toDataURL('image/png', 1.0));
      } catch (err) {
        reject(err);
      }
    });
  }, [title, mode, includePos, activeItems, totalPages, columnMode, effectiveColumns, rowsPerPage, rowsPerColumn, pageCapacity]);

  // 导出当前页 PNG
  const handleDownloadPage = async () => {
    try {
      setIsExporting(true);
      const dataUrl = await generateDictationImage4K(currentPage);
      const link = document.createElement('a');
      link.download = `${title.trim() || '英语默写表'}_第${currentPage}页.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error('Failed to export image:', e);
    } finally {
      setIsExporting(false);
    }
  };

  // 导出全部页 PNG，逐页串行生成后依次下载
  const handleDownloadAll = async () => {
    try {
      setIsExporting(true);
      for (let p = 1; p <= totalPages; p++) {
        const dataUrl = await generateDictationImage4K(p);
        const link = document.createElement('a');
        link.download = `${title.trim() || '英语默写表'}_第${p}页.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        // 给浏览器一点时间处理连续下载
        await new Promise(r => setTimeout(r, 220));
      }
    } catch (e) {
      console.error('Failed to export all pages:', e);
    } finally {
      setIsExporting(false);
    }
  };


  if (isWordSelectorOpen) {
    return (
      <EnglishWordSelector
        onBack={() => setIsWordSelectorOpen(false)}
        onSelectWords={handleApplySelectedWords}
      />
    );
  }

  return (
    <div className="max-w-6xl w-full mx-auto px-2 sm:px-4 lg:px-6 py-4 flex-1 flex flex-col space-y-4">
      <style>{`
        :root {
          color-scheme: light !important;
        }
        .print-paper,
        .dictation-paper,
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
        .dictation-paper *,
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
          .dictation-paper,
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
        }
      `}</style>

      {/* 隐藏 Canvas 用于渲染 4K 高清图片 */}
      <canvas ref={canvasRef} className="hidden" />

      {/* 顶栏 */}
      <div className="flex items-center justify-between bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E2D8C8] shadow-xs no-print">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] text-[#4A3B2C] border border-[#DDD0BC] transition-colors cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-bold"
            title="返回工具箱"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1E1B18] tracking-tight">
                默写表
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* 核心第一区域：填写区域 */}
      <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-6 no-print">
        {/* 顶部标题与模式设置 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
          {/* 默写表大标题 */}
          <div className="md:col-span-6 space-y-1.5">
            <label className="block text-sm font-bold text-[#231F1A]">
              默写表大标题
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="请输入大标题"
              className="w-full px-4 py-3 rounded-xl border border-[#D5C8B4] focus:outline-none focus:border-black font-bold text-base sm:text-lg text-black bg-[#FAF9F5] focus:bg-white transition-colors font-['Microsoft_YaHei','微软雅黑',sans-serif]"
            />
          </div>

          {/* 默写模式切换 */}
          <div className="md:col-span-6 space-y-1.5">
            <label className="block text-sm font-bold text-[#231F1A]">
              默写模式
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-[#F5F2EB] p-1.5 rounded-xl border border-[#E2D8C8]">
              <button
                type="button"
                onClick={() => setMode('en_to_zh')}
                className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  mode === 'en_to_zh'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#5A4D3E] hover:bg-white/60'
                }`}
              >
                看英文写中文
              </button>
              <button
                type="button"
                onClick={() => setMode('zh_to_en')}
                className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  mode === 'zh_to_en'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#5A4D3E] hover:bg-white/60'
                }`}
              >
                看中文写英文
              </button>
              <button
                type="button"
                onClick={() => setMode('all_filled')}
                className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  mode === 'all_filled'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#5A4D3E] hover:bg-white/60'
                }`}
              >
                完整核对表
              </button>
              <button
                type="button"
                onClick={() => setMode('blank')}
                className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  mode === 'blank'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#5A4D3E] hover:bg-white/60'
                }`}
              >
                全空默写纸
              </button>
            </div>
          </div>
        </div>

        {/* 快速编辑列表栏头 */}
        <div className="pt-2 border-t border-[#EFE8DD] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E1A16]">
              快速编辑列表
            </h2>

            {/* 每一页添加为按钮放在快速编辑列表这一行直接跳转（最多每页40词） */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {Array.from({ length: totalPages }).map((_, pIdx) => {
                const pageNum = pIdx + 1;
                const isCurrent = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-[#FAF5EE] text-[#554738] hover:bg-[#EFE5D5] border border-[#DDD0BC]'
                    }`}
                  >
                    第 {pageNum} 页
                  </button>
                );
              })}
            </div>
          </div>

          {/* 按钮组 */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsWordSelectorOpen(true)}
              className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 border border-black text-xs sm:text-sm font-bold text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-xs hover:shadow"
            >
              <BookOpen className="w-4 h-4" />
              <span>选择单词/短语</span>
            </button>
            <button
              type="button"
              onClick={handleAddRow}
              className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:shadow"
            >
              <Plus className="w-4 h-4" />
              <span>添加单词/短语</span>
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              className="px-3 py-2 rounded-xl text-neutral-500 hover:text-rose-600 hover:bg-rose-50 border border-transparent transition-all text-xs font-bold cursor-pointer"
              title="清空全部"
            >
              清空
            </button>
          </div>
        </div>

        {/* 核心大表格录入区域 */}
        <div className="border-2 border-[#D8CEBE] rounded-2xl overflow-hidden bg-white shadow-2xs font-['Microsoft_YaHei','微软雅黑',sans-serif]">
          <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#FAF7F0] sticky top-0 z-10 border-b border-[#D8CEBE] text-[#3E3429] text-sm sm:text-base font-bold">
                <tr>
                  <th className="py-3 px-3.5 w-16 text-center font-bold">序号</th>
                  <th className="py-3 px-4 min-w-[240px] font-bold">英文单词 / 短语</th>
                  {/* 词性表头：紧邻放置纯开关（无文字） */}
                  <th className={`py-3 px-3 ${includePos ? 'w-32' : 'w-24'} text-center font-bold`}>
                    <div className="inline-flex items-center justify-center gap-1.5">
                      <span className="font-bold">词性</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={includePos}
                        onClick={() => setIncludePos(!includePos)}
                        title={includePos ? '隐藏词性' : '开启词性'}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          includePos ? 'bg-black' : 'bg-neutral-300'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                            includePos ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </th>
                  <th className="py-3 px-4 min-w-[240px] font-bold">中文释义</th>
                  <th className="py-3 px-3 w-16 text-center font-bold">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE8DD]">
                {items.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-[#FCFAF6] transition-colors">
                    {/* 序号 */}
                    <td className="py-2.5 px-3.5 text-center font-bold text-base text-[#433527]">
                      {idx + 1}
                    </td>

                    {/* 英文输入 */}
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={item.word}
                        onChange={(e) => handleUpdateWordField(idx, e.target.value)}
                        placeholder=""
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD0BC] focus:outline-none focus:border-black font-bold text-base sm:text-lg text-black bg-[#FFFEFC] focus:bg-white transition-all shadow-2xs font-['Microsoft_YaHei','微软雅黑',sans-serif]"
                      />
                    </td>

                    {/* 词性输入 */}
                    <td className="py-2 px-2 text-center">
                      {includePos ? (
                        <input
                          type="text"
                          value={item.pos}
                          onChange={(e) => handleUpdateItem(idx, 'pos', e.target.value)}
                          placeholder=""
                          className="w-full px-2 py-2 rounded-xl border border-[#DDD0BC] focus:outline-none focus:border-black text-sm sm:text-base font-bold text-center text-black bg-[#FFFEFC] focus:bg-white transition-all font-['Microsoft_YaHei','微软雅黑',sans-serif]"
                        />
                      ) : (
                        <span className="text-neutral-300 font-bold text-sm">—</span>
                      )}
                    </td>

                    {/* 中文释义输入 */}
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={item.meaning}
                        onChange={(e) => handleUpdateItem(idx, 'meaning', e.target.value)}
                        placeholder=""
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD0BC] focus:outline-none focus:border-black font-bold text-base sm:text-lg text-black bg-[#FFFEFC] focus:bg-white transition-all shadow-2xs font-['Microsoft_YaHei','微软雅黑',sans-serif]"
                      />
                    </td>

                    {/* 删除操作 */}
                    <td className="py-2 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleDeleteRow(idx)}
                        className="p-2 rounded-xl text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="删除此行"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 下方动作按钮组 */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            {/* 列数切换：单列铺满 / 双列 */}
            <div className="inline-flex items-center rounded-xl border border-[#DDD0BC] overflow-hidden bg-[#FAF5EE]">
              <button
                type="button"
                onClick={() => { setColumnMode('single'); setCurrentPage(1); }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  columnMode === 'single' ? 'bg-black text-white' : 'text-[#4A3E31] hover:bg-[#F0E6D8]'
                }`}
              >
                单列
              </button>
              <button
                type="button"
                onClick={() => { setColumnMode('double'); setCurrentPage(1); }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  columnMode === 'double' ? 'bg-black text-white' : 'text-[#4A3E31] hover:bg-[#F0E6D8]'
                }`}
              >
                双列
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end">
            {/* 导出此页 */}
            <button
              type="button"
              onClick={handleDownloadPage}
              disabled={isExporting}
              className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
              title="导出当前页的 4K PNG"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? '导出中...' : '导出此页'}</span>
            </button>

            {/* 导出全部 */}
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={isExporting}
              className="px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-60"
              title={`导出全部 ${totalPages} 页的 4K PNG`}
            >
              <Download className="w-4 h-4" />
              <span>导出全部</span>
            </button>
          </div>
        </div>
      </div>

      {/* 核心第二区域：生成后的默写表（统一微软雅黑排版，英文单词字号加大醒目） */}
      {(
        <div
          ref={previewContainerRef}
          className="bg-[#EBE7DF] p-3 sm:p-8 rounded-2xl border border-[#D8CEBF] flex flex-col items-center justify-center space-y-4 shadow-sm print-page-wrapper"
        >
          {/* 页码切换栏（如多于 1 页） */}
          {totalPages > 1 && (
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-[#D5C8B4] shadow-xs no-print">
              <span className="text-xs font-bold text-[#554A3D]">切换页面：</span>
              {Array.from({ length: totalPages }).map((_, pIdx) => {
                const pNum = pIdx + 1;
                return (
                  <button
                    key={`page_btn_${pNum}`}
                    type="button"
                    onClick={() => setCurrentPage(pNum)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentPage === pNum
                        ? 'bg-black text-white'
                        : 'bg-[#F2ECE1] text-[#4A3E31] hover:bg-[#E5DCCF]'
                    }`}
                  >
                    第 {pNum} 页
                  </button>
                );
              })}
            </div>
          )}

          {/* 模拟白底黑字黑框 A4 试卷（全套微软雅黑，无论何种深浅模式均绝对锁定白底黑字黑线） */}
          <div className="w-full overflow-x-auto flex justify-center">
            <div
              data-dictation-paper="true"
              data-dictation-sheet="english"
              className="print-paper dictation-paper bg-white text-black border-2 border-black shadow-2xl p-8 w-[820px] min-h-[1180px] flex flex-col justify-between shrink-0"
              style={{
                colorScheme: 'light',
                forcedColorAdjust: 'none',
                backgroundColor: '#ffffff',
                color: '#000000',
                borderColor: '#000000',
                fontFamily: '"Microsoft YaHei", "微软雅黑", sans-serif',
              }}
            >
            <div className="flex-1 flex flex-col justify-between">
              <div>
                {/* 大标题 */}
                {title.trim() && (
                  <div className="text-center font-bold text-2xl sm:text-3xl tracking-wide pt-1 pb-4 text-black">
                    {title.trim()}
                  </div>
                )}

                {/* 主默写表：按当前列数铺满整页，先铺满第一列再进第二列 */}
                <div
                  className="border-t-2 border-l-2 border-black grid"
                  style={{ gridTemplateColumns: `repeat(${effectiveColumns}, minmax(0, 1fr))` }}
                >
                  {Array.from({ length: effectiveColumns }).map((_, colIdx) => {
                    const colItems = columnItems[colIdx] ?? [];
                    return (
                      <div
                        key={`main_col_${colIdx}`}
                        className={
                          colIdx === effectiveColumns - 1
                            ? 'border-r-2 border-b-2 border-black'
                            : 'border-r border-b-2 border-black'
                        }
                      >
                        {/* 表头 */}
                        <div className={`grid ${includePos ? 'grid-cols-[38px_1.4fr_0.5fr_1.35fr]' : 'grid-cols-[38px_1.55fr_1.45fr]'} border-b border-black text-center font-bold text-xs sm:text-sm py-2 bg-white`}>
                          <div className="border-r border-black"></div>
                          <div className="border-r border-black">英文</div>
                          {includePos && <div className="border-r border-black">词性</div>}
                          <div>中文</div>
                        </div>

                        {/* 铺满整页的行：不足补空行，保证表格一直画到页底 */}
                        {Array.from({ length: rowsPerPage }).map((_, rIdx) => {
                          const item = colItems[rIdx];
                          const num = startIndex + colIdx * rowsPerColumn + rIdx + 1;
                          return (
                            <div
                              key={`main_col_${colIdx}_row_${rIdx}`}
                              className={`grid ${includePos ? 'grid-cols-[38px_1.4fr_0.5fr_1.35fr]' : 'grid-cols-[38px_1.55fr_1.45fr]'} border-b border-black text-xs sm:text-sm min-h-[38px] items-center`}
                            >
                              <div className="border-r border-black text-center font-normal h-full flex items-center justify-center">
                                {item ? num : ''}
                              </div>
                              <div className="border-r border-black px-2 py-1 leading-tight h-full flex items-center">
                                {(mode === 'en_to_zh' || mode === 'all_filled') && item?.word && (
                                  <span className="break-words line-clamp-2 text-sm sm:text-[15px] font-semibold tracking-wide">
                                    {item.word}
                                  </span>
                                )}
                              </div>
                              {includePos && (
                                <div className="border-r border-black px-1 text-center text-xs h-full flex items-center justify-center">
                                  {mode === 'all_filled' && item?.pos}
                                </div>
                              )}
                              <div className="px-2 py-1 leading-tight h-full flex items-center">
                                {(mode === 'zh_to_en' || mode === 'all_filled') && item?.meaning && (
                                  <span className="break-words line-clamp-2 text-xs sm:text-sm font-normal">
                                    {item.meaning}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 实时页码（微软雅黑） */}
            <div className="text-center text-xs sm:text-sm pt-4 tracking-widest text-black">
              共{totalPages}页，第{currentPage}页
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnglishDictationSheet;
