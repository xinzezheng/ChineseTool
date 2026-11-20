import React, { useState, useMemo, Suspense, lazy } from 'react';
import { DEFAULT_ARTICLES } from './data/defaultArticles';
import { Article, GradeType, VolumeType } from './types';
import { Header } from './components/Header';
import { GradeVolumeSelector, KnowledgeCategoryFilter } from './components/GradeVolumeSelector';
import { ArticleCardList } from './components/ArticleCardList';
import { WenyanKnowledgeGrid } from './components/WenyanKnowledgeGrid';
import { ArticleReader } from './components/ArticleReader';
import { KnowledgeMatrixModal } from './components/KnowledgeMatrixModal';
import { ToolboxHome, ToolType, SubjectCategory } from './components/ToolboxHome';
import { ErrorBoundary } from './components/ErrorBoundary';
import { safeStorage } from './utils/safeStorage';
import { Smartphone, Monitor, CheckCircle2, RotateCcw, ArrowLeft, Check, Loader2 } from 'lucide-react';

// 动态懒加载大型独立工具模块，极大幅度减小首屏尺寸并杜绝大包阻塞与白屏
const HistoryTimeline = lazy(() => import('./components/HistoryTimeline').then(m => ({ default: m.HistoryTimeline })));
const HistoricalTerritoryTool = lazy(() => import('./components/HistoricalTerritoryTool').then(m => ({ default: m.HistoricalTerritoryTool })));
const HistoricalSystemTool = lazy(() => import('./components/HistoricalSystemTool').then(m => ({ default: m.HistoricalSystemTool })));
const HistoryContextTimeline = lazy(() => import('./components/HistoryContextTimeline').then(m => ({ default: m.HistoryContextTimeline })));
const HistoryKnowledgeSummary = lazy(() => import('./components/HistoryKnowledgeSummary').then(m => ({ default: m.HistoryKnowledgeSummary })));
const HistoryTemplateTool = lazy(() => import('./components/HistoryTemplateTool').then(m => ({ default: m.HistoryTemplateTool })));
const DaofaKnowledgeCategoryTool = lazy(() => import('./components/DaofaKnowledgeCategoryTool').then(m => ({ default: m.DaofaKnowledgeCategoryTool })));
const InstantTranslator = lazy(() => import('./components/InstantTranslator').then(m => ({ default: m.InstantTranslator })));
const DictationCenter = lazy(() => import('./components/DictationCenter').then(m => ({ default: m.DictationCenter })));
const AncientPoetryTool = lazy(() => import('./components/AncientPoetryTool').then(m => ({ default: m.AncientPoetryTool })));
const ClassicLiteratureTool = lazy(() => import('./components/ClassicLiteratureTool').then(m => ({ default: m.ClassicLiteratureTool })));
const ChemicalMassCalculator = lazy(() => import('./components/ChemicalMassCalculator').then(m => ({ default: m.ChemicalMassCalculator })));
const PeriodicTableTool = lazy(() => import('./components/PeriodicTableTool').then(m => ({ default: m.PeriodicTableTool })));
const ChemicalFormulaTool = lazy(() => import('./components/ChemicalFormulaTool').then(m => ({ default: m.ChemicalFormulaTool })));
const PomodoroTimer = lazy(() => import('./components/PomodoroTimer').then(m => ({ default: m.PomodoroTimer })));

const ToolLoadingFallback = () => (
  <div className="flex-1 w-full min-h-[360px] flex flex-col items-center justify-center p-8 space-y-3">
    <Loader2 className="w-8 h-8 text-[#8C2E22] animate-spin" />
    <span className="text-xs font-serif text-[#7A6E5E]">正在加载工具组件...</span>
  </div>
);

const TOOL_SUBJECT_MAP: Record<ToolType, SubjectCategory> = {
  'wenyan': 'chinese',
  'gushi': 'chinese',
  'mingzhu': 'chinese',
  'english': 'english',
  'timeline': 'history',
  'history-territory': 'history',
  'history-system': 'history',
  'history-context': 'history',
  'history-summary': 'history',
  'history-template': 'history',
  'daofa-category': 'daofa',
  'chemistry-mass': 'chemistry',
  'periodic-table': 'chemistry',
  'chemical-formula': 'chemistry',
  'dictation-sheet': 'other',
  'pomodoro': 'other',
};

