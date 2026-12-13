import React, { useState, useMemo, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Printer,
  Copy,
  Download,
  Check,
  Eye,
  EyeOff,
  Volume2,
  Search,
  BookOpen,
  CheckSquare,
  Square,
  SlidersHorizontal,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  INITIAL_READING_VOCAB_UNITS,
  ReadingVocabUnit,
  ReadingVocabItem,
} from '../data/readingVocabData';

interface EnglishReadingVocabToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export type FontSizePreset = 'auto' | 'xlarge' | 'large' | 'medium';
export type ColumnMode = 'auto' | 'single' | 'double';
export type LayoutFlow = 'left_to_right' | 'column_first';
export type TableBorderStyle = 'grid' | 'rows' | 'clean';

export interface StyleConfig {
  fontPx: number;
  lineHeightPx: number;
  unitFontPx: number;
  unitRowHeightPx: number;
  rowHeightPx: number;
  columns: 1 | 2;
}

export interface TwoColTableRowUnit {
  type: 'unit';
  id: string;
  title: string;
}

export interface TwoColTableRowPair {
  type: 'pair';
  id: string;
  left: ReadingVocabItem;
  right: ReadingVocabItem | null;
}

export type TwoColTableRow = TwoColTableRowUnit | TwoColTableRowPair;

export interface SingleColTableRowUnit {
  type: 'unit';
  id: string;
  title: string;
}

export interface SingleColTableRowWord {
  type: 'word';
  id: string;
  word: ReadingVocabItem;
}

export type SingleColTableRow = SingleColTableRowUnit | SingleColTableRowWord;

export interface ColumnFirstPageData {
  leftNodes: (
    | { kind: 'unit'; id: string; title: string }
    | { kind: 'word'; id: string; item: ReadingVocabItem }
  )[];
  rightNodes: (
    | { kind: 'unit'; id: string; title: string }
    | { kind: 'word'; id: string; item: ReadingVocabItem }
  )[];
}

function getStyleConfig(preset: Exclude<FontSizePreset, 'auto'>, columns: 1 | 2): StyleConfig {
  switch (preset) {
    case 'xlarge':
      return {
        fontPx: 17.5,
        lineHeightPx: 25,
        unitFontPx: 19.5,
        unitRowHeightPx: 42,
        rowHeightPx: 38,
        columns,
      };
    case 'large':
      return {
        fontPx: 15.5,
        lineHeightPx: 23,
        unitFontPx: 17.5,
        unitRowHeightPx: 37,
        rowHeightPx: 33,
        columns,
      };
    case 'medium':
    default:
      return {
        fontPx: 13.5,
        lineHeightPx: 20,
        unitFontPx: 15.5,
        unitRowHeightPx: 32,
        rowHeightPx: 28,
        columns,
      };
  }
}

/**
 * 将选中的单元按「从左到右」流向生成双栏表格行（按单元分组：左单词、右单词）
 */
function buildLeftToRightRowsFromUnits(units: ReadingVocabUnit[]): TwoColTableRow[] {
  const rows: TwoColTableRow[] = [];
  units.forEach((unit) => {
    if (unit.words.length === 0) return;
    rows.push({
      type: 'unit',
      id: `unit_row_${unit.id}`,
      title: unit.title,
    });
    for (let k = 0; k < unit.words.length; k += 2) {
      rows.push({
        type: 'pair',
        id: `pair_row_${unit.id}_${k}`,
        left: unit.words[k],
        right: unit.words[k + 1] || null,
      });
    }
  });
  return rows;
}

function buildSingleColRowsFromUnits(units: ReadingVocabUnit[]): SingleColTableRow[] {
  const rows: SingleColTableRow[] = [];
  units.forEach((unit) => {
    if (unit.words.length === 0) return;
    rows.push({
      type: 'unit',
      id: `single_unit_${unit.id}`,
      title: unit.title,
    });
    unit.words.forEach((w) => {
      rows.push({
        type: 'word',
        id: `single_word_${w.id}`,
        word: w,
      });
    });
  });
  return rows;
}

/**
 * 分页处理：双栏从左到右
 */
function paginateLeftToRightRows(
  rows: TwoColTableRow[],
  hasBookTitle: boolean,
  showTableHeader: boolean,
  cfg: StyleConfig
): TwoColTableRow[][] {
  if (rows.length === 0) return [];
  const PAGE_1_MAX_H = (hasBookTitle ? 990 : 1050) - (showTableHeader ? 30 : 0);
  const PAGE_SUB_MAX_H = 1040 - (showTableHeader ? 30 : 0);

  const pages: TwoColTableRow[][] = [];
  let curPage: TwoColTableRow[] = [];
  let curH = 0;
  let pageIdx = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const maxH = pageIdx === 0 ? PAGE_1_MAX_H : PAGE_SUB_MAX_H;
    const rowH = row.type === 'unit' ? cfg.unitRowHeightPx : cfg.rowHeightPx;

    const nextRow = rows[i + 1];
    const isUnitOrphan =
      row.type === 'unit' && nextRow && curH + rowH + cfg.rowHeightPx > maxH;

    if (curPage.length > 0 && (curH + rowH > maxH || isUnitOrphan)) {
      pages.push(curPage);
      curPage = [];
      curH = 0;
      pageIdx++;
    }

    curPage.push(row);
    curH += rowH;
  }

  if (curPage.length > 0) {
    pages.push(curPage);
  }

  return pages;
}

/**
 * 分页处理：单栏
 */
function paginateSingleColRows(
  rows: SingleColTableRow[],
  hasBookTitle: boolean,
  showTableHeader: boolean,
  cfg: StyleConfig
): SingleColTableRow[][] {
  if (rows.length === 0) return [];
  const PAGE_1_MAX_H = (hasBookTitle ? 990 : 1050) - (showTableHeader ? 30 : 0);
  const PAGE_SUB_MAX_H = 1040 - (showTableHeader ? 30 : 0);

  const pages: SingleColTableRow[][] = [];
  let curPage: SingleColTableRow[] = [];
  let curH = 0;
  let pageIdx = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const maxH = pageIdx === 0 ? PAGE_1_MAX_H : PAGE_SUB_MAX_H;
    const rowH = row.type === 'unit' ? cfg.unitRowHeightPx : cfg.rowHeightPx;

    const nextRow = rows[i + 1];
    const isUnitOrphan =
      row.type === 'unit' && nextRow && curH + rowH + cfg.rowHeightPx > maxH;

    if (curPage.length > 0 && (curH + rowH > maxH || isUnitOrphan)) {
      pages.push(curPage);
      curPage = [];
      curH = 0;
      pageIdx++;
    }

    curPage.push(row);
    curH += rowH;
  }

  if (curPage.length > 0) {
    pages.push(curPage);
  }

  return pages;
}

/**
 * 分页处理：铺满左列再填右列（列优先）
 */
