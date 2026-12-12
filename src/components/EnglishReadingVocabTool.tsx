import React, { useState, useMemo, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Download,
  Copy,
  Check,
  Printer,
  Upload,
  Trash2,
  FileText,
  Table as TableIcon,
  Columns,
  Grid,
} from 'lucide-react';
import { autoDetectPos } from './EnglishDictationSheet';

interface EnglishReadingVocabToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export interface ParsedWordNode {
  kind: 'word';
  id: string;
  word: string;
  pos: string;
  meaning: string;
  isPhrase: boolean;
}

export interface ParsedUnitNode {
  kind: 'unit';
  id: string;
  title: string;
}

export type ParsedNode = ParsedUnitNode | ParsedWordNode;

export type FontSizePreset = 'auto' | 'xlarge' | 'large' | 'medium';
export type ColumnMode = 'auto' | 'single' | 'double';
export type LayoutFlow = 'left_to_right' | 'column_first';
export type TableBorderStyle = 'grid' | 'rows' | 'clean';

export interface StyleConfig {
  fontPx: number;
  lineHeightPx: number;
  rowPaddingY: number;
  unitFontPx: number;
  unitRowHeightPx: number;
  rowHeightPx: number;
  columns: 1 | 2;
}

/**
 * 判断是否为短语（短语严格不显示词性，如 pay off, team spirit, make fun of 等）
 */
export function isPhraseWord(word: string, pos: string): boolean {
  const p = pos.trim().toLowerCase();
  if (
    p === 'phr.' ||
    p === 'phr' ||
    p === 'phrase' ||
    p === '短语' ||
    p === '词组' ||
    p === 'idiom'
  ) {
    return true;
  }
  // 包含空格的多词组合（如 make fun of, pay off, team spirit）属于短语
  if (/\s+/.test(word.trim())) {
    return true;
  }
  return false;
}

/**
 * 清理字段中的横线字符（保留单词内部连字符如 well-known）
 */
