import React, { useState } from 'react';
import { KnowledgePoints, SevenKnowledgeCategories } from '../types';
import { Search, Layers } from 'lucide-react';
import { KNOWLEDGE_CATEGORY_METAS } from '../data/defaultArticles';
import { renderMarkedSentence } from '../utils/ziciMarkRenderer';

interface KnowledgeSevenCategoriesProps {
  knowledge: KnowledgePoints;
  articleTitle: string;
}

export const KnowledgeSevenCategories: React.FC<KnowledgeSevenCategoriesProps> = ({
  knowledge,
  articleTitle,
}) => {
  const [activeKey, setActiveKey] = useState<keyof SevenKnowledgeCategories>('tongjia');
  const [filterText, setFilterText] = useState<string>('');

  // 统计各类考点数量 (重要考点4类 + 考点5类 = 共9类)
  const counts: Record<keyof SevenKnowledgeCategories, number> = {
    tongjia: knowledge.tongjia.length,
    gujin: knowledge.gujin.length,
    yiciDuoyi: knowledge.yiciDuoyi.length,
    zhongdianZici: knowledge.zhongdianZici?.length || 0,
    cileiHuoyong: knowledge.cileiHuoyong.length,
    wenyanXuci: knowledge.wenyanXuci.length,
    teshuJushi: knowledge.teshuJushi.length,
    gudingJiegou: knowledge.gudingJiegou.length,
    shengciZhuyin: knowledge.shengciZhuyin?.length || 0,
  };

  const currentMeta =
    KNOWLEDGE_CATEGORY_METAS.find((m) => m.key === activeKey) || KNOWLEDGE_CATEGORY_METAS[0];

  return (
    <div className="bg-[#FCFAF6] border border-[#E5DCD0] rounded-xl shadow-xs overflow-hidden flex flex-col">
      
      {/* Header bar */}
      <div className="bg-[#F6EFE3] border-b border-[#E3D8C8] px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#A33526]" />
          <h3 className="font-classical font-bold text-sm sm:text-base text-[#231F1B]">
            九类文言考点精析
          </h3>
          <span className="text-[11px] sm:text-xs text-[#7A6F62] font-serif">
            ({articleTitle})
          </span>
        </div>

        {/* 搜索过滤框 */}
        <div className="relative w-full sm:w-44 text-xs">
          <Search className="w-3.5 h-3.5 text-[#8C7F70] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="搜索考点字词或例句..."
            className="w-full pl-7 pr-3 py-1 bg-white border border-[#D5C9B8] rounded text-xs text-[#2A2520] focus:outline-none focus:border-[#A33526]"
          />
          {filterText && (
            <button
              onClick={() => setFilterText('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 8 Category Tabs */}
      <div className="bg-[#F0E8DC]/70 border-b border-[#E3D9CB] px-2 py-1.5 relative flex items-center gap-1">
        <button
          type="button"
          onClick={(e) => {
            const container = e.currentTarget.nextElementSibling as HTMLElement;
            if (container) container.scrollLeft -= 140;
          }}
          className="hidden sm:flex items-center justify-center w-5 h-7 text-[#7A6F62] hover:text-[#1F1C18] hover:bg-[#E5DCD0] rounded cursor-pointer shrink-0 transition-colors text-xs font-bold"
          title="向左滑动考点"
        >
          ‹
        </button>

        <div
          onWheel={(e) => {
            if (e.deltaY) {
              e.currentTarget.scrollLeft += e.deltaY;
            }
          }}
          className="flex items-center gap-1 overflow-x-auto classical-scroll-x pb-1 flex-1 scroll-smooth"
        >
          {KNOWLEDGE_CATEGORY_METAS.map((cat) => {
            const isActive = activeKey === cat.key;
            const count = counts[cat.key];

            return (
              <button
                key={cat.key}
                id={`tab-cat-${cat.index}`}
                onClick={() => setActiveKey(cat.key)}
                className={`whitespace-nowrap px-3 py-1.5 text-xs sm:text-sm font-serif rounded transition-all flex items-center gap-1.5 border shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#2C2723] border-[#C8BEAE] font-semibold shadow-xs'
                    : 'bg-transparent text-[#6B6357] border-transparent hover:bg-[#EBE2D3]'
                }`}
              >
                <span 
                  className="w-4 h-4 rounded-full text-[10px] sm:text-xs flex items-center justify-center font-serif text-white shrink-0"
                  style={{ backgroundColor: cat.color }}
                >
                  {cat.index}
                </span>
                <span>{cat.name}</span>
                {cat.isImportant && (
                  <span className="text-[9px] px-1 py-0.2 rounded bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7] font-bold">
                    重
                  </span>
                )}
                <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-[#F0EBE1] text-[#A33526]' : 'bg-[#E5DDCF] text-[#7A7164]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={(e) => {
            const container = e.currentTarget.previousElementSibling as HTMLElement;
            if (container) container.scrollLeft += 140;
          }}
          className="hidden sm:flex items-center justify-center w-5 h-7 text-[#7A6F62] hover:text-[#1F1C18] hover:bg-[#E5DCD0] rounded cursor-pointer shrink-0 transition-colors text-xs font-bold"
          title="向右滑动考点"
        >
          ›
        </button>
      </div>

      {/* Tab Content Body (可上下滑动的知识框容器) */}
      <div className="p-3.5 sm:p-4 flex-1 overflow-y-auto max-h-[350px] sm:max-h-[420px] space-y-3.5">
        
        {/* Category Description Banner */}
        <div className="bg-[#F9F5EC] border border-[#E9DFCF] rounded p-2.5 text-xs sm:text-sm text-[#5B5043] font-serif flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#2C2723]">
              第{currentMeta.index}类 · {currentMeta.name}
            </span>
            {currentMeta.isImportant && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7] font-bold">
                重要考点
              </span>
            )}
            <span>—</span>
            <span>{currentMeta.shortDesc}</span>
          </div>
          <span className="text-xs font-bold text-[#A33526]">
            共 {counts[activeKey]} 条
          </span>
        </div>

        {/* 1. 通假字 */}
        {activeKey === 'tongjia' && (
          <div className="space-y-3">
            {knowledge.tongjia.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的重点通假字</p>
            ) : (
              knowledge.tongjia
                .filter((item) => !filterText || item.char.includes(filterText) || item.originalChar.includes(filterText) || item.meaning.includes(filterText) || item.sentence.includes(filterText))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-classical font-bold text-[#A33526] bg-[#FAF1F0] px-2.5 py-0.5 rounded border border-[#EACCC7]">
                          “{item.char}”
                        </span>
                        <span className="text-sm text-[#7A7063] font-serif">
                          通
                        </span>
                        <span className="text-lg font-classical font-bold text-[#2B5E52] bg-[#F0F6F4] px-2.5 py-0.5 rounded border border-[#CCE2DA]">
                          “{item.originalChar}”
                        </span>
                      </div>
                      <span className="text-xs sm:text-sm px-2.5 py-0.5 rounded bg-[#F7F2EA] text-[#8C5D2B] border border-[#E6D9C5] font-serif font-bold">
                        释义：{item.meaning}
                      </span>
                    </div>

                    <div className="text-sm text-[#38322B] bg-[#FDFBF7] p-2.5 rounded border border-[#EDE5D6] font-content leading-relaxed">
                      <span className="text-[#8C8070] mr-1">出处例句：</span>
                      <span className="font-semibold text-[#1F1C18]">{item.sentence}</span>
                    </div>

                    {item.note && (
                      <p className="text-xs sm:text-sm text-[#7A6A58] flex items-center gap-1 font-serif pt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A33526]"></span>
                        提点：{item.note}
                      </p>
                    )}
                  </div>
                ))
            )}
          </div>
        )}

        {/* 2. 古今异义 */}
        {activeKey === 'gujin' && (
          <div className="space-y-3">
            {knowledge.gujin.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的重点古今异义词</p>
            ) : (
              knowledge.gujin
                .filter((item) => !filterText || item.word.includes(filterText) || item.ancientMeaning.includes(filterText) || item.modernMeaning.includes(filterText) || item.sentence.includes(filterText))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2.5"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-lg font-classical font-bold text-[#8A5A2B] bg-[#F9F5EC] px-3 py-0.5 rounded border border-[#E8DCC9]">
                        【{item.word}】
                      </span>
                      <span className="text-xs text-[#7A6F62] font-serif font-bold">古今对读</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                      <div className="p-2.5 bg-[#FBF8F2] border border-[#EBE1D0] rounded">
                        <span className="text-[#A33526] font-bold font-serif block mb-0.5">● 古义：</span>
                        <p className="text-[#1F1C18] font-medium">{item.ancientMeaning}</p>
                      </div>
                      <div className="p-2.5 bg-[#F3F6F8] border border-[#D9E3EA] rounded">
                        <span className="text-[#3A506B] font-bold font-serif block mb-0.5">● 今义：</span>
                        <p className="text-[#1F1C18] font-medium">{item.modernMeaning}</p>
                      </div>
                    </div>

                    <div className="text-sm text-[#38322B] bg-[#FDFBF7] p-2.5 rounded border border-[#EDE5D6] font-content leading-relaxed">
                      <span className="text-[#8C8070] mr-1">文中例句：</span>
                      <span className="text-[#1F1C18] font-medium">{item.sentence}</span>
                    </div>

                    {item.analysis && (
                      <p className="text-xs sm:text-sm text-[#6B6154] font-serif">
                        <span className="font-bold text-[#8A5A2B]">解析：</span>{item.analysis}
                      </p>
                    )}
                  </div>
                ))
            )}
          </div>
        )}

        {/* 3. 一词多义 */}
        {activeKey === 'yiciDuoyi' && (
          <div className="space-y-3">
            {knowledge.yiciDuoyi.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的重点一词多义项</p>
            ) : (
              knowledge.yiciDuoyi
                .filter((item) => !filterText || item.word.includes(filterText) || item.meanings.some(m => m.meaning.includes(filterText) || m.sentence.includes(filterText)))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2.5"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-8 h-8 rounded-md bg-[#2B5E52] text-white flex items-center justify-center font-classical font-bold text-lg border border-white/30 shadow-2xs shrink-0">
                        {item.word}
                      </span>
                      <span className="text-xs sm:text-sm text-[#5C5245] font-serif font-bold">
                        核心多义辨析（共 {item.meanings.length} 个义项）
                      </span>
                    </div>

                    <div className="space-y-2">
                      {item.meanings.map((m, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded text-sm border ${
                            m.isCurrentArticle
                              ? 'bg-[#F2F8F5] border-[#CCE4D9]'
                              : 'bg-[#FDFBF8] border-[#EDE5D8]'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-bold text-[#245448] font-serif flex items-center gap-1.5">
                              <span className="w-4 h-4 rounded-full bg-[#3D7466] text-white text-[11px] flex items-center justify-center font-sans">
                                {idx + 1}
                              </span>
                              {m.meaning}
                            </span>
                            {m.isCurrentArticle && (
                              <span className="text-xs px-2 py-0.5 rounded bg-[#D6EBE0] text-[#1E4E42] border border-[#BBDBCB] font-bold">
                                本课用法
                              </span>
                            )}
                          </div>
                          <p className="text-[#2C2723] font-content pl-6 leading-relaxed">
                            例句：{m.sentence}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 4. 重点字词 */}
        {activeKey === 'zhongdianZici' && (
          <div className="space-y-3">
            {(!knowledge.zhongdianZici || knowledge.zhongdianZici.length === 0) ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课暂未收录重点字词专项练习</p>
            ) : (
              knowledge.zhongdianZici
                .filter(
                  (item) =>
                    !filterText ||
                    item.word.includes(filterText) ||
                    item.meaning.includes(filterText) ||
                    item.sentence.includes(filterText)
                )
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2.5"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-classical font-bold text-[#B45309] bg-[#FEF3C7]/60 px-2.5 py-0.5 rounded border border-[#F59E0B]/30">
                          【{item.word}】
                        </span>
                        {item.isTongjia && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7] font-bold">
                            兼通假字
                          </span>
                        )}
                      </div>
                      <span className="text-xs sm:text-sm px-2.5 py-0.5 rounded bg-[#F7F2EA] text-[#8C5D2B] border border-[#E6D9C5] font-serif font-bold">
                        释义：{item.meaning}
                      </span>
                    </div>

                    <div className="text-sm text-[#1F1C18] bg-[#FDFBF7] p-3 rounded border border-[#EDE5D6] font-content leading-[1.9] font-semibold">
                      {renderMarkedSentence(item.sentence, 'text-[#A33526]')}
                    </div>

                    {item.options && item.options.length === 6 && (
                      <div className="text-xs text-[#6B6154] bg-[#FAF7F0] p-2.5 rounded border border-[#EFE6D5] grid grid-cols-2 sm:grid-cols-3 gap-1.5 font-serif">
                        {item.options.map((opt, oIdx) => (
                          <span key={oIdx} className={oIdx === 0 ? 'text-[#2B5E52] font-bold' : ''}>
                            {['A', 'B', 'C', 'D', 'E', 'F'][oIdx]}. {opt}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
            )}
          </div>
        )}

        {/* 5. 词类活用 */}
        {activeKey === 'cileiHuoyong' && (
          <div className="space-y-3">
            {knowledge.cileiHuoyong.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的词类活用现象</p>
            ) : (
              knowledge.cileiHuoyong
                .filter((item) => !filterText || item.word.includes(filterText) || item.type.includes(filterText) || item.usageMeaning.includes(filterText) || item.sentence.includes(filterText))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-lg font-classical font-bold text-[#3A506B] bg-[#EFF4F8] px-2.5 py-0.5 rounded border border-[#D5E1EC]">
                        “{item.word}”
                      </span>
                      <span className="text-xs sm:text-sm px-2.5 py-0.5 rounded bg-[#EAF0F6] text-[#294361] border border-[#C9D9E8] font-serif font-bold">
                        {item.type}
                      </span>
                    </div>

                    <div className="p-2.5 bg-[#F8F5EE] border border-[#EBE1D0] rounded text-sm">
                      <span className="text-[#7A6B56] font-serif mr-1">活用释义：</span>
                      <span className="font-bold text-[#1F1C18]">{item.usageMeaning}</span>
                      {item.originalType && (
                        <span className="text-[#7A6E5E] ml-2 font-normal">({item.originalType})</span>
                      )}
                    </div>

                    <div className="text-sm text-[#38322B] bg-[#FDFBF7] p-2.5 rounded border border-[#EDE5D6] font-content leading-relaxed">
                      <span className="text-[#8C8070] mr-1">例句出处：</span>
                      <span className="text-[#1F1C18] font-medium">{item.sentence}</span>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 6. 文言虚词 */}
        {activeKey === 'wenyanXuci' && (
          <div className="space-y-3">
            {knowledge.wenyanXuci.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的重点虚词解析</p>
            ) : (
              knowledge.wenyanXuci
                .filter((item) => !filterText || item.word.includes(filterText) || item.functions.some(f => f.role.includes(filterText) || f.meaning.includes(filterText) || f.sentence.includes(filterText)))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2.5"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-8 h-8 rounded-md bg-[#6B4C72] text-white flex items-center justify-center font-classical text-lg font-bold border border-white/30 shadow-2xs shrink-0">
                        {item.word}
                      </span>
                      <span className="text-xs sm:text-sm text-[#5C5245] font-serif font-bold">
                        核心虚词用法辨析
                      </span>
                    </div>

                    <div className="space-y-2">
                      {item.functions.map((f, idx) => (
                        <div key={idx} className="p-3 rounded bg-[#F8F9FA] border border-[#E3E8EC] text-sm space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#54365C] font-serif">
                              用法 {idx + 1}：{f.role}
                            </span>
                          </div>
                          <p className="text-[#554E44] text-xs sm:text-sm">
                            说明：{f.meaning}
                          </p>
                          <p className="text-[#1F1C18] font-content text-sm bg-white p-2 rounded border border-[#EBE5DB] leading-relaxed">
                            例句：{f.sentence}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 7. 特殊句式 */}
        {activeKey === 'teshuJushi' && (
          <div className="space-y-3">
            {knowledge.teshuJushi.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的特殊句式例析</p>
            ) : (
              knowledge.teshuJushi
                .filter((item) => !filterText || item.type.includes(filterText) || (item.subType && item.subType.includes(filterText)) || item.sentence.includes(filterText) || (item.translation && item.translation.includes(filterText)))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2.5"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs sm:text-sm px-3 py-0.5 rounded bg-[#EDF5F0] text-[#345944] border border-[#CFE4D7] font-serif font-bold">
                        {item.type}
                      </span>
                      {item.subType && (
                        <span className="text-xs px-2.5 py-0.5 rounded bg-[#F9F5EC] text-[#786955] border border-[#E5DAC8] font-serif">
                          {item.subType}
                        </span>
                      )}
                    </div>

                    <div className="text-sm bg-[#FBF9F5] p-3 rounded border border-[#ECE2D2] font-content space-y-1.5 leading-relaxed">
                      <div className="text-[#1F1C18] font-bold">{item.sentence}</div>
                      {item.translation && (
                        <div className="text-[#695E50] text-xs sm:text-sm">译文：{item.translation}</div>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#473E33] font-serif bg-[#FAF5EE] p-2.5 rounded border border-[#EADFCF] leading-relaxed">
                      <span className="font-bold text-[#345944]">解析：</span>
                      {item.analysis}
                    </p>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 8. 文言固定结构 */}
        {activeKey === 'gudingJiegou' && (
          <div className="space-y-3">
            {knowledge.gudingJiegou.length === 0 ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无明显的文言固定结构</p>
            ) : (
              knowledge.gudingJiegou
                .filter((item) => !filterText || item.structure.includes(filterText) || item.meaning.includes(filterText) || item.sentence.includes(filterText))
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#BFB19D] transition-colors space-y-2.5"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-lg font-classical font-bold text-[#9C413D] bg-[#FDF1EF] px-3 py-0.5 rounded border border-[#EFCAC5]">
                        【{item.structure}】
                      </span>
                      <span className="text-xs sm:text-sm px-2.5 py-0.5 rounded bg-[#F9F5EC] text-[#786955] border border-[#E8DFC9] font-serif font-bold">
                        固定句式结构
                      </span>
                    </div>

                    <div className="p-3 bg-[#FAF6EE] border border-[#E9DFCF] rounded text-sm text-[#3F372E] font-serif leading-relaxed">
                      <span className="font-bold text-[#8A5A2B] mr-1">用法与含义：</span>
                      {item.meaning}
                    </div>

                    <div className="text-sm text-[#38322B] bg-[#FDFBF7] p-2.5 rounded border border-[#EDE5D6] font-content leading-relaxed">
                      <span className="text-[#8C8070] mr-1">课文例句：</span>
                      <span className="font-bold text-[#1F1C18]">{item.sentence}</span>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 9. 生词注音 */}
        {activeKey === 'shengciZhuyin' && (
          <div className="space-y-3">
            {(!knowledge.shengciZhuyin || knowledge.shengciZhuyin.length === 0) ? (
              <p className="text-center py-8 text-sm text-[#8A8073]">本课无专门生词注音记录</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {knowledge.shengciZhuyin
                  .filter((item) => !filterText || item.word.includes(filterText) || item.pinyin.includes(filterText) || (item.note && item.note.includes(filterText)))
                  .map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 bg-white border border-[#E6DDCE] rounded-lg shadow-xs hover:border-[#1B4965]/50 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-lg font-classical font-bold text-[#1B4965]">
                          {item.word}
                        </span>
                        {item.note && (
                          <span className="text-xs px-2 py-0.5 rounded bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7] font-serif font-bold">
                            {item.note}
                          </span>
                        )}
                      </div>
                      <span className="text-base font-sans font-bold text-[#C5221F] px-2.5 py-0.5 rounded bg-[#FAF1F0] border border-[#EACEC8] shrink-0 select-none">
                        {item.pinyin}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
