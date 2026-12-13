import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Search,
  Shuffle,
  Check,
  X,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { WENYAN_ZICI_QUIZ_BANK } from '../data/wenyanZiciQuizBank';
import { GradeType, VolumeType, ZiciChoiceQuestion } from '../types';
import { renderMarkedSentence } from '../utils/ziciMarkRenderer';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export interface PreparedZiciQuestion {
  id: string;
  globalIndex: number;
  word: string;
  articleTitle: string;
  gradeLabel: string;
  sentenceWithMark: string;
  displayOptions: { letter: string; text: string }[];
  correctLetter: string;
  answerBrief: string;
  isTongjia?: boolean;
  maxOptLen: number;
}

export interface ZiciCatalogWord {
  word: string;
  count: number;
  sampleMeanings: string;
  articles: string[];
  gradeLabels: string[];
}

const GRADE_LABEL_MAP: Record<GradeType, string> = {
  grade7: '七年级',
  grade8: '八年级',
  grade9: '九年级',
};

const VOL_LABEL_MAP: Record<VolumeType, string> = {
  vol1: '上册',
  vol2: '下册',
};

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffleIndices(length: number, seedStr: string): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  let state = hashString(seedStr) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    const j = (state >>> 0) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 构建去重后的重点字词目录，供在默写表页面内自由增删字词
 */
export function getZiciWordCatalog(): ZiciCatalogWord[] {
  const map = new Map<
    string,
    {
      seenKeys: Set<string>;
      meanings: Set<string>;
      articles: Set<string>;
      gradeLabels: Set<string>;
    }
  >();

  for (const q of WENYAN_ZICI_QUIZ_BANK) {
    let entry = map.get(q.word);
    if (!entry) {
      entry = {
        seenKeys: new Set(),
        meanings: new Set(),
        articles: new Set(),
        gradeLabels: new Set(),
      };
      map.set(q.word, entry);
    }
    const dedup = `${q.articleTitle}::${q.word}::${q.sentenceWithMark}`;
    if (!entry.seenKeys.has(dedup)) {
      entry.seenKeys.add(dedup);
      entry.meanings.add(q.answerBrief);
      entry.articles.add(q.articleTitle);
      entry.gradeLabels.add(q.gradeLabel);
    }
  }

  return Array.from(map.entries()).map(([word, v]) => ({
    word,
    count: v.seenKeys.size,
    sampleMeanings: Array.from(v.meanings).slice(0, 3).join(' / '),
    articles: Array.from(v.articles),
    gradeLabels: Array.from(v.gradeLabels),
  }));
}

/**
 * 严格按用户选择字词的先后顺序出题；每个字词最多输出 questionsPerWord 道（上限 20）
 */