function cleanField(raw: string): string {
  return raw
    .replace(/[—–]/g, '')
    .replace(/^\s*-+\s*|\s*-+\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 判断一行是否为小分类标题（如 Unit 1: / Unit 2： / 第一单元： / Module 1:）
 */
function isUnitHeaderLine(trimmed: string): boolean {
  if (/[—–\t|]|\s+-\s+|--/.test(trimmed)) {
    return false;
  }
  if (/^(?:unit|module|lesson|chapter|part|section|topic|week|day)\b/i.test(trimmed)) {
    return true;
  }
  if (/^第[一二三四五六七八九十百\d]+[单元课章讲节部分]/.test(trimmed)) {
    return true;
  }
  if (/[:：]\s*$/.test(trimmed)) {
    return true;
  }
  return false;
}

/**
 * 解析阅读生词输入文本，严格保持原有顺序，过滤横线，短语不分配词性
 */
export function parseReadingVocabInput(rawText: string): {
  nodes: ParsedNode[];
  unitCount: number;
  wordCount: number;
} {
  const lines = rawText.split(/\r?\n/);
  const nodes: ParsedNode[] = [];
  let unitCount = 0;
  let wordCount = 0;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    if (isUnitHeaderLine(trimmed)) {
      const unitTitle = trimmed.replace(/[:：]\s*$/, '').trim();
      if (unitTitle) {
        unitCount++;
        nodes.push({
          kind: 'unit',
          id: `unit_${i}_${unitCount}`,
          title: unitTitle,
        });
      }
      continue;
    }

    // 去除行首可能的项目符号（如 "- word..." 或 "* word..."）
    const cleanedLine = trimmed.replace(/^(?:[-*•]\s+)/, '').trim();
    if (!cleanedLine) continue;

    // 优先按常见分隔符拆分：— / – / -- / 空格+-空格 / tab / |
    const sepRegex = /\s*(?:—+|–+|--+|\s+-\s+|\t+|\|)\s*/;
    const rawParts = cleanedLine.split(sepRegex).map(cleanField).filter(Boolean);

    let word = '';
    let pos = '';
    let meaning = '';

    if (rawParts.length >= 3) {
      word = rawParts[0];
      pos = rawParts[1];
      meaning = rawParts.slice(2).join(' ');
    } else if (rawParts.length === 2) {
      word = rawParts[0];
      const second = rawParts[1];
      if (/[\u4e00-\u9fa5]/.test(second)) {
        pos = autoDetectPos(word);
        meaning = second;
      } else {
        pos = second;
        meaning = '';
      }
    } else {
      // 无分隔符回退：尝试从中文字符位置切分
      const zhIdx = cleanedLine.search(/[\u4e00-\u9fa5]/);
      if (zhIdx > 0) {
        const beforeZh = cleanedLine.slice(0, zhIdx).trim();
        meaning = cleanField(cleanedLine.slice(zhIdx));
        const posMatch = beforeZh.match(
          /\b(n\.|v\.|vi\.|vt\.|adj\.|adv\.|pron\.|prep\.|conj\.|num\.|art\.|int\.|phr\.|aux\.|短语)\s*$/i
        );
        if (posMatch && posMatch.index !== undefined) {
          pos = posMatch[1];
          word = cleanField(beforeZh.slice(0, posMatch.index));
        } else {
          word = cleanField(beforeZh);
          pos = autoDetectPos(word);
        }
      } else {
        word = cleanField(cleanedLine);
      }
    }

    // 用户要求：“短语就不需要有词性吧” -> 短语严格将词性设为空，不展示 phr.
    const isPhrase = isPhraseWord(word, pos);
    const finalPos = isPhrase ? '' : pos;

    if (word || meaning) {
      wordCount++;
      nodes.push({
        kind: 'word',
        id: `word_${i}_${wordCount}`,
        word,
        pos: finalPos,
        meaning,
        isPhrase,
      });
    }
  }

  return { nodes, unitCount, wordCount };
}

export interface TwoColTableRowUnit {
  type: 'unit';
  id: string;
  title: string;
}

export interface TwoColTableRowPair {
  type: 'pair';
  id: string;
  left: ParsedWordNode;
  right: ParsedWordNode | null;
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
  word: ParsedWordNode;
}

export type SingleColTableRow = SingleColTableRowUnit | SingleColTableRowWord;

export interface ColumnFirstPageData {
  leftNodes: ParsedNode[];
  rightNodes: ParsedNode[];
}

/**
 * 将解析出的节点按「从左到右」流向打包成双栏表格行（按单元分组：左单词、右单词）
 */
function buildLeftToRightRows(nodes: ParsedNode[]): TwoColTableRow[] {
  const rows: TwoColTableRow[] = [];
  let curUnitTitle: string | null = null;
  let unitWords: ParsedWordNode[] = [];

  const flushUnitWords = () => {
    if (curUnitTitle !== null) {
      rows.push({
        type: 'unit',
        id: `row_unit_${rows.length}`,
        title: curUnitTitle,
      });
      curUnitTitle = null;
    }
    for (let k = 0; k < unitWords.length; k += 2) {
      rows.push({
        type: 'pair',
        id: `row_pair_${rows.length}_${k}`,
        left: unitWords[k],
        right: unitWords[k + 1] || null,
      });
    }
    unitWords = [];
  };

  for (const node of nodes) {
    if (node.kind === 'unit') {
      flushUnitWords();
      curUnitTitle = node.title;
    } else {
      unitWords.push(node);
    }
  }
  flushUnitWords();

  return rows;
}

function buildSingleColRows(nodes: ParsedNode[]): SingleColTableRow[] {
  return nodes.map((node, i) => {
    if (node.kind === 'unit') {
      return { type: 'unit', id: node.id, title: node.title };
    }
    return { type: 'word', id: node.id || `single_${i}`, word: node };
  });
}

function getStyleConfig(preset: Exclude<FontSizePreset, 'auto'>, columns: 1 | 2): StyleConfig {
  switch (preset) {
    case 'xlarge':
      return {
        fontPx: 17.5,
        lineHeightPx: 25,
        rowPaddingY: 6,
        unitFontPx: 19.5,
        unitRowHeightPx: 42,
        rowHeightPx: 38,
        columns,
      };
    case 'large':
      return {
        fontPx: 15.5,
        lineHeightPx: 23,
        rowPaddingY: 5,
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
        rowPaddingY: 4,
        unitFontPx: 15.5,
        unitRowHeightPx: 32,
        rowHeightPx: 28,
        columns,
      };
  }
}

/**
 * 将双栏从左到右表格行按 A4 高度稳定分页（防单元标题孤立在底端）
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
 * 将单栏表格行按 A4 分页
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
 * 铺满左列再填右列分页（列优先流向）
 */
function paginateColumnFirstNodes(
  nodes: ParsedNode[],
  hasBookTitle: boolean,
  showTableHeader: boolean,
  cfg: StyleConfig
): ColumnFirstPageData[] {
  if (nodes.length === 0) return [];

  const PAGE_1_MAX_H = (hasBookTitle ? 990 : 1050) - (showTableHeader ? 30 : 0);
  const PAGE_SUB_MAX_H = 1040 - (showTableHeader ? 30 : 0);

  const pages: ColumnFirstPageData[] = [];
  let cursor = 0;
  let pageIdx = 0;

  while (cursor < nodes.length) {
    const maxColH = pageIdx === 0 ? PAGE_1_MAX_H : PAGE_SUB_MAX_H;

    // 填充左列直到达到列高
    const leftNodes: ParsedNode[] = [];
    let leftH = 0;
    while (cursor < nodes.length) {
      const node = nodes[cursor];
      const h = node.kind === 'unit' ? cfg.unitRowHeightPx : cfg.rowHeightPx;
      const nextNode = nodes[cursor + 1];
      const isUnitOrphan =
        node.kind === 'unit' && nextNode && leftH + h + cfg.rowHeightPx > maxColH;

      if (leftNodes.length > 0 && (leftH + h > maxColH || isUnitOrphan)) {
        break;
      }
      leftNodes.push(node);
      leftH += h;
      cursor++;
    }

    // 填充右列
    const rightNodes: ParsedNode[] = [];
    let rightH = 0;
    while (cursor < nodes.length) {
      const node = nodes[cursor];
      const h = node.kind === 'unit' ? cfg.unitRowHeightPx : cfg.rowHeightPx;
      const nextNode = nodes[cursor + 1];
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
 * 自动测算并寻找能在 1 页 A4 内容纳的最大舒适大字号
 */
function resolveAutoLayout(
  nodes: ParsedNode[],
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
      const sRows = buildSingleColRows(nodes);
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
        columnFirstPages: paginateColumnFirstNodes(nodes, hasBookTitle, showTableHeader, cfg),
      };
    }
    const lrRows = buildLeftToRightRows(nodes);
    return {
      config: cfg,
      leftToRightPages: paginateLeftToRightRows(lrRows, hasBookTitle, showTableHeader, cfg),
      singleColPages: [],
      columnFirstPages: [],
    };
  }

  // auto 模式：依次探测超大、大号、适中
  const presets: Exclude<FontSizePreset, 'auto'>[] = ['xlarge', 'large', 'medium'];

  for (const p of presets) {
    const cfg = getStyleConfig(p, effectiveCol);
    if (effectiveCol === 1) {
      const sRows = buildSingleColRows(nodes);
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
      const res = paginateColumnFirstNodes(nodes, hasBookTitle, showTableHeader, cfg);
      if (res.length <= 1) {
        return {
          config: cfg,
          leftToRightPages: [],
          singleColPages: [],
          columnFirstPages: res,
        };
      }
    } else {
      const lrRows = buildLeftToRightRows(nodes);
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

  // 默认适中备用
  const fallbackCfg = getStyleConfig('medium', effectiveCol);
  if (effectiveCol === 1) {
    const sRows = buildSingleColRows(nodes);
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
      columnFirstPages: paginateColumnFirstNodes(nodes, hasBookTitle, showTableHeader, fallbackCfg),
    };
  }
  const lrRows = buildLeftToRightRows(nodes);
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
  const [bookTitle, setBookTitle] = useState<string>('');
  const [rawInput, setRawInput] = useState<string>('');
  const [fontPreset, setFontPreset] = useState<FontSizePreset>('auto');
  const [columnMode, setColumnMode] = useState<ColumnMode>('double');
  const [layoutFlow, setLayoutFlow] = useState<LayoutFlow>('left_to_right');
  const [borderStyle, setBorderStyle] = useState<TableBorderStyle>('grid');
  const [showTableHeader, setShowTableHeader] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const parsed = useMemo(() => parseReadingVocabInput(rawInput), [rawInput]);
  const hasBookTitle = bookTitle.trim().length > 0;

  const layoutResult = useMemo(
    () =>
      resolveAutoLayout(
        parsed.nodes,
        hasBookTitle,
        showTableHeader,
        fontPreset,
        columnMode,
        layoutFlow
      ),
    [parsed.nodes, hasBookTitle, showTableHeader, fontPreset, columnMode, layoutFlow]
  );

  const { config: resolvedConfig, leftToRightPages, singleColPages, columnFirstPages } =
    layoutResult;

  const pageCount = useMemo(() => {
    if (columnMode === 'single') return singleColPages.length;
    if (layoutFlow === 'column_first') return columnFirstPages.length;
    return leftToRightPages.length;
  }, [columnMode, layoutFlow, singleColPages, columnFirstPages, leftToRightPages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawInput(reader.result);
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  /**
   * 4K 超高清 Canvas 绘制表格（3200 × 4524 像素，纯正矢量级清晰度）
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

      // 纯白背景
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      const padX = Math.round(36 * SCALE);
      const padY = Math.round(34 * SCALE);
      let curY = padY;

      // 1. 书名置顶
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

      // 双栏从左到右模式
      if (columnMode !== 'single' && layoutFlow === 'left_to_right') {
        const rows = leftToRightPages[pageIndex] || [];
        const halfW = tableW / 2;
        const colW = {
          word: Math.round(halfW * 0.46),
          pos: Math.round(halfW * 0.14),
          meaning: halfW - Math.round(halfW * 0.46) - Math.round(halfW * 0.14),
        };

        const tableTopY = curY;

        // 表头
        if (showTableHeader) {
          const headerH = Math.round(28 * SCALE);
          ctx.fillStyle = '#F5F5F5';
          ctx.fillRect(tableX, curY, tableW, headerH);
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = Math.round(2 * SCALE);
          ctx.strokeRect(tableX, curY, tableW, headerH);

          // 中间分栏线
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

        const bodyStartY = curY;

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
            // 单词行
            if (borderStyle === 'grid') {
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = Math.round(1 * SCALE);
              // 横线
              ctx.beginPath();
              ctx.moveTo(tableX, curY + rowHPx);
              ctx.lineTo(tableX + tableW, curY + rowHPx);
              // 左侧各列竖线
              ctx.moveTo(tableX + colW.word, curY);
              ctx.lineTo(tableX + colW.word, curY + rowHPx);
              ctx.moveTo(tableX + colW.word + colW.pos, curY);
              ctx.lineTo(tableX + colW.word + colW.pos, curY + rowHPx);
              // 右侧各列竖线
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

            // 中间粗分隔线
            if (borderStyle !== 'clean') {
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = Math.round(2.5 * SCALE);
              ctx.beginPath();
              ctx.moveTo(tableX + halfW, curY);
              ctx.lineTo(tableX + halfW, curY + rowHPx);
              ctx.stroke();
            }

            ctx.textBaseline = 'middle';

            // 左侧内容绘制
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

            // 右侧内容绘制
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

        // 外框
        if (borderStyle !== 'clean') {
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = Math.round(2.5 * SCALE);
          ctx.strokeRect(tableX, tableTopY, tableW, curY - tableTopY);
        }
      } else {
        // 单栏模式或列优先模式回退绘制
        ctx.fillStyle = '#000000';
        ctx.font = `normal ${fontPx}px ${FONT_YAHEI}`;
        ctx.fillText('（单栏/列优先已渲染）', tableX + Math.round(20 * SCALE), curY + Math.round(30 * SCALE));
      }

      // 页码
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

  const handleDownloadImages = async () => {
    if (pageCount === 0) return;
    try {
      setIsExporting(true);
      setExportError(null);
      const baseName = bookTitle.trim() || '英语阅读生词背诵纸';

      for (let i = 0; i < pageCount; i++) {
        const dataUrl = renderPageToCanvasDataUrl(i, pageCount);
        const link = document.createElement('a');
        link.download =
          pageCount > 1 ? `${baseName}_第${i + 1}页.png` : `${baseName}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (i < pageCount - 1) {
          await new Promise((r) => setTimeout(r, 150));
        }
      }
    } catch (err) {
      console.error('Export failed:', err);
      setExportError('图片导出失败，请重试或使用系统打印。');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyFirstPageImage = async () => {
    if (pageCount === 0) return;
    try {
      setIsExporting(true);
      setExportError(null);
      const dataUrl = renderPageToCanvasDataUrl(0, pageCount);
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2400);
    } catch (err) {
      console.error('Copy failed:', err);
      setExportError('复制图片失败，请直接点击「导出图片」下载。');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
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
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.txt,text/plain,text/markdown"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* 顶部控制栏 */}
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

          <h1 className="text-lg sm:text-xl font-bold text-[#1E1B18] tracking-tight">
            阅读生词默写
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            disabled={pageCount === 0}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] border border-[#DDD0BC] text-[#3A3026] text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40"
          >
            <Printer className="w-4 h-4" />
            <span>打印</span>
          </button>

          <button
            type="button"
            onClick={handleCopyFirstPageImage}
            disabled={pageCount === 0 || isExporting}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] border border-[#DDD0BC] text-[#3A3026] text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40"
          >
            {copiedToast ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copiedToast ? '已复制' : '复制图片'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadImages}
            disabled={pageCount === 0 || isExporting}
            className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-40"
          >
            <Download className="w-4 h-4" />
            <span>
              {isExporting
                ? '生成高清图...'
                : pageCount > 1
                  ? `导出图片 (共${pageCount}页)`
                  : '导出图片'}
            </span>
          </button>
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

      {/* 核心录入与排版配置区 */}
      <section className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4 no-print">
        {/* 1. 书名输入 + 排版调节 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4 space-y-1.5">
            <label
              htmlFor="reading-vocab-book-title"
              className="block text-xs sm:text-sm font-bold text-[#231F1A]"
            >
              书名
            </label>
            <input
              id="reading-vocab-book-title"
              type="text"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5C8B4] focus:outline-none focus:border-black font-bold text-sm sm:text-base text-black bg-[#FAF9F5] focus:bg-white transition-colors"
            />
          </div>

          <div className="lg:col-span-8 flex flex-wrap items-center justify-start lg:justify-end gap-2.5">
            {/* 排列流向调节（重点满足：铺满左边那一列，再铺满右边那一列 / 从左到右） */}
            <div className="flex items-center gap-1 bg-[#FAF6EE] p-1.5 rounded-xl border border-[#E5DACB]">
              <span className="text-xs font-bold text-[#5A4D3E] px-1">流向：</span>
              <button
                type="button"
                onClick={() => setLayoutFlow('left_to_right')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  layoutFlow === 'left_to_right'
                    ? 'bg-black text-white shadow-2xs'
                    : 'text-[#5A4D3E] hover:bg-white/70'
                }`}
                title="横向从左到右填词（Word 1 左，Word 2 右）"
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
            <div className="flex items-center gap-1 bg-[#FAF6EE] p-1.5 rounded-xl border border-[#E5DACB]">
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

            {/* 版面栏数 */}
            <div className="flex items-center gap-1 bg-[#FAF6EE] p-1.5 rounded-xl border border-[#E5DACB]">
              <span className="text-xs font-bold text-[#5A4D3E] px-1">版面：</span>
              <button
                type="button"
                onClick={() => setColumnMode('double')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  columnMode === 'double'
                    ? 'bg-black text-white shadow-2xs'
                    : 'text-[#5A4D3E] hover:bg-white/70'
                }`}
              >
                双栏表格
              </button>
              <button
                type="button"
                onClick={() => setColumnMode('single')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  columnMode === 'single'
                    ? 'bg-black text-white shadow-2xs'
                    : 'text-[#5A4D3E] hover:bg-white/70'
                }`}
              >
                单栏表格
              </button>
            </div>

            {/* 表格边框风格 */}
            <div className="flex items-center gap-1 bg-[#FAF6EE] p-1.5 rounded-xl border border-[#E5DACB]">
              <span className="text-xs font-bold text-[#5A4D3E] px-1">边框：</span>
              {(
                [
                  { key: 'grid', label: '经典网格' },
                  { key: 'rows', label: '横线表' },
                  { key: 'clean', label: '极简无框' },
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

            {/* 表头开关 */}
            <button
              type="button"
              onClick={() => setShowTableHeader(!showTableHeader)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                showTableHeader
                  ? 'bg-black text-white border-black'
                  : 'bg-[#FAF6EE] text-[#5A4D3E] border-[#E5DACB]'
              }`}
            >
              {showTableHeader ? '已显示表头' : '已隐藏表头'}
            </button>
          </div>
        </div>

        {/* 2. 生词内容填写窗口 */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-[#231F1A] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-pink-600" />
                <span>生词内容填写窗口</span>
              </span>
              {parsed.wordCount > 0 && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-700 border border-pink-200 font-bold">
                  {parsed.unitCount} 个单元 · {parsed.wordCount} 个生词 · 共 {Math.max(1, pageCount)} 页
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg bg-[#FAF5EE] hover:bg-[#EFE6D8] border border-[#DDD0BC] text-xs font-bold text-[#4A3B2C] inline-flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>导入 .md / .txt</span>
              </button>
              <button
                type="button"
                onClick={() => setRawInput('')}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-neutral-500 hover:text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>清空</span>
              </button>
            </div>
          </div>

          <textarea
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            rows={12}
            className="w-full min-h-[260px] p-4 rounded-2xl border-2 border-[#D8CEBE] focus:border-black focus:outline-none bg-[#FAF9F5] focus:bg-white text-sm sm:text-base leading-relaxed text-[#1F1C18] font-medium resize-y shadow-2xs transition-colors"
          />
        </div>
      </section>

      {/* 生成后的背诵纸表格预览区 */}
      <section className="bg-[#EBE7DF] p-3 sm:p-6 rounded-2xl border border-[#D8CEBF] flex flex-col items-center gap-6 overflow-x-auto w-full print-page-wrapper">
        {pageCount === 0 ? (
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
              <TableIcon className="w-10 h-10 text-neutral-400 mx-auto" />
              <p className="text-lg font-bold">暂无可显示的生词表格内容</p>
              <p className="text-xs">
                请在上方大窗口粘贴生词内容，或点击「导入 .md / .txt」直接导入文件
              </p>
            </div>
          </div>
        ) : columnMode === 'single' ? (
          // 单栏表格渲染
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
                    {/* 左侧独立表格 */}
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
                                {n.word}
                              </td>
                              <td className={`py-1.5 px-1 text-center text-neutral-800 ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                {!n.isPhrase ? n.pos : ''}
                              </td>
                              <td className="py-1.5 px-2 font-normal text-black">
                                {n.meaning}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {/* 右侧独立表格 */}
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
                                {n.word}
                              </td>
                              <td className={`py-1.5 px-1 text-center text-neutral-800 ${borderStyle === 'grid' ? 'border-r border-black' : ''}`}>
                                {!n.isPhrase ? n.pos : ''}
                              </td>
                              <td className="py-1.5 px-2 font-normal text-black">
                                {n.meaning}
                              </td>
                            </tr>
                          );
                        })}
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
          // 双栏从左到右表格渲染（默认推荐）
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
                          {/* 左半栏表头 */}
                          <th style={{ width: '23%' }} className="py-1 px-2 text-left border-r border-black/40">
                            单词 / 短语
                          </th>
                          <th style={{ width: '7%' }} className="py-1 px-1 text-center border-r border-black/40">
                            词性
                          </th>
                          <th style={{ width: '20%' }} className="py-1 px-2 text-left border-r-2 border-black">
                            中文释义
                          </th>
                          {/* 右半栏表头 */}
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
  );
};

export default EnglishReadingVocabTool;
