import React from 'react';
import { Article } from '../types';
import { ArrowRight, Feather, BookOpen, Layers, Sparkles, Check } from 'lucide-react';
import { GRADE_CONFIGS, VOLUME_CONFIGS } from '../data/defaultArticles';
import { displayBookTitle } from '../utils/format';

interface ArticleCardListProps {
  articles: Article[];
  selectedArticleId: string | null;
  onSelectArticle: (article: Article, targetSentenceIndex?: number) => void;
  searchQuery?: string;
  viewMode?: 'grid' | 'list';
  isBatchMode?: boolean;
  selectedArticleIds?: string[];
  onToggleSelectArticle?: (article: Article) => void;
}

export const ArticleCardList: React.FC<ArticleCardListProps> = ({
  articles,
  selectedArticleId,
  onSelectArticle,
  searchQuery = '',
  viewMode = 'grid',
  isBatchMode = false,
  selectedArticleIds = [],
  onToggleSelectArticle,
}) => {
  const getGradeLabel = (g: string) => {
    return GRADE_CONFIGS.find((c) => c.key === g)?.label || g;
  };

  const getVolumeLabel = (v: string) => {
    return VOLUME_CONFIGS.find((c) => c.key === v)?.label || v;
  };

  const trimmedQuery = searchQuery.trim();
  const isSingleCharSearch = trimmedQuery.length === 1;
  const targetChar = isSingleCharSearch ? trimmedQuery : null;

  if (articles.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-[#FAF7F1] border border-dashed border-[#DBD0C0] rounded-xl my-6">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#EFE9DD] flex items-center justify-center text-[#8C8071]">
          <Feather className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-classical font-semibold text-[#4A433A] mb-1">
          暂未检索到相应篇章
        </h3>
        <p className="text-xs text-[#8A7E70] max-w-md mx-auto">
          {isSingleCharSearch ? (
            <span>文言原文中未检索到含有单字“<strong className="text-[#A33526]">{targetChar}</strong>”的篇章。</span>
          ) : (
            '您可以切换上方初一、初二、初三年级、分册或体裁筛选，或者清空搜索关键词。'
          )}
        </p>
      </div>
    );
  }

  // 渲染含有搜索单字的句子预览，并让该单字持续闪烁
  const renderSentenceWithFlashingChar = (
    sentence: string,
    char: string,
    article: Article,
    sentenceIdx: number
  ) => {
    const parts = sentence.split(char);
    return (
      <div
        onClick={(e) => {
          e.stopPropagation();
          onSelectArticle(article, sentenceIdx);
        }}
        className="p-2.5 rounded-lg bg-[#FAF4EA] hover:bg-[#F3E7D5] border border-[#E8DCCB] transition-all cursor-pointer group/sent shadow-2xs"
        title="点击直接跳转至该句研读"
      >
        <div className="text-[11px] text-[#8C765C] mb-1 flex items-center justify-between font-classical font-bold">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A33526]" />
            原文第 {sentenceIdx + 1} 句定位：
          </span>
          <span className="text-[10px] text-[#A33526] group-hover/sent:underline">
            点击直接定位 →
          </span>
        </div>
        <div className="text-sm font-classical font-bold text-[#1F1C18] leading-relaxed">
          {parts.map((part, pIdx) => (
            <React.Fragment key={pIdx}>
              {part}
              {pIdx < parts.length - 1 && (
                <span
                  className="animate-search-char"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArticle(article, sentenceIdx);
                  }}
                  title={`点击进入并定位到包含“${char}”的此句`}
                >
                  {char}
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  // 提取文章中含有目标单字的句子列表（最多取前2句展示）
  const getMatchingSentences = (article: Article, char: string) => {
    const matches: { text: string; index: number }[] = [];
    article.sentencePairs.forEach((sp, idx) => {
      if (sp.original.includes(char)) {
        matches.push({ text: sp.original, index: idx });
      }
    });
    // 回退：如果句子切分没有但段落有
    if (matches.length === 0) {
      article.paragraphs.forEach((p, idx) => {
        if (p.includes(char)) {
          matches.push({ text: p, index: idx });
        }
      });
    }
    return matches;
  };

  /* ---------------------------------------------------- */
  /* 列表形式展示 (List View)                             */
  /* ---------------------------------------------------- */
  if (viewMode === 'list') {
    return (
      <div className="my-4 space-y-3 view-mode-transition">
        {articles.map((article, index) => {
          const isSelected = selectedArticleId === article.id;
          const isBatchChecked = isBatchMode && selectedArticleIds.includes(article.id);
          const matchingSentences = targetChar ? getMatchingSentences(article, targetChar) : [];
          const staggerClass = `stagger-${Math.min(index + 1, 12)}`;

          return (
            <div
              key={article.id}
              id={`article-list-item-${article.id}`}
              onClick={() => {
                if (isBatchMode) {
                  onToggleSelectArticle?.(article);
                } else {
                  onSelectArticle(article);
                }
              }}
              className={`bg-[#FDFCFA] hover:bg-white border rounded-xl p-3.5 sm:p-4 transition-all duration-200 hover:shadow-md cursor-pointer animate-card-pop card-interactive ${staggerClass} ${
                isBatchChecked
                  ? 'border-[#8C2E22] ring-2 ring-[#8C2E22]/30 bg-[#FAF1F0]'
                  : isSelected
                  ? 'border-[#A33526] ring-1 ring-[#A33526]/40'
                  : 'border-[#E4DCCE] hover:border-[#BFB19E]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                {/* 篇名与标签 */}
                <div className="flex items-center gap-3 flex-wrap">
                  {isBatchMode ? (
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                        isBatchChecked
                          ? 'bg-[#8C2E22] border-[#8C2E22] text-white shadow-xs'
                          : 'border-[#C5BBAA] bg-white'
                      }`}
                    >
                      {isBatchChecked && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-md bg-[#FAF3F2] border border-[#EED7D4] text-[#A33526] flex items-center justify-center font-classical font-bold text-sm shrink-0">
                      文
                    </div>
                  )}
                  <h3 className="text-base sm:text-lg font-classical font-bold text-[#1F1C18] hover:text-[#A33526] transition-colors">
                    {displayBookTitle(article.title)}
                  </h3>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#F1ECE1] text-[#695E50] border border-[#DDD4C5] font-serif font-medium whitespace-nowrap">
                    {getGradeLabel(article.grade)} · {getVolumeLabel(article.volume)}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#EDE7F2]/60 text-[#6B4B7D] border border-[#DDD0E6] font-serif whitespace-nowrap">
                    {article.genre}
                  </span>
                  <span className="text-xs text-[#7D7263] font-serif">
                    [{article.dynasty}] · {article.author}
                  </span>
                </div>

                {/* 进入按钮 */}
                <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                  {isBatchMode ? (
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                        isBatchChecked
                          ? 'bg-[#8C2E22] text-white border-[#722319]'
                          : 'bg-white text-[#7C2D12] border-[#ECCDC7]'
                      }`}
                    >
                      {isBatchChecked ? '已选中背诵' : '点击勾选'}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectArticle(article);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#F5EFE4] hover:bg-[#EAE1D3] text-xs font-classical font-bold text-[#A33526] transition-colors cursor-pointer"
                    >
                      <span>进入精研</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* 单字搜索匹配句子高亮与闪烁展示 */}
              {targetChar && matchingSentences.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[#EDE4D6] space-y-2">
                  <div className="text-[11px] font-classical text-[#A33526] flex items-center gap-1 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-[#DC2626] animate-pulse" />
                    <span>文中含有“{targetChar}”字的原句（点击该字直接跳转进入）：</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {matchingSentences.slice(0, 2).map((m) => (
                      <React.Fragment key={m.index}>
                        {renderSentenceWithFlashingChar(m.text, targetChar, article, m.index)}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  /* ---------------------------------------------------- */
  /* 表格 / 卡片网格形式展示 (Grid View)                   */
  /* ---------------------------------------------------- */
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 my-4 sm:my-6 view-mode-transition">
      {articles.map((article, index) => {
        const isSelected = selectedArticleId === article.id;
        const isBatchChecked = isBatchMode && selectedArticleIds.includes(article.id);
        const matchingSentences = targetChar ? getMatchingSentences(article, targetChar) : [];
        const staggerClass = `stagger-${Math.min(index + 1, 12)}`;

        return (
          <div
            key={article.id}
            id={`article-card-${article.id}`}
            onClick={() => {
              if (isBatchMode) {
                onToggleSelectArticle?.(article);
              } else {
                onSelectArticle(article);
              }
            }}
            className={`cursor-pointer group relative bg-[#FDFCFA] border rounded-xl p-4 sm:p-5 transition-all duration-200 hover:shadow-md flex flex-col justify-between animate-card-pop card-interactive ${staggerClass} ${
              isBatchChecked
                ? 'border-[#8C2E22] ring-2 ring-[#8C2E22]/30 bg-[#FAF1F0]'
                : isSelected
                ? 'border-[#A33526] ring-1 ring-[#A33526]/50 bg-[#FFFDFB]'
                : 'border-[#E4DCCE] hover:border-[#BFB19E] hover:bg-white'
            }`}
          >
            {/* Top metadata tags */}
            <div>
              {/* 第一行：年级分册标签与体裁标签 + 多选 Checkbox */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] px-2 py-0.5 rounded bg-[#F1ECE1] text-[#695E50] border border-[#DDD4C5] font-serif font-medium whitespace-nowrap">
                  {getGradeLabel(article.grade)} · {getVolumeLabel(article.volume)}
                </span>

                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#EDE7F2]/60 text-[#6B4B7D] border border-[#DDD0E6] font-serif whitespace-nowrap">
                    {article.genre}
                  </span>

                  {isBatchMode && (
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${
                        isBatchChecked
                          ? 'bg-[#8C2E22] border-[#8C2E22] text-white shadow-xs'
                          : 'border-[#C5BBAA] bg-white'
                      }`}
                    >
                      {isBatchChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  )}
                </div>
              </div>

              {/* 第二行：标题整行独立 */}
              <div className="mb-1.5 w-full">
                <h3 className="text-lg sm:text-xl font-classical font-bold text-[#1F1C18] group-hover:text-[#A33526] transition-colors leading-snug break-words">
                  {displayBookTitle(article.title)}
                </h3>
              </div>

              {/* 第三行：作者与朝代独立整行换行 */}
              <div className="mb-2.5 text-xs text-[#7D7263] font-serif flex items-center gap-1.5 flex-wrap">
                <span className="px-1.5 py-0.5 rounded bg-[#F5EDE1] text-[#8C2E22] font-semibold text-[11px]">
                  [{article.dynasty}]
                </span>
                <span className="text-[#5A5044] font-medium">{article.author}</span>
              </div>

              {/* 单字搜索专属展示：显现出含有这个字的句子，且该字持续闪烁 */}
              {targetChar && matchingSentences.length > 0 ? (
                <div className="mb-3 space-y-2">
                  <div className="text-[11px] font-classical text-[#DC2626] font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                    <span>原文含“{targetChar}”句（点击闪烁字直达）：</span>
                  </div>
                  {matchingSentences.slice(0, 2).map((m) => (
                    <React.Fragment key={m.index}>
                      {renderSentenceWithFlashingChar(m.text, targetChar, article, m.index)}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                /* 默认介绍摘要 */
                <p className="text-sm text-[#6A6256] leading-relaxed line-clamp-3 mb-3 font-content">
                  {article.intro}
                </p>
              )}
            </div>

            {/* 卡片底栏：简洁典雅的进入研习按钮 */}
            <div className="pt-3 border-t border-[#EFE7DA] flex items-center justify-end">
              {isBatchMode ? (
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-all ${
                    isBatchChecked
                      ? 'bg-[#8C2E22] text-white border-[#722319]'
                      : 'bg-[#FAF4EA] text-[#8C2E22] border-[#E8DCCB]'
                  }`}
                >
                  {isBatchChecked ? '✓ 已选中' : '+ 勾选此篇'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-classical text-[#A33526] font-bold group-hover:translate-x-1 transition-transform">
                  <span>进入精研模式</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              )}
            </div>

          </div>
        );
      })}
    </div>
  );
};