function paginateColumnFirstUnits(
  units: ReadingVocabUnit[],
  hasBookTitle: boolean,
  showTableHeader: boolean,
  cfg: StyleConfig
): ColumnFirstPageData[] {
  type NodeItem =
    | { kind: 'unit'; id: string; title: string }
    | { kind: 'word'; id: string; item: ReadingVocabItem };

  const allNodes: NodeItem[] = [];
  units.forEach((u) => {
    if (u.words.length === 0) return;
    allNodes.push({ kind: 'unit', id: `cf_u_${u.id}`, title: u.title });
    u.words.forEach((w) => {
      allNodes.push({ kind: 'word', id: `cf_w_${w.id}`, item: w });
    });
  });

  if (allNodes.length === 0) return [];

  const PAGE_1_MAX_H = (hasBookTitle ? 990 : 1050) - (showTableHeader ? 30 : 0);
  const PAGE_SUB_MAX_H = 1040 - (showTableHeader ? 30 : 0);

  const pages: ColumnFirstPageData[] = [];
  let cursor = 0;
  let pageIdx = 0;

  while (cursor < allNodes.length) {
    const maxColH = pageIdx === 0 ? PAGE_1_MAX_H : PAGE_SUB_MAX_H;

    const leftNodes: NodeItem[] = [];
    let leftH = 0;
    while (cursor < allNodes.length) {
      const node = allNodes[cursor];
      const h = node.kind === 'unit' ? cfg.unitRowHeightPx : cfg.rowHeightPx;
      const nextNode = allNodes[cursor + 1];
      const isUnitOrphan =
        node.kind === 'unit' && nextNode && leftH + h + cfg.rowHeightPx > maxColH;

      if (leftNodes.length > 0 && (leftH + h > maxColH || isUnitOrphan)) {
        break;
      }
      leftNodes.push(node);
      leftH += h;
      cursor++;
    }

    const rightNodes: NodeItem[] = [];
    let rightH = 0;
    while (cursor < allNodes.length) {
      const node = allNodes[cursor];
      const h = node.kind === 'unit' ? cfg.unitRowHeightPx : cfg.rowHeightPx;
      const nextNode = allNodes[cursor + 1];
      const isUnitOrphan =
        node.kind === 'unit' && nextNode && rightH + h + cfg.rowHeightPx > maxColH;

      if (rightNodes.length > 0 && (rightH + h > maxColH || isUnitOrphan)) {
        break;
      }
      rightNodes.push(node);
      rightH += h;
      cursor++;
    }

    pages.push({ leftNodes, rightNodes });
    pageIdx++;
    if (pageIdx > 25) break;
  }

  return pages;
}

/**
 * 自动测算并寻找能在 1 页 A4 内容纳的最大字号
 */
function resolveAutoLayoutForUnits(
  units: ReadingVocabUnit[],
  hasBookTitle: boolean,
  showTableHeader: boolean,
  fontPreset: FontSizePreset,
  columnMode: ColumnMode,
  layoutFlow: LayoutFlow
): {
  config: StyleConfig;
  leftToRightPages: TwoColTableRow[][];
  singleColPages: SingleColTableRow[][];
  columnFirstPages: ColumnFirstPageData[];
} {
  const effectiveCol: 1 | 2 =
    columnMode === 'single' ? 1 : columnMode === 'double' ? 2 : 2;

  if (fontPreset !== 'auto') {
    const cfg = getStyleConfig(fontPreset, effectiveCol);
    if (effectiveCol === 1) {
      const sRows = buildSingleColRowsFromUnits(units);
      return {
        config: cfg,
        leftToRightPages: [],
        singleColPages: paginateSingleColRows(sRows, hasBookTitle, showTableHeader, cfg),
        columnFirstPages: [],
      };
    }
    if (layoutFlow === 'column_first') {
      return {
        config: cfg,
        leftToRightPages: [],
        singleColPages: [],
        columnFirstPages: paginateColumnFirstUnits(units, hasBookTitle, showTableHeader, cfg),
      };
    }
    const lrRows = buildLeftToRightRowsFromUnits(units);
    return {
      config: cfg,
      leftToRightPages: paginateLeftToRightRows(lrRows, hasBookTitle, showTableHeader, cfg),
      singleColPages: [],
      columnFirstPages: [],
    };
  }

  const presets: Exclude<FontSizePreset, 'auto'>[] = ['xlarge', 'large', 'medium'];

  for (const p of presets) {
    const cfg = getStyleConfig(p, effectiveCol);
    if (effectiveCol === 1) {
      const sRows = buildSingleColRowsFromUnits(units);
      const res = paginateSingleColRows(sRows, hasBookTitle, showTableHeader, cfg);
      if (res.length <= 1) {
        return {
          config: cfg,
          leftToRightPages: [],
          singleColPages: res,
          columnFirstPages: [],
        };
      }
    } else if (layoutFlow === 'column_first') {
      const res = paginateColumnFirstUnits(units, hasBookTitle, showTableHeader, cfg);
      if (res.length <= 1) {
        return {
          config: cfg,
          leftToRightPages: [],
          singleColPages: [],
          columnFirstPages: res,
        };
      }
    } else {
      const lrRows = buildLeftToRightRowsFromUnits(units);
      const res = paginateLeftToRightRows(lrRows, hasBookTitle, showTableHeader, cfg);
      if (res.length <= 1) {
        return {
          config: cfg,
          leftToRightPages: res,
          singleColPages: [],
          columnFirstPages: [],
        };
      }
    }
  }

  const fallbackCfg = getStyleConfig('medium', effectiveCol);
  if (effectiveCol === 1) {
    const sRows = buildSingleColRowsFromUnits(units);
    return {
      config: fallbackCfg,
      leftToRightPages: [],
      singleColPages: paginateSingleColRows(sRows, hasBookTitle, showTableHeader, fallbackCfg),
      columnFirstPages: [],
    };
  }
  if (layoutFlow === 'column_first') {
    return {
      config: fallbackCfg,
      leftToRightPages: [],
      singleColPages: [],
      columnFirstPages: paginateColumnFirstUnits(units, hasBookTitle, showTableHeader, fallbackCfg),
    };
  }
  const lrRows = buildLeftToRightRowsFromUnits(units);
  return {
    config: fallbackCfg,
    leftToRightPages: paginateLeftToRightRows(lrRows, hasBookTitle, showTableHeader, fallbackCfg),
    singleColPages: [],
    columnFirstPages: [],
  };
}

