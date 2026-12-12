import React, { memo, useMemo, useState, useCallback } from 'react';
import { Article, SevenKnowledgeCategories } from '../types';
import { KNOWLEDGE_CATEGORY_METAS } from '../data/defaultArticles';
import { displayBookTitle } from '../utils/format';
import { renderMarkedSentence } from '../utils/ziciMarkRenderer';
import {
  X,
  BookOpen,
  ArrowUpRight,
  SearchX,
  Sparkles,
  CheckSquare,
  Check,
  Trash2,
  ListChecks,
  Eye,
} from 'lucide-react';

interface WenyanKnowledgeGridProps {
  articles: Article[];
  category: keyof SevenKnowledgeCategories;
  searchQuery: string;
  onSelectArticle: (article: Article, sentenceIndex?: number) => void;
  isZiciSelectMode?: boolean;
  onToggleZiciSelectMode?: () => void;
  selectedZiciWords?: string[];
  onToggleZiciWord?: (word: string) => void;
  onRemoveZiciWord?: (word: string) => void;
  onClearZiciWords?: () => void;
  onSelectAllZiciWords?: (words: string[]) => void;
  questionsPerWord?: number;
  onQuestionsPerWordChange?: (count: number) => void;
  onGenerateZiciQuiz?: () => void;
}

interface TileOccurrence {
  article: Article;
  badge?: string;
  primaryText: string;
  secondaryText?: string;
  sentence?: string;
  extraNote?: string;
  options?: [string, string, string, string, string, string];
  answerBrief?: string;
  isTongjia?: boolean;
  subMeanings?: { label?: string; meaning: string; sentence: string }[];
}

