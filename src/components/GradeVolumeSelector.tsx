import React from 'react';
import { GradeType, VolumeType, SevenKnowledgeCategories } from '../types';
import {
  GRADE_CONFIGS,
  VOLUME_CONFIGS,
  IMPORTANT_KNOWLEDGE_METAS,
  REGULAR_KNOWLEDGE_METAS,
} from '../data/defaultArticles';
import { Layers, LayoutGrid, List, Star, CheckSquare } from 'lucide-react';

export type KnowledgeCategoryFilter = keyof SevenKnowledgeCategories | 'all';

interface GradeVolumeSelectorProps {
  selectedGrade: GradeType | 'all';
  onSelectGrade: (grade: GradeType | 'all') => void;
  selectedVolume: VolumeType | 'all';
  onSelectVolume: (vol: VolumeType | 'all') => void;
  selectedKnowledgeCategory: KnowledgeCategoryFilter;
  onSelectKnowledgeCategory: (cat: KnowledgeCategoryFilter) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  isBatchMode?: boolean;
  onToggleBatchMode?: () => void;
  isZiciSelectMode?: boolean;
  onToggleZiciSelectMode?: () => void;
}

export const GradeVolumeSelector: React.FC<GradeVolumeSelectorProps> = ({
  selectedGrade,
  onSelectGrade,
  selectedVolume,
  onSelectVolume,
  selectedKnowledgeCategory,
  onSelectKnowledgeCategory,
  viewMode,
  onViewModeChange,
  isBatchMode = false,
  onToggleBatchMode,
  isZiciSelectMode = false,
  onToggleZiciSelectMode,
}) => {
  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY) {
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  const isKnowledgeMode = selectedKnowledgeCategory !== 'all';
  const isZiciMode = selectedKnowledgeCategory === 'zhongdianZici';

  return (
    <div className="bg-[#FCFAF5] border border-[#E5DDD0] rounded-xl p-2.5 sm:p-3.5 shadow-xs space-y-2.5">
      {/* Top row: Grade & Volume selection */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        {/* Grade Selection */}
        <div
          onWheel={handleHorizontalWheel}
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5"
        >
          <span className="text-xs font-serif text-[#786E63] flex items-center gap-1 font-semibold px-0.5 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A33526]"></span>
            年级：
          </span>
          <button
            id="grade-btn-all"
            onClick={() => onSelectGrade('all')}
            className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all cursor-pointer shrink-0 ${
              selectedGrade === 'all'
                ? 'bg-[#2B2824] text-[#F9F6F0] font-bold shadow-xs'
                : 'bg-[#F2ECE1] text-[#696156] hover:bg-[#E8E0D2] font-semibold'
            }`}
          >
            全部
          </button>
          {GRADE_CONFIGS.map((g) => {
            const isSelected = selectedGrade === g.key;
            return (
              <button
                key={g.key}
                id={`grade-btn-${g.key}`}
                onClick={() => onSelectGrade(g.key)}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#A33526] text-[#FAF6F0] border-[#8C2C1F] font-bold shadow-xs'
                    : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>

        {/* Volume Selection (上册 / 下册) */}
        <div
          onWheel={handleHorizontalWheel}
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 border-t sm:border-t-0 pt-1.5 sm:pt-0 border-[#EFE7DA]"
        >
          <span className="text-xs font-serif text-[#786E63] flex items-center gap-1 font-bold px-0.5 whitespace-nowrap shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B5E52]"></span>
            分册：
          </span>
          <button
            id="vol-btn-all"
            onClick={() => onSelectVolume('all')}
            className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all cursor-pointer shrink-0 ${
              selectedVolume === 'all'
                ? 'bg-[#2B5E52] text-[#FAF6F0] font-bold shadow-xs'
                : 'bg-[#F2ECE1] text-[#696156] hover:bg-[#E8E0D2] font-semibold'
            }`}
          >
            全册
          </button>
          {VOLUME_CONFIGS.map((v) => {
            const isSelected = selectedVolume === v.key;
            return (
              <button
                key={v.key}
                id={`vol-btn-${v.key}`}
                onClick={() => onSelectVolume(v.key)}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#2B5E52] text-[#FAF6F0] border-[#20493F] font-bold shadow-xs'
                    : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Middle row: 考点分类（全部篇目 + 常规考点）与右侧操作区 */}
      <div className="pt-2 border-t border-[#EDE4D6] flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div
          onWheel={handleHorizontalWheel}
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 flex-1"
        >
          <span className="text-xs font-serif text-[#786E63] mr-0.5 flex items-center gap-1 font-bold whitespace-nowrap shrink-0">
            <Layers className="w-3.5 h-3.5 text-[#3A506B]" />
            考点：
          </span>
          <button
            id="knowledge-btn-all"
            onClick={() => onSelectKnowledgeCategory('all')}
            className={`whitespace-nowrap px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer shrink-0 ${
              selectedKnowledgeCategory === 'all'
                ? 'bg-[#2B2824] text-[#F9F6F0] font-bold shadow-xs'
                : 'text-[#61594F] hover:bg-[#EFE7DA] bg-[#F7F1E7]/70 font-semibold'
            }`}
          >
            全部篇目
          </button>
          {REGULAR_KNOWLEDGE_METAS.map((cat) => {
            const isSelected = selectedKnowledgeCategory === cat.key;
            return (
              <button
                key={cat.key}
                id={`knowledge-btn-${cat.key}`}
                onClick={() => onSelectKnowledgeCategory(cat.key)}
                className={`whitespace-nowrap px-2.5 py-1 text-xs rounded-lg transition-all border cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#A33526] text-white border-[#8C2C1F] font-bold shadow-xs'
                    : 'text-[#5A5045] hover:bg-[#EDE3D3] bg-[#F7F1E7]/90 border-[#E2D8C7] font-semibold'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Right: 全部篇目模式下展示排列方式与选择背诵；重点字词模式下展示选择背诵；其他考点展示提示 */}
        {!isKnowledgeMode ? (
          <div className="flex items-center gap-2 shrink-0 self-end lg:self-auto">
            {onToggleBatchMode && (
              <button
                type="button"
                onClick={onToggleBatchMode}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer shadow-2xs border whitespace-nowrap shrink-0 ${
                  isBatchMode
                    ? 'bg-[#8C2E22] text-white border-[#722319] ring-2 ring-[#8C2E22]/20'
                    : 'bg-white text-[#7C2D12] hover:bg-[#FAF1F0] border-[#ECCDC7]'
                }`}
                title="勾选多篇文言文直接合并输出背诵译文表"
              >
                <span>{isBatchMode ? '退出多选' : '选择背诵'}</span>
              </button>
            )}

            <div className="flex items-center gap-1 bg-[#F0EAE0] p-1 rounded-lg border border-[#DDD2C0]">
              <span className="text-[11px] text-[#7A6F62] font-classical px-1 font-bold whitespace-nowrap">
                排列：
              </span>

              <button
                id="btn-view-mode-grid"
                onClick={() => onViewModeChange('grid')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-classical font-bold transition-all cursor-pointer whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-[#A33526] text-white shadow-xs'
                    : 'text-[#5C5347] hover:bg-[#E5DCD0]'
                }`}
                title="以表格/网格卡片排列"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>表格</span>
              </button>

              <button
                id="btn-view-mode-list"
                onClick={() => onViewModeChange('list')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-classical font-bold transition-all cursor-pointer whitespace-nowrap ${
                  viewMode === 'list'
                    ? 'bg-[#A33526] text-white shadow-xs'
                    : 'text-[#5C5347] hover:bg-[#E5DCD0]'
                }`}
                title="以紧凑列表行排列"
              >
                <List className="w-3.5 h-3.5" />
                <span>列表</span>
              </button>
            </div>
          </div>
        ) : isZiciMode ? (
          <div className="flex items-center gap-2 shrink-0 self-end lg:self-auto">
            {onToggleZiciSelectMode && (
              <button
                id="btn-zici-select-recite"
                type="button"
                onClick={onToggleZiciSelectMode}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer shadow-2xs border whitespace-nowrap shrink-0 ${
                  isZiciSelectMode
                    ? 'bg-[#8C2E22] text-white border-[#722319] ring-2 ring-[#8C2E22]/20'
                    : 'bg-white text-[#7C2D12] hover:bg-[#FAF1F0] border-[#ECCDC7]'
                }`}
                title="按点击顺序多选重点字词并生成六选一模拟测试表"
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>{isZiciSelectMode ? '退出多选' : '选择背诵'}</span>
              </button>
            )}
            <span className="text-xs font-serif font-semibold text-[#8A5A2B] whitespace-nowrap hidden sm:inline">
              {isZiciSelectMode ? '按点击顺序多选字词出题' : '点击字词查看释义与模拟题'}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 shrink-0 self-end lg:self-auto">
            <span className="text-xs font-serif font-semibold text-[#8A5A2B] whitespace-nowrap">
              单字考点视图 · 点击方格查看释义
            </span>
          </div>
        )}
      </div>

      {/* Bottom row: 重要考点（通假字、古今异义、一词多义、重点字词） */}
      <div className="pt-2 border-t border-[#EDE4D6] flex items-center justify-between gap-2">
        <div
          onWheel={handleHorizontalWheel}
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 flex-1"
        >
          <span className="text-xs font-serif text-[#8C2E22] mr-0.5 flex items-center gap-1 font-bold whitespace-nowrap shrink-0">
            <Star className="w-3.5 h-3.5 text-[#A33526] fill-[#A33526]/20" />
            重要考点：
          </span>
          {IMPORTANT_KNOWLEDGE_METAS.map((cat) => {
            const isSelected = selectedKnowledgeCategory === cat.key;
            return (
              <button
                key={cat.key}
                id={`knowledge-btn-${cat.key}`}
                onClick={() => onSelectKnowledgeCategory(cat.key)}
                className={`whitespace-nowrap px-2.5 py-1 text-xs rounded-lg transition-all border cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#A33526] text-white border-[#8C2C1F] font-bold shadow-xs'
                    : 'text-[#6B2D22] hover:bg-[#F7E7E4] bg-[#FDF6F4] border-[#E7C6BF] font-semibold'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
