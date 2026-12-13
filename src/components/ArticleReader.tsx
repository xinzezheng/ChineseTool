import React, { useState, useMemo } from 'react';
import { Article } from '../types';
import {
  ArrowLeft,
  Columns2,
  FileText,
  Languages,
  CheckCircle2,
  Eye,
  EyeOff,
  Type,
  BookmarkCheck,
  Copy,
  Check,
  Sparkles,
  Printer,
  X,
} from 'lucide-react';
import { KnowledgeSevenCategories } from './KnowledgeSevenCategories';
import { displayBookTitle } from '../utils/format';
import { GRADE_CONFIGS, VOLUME_CONFIGS } from '../data/defaultArticles';
import { buildRubyRules, renderParagraphWithRuby, PinyinCharComponent } from '../utils/rubyRenderer';
import { getArticleKeySentences } from '../data/keySentencesData';

// 导出自适应宽度的‘汉字组件’（PinyinCharComponent），满足模块化封装与调用规范
export { PinyinCharComponent };

interface ArticleReaderProps {
  article: Article;
  onBack: () => void;
  onOpenRecitation?: () => void;
  targetSentenceIndex?: number | null;
  onNavigateToDictation?: (item: any) => void;
}

type DisplayMode = 'parallel' | 'original' | 'keySentences' | 'translationOnly' | 'recite';

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  article,
  onBack,
  targetSentenceIndex,
  onNavigateToDictation,
}) => {
  // 阅读模式：逐字对译 | 原文全览 | 重点背诵 | 译文全览 | 背诵自测
  const [displayMode, setDisplayMode] = useState<DisplayMode>('parallel');
  
  // 生词注音显隐状态
  const [showPinyin, setShowPinyin] = useState<boolean>(true);

  // 单字检索点击直达时的目标高亮句子
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number | null>(
    targetSentenceIndex !== undefined && targetSentenceIndex !== null ? targetSentenceIndex : null
  );

  // 背诵自测模式下单句遮蔽状态记录 (sentenceId -> isMasked)
  const [hiddenTranslations, setHiddenTranslations] = useState<Record<string, boolean>>({});
  
  // 全文遮蔽/显示译文状态
  const [isAllHidden, setIsAllHidden] = useState<boolean>(false);

  // 复制提示状态
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // 自动平滑滚动并高亮定位指定句子
  React.useEffect(() => {
    if (targetSentenceIndex !== undefined && targetSentenceIndex !== null) {
      setActiveHighlightIndex(targetSentenceIndex);
      const timer = setTimeout(() => {
        const el = document.getElementById(`sentence-card-${targetSentenceIndex}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [targetSentenceIndex]);

  // 获取当前篇目重点背诵句子
  const keySentences = useMemo(() => {
    return getArticleKeySentences(article.id, article.keySentences);
  }, [article.id, article.keySentences]);

  const handleCopySentence = (original: string, translation: string, index: number) => {
    const text = `${original}\n译：${translation}`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  // 本地字体控制：normal, large, huge
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('large');

  // 点击选中的批注
  const [selectedAnnotation, setSelectedAnnotation] = useState<{
    keyword: string;
    explanation: string;
  } | null>(null);

  const getGradeLabel = (g: string) => {
    return GRADE_CONFIGS.find((c) => c.key === g)?.label || g;
  };

  const getVolumeLabel = (v: string) => {
    return VOLUME_CONFIGS.find((c) => c.key === v)?.label || v;
  };

  // 生成该文章全部生词注音的结构化规则 (包含 100% 精确匹配的反查映射)
  const rubyRules = React.useMemo(() => {
    return buildRubyRules(article.knowledge.shengciZhuyin);
  }, [article.knowledge.shengciZhuyin]);

  // 翻转单句遮蔽状态
  const toggleSentenceTranslation = (id: string) => {
    setHiddenTranslations((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // 全文遮蔽 / 显示译文总开关
  const handleToggleAllTranslations = () => {
    if (isAllHidden) {
      // 切换为全文显示
      setHiddenTranslations({});
      setIsAllHidden(false);
    } else {
      // 切换为全文遮蔽
      const allMasked: Record<string, boolean> = {};
      article.sentencePairs.forEach((s) => {
        allMasked[s.id] = true;
      });
      setHiddenTranslations(allMasked);
      setIsAllHidden(true);
    }
  };

  const fontClasses = {
    normal: 'text-base',
    large: 'text-lg',
    huge: 'text-xl',
  }[fontSize];

  return (
    <div className="space-y-4 my-2 sm:my-3">
      
      {/* 顶栏：遵循“显示完一行再换行”的原则，在移动端与桌面端均保证不挤压、不截断 */}
      <div className="bg-[#FCFAF6] border border-[#E5DCD0] rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
        
        {/* 第一行：左侧返回，右侧操作控件 (字号微调 + 右上角白色方形注音开关) */}
        <div className="flex items-center justify-between gap-2.5">
          <button
            id="reader-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-classical font-bold text-[#4D453B] bg-[#F2EDE2] hover:bg-[#E7DFC5] border border-[#DBD0C0] rounded-lg transition-colors shrink-0 cursor-pointer shadow-2xs whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回</span>
          </button>

          {/* 右侧控制组：字号切换 + 用户要求的右上角白色方形快捷注音开关 */}
          <div className="flex items-center gap-2 shrink-0">
            {/* 篇章字号小中大切换 */}
            <div className="flex items-center bg-[#F1EBE0] px-1 py-0.5 rounded-lg border border-[#DDD4C5] text-xs shrink-0">
              <Type className="w-3 h-3 text-[#7A7165] mx-0.5 sm:mx-1" />
              <button
                onClick={() => setFontSize('normal')}
                className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${fontSize === 'normal' ? 'bg-white font-bold text-[#A33526] shadow-2xs' : 'text-[#6E6457]'}`}
                title="篇章字号：小"
              >
                小
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${fontSize === 'large' ? 'bg-white font-bold text-[#A33526] shadow-2xs' : 'text-[#6E6457]'}`}
                title="篇章字号：中"
              >
                中
              </button>
              <button
                onClick={() => setFontSize('huge')}
                className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${fontSize === 'huge' ? 'bg-white font-bold text-[#A33526] shadow-2xs' : 'text-[#6E6457]'}`}
                title="篇章字号：大"
              >
                大
              </button>
            </div>

            {/* 用户指定：右上角可点击的白色方形快捷开关 */}
            <button
              id="reader-topbar-pinyin-btn"
              onClick={() => setShowPinyin((prev) => !prev)}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border ${
                showPinyin
                  ? 'border-[#C5221F] ring-2 ring-[#C5221F]/15 shadow-sm'
                  : 'border-[#DCD1C0] hover:border-[#A33526] shadow-2xs'
              } flex flex-col items-center justify-center cursor-pointer transition-all shrink-0`}
              title={`点击切换生字红色注音（当前：${showPinyin ? '已开启' : '已关闭'}）`}
            >
              <span className={`text-[10px] font-sans font-bold leading-none ${showPinyin ? 'text-[#C5221F]' : 'text-[#8A7E70]'}`}>
                pīn
              </span>
              <span className={`text-[9px] font-classical font-bold leading-tight ${showPinyin ? 'text-[#C5221F]' : 'text-[#685D50]'}`}>
                注音
              </span>
            </button>
          </div>
        </div>

        {/* 第二行：标题与作者信息独立一行展示 + 打印默写表按钮 */}
        <div className="pt-1 border-t border-[#EFE7DA] flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-classical font-bold text-[#231F1B] leading-tight break-words">
              {displayBookTitle(article.title)}
            </h2>
            <span className="text-xs px-2 py-0.5 rounded bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7] font-classical font-bold whitespace-nowrap">
              [{article.dynasty}] {article.author}
            </span>
            <span className="text-xs text-[#7A7063] font-classical whitespace-nowrap">
              · {getGradeLabel(article.grade)}{getVolumeLabel(article.volume)} · {article.genre}
            </span>
          </div>

          {/* 标题右侧添加打印按钮，点进去直接跳转至默写表页面 */}
          {onNavigateToDictation && (
            <button
              type="button"
              onClick={() =>
                onNavigateToDictation({
                  type: 'wenyan',
                  data: article,
                })
              }
              className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-all shrink-0"
              title="直接制作并打印该篇文言文的默写表"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>打印默写表</span>
            </button>
          )}
        </div>

      </div>

      {/* 篇章主旨 -> 考点精析 -> 逐字对译/原文全览 大版图 上下单列垂直分布 */}
      <div className="space-y-4">
        
        {/* 1. 最上方：篇章主旨大意与写作背景 */}
        <div className="bg-[#FAF5EB] border-2 border-[#E2D4BD] rounded-xl p-3.5 sm:p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded bg-[#8A5A2B] text-white flex items-center justify-center text-xs font-classical font-bold border border-white/30 shrink-0">
              旨
            </span>
            <h3 className="font-classical font-bold text-base sm:text-lg text-[#472D14] tracking-wide">
              【篇章主旨大意与写作背景】
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#1F1C18] font-content font-bold leading-relaxed text-left classical-paragraph pl-1">
            {article.intro}
          </p>
        </div>

        {/* 2. 中间：考点精析（位于主旨下方、大版图上方，内部小框限制高度最多展示2个知识框，可上下滑动） */}
        <KnowledgeSevenCategories
          knowledge={article.knowledge}
          articleTitle={article.title}
        />

        {/* 3. 核心考点批注弹窗：始终严格居中于用户当前浏览器视口中心，不因页面高度而偏移，适配手机与桌面 */}
        {selectedAnnotation && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs font-serif animate-in fade-in duration-150"
            onClick={() => setSelectedAnnotation(null)}
          >
            <div
              className="bg-[#FBF8F3] border-2 border-[#A33526]/40 rounded-2xl w-full max-w-lg p-5 sm:p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 select-text"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E8DDCD] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl font-classical font-black text-[#A33526]">
                    “{selectedAnnotation.keyword}”
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs bg-[#FAF1F0] text-[#A33526] border border-[#E9CEC8] font-classical font-bold">
                    核心考点批注
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAnnotation(null)}
                  className="w-8 h-8 rounded-full bg-[#EFE5D6] hover:bg-[#E2D4C0] text-[#5A4F42] flex items-center justify-center cursor-pointer transition-colors"
                  title="关闭"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-[#8A5A2B] font-serif">释义批注与考点分析：</div>
                <p className="text-[#2C2723] font-content text-sm sm:text-base leading-relaxed font-bold bg-[#FAF6EE] p-3.5 rounded-xl border border-[#EDE2D0]">
                  {selectedAnnotation.explanation}
                </p>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedAnnotation(null)}
                  className="px-5 py-2 rounded-xl bg-[#A33526] hover:bg-[#8A2B1E] text-white text-xs font-bold font-classical cursor-pointer shadow-xs"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. 最下方：逐字对译 / 原文全览 / 重点背诵 / 译文全览 / 背诵自测 大版图 */}
        <div className="bg-[#FDFCFA] border border-[#E4DCCE] rounded-xl p-3.5 sm:p-5 shadow-sm space-y-5 relative overflow-hidden">
          
          {/* 文章顶部控制头：模式选择区 (原逐字对译处) + 右上角白色方形注音开关 */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 pb-3 border-b border-[#EFE7DA]">
            
            {/* 核心模式选择区 */}
            <div className="flex items-center gap-1 min-w-0 flex-1 max-w-full overflow-hidden">
              <button
                type="button"
                onClick={(e) => {
                  const container = e.currentTarget.nextElementSibling as HTMLElement;
                  if (container) container.scrollLeft -= 130;
                }}
                className="hidden sm:flex items-center justify-center w-5 h-8 text-[#7A6F62] hover:text-[#1F1C18] hover:bg-[#E5DCD0] rounded cursor-pointer shrink-0 transition-colors text-xs font-bold"
                title="向左滑动模式"
              >
                ‹
              </button>

              <div
                onWheel={(e) => {
                  if (e.deltaY) {
                    e.currentTarget.scrollLeft += e.deltaY;
                  }
                }}
                className="flex items-center bg-[#F1EBE0] p-1 rounded-lg border border-[#DDD4C5] text-xs font-classical min-w-0 flex-1 overflow-x-auto classical-scroll-x pb-1 scroll-smooth"
              >
                <button
                  id="mode-btn-parallel"
                  onClick={() => setDisplayMode('parallel')}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-md transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    displayMode === 'parallel'
                      ? 'bg-white text-[#231F1B] font-bold shadow-xs border border-[#D5C7B5]'
                      : 'text-[#6B6154] hover:text-[#231F1B]'
                  }`}
                  title="原文与译文逐句对照研读"
                >
                  <Columns2 className="w-3.5 h-3.5 text-[#A33526]" />
                  <span>逐字对译</span>
                </button>

                <button
                  id="mode-btn-original"
                  onClick={() => setDisplayMode('original')}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-md transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    displayMode === 'original'
                      ? 'bg-white text-[#231F1B] font-bold shadow-xs border border-[#D5C7B5]'
                      : 'text-[#6B6154] hover:text-[#231F1B]'
                  }`}
                  title="纯净古典原文排版与生字注音"
                >
                  <FileText className="w-3.5 h-3.5 text-[#2B5E52]" />
                  <span>原文全览</span>
                </button>

                <button
                  id="mode-btn-key-sentences"
                  onClick={() => setDisplayMode('keySentences')}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-md transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    displayMode === 'keySentences'
                      ? 'bg-white text-[#A33526] font-bold shadow-xs border border-[#D5C7B5]'
                      : 'text-[#6B6154] hover:text-[#231F1B]'
                  }`}
                  title="重点背诵句子精选研读"
                >
                  <BookmarkCheck className="w-3.5 h-3.5 text-[#A33526]" />
                  <span>重点背诵</span>
                  {keySentences.length > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold leading-none ${
                        displayMode === 'keySentences'
                          ? 'bg-[#A33526]/15 text-[#A33526]'
                          : 'bg-[#E3D8C8] text-[#6E6152]'
                      }`}
                    >
                      {keySentences.length}
                    </span>
                  )}
                </button>

                <button
                  id="mode-btn-translation"
                  onClick={() => setDisplayMode('translationOnly')}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-md transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    displayMode === 'translationOnly'
                      ? 'bg-white text-[#231F1B] font-bold shadow-xs border border-[#D5C7B5]'
                      : 'text-[#6B6154] hover:text-[#231F1B]'
                  }`}
                  title="现代白话通释通读"
                >
                  <Languages className="w-3.5 h-3.5 text-[#8A5A2B]" />
                  <span>译文全览</span>
                </button>

                <button
                  id="mode-btn-recite"
                  onClick={() => {
                    setDisplayMode('recite');
                    const allMasked: Record<string, boolean> = {};
                    article.sentencePairs.forEach((s) => {
                      allMasked[s.id] = true;
                    });
                    setHiddenTranslations(allMasked);
                    setIsAllHidden(true);
                  }}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-md transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    displayMode === 'recite'
                      ? 'bg-[#A33526] text-white font-bold shadow-xs'
                      : 'text-[#6B6154] hover:text-[#231F1B]'
                  }`}
                  title="翻牌式背诵与理解自测"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-current" />
                  <span>背诵自测</span>
                </button>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  const container = e.currentTarget.previousElementSibling as HTMLElement;
                  if (container) container.scrollLeft += 130;
                }}
                className="hidden sm:flex items-center justify-center w-5 h-8 text-[#7A6F62] hover:text-[#1F1C18] hover:bg-[#E5DCD0] rounded cursor-pointer shrink-0 transition-colors text-xs font-bold"
                title="向右滑动模式"
              >
                ›
              </button>
            </div>

            {/* 注音开关 */}
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <span className="text-xs text-[#8A7D6E] font-classical hidden md:inline">
                生词注音：
              </span>
              <button
                id="btn-toggle-ruby-pinyin-square"
                onClick={() => setShowPinyin((prev) => !prev)}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white border ${
                  showPinyin
                    ? 'border-[#C5221F] ring-2 ring-[#C5221F]/15 shadow-sm'
                    : 'border-[#D6CBB8] hover:border-[#8A7E70] shadow-2xs'
                } flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95 group shrink-0`}
                title={`点击切换文章中生词的红色注音显隐状态（当前：${showPinyin ? '开启' : '关闭'}）`}
              >
                <div className="flex items-center gap-0.5">
                  <span className={`text-[11px] font-sans font-bold leading-none ${showPinyin ? 'text-[#C5221F]' : 'text-[#7A6E5E]'}`}>
                    pīn
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${showPinyin ? 'bg-[#C5221F] animate-pulse' : 'bg-[#C2B5A2]'}`} />
                </div>
                <span className={`text-[10px] font-classical font-bold leading-tight ${showPinyin ? 'text-[#C5221F]' : 'text-[#5E5244]'}`}>
                  {showPinyin ? '注音·开' : '注音·关'}
                </span>
              </button>
            </div>

          </div>

            {/* 模式 1：逐句/逐字对译 (Parallel Sentence-by-Sentence with ruby pronunciation) */}
            {displayMode === 'parallel' && (
              <div className="space-y-4">
                <div className="text-xs text-[#8A7D6E] font-classical pb-2 border-b border-[#EFE7DA] flex items-center justify-between">
                  <span className="font-bold">原文与白话逐句互译研习（支持红色生词拼音）</span>
                  <span className="text-[11px] text-[#A33526] font-bold">共 {article.sentencePairs.length} 句段</span>
                </div>

                <div className="space-y-4">
                  {article.sentencePairs.map((pair, idx) => {
                    const isTargetHighlighted = activeHighlightIndex === idx;

                    return (
                      <div
                        key={pair.id}
                        id={`sentence-card-${idx}`}
                        className={`p-3.5 sm:p-4 rounded-xl border transition-all space-y-2.5 group shadow-2xs relative ${
                          isTargetHighlighted
                            ? 'border-[#A33526] bg-[#FFF9F5] ring-2 ring-[#A33526]/30 shadow-md'
                            : 'border-[#EDE5D8] bg-[#FDFBF7] hover:border-[#CFBFA9]'
                        }`}
                      >
                        {/* 检索精准定位提示条 */}
                        {isTargetHighlighted && (
                          <div className="flex items-center justify-between pb-1.5 border-b border-[#F4DDD5] text-xs font-classical text-[#A33526] font-bold">
                            <span className="flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
                              已定位到您检索的字词所在句段
                            </span>
                            <button
                              onClick={() => setActiveHighlightIndex(null)}
                              className="text-[11px] px-1.5 py-0.5 rounded bg-[#FAF1F0] hover:bg-[#F3E2DE] text-[#A33526] border border-[#ECCDC7] cursor-pointer"
                            >
                              取消标记
                            </button>
                          </div>
                        )}

                        {/* Classical Sentence (with ruby if enabled) */}
                        <div className="flex items-start gap-2.5">
                          <span className={`text-[11px] font-classical w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-1 font-bold ${
                            isTargetHighlighted
                              ? 'bg-[#A33526] text-white'
                              : 'text-[#9A8F7F] bg-[#F0EAE0]'
                          }`}>
                            {idx + 1}
                          </span>
                          <div
                            className={`font-content font-bold text-[#1F1C18] ${fontClasses} ${
                              showPinyin ? 'leading-[2.5] sm:leading-[2.7]' : 'leading-relaxed'
                            } flex-1 break-words text-left classical-paragraph`}
                          >
                            {renderParagraphWithRuby(pair.original, rubyRules, showPinyin)}
                          </div>
                        </div>

                        {/* Modern Translation */}
                        <div className="pl-7 text-xs sm:text-sm text-[#473F34] font-content font-bold leading-relaxed border-t border-dashed border-[#EFE7DA] pt-2 break-words">
                          <span className="text-[#8A5A2B] font-bold mr-1">【译文】</span>
                          {pair.translation}
                        </div>

                        {/* Annotations chips if any */}
                        {pair.annotations && pair.annotations.length > 0 && (
                          <div className="pl-7 pt-1 flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] text-[#8C8070] font-classical font-bold whitespace-nowrap">核心考点批注：</span>
                            {pair.annotations.map((ann, aIdx) => (
                              <button
                                key={aIdx}
                                onClick={() => setSelectedAnnotation(ann)}
                                className="text-[11px] px-2 py-0.5 rounded bg-[#F8F3EA] hover:bg-[#F0E5D3] text-[#7A4C1C] border border-[#E3D4BD] font-classical font-bold transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
                              >
                                <span>{ann.keyword}</span>
                                <span className="text-[9px] text-[#A33526]">释</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 模式 2：原文全览 (Original Classical Layout with Ruby Switch) */}
            {displayMode === 'original' && (
              <div className="space-y-6 pt-2">
                <div className="text-center pb-3 border-b border-[#EFE7DA]">
                  <h3 className="text-2xl sm:text-3xl font-classical font-bold text-[#1F1C18] mb-1 tracking-wide">
                    {displayBookTitle(article.title)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A6E5E] font-classical font-bold">
                    [{article.dynasty}] {article.author}
                  </p>
                </div>

                {/* Classical Paragraphs with Character-Perfect Ruby Pronunciation */}
                <div className="space-y-6 font-content font-bold text-[#1F1C18]">
                  {article.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`indent-8 text-left break-words classical-paragraph ${
                        showPinyin ? 'leading-[2.5] sm:leading-[2.7]' : 'leading-loose'
                      } ${fontClasses}`}
                    >
                      {renderParagraphWithRuby(para, rubyRules, showPinyin)}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 模式：重点背诵 (Key Recitation Sentences) */}
            {displayMode === 'keySentences' && (
              <div className="space-y-4 pt-1">
                <div className="bg-[#FAF4E8] border border-[#E8DCBF] rounded-xl p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#A33526] text-white flex items-center justify-center font-classical font-bold text-sm shadow-2xs shrink-0">
                      诵
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-classical font-bold text-[#1F1C18] flex items-center gap-2">
                        <span>{displayBookTitle(article.title)} · 重点背诵句子</span>
                        {keySentences.length > 0 && (
                          <span className="text-xs font-normal text-[#8A5A2B] bg-[#F1E8D8] px-2 py-0.5 rounded-full font-classical">
                            共 {keySentences.length} 句
                          </span>
                        )}
                      </h3>
                      <p className="text-xs text-[#7A6B5A] font-content mt-0.5">
                        收录中考核心必背名句与经典句式，熟读成诵、融会贯通
                      </p>
                    </div>
                  </div>

                  {/* 直达文言文默写表按钮 */}
                  {onNavigateToDictation && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateToDictation({
                          type: 'wenyan',
                          mode: 'translation',
                          data: article,
                        })
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#A33526] hover:bg-[#8A2B1E] active:scale-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all shrink-0 font-classical"
                      title="直达文言文默写（生成两列译文默写表试卷）"
                    >
                      <Printer className="w-4 h-4 text-amber-200" />
                      <span>直达文言文默写</span>
                    </button>
                  )}
                </div>

                {keySentences.length > 0 ? (
                  <div className="space-y-3.5">
                    {keySentences.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-[#FCFAF6] border border-[#E6DDD0] hover:border-[#D1C2AD] rounded-xl p-4 sm:p-5 shadow-2xs space-y-3 transition-colors"
                      >
                        {/* 原文金句 */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 flex-1">
                            <span className="w-6 h-6 rounded-md bg-[#F1EAE0] text-[#7A6B58] text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-[#E0D5C5]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div
                              className={`font-content font-bold text-[#1F1C18] ${fontClasses} ${
                                showPinyin ? 'leading-[2.5] sm:leading-[2.7]' : 'leading-relaxed'
                              } flex-1 break-words text-left classical-paragraph`}
                            >
                              {renderParagraphWithRuby(item.original, rubyRules, showPinyin)}
                            </div>
                          </div>

                          {/* 复制原句与译文操作 */}
                          <button
                            onClick={() => handleCopySentence(item.original, item.translation, idx)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-classical text-[#7C6E5E] hover:text-[#A33526] hover:bg-[#F3ECE0] border border-transparent hover:border-[#DCD0BE] transition-all shrink-0 cursor-pointer"
                            title="复制原文与译文"
                          >
                            {copiedIndex === idx ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#2B5E52]" />
                                <span className="text-[#2B5E52] font-bold">已复制</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>复制</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* 现代汉语译文 */}
                        <div className="ml-9 p-3 sm:p-3.5 bg-[#FAF6EE] border border-[#EFE5D6] rounded-lg text-sm sm:text-base text-[#2E2820] font-content font-semibold leading-relaxed break-words">
                          <span className="text-[#8A5A2B] font-bold mr-1.5 font-classical">
                            【译文】
                          </span>
                          {item.translation}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#FAF7F0] border border-[#E8DCBF] rounded-xl p-8 text-center text-[#7A6B5A] space-y-2">
                    <Sparkles className="w-8 h-8 mx-auto text-[#A89885] opacity-60" />
                    <p className="font-classical text-base font-bold text-[#4D4236]">
                      {displayBookTitle(article.title)} 暂未收录核心必背重点句子
                    </p>
                    <p className="text-xs text-[#8A7A68]">
                      建议切换至【逐字对译】或【原文全览】研读整篇课文
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 模式 3：译文全览 (Full Translation Layout) */}
            {displayMode === 'translationOnly' && (
              <div className="space-y-5 pt-2">
                <div className="text-center pb-3 border-b border-[#EFE7DA]">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-[#8A5A2B] font-classical font-bold mb-1">
                    <Languages className="w-3.5 h-3.5" />
                    <span>现代白话文通译</span>
                  </div>
                  <h3 className="text-2xl font-classical font-bold text-[#1F1C18]">
                    {displayBookTitle(article.title)} · 白话译文全览
                  </h3>
                </div>

                <div className="space-y-3 font-content text-[#332D26] px-1 sm:px-3">
                  {article.sentencePairs.map((pair, sIdx) => (
                    <p
                      key={pair.id}
                      className="text-sm sm:text-base leading-[1.85] font-medium break-words"
                    >
                      <span className="text-xs font-mono tabular-nums text-[#8C7B68] mr-2.5 font-bold select-none">[{sIdx + 1}]</span>
                      {pair.translation}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 模式 4：背诵自测 (Recitation / Memory Self-Test with Global Mask Switch) */}
            {displayMode === 'recite' && (
              <div className="space-y-4">
                
                {/* 强化版自测控制条：包含用户明确要求的【全文遮蔽/显示译文】快捷切换开关 */}
                <div className="bg-[#FAF3EA] border-2 border-[#E7D7C1] rounded-xl p-3.5 sm:p-4 text-xs sm:text-sm text-[#5C3B18] font-classical flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-[#A33526] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                      测
                    </span>
                    <div>
                      <div className="font-bold text-[#2A231C] text-sm">
                        背诵自测模式：点击右侧按键可翻牌单句译文
                      </div>
                      <div className="text-[11px] text-[#7A6B59]">
                        当前状态：{isAllHidden ? '全文译文已遮蔽（沉浸背诵中）' : '全文译文已全部显示'}
                      </div>
                    </div>
                  </div>

                  {/* 全文遮蔽/显示译文一键切换开关 */}
                  <button
                    id="btn-toggle-all-mask"
                    onClick={handleToggleAllTranslations}
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs border shrink-0 ${
                      isAllHidden
                        ? 'bg-[#2B5E52] text-white border-[#21473E] hover:bg-[#234A40]'
                        : 'bg-white text-[#A33526] border-[#DCC0B9] hover:bg-[#FDF4F2]'
                    }`}
                  >
                    {isAllHidden ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>显示全文译文</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>遮蔽全文译文</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3.5">
                  {article.sentencePairs.map((pair, idx) => {
                    const isMasked = hiddenTranslations[pair.id] ?? false;

                    return (
                      <div
                        key={pair.id}
                        className="p-3.5 sm:p-4 rounded-xl border border-[#EDE5D8] bg-[#FDFBF7] space-y-3 transition-all shadow-2xs"
                      >
                        {/* Classical Line (with ruby) */}
                        <div className="flex items-start gap-2.5">
                          <span className="text-[11px] font-classical text-[#9A8F7F] bg-[#F0EAE0] w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-1 font-bold">
                            {idx + 1}
                          </span>
                          <div
                            className={`font-content font-bold text-[#1F1C18] ${fontClasses} ${
                              showPinyin ? 'leading-[2.5] sm:leading-[2.7]' : 'leading-relaxed'
                            } flex-1 break-words text-left classical-paragraph`}
                          >
                            {renderParagraphWithRuby(pair.original, rubyRules, showPinyin)}
                          </div>
                        </div>

                        {/* Translation Reveal Card */}
                        <div className="pl-7">
                          {isMasked ? (
                            <button
                              onClick={() => toggleSentenceTranslation(pair.id)}
                              className="w-full py-2.5 px-3 rounded-lg bg-[#F5EFE4] hover:bg-[#EBE2D3] border border-dashed border-[#DBD0BF] text-[#7A6B58] text-xs font-classical flex items-center justify-center gap-1.5 transition-colors cursor-pointer group"
                            >
                              <EyeOff className="w-3.5 h-3.5 text-[#9C8B76] group-hover:text-[#A33526]" />
                              <span>点击翻开第 {idx + 1} 句白话译文</span>
                            </button>
                          ) : (
                            <div className="p-3 rounded-lg bg-[#FAF4E8] border border-[#E9DCB8] text-xs sm:text-sm text-[#473926] font-content font-bold leading-relaxed flex items-start justify-between gap-2 break-words">
                              <div>
                                <span className="text-[#8A5A2B] font-bold mr-1">【译文】</span>
                                {pair.translation}
                              </div>
                              <button
                                onClick={() => toggleSentenceTranslation(pair.id)}
                                className="text-[11px] text-[#8C7A64] hover:text-[#A33526] shrink-0 font-classical font-medium cursor-pointer"
                                title="重新遮蔽该句"
                              >
                                隐藏
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

      </div>

    </div>
  );
};
