import React, { useState } from 'react';
import { Article, SevenKnowledgeCategories } from '../types';
import { KNOWLEDGE_CATEGORY_METAS, GRADE_CONFIGS } from '../data/defaultArticles';
import { X, Search, ExternalLink, Layers, SearchX } from 'lucide-react';
import { displayBookTitle } from '../utils/format';
import { renderMarkedSentence } from '../utils/ziciMarkRenderer';

interface KnowledgeMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

export const KnowledgeMatrixModal: React.FC<KnowledgeMatrixModalProps> = ({
  isOpen,
  onClose,
  articles,
  onSelectArticle,
}) => {
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<keyof SevenKnowledgeCategories>('tongjia');
  const [query, setQuery] = useState<string>('');
  const [gradeFilter, setGradeFilter] = useState<'all' | 'grade7' | 'grade8' | 'grade9'>('all');

  if (!isOpen) return null;

  // Filter articles by grade
  const filteredArticles = articles.filter((art) => {
    if (gradeFilter !== 'all' && art.grade !== gradeFilter) return false;
    return true;
  });

  const cleanQuery = query.trim().toLowerCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs font-serif">
      <div className="bg-[#FBF8F3] border border-[#D8CCB8] rounded-2xl w-full max-w-5xl h-[88vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Top Header */}
        <div className="bg-[#F4ECE0] border-b border-[#DCD1C0] px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#A33526]" />
            <div>
              <h2 className="text-lg sm:text-xl font-classical font-bold text-[#2A2520]">
                初中文言九类知识点总库
              </h2>
              <p className="text-xs text-[#7A6D5E] font-serif">
                贯通统编教材重要考点与考点 · 精准字词与例句定位
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#E8DDD0] hover:bg-[#D5C6B3] text-[#5A4F42] flex items-center justify-center cursor-pointer transition-colors"
            title="关闭"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Selector Bar & Search Controls */}
        <div className="bg-[#EFE7DA]/80 border-b border-[#DDD3C4] px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto classical-scroll-x pb-1">
            {KNOWLEDGE_CATEGORY_METAS.map((cat) => {
              const isSelected = selectedCategoryKey === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategoryKey(cat.key)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-serif rounded transition-all whitespace-nowrap border cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#2B2824] border-[#C4B7A4] font-bold shadow-xs'
                      : 'bg-transparent text-[#6B6154] border-transparent hover:bg-[#E5DAC8]'
                  }`}
                >
                  <span className="mr-1 font-bold">{cat.index}.</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Grade Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative text-xs w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#8A7D6E] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="精准检索字词或例句..."
                className="w-full pl-7 pr-7 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs text-[#2A2520] focus:outline-none focus:border-[#A33526] shadow-2xs"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>

            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value as any)}
              className="px-2.5 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs text-[#594E42] font-serif cursor-pointer shadow-2xs"
            >
              <option value="all">全部年级</option>
              {GRADE_CONFIGS.map(g => (
                <option key={g.key} value={g.key}>{g.label}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Content list with strict accurate matching algorithm */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 classical-scroll-x">
          
          {/* Category 1: 通假字 */}
          {selectedCategoryKey === 'tongjia' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.tongjia
                .filter((t) => {
                  if (!cleanQuery) return true;
                  // 严格精准匹配：只匹配通假字自身、本字自身或例句，绝不凭解释硬显
                  return (
                    t.char.toLowerCase().includes(cleanQuery) ||
                    t.originalChar.toLowerCase().includes(cleanQuery) ||
                    t.sentence.toLowerCase().includes(cleanQuery)
                  );
                })
                .map((t) => ({ ...t, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关通假字考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配文言字词本身与原文例句</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {list.map((t) => (
                  <div key={t.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-classical font-bold text-[#A33526]">“{t.char}”</span>
                        <span className="text-xs text-[#8A7F70] font-serif">通</span>
                        <span className="text-lg font-classical font-bold text-[#2B5E52]">“{t.originalChar}”</span>
                        <span className="text-xs px-2 py-0.5 bg-[#F6F0E6] text-[#8A5A2B] rounded border border-[#E8DCC9] font-bold">
                          {t.meaning}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(t.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        {displayBookTitle(t.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-sm text-[#383129] bg-[#FAF6EE] p-2 rounded font-content leading-relaxed">
                      {t.sentence}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 2: 古今异义 */}
          {selectedCategoryKey === 'gujin' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.gujin
                .filter((g) => {
                  if (!cleanQuery) return true;
                  // 严格精准匹配：只匹配古今异义字词自身或例句
                  return (
                    g.word.toLowerCase().includes(cleanQuery) ||
                    g.sentence.toLowerCase().includes(cleanQuery)
                  );
                })
                .map((g) => ({ ...g, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关古今异义考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配文言字词本身与原文例句</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {list.map((g) => (
                  <div key={g.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-classical font-bold text-lg text-[#8A5A2B]">
                        【{g.word}】
                      </span>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(g.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        {displayBookTitle(g.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                      <div className="bg-[#FAF5EC] p-2 rounded text-[#8C2E22] font-serif">
                        <span className="font-bold">古义：</span>{g.ancientMeaning}
                      </div>
                      <div className="bg-[#F0F5F8] p-2 rounded text-[#2E4A68] font-serif">
                        <span className="font-bold">今义：</span>{g.modernMeaning}
                      </div>
                    </div>
                    <p className="text-sm text-[#383129] font-content leading-relaxed bg-[#FDFBF7] p-2 rounded border border-[#EDE5D6]">
                      例句：{g.sentence}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 3: 一词多义 */}
          {selectedCategoryKey === 'yiciDuoyi' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.yiciDuoyi
                .filter((y) => {
                  if (!cleanQuery) return true;
                  // 严格精准匹配：只匹配多义字词本身或其各例句，绝不因释义偶见字硬显不同字！
                  return (
                    y.word.toLowerCase().includes(cleanQuery) ||
                    y.meanings.some((m) => m.sentence.toLowerCase().includes(cleanQuery))
                  );
                })
                .map((y) => ({ ...y, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关一词多义考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配文言字词本身与原文例句</p>
                </div>
              );
            }

            return (
              <div className="space-y-3.5">
                {list.map((y) => (
                  <div key={y.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-md bg-[#2B5E52] text-white flex items-center justify-center font-classical font-bold text-base border border-white/40 shadow-2xs shrink-0">
                          {y.word}
                        </span>
                        <span className="text-sm font-serif font-bold text-[#5C5144]">多义字研析</span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(y.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        源出：{displayBookTitle(y.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      {y.meanings.map((m, idx) => (
                        <div key={idx} className="p-2.5 bg-[#FAF7F0] rounded border border-[#E8DFC9] space-y-1">
                          <span className="font-bold text-[#245448] block font-serif">
                            义项 {idx + 1}：{m.meaning}
                          </span>
                          <span className="text-[#3F3931] font-content block leading-relaxed">
                            {m.sentence}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 4: 重点字词 */}
          {selectedCategoryKey === 'zhongdianZici' && (() => {
            const seen = new Set<string>();
            const list = filteredArticles
              .flatMap((art) =>
                (art.knowledge.zhongdianZici || [])
                  .filter((zc) => {
                    if (!cleanQuery) return true;
                    return (
                      zc.word.toLowerCase().includes(cleanQuery) ||
                      zc.sentence.toLowerCase().includes(cleanQuery) ||
                      zc.meaning.toLowerCase().includes(cleanQuery)
                    );
                  })
                  .map((zc) => ({ ...zc, article: art }))
              )
              .filter((item) => {
                const k = `${item.article.title}::${item.word}::${item.sentence}`;
                if (seen.has(k)) return false;
                seen.add(k);
                return true;
              });

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关重点字词</p>
                  <p className="text-xs text-[#8F8171]">可尝试搜索字词本身、释义或课文原句</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {list.slice(0, 120).map((zc) => (
                  <div key={zc.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-classical font-bold text-[#B45309]">
                          【{zc.word}】
                        </span>
                        <span className="text-xs px-2 py-0.5 bg-[#F6F0E6] text-[#8A5A2B] rounded border border-[#E8DCC9] font-bold">
                          {zc.meaning}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(zc.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        {displayBookTitle(zc.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-sm text-[#1F1C18] bg-[#FAF6EE] p-2.5 rounded font-content leading-[1.9]">
                      {renderMarkedSentence(zc.sentence, 'text-[#A33526]')}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 5: 词类活用 */}
          {selectedCategoryKey === 'cileiHuoyong' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.cileiHuoyong
                .filter((c) => {
                  if (!cleanQuery) return true;
                  // 严格精准匹配：只匹配活用词本身或例句
                  return (
                    c.word.toLowerCase().includes(cleanQuery) ||
                    c.type.toLowerCase().includes(cleanQuery) ||
                    c.sentence.toLowerCase().includes(cleanQuery)
                  );
                })
                .map((c) => ({ ...c, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关词类活用考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配文言字词本身与原文例句</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {list.map((c) => (
                  <div key={c.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-classical font-bold text-[#3A506B]">“{c.word}”</span>
                        <span className="text-xs px-2.5 py-0.5 bg-[#EFF4F8] text-[#284260] rounded border border-[#D2DFEB] font-serif font-bold">
                          {c.type}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(c.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        {displayBookTitle(c.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-xs sm:text-sm text-[#473F35]">
                      释义：<span className="font-bold text-[#1F1C18]">{c.usageMeaning}</span>
                    </div>
                    <p className="text-sm text-[#383129] bg-[#FAF6EE] p-2 rounded font-content leading-relaxed">
                      {c.sentence}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 6: 文言虚词 */}
          {selectedCategoryKey === 'wenyanXuci' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.wenyanXuci
                .filter((w) => {
                  if (!cleanQuery) return true;
                  return (
                    w.word.toLowerCase().includes(cleanQuery) ||
                    w.functions.some((f) => f.sentence.toLowerCase().includes(cleanQuery))
                  );
                })
                .map((w) => ({ ...w, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关文言虚词考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配文言字词本身与原文例句</p>
                </div>
              );
            }

            return (
              <div className="space-y-3.5">
                {list.map((w) => (
                  <div key={w.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-md bg-[#6B4C72] text-white flex items-center justify-center font-classical font-bold text-base border border-white/40 shadow-2xs shrink-0">
                          {w.word}
                        </span>
                        <span className="text-sm font-serif font-bold text-[#5C5144]">虚词用法</span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(w.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        源出：{displayBookTitle(w.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      {w.functions.map((f, idx) => (
                        <div key={idx} className="p-2.5 bg-[#FAF7F0] rounded border border-[#E8DFC9] space-y-1">
                          <span className="font-bold text-[#563E5C] block font-serif">
                            用法：{f.meaning ? `${f.role}（${f.meaning}）` : f.role}
                          </span>
                          <span className="text-[#3F3931] font-content block leading-relaxed">
                            {f.sentence}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 7: 特殊句式 */}
          {selectedCategoryKey === 'teshuJushi' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.teshuJushi
                .filter((j) => {
                  if (!cleanQuery) return true;
                  return (
                    j.type.toLowerCase().includes(cleanQuery) ||
                    j.sentence.toLowerCase().includes(cleanQuery)
                  );
                })
                .map((j) => ({ ...j, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关特殊句式考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配句式名称与原文例句</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {list.map((j) => (
                  <div key={j.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm px-2.5 py-0.5 bg-[#F2EDE2] text-[#8A5A2B] rounded border border-[#DDD0BE] font-serif font-bold">
                        {j.type}
                      </span>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(j.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        {displayBookTitle(j.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-[#1F1C18] bg-[#FCFAF6] p-2.5 rounded border border-[#EAE1D3] font-content leading-relaxed">
                      {j.sentence}
                    </p>
                    {j.translation && (
                      <p className="text-xs text-[#6B5F52] font-serif">
                        <span className="font-bold">译文：</span>{j.translation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 8: 固定结构 */}
          {selectedCategoryKey === 'gudingJiegou' && (() => {
            const list = filteredArticles.flatMap((art) =>
              art.knowledge.gudingJiegou
                .filter((gd) => {
                  if (!cleanQuery) return true;
                  return (
                    gd.structure.toLowerCase().includes(cleanQuery) ||
                    gd.sentence.toLowerCase().includes(cleanQuery)
                  );
                })
                .map((gd) => ({ ...gd, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关固定结构考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配结构本身与原文例句</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {list.map((gd) => (
                  <div key={gd.id} className="p-4 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-classical font-bold text-[#A33526]">
                        {gd.structure}
                      </span>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectArticle(gd.article);
                        }}
                        className="text-xs text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                      >
                        {displayBookTitle(gd.article.title)} <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-xs sm:text-sm text-[#473F35]">
                      意义用法：<span className="font-bold text-[#1F1C18]">{gd.meaning}</span>
                    </div>
                    <p className="text-sm text-[#383129] bg-[#FAF6EE] p-2 rounded font-content leading-relaxed">
                      {gd.sentence}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* Category 9: 生词注音 */}
          {selectedCategoryKey === 'shengciZhuyin' && (() => {
            const list = filteredArticles.flatMap((art) =>
              (art.knowledge.shengciZhuyin || [])
                .filter((sc) => {
                  if (!cleanQuery) return true;
                  return (
                    sc.word.toLowerCase().includes(cleanQuery) ||
                    sc.pinyin.toLowerCase().includes(cleanQuery)
                  );
                })
                .map((sc) => ({ ...sc, article: art }))
            );

            if (list.length === 0) {
              return (
                <div className="py-16 text-center text-[#8C7E6D] space-y-2">
                  <SearchX className="w-8 h-8 mx-auto text-[#B3A490]" />
                  <p className="font-classical font-bold text-base text-[#574E43]">未找到相关生词注音考点</p>
                  <p className="text-xs text-[#8F8171]">搜索关键词仅匹配生词字词或拼音</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {list.map((sc, idx) => (
                  <div key={idx} className="p-3 bg-white border border-[#E5DDCE] rounded-xl shadow-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-classical font-bold text-[#1F1C18]">
                        {sc.word}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#A33526]">
                        {sc.pinyin}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectArticle(sc.article);
                      }}
                      className="text-[11px] text-[#2B5E52] hover:underline font-serif flex items-center gap-0.5 cursor-pointer"
                    >
                      {displayBookTitle(sc.article.title)}
                    </button>
                  </div>
                ))}
              </div>
            );
          })()}

        </div>

        {/* 底部署名与横线 */}
        <div className="bg-[#FAF7F0] border-t border-[#E5DACB] py-2 px-6 flex flex-col items-center justify-center shrink-0">
          <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
            Mr.Zheng制作
          </div>
        </div>

      </div>
    </div>
  );
};
