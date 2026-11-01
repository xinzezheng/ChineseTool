import React from 'react';
import { GradeType, VolumeType, ArticleGenre } from '../types';
import { GRADE_CONFIGS, VOLUME_CONFIGS } from '../data/defaultArticles';
import { Compass, LayoutGrid, List } from 'lucide-react';

interface GradeVolumeSelectorProps {
  selectedGrade: GradeType | 'all';
  onSelectGrade: (grade: GradeType | 'all') => void;
  selectedVolume: VolumeType | 'all';
  onSelectVolume: (vol: VolumeType | 'all') => void;
  selectedGenre: ArticleGenre | 'all';
  onSelectGenre: (genre: ArticleGenre | 'all') => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  isBatchMode?: boolean;
  onToggleBatchMode?: () => void;
}

const ALL_GENRES: ArticleGenre[] = [
  '叙事名篇',
  '抒怀言志',
  '乐府民歌',
  '哲理寓言',
  '诸子散文',
  '文言笔记',
  '传记书信',
  '山水游记'
];

export const GradeVolumeSelector: React.FC<GradeVolumeSelectorProps> = ({
  selectedGrade,
  onSelectGrade,
  selectedVolume,
  onSelectVolume,
  selectedGenre,
  onSelectGenre,
  viewMode,
  onViewModeChange,
  isBatchMode = false,
  onToggleBatchMode,
}) => {
  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY) {
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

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

      {/* Bottom row: Genre filters on the left, View mode & Batch recitation button on the right */}
      <div className="pt-1.5 border-t border-[#EDE4D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        
        {/* Left: Genre list */}
        <div
          onWheel={handleHorizontalWheel}
          className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 flex-1"
        >
          <span className="text-xs font-serif text-[#786E63] mr-0.5 flex items-center gap-1 font-bold whitespace-nowrap shrink-0">
            <Compass className="w-3.5 h-3.5 text-[#8A5A2B]" />
            体裁：
          </span>
          <button
            id="genre-btn-all"
            onClick={() => onSelectGenre('all')}
            className={`whitespace-nowrap px-2 py-0.5 text-xs rounded-md transition-colors cursor-pointer shrink-0 ${
              selectedGenre === 'all'
                ? 'bg-[#8A5A2B] text-white font-bold shadow-xs'
                : 'text-[#61594F] hover:bg-[#EFE7DA] bg-transparent font-semibold'
            }`}
          >
            全部
          </button>
          {ALL_GENRES.map((g) => {
            const isSelected = selectedGenre === g;
            return (
              <button
                key={g}
                id={`genre-btn-${g}`}
                onClick={() => onSelectGenre(g)}
                className={`whitespace-nowrap px-2.5 py-1 text-xs rounded transition-colors cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#8A5A2B] text-white font-bold shadow-xs'
                    : 'text-[#665D52] hover:bg-[#EDE3D3] bg-[#F7F1E7]/80 font-semibold'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>

        {/* Right (右侧): 排列方式【表格】与【列表】切换 + 【选择背诵】按钮 */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
          {onToggleBatchMode && (
            <button
              type="button"
              onClick={onToggleBatchMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer shadow-2xs border ${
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
            
            {/* 表格按钮 */}
            <button
              id="btn-view-mode-grid"
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-classical font-bold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#A33526] text-white shadow-xs'
                  : 'text-[#5C5347] hover:bg-[#E5DCD0]'
              }`}
              title="以表格/网格卡片排列"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>表格</span>
            </button>

            {/* 列表按钮 */}
            <button
              id="btn-view-mode-list"
              onClick={() => onViewModeChange('list')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-classical font-bold transition-all cursor-pointer ${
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

      </div>

    </div>
  );
};