export function App() {
  // 设备版型选择状态：'mobile' (手机版) | 'desktop' (电脑版)
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>(() => {
    const saved = safeStorage.getItem('app_device_mode');
    if (saved === 'mobile' || saved === 'desktop') return saved;
    return typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop';
  });

  // 是否显示首次/重新选择设备模式弹窗
  const [showModeSelectorModal, setShowModeSelectorModal] = useState<boolean>(() => {
    return !safeStorage.getItem('app_device_mode');
  });

  // 保存设备版型选择
  const handleSelectDeviceMode = (mode: 'mobile' | 'desktop') => {
    setDeviceMode(mode);
    safeStorage.setItem('app_device_mode', mode);
    setShowModeSelectorModal(false);
  };

  // 当前处于哪一个子工具：'toolbox' | 'wenyan' | 'timeline' | 'history-territory' | 'history-system' | 'history-context' | 'decibel' | 'english' | 'english-resources' | 'dictation-sheet'
  const [currentTool, setCurrentTool] = useState<ToolType | 'toolbox'>('toolbox');

  // 记录当前或返回时的学科分类，确保从工具返回工具箱时停留在该科目，不返回到全部/大主页
  const [activeSubjectCategory, setActiveSubjectCategory] = useState<SubjectCategory>(() => {
    const saved = safeStorage.getItem('app_active_subject');
    if (saved && ['all', 'chinese', 'english', 'history', 'daofa', 'chemistry', 'other'].includes(saved)) {
      return saved as SubjectCategory;
    }
    return 'all';
  });

  const handleSelectCategory = (cat: SubjectCategory) => {
    setActiveSubjectCategory(cat);
    safeStorage.setItem('app_active_subject', cat);
  };

  // 点击进入工具时自动锁定该工具的所属科目，方便返回时直接回到对应科目
  const handleSelectTool = (tool: ToolType) => {
    const subject = TOOL_SUBJECT_MAP[tool];
    if (subject) {
      setActiveSubjectCategory(subject);
      safeStorage.setItem('app_active_subject', subject);
    }
    setCurrentTool(tool);
  };

  // 统一的返回工具箱处理函数
  const handleBackToToolbox = (subject?: SubjectCategory) => {
    if (subject) {
      setActiveSubjectCategory(subject);
      safeStorage.setItem('app_active_subject', subject);
    } else if (currentTool !== 'toolbox') {
      const toolSub = TOOL_SUBJECT_MAP[currentTool as ToolType];
      if (toolSub) {
        setActiveSubjectCategory(toolSub);
        safeStorage.setItem('app_active_subject', toolSub);
      }
    }
    setCurrentTool('toolbox');
  };

  // 从古诗或文言文页面点击“打印默写表”直达默写表的数据传递
  const [initialDictationData, setInitialDictationData] = useState<any | null>(null);

  const handleNavigateToDictation = (item: any) => {
    setInitialDictationData(item);
    setActiveSubjectCategory('other');
    setCurrentTool('dictation-sheet');
  };

  // 文章列表数据管理
  const [articles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // 跨文章八类知识点总库矩阵弹窗显隐
  const [isMatrixModalOpen, setIsMatrixModalOpen] = useState<boolean>(false);

  // 筛选与视图状态
  const [selectedGrade, setSelectedGrade] = useState<GradeType | 'all'>('all');
  const [selectedVolume, setSelectedVolume] = useState<VolumeType | 'all'>('all');
  const [selectedKnowledgeCategory, setSelectedKnowledgeCategory] = useState<KnowledgeCategoryFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 多选批量背诵/默写模式状态
  const [isBatchMode, setIsBatchMode] = useState<boolean>(false);
  const [selectedBatchArticleIds, setSelectedBatchArticleIds] = useState<string[]>([]);

  const handleToggleSelectArticleForBatch = (article: Article) => {
    setSelectedBatchArticleIds((prev) =>
      prev.includes(article.id)
        ? prev.filter((id) => id !== article.id)
        : [...prev, article.id]
    );
  };

  const handleStartBatchRecitation = () => {
    const selectedArticles = articles.filter((a) => selectedBatchArticleIds.includes(a.id));
    if (selectedArticles.length === 0) return;
    handleNavigateToDictation({
      type: 'batch_wenyan',
      mode: 'recitation_twocol',
      articles: selectedArticles,
    });
    setIsBatchMode(false);
    setSelectedBatchArticleIds([]);
  };

  // 目标高亮句子下标（从单字搜索结果直接跳转定位时使用）
  const [targetSentenceIndex, setTargetSentenceIndex] = useState<number | null>(null);

  // 当前研读的文章
  const selectedArticle = useMemo(() => {
    return articles.find((a) => a.id === selectedArticleId) || null;
  }, [articles, selectedArticleId]);

  // 处理从列表点击进入文章研读（支持可选的指定句子下标）
  const handleSelectArticle = (article: Article, sentenceIndex?: number) => {
    setSelectedArticleId(article.id);
    setTargetSentenceIndex(sentenceIndex !== undefined ? sentenceIndex : null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredArticles = articles
    .filter((art) => {
      // Filter by grade
      if (selectedGrade !== 'all' && art.grade !== selectedGrade) {
        return false;
      }
      // Filter by volume
      if (selectedVolume !== 'all' && art.volume !== selectedVolume) {
        return false;
      }

      // Filter by search query (when viewing all articles)
      if (selectedKnowledgeCategory === 'all' && searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();

        // 1. 篇名、作者、朝代精准匹配
        const inBasic =
          art.title.toLowerCase().includes(q) ||
          art.author.toLowerCase().includes(q) ||
          art.dynasty.toLowerCase().includes(q);

        if (inBasic) return true;

        // 2. 原文段落与文言文原句
        const inOriginalText =
          art.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
          art.sentencePairs.some((sp) => sp.original.toLowerCase().includes(q));
        if (inOriginalText) return true;

        // 3. 八类核心知识点字词或例句匹配
        const inTongjia = art.knowledge.tongjia.some(
          (t) => t.char.includes(q) || t.originalChar.includes(q) || t.sentence.includes(q)
        );
        const inGujin = art.knowledge.gujin.some(
          (g) => g.word.includes(q) || g.sentence.includes(q)
        );
        const inYici = art.knowledge.yiciDuoyi.some(
          (y) => y.word.includes(q) || y.meanings.some((m) => m.sentence.includes(q))
        );
        const inHuoyong = art.knowledge.cileiHuoyong.some(
          (c) => c.word.includes(q) || c.sentence.includes(q)
        );
        const inXuci = art.knowledge.wenyanXuci.some(
          (w) => w.word.includes(q) || w.functions.some((f) => f.sentence.includes(q))
        );
        const inJushi = art.knowledge.teshuJushi.some(
          (j) => j.type.includes(q) || j.sentence.includes(q)
        );
        const inGuding = art.knowledge.gudingJiegou.some(
          (gd) => gd.structure.includes(q) || gd.sentence.includes(q)
        );
        const inZhuyin = (art.knowledge.shengciZhuyin || []).some(
          (sc) => sc.word.includes(q) || sc.pinyin.toLowerCase().includes(q)
        );

        return inTongjia || inGujin || inYici || inHuoyong || inXuci || inJushi || inGuding || inZhuyin;
      }

      return true;
    })
    .sort((a, b) => {
      if (!searchQuery.trim()) return 0;
      const q = searchQuery.toLowerCase().trim();
      const aTitle = a.title.toLowerCase().includes(q) ? 1 : 0;
      const bTitle = b.title.toLowerCase().includes(q) ? 1 : 0;
      return bTitle - aTitle;
    });

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8F5EE] text-[#2C2825] font-serif selection:bg-[#A33526]/15 selection:text-[#A33526] ${
        deviceMode === 'mobile' ? 'mobile-mode-active' : 'desktop-mode-active'
      }`}
    >
      {/* 仅在手机模式下的子工具页面显示极简白色圆形图标返回按钮 (元素周期表有自己的横屏专属返回按钮) */}
      {deviceMode === 'mobile' && currentTool !== 'toolbox' && currentTool !== 'periodic-table' && (
        <button
          type="button"
          onClick={() => {
            if (currentTool === 'wenyan' && selectedArticleId) {
              setSelectedArticleId(null);
              setTargetSentenceIndex(null);
            } else {
              handleBackToToolbox();
            }
          }}
          className="fixed top-2.5 left-2.5 z-[100] w-9 h-9 rounded-full bg-white hover:bg-[#FAF7F0] text-[#1F1C18] border border-[#E3D8C8] shadow-md flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
          title="返回"
        >
          <ArrowLeft className="w-5 h-5 text-[#8C2E22] stroke-[2.5]" />
        </button>
      )}

      {/* 仅在文言文工具页面显示顶部导航搜索栏 */}
      {currentTool === 'wenyan' && (
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenKnowledgeMatrix={() => setIsMatrixModalOpen(true)}
          currentTool={currentTool}
          deviceMode={deviceMode}
          onBackToToolbox={() => {
            setSelectedArticleId(null);
            setTargetSentenceIndex(null);
            handleBackToToolbox('chinese');
          }}
        />
      )}

      {/* Main Container */}
      <main
        key={currentTool + (selectedArticleId ? `-${selectedArticleId}` : '')}
        className="flex-1 w-full mx-auto flex flex-col page-enter"
      >
        {/* 1. 工具箱大首页 */}
        {currentTool === 'toolbox' && (
          <ToolboxHome
            onSelectTool={handleSelectTool}
            deviceMode={deviceMode}
            onSelectDeviceMode={handleSelectDeviceMode}
            activeCategory={activeSubjectCategory}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {/* 2. 历史时间轴 */}
        {currentTool === 'timeline' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <HistoryTimeline
              onBack={() => handleBackToToolbox('history')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 3. 历史版图（独立新工具） */}
        {currentTool === 'history-territory' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <HistoricalTerritoryTool
              onBack={() => handleBackToToolbox('history')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 4. 历史制度（独立新工具） */}
        {currentTool === 'history-system' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <HistoricalSystemTool
              onBack={() => handleBackToToolbox('history')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 5. 历史脉络（时间顺序、核心逻辑常亮置顶、国内/国外分类） */}
        {currentTool === 'history-context' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <HistoryContextTimeline
              onBack={() => handleBackToToolbox('history')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 5.1 历史知识点汇总（表格/文字原汁原味整理、色彩区分、生动考点） */}
        {currentTool === 'history-summary' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <HistoryKnowledgeSummary
              onBack={() => handleBackToToolbox('history')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 5.2 历史答题模板 */}
        {currentTool === 'history-template' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <HistoryTemplateTool
              onBack={() => handleBackToToolbox('history')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 5.3 道法：大题类型知识点分类 */}
        {currentTool === 'daofa-category' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <DaofaKnowledgeCategoryTool
              onBack={() => handleBackToToolbox('daofa')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 7. 秒级中英双向翻译器 */}
        {currentTool === 'english' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <InstantTranslator
              onBack={() => handleBackToToolbox('english')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 9. 默写表（点进去再次分为英语默写表和语文默写表两大工具框架） */}
        {currentTool === 'dictation-sheet' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <DictationCenter
              onBack={() => {
                setInitialDictationData(null);
                handleBackToToolbox('other');
              }}
              deviceMode={deviceMode}
              initialDictationData={initialDictationData}
            />
          </Suspense>
        )}

        {/* 10. 古诗研习工具 */}
        {currentTool === 'gushi' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <AncientPoetryTool
              onBack={() => handleBackToToolbox('chinese')}
              deviceMode={deviceMode}
              onNavigateToDictation={handleNavigateToDictation}
            />
          </Suspense>
        )}

        {/* 10.1 名著研读工具 */}
        {currentTool === 'mingzhu' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <ClassicLiteratureTool
              onBack={() => handleBackToToolbox('chinese')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 11. 化学质量运算工具 */}
        {currentTool === 'chemistry-mass' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <ChemicalMassCalculator
              onBack={() => handleBackToToolbox('chemistry')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 12. 元素周期表工具 */}
        {currentTool === 'periodic-table' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <PeriodicTableTool
              onBack={() => handleBackToToolbox('chemistry')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 12.1 化学式速查工具 */}
        {currentTool === 'chemical-formula' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <ChemicalFormulaTool
              onBack={() => handleBackToToolbox('chemistry')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 13. 专注番茄钟 */}
        {currentTool === 'pomodoro' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            <PomodoroTimer
              onBack={() => handleBackToToolbox('other')}
              deviceMode={deviceMode}
            />
          </Suspense>
        )}

        {/* 15. 文言文工具 */}
        {currentTool === 'wenyan' && (
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex-1 flex flex-col relative">
            {selectedArticle ? (
              <ArticleReader
                article={selectedArticle}
                onBack={() => {
                  setSelectedArticleId(null);
                  setTargetSentenceIndex(null);
                }}
                onOpenRecitation={() => {}}
                targetSentenceIndex={targetSentenceIndex}
                onNavigateToDictation={handleNavigateToDictation}
              />
            ) : (
              <div className="space-y-4">
                <GradeVolumeSelector
                  selectedGrade={selectedGrade}
                  onSelectGrade={setSelectedGrade}
                  selectedVolume={selectedVolume}
                  onSelectVolume={setSelectedVolume}
                  selectedKnowledgeCategory={selectedKnowledgeCategory}
                  onSelectKnowledgeCategory={(cat) => {
                    setSelectedKnowledgeCategory(cat);
                    if (cat !== 'all') {
                      setIsBatchMode(false);
                      setSelectedBatchArticleIds([]);
                    }
                  }}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  isBatchMode={isBatchMode}
                  onToggleBatchMode={() => {
                    setIsBatchMode((prev) => !prev);
                    setSelectedBatchArticleIds([]);
                  }}
                />

                {selectedKnowledgeCategory === 'all' ? (
                  <ArticleCardList
                    articles={filteredArticles}
                    selectedArticleId={selectedArticleId}
                    onSelectArticle={handleSelectArticle}
                    searchQuery={searchQuery}
                    viewMode={viewMode}
                    isBatchMode={isBatchMode}
                    selectedArticleIds={selectedBatchArticleIds}
                    onToggleSelectArticle={handleToggleSelectArticleForBatch}
                  />
                ) : (
                  <WenyanKnowledgeGrid
                    articles={filteredArticles}
                    category={selectedKnowledgeCategory}
                    searchQuery={searchQuery}
                    onSelectArticle={handleSelectArticle}
                  />
                )}

                {/* 仅在多选模式且已选篇目大于 0 时在右下角悬浮显示打勾按钮直达背诵表 */}
                {selectedKnowledgeCategory === 'all' && isBatchMode && selectedBatchArticleIds.length > 0 && (
                  <div className="fixed bottom-8 right-8 z-[80] animate-bounce">
                    <button
                      type="button"
                      onClick={handleStartBatchRecitation}
                      className="px-5 py-3 rounded-full bg-[#8C2E22] hover:bg-[#722319] active:scale-95 text-white font-bold text-sm shadow-2xl flex items-center gap-2 border-2 border-[#ECCDC7] cursor-pointer transition-all"
                      title="点击直接生成选定篇目的背诵表"
                    >
                      <Check className="w-5 h-5 stroke-[3]" />
                      <span>生成背诵表 ({selectedBatchArticleIds.length})</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {currentTool !== 'timeline' && currentTool !== 'history-context' && currentTool !== 'history-summary' && currentTool !== 'history-template' && currentTool !== 'daofa-category' && currentTool !== 'history-territory' && currentTool !== 'history-system' && currentTool !== 'english' && currentTool !== 'dictation-sheet' && currentTool !== 'chemistry-mass' && currentTool !== 'periodic-table' && currentTool !== 'chemical-formula' && currentTool !== 'pomodoro' && (
        <footer className="w-full mt-auto py-2.5 px-4 flex flex-col items-center justify-center border-t border-[#E5DACB] bg-[#FAF7F0]/80 shrink-0">
          <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
            Mr.Zheng制作
          </div>
        </footer>
      )}

      {/* 进入网站时的设备模式选择面板 */}
      {showModeSelectorModal && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#FAF7F0] border-2 border-[#8C2E22]/40 rounded-3xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl text-center space-y-6 my-auto">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8C2E22]/10 text-[#8C2E22] tracking-wider uppercase border border-[#8C2E22]/20">
                请选择您的浏览版本
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-sans text-[#1F1C18] mt-3 tracking-tight">
                您当前使用的设备是？
              </h2>
              <p className="text-sm sm:text-base text-[#736353] mt-2">
                系统将根据您的设备自动启用最佳排版与交互体验
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={() => handleSelectDeviceMode('desktop')}
                className="group p-6 rounded-2xl bg-white border-2 border-[#EADCC8] hover:border-[#8C2E22] hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between space-y-4 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-xl bg-[#FAF1F0] text-[#8C2E22] group-hover:scale-110 transition-transform">
                    <Monitor className="w-8 h-8" />
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#EAE0CE] font-bold text-[#5C4D3E]">
                    推荐大屏
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1F1C18] group-hover:text-[#8C2E22]">
                    电脑版 (Desktop)
                  </h3>
                  <p className="text-xs text-[#736353] mt-1.5 leading-relaxed">
                    全景宽屏横向滚动时间轴、双栏对照与全功能桌面排版。
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectDeviceMode('mobile')}
                className="group p-6 rounded-2xl bg-white border-2 border-[#EADCC8] hover:border-[#8C2E22] hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between space-y-4 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-xl bg-[#FAF1F0] text-[#8C2E22] group-hover:scale-110 transition-transform">
                    <Smartphone className="w-8 h-8" />
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#EAE0CE] font-bold text-[#5C4D3E]">
                    推荐手机
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1F1C18] group-hover:text-[#8C2E22]">
                    手机版 (Mobile)
                  </h3>
                  <p className="text-xs text-[#736353] mt-1.5 leading-relaxed">
                    单手竖屏流式瀑布流时间轴、专为触控优化的紧凑阅读视窗。
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 八类知识点总库矩阵弹窗 */}
      <KnowledgeMatrixModal
        isOpen={isMatrixModalOpen}
        onClose={() => setIsMatrixModalOpen(false)}
        articles={articles}
        onSelectArticle={(article) => {
          setIsMatrixModalOpen(false);
          handleSelectArticle(article);
        }}
      />
    </div>
  );
}

export default App;