export function buildZiciChoiceQuestions(params: {
  selectedWords: string[];
  questionsPerWord: number;
  shuffleOptions: boolean;
  shuffleSeed: number;
  scopedGrade?: GradeType | 'all';
  scopedVolume?: VolumeType | 'all';
  onlyScopedScope?: boolean;
}): PreparedZiciQuestion[] {
  const {
    selectedWords,
    questionsPerWord,
    shuffleOptions,
    shuffleSeed,
    scopedGrade = 'all',
    scopedVolume = 'all',
    onlyScopedScope = false,
  } = params;

  const cap = Math.max(1, Math.min(20, questionsPerWord || 20));
  const gradePrefix = scopedGrade !== 'all' ? GRADE_LABEL_MAP[scopedGrade] : '';
  const volSuffix = scopedVolume !== 'all' ? VOL_LABEL_MAP[scopedVolume] : '';

  const matchesScope = (q: ZiciChoiceQuestion) => {
    if (gradePrefix && !q.gradeLabel.includes(gradePrefix)) return false;
    if (volSuffix && !q.gradeLabel.includes(volSuffix)) return false;
    return true;
  };

  // 建立 word -> 去重题目数组索引
  const bankByWord = new Map<string, ZiciChoiceQuestion[]>();
  const seenPerWord = new Map<string, Set<string>>();

  for (const q of WENYAN_ZICI_QUIZ_BANK) {
    let list = bankByWord.get(q.word);
    let seen = seenPerWord.get(q.word);
    if (!list || !seen) {
      list = [];
      seen = new Set();
      bankByWord.set(q.word, list);
      seenPerWord.set(q.word, seen);
    }
    const dedup = `${q.articleTitle}::${q.word}::${q.sentenceWithMark}`;
    if (!seen.has(dedup)) {
      seen.add(dedup);
      list.push(q);
    }
  }

  const result: PreparedZiciQuestion[] = [];
  let globalIdx = 0;

  for (const word of selectedWords) {
    const rawList = bankByWord.get(word) || [];
    if (rawList.length === 0) continue;

    let orderedList: ZiciChoiceQuestion[];
    if (onlyScopedScope && (gradePrefix || volSuffix)) {
      orderedList = rawList.filter(matchesScope);
    } else if (gradePrefix || volSuffix) {
      // 当前年级/分册优先，同时保留其余篇目的同字题目
      const scoped = rawList.filter(matchesScope);
      const others = rawList.filter((q) => !matchesScope(q));
      orderedList = [...scoped, ...others];
    } else {
      orderedList = rawList;
    }

    const picked = orderedList.slice(0, cap);

    for (const q of picked) {
      const order = shuffleOptions
        ? deterministicShuffleIndices(6, `${shuffleSeed}:${q.id}:${globalIdx}`)
        : [0, 1, 2, 3, 4, 5];

      const displayOptions = order.map((origIdx, dispIdx) => ({
        letter: OPTION_LETTERS[dispIdx],
        text: q.options[origIdx] || '',
      }));
      const correctPos = order.indexOf(0);
      const correctLetter = OPTION_LETTERS[correctPos >= 0 ? correctPos : 0];
      const maxOptLen = Math.max(...displayOptions.map((o) => o.text.length));

      result.push({
        id: `${q.id}_${globalIdx}`,
        globalIndex: globalIdx,
        word: q.word,
        articleTitle: q.articleTitle,
        gradeLabel: q.gradeLabel,
        sentenceWithMark: q.sentenceWithMark,
        displayOptions,
        correctLetter,
        answerBrief: q.answerBrief,
        isTongjia: q.isTongjia,
        maxOptLen,
      });
      globalIdx++;
    }
  }

  return result;
}

/**
 * 计算单道选择题高度（用于标准 A4 分页）
 */
function estimateZiciQuestionHeight(
  q: PreparedZiciQuestion,
  density: 'large' | 'medium' | 'compact'
): number {
  const cleanLen = q.sentenceWithMark.replace(/[【】]/g, '').length + q.articleTitle.length + 10;
  const charsPerLine = density === 'large' ? 38 : density === 'medium' ? 44 : 50;
  const sentenceLines = Math.max(1, Math.ceil(cleanLen / charsPerLine));

  const optionCols = q.maxOptLen > 12 ? 2 : 3;
  const optionRows = Math.ceil(6 / optionCols);

  const sentenceLineH = density === 'large' ? 25 : density === 'medium' ? 22 : 19;
  const optRowH = density === 'large' ? 23 : density === 'medium' ? 20 : 17;
  const answerRowH = density === 'large' ? 22 : density === 'medium' ? 19 : 17;
  const paddingBottom = density === 'large' ? 16 : density === 'medium' ? 12 : 8;

  return sentenceLines * sentenceLineH + optionRows * optRowH + answerRowH + paddingBottom;
}

export function paginateZiciChoiceQuestions(
  questions: PreparedZiciQuestion[],
  density: 'large' | 'medium' | 'compact'
): PreparedZiciQuestion[][] {
  if (questions.length === 0) return [];

  // 必须以“已铺满一页为主，先铺满一页，绝不留空”：
  // 1. 若总题数 <= 8 题，无论字号如何，保证完整排在第 1 页内！
  if (questions.length <= 8) {
    return [questions];
  }

  // 2. 超出 8 题时，第 1 页严格贪心填满（最多可容纳 8 题），剩余题目才进入第 2 页
  const PAGE_1_MAX_H = 880;
  const PAGE_SUB_MAX_H = 920;
  const pages: PreparedZiciQuestion[][] = [];
  let current: PreparedZiciQuestion[] = [];
  let currentH = 0;

  for (const q of questions) {
    const qH = estimateZiciQuestionHeight(q, density);
    const maxH = pages.length === 0 ? PAGE_1_MAX_H : PAGE_SUB_MAX_H;
    // 每页最多 8 题，达到 8 题或高度超标时才换页
    if (current.length > 0 && (currentH + qH > maxH || current.length >= 8)) {
      pages.push(current);
      current = [q];
      currentH = qH;
    } else {
      current.push(q);
      currentH += qH;
    }
  }

  if (current.length > 0) {
    pages.push(current);
  }

  return pages;
}