interface KnowledgeTileGroup {
  key: string;
  displayTitle: string;
  subtitle: string;
  occurrences: TileOccurrence[];
  uniqueArticles: Article[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

const findSentenceIndex = (article: Article, quote?: string): number | undefined => {
  if (!quote) return undefined;
  const clean = quote.replace(/[【】]/g, '').replace(/[。，！？、“”‘’；：\s]/g, '').slice(0, 8);
  if (!clean) return undefined;
  const idx = article.sentencePairs.findIndex((sp) =>
    sp.original.replace(/[。，！？、“”‘’；：\s]/g, '').includes(clean)
  );
  return idx >= 0 ? idx : undefined;
};

const normalizeTokenList = (raw: string): string[] => {
  return raw
    .split(/[/／、]/)
    .map((s) => s.trim())
    .filter(Boolean);
};

const normalizeJushiGroupKey = (type: string, subType?: string): string => {
  const cleanType = type.trim();
  if (cleanType === '倒装句' && subType) {
    const cleanSub = subType.trim();
    if (cleanSub.includes('宾语前置') && !cleanSub.includes('状语后置')) return '倒装句 · 宾语前置';
    if (cleanSub.includes('状语后置') && !cleanSub.includes('宾语前置')) return '倒装句 · 状语后置';
    if (cleanSub.includes('定语后置')) return '倒装句 · 定语后置';
    if (cleanSub.includes('主谓倒装')) return '倒装句 · 主谓倒装';
    return `倒装句 · ${cleanSub}`;
  }
  return cleanType;
};

interface KnowledgeTileCardProps {
  tile: KnowledgeTileGroup;
  idx: number;
  category: keyof SevenKnowledgeCategories;
  isSelectMode: boolean;
  selectionOrder: number; // 0 if unselected, 1-based order if selected
  onClickCard: (tile: KnowledgeTileGroup) => void;
  onInspectDetail: (tile: KnowledgeTileGroup) => void;
}

const KnowledgeTileCard = memo<KnowledgeTileCardProps>(
  ({ tile, idx, category, isSelectMode, selectionOrder, onClickCard, onInspectDetail }) => {
    const charLen = tile.displayTitle.length;
    const titleSizeClass =
      charLen === 1
        ? 'text-4xl sm:text-5xl'
        : charLen <= 3
          ? 'text-2xl sm:text-3xl'
          : charLen <= 6
            ? 'text-lg sm:text-xl'
            : 'text-base sm:text-lg';
    const visibleArticles = tile.uniqueArticles.slice(0, 10);
    const remainingCount = tile.uniqueArticles.length - visibleArticles.length;
    const animClass = idx < 24 ? `animate-card-pop stagger-${Math.min(idx + 1, 12)}` : '';
    const isSelected = selectionOrder > 0;

    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => onClickCard(tile)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClickCard(tile);
          }
        }}
        className={`knowledge-tile-card relative group text-left rounded-2xl p-4 min-h-[205px] sm:min-h-[225px] flex flex-col justify-between transition-all duration-150 cursor-pointer ${animClass} ${
          isSelectMode && isSelected
            ? 'bg-[#FAF1F0] border-2 border-[#A33526] ring-2 ring-[#A33526]/20 shadow-md -translate-y-0.5'
            : 'bg-[#FCFAF6] hover:bg-[#FFFDF9] border border-[#E2D7C6] hover:border-[#A33526] hover:-translate-y-0.5 shadow-2xs hover:shadow-md'
        }`}
      >
        {/* 多选模式下的顺序角标 & 详情查看入口 */}
        {isSelectMode && (
          <>
            <div
              className={`absolute top-2.5 right-2.5 min-w-6 h-6 px-1.5 rounded-full text-xs font-mono font-black flex items-center justify-center transition-all ${
                isSelected
                  ? 'bg-[#A33526] text-white shadow-xs scale-105'
                  : 'bg-[#F0E7D8] text-[#8C7B68] border border-[#DDD0BC]'
              }`}
              title={isSelected ? `第 ${selectionOrder} 个选中` : '点击选中此字词'}
            >
              {isSelected ? selectionOrder : '+'}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspectDetail(tile);
              }}
              className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/90 hover:bg-white border border-[#DFD2BE] text-[10px] font-bold text-[#6A5A4A] hover:text-[#A33526] inline-flex items-center gap-0.5 cursor-pointer"
              title="查看该字词的释义与六选一例题"
            >
              <Eye className="w-3 h-3" />
              <span>详情</span>
            </button>
          </>
        )}

        {/* 上半部分：居中突出核心单字 / 考点 */}
        <div className="w-full flex-1 flex flex-col items-center justify-center text-center py-2 space-y-2">
          <div
            className={`font-classical font-bold transition-colors leading-tight break-words max-w-full ${titleSizeClass} ${
              isSelectMode && isSelected
                ? 'text-[#A33526]'
                : 'text-[#1F1C18] group-hover:text-[#A33526]'
            }`}
          >
            {tile.displayTitle}
          </div>
          {tile.subtitle && (
            <p
              className={`text-xs font-serif font-semibold line-clamp-2 max-w-full px-1 ${
                category === 'shengciZhuyin'
                  ? 'font-mono text-[#2B5E52] text-sm font-bold'
                  : 'text-[#8C2E22]'
              }`}
            >
              {tile.subtitle}
            </p>
          )}
          {category === 'zhongdianZici' && tile.occurrences.length > 0 && (
            <span className="text-[10px] font-mono font-bold text-[#8A5A2B] bg-[#F5EFE6] px-2 py-0.5 rounded-md border border-[#E5DACB]">
              {tile.occurrences.length} 题可选
            </span>
          )}
        </div>

        {/* 下半部分：出现篇目（上限 10 篇） */}
        <div className="w-full pt-2.5 border-t border-[#EFE7DA] space-y-1.5">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {visibleArticles.map((art) => (
              <span
                key={art.id}
                className="text-[11px] font-serif text-[#5C5043] bg-[#F3ECE0] group-hover:bg-[#FAF1F0] px-1.5 py-0.5 rounded transition-colors max-w-full truncate"
              >
                {displayBookTitle(art.title)}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="text-[10px] font-serif text-[#8C7B68] font-bold">
                等{tile.uniqueArticles.length}篇
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }
);
KnowledgeTileCard.displayName = 'KnowledgeTileCard';

export const WenyanKnowledgeGrid: React.FC<WenyanKnowledgeGridProps> = ({
  articles,
  category,
  searchQuery,
  onSelectArticle,
  isZiciSelectMode = false,
  onToggleZiciSelectMode,
  selectedZiciWords = [],
  onToggleZiciWord,
  onRemoveZiciWord,
  onClearZiciWords,
  onSelectAllZiciWords,
  questionsPerWord = 20,
  onQuestionsPerWordChange,
  onGenerateZiciQuiz,
}) => {
  const [activeTile, setActiveTile] = useState<KnowledgeTileGroup | null>(null);

  const isZiciCategory = category === 'zhongdianZici';
  const effectiveSelectMode = isZiciCategory && isZiciSelectMode;

  const categoryMeta = useMemo(
    () => KNOWLEDGE_CATEGORY_METAS.find((m) => m.key === category),
    [category]
  );

  const tiles = useMemo<KnowledgeTileGroup[]>(() => {
    const groupMap = new Map<
      string,
      {
        displayTitle: string;
        subtitles: Set<string>;
        occurrences: TileOccurrence[];
        articleMap: Map<string, Article>;
        seenOccKeys: Set<string>;
      }
    >();

    const ensureGroup = (key: string, displayTitle: string) => {
      let existing = groupMap.get(key);
      if (!existing) {
        existing = {
          displayTitle,
          subtitles: new Set<string>(),
          occurrences: [],
          articleMap: new Map<string, Article>(),
          seenOccKeys: new Set<string>(),
        };
        groupMap.set(key, existing);
      }
      return existing;
    };

    for (const article of articles) {
      if (category === 'tongjia') {
        for (const item of article.knowledge.tongjia) {
          const baseChar = (item.originalChar || item.char).trim();
          const group = ensureGroup(baseChar, baseChar);
          group.subtitles.add(`${item.char.trim()}通${baseChar}`);
          group.articleMap.set(article.id, article);
          group.occurrences.push({
            article,
            badge: `“${item.char}” 通 “${item.originalChar}”`,
            primaryText: item.meaning,
            sentence: item.sentence,
            extraNote: item.note,
          });
        }
      } else if (category === 'gujin') {
        for (const item of article.knowledge.gujin) {
          const word = item.word.trim();
          const group = ensureGroup(word, word);
          group.subtitles.add(`古义：${item.ancientMeaning}`);
          group.articleMap.set(article.id, article);
          group.occurrences.push({
            article,
            badge: word,
            primaryText: `古义：${item.ancientMeaning}`,
            secondaryText: `今义：${item.modernMeaning}`,
            sentence: item.sentence,
            extraNote: item.analysis,
          });
        }
      } else if (category === 'yiciDuoyi') {
        for (const item of article.knowledge.yiciDuoyi) {
          const word = item.word.trim();
          const group = ensureGroup(word, word);
          group.articleMap.set(article.id, article);
          group.occurrences.push({
            article,
            badge: `共 ${item.meanings.length} 个义项`,
            primaryText: item.meanings.map((m) => m.meaning).join('；'),
            subMeanings: item.meanings.map((m) => ({
              meaning: m.meaning,
              sentence: m.sentence,
            })),
          });
        }
      } else if (category === 'zhongdianZici') {
        for (const item of article.knowledge.zhongdianZici || []) {
          const word = item.word.trim();
          if (!word) continue;
          const group = ensureGroup(word, word);
          // 防止九年级上下册重编课文（如《出师表》等）在“全册”下重复计数
          const dedupKey = `${article.title}::${word}::${item.sentence.trim()}`;
          if (group.seenOccKeys.has(dedupKey)) {
            continue;
          }
          group.seenOccKeys.add(dedupKey);
          if (item.meaning.trim()) {
            group.subtitles.add(item.meaning.trim());
          }
          group.articleMap.set(article.title, article);
          group.occurrences.push({
            article,
            badge: item.isTongjia ? '通假考点' : '重点字词',
            primaryText: item.meaning,
            sentence: item.sentence,
            options: item.options,
            answerBrief: item.answerBrief,
            isTongjia: item.isTongjia,
          });
        }
      } else if (category === 'cileiHuoyong') {
        for (const item of article.knowledge.cileiHuoyong) {
          const tokens = normalizeTokenList(item.word);
          for (const token of tokens) {
            const group = ensureGroup(token, token);
            group.subtitles.add(item.type.trim());
            group.articleMap.set(article.id, article);
            group.occurrences.push({
              article,
              badge: item.type,
              primaryText: `活用为：${item.usageMeaning}`,
              sentence: item.sentence,
              extraNote: item.originalType ? `原词性：${item.originalType}` : undefined,
            });
          }
        }
      } else if (category === 'wenyanXuci') {
        for (const item of article.knowledge.wenyanXuci) {
          const tokens = normalizeTokenList(item.word);
          for (const token of tokens) {
            const group = ensureGroup(token, token);
            item.functions.forEach((fn) => {
              const shortRole = fn.role.split(/[，,、]/)[0].trim();
              if (shortRole) group.subtitles.add(shortRole);
            });
            group.articleMap.set(article.id, article);
            group.occurrences.push({
              article,
              badge: `共 ${item.functions.length} 项用法`,
              primaryText: item.functions.map((f) => `${f.role}：${f.meaning}`).join('；'),
              subMeanings: item.functions.map((f) => ({
                label: f.role,
                meaning: f.meaning,
                sentence: f.sentence,
              })),
            });
          }
        }
      } else if (category === 'teshuJushi') {
        for (const item of article.knowledge.teshuJushi) {
          const key = normalizeJushiGroupKey(item.type, item.subType);
          const group = ensureGroup(key, key);
          group.articleMap.set(article.id, article);
          group.occurrences.push({
            article,
            badge: item.subType || item.type,
            primaryText: item.sentence,
            secondaryText: item.translation ? `译文：${item.translation}` : undefined,
            extraNote: item.analysis,
            sentence: item.sentence,
          });
        }
      } else if (category === 'gudingJiegou') {
        for (const item of article.knowledge.gudingJiegou) {
          const key = item.structure.trim();
          const group = ensureGroup(key, key);
          group.subtitles.add(item.meaning);
          group.articleMap.set(article.id, article);
          group.occurrences.push({
            article,
            badge: item.structure,
            primaryText: item.meaning,
            sentence: item.sentence,
          });
        }
      } else if (category === 'shengciZhuyin') {
        for (const item of article.knowledge.shengciZhuyin || []) {
          const key = item.word.trim();
          const group = ensureGroup(key, key);
          group.subtitles.add(item.pinyin.trim());
          group.articleMap.set(article.id, article);
          group.occurrences.push({
            article,
            badge: item.pinyin,
            primaryText: `读音：${item.pinyin}`,
            extraNote: item.note,
            sentence: item.word,
          });
        }
      }
    }

    const rawTiles: KnowledgeTileGroup[] = Array.from(groupMap.entries()).map(([key, val]) => {
      let subtitle = '';
      if (category === 'tongjia') {
        subtitle = Array.from(val.subtitles).join(' · ');
      } else if (category === 'yiciDuoyi') {
        const totalMeanings = val.occurrences.reduce(
          (sum, o) => sum + (o.subMeanings?.length || 1),
          0
        );
        subtitle = `汇集 ${totalMeanings} 处义项`;
      } else if (category === 'teshuJushi') {
        subtitle = `收录 ${val.occurrences.length} 处例句`;
      } else {
        subtitle = Array.from(val.subtitles).slice(0, 2).join(' / ');
      }

      return {
        key,
        displayTitle: val.displayTitle,
        subtitle,
        occurrences: val.occurrences,
        uniqueArticles: Array.from(val.articleMap.values()),
      };
    });

    // 若顶栏有搜索关键词，按考点自身内容与篇名进一步过滤
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rawTiles;

    return rawTiles.filter((tile) => {
      if (tile.displayTitle.toLowerCase().includes(q)) return true;
      if (tile.subtitle.toLowerCase().includes(q)) return true;
      if (tile.uniqueArticles.some((a) => a.title.toLowerCase().includes(q))) return true;
      return tile.occurrences.some(
        (o) =>
          o.primaryText.toLowerCase().includes(q) ||
          (o.sentence && o.sentence.toLowerCase().includes(q)) ||
          (o.badge && o.badge.toLowerCase().includes(q)) ||
          (o.subMeanings &&
            o.subMeanings.some(
              (m) =>
                m.meaning.toLowerCase().includes(q) ||
                m.sentence.toLowerCase().includes(q)
            ))
      );
    });
  }, [articles, category, searchQuery]);

  // 用 Map 做 O(1) 查找选中顺序，确保 300+ 方格多选时无卡顿
  const selectionOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    selectedZiciWords.forEach((w, i) => map.set(w, i + 1));
    return map;
  }, [selectedZiciWords]);

  const tileOccurrencesCountMap = useMemo(() => {
    const map = new Map<string, number>();
    tiles.forEach((t) => map.set(t.key, t.occurrences.length));
    return map;
  }, [tiles]);

  const estimatedTotalQuestions = useMemo(() => {
    if (!isZiciCategory || selectedZiciWords.length === 0) return 0;
    const cap = Math.max(1, Math.min(20, questionsPerWord));
    return selectedZiciWords.reduce((sum, w) => {
      const avail = tileOccurrencesCountMap.get(w) ?? cap;
      return sum + Math.min(cap, avail);
    }, 0);
  }, [isZiciCategory, selectedZiciWords, questionsPerWord, tileOccurrencesCountMap]);

  const handleCardClick = useCallback(
    (tile: KnowledgeTileGroup) => {
      if (effectiveSelectMode && onToggleZiciWord) {
        onToggleZiciWord(tile.key);
      } else {
        setActiveTile(tile);
      }
    },
    [effectiveSelectMode, onToggleZiciWord]
  );

  const handleInspectDetail = useCallback((tile: KnowledgeTileGroup) => {
    setActiveTile(tile);
  }, []);

  if (tiles.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-[#FAF7F1] border border-dashed border-[#DBD0C0] rounded-xl my-4">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#EFE9DD] flex items-center justify-center text-[#8C8071]">
          <SearchX className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-classical font-bold text-[#4A433A] mb-1">
          当前筛选下暂无「{categoryMeta?.name}」考点
        </h3>
        <p className="text-xs text-[#8A7E70] max-w-md mx-auto">
          可切换上方年级、分册或清空搜索框查看更多文言考点。
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 顶部精简状态提示 + 重点字词快捷选择背诵入口 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#786B5D] font-serif">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#A33526]" />
          <span>
            {categoryMeta?.name}单字归类 · 共 <strong className="text-[#231F1B] tabular-nums">{tiles.length}</strong> 项
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {isZiciCategory && onToggleZiciSelectMode && (
            <button
              type="button"
              onClick={onToggleZiciSelectMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                effectiveSelectMode
                  ? 'bg-[#8C2E22] text-white border-[#722319] shadow-xs'
                  : 'bg-[#FCFAF6] text-[#8C2E22] hover:bg-[#FAF1F0] border-[#ECCDC7]'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{effectiveSelectMode ? '退出多选背诵' : '选择背诵'}</span>
            </button>
          )}
          <span className="hidden sm:inline text-[#8C7E6E]">
            {effectiveSelectMode
              ? '按点击顺序多选重点字词，支持每字最多20道六选一真题'
              : '点击任意方格可查看跨篇释义与例句详情'}
          </span>
        </div>
      </div>

      {/* 重点字词：选择背诵控制面板 */}
      {effectiveSelectMode && (
        <div className="bg-[#FAF6EE] border border-[#E2D6C3] rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#8C2E22]">
                <ListChecks className="w-4 h-4" />
                <span>已选重点字词（按点击顺序出题）：</span>
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-white border border-[#DDD0BC] text-[#231F1B]">
                {selectedZiciWords.length} 词
              </span>
              {selectedZiciWords.length > 0 && (
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF1F0] border border-[#ECCDC7] text-[#8C2E22]">
                  预计 {estimatedTotalQuestions} 题（单页排版清晰 · 自动分页）
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {onSelectAllZiciWords && (
                <button
                  type="button"
                  onClick={() => onSelectAllZiciWords(tiles.map((t) => t.key))}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white hover:bg-[#F3ECE0] text-[#4A433A] border border-[#DDD0BC] cursor-pointer"
                >
                  全选当前 ({tiles.length})
                </button>
              )}
              {onClearZiciWords && selectedZiciWords.length > 0 && (
                <button
                  type="button"
                  onClick={onClearZiciWords}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white hover:bg-rose-50 text-rose-700 border border-[#DDD0BC] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>清空</span>
                </button>
              )}
            </div>
          </div>

          {/* 按选字顺序排列的标签列表 */}
          {selectedZiciWords.length > 0 ? (
            <div className="flex items-center gap-1.5 flex-wrap max-h-28 overflow-y-auto py-0.5">
              {selectedZiciWords.map((w, idx) => (
                <span
                  key={w}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#D8CCB8] text-xs font-bold text-[#231F1B] shadow-2xs"
                >
                  <span className="font-mono text-[10px] text-[#A33526] font-black">
                    {idx + 1}.
                  </span>
                  <span>{w}</span>
                  {onRemoveZiciWord && (
                    <button
                      type="button"
                      onClick={() => onRemoveZiciWord(w)}
                      className="text-[#8C7B68] hover:text-rose-600 cursor-pointer ml-0.5"
                      title={`移除「${w}」`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#786B5D] bg-white/70 px-3 py-2 rounded-lg border border-dashed border-[#DDD0BC]">
              请依次点击下方字词方格（例如先点“期”、再点“去”），系统将严格按照您的点击先后顺序排列题目，每道题提供 6 个现代汉语释义选项与正确答案。
            </p>
          )}

          {/* 每字出题数上限（1~20） + 生成按钮 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E6DAC8]">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-[#5A4F42]">每字出题数（上限20题）：</span>
              {[1, 3, 5, 10, 20].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onQuestionsPerWordChange?.(num)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer border ${
                    questionsPerWord === num
                      ? 'bg-[#A33526] text-white border-[#8C2E22] shadow-2xs'
                      : 'bg-white text-[#5A4F42] hover:bg-[#F3ECE0] border-[#DDD0BC]'
                  }`}
                >
                  {num === 20 ? '20题(上限)' : `${num}题`}
                </button>
              ))}
              <input
                type="number"
                min={1}
                max={20}
                value={questionsPerWord}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!Number.isNaN(val)) {
                    onQuestionsPerWordChange?.(Math.max(1, Math.min(20, val)));
                  }
                }}
                className="w-16 px-2 py-1 rounded-lg border border-[#DDD0BC] bg-white text-xs font-mono font-bold text-center text-[#231F1B]"
                title="自定义每字输出题数（1-20）"
              />
            </div>

            {onGenerateZiciQuiz && (
              <button
                type="button"
                onClick={onGenerateZiciQuiz}
                disabled={selectedZiciWords.length === 0}
                className="px-4 py-2 rounded-xl bg-[#8C2E22] hover:bg-[#722319] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer transition-all shrink-0"
              >
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>生成六选一背诵测试卷</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 5 列大尺寸单字/考点方格矩阵 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {tiles.map((tile, idx) => (
          <KnowledgeTileCard
            key={tile.key}
            tile={tile}
            idx={idx}
            category={category}
            isSelectMode={effectiveSelectMode}
            selectionOrder={selectionOrderMap.get(tile.key) || 0}
            onClickCard={handleCardClick}
            onInspectDetail={handleInspectDetail}
          />
        ))}
      </div>

      {/* 点击方格后的跨篇多义/例句详情弹窗 */}
      {activeTile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs font-serif"
          onClick={() => setActiveTile(null)}
        >
          <div
            className="bg-[#FBF8F3] border border-[#D8CCB8] rounded-2xl w-full max-w-3xl max-h-[86vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 弹窗顶部 */}
            <div className="bg-[#F4ECE0] border-b border-[#DCD1C0] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="px-3.5 py-2 rounded-xl bg-white border border-[#DFD2BE] font-classical font-bold text-2xl sm:text-3xl text-[#A33526] shrink-0">
                  {activeTile.displayTitle}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#8A5A2B]">
                    {categoryMeta?.name} · 共涉及 {activeTile.uniqueArticles.length} 篇课文
                  </div>
                  {activeTile.subtitle && (
                    <p className="text-sm font-bold text-[#231F1B] truncate mt-0.5">
                      {activeTile.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTile(null)}
                className="w-8 h-8 rounded-full bg-[#E8DDD0] hover:bg-[#D5C6B3] text-[#5A4F42] flex items-center justify-center cursor-pointer transition-colors shrink-0"
                title="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 弹窗主体：按出现课文列出全部不同含义与例句 */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-3.5 classical-scroll-x">
              {activeTile.occurrences.map((occ, idx) => {
                const targetIdx = findSentenceIndex(occ.article, occ.sentence);
                return (
                  <div
                    key={`${occ.article.id}-${idx}`}
                    className="p-4 bg-white border border-[#E5DDCE] rounded-xl space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-classical font-bold text-[#231F1B] flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-[#A33526]" />
                          {displayBookTitle(occ.article.title)}
                        </span>
                        {occ.badge && (
                          <span className="text-xs px-2 py-0.5 rounded bg-[#FAF1F0] text-[#8C2E22] border border-[#ECCDC7] font-bold">
                            {occ.badge}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTile(null);
                          onSelectArticle(occ.article, targetIdx);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#2B5E52] hover:text-[#1F453B] hover:underline cursor-pointer shrink-0"
                      >
                        <span>进入课文</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {occ.subMeanings && occ.subMeanings.length > 0 ? (
                      <div className="space-y-2">
                        {occ.subMeanings.map((sm, smIdx) => (
                          <div
                            key={smIdx}
                            className="p-2.5 bg-[#FAF6EE] rounded-lg border border-[#EDE4D3] space-y-1 text-xs sm:text-sm"
                          >
                            <div className="font-bold text-[#2B251F]">
                              {sm.label && (
                                <span className="text-[#8A5A2B] mr-1.5">[{sm.label}]</span>
                              )}
                              <span>{sm.meaning}</span>
                            </div>
                            <p className="text-[#4F463D] font-content">例句：{sm.sentence}</p>
                          </div>
                        ))}
                      </div>
                    ) : category === 'zhongdianZici' ? (
                      <div className="space-y-2.5 text-sm">
                        {occ.sentence && (
                          <p className="text-sm sm:text-base text-[#1F1C18] bg-[#FAF6EE] px-3 py-2.5 rounded-lg font-content leading-relaxed">
                            <span className="font-mono font-bold text-[#A33526] mr-1.5">
                              {idx + 1}.
                            </span>
                            {renderMarkedSentence(occ.sentence, 'text-[#A33526]')}
                          </p>
                        )}
                        {occ.options && occ.options.length === 6 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                            {occ.options.map((opt, optIdx) => (
                              <div
                                key={optIdx}
                                className={`px-2.5 py-1.5 rounded-lg border ${
                                  optIdx === 0
                                    ? 'bg-[#FAF1F0] border-[#ECCDC7] text-[#8C2E22] font-bold'
                                    : 'bg-[#FAF8F4] border-[#EAE1D3] text-[#4F463D]'
                                }`}
                              >
                                <span className="font-mono font-bold mr-1">
                                  {OPTION_LETTERS[optIdx]}.
                                </span>
                                <span>{opt}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="text-xs font-bold text-[#2B5E52]">
                          参考释义：{occ.answerBrief || occ.primaryText}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1.5 text-sm">
                        <p className="font-bold text-[#2B251F] leading-relaxed">
                          {occ.primaryText}
                        </p>
                        {occ.secondaryText && (
                          <p className="text-[#2E4A68] text-xs sm:text-sm font-semibold">
                            {occ.secondaryText}
                          </p>
                        )}
                        {occ.sentence && category !== 'teshuJushi' && category !== 'shengciZhuyin' && (
                          <p className="text-xs sm:text-sm text-[#4F463D] bg-[#FAF6EE] px-3 py-2 rounded-lg font-content">
                            例句：{occ.sentence}
                          </p>
                        )}
                        {occ.extraNote && (
                          <p className="text-xs text-[#786B5D] leading-relaxed">
                            解析：{occ.extraNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
