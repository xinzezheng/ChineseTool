import React from 'react';
import { Search, Layers, ArrowLeft, Wrench } from 'lucide-react';
import { FontSizeController } from './FontSizeController';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenKnowledgeMatrix: () => void;
  currentTool?: 'toolbox' | 'wenyan' | 'timeline' | 'decibel';
  onBackToToolbox?: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onOpenKnowledgeMatrix,
  currentTool = 'wenyan',
  onBackToToolbox,
  deviceMode = 'desktop',
}) => {
  return (
    <header className="border-b border-[#E3D9CB] bg-[#FDFBF7]/95 backdrop-blur-sm sticky top-0 z-30 shadow-[0_2px_12px_-4px_rgba(70,50,30,0.06)]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4">
          
          {/* Row 1 on mobile: Logo & Action Buttons */}
          <div className="flex items-center justify-between gap-3 w-full md:w-auto">
            {/* 左上角工具标题 */}
            <div className={`flex items-center gap-2 sm:gap-3 shrink-0 ${deviceMode === 'mobile' ? 'pl-11 md:pl-0' : ''}`}>
              {currentTool !== 'toolbox' && onBackToToolbox && deviceMode !== 'mobile' && (
                <button
                  id="btn-header-back-to-toolbox"
                  onClick={onBackToToolbox}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-classical font-bold text-[#5B5043] bg-[#EFE9DD] hover:bg-[#E2D6C5] border border-[#DDD0BF] rounded-lg transition-colors cursor-pointer shadow-2xs whitespace-nowrap"
                  title="返回"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>返回</span>
                </button>
              )}

              <h1 className="text-xl sm:text-2xl font-classical font-bold tracking-wide text-[#231F1B] whitespace-nowrap flex items-center gap-2">
                <span>{currentTool === 'toolbox' ? '学习工具箱' : '文言文'}</span>
                {currentTool === 'wenyan' && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#FAF2E6] text-[#8A5A2B] border border-[#E3D5C1] font-classical font-bold">
                    工具
                  </span>
                )}
              </h1>
            </div>

            {/* Actions on mobile (Row 1 right: 紧凑字号 + 知识库，保证不溢出) */}
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              {currentTool === 'wenyan' && (
                <>
                  <FontSizeController />
                  <button
                    id="btn-knowledge-matrix-mobile"
                    onClick={onOpenKnowledgeMatrix}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-serif font-bold text-[#2B5E52] bg-[#EAF2EE] hover:bg-[#D8E6DF] border border-[#BFD9CE] rounded-full shadow-2xs cursor-pointer whitespace-nowrap"
                    title="查看文言知识总库"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>知识库</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Search bar (Full width on mobile as Row 2, centered on desktop) */}
          {currentTool === 'wenyan' && (
            <div className="w-full md:max-w-md relative flex-1">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8C8377] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="header-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="搜索课文、字词、注音或作者（单字检索时闪烁直达）..."
                  className="w-full pl-9 pr-8 py-1.5 sm:py-2 text-xs sm:text-sm bg-[#F5EFE6]/80 border border-[#DBD0C0] rounded-full focus:outline-none focus:border-[#A33526] focus:bg-white text-[#231F1B] placeholder-[#948A7D] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-xs text-[#8C8377] hover:text-[#231F1B] bg-[#EAE2D5] hover:bg-[#DDD2C0] rounded-full cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Action buttons on desktop: 字号无极调节 + 文言知识库 */}
          {currentTool === 'wenyan' && (
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              <FontSizeController />
              <button
                id="btn-knowledge-matrix"
                onClick={onOpenKnowledgeMatrix}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-serif font-bold text-[#2B5E52] bg-[#EAF2EE] hover:bg-[#D8E6DF] border border-[#BFD9CE] rounded-lg transition-all shadow-xs shrink-0 cursor-pointer whitespace-nowrap"
                title="查看文言知识核心考点汇总库"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>文言知识总库</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};