interface ZiciChoiceControlsProps {
  sheetTitle: string;
  onSheetTitleChange: (title: string) => void;
  selectedWords: string[];
  onAddWord: (word: string) => void;
  onRemoveWord: (word: string) => void;
  onMoveWord: (index: number, direction: -1 | 1) => void;
  onClearWords: () => void;
  questionsPerWord: number;
  onQuestionsPerWordChange: (count: number) => void;
  shuffleOptions: boolean;
  onToggleShuffleOptions: () => void;
  onReshuffleSeed: () => void;
  showAnswers: boolean;
  onToggleShowAnswers: () => void;
  hasScopeFilter: boolean;
  onlyScopedScope: boolean;
  onToggleOnlyScopedScope: () => void;
  totalQuestions: number;
}

export const ZiciChoiceControls: React.FC<ZiciChoiceControlsProps> = ({
  sheetTitle,
  onSheetTitleChange,
  selectedWords,
  onAddWord,
  onRemoveWord,
  onMoveWord,
  onClearWords,
  questionsPerWord,
  onQuestionsPerWordChange,
  shuffleOptions,
  onToggleShuffleOptions,
  onReshuffleSeed,
  showAnswers,
  onToggleShowAnswers,
  hasScopeFilter,
  onlyScopedScope,
  onToggleOnlyScopedScope,
  totalQuestions,
}) => {
  const [wordSearch, setWordSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showDropdown) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [showDropdown]);

  const catalog = useMemo(() => getZiciWordCatalog(), []);

  const searchMatches = useMemo(() => {
    const q = wordSearch.trim().toLowerCase();
    if (!q) return catalog.slice(0, 24);
    return catalog
      .filter(
        (c) =>
          c.word.toLowerCase().includes(q) ||
          c.sampleMeanings.toLowerCase().includes(q) ||
          c.articles.some((a) => a.toLowerCase().includes(q))
      )
      .slice(0, 36);
  }, [catalog, wordSearch]);

  const selectedSet = useMemo(() => new Set(selectedWords), [selectedWords]);

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-4 no-print">
      {/* 标题与快捷出题选项 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#EFE8DD] pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-bold text-[#3B2F23] shrink-0">试卷大标题：</span>
          <input
            type="text"
            value={sheetTitle}
            onChange={(e) => onSheetTitleChange(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#DDD0BC] font-serif font-bold text-sm text-black bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-red-600 w-72 sm:w-96"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onToggleShuffleOptions}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer inline-flex items-center gap-1 transition-all ${
              shuffleOptions
                ? 'bg-[#FAF1F0] text-[#8C2E22] border-[#ECCDC7]'
                : 'bg-white text-[#55473A] border-[#DDD0BC]'
            }`}
            title="开启后将打乱 A-F 六个选项顺序"
          >
            {shuffleOptions ? <Shuffle className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
            <span>{shuffleOptions ? '已打乱 A-F 选项' : '原序(A为正答)'}</span>
          </button>

          {shuffleOptions && (
            <button
              type="button"
              onClick={onReshuffleSeed}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-[#F3ECE0] text-[#55473A] border border-[#DDD0BC] cursor-pointer inline-flex items-center gap-1"
              title="重新洗牌所有题目的选项位置"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#A33526]" />
              <span>重排选项</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleShowAnswers}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer inline-flex items-center gap-1 transition-all ${
              showAnswers
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-white text-[#55473A] border-[#DDD0BC]'
            }`}
            title="控制每道题下方是否直接印出正确答案"
          >
            {showAnswers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showAnswers ? '题下显示答案' : '隐藏答案(作答版)'}</span>
          </button>

          {hasScopeFilter && (
            <button
              type="button"
              onClick={onToggleOnlyScopedScope}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer inline-flex items-center gap-1 transition-all ${
                onlyScopedScope
                  ? 'bg-[#2B5E52] text-white border-[#20493F]'
                  : 'bg-white text-[#55473A] border-[#DDD0BC]'
              }`}
              title="切换仅包含选定年级分册还是包含全套教材的同字不同篇例题"
            >
              <span>{onlyScopedScope ? '仅当前年级分册' : '包含跨篇全部出现'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 添加重点字词搜索框 + 每字出题数（上限20） */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
        <div ref={dropdownContainerRef} className="lg:col-span-7 relative">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={wordSearch}
              onFocus={() => setShowDropdown(true)}
              onChange={(e) => {
                setWordSearch(e.target.value);
                setShowDropdown(true);
              }}
              placeholder="添加或追加重点字词（支持输入汉字、释义或篇名，如：期、去、说、岳阳楼记...）"
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#DDD0BC] font-sans font-bold text-xs sm:text-sm bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-red-600"
            />
          </div>

          {showDropdown && (
            <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[#D8CEBE] shadow-2xl p-2.5 max-h-72 overflow-y-auto space-y-1 font-sans">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#EFE8DD] text-xs font-bold text-[#736353] px-1">
                <span>点击字词即可按顺序加入出题列表（共收录 {catalog.length} 词）</span>
                <button
                  type="button"
                  onClick={() => setShowDropdown(false)}
                  className="text-neutral-400 hover:text-black cursor-pointer"
                >
                  关闭
                </button>
              </div>
              {searchMatches.length === 0 ? (
                <div className="py-5 text-center text-xs text-neutral-400">
                  未匹配到重点字词
                </div>
              ) : (
                searchMatches.map((item) => {
                  const already = selectedSet.has(item.word);
                  return (
                    <button
                      key={item.word}
                      type="button"
                      disabled={already}
                      onClick={() => onAddWord(item.word)}
                      className={`w-full text-left px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-xs transition-all ${
                        already
                          ? 'bg-neutral-50 text-neutral-400 cursor-default'
                          : 'hover:bg-[#FAF6EC] text-[#1F1C18] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-serif font-black text-base text-[#A33526] shrink-0">
                          {item.word}
                        </span>
                        <span className="truncate text-[#5C4A3A] font-semibold">
                          {item.sampleMeanings}
                        </span>
                        <span className="text-[11px] text-neutral-400 truncate hidden sm:inline">
                          ({item.articles.slice(0, 2).join('、')})
                        </span>
                      </div>
                      <span className="shrink-0 text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAF4EA] text-[#8A5A2B]">
                        {already ? (
                          <span className="inline-flex items-center gap-0.5 text-emerald-700">
                            <Check className="w-3 h-3" /> 已选
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5">
                            <Plus className="w-3 h-3" /> {item.count}题
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* 每字题目数量选择（1~20） */}
        <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-1.5 flex-wrap bg-[#FAF8F3] px-3 py-1.5 rounded-xl border border-[#EADCC8]">
          <span className="text-xs font-bold text-[#5A4B3C]">每字题数(上限20)：</span>
          {[1, 3, 5, 10, 20].map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => onQuestionsPerWordChange(cnt)}
              className={`px-2 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer border transition-all ${
                questionsPerWord === cnt
                  ? 'bg-[#A33526] text-white border-[#8C2E22]'
                  : 'bg-white text-[#55473A] hover:bg-[#F3ECE0] border-[#DDD0BC]'
              }`}
            >
              {cnt}
            </button>
          ))}
          <input
            type="number"
            min={1}
            max={20}
            value={questionsPerWord}
            onChange={(e) => {
              const n = parseInt(e.target.value, 10);
              if (!Number.isNaN(n)) {
                onQuestionsPerWordChange(Math.max(1, Math.min(20, n)));
              }
            }}
            className="w-14 px-1.5 py-1 rounded-lg border border-[#DDD0BC] bg-white text-xs font-mono font-bold text-center"
            title="自定义每字出题数（1-20）"
          />
        </div>
      </div>

      {/* 已选字词排序展示（严格遵循用户选字顺序，支持微调先后顺序或删除） */}
      <div className="bg-[#FAF8F3] p-3 rounded-xl border border-[#EADCC8] space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-bold text-[#7C2D12]">
            出题字词顺序（共 {selectedWords.length} 词 · 生成 {totalQuestions} 道六选一题目）：
          </span>
          {selectedWords.length > 0 && (
            <button
              type="button"
              onClick={onClearWords}
              className="text-xs font-bold text-rose-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清空全部</span>
            </button>
          )}
        </div>

        {selectedWords.length === 0 ? (
          <p className="text-xs text-[#786B5D] py-1">
            暂未选择字词，请在上方搜索框添加重点字词，或返回「文言文研习 → 重点字词 → 选择背诵」批量点选。
          </p>
        ) : (
          <div className="flex items-center gap-1.5 flex-wrap max-h-28 overflow-y-auto">
            {selectedWords.map((w, idx) => (
              <div
                key={w}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#DDD0BC] text-xs font-bold text-[#1F1C18] shadow-2xs"
              >
                <span className="font-mono text-[10px] text-[#A33526] font-black">{idx + 1}.</span>
                <span>{w}</span>
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={() => onMoveWord(idx, -1)}
                    className="text-neutral-400 hover:text-black cursor-pointer"
                    title="前移一位"
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </button>
                )}
                {idx < selectedWords.length - 1 && (
                  <button
                    type="button"
                    onClick={() => onMoveWord(idx, 1)}
                    className="text-neutral-400 hover:text-black cursor-pointer"
                    title="后移一位"
                  >
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveWord(w)}
                  className="text-neutral-400 hover:text-rose-600 cursor-pointer ml-0.5"
                  title={`移除「${w}」`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface ZiciChoicePaperPagesProps {
  pages: PreparedZiciQuestion[][];
  sheetTitle: string;
  density: 'large' | 'medium' | 'compact';
  showAnswers: boolean;
  registerPageRef: (pageIdx: number, el: HTMLDivElement | null) => void;
}

export const ZiciChoicePaperPages: React.FC<ZiciChoicePaperPagesProps> = ({
  pages,
  sheetTitle,
  density,
  showAnswers,
  registerPageRef,
}) => {
  const styles = useMemo(() => {
    switch (density) {
      case 'large':
        return {
          sentenceClass: 'text-[15.5px] leading-relaxed font-bold',
          optionClass: 'text-[13.5px] leading-snug',
          answerClass: 'text-[13px] font-bold',
          cardSpace: 'space-y-1.5 pb-2.5 border-b border-dashed border-neutral-300',
          listSpace: 'space-y-3',
        };
      case 'medium':
        return {
          sentenceClass: 'text-[14px] leading-normal font-bold',
          optionClass: 'text-[12.5px] leading-snug',
          answerClass: 'text-[12px] font-bold',
          cardSpace: 'space-y-1 pb-2 border-b border-dashed border-neutral-300',
          listSpace: 'space-y-2.5',
        };
      case 'compact':
      default:
        return {
          sentenceClass: 'text-[13px] leading-snug font-bold',
          optionClass: 'text-[11.5px] leading-tight',
          answerClass: 'text-[11.5px] font-bold',
          cardSpace: 'space-y-1 pb-1.5 border-b border-dashed border-neutral-300',
          listSpace: 'space-y-1.5',
        };
    }
  }, [density]);

  if (pages.length === 0) {
    return (
      <div
        ref={(el) => registerPageRef(0, el)}
        data-dictation-paper="true"
        style={{
          colorScheme: 'light',
          forcedColorAdjust: 'none',
          backgroundColor: '#ffffff',
          color: '#000000',
        }}
        className="print-paper bg-white text-black border-2 border-black p-8 sm:p-10 w-[800px] min-h-[1130px] flex flex-col justify-between shadow-2xl shrink-0 font-serif select-text"
      >
        <div className="py-28 text-center text-neutral-500 font-serif font-bold text-base space-y-2">
          <p>暂无已选重点字词</p>
          <p className="text-xs font-normal">
            请在上方搜索框添加重点字词，或从「文言文研习 → 重点字词 → 选择背诵」选词生成选择题测试卷
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {pages.map((pageQuestions, pageIdx) => {
        const totalPages = pages.length;
        return (
          <div key={pageIdx} className="flex flex-col items-center gap-2 w-full max-w-[800px]">
            {/* 页面指示器 (仅预览显示) */}
            <div className="flex items-center justify-between w-full px-2 text-xs font-sans font-bold text-[#736353] no-print">
              <div className="flex items-center gap-2">
                <span className="bg-white/95 px-3 py-1 rounded-full border border-[#DDD0BC] shadow-2xs">
                  第 {pageIdx + 1} 页 / 共 {totalPages} 页
                </span>
                {pageIdx > 0 && (
                  <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                    已自动分页 · 版面清晰不拥挤
                  </span>
                )}
              </div>
              <span className="text-neutral-400 font-mono">标准 A4 规格 (210mm × 297mm)</span>
            </div>

            <div
              ref={(el) => registerPageRef(pageIdx, el)}
              data-dictation-paper="true"
              style={{
                colorScheme: 'light',
                forcedColorAdjust: 'none',
                backgroundColor: '#ffffff',
                color: '#000000',
              }}
              className="print-paper bg-white text-black border-2 border-black p-8 sm:p-10 w-[800px] min-h-[1130px] flex flex-col justify-between shadow-2xl shrink-0 font-serif select-text"
            >
              {/* 试卷表头 */}
              {pageIdx === 0 ? (
                <div className="border-b-2 border-black pb-3 space-y-2 text-center">
                  <h2 className="text-2xl font-black tracking-widest text-black">{sheetTitle}</h2>
                  <div className="flex items-center justify-between text-sm font-sans pt-1 px-4">
                    <span className="font-bold">加点字词现代汉语释义 · 六选一专项精练</span>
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
                      {sheetTitle}{' '}
                      <span className="text-sm font-sans font-bold text-neutral-600">
                        (续·第 {pageIdx + 1} 页)
                      </span>
                    </h3>
                    <div className="flex items-center gap-6 text-sm font-sans font-mono font-bold">
                      <span>姓名：__________</span>
                      <span>班级：__________</span>
                      <span>得分：__________</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-sans text-neutral-600 pt-1">
                    <span>加点字词现代汉语释义 · 六选一专项精练</span>
                    <span>接上页内容</span>
                  </div>
                </div>
              )}

              {/* 题目正文：序号 + 加点字句子 -> 6 选项(A-F) -> 答案 */}
              <div className={`pt-3 flex-1 flex flex-col justify-between min-h-[860px] ${styles.listSpace}`}>
                <div className={styles.listSpace}>
                  {pageQuestions.map((q) => {
                    const gridColsClass = q.maxOptLen > 12 ? 'grid-cols-2' : 'grid-cols-3';
                    return (
                      <div key={q.id} className={styles.cardSpace}>
                        {/* 1. 序号 + 带加点字/下标的句子 */}
                        <div className={`font-serif text-black leading-relaxed ${styles.sentenceClass}`}>
                          <span className="font-mono font-black mr-1.5">{q.globalIndex + 1}.</span>
                          <span>{renderMarkedSentence(q.sentenceWithMark, 'text-black')}</span>
                          <span className="text-xs font-sans font-normal text-neutral-600 ml-2">
                            ——《{q.articleTitle}》
                          </span>
                        </div>

                        {/* 2. 6 个现代汉语释义选项 (A-F) */}
                        <div className={`grid ${gridColsClass} gap-x-4 gap-y-1 pl-5 pt-0.5 font-sans text-black ${styles.optionClass}`}>
                          {q.displayOptions.map((opt) => (
                            <div key={opt.letter} className="break-words">
                              <span className="font-mono font-bold mr-1">{opt.letter}.</span>
                              <span>{opt.text}</span>
                            </div>
                          ))}
                        </div>

                        {/* 3. 题目正下方正确答案（或作答横线） */}
                        <div className={`pl-5 pt-0.5 font-sans text-black ${styles.answerClass}`}>
                          {showAnswers ? (
                            <span>
                              正确答案：<span className="font-mono font-black">{q.correctLetter}</span>
                              <span className="font-normal text-neutral-700 ml-1.5">
                                （{q.answerBrief}）
                              </span>
                            </span>
                          ) : (
                            <span>作答：________</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 铺满底部：绝不留空，根据题量动态铺满重点实词虚词考点笔记与纠错栏 */}
                {pageQuestions.length < 8 && (
                  <div className="mt-auto pt-4 border-t-2 border-black/80 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-sans font-bold text-black border-b border-black pb-1">
                      <span>【文言重点实词·通假字·词类活用整理与易错考点笔记栏】</span>
                      <span className="font-mono text-[10px] text-neutral-600">强化识记 · 查漏补缺</span>
                    </div>
                    <div className="space-y-2.5">
                      {Array.from({ length: Math.max(3, 8 - pageQuestions.length) }).map((_, nIdx) => (
                        <div key={nIdx} className="flex items-end gap-2 text-xs font-mono text-neutral-700">
                          <span className="font-bold shrink-0">({nIdx + 1}) 重点加点字词:</span>
                          <div className="w-20 border-b border-black h-5" />
                          <span className="font-bold shrink-0">语境义/通假义:</span>
                          <div className="w-44 border-b border-black h-5" />
                          <span className="font-bold shrink-0">例句批注:</span>
                          <div className="flex-1 border-b border-dashed border-black h-5" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 试卷页脚 */}
              <div className="border-t border-black pt-3 mt-5 flex items-center justify-between text-xs text-black font-mono font-bold">
                <span>初中文言文重点字词与通假字六选一模拟测试卷</span>
                <span>
                  第 {pageIdx + 1} 页 / 共 {totalPages} 页 · 共{' '}
                  {pages.reduce((acc, p) => acc + p.length, 0)} 题
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};
