import React, { useMemo, useState } from 'react';
import { ArrowLeft, ListOrdered, X, Search, BookOpen, Layers } from 'lucide-react';
import {
  DAOFA_OUTLINE_UNITS,
  DAOFA_OUTLINE_TITLE,
  DAOFA_OUTLINE_NOTE,
} from '../data/daofaOutlineData';

interface DaofaOutlineToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const DaofaOutlineTool: React.FC<DaofaOutlineToolProps> = ({ onBack }) => {
  const [query, setQuery] = useState('');
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  const q = query.trim();

  const filteredUnits = useMemo(() => {
    if (!q) return DAOFA_OUTLINE_UNITS;
    return DAOFA_OUTLINE_UNITS.map((u) => ({
      ...u,
      lessons: u.lessons
        .map((l) => ({
          ...l,
          sections: l.sections.filter(
            (s) =>
              s.title.includes(q) ||
              s.paragraphs.some((p) => p.includes(q)) ||
              l.title.includes(q) ||
              u.title.includes(q)
          ),
        }))
        .filter((l) => l.sections.length > 0),
    })).filter((u) => u.lessons.length > 0);
  }, [q]);

  const jumpTo = (sectionId: string) => {
    setIsDirectoryOpen(false);
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalSections = DAOFA_OUTLINE_UNITS.reduce(
    (n, u) => n + u.lessons.reduce((m, l) => m + l.sections.length, 0),
    0
  );

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] text-[#1F1C18] flex flex-col font-serif select-text pb-16">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-40 bg-[#F7F2EA] border-b border-[#DDD0BC] px-3 sm:px-6 py-3 shadow-2xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-1.5 sm:p-2 rounded-xl bg-white hover:bg-[#EFE8DD] text-[#3B2F23] border border-[#DDD0BC] shadow-2xs transition-colors cursor-pointer"
              title="返回工具箱"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-xl font-bold tracking-wide text-[#2C241B]">
                道法知识提纲
              </h1>
              <p className="text-[11px] sm:text-xs text-[#7A6E5E] font-sans">
                {DAOFA_OUTLINE_TITLE} · 全册复习提纲
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDirectoryOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#EFE8DD] text-[#1F1C18] border border-[#DDD0BC] text-xs sm:text-sm font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <ListOrdered className="w-4 h-4 text-[#8C2E22]" />
              <span>目录</span>
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-2 flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#DDD0BC]">
            <Search className="w-4 h-4 text-[#8C2E22] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索知识点（如：创新、共同富裕、全过程人民民主）"
              className="w-full bg-transparent outline-none text-xs sm:text-sm font-sans text-[#1F1C18] placeholder:text-[#A79A87]"
            />
          </div>
          {q && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-bold text-[#8C2E22] hover:underline cursor-pointer shrink-0"
            >
              清除
            </button>
          )}
        </div>
      </header>

      {/* 说明条 */}
      <div className="bg-[#FAF7F0] border-b border-[#E8DDCD] px-3 sm:px-6 py-2">
        <div className="max-w-6xl mx-auto text-[11px] sm:text-xs text-[#7A6E5E] font-sans flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-bold text-[#8C2E22]">{DAOFA_OUTLINE_NOTE}</span>
          <span className="inline-flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> 4 个单元 · 10 课 · {totalSections} 个框
          </span>
        </div>
      </div>

      {/* 主体内容 */}
      <main className="max-w-4xl mx-auto w-full px-3 sm:px-6 pt-6 flex-1 space-y-8">
        {filteredUnits.length === 0 && (
          <div className="py-20 text-center bg-white rounded-2xl border border-[#DDD0BC] text-sm text-[#7A6E5E]">
            没有找到包含「{q}」的知识点
          </div>
        )}

        {filteredUnits.map((unit) => (
          <section key={unit.id} className="space-y-4">
            <div className="bg-[#8C2E22] text-white rounded-xl px-4 py-2.5 text-base sm:text-lg font-bold tracking-wide">
              {unit.title}
            </div>

            {unit.lessons.map((lesson) => (
              <div key={lesson.id} className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#2C241B] border-l-4 border-[#8C2E22] pl-2.5">
                  {lesson.title}
                </h2>

                {lesson.sections.map((sec) => (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className={`bg-white border rounded-2xl p-4 sm:p-5 shadow-xs space-y-2 scroll-mt-24 ${
                      activeSectionId === sec.id ? 'border-[#8C2E22]' : 'border-[#DDD0BC]'
                    }`}
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#8C2E22] border-b border-[#EFE8DD] pb-1.5">
                      {sec.title}
                    </h3>
                    <div className="space-y-1.5">
                      {sec.paragraphs.map((p, i) => (
                        <p
                          key={i}
                          className={`text-xs sm:text-sm leading-relaxed ${
                            p.includes('▲') ? 'text-[#1F1C18] font-bold' : 'text-[#3E342B]'
                          }`}
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </section>
        ))}
      </main>

      {/* 目录侧边抽屉 */}
      {isDirectoryOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs font-serif"
          onClick={() => setIsDirectoryOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-[#FDFBF7] h-full shadow-2xl border-l border-[#DDD0BC] flex flex-col p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DDD0BC] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#8C2E22]" />
                <h3 className="font-bold text-base text-[#2C241B]">知识提纲目录</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDirectoryOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 flex-1">
              {DAOFA_OUTLINE_UNITS.map((unit) => (
                <div key={unit.id}>
                  <div className="text-xs font-bold text-[#8C2E22] mb-1">{unit.title}</div>
                  {unit.lessons.map((lesson) => (
                    <div key={lesson.id} className="mb-2">
                      <div className="text-xs font-bold text-[#3B2F23] px-1">{lesson.title}</div>
                      <div className="mt-1 space-y-1">
                        {lesson.sections.map((sec) => (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => jumpTo(sec.id)}
                            className="w-full text-left px-2 py-1 rounded-lg text-[11px] text-[#55473A] hover:bg-[#FAF4EB] cursor-pointer"
                          >
                            {sec.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DaofaOutlineTool;