export const EnglishReadingVocabTool: React.FC<EnglishReadingVocabToolProps> = ({
  onBack,
}) => {
  // 基础数据源：完全由后端统一录入（当前为 Unit 1 ~ Unit 5）
  const [units] = useState<ReadingVocabUnit[]>(INITIAL_READING_VOCAB_UNITS);

  // 页面模式：'review'（单词复习与背诵界面） 或 'print'（选择打印与背诵纸预览）
  const [activeTab, setActiveTab] = useState<'review' | 'print'>('review');

  // 复习模式下的单元筛选与工具状态
  const [selectedReviewUnitId, setSelectedReviewUnitId] = useState<string>('all');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [hideMeaning, setHideMeaning] = useState<boolean>(false);
  const [hideWord, setHideWord] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // 打印模式下的选择逻辑：按照单元分类大小进行多选选择
  const [selectedUnitIdsForPrint, setSelectedUnitIdsForPrint] = useState<Record<string, boolean>>(
    () => {
      const init: Record<string, boolean> = {};
      INITIAL_READING_VOCAB_UNITS.forEach((u) => {
        init[u.id] = true;
      });
      return init;
    }
  );

  // 背诵纸打印排版参数
  const [bookTitle, setBookTitle] = useState<string>('英语阅读生词背诵纸');
  const [fontPreset, setFontPreset] = useState<FontSizePreset>('auto');
  const [columnMode, setColumnMode] = useState<ColumnMode>('double');
  const [layoutFlow, setLayoutFlow] = useState<LayoutFlow>('left_to_right');
  const [borderStyle, setBorderStyle] = useState<TableBorderStyle>('grid');
  const [showTableHeader, setShowTableHeader] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);
  // 当前预览页（1 起算），供「导出此页」使用
  const [currentPage, setCurrentPage] = useState<number>(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 语音发音
  const speakWord = useCallback((word: string) => {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore
    }
  }, []);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // 统计数据
  const totalWordCount = useMemo(() => {
    return units.reduce((acc, u) => acc + u.words.length, 0);
  }, [units]);

  // 打印选中的单元列表
  const selectedUnitsForPrintList = useMemo(() => {
    return units.filter((u) => !!selectedUnitIdsForPrint[u.id]);
  }, [units, selectedUnitIdsForPrint]);

  const selectedWordsCount = useMemo(() => {
    return selectedUnitsForPrintList.reduce((acc, u) => acc + u.words.length, 0);
  }, [selectedUnitsForPrintList]);

  // 切换单元全选 / 清空
  const handleSelectAllUnits = () => {
    const next: Record<string, boolean> = {};
    units.forEach((u) => {
      next[u.id] = true;
    });
    setSelectedUnitIdsForPrint(next);
  };

  const handleClearAllUnits = () => {
    setSelectedUnitIdsForPrint({});
  };

  const toggleUnitSelection = (unitId: string) => {
    setSelectedUnitIdsForPrint((prev) => ({
      ...prev,
      [unitId]: !prev[unitId],
    }));
  };

  // 复习筛选后显示的单元与单词
  const filteredReviewUnits = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    return units
      .filter((u) => selectedReviewUnitId === 'all' || u.id === selectedReviewUnitId)
      .map((u) => {
        if (!kw) return u;
        const matchedWords = u.words.filter(
          (w) =>
            w.word.toLowerCase().includes(kw) ||
            w.meaning.toLowerCase().includes(kw) ||
            w.pos.toLowerCase().includes(kw)
        );
        return { ...u, words: matchedWords };
      })
      .filter((u) => u.words.length > 0);
  }, [units, selectedReviewUnitId, searchKeyword]);

  // 生成打印排版结果
  const hasBookTitle = bookTitle.trim().length > 0;
  const layoutResult = useMemo(
    () =>
      resolveAutoLayoutForUnits(
        selectedUnitsForPrintList,
        hasBookTitle,
        showTableHeader,
        fontPreset,
        columnMode,
        layoutFlow
      ),
    [
      selectedUnitsForPrintList,
      hasBookTitle,
      showTableHeader,
      fontPreset,
      columnMode,
      layoutFlow,
    ]
  );

  const { config: resolvedConfig, leftToRightPages, singleColPages, columnFirstPages } =
    layoutResult;

  const pageCount = useMemo(() => {
    if (columnMode === 'single') return singleColPages.length;
    if (layoutFlow === 'column_first') return columnFirstPages.length;
    return leftToRightPages.length;
  }, [columnMode, layoutFlow, singleColPages, columnFirstPages, leftToRightPages]);

  /**
   * 4K 超高清 Canvas 绘制表格导出
   */
  const renderPageToCanvasDataUrl = useCallback(
    (pageIndex: number, totalPages: number): string => {
      const canvas = canvasRef.current || document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('无法初始化图像画布');

      const WIDTH = 3200;
      const HEIGHT = 4524;
      const SCALE = WIDTH / 820;

      canvas.width = WIDTH;
      canvas.height = HEIGHT;

      const FONT_YAHEI = '"Microsoft YaHei", "微软雅黑", "PingFang SC", sans-serif';

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      const padX = Math.round(36 * SCALE);
      const padY = Math.round(34 * SCALE);
      let curY = padY;

      // 书名置顶
      const trimmedBook = bookTitle.trim();
      if (trimmedBook) {
        ctx.fillStyle = '#000000';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(26 * SCALE)}px ${FONT_YAHEI}`;
        const titleText =
          pageIndex === 0 ? trimmedBook : `${trimmedBook}（续第 ${pageIndex + 1} 页）`;
        ctx.fillText(titleText, WIDTH / 2, curY + Math.round(20 * SCALE));

        const ruleY = curY + Math.round(44 * SCALE);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = Math.round(2.5 * SCALE);
        ctx.beginPath();
        ctx.moveTo(padX, ruleY);
        ctx.lineTo(WIDTH - padX, ruleY);
        ctx.stroke();

        curY = ruleY + Math.round(18 * SCALE);
      }

      const tableX = padX;
      const tableW = WIDTH - padX * 2;
      const fontPx = Math.round(resolvedConfig.fontPx * SCALE);
      const rowHPx = Math.round(resolvedConfig.rowHeightPx * SCALE);
      const unitFontPx = Math.round(resolvedConfig.unitFontPx * SCALE);
      const unitRowHPx = Math.round(resolvedConfig.unitRowHeightPx * SCALE);

      if (columnMode !== 'single' && layoutFlow === 'left_to_right') {
        const rows = leftToRightPages[pageIndex] || [];
        const halfW = tableW / 2;
        const colW = {
          word: Math.round(halfW * 0.46),
          pos: Math.round(halfW * 0.14),
          meaning: halfW - Math.round(halfW * 0.46) - Math.round(halfW * 0.14),
        };

        const tableTopY = curY;

        if (showTableHeader) {
          const headerH = Math.round(28 * SCALE);
          ctx.fillStyle = '#F5F5F5';
          ctx.fillRect(tableX, curY, tableW, headerH);
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = Math.round(2 * SCALE);
          ctx.strokeRect(tableX, curY, tableW, headerH);

          ctx.beginPath();
          ctx.moveTo(tableX + halfW, curY);
          ctx.lineTo(tableX + halfW, curY + headerH);
          ctx.stroke();

          ctx.fillStyle = '#000000';
          ctx.font = `bold ${Math.round(13 * SCALE)}px ${FONT_YAHEI}`;
          ctx.textBaseline = 'middle';

          // 左半边表头
          ctx.textAlign = 'left';
          ctx.fillText('单词 / 短语', tableX + Math.round(10 * SCALE), curY + headerH / 2);
          ctx.textAlign = 'center';
          ctx.fillText('词性', tableX + colW.word + colW.pos / 2, curY + headerH / 2);
          ctx.textAlign = 'left';
          ctx.fillText('中文释义', tableX + colW.word + colW.pos + Math.round(10 * SCALE), curY + headerH / 2);

          // 右半边表头
          ctx.textAlign = 'left';
          ctx.fillText('单词 / 短语', tableX + halfW + Math.round(10 * SCALE), curY + headerH / 2);
          ctx.textAlign = 'center';
          ctx.fillText('词性', tableX + halfW + colW.word + colW.pos / 2, curY + headerH / 2);
          ctx.textAlign = 'left';
          ctx.fillText('中文释义', tableX + halfW + colW.word + colW.pos + Math.round(10 * SCALE), curY + headerH / 2);

          curY += headerH;
        }

        rows.forEach((r) => {
          if (r.type === 'unit') {
            ctx.fillStyle = '#F8F8F8';
            ctx.fillRect(tableX, curY, tableW, unitRowHPx);
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = Math.round(2 * SCALE);
            ctx.beginPath();
            ctx.moveTo(tableX, curY);
            ctx.lineTo(tableX + tableW, curY);
            ctx.moveTo(tableX, curY + unitRowHPx);
            ctx.lineTo(tableX + tableW, curY + unitRowHPx);
            ctx.stroke();

            ctx.fillStyle = '#000000';
            ctx.font = `bold ${unitFontPx}px ${FONT_YAHEI}`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(r.title, tableX + Math.round(14 * SCALE), curY + unitRowHPx / 2);

            curY += unitRowHPx;
          } else {
            if (borderStyle === 'grid') {
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = Math.round(1 * SCALE);
              ctx.beginPath();
              ctx.moveTo(tableX, curY + rowHPx);
              ctx.lineTo(tableX + tableW, curY + rowHPx);

              ctx.moveTo(tableX + colW.word, curY);
              ctx.lineTo(tableX + colW.word, curY + rowHPx);
              ctx.moveTo(tableX + colW.word + colW.pos, curY);
              ctx.lineTo(tableX + colW.word + colW.pos, curY + rowHPx);

              ctx.moveTo(tableX + halfW + colW.word, curY);
              ctx.lineTo(tableX + halfW + colW.word, curY + rowHPx);
              ctx.moveTo(tableX + halfW + colW.word + colW.pos, curY);
              ctx.lineTo(tableX + halfW + colW.word + colW.pos, curY + rowHPx);
              ctx.stroke();
            } else if (borderStyle === 'rows') {
              ctx.strokeStyle = '#E0E0E0';
              ctx.lineWidth = Math.round(1 * SCALE);
              ctx.beginPath();
              ctx.moveTo(tableX, curY + rowHPx);
              ctx.lineTo(tableX + tableW, curY + rowHPx);
              ctx.stroke();
            }

            if (borderStyle !== 'clean') {
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = Math.round(2.5 * SCALE);
              ctx.beginPath();
              ctx.moveTo(tableX + halfW, curY);
              ctx.lineTo(tableX + halfW, curY + rowHPx);
              ctx.stroke();
            }

            ctx.textBaseline = 'middle';

            // 左侧内容
            ctx.fillStyle = '#000000';
            ctx.font = `bold ${fontPx}px ${FONT_YAHEI}`;
            ctx.textAlign = 'left';
            ctx.fillText(r.left.word, tableX + Math.round(10 * SCALE), curY + rowHPx / 2);

            if (r.left.pos && !r.left.isPhrase) {
              ctx.fillStyle = '#222222';
              ctx.font = `normal ${fontPx}px ${FONT_YAHEI}`;
              ctx.textAlign = 'center';
              ctx.fillText(r.left.pos, tableX + colW.word + colW.pos / 2, curY + rowHPx / 2);
            }

            ctx.fillStyle = '#000000';
            ctx.font = `normal ${fontPx}px ${FONT_YAHEI}`;
            ctx.textAlign = 'left';
            ctx.fillText(
              r.left.meaning,
              tableX + colW.word + colW.pos + Math.round(10 * SCALE),
              curY + rowHPx / 2
            );

            // 右侧内容
            if (r.right) {
              ctx.fillStyle = '#000000';
              ctx.font = `bold ${fontPx}px ${FONT_YAHEI}`;
              ctx.textAlign = 'left';
              ctx.fillText(
                r.right.word,
                tableX + halfW + Math.round(10 * SCALE),
                curY + rowHPx / 2
              );

              if (r.right.pos && !r.right.isPhrase) {
                ctx.fillStyle = '#222222';
                ctx.font = `normal ${fontPx}px ${FONT_YAHEI}`;
                ctx.textAlign = 'center';
                ctx.fillText(
                  r.right.pos,
                  tableX + halfW + colW.word + colW.pos / 2,
                  curY + rowHPx / 2
                );
              }

              ctx.fillStyle = '#000000';
              ctx.font = `normal ${fontPx}px ${FONT_YAHEI}`;
              ctx.textAlign = 'left';
              ctx.fillText(
                r.right.meaning,
                tableX + halfW + colW.word + colW.pos + Math.round(10 * SCALE),
                curY + rowHPx / 2
              );
            }

            curY += rowHPx;
          }
        });

        if (borderStyle !== 'clean') {
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = Math.round(2.5 * SCALE);
          ctx.strokeRect(tableX, tableTopY, tableW, curY - tableTopY);
        }
      }

      if (totalPages > 1) {
        ctx.fillStyle = '#444444';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `normal ${Math.round(13 * SCALE)}px ${FONT_YAHEI}`;
        ctx.fillText(
          `第 ${pageIndex + 1} 页 / 共 ${totalPages} 页`,
          WIDTH / 2,
          HEIGHT - Math.round(24 * SCALE)
        );
      }

      return canvas.toDataURL('image/png', 1.0);
    },
    [
      bookTitle,
      columnMode,
      layoutFlow,
      borderStyle,
      showTableHeader,
      resolvedConfig,
      leftToRightPages,
    ]
  );

  // scope = 'page' 只导出当前预览页，'all' 导出全部页
  const handleDownloadImages = async (scope: 'page' | 'all' = 'all') => {
    if (pageCount === 0) return;
    try {
      setIsExporting(true);
      setExportError(null);
      const baseName = bookTitle.trim() || '英语阅读生词背诵纸';

      const startIndex = scope === 'page' ? Math.min(Math.max(currentPage - 1, 0), pageCount - 1) : 0;
      const endIndex = scope === 'page' ? startIndex + 1 : pageCount;

      for (let i = startIndex; i < endIndex; i++) {
        const dataUrl = renderPageToCanvasDataUrl(i, pageCount);
        const link = document.createElement('a');
        link.download =
          pageCount > 1 ? `${baseName}_第${i + 1}页.png` : `${baseName}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (i < endIndex - 1) {
          await new Promise((r) => setTimeout(r, 150));
        }
      }
    } catch (err) {
      console.error('Export failed:', err);
      setExportError('图片导出失败，请重试。');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      data-english-scope="true"
      className="max-w-6xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5 flex-1 flex flex-col space-y-5"
    >
      <style>{`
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
          [data-dictation-paper] {
            box-shadow: none !important;
            border: 2px solid black !important;
            margin: 0 auto !important;
            padding: 10mm 10mm !important;
            width: 100% !important;
            max-width: 194mm !important;
            min-height: 277mm !important;
            box-sizing: border-box !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            background-color: #ffffff !important;
            color: #000000 !important;
          }
          .print-paper:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `}</style>

      <canvas ref={canvasRef} className="hidden" />

      {/* 顶部主导航栏 */}
      <header className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E2D8C8] shadow-xs no-print">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] text-[#4A3B2C] border border-[#DDD0BC] transition-colors cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回</span>
          </button>

          <div className="flex items-center gap-2">
            <h1 className="text-lg sm:text-xl font-bold text-[#1E1B18] tracking-tight">
              阅读生词复习与打印
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-700 border border-pink-200 font-bold hidden sm:inline-block">
              {units.length} 个单元 · {totalWordCount} 个生词
            </span>
          </div>
        </div>

        {/* 模式切换：复习模式 VS 选择打印 */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#FAF5EE] p-1 rounded-xl border border-[#E0D3C1]">
            <button
              type="button"
              onClick={() => setActiveTab('review')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'review'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-[#5A4D3E] hover:bg-white/80'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>单词复习</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('print')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'print'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-[#5A4D3E] hover:bg-white/80'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>选择打印 ({selectedWordsCount}词)</span>
            </button>
          </div>
        </div>
      </header>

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

      {/* ================= 模式 1：单词复习模式 ================= */}
      {activeTab === 'review' && (
        <div className="space-y-4 no-print">
          {/* 单元选择过滤卡片与工具条 */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4">
            {/* 单元标签切换 */}
            <div className="flex items-center justify-between flex-wrap gap-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-[#6B5B4B] flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>单元分类：</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedReviewUnitId('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedReviewUnitId === 'all'
                      ? 'bg-black text-white shadow-2xs'
                      : 'bg-[#FAF5EE] text-[#4A3B2C] hover:bg-[#EFE5D5] border border-[#DDD0BC]'
                  }`}
                >
                  全部单元 ({totalWordCount})
                </button>
                {units.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedReviewUnitId(u.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedReviewUnitId === u.id
                        ? 'bg-black text-white shadow-2xs'
                        : 'bg-[#FAF5EE] text-[#4A3B2C] hover:bg-[#EFE5D5] border border-[#DDD0BC]'
                    }`}
                  >
                    {u.title} ({u.words.length})
                  </button>
                ))}
              </div>

              {/* 跳转打印按钮 */}
              <button
                type="button"
                onClick={() => setActiveTab('print')}
                className="px-3.5 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>生成背诵纸 / 打印</span>
              </button>
            </div>

            {/* 搜索与背诵辅助控制 */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#F0E8DC]">
              <div className="relative flex-1 min-w-[200px] max-w-md">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="搜索生词、释义或短语..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-xl border border-[#D5C8B4] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-black font-medium"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHideMeaning(!hideMeaning);
                    setRevealedIds({});
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    hideMeaning
                      ? 'bg-pink-600 text-white border-pink-600 shadow-2xs'
                      : 'bg-[#FAF5EE] text-[#4A3B2C] border-[#DDD0BC] hover:bg-[#EFE5D5]'
                  }`}
                  title="隐藏中文，自我检验背诵"
                >
                  {hideMeaning ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{hideMeaning ? '已遮挡释义 (点击显现)' : '遮挡释义'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setHideWord(!hideWord);
                    setRevealedIds({});
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    hideWord
                      ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                      : 'bg-[#FAF5EE] text-[#4A3B2C] border-[#DDD0BC] hover:bg-[#EFE5D5]'
                  }`}
                  title="隐藏英文，看中文默写"
                >
                  {hideWord ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{hideWord ? '已遮挡英文 (点击显现)' : '遮挡英文'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 单词列表复习卡片 */}
          <div className="space-y-4">
            {filteredReviewUnits.map((u) => (
              <div
                key={u.id}
                className="bg-white rounded-2xl border border-[#E2D8C8] overflow-hidden shadow-xs"
              >
                <div className="bg-[#FAF6EE] px-4 py-2.5 border-b border-[#E8DCCF] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm sm:text-base text-[#2A231C]">
                      {u.title}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white text-[#6B5B4B] border border-[#DDD0BC] font-semibold">
                      {u.words.length} 个生词
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleUnitSelection(u.id);
                      setActiveTab('print');
                    }}
                    className="text-xs text-[#6B5B4B] hover:text-black hover:underline cursor-pointer font-bold"
                  >
                    单独打印此单元
                  </button>
                </div>

                <div className="divide-y divide-[#F2ECE3]">
                  {u.words.map((item, idx) => {
                    const isMeaningHidden = hideMeaning && !revealedIds[`m_${item.id}`];
                    const isWordHidden = hideWord && !revealedIds[`w_${item.id}`];

                    return (
                      <div
                        key={item.id}
                        className="p-3 sm:px-4 sm:py-3 flex items-center justify-between gap-3 hover:bg-[#FAF9F5] transition-colors"
                      >
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                          <span className="text-xs font-mono text-neutral-400 w-6 text-right shrink-0">
                            {idx + 1}
                          </span>

                          {/* 英文单词 */}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                onClick={() => hideWord && toggleReveal(`w_${item.id}`)}
                                className={`text-sm sm:text-base font-bold text-black ${
                                  isWordHidden
                                    ? 'blur-sm select-none cursor-pointer bg-neutral-200 px-2 rounded'
                                    : ''
                                }`}
                              >
                                {item.word}
                              </span>

                              {/* 词性：短语不显示词性 */}
                              {item.pos && !item.isPhrase && (
                                <span className="text-xs px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-700 font-semibold border border-neutral-200">
                                  {item.pos}
                                </span>
                              )}

                              <button
                                type="button"
                                onClick={() => speakWord(item.word)}
                                className="text-neutral-400 hover:text-black p-1 transition-colors cursor-pointer"
                                title="朗读发音"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 中文释义 */}
                        <div
                          onClick={() => hideMeaning && toggleReveal(`m_${item.id}`)}
                          className={`text-xs sm:text-sm text-neutral-800 text-right font-medium max-w-[45%] ${
                            isMeaningHidden
                              ? 'blur-sm select-none cursor-pointer bg-neutral-200 px-3 py-1 rounded'
                              : ''
                          }`}
                        >
                          {item.meaning}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 模式 2：选择打印与背诵纸预览 ================= */}
      {activeTab === 'print' && (
        <div className="space-y-5">
          {/* 单元分类选择栏（核心需求：按照单元的分类大小进行选择打印） */}
          <section className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4 no-print">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-pink-600" />
                <h2 className="text-sm sm:text-base font-bold text-[#1E1B18]">
                  选择打印单元
                </h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-700 border border-pink-200 font-bold">
                  已选 {selectedUnitsForPrintList.length} 个单元 · 共 {selectedWordsCount} 个生词 · 排版 {Math.max(1, pageCount)} 页
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSelectAllUnits}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] hover:bg-[#EFE5D5] border border-[#DDD0BC] text-xs font-bold text-[#4A3B2C] cursor-pointer"
                >
                  全选单元
                </button>
                <button
                  type="button"
                  onClick={handleClearAllUnits}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] hover:bg-[#EFE5D5] border border-[#DDD0BC] text-xs font-bold text-neutral-600 cursor-pointer"
                >
                  清空选择
                </button>
              </div>
            </div>

            {/* 单元多选复选框列表 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {units.map((u) => {
                const isChecked = !!selectedUnitIdsForPrint[u.id];
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => toggleUnitSelection(u.id)}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-pink-50/70 border-pink-300 text-pink-900 shadow-2xs'
                        : 'bg-[#FAF9F5] border-[#E5DACB] text-neutral-500 hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs sm:text-sm">{u.title}</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        {u.words.length} 个单词
                      </div>
                    </div>
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-pink-600 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-neutral-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 书名备注与表格打印选项 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-end pt-3 border-t border-[#F0E8DC]">
              <div className="lg:col-span-4 space-y-1.5">
                <label
                  htmlFor="print-book-title"
                  className="block text-xs sm:text-sm font-bold text-[#231F1A]"
                >
                  书名 / 顶端备注
                </label>
                <input
                  id="print-book-title"
                  type="text"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#D5C8B4] focus:outline-none focus:border-black font-bold text-xs sm:text-sm text-black bg-[#FAF9F5] focus:bg-white transition-colors"
                />
              </div>

              <div className="lg:col-span-8 flex flex-wrap items-center justify-start lg:justify-end gap-2">
                {/* 列数切换：单列铺满 / 双列 */}
                <div className="flex items-center gap-1 bg-[#FAF6EE] p-1 rounded-xl border border-[#E5DACB]">
                  <span className="text-xs font-bold text-[#5A4D3E] px-1">列数：</span>
                  <button
                    type="button"
                    onClick={() => { setColumnMode('single'); setCurrentPage(1); }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      columnMode === 'single'
                        ? 'bg-black text-white shadow-2xs'
                        : 'text-[#5A4D3E] hover:bg-white/70'
                    }`}
                    title="单列铺满整页，行距略宽"
                  >
                    单列
                  </button>
                  <button
                    type="button"
                    onClick={() => { setColumnMode('double'); setCurrentPage(1); }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      columnMode === 'double'
                        ? 'bg-black text-white shadow-2xs'
                        : 'text-[#5A4D3E] hover:bg-white/70'
                    }`}
                    title="双列排版"
                  >
                    双列
                  </button>
                </div>

                {/* 流向控制（从左到右 / 铺满左列再填右列） */}
                <div className="flex items-center gap-1 bg-[#FAF6EE] p-1 rounded-xl border border-[#E5DACB]">
                  <span className="text-xs font-bold text-[#5A4D3E] px-1">流向：</span>
                  <button
                    type="button"
                    onClick={() => setLayoutFlow('left_to_right')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      layoutFlow === 'left_to_right'
                        ? 'bg-black text-white shadow-2xs'
                        : 'text-[#5A4D3E] hover:bg-white/70'
                    }`}
                    title="横向从左到右填词"
                  >
                    从左到右
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutFlow('column_first')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      layoutFlow === 'column_first'
                        ? 'bg-black text-white shadow-2xs'
                        : 'text-[#5A4D3E] hover:bg-white/70'
                    }`}
                    title="铺满左边那一列，再铺满右边那一列"
                  >
                    铺满左列再填右列
                  </button>
                </div>

                {/* 字号调节 */}
                <div className="flex items-center gap-1 bg-[#FAF6EE] p-1 rounded-xl border border-[#E5DACB]">
                  <span className="text-xs font-bold text-[#5A4D3E] px-1">字号：</span>
                  {(
                    [
                      { key: 'auto', label: '智能一页纸' },
                      { key: 'xlarge', label: '超大' },
                      { key: 'large', label: '大号' },
                      { key: 'medium', label: '适中' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setFontPreset(opt.key)}
                      className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        fontPreset === opt.key
                          ? 'bg-black text-white shadow-2xs'
                          : 'text-[#5A4D3E] hover:bg-white/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* 边框 */}
                <div className="flex items-center gap-1 bg-[#FAF6EE] p-1 rounded-xl border border-[#E5DACB]">
                  <span className="text-xs font-bold text-[#5A4D3E] px-1">边框：</span>
                  {(
                    [
                      { key: 'grid', label: '经典网格' },
                      { key: 'rows', label: '横线表' },
                      { key: 'clean', label: '极简对齐' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setBorderStyle(opt.key)}
                      className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        borderStyle === opt.key
                          ? 'bg-black text-white shadow-2xs'
                          : 'text-[#5A4D3E] hover:bg-white/70'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* 导出操作按钮 */}
                <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
                  <button
                    type="button"
                    onClick={() => handleDownloadImages('page')}
                    disabled={selectedWordsCount === 0 || isExporting}
                    className="px-3.5 py-1.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold flex items-center gap-1 shadow-sm cursor-pointer disabled:opacity-40"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isExporting ? '生成中...' : '导出此页'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadImages('all')}
                    disabled={selectedWordsCount === 0 || isExporting}
                    className="px-3.5 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-900 text-white text-xs font-bold flex items-center gap-1 shadow-sm cursor-pointer disabled:opacity-40"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>导出全部</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 生成后的背诵纸 A4 预览 */}
          <section className="bg-[#EBE7DF] p-3 sm:p-6 rounded-2xl border border-[#D8CEBF] flex flex-col items-center gap-6 overflow-x-auto w-full print-page-wrapper">
            {selectedWordsCount === 0 ? (
              <div
                data-dictation-paper="true"
                style={{
                  colorScheme: 'light',
                  forcedColorAdjust: 'none',
                  backgroundColor: '#ffffff',
                  color: '#000000',
                  fontFamily: '"Microsoft YaHei", "微软雅黑", sans-serif',
                }}
                className="print-paper dictation-paper bg-white text-black border-2 border-black p-9 w-[820px] min-h-[1160px] flex flex-col items-center justify-center shadow-2xl shrink-0"
              >
                <div className="text-center text-neutral-500 space-y-2">
                  <p className="text-lg font-bold">请勾选需要打印的单元</p>
                  <p className="text-xs">
                    在上方单元列表中勾选 Unit 1 ~ Unit 5，系统将自动汇总生成标准 A4 背诵纸
                  </p>
                </div>
              </div>
            ) : columnMode === 'single' ? (
              // 单栏表格预览
              singleColPages.map((rows, pIdx) => (
                <div key={pIdx} className="flex flex-col items-center gap-2 w-full max-w-[820px]">
                  <div className="flex items-center justify-between w-full px-2 text-xs font-bold text-[#736353] no-print">
                    <span className="bg-white/95 px-3 py-1 rounded-full border border-[#DDD0BC] shadow-2xs">
                      第 {pIdx + 1} 页 / 共 {singleColPages.length} 页 · 字号 {resolvedConfig.fontPx}px · 单栏表格
                    </span>
                    <span className="text-neutral-500 font-mono">标准 A4 背诵纸</span>
                  </div>

                  <div
                    data-dictation-paper="true"
                    style={{
                      colorScheme: 'light',
                      forcedColorAdjust: 'none',
                      backgroundColor: '#ffffff',
                      color: '#000000',
                      borderColor: '#000000',
                      fontFamily: '"Microsoft YaHei", "微软雅黑", sans-serif',
                    }}
                    className="print-paper dictation-paper bg-white text-black border-2 border-black p-8 w-[820px] min-h-[1160px] flex flex-col justify-between shadow-2xl shrink-0 select-text"
                  >
                    <div className="flex-1 flex flex-col">
                      {bookTitle.trim() && (
                        <div
                          className={`text-center font-bold text-black border-b-2 border-black ${
                            pIdx === 0 ? 'text-[26px] pb-3 mb-4' : 'text-[19px] pb-2 mb-3'
                          }`}
                        >
                          {pIdx === 0
                            ? bookTitle.trim()
                            : `${bookTitle.trim()}（续第 ${pIdx + 1} 页）`}
                        </div>
                      )}

                      <table
                        className={`w-full border-collapse ${
                          borderStyle === 'grid'
                            ? 'border-2 border-black'
                            : borderStyle === 'rows'
                              ? 'border-y-2 border-black'
                              : 'border-0'
                        }`}
                        style={{ fontSize: `${resolvedConfig.fontPx}px` }}
                      >
                        {showTableHeader && (
                          <thead>
                            <tr className="bg-neutral-100 text-black border-b-2 border-black font-bold text-[0.88em]">
                              <th style={{ width: '38%' }} className="py-1.5 px-3 text-left border-r border-black/40">
                                单词 / 短语
                              </th>
                              <th style={{ width: '12%' }} className="py-1.5 px-2 text-center border-r border-black/40">
                                词性
                              </th>
                              <th style={{ width: '50%' }} className="py-1.5 px-3 text-left">
                                中文释义
                              </th>
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {rows.map((r) => {
                            if (r.type === 'unit') {
                              return (
                                <tr key={r.id} className="bg-neutral-100 font-bold border-y-2 border-black">
                                  <td colSpan={3} className="py-2 px-3 text-left tracking-wide">
                                    {r.title}
                                  </td>
                                </tr>
                              );
                            }
                            return (
                              <tr
                                key={r.id}
                                className={
                                  borderStyle === 'grid'
                                    ? 'border-b border-black'
                                    : borderStyle === 'rows'
                                      ? 'border-b border-neutral-300'
                                      : 'border-b border-transparent'
                                }
                              >
                                <td className={`py-1.5 px-3 font-bold text-black ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  {r.word.word}
                                </td>
                                <td className={`py-1.5 px-2 text-center text-neutral-800 ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  {!r.word.isPhrase ? r.word.pos : ''}
                                </td>
                                <td className="py-1.5 px-3 font-normal text-black">
                                  {r.word.meaning}
                                </td>
                              </tr>
                            );
                          })}
                          {/* 铺满单页：当行数较少时自动补足练习行，整页完全铺满 */}
                          {rows.length < 24 &&
                            Array.from({ length: 24 - rows.length }).map((_, padIdx) => (
                              <tr
                                key={`sc_pad_${padIdx}`}
                                className={
                                  borderStyle === 'grid'
                                    ? 'border-b border-black'
                                    : borderStyle === 'rows'
                                      ? 'border-b border-neutral-300'
                                      : 'border-b border-transparent'
                                }
                              >
                                <td className={`py-1.5 px-3 text-neutral-300 font-mono text-xs ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  [自测书写格]
                                </td>
                                <td className={`py-1.5 px-2 text-center ${borderStyle === 'grid' ? 'border-r border-black' : ''}`} />
                                <td className="py-1.5 px-3" />
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>

                    {singleColPages.length > 1 && (
                      <div className="pt-3 text-center text-[13px] text-neutral-700 font-medium">
                        第 {pIdx + 1} 页 / 共 {singleColPages.length} 页
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : layoutFlow === 'column_first' ? (
              // 铺满左列再填右列（列优先）
              columnFirstPages.map((pageData, pIdx) => (
                <div key={pIdx} className="flex flex-col items-center gap-2 w-full max-w-[820px]">
                  <div className="flex items-center justify-between w-full px-2 text-xs font-bold text-[#736353] no-print">
                    <span className="bg-white/95 px-3 py-1 rounded-full border border-[#DDD0BC] shadow-2xs">
                      第 {pIdx + 1} 页 / 共 {columnFirstPages.length} 页 · 字号 {resolvedConfig.fontPx}px · 铺满左列再填右列
                    </span>
                    <span className="text-neutral-500 font-mono">标准 A4 背诵纸</span>
                  </div>

                  <div
                    data-dictation-paper="true"
                    style={{
                      colorScheme: 'light',
                      forcedColorAdjust: 'none',
                      backgroundColor: '#ffffff',
                      color: '#000000',
                      borderColor: '#000000',
                      fontFamily: '"Microsoft YaHei", "微软雅黑", sans-serif',
                    }}
                    className="print-paper dictation-paper bg-white text-black border-2 border-black p-8 w-[820px] min-h-[1160px] flex flex-col justify-between shadow-2xl shrink-0 select-text"
                  >
                    <div className="flex-1 flex flex-col">
                      {bookTitle.trim() && (
                        <div
                          className={`text-center font-bold text-black border-b-2 border-black ${
                            pIdx === 0 ? 'text-[26px] pb-3 mb-4' : 'text-[19px] pb-2 mb-3'
                          }`}
                        >
                          {pIdx === 0
                            ? bookTitle.trim()
                            : `${bookTitle.trim()}（续第 ${pIdx + 1} 页）`}
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-x-5 items-start">
                        {/* 左侧表格 */}
                        <table
                          className={`w-full border-collapse ${
                            borderStyle === 'grid'
                              ? 'border-2 border-black'
                              : borderStyle === 'rows'
                                ? 'border-y-2 border-black'
                                : 'border-0'
                          }`}
                          style={{ fontSize: `${resolvedConfig.fontPx}px` }}
                        >
                          {showTableHeader && (
                            <thead>
                              <tr className="bg-neutral-100 text-black border-b-2 border-black font-bold text-[0.85em]">
                                <th style={{ width: '46%' }} className="py-1 px-2 text-left border-r border-black/40">单词 / 短语</th>
                                <th style={{ width: '14%' }} className="py-1 px-1 text-center border-r border-black/40">词性</th>
                                <th style={{ width: '40%' }} className="py-1 px-2 text-left">中文释义</th>
                              </tr>
                            </thead>
                          )}
                          <tbody>
                            {pageData.leftNodes.map((n) => {
                              if (n.kind === 'unit') {
                                return (
                                  <tr key={n.id} className="bg-neutral-100 font-bold border-y-2 border-black">
                                    <td colSpan={3} className="py-1.5 px-2 text-left tracking-wide">
                                      {n.title}
                                    </td>
                                  </tr>
                                );
                              }
                              return (
                                <tr
                                  key={n.id}
                                  className={
                                    borderStyle === 'grid'
                                      ? 'border-b border-black'
                                      : borderStyle === 'rows'
                                        ? 'border-b border-neutral-300'
                                        : 'border-b border-transparent'
                                  }
                                >
                                  <td className={`py-1.5 px-2 font-bold text-black ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                    {n.item.word}
                                  </td>
                                  <td className={`py-1.5 px-1 text-center text-neutral-800 ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                    {!n.item.isPhrase ? n.item.pos : ''}
                                  </td>
                                  <td className="py-1.5 px-2 font-normal text-black">
                                    {n.item.meaning}
                                  </td>
                                </tr>
                              );
                            })}
                            {pageData.leftNodes.length < 24 &&
                              Array.from({ length: 24 - pageData.leftNodes.length }).map((_, padIdx) => (
                                <tr
                                  key={`cfl_pad_${padIdx}`}
                                  className={
                                    borderStyle === 'grid'
                                      ? 'border-b border-black'
                                      : borderStyle === 'rows'
                                        ? 'border-b border-neutral-300'
                                        : 'border-b border-transparent'
                                  }
                                >
                                  <td className={`py-1.5 px-2 text-neutral-300 font-mono text-[11px] ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                    [自测格]
                                  </td>
                                  <td className={`py-1.5 px-1 text-center ${borderStyle === 'grid' ? 'border-r border-black' : ''}`} />
                                  <td className="py-1.5 px-2" />
                                </tr>
                              ))}
                          </tbody>
                        </table>

                        {/* 右侧表格 */}
                        <table
                          className={`w-full border-collapse ${
                            borderStyle === 'grid'
                              ? 'border-2 border-black'
                              : borderStyle === 'rows'
                                ? 'border-y-2 border-black'
                                : 'border-0'
                          }`}
                          style={{ fontSize: `${resolvedConfig.fontPx}px` }}
                        >
                          {showTableHeader && (
                            <thead>
                              <tr className="bg-neutral-100 text-black border-b-2 border-black font-bold text-[0.85em]">
                                <th style={{ width: '46%' }} className="py-1 px-2 text-left border-r border-black/40">单词 / 短语</th>
                                <th style={{ width: '14%' }} className="py-1 px-1 text-center border-r border-black/40">词性</th>
                                <th style={{ width: '40%' }} className="py-1 px-2 text-left">中文释义</th>
                              </tr>
                            </thead>
                          )}
                          <tbody>
                            {pageData.rightNodes.map((n) => {
                              if (n.kind === 'unit') {
                                return (
                                  <tr key={n.id} className="bg-neutral-100 font-bold border-y-2 border-black">
                                    <td colSpan={3} className="py-1.5 px-2 text-left tracking-wide">
                                      {n.title}
                                    </td>
                                  </tr>
                                );
                              }
                              return (
                                <tr
                                  key={n.id}
                                  className={
                                    borderStyle === 'grid'
                                      ? 'border-b border-black'
                                      : borderStyle === 'rows'
                                        ? 'border-b border-neutral-300'
                                        : 'border-b border-transparent'
                                  }
                                >
                                  <td className={`py-1.5 px-2 font-bold text-black ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                    {n.item.word}
                                  </td>
                                  <td className={`py-1.5 px-1 text-center text-neutral-800 ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                    {!n.item.isPhrase ? n.item.pos : ''}
                                  </td>
                                  <td className="py-1.5 px-2 font-normal text-black">
                                    {n.item.meaning}
                                  </td>
                                </tr>
                              );
                            })}
                            {pageData.rightNodes.length < 24 &&
                              Array.from({ length: 24 - pageData.rightNodes.length }).map((_, padIdx) => (
                                <tr
                                  key={`cfr_pad_${padIdx}`}
                                  className={
                                    borderStyle === 'grid'
                                      ? 'border-b border-black'
                                      : borderStyle === 'rows'
                                        ? 'border-b border-neutral-300'
                                        : 'border-b border-transparent'
                                  }
                                >
                                  <td className={`py-1.5 px-2 text-neutral-300 font-mono text-[11px] ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                    [自测格]
                                  </td>
                                  <td className={`py-1.5 px-1 text-center ${borderStyle === 'grid' ? 'border-r border-black' : ''}`} />
                                  <td className="py-1.5 px-2" />
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {columnFirstPages.length > 1 && (
                      <div className="pt-3 text-center text-[13px] text-neutral-700 font-medium">
                        第 {pIdx + 1} 页 / 共 {columnFirstPages.length} 页
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              // 双栏从左到右表格（默认）
              leftToRightPages.map((rows, pIdx) => (
                <div key={pIdx} className="flex flex-col items-center gap-2 w-full max-w-[820px]">
                  <div className="flex items-center justify-between w-full px-2 text-xs font-bold text-[#736353] no-print">
                    <span className="bg-white/95 px-3 py-1 rounded-full border border-[#DDD0BC] shadow-2xs">
                      第 {pIdx + 1} 页 / 共 {leftToRightPages.length} 页 · 字号 {resolvedConfig.fontPx}px · 从左到右双栏表格
                    </span>
                    <span className="text-neutral-500 font-mono">标准 A4 背诵纸</span>
                  </div>

                  <div
                    data-dictation-paper="true"
                    style={{
                      colorScheme: 'light',
                      forcedColorAdjust: 'none',
                      backgroundColor: '#ffffff',
                      color: '#000000',
                      borderColor: '#000000',
                      fontFamily: '"Microsoft YaHei", "微软雅黑", sans-serif',
                    }}
                    className="print-paper dictation-paper bg-white text-black border-2 border-black p-8 w-[820px] min-h-[1160px] flex flex-col justify-between shadow-2xl shrink-0 select-text"
                  >
                    <div className="flex-1 flex flex-col">
                      {bookTitle.trim() && (
                        <div
                          className={`text-center font-bold text-black border-b-2 border-black ${
                            pIdx === 0 ? 'text-[26px] pb-3 mb-4' : 'text-[19px] pb-2 mb-3'
                          }`}
                        >
                          {pIdx === 0
                            ? bookTitle.trim()
                            : `${bookTitle.trim()}（续第 ${pIdx + 1} 页）`}
                        </div>
                      )}

                      <table
                        className={`w-full border-collapse ${
                          borderStyle === 'grid'
                            ? 'border-2 border-black'
                            : borderStyle === 'rows'
                              ? 'border-y-2 border-black'
                              : 'border-0'
                        }`}
                        style={{ fontSize: `${resolvedConfig.fontPx}px` }}
                      >
                        {showTableHeader && (
                          <thead>
                            <tr className="bg-neutral-100 text-black border-b-2 border-black font-bold text-[0.85em]">
                              <th style={{ width: '23%' }} className="py-1 px-2 text-left border-r border-black/40">
                                单词 / 短语
                              </th>
                              <th style={{ width: '7%' }} className="py-1 px-1 text-center border-r border-black/40">
                                词性
                              </th>
                              <th style={{ width: '20%' }} className="py-1 px-2 text-left border-r-2 border-black">
                                中文释义
                              </th>
                              <th style={{ width: '23%' }} className="py-1 px-2 text-left border-r border-black/40">
                                单词 / 短语
                              </th>
                              <th style={{ width: '7%' }} className="py-1 px-1 text-center border-r border-black/40">
                                词性
                              </th>
                              <th style={{ width: '20%' }} className="py-1 px-2 text-left">
                                中文释义
                              </th>
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {rows.map((r) => {
                            if (r.type === 'unit') {
                              return (
                                <tr key={r.id} className="bg-neutral-100 font-bold border-y-2 border-black">
                                  <td colSpan={6} className="py-1.5 px-3 text-left tracking-wide">
                                    {r.title}
                                  </td>
                                </tr>
                              );
                            }

                            return (
                              <tr
                                key={r.id}
                                className={
                                  borderStyle === 'grid'
                                    ? 'border-b border-black'
                                    : borderStyle === 'rows'
                                      ? 'border-b border-neutral-300'
                                      : 'border-b border-transparent'
                                }
                              >
                                {/* 左半栏 */}
                                <td className={`py-1.5 px-2 font-bold text-black break-words ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  {r.left.word}
                                </td>
                                <td className={`py-1.5 px-1 text-center text-neutral-800 whitespace-nowrap ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  {!r.left.isPhrase ? r.left.pos : ''}
                                </td>
                                <td className={`py-1.5 px-2 font-normal text-black break-words ${borderStyle !== 'clean' ? 'border-r-2 border-black' : ''}`}>
                                  {r.left.meaning}
                                </td>

                                {/* 右半栏 */}
                                {r.right ? (
                                  <>
                                    <td className={`py-1.5 px-2 font-bold text-black break-words ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                      {r.right.word}
                                    </td>
                                    <td className={`py-1.5 px-1 text-center text-neutral-800 whitespace-nowrap ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                      {!r.right.isPhrase ? r.right.pos : ''}
                                    </td>
                                    <td className="py-1.5 px-2 font-normal text-black break-words">
                                      {r.right.meaning}
                                    </td>
                                  </>
                                ) : (
                                  <>
                                    <td className={borderStyle === 'grid' ? 'border-r border-black' : ''} />
                                    <td className={borderStyle === 'grid' ? 'border-r border-black' : ''} />
                                    <td />
                                  </>
                                )}
                              </tr>
                            );
                          })}
                          {/* 铺满单页：当行数较少时自动补足练习行，整页完全铺满 */}
                          {rows.length < 24 &&
                            Array.from({ length: 24 - rows.length }).map((_, padIdx) => (
                              <tr
                                key={`ltr_pad_${padIdx}`}
                                className={
                                  borderStyle === 'grid'
                                    ? 'border-b border-black'
                                    : borderStyle === 'rows'
                                      ? 'border-b border-neutral-300'
                                      : 'border-b border-transparent'
                                }
                              >
                                <td className={`py-1.5 px-2 text-neutral-300 font-mono text-[11px] ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  [自测格]
                                </td>
                                <td className={`py-1.5 px-1 text-center ${borderStyle === 'grid' ? 'border-r border-black' : ''}`} />
                                <td className={`py-1.5 px-2 ${borderStyle !== 'clean' ? 'border-r-2 border-black' : ''}`} />
                                <td className={`py-1.5 px-2 text-neutral-300 font-mono text-[11px] ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                  [自测格]
                                </td>
                                <td className={`py-1.5 px-1 text-center ${borderStyle === 'grid' ? 'border-r border-black' : ''}`} />
                                <td className="py-1.5 px-2" />
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>

                    {leftToRightPages.length > 1 && (
                      <div className="pt-3 text-center text-[13px] text-neutral-700 font-medium">
                        第 {pIdx + 1} 页 / 共 {leftToRightPages.length} 页
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default EnglishReadingVocabTool;
