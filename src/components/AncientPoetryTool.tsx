import React, { useState, useMemo } from 'react';
import { AncientPoem, GradeType, PoemCategory, VolumeType } from '../types';
import { ANCIENT_POEMS } from '../data/ancientPoemsData';
import { POEM_ZHUYIN_MAP } from '../data/poemZhuyinData';
import { POEM_KEY_SENTENCES_MAP } from '../data/poemKeySentencesData';
import { renderParagraphWithRuby, RubyPhraseRule } from '../utils/rubyRenderer';
import {
  ArrowLeft,
  Search,
  BookOpen,
  LayoutGrid,
  List as ListIcon,
  Feather,
  Type,
  Copy,
  Check,
  BookmarkCheck,
  Printer,
  Edit3,
  Target,
  Languages,
} from 'lucide-react';

interface AncientPoetryToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
  onNavigateToDictation?: (item: any) => void;
}

type PoemDisplayMode = 'parallel' | 'original' | 'translation' | 'keySentences';

export const AncientPoetryTool: React.FC<AncientPoetryToolProps> = ({
  onBack,
  deviceMode = 'desktop',
  onNavigateToDictation,
}) => {
  // 选中的具体古诗篇目
  const [selectedPoemId, setSelectedPoemId] = useState<string | null>(null);

  // 筛选与视图状态
  const [selectedGrade, setSelectedGrade] = useState<GradeType | 'all'>('all');
  const [selectedVolume, setSelectedVolume] = useState<VolumeType | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<PoemCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 多选批量上下句默写模式状态
  const [isBatchMode, setIsBatchMode] = useState<boolean>(false);
  const [selectedBatchPoemIds, setSelectedBatchPoemIds] = useState<string[]>([]);

  // 只看考点模式开关状态
  const [isTestPointOnly, setIsTestPointOnly] = useState<boolean>(false);

  const handleToggleSelectPoemForBatch = (poem: AncientPoem) => {
    setSelectedBatchPoemIds((prev) =>
      prev.includes(poem.id)
        ? prev.filter((id) => id !== poem.id)
        : [...prev, poem.id]
    );
  };

  const handleStartBatchPoemDictation = () => {
    const selectedPoems = ANCIENT_POEMS.filter((p) =>
      selectedBatchPoemIds.includes(p.id)
    );
    if (selectedPoems.length === 0) return;
    onNavigateToDictation?.({
      type: 'batch_poem',
      mode: 'fill_blank',
      shuffle: true,
      poems: selectedPoems,
    });
    setIsBatchMode(false);
    setSelectedBatchPoemIds([]);
  };

  // 篇章字号小中大控制：'normal' | 'large' | 'huge'
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('large');

  // 研读模式：原译对照 | 原文全览 | 译文全览 | 重点句与考点
  const [displayMode, setDisplayMode] = useState<PoemDisplayMode>('parallel');

  // 注音显隐开关
  const [showPinyin, setShowPinyin] = useState<boolean>(true);

  // 复制提示
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // 获取当前查看的诗歌
  const selectedPoem = useMemo(() => {
    return ANCIENT_POEMS.find((p) => p.id === selectedPoemId) || null;
  }, [selectedPoemId]);

  // 获取当前古诗的重点字词注音列表
  const currentPoemZhuyin = useMemo(() => {
    if (!selectedPoem) return [];
    return POEM_ZHUYIN_MAP[selectedPoem.id] || [];
  }, [selectedPoem]);

  // 获取当前古诗的重点句及考点数据
  const currentKeySentences = useMemo(() => {
    if (!selectedPoem) return [];
    return (
      POEM_KEY_SENTENCES_MAP[selectedPoem.id] ||
      selectedPoem.keySentences ||
      []
    );
  }, [selectedPoem]);

  // 构建针对本首诗的 Ruby 拼音规则（支持多字注音与按长度降序优先匹配）
  const rubyRules = useMemo<RubyPhraseRule[]>(() => {
    if (!currentPoemZhuyin.length) return [];
    return currentPoemZhuyin
      .map((item) => {
        const cleanWord = item.word.trim();
        const pyParts = item.pinyin.trim().split(/\s+/).filter(Boolean);
        const charPinyins: { [index: number]: string } = {};
        if (cleanWord.length === pyParts.length && pyParts.length > 0) {
          pyParts.forEach((py, i) => {
            charPinyins[i] = py;
          });
        } else if (pyParts.length > 0) {
          charPinyins[0] = item.pinyin;
        }
        return {
          phrase: cleanWord,
          charPinyins,
        };
      })
      .sort((a, b) => b.phrase.length - a.phrase.length);
  }, [currentPoemZhuyin]);

  // 渲染带有生字注音的诗句
  const renderPoemLine = (line: string) => {
    return renderParagraphWithRuby(line, rubyRules, showPinyin);
  };

  // 动态统计各年级篇数
  const gradeCounts = useMemo(() => {
    return {
      grade7: ANCIENT_POEMS.filter((p) => p.grade === 'grade7').length,
      grade8: ANCIENT_POEMS.filter((p) => p.grade === 'grade8').length,
      grade9: ANCIENT_POEMS.filter((p) => p.grade === 'grade9').length,
    };
  }, []);

  // 动态统计当前年级/分册下的类别篇数
  const categoryCounts = useMemo(() => {
    const scoped = ANCIENT_POEMS.filter((poem) => {
      if (selectedGrade !== 'all' && poem.grade !== selectedGrade) return false;
      if (selectedVolume !== 'all' && poem.volume !== selectedVolume) return false;
      return true;
    });
    return {
      all: scoped.length,
      inClass: scoped.filter((p) => p.category === '课内').length,
      extra: scoped.filter((p) => p.category === '课外古诗词诵读').length,
    };
  }, [selectedGrade, selectedVolume]);

  // 过滤诗篇列表
  const filteredPoems = useMemo(() => {
    return ANCIENT_POEMS.filter((poem) => {
      if (selectedGrade !== 'all' && poem.grade !== selectedGrade) {
        return false;
      }
      if (selectedVolume !== 'all' && poem.volume !== selectedVolume) {
        return false;
      }
      if (selectedCategory !== 'all' && poem.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = poem.title.toLowerCase().includes(q);
        const inAuthor = poem.author.toLowerCase().includes(q);
        const inDynasty = poem.dynasty.toLowerCase().includes(q);
        const inLines = poem.lines.some((l) => l.toLowerCase().includes(q));
        const inTrans = poem.translations.some((t) => t.toLowerCase().includes(q));
        return inTitle || inAuthor || inDynasty || inLines || inTrans;
      }
      return true;
    });
  }, [selectedGrade, selectedVolume, selectedCategory, searchQuery]);

  const handleSelectPoem = (poem: AncientPoem) => {
    setSelectedPoemId(poem.id);
    setDisplayMode('parallel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLine = (original: string, translation: string, index: number) => {
    const text = `${original}\n译：${translation}`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const getGradeLabel = (g: GradeType) => {
    switch (g) {
      case 'grade7':
        return '七年级';
      case 'grade8':
        return '八年级';
      case 'grade9':
        return '九年级';
      default:
        return g;
    }
  };

  const getVolumeLabel = (v: VolumeType) => {
    return v === 'vol1' ? '上册' : '下册';
  };

  // 字体大小类名映射（增大字号基准，原文与译文字号协调放大，移动端与桌面端自适应平滑适配）
  const originalFontClass = {
    normal: 'text-lg sm:text-xl md:text-2xl leading-relaxed',
    large: 'text-xl sm:text-2xl md:text-3xl leading-relaxed',
    huge: 'text-2xl sm:text-3xl md:text-4xl leading-relaxed',
  }[fontSize];

  const translationFontClass = {
    normal: 'text-base sm:text-lg md:text-xl leading-relaxed',
    large: 'text-lg sm:text-xl md:text-2xl leading-relaxed',
    huge: 'text-xl sm:text-2xl md:text-3xl leading-relaxed',
  }[fontSize];

  return (
    <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-5 flex-1 flex flex-col font-serif">
      {/* ========================================================
          A. 诗篇详情研读界面（点进具体篇目后）
      ======================================================== */}
      {selectedPoem ? (
        <div className="space-y-4 my-1 sm:my-2">
          {/* 顶栏控制栏：返回、字号切换、注音开关 */}
          <div className="bg-[#FCFAF6] border border-[#E5DCD0] rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
            {/* 第一行：左侧返回，右侧字号与注音控制 */}
            <div className="flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedPoemId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-serif font-bold text-[#4D453B] bg-[#F2EDE2] hover:bg-[#E7DFC5] border border-[#DBD0C0] rounded-lg transition-colors shrink-0 cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回篇目列表</span>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                {/* 篇章字号小中大切换 */}
                <div className="flex items-center bg-[#F1EBE0] px-1 py-0.5 rounded-lg border border-[#DDD4C5] text-xs shrink-0">
                  <Type className="w-3 h-3 text-[#7A7165] mx-0.5 sm:mx-1" />
                  <button
                    type="button"
                    onClick={() => setFontSize('normal')}
                    className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                      fontSize === 'normal'
                        ? 'bg-white font-bold text-[#963826] shadow-2xs'
                        : 'text-[#6E6457]'
                    }`}
                    title="字号：小"
                  >
                    小
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize('large')}
                    className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                      fontSize === 'large'
                        ? 'bg-white font-bold text-[#963826] shadow-2xs'
                        : 'text-[#6E6457]'
                    }`}
                    title="字号：中"
                  >
                    中
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize('huge')}
                    className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                      fontSize === 'huge'
                        ? 'bg-white font-bold text-[#963826] shadow-2xs'
                        : 'text-[#6E6457]'
                    }`}
                    title="字号：大"
                  >
                    大
                  </button>
                </div>

                {/* 右上角方形注音开关 */}
                <button
                  type="button"
                  onClick={() => setShowPinyin((prev) => !prev)}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border ${
                    showPinyin
                      ? 'border-[#C5221F] ring-2 ring-[#C5221F]/15 shadow-sm'
                      : 'border-[#DCD1C0] hover:border-[#963826] shadow-2xs'
                  } flex flex-col items-center justify-center cursor-pointer transition-all shrink-0`}
                  title={`点击切换生字注音（当前：${showPinyin ? '已开启' : '已关闭'}）`}
                >
                  <span
                    className={`text-[10px] font-sans font-bold leading-none ${
                      showPinyin ? 'text-[#C5221F]' : 'text-[#8A7E70]'
                    }`}
                  >
                    pīn
                  </span>
                  <span
                    className={`text-[9px] font-serif font-bold leading-tight ${
                      showPinyin ? 'text-[#C5221F]' : 'text-[#685D50]'
                    }`}
                  >
                    注音
                  </span>
                </button>
              </div>
            </div>

            {/* 第二行：标题、作者、朝代与年级标签 + 打印默写表按钮 */}
            <div className="pt-2 border-t border-[#EFE7DA] flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-baseline gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#231F1B] leading-tight break-words">
                  《{selectedPoem.title}》
                </h2>
                <span className="text-xs px-2.5 py-0.5 rounded bg-[#FAF1F0] text-[#963826] border border-[#ECCDC7] font-serif font-bold whitespace-nowrap">
                  [{selectedPoem.dynasty}] {selectedPoem.author}
                </span>
                <span className="text-xs text-[#7A7063] font-serif whitespace-nowrap">
                  · {getGradeLabel(selectedPoem.grade)}
                  {getVolumeLabel(selectedPoem.volume)}
                </span>
                {selectedPoem.category && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded border font-serif font-bold whitespace-nowrap ${
                      selectedPoem.category === '课内'
                        ? 'bg-[#EEF5F2] text-[#2B5E52] border-[#BFD9CE]'
                        : 'bg-[#FBF3E8] text-[#8A5A2B] border-[#E5D2B5]'
                    }`}
                  >
                    {selectedPoem.category}
                  </span>
                )}
              </div>

              {/* 标题右侧添加打印按钮，点进去直接跳转至默写表页面 */}
              {onNavigateToDictation && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigateToDictation({
                      type: 'poem',
                      mode: 'fill_blank',
                      shuffle: true,
                      data: selectedPoem,
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#963826] hover:bg-[#802D1E] active:scale-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-all shrink-0"
                  title="直接制作并打印该诗的上下句乱序默写表"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>打印上下句默写表</span>
                </button>
              )}
            </div>
          </div>

          {/* 模式选择切换栏 */}
          <div className="bg-[#FAF6F0] border border-[#E4DCCE] rounded-xl p-2 sm:p-2.5 flex items-center justify-between gap-2 overflow-x-auto">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setDisplayMode('parallel')}
                className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-all whitespace-nowrap ${
                  displayMode === 'parallel'
                    ? 'bg-[#963826] text-white shadow-xs'
                    : 'bg-[#EDE4D5] text-[#5A4E40] hover:bg-[#E2D6C3]'
                }`}
              >
                原译对照
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('original')}
                className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-all whitespace-nowrap ${
                  displayMode === 'original'
                    ? 'bg-[#963826] text-white shadow-xs'
                    : 'bg-[#EDE4D5] text-[#5A4E40] hover:bg-[#E2D6C3]'
                }`}
              >
                原文全览
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('translation')}
                className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-all whitespace-nowrap ${
                  displayMode === 'translation'
                    ? 'bg-[#963826] text-white shadow-xs'
                    : 'bg-[#EDE4D5] text-[#5A4E40] hover:bg-[#E2D6C3]'
                }`}
              >
                译文全览
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('keySentences')}
                className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-all whitespace-nowrap flex items-center gap-1 ${
                  displayMode === 'keySentences'
                    ? 'bg-[#8A5A2B] text-white shadow-xs'
                    : 'bg-[#EDE4D5] text-[#5A4E40] hover:bg-[#E2D6C3]'
                }`}
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>重点句与考点</span>
              </button>
            </div>

            <span className="text-[11px] text-[#8C7A68] hidden sm:inline whitespace-nowrap">
              共 {selectedPoem.lines.length} 句诗
            </span>
          </div>

          {/* 研读主体内容卡片 */}
          <div className="bg-[#FDFCFA] border border-[#E4DCCE] rounded-xl p-4 sm:p-6 shadow-sm space-y-5">
            {/* 1. 原译对照模式 */}
            {displayMode === 'parallel' && (
              <div className="space-y-3.5">
                {selectedPoem.lines.map((line, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-xl bg-[#FAF6EE] border border-[#E9DECF] hover:border-[#D9CABA] transition-all group/item space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#E5D7C2] text-[#695B4A] text-[10px] font-sans font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <p
                            className={`font-serif font-bold text-[#1F1C18] tracking-wide ${originalFontClass}`}
                          >
                            {renderPoemLine(line)}
                          </p>
                        </div>

                        {selectedPoem.translations[idx] && (
                          <p
                            className={`font-sans text-[#2C2219] font-medium pl-6 sm:pl-7 leading-relaxed mt-1 ${translationFontClass}`}
                          >
                            <span className="text-[#963826] font-bold text-sm sm:text-base mr-1.5 inline-block">
                              [译]
                            </span>
                            {selectedPoem.translations[idx]}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyLine(
                            line,
                            selectedPoem.translations[idx] || '',
                            idx
                          )
                        }
                        className="p-1.5 text-gray-400 hover:text-[#963826] hover:bg-[#EFE8DC] rounded-md transition-colors opacity-70 group-hover/item:opacity-100 shrink-0 cursor-pointer"
                        title="复制此句及译文"
                      >
                        {copiedIndex === idx ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 2. 原文全览模式 */}
            {displayMode === 'original' && (
              <div className="py-6 sm:py-10 px-4 sm:px-8 text-center max-w-2xl mx-auto space-y-4">
                <div className="border-b border-[#EADFCF] pb-3 mb-6">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#231F1B] mb-1">
                    《{selectedPoem.title}》
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A6E5E] font-serif">
                    [{selectedPoem.dynasty}] {selectedPoem.author}
                  </p>
                </div>

                <div className="space-y-3">
                  {selectedPoem.lines.map((line, idx) => (
                    <p
                      key={idx}
                      className={`font-serif font-bold text-[#1F1C18] tracking-widest leading-loose ${originalFontClass}`}
                    >
                      {renderPoemLine(line)}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 3. 译文全览模式（仅显示逐行白话译文，与文言文样式一致） */}
            {displayMode === 'translation' && (
              <div className="space-y-5 pt-2 max-w-4xl mx-auto">
                <div className="text-center pb-3 border-b border-[#EFE7DA]">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-[#8A5A2B] font-serif font-bold mb-1">
                    <Languages className="w-3.5 h-3.5" />
                    <span>现代白话文通译</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#1F1C18]">
                    《{selectedPoem.title}》 · 白话译文全览
                  </h3>
                </div>

                <div className="space-y-3 font-sans text-[#332D26] px-1 sm:px-3">
                  {selectedPoem.translations.map((trans, idx) => (
                    <p
                      key={idx}
                      className={`leading-[1.85] font-medium break-words ${translationFontClass}`}
                    >
                      <span className="text-xs font-mono tabular-nums text-[#8C7B68] mr-2.5 font-bold select-none">
                        [{idx + 1}]
                      </span>
                      {trans}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 4. 重点句与考点精析 */}
            {displayMode === 'keySentences' && (
              <div className="space-y-4">
                <div className="bg-[#FAF4E8] border border-[#E8DCBF] rounded-xl p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#963826] text-white flex items-center justify-center font-serif font-bold text-sm shadow-2xs shrink-0">
                      诵
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#1F1C18] flex items-center gap-2">
                        <span>《{selectedPoem.title}》· 重点名句背诵</span>
                        {currentKeySentences.length > 0 && (
                          <span className="text-xs font-normal text-[#8A5A2B] bg-[#F1E8D8] px-2 py-0.5 rounded-full font-serif">
                            共 {currentKeySentences.length} 句
                          </span>
                        )}
                      </h3>
                      <p className="text-xs text-[#7A6B5A] font-sans mt-0.5">
                        中考必背经典名句精选，直击考点默写
                      </p>
                    </div>
                  </div>

                  {onNavigateToDictation && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateToDictation({
                          type: 'poem',
                          mode: 'translation',
                          data: selectedPoem,
                        })
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#963826] hover:bg-[#802D1E] active:scale-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all shrink-0 font-serif"
                      title="直达古诗默写表（生成两列译文默写试卷）"
                    >
                      <Printer className="w-4 h-4 text-amber-200" />
                      <span>直达古诗默写</span>
                    </button>
                  )}
                </div>

                {/* 重点句列表 */}
                {currentKeySentences && currentKeySentences.length > 0 ? (
                  <div className="space-y-3.5 sm:space-y-4">
                    {currentKeySentences.map((ks, kIdx) => (
                      <div
                        key={ks.id || kIdx}
                        className="p-4 sm:p-5 rounded-xl bg-[#FFFDF9] border border-[#E5DACB] shadow-2xs space-y-3"
                      >
                        <div className="flex items-start gap-2.5 sm:gap-3">
                          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#963826] text-white text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {kIdx + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h5
                              className={`font-serif font-bold text-[#1F1C18] tracking-wide ${originalFontClass}`}
                            >
                              {renderPoemLine(ks.sentence)}
                            </h5>
                          </div>
                        </div>

                        {ks.testPoint && (
                          <div className="mt-2 pl-3 sm:pl-4 p-3.5 rounded-xl bg-[#FAF5EB] border-l-4 border-[#8A5A2B] text-[#472D14] shadow-2xs">
                            <p className="text-sm sm:text-base md:text-lg leading-relaxed font-sans font-medium text-[#2C241B]">
                              {ks.testPoint}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 sm:p-8 rounded-xl bg-[#FAF7F1] border border-dashed border-[#DBD0C0] text-center space-y-3">
                    <div className="w-10 h-10 mx-auto rounded-full bg-[#EFE9DD] flex items-center justify-center text-[#8C8071]">
                      <BookmarkCheck className="w-5 h-5 text-[#8A5A2B]" />
                    </div>
                    <h5 className="font-serif font-bold text-base text-[#4A433A]">
                      重点句及考点预留位
                    </h5>
                    <p className="text-xs text-[#8A7E70] max-w-md mx-auto leading-relaxed">
                      已在此预留重点句与考点展示区。
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ========================================================
            B. 古诗篇目筛选与卡片列表（跟文言文布局完全一致）
        ======================================================== */
        <div className="space-y-4">
          {/* 顶部标题与返回工具箱栏 */}
          <div className="flex items-center justify-between gap-3 bg-[#FAF5EB] border border-[#E7DDCD] rounded-xl p-3 sm:p-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-serif font-bold text-[#4D453B] bg-white hover:bg-[#F2ECE1] border border-[#DBD0C0] rounded-lg transition-colors cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回大厅</span>
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-serif font-bold text-[#382618] flex items-center gap-2">
                  <span>古诗研习</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#963826]/10 text-[#963826] border border-[#963826]/20 font-bold">
                    共 {ANCIENT_POEMS.length} 篇
                  </span>
                </h1>
              </div>
            </div>

            {/* 搜索框 */}
            <div className="relative w-44 sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#8C7E6F] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索篇名、作者、诗句..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-white border border-[#DDD3C2] text-[#2C2825] focus:outline-none focus:border-[#963826] transition-colors"
              />
            </div>
          </div>

          {/* 筛选器（年级、分册、视图模式） */}
          <div className="bg-[#FCFAF5] border border-[#E5DDD0] rounded-xl p-2.5 sm:p-3.5 shadow-xs space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              {/* 年级选择 */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
                <span className="text-xs font-serif text-[#786E63] flex items-center gap-1 font-semibold px-0.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#963826]"></span>
                  年级：
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedGrade('all')}
                  className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all cursor-pointer shrink-0 ${
                    selectedGrade === 'all'
                      ? 'bg-[#2B2824] text-[#F9F6F0] font-bold shadow-xs'
                      : 'bg-[#F2ECE1] text-[#696156] hover:bg-[#E8E0D2] font-semibold'
                  }`}
                >
                  全部
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGrade('grade7')}
                  className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                    selectedGrade === 'grade7'
                      ? 'bg-[#963826] text-[#FAF6F0] border-[#802D1E] font-bold shadow-xs'
                      : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                  }`}
                >
                  七年级 ({gradeCounts.grade7}首)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGrade('grade8')}
                  className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                    selectedGrade === 'grade8'
                      ? 'bg-[#963826] text-[#FAF6F0] border-[#802D1E] font-bold shadow-xs'
                      : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                  }`}
                >
                  八年级 ({gradeCounts.grade8}首)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGrade('grade9')}
                  className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                    selectedGrade === 'grade9'
                      ? 'bg-[#963826] text-[#FAF6F0] border-[#802D1E] font-bold shadow-xs'
                      : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                  }`}
                >
                  九年级 ({gradeCounts.grade9}首)
                </button>
              </div>

              {/* 分册选择 & 选择默写按钮 & 视图模式 */}
              <div className="flex items-center justify-between sm:justify-end gap-2.5 border-t sm:border-t-0 pt-1.5 sm:pt-0 border-[#EFE7DA] flex-wrap">
                {/* 册别 */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-serif text-[#786E63] flex items-center gap-1 font-bold px-0.5 whitespace-nowrap shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2B5E52]"></span>
                    分册：
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedVolume('all')}
                    className={`whitespace-nowrap px-2 py-0.5 text-xs font-serif rounded-md transition-all cursor-pointer shrink-0 ${
                      selectedVolume === 'all'
                        ? 'bg-[#2B2824] text-[#F9F6F0] font-bold shadow-xs'
                        : 'bg-[#F2ECE1] text-[#696156] hover:bg-[#E8E0D2] font-semibold'
                    }`}
                  >
                    全部
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedVolume('vol1')}
                    className={`whitespace-nowrap px-2 py-0.5 text-xs font-serif rounded-md transition-all border cursor-pointer shrink-0 ${
                      selectedVolume === 'vol1'
                        ? 'bg-[#2B5E52] text-[#F9F6F0] border-[#1F453B] font-bold shadow-xs'
                        : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                    }`}
                  >
                    上册
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedVolume('vol2')}
                    className={`whitespace-nowrap px-2 py-0.5 text-xs font-serif rounded-md transition-all border cursor-pointer shrink-0 ${
                      selectedVolume === 'vol2'
                        ? 'bg-[#2B5E52] text-[#F9F6F0] border-[#1F453B] font-bold shadow-xs'
                        : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                    }`}
                  >
                    下册
                  </button>
                </div>

                {/* 右侧：选择默写按钮 + 只看考点按钮 + 视图切换 */}
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setIsBatchMode((prev) => {
                        const next = !prev;
                        if (next) setIsTestPointOnly(false);
                        return next;
                      });
                      setSelectedBatchPoemIds([]);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer shadow-2xs border whitespace-nowrap ${
                      isBatchMode
                        ? 'bg-[#963826] text-white border-[#802D1E] ring-2 ring-[#963826]/20'
                        : 'bg-white text-[#963826] hover:bg-[#FAF1F0] border-[#ECCDC7]'
                    }`}
                    title="勾选多篇古诗词直接合并输出上下句乱序默写表"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isBatchMode ? '退出多选' : '选择默写'}</span>
                  </button>

                  <button
                    type="button"
                    id="btn-poem-testpoint-only"
                    onClick={() => {
                      setIsTestPointOnly((prev) => {
                        const next = !prev;
                        if (next) {
                          setIsBatchMode(false);
                          setSelectedBatchPoemIds([]);
                        }
                        return next;
                      });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer shadow-2xs border whitespace-nowrap ${
                      isTestPointOnly
                        ? 'bg-[#2B5E52] text-white border-[#1F453B] ring-2 ring-[#2B5E52]/20'
                        : 'bg-white text-[#2B5E52] hover:bg-[#EAF2EE] border-[#BFD9CE]'
                    }`}
                    title="仅按首聚合展示每首古诗的核心名句与中考考点"
                  >
                    <Target className="w-3.5 h-3.5" />
                    <span>{isTestPointOnly ? '返回篇目' : '只看考点'}</span>
                  </button>

                  {!isTestPointOnly && (
                    <div className="flex items-center bg-[#EDE4D5] p-0.5 rounded-lg border border-[#DDD0BE]">
                      <button
                        type="button"
                        onClick={() => setViewMode('grid')}
                        className={`p-1 rounded cursor-pointer transition-colors ${
                          viewMode === 'grid'
                            ? 'bg-white text-[#963826] shadow-2xs'
                            : 'text-[#6B5F50] hover:text-[#2C2825]'
                        }`}
                        title="网格视图"
                      >
                        <LayoutGrid className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('list')}
                        className={`p-1 rounded cursor-pointer transition-colors ${
                          viewMode === 'list'
                            ? 'bg-white text-[#963826] shadow-2xs'
                            : 'text-[#6B5F50] hover:text-[#2C2825]'
                        }`}
                        title="列表视图"
                      >
                        <ListIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 篇目分类筛选（课内 / 课外古诗词诵读） */}
            <div className="flex items-center gap-1.5 border-t border-[#EFE7DA] pt-2 overflow-x-auto scrollbar-none">
              <span className="text-xs font-serif text-[#786E63] flex items-center gap-1 font-semibold px-0.5 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8A5A2B]"></span>
                分类：
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all cursor-pointer shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-[#2B2824] text-[#F9F6F0] font-bold shadow-xs'
                    : 'bg-[#F2ECE1] text-[#696156] hover:bg-[#E8E0D2] font-semibold'
                }`}
              >
                全部 ({categoryCounts.all}首)
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('课内')}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                  selectedCategory === '课内'
                    ? 'bg-[#2B5E52] text-[#FAF6F0] border-[#1F453B] font-bold shadow-xs'
                    : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                }`}
              >
                课内 ({categoryCounts.inClass}首)
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('课外古诗词诵读')}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-serif rounded-lg transition-all border cursor-pointer shrink-0 ${
                  selectedCategory === '课外古诗词诵读'
                    ? 'bg-[#8A5A2B] text-[#FAF6F0] border-[#6E4620] font-bold shadow-xs'
                    : 'bg-[#F4EEE2] text-[#4A433A] border-[#DFD5C5] hover:bg-[#EBE2D2] font-semibold'
                }`}
              >
                课外古诗词诵读 ({categoryCounts.extra}首)
              </button>
            </div>
          </div>

          {/* 诗篇列表 */}
          {filteredPoems.length === 0 ? (
            <div className="text-center py-16 px-4 bg-[#FAF7F1] border border-dashed border-[#DBD0C0] rounded-xl my-6">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#EFE9DD] flex items-center justify-center text-[#8C8071]">
                <Feather className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-[#4A433A] mb-1">
                未检索到相应诗篇
              </h3>
              <p className="text-xs text-[#8A7E70] max-w-md mx-auto">
                您可以切换上方年级、分册筛选，或者清空搜索关键词。
              </p>
            </div>
          ) : isTestPointOnly ? (
            /* 只看考点模式：一首古诗一个大方格容器，内部多格并排展示核心名句与对应考点解析 */
            <div className="space-y-4">
              {filteredPoems.map((poem, pIdx) => {
                const keyPoints =
                  POEM_KEY_SENTENCES_MAP[poem.id] || poem.keySentences || [];
                const staggerClass = `stagger-${Math.min(pIdx + 1, 12)}`;
                return (
                  <div
                    key={poem.id}
                    className={`bg-[#FCFAF6] border border-[#E2D6C5] rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 animate-card-pop ${staggerClass}`}
                  >
                    {/* 外层大方格头部：诗名、作者与年级分册 */}
                    <div className="flex items-center justify-between gap-3 flex-wrap pb-2.5 border-b border-[#EFE7DA]">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#231F1B]">
                          《{poem.title}》
                        </h3>
                        <span className="text-xs text-[#7A6E5E] font-serif">
                          [{poem.dynasty}] {poem.author}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[#F4EEE2] text-[#695B4A] border border-[#DFD5C5] font-serif">
                          {getGradeLabel(poem.grade)}
                          {getVolumeLabel(poem.volume)}
                        </span>
                        {poem.category && (
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded border font-serif ${
                              poem.category === '课内'
                                ? 'bg-[#EEF5F2] text-[#2B5E52] border-[#BFD9CE]'
                                : 'bg-[#FBF3E8] text-[#8A5A2B] border-[#E5D2B5]'
                            }`}
                          >
                            {poem.category === '课内' ? '课内' : '课外诵读'}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectPoem(poem)}
                        className="text-xs font-serif font-bold text-[#963826] hover:underline cursor-pointer shrink-0"
                      >
                        研习全诗 →
                      </button>
                    </div>

                    {/* 内层考点方格列表 */}
                    {keyPoints.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {keyPoints.map((kp, kIdx) => (
                          <div
                            key={kp.id}
                            className="bg-white border border-[#E8DFCE] rounded-xl p-3.5 flex flex-col justify-between space-y-2"
                          >
                            <div className="space-y-1.5">
                              <div className="text-[11px] font-bold text-[#963826] font-serif">
                                核心名句 {keyPoints.length > 1 ? `0${kIdx + 1}` : ''}
                              </div>
                              <p className="font-serif font-bold text-sm sm:text-base text-[#1F1C18] leading-relaxed">
                                {kp.sentence}
                              </p>
                            </div>
                            {kp.testPoint && (
                              <div className="pt-2 border-t border-[#F2ECE0] text-xs sm:text-sm text-[#4F463D] font-serif leading-relaxed">
                                <span className="font-bold text-[#2B5E52] mr-1">考点：</span>
                                {kp.testPoint}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#8A7E70] font-serif">
                        本首暂未单独标注核心名句考点，可点击右上角「研习全诗」查看全文赏析。
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : viewMode === 'grid' ? (
            /* 网格视图 */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {filteredPoems.map((poem, index) => {
                const isBatchChecked = isBatchMode && selectedBatchPoemIds.includes(poem.id);
                const staggerClass = `stagger-${Math.min(index + 1, 12)}`;
                return (
                  <div
                    key={poem.id}
                    onClick={() => {
                      if (isBatchMode) {
                        handleToggleSelectPoemForBatch(poem);
                      } else {
                        handleSelectPoem(poem);
                      }
                    }}
                    className={`border rounded-xl p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between group animate-card-pop card-interactive ${staggerClass} ${
                      isBatchChecked
                        ? 'border-[#963826] ring-2 ring-[#963826]/30 bg-[#FAF1F0] shadow-md'
                        : 'bg-[#FCFAF6] hover:bg-[#FFFDF9] border-[#E3D8C8] hover:border-[#963826] shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-2">
                      {/* 头部信息 */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          {isBatchMode && (
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center border transition-all shrink-0 ${
                                isBatchChecked
                                  ? 'bg-[#963826] border-[#963826] text-white shadow-xs'
                                  : 'border-[#C5BBAA] bg-white'
                              }`}
                            >
                              {isBatchChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                          )}
                          <div>
                            <h3 className="font-serif font-bold text-base sm:text-lg text-[#231F1B] group-hover:text-[#963826] transition-colors">
                              《{poem.title}》
                            </h3>
                            <p className="text-xs text-[#7A6E5E] font-serif mt-0.5">
                              [{poem.dynasty}] {poem.author}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className="text-[11px] px-2 py-0.5 rounded bg-[#F4EEE2] text-[#695B4A] border border-[#DFD5C5] font-serif">
                            {getGradeLabel(poem.grade)}
                            {getVolumeLabel(poem.volume)}
                          </span>
                          {poem.category && (
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded border font-serif ${
                                poem.category === '课内'
                                  ? 'bg-[#EEF5F2] text-[#2B5E52] border-[#BFD9CE]'
                                  : 'bg-[#FBF3E8] text-[#8A5A2B] border-[#E5D2B5]'
                              }`}
                            >
                              {poem.category === '课内' ? '课内' : '课外诵读'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* 诗句预览 */}
                      <div className="pt-2 border-t border-[#EFE7DA] space-y-1">
                        <p className="text-xs sm:text-sm font-serif text-[#4A4035] line-clamp-2 leading-relaxed">
                          {poem.lines.slice(0, 2).join(' ')}
                        </p>
                      </div>
                    </div>

                    {/* 底部进入研读指引或勾选提示 */}
                    <div className="mt-3 pt-2 border-t border-[#F2ECE1] flex items-center justify-between text-xs text-[#8C7A68]">
                      <span>共 {poem.lines.length} 句诗</span>
                      {isBatchMode ? (
                        <span
                          className={`font-bold text-xs px-2.5 py-0.5 rounded-md border ${
                            isBatchChecked
                              ? 'bg-[#963826] text-white border-[#802D1E]'
                              : 'bg-white text-[#963826] border-[#ECCDC7]'
                          }`}
                        >
                          {isBatchChecked ? '已勾选默写' : '点击勾选'}
                        </span>
                      ) : (
                        <span className="text-[#963826] font-bold group-hover:underline">
                          研习本篇 →
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* 列表视图 */
            <div className="space-y-2.5">
              {filteredPoems.map((poem, pIdx) => {
                const isBatchChecked = isBatchMode && selectedBatchPoemIds.includes(poem.id);
                const staggerClass = `stagger-${Math.min(pIdx + 1, 12)}`;
                return (
                  <div
                    key={poem.id}
                    onClick={() => {
                      if (isBatchMode) {
                        handleToggleSelectPoemForBatch(poem);
                      } else {
                        handleSelectPoem(poem);
                      }
                    }}
                    className={`border rounded-xl p-3 sm:p-4 transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 group animate-card-pop card-interactive ${staggerClass} ${
                      isBatchChecked
                        ? 'border-[#963826] ring-2 ring-[#963826]/30 bg-[#FAF1F0] shadow-md'
                        : 'bg-[#FCFAF6] hover:bg-[#FFFDF9] border-[#E3D8C8] hover:border-[#963826] shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {isBatchMode ? (
                        <div
                          className={`w-6 h-6 rounded flex items-center justify-center border transition-all shrink-0 ${
                            isBatchChecked
                              ? 'bg-[#963826] border-[#963826] text-white shadow-xs'
                              : 'border-[#C5BBAA] bg-white'
                          }`}
                        >
                          {isBatchChecked && <Check className="w-4 h-4 stroke-[3]" />}
                        </div>
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-[#EFE7DA] text-[#6E5E4C] text-xs font-serif font-bold flex items-center justify-center shrink-0">
                          {pIdx + 1}
                        </span>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-serif font-bold text-sm sm:text-base text-[#231F1B] group-hover:text-[#963826] transition-colors">
                            《{poem.title}》
                          </h3>
                          <span className="text-xs text-[#7A6E5E] font-serif">
                            [{poem.dynasty}] {poem.author}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#F4EEE2] text-[#695B4A] border border-[#DFD5C5] font-serif">
                            {getGradeLabel(poem.grade)}
                            {getVolumeLabel(poem.volume)}
                          </span>
                          {poem.category && (
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded border font-serif ${
                                poem.category === '课内'
                                  ? 'bg-[#EEF5F2] text-[#2B5E52] border-[#BFD9CE]'
                                  : 'bg-[#FBF3E8] text-[#8A5A2B] border-[#E5D2B5]'
                              }`}
                            >
                              {poem.category === '课内' ? '课内' : '课外诵读'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#6B5E4F] font-serif truncate mt-0.5">
                          {poem.lines.slice(0, 2).join(' ')}
                        </p>
                      </div>
                    </div>

                    {isBatchMode ? (
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0 ${
                          isBatchChecked
                            ? 'bg-[#963826] text-white border-[#802D1E]'
                            : 'bg-white text-[#963826] border-[#ECCDC7]'
                        }`}
                      >
                        {isBatchChecked ? '已勾选' : '点击勾选'}
                      </span>
                    ) : (
                      <span className="text-xs font-serif font-bold text-[#963826] shrink-0 group-hover:underline">
                        研习 →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 仅在多选模式且已选篇目大于 0 时在右下角悬浮显示打勾按钮直达上下句默写表 */}
          {isBatchMode && selectedBatchPoemIds.length > 0 && (
            <div className="fixed bottom-8 right-8 z-[80] animate-bounce">
              <button
                type="button"
                onClick={handleStartBatchPoemDictation}
                className="px-5 py-3 rounded-full bg-[#963826] hover:bg-[#802D1E] active:scale-95 text-white font-bold text-sm shadow-2xl flex items-center gap-2 border-2 border-[#ECCDC7] cursor-pointer transition-all"
                title="点击直接生成选定古诗的上下句乱序默写表"
              >
                <Check className="w-5 h-5 stroke-[3]" />
                <span>生成上下句默写表 ({selectedBatchPoemIds.length})</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
