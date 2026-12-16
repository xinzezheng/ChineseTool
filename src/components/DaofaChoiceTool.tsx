import React, { useMemo, useState } from 'react';
import { ArrowLeft, ListOrdered, X, BookOpen } from 'lucide-react';
import { DAOFA_CHOICE_GROUPS, DaofaReviewGroup } from '../data/daofaChoiceData';

interface DaofaChoiceToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

/**
 * 道法选择题 · 知识点清单（复习版）
 * 直接把用户给的原文知识点与答案显示出来（无题干/选项/答案开关），
 * 顶部保留按主题快速跳转的目录。
 */
export const DaofaChoiceTool: React.FC<DaofaChoiceToolProps> = ({ onBack }) => {
  const groups: DaofaReviewGroup[] = DAOFA_CHOICE_GROUPS;
  const [isDirectoryOpen, setIsDirectoryOpen] = useState<boolean>(false);

  const jumpTo = (id: string) => {
    setIsDirectoryOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalLines = useMemo(
    () => groups.reduce((n, g) => n + g.lines.length, 0),
    [groups]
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
                道法选择题
              </h1>
              <p className="text-[11px] sm:text-xs text-[#7A6E5E] font-sans">
                知识点清单 · 答案直接显示，供复习背诵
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
      </header>

      {/* 主体知识点 */}
      <main className="max-w-4xl mx-auto w-full px-3 sm:px-6 pt-6 flex-1 space-y-4">
        {groups.map((group) => (
          <article
            key={group.id}
            id={group.id}
            className="bg-white border border-[#DDD0BC] rounded-2xl p-4 sm:p-6 shadow-xs space-y-3 scroll-mt-20"
          >
            {group.title && (
              <h2 className="text-sm sm:text-base font-bold text-[#8C2E22] border-b border-[#EFE8DD] pb-2">
                {group.title}
              </h2>
            )}

            {group.lines.length > 0 && (
              <ul className="space-y-2">
                {group.lines.map((line, i) => (
                  <li
                    key={i}
                    className="text-sm sm:text-[15px] text-[#1F1C18] leading-relaxed flex gap-2"
                  >
                    {line.marker && (
                      <span className="font-mono text-[#8C2E22] shrink-0 select-none">
                        {line.marker}
                      </span>
                    )}
                    <span className="flex-1">{line.text}</span>
                  </li>
                ))}
              </ul>
            )}

            {group.note && (
              <p className="text-sm sm:text-[15px] text-[#1F1C18] leading-relaxed">
                {group.note}
              </p>
            )}

            {group.tail && (
              <p className="text-sm sm:text-[15px] text-[#2C241B] leading-relaxed font-bold">
                {group.tail}
              </p>
            )}
          </article>
        ))}
      </main>

      {/* 目录右侧抽屉 */}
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
                <h3 className="font-bold text-base text-[#2C241B]">知识点目录</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDirectoryOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5 flex-1">
              {groups.map((group, index) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => jumpTo(group.id)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-2 bg-white text-[#3B2F23] border-[#DDD0BC] hover:bg-[#FAF4EB]"
                >
                  <span className="font-mono text-[11px] text-[#8C2E22] shrink-0">
                    {index + 1}.
                  </span>
                  <span className="flex-1 truncate">{group.topic}</span>
                </button>
              ))}
            </div>

            <div className="pt-3 mt-3 border-t border-[#DDD0BC] text-[11px] text-[#7A6E5E] font-sans">
              共 {groups.length} 个知识点分组 · {totalLines} 条要点
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DaofaChoiceTool;
