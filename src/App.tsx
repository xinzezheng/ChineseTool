import React, { useState, useMemo } from 'react';
import { DEFAULT_ARTICLES } from './data/defaultArticles';
import { Article } from './types';
import { Header } from './components/Header';
import { GradeVolumeSelector } from './components/GradeVolumeSelector';
import { ArticleCardList } from './components/ArticleCardList';
import { ArticleReader } from './components/ArticleReader';
import { KnowledgeMatrixModal } from './components/KnowledgeMatrixModal';
import { ToolboxHome } from './components/ToolboxHome';
import { HistoryTimeline } from './components/HistoryTimeline';
import { HistoricalTerritoryTool } from './components/HistoricalTerritoryTool';
import { HistoricalSystemTool } from './components/HistoricalSystemTool';
import { HistoryContextTimeline } from './components/HistoryContextTimeline';
import { HistoryKnowledgeSummary } from './components/HistoryKnowledgeSummary';
import { DecibelDetector } from './components/DecibelDetector';
import { QuadraticFunctionVisualizer } from './components/QuadraticFunctionVisualizer';
import { InstantTranslator } from './components/InstantTranslator';
import { EnglishResourcesViewer } from './components/EnglishResourcesViewer';
import { DictationCenter } from './components/DictationCenter';
import { AncientPoetryTool } from './components/AncientPoetryTool';
import { ChemicalMassCalculator } from './components/ChemicalMassCalculator';
import { PeriodicTableTool } from './components/PeriodicTableTool';
import { ToolType } from './components/ToolboxHome';
import { Smartphone, Monitor, CheckCircle2, RotateCcw, ArrowLeft } from 'lucide-react';

export function App() {
  // 设备版型选择状态：'mobile' (手机版) | 'desktop' (电脑版)
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>(() => {
    const saved = localStorage.getItem('app_device_mode');
    if (saved === 'mobile' || saved === 'desktop') return saved;
    return window.innerWidth < 768 ? 'mobile' : 'desktop';
  });

  // 是否显示首次/重新选择设备模式弹窗
  const [showModeSelectorModal, setShowModeSelectorModal] = useState<boolean>(() => {
    return !localStorage.getItem('app_device_mode');
  });

  // 保存设备版型选择
  const handleSelectDeviceMode = (mode: 'mobile' | 'desktop') => {
    setDeviceMode(mode);
    localStorage.setItem('app_device_mode', mode);
    setShowModeSelectorModal(false);
  };

  // 当前处于哪一个子工具：'toolbox' | 'wenyan' | 'timeline' | 'history-territory' | 'history-system' | 'history-context' | 'decibel' | 'quadratic' | 'english' | 'english-resources' | 'dictation-sheet'
  const [currentTool, setCurrentTool] = useState<ToolType | 'toolbox'>('toolbox');

  // 从古诗或文言文页面点击“打印默写表”直达默写表的数据传递
  const [initialDictationData, setInitialDictationData] = useState<{
    type: 'poem' | 'wenyan';
    data: any;
  } | null>(null);

  const handleNavigateToDictation = (item: { type: 'poem' | 'wenyan'; data: any }) => {
    setInitialDictationData(item);
    setCurrentTool('dictation-sheet');
  };

  // 文章列表数据管理
  const [articles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // 跨文章八类知识点总库矩阵弹窗显隐
  const [isMatrixModalOpen, setIsMatrixModalOpen] = useState<boolean>(false);

  // 筛选与视图状态
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedVolume, setSelectedVolume] = useState<string>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');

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
      // Filter by genre
      if (selectedGenre !== 'all' && art.genre !== selectedGenre) {
        return false;
      }

      // Filter by search query
      if (searchQuery.trim()) {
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
              setCurrentTool('toolbox');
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
            setCurrentTool('toolbox');
          }}
        />
      )}

      {/* Main Container */}
      <main className="flex-1 w-full mx-auto flex flex-col">
        {/* 1. 工具箱大首页 */}
        {currentTool === 'toolbox' && (
          <ToolboxHome
            onSelectTool={(tool) => setCurrentTool(tool)}
            deviceMode={deviceMode}
            onSelectDeviceMode={handleSelectDeviceMode}
          />
        )}

        {/* 2. 历史时间轴 */}
        {currentTool === 'timeline' && (
          <HistoryTimeline
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 3. 历史版图（独立新工具） */}
        {currentTool === 'history-territory' && (
          <HistoricalTerritoryTool
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 4. 历史制度（独立新工具） */}
        {currentTool === 'history-system' && (
          <HistoricalSystemTool
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 5. 历史脉络（全新工具：时间顺序、核心逻辑常亮置顶、国内/国外分类） */}
        {currentTool === 'history-context' && (
          <HistoryContextTimeline
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 5.1 历史知识点汇总（新工具：表格/文字原汁原味整理、色彩区分、生动考点） */}
        {currentTool === 'history-summary' && (
          <HistoryKnowledgeSummary
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 6. 分贝检测工具 */}
        {currentTool === 'decibel' && (
          <DecibelDetector
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 7. 二次函数模拟图像 */}
        {currentTool === 'quadratic' && (
          <QuadraticFunctionVisualizer
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 8. 秒级中英双向翻译器 */}
        {currentTool === 'english' && (
          <InstantTranslator
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 9. 英语资料分类中心 */}
        {currentTool === 'english-resources' && (
          <EnglishResourcesViewer
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 10. 默写表（点进去再次分为英语默写表和语文默写表两大工具框架） */}
        {currentTool === 'dictation-sheet' && (
          <DictationCenter
            onBack={() => {
              setInitialDictationData(null);
              setCurrentTool('toolbox');
            }}
            deviceMode={deviceMode}
            initialDictationData={initialDictationData}
          />
        )}

        {/* 11. 古诗研习工具 */}
        {currentTool === 'gushi' && (
          <AncientPoetryTool
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
            onNavigateToDictation={handleNavigateToDictation}
          />
        )}

        {/* 12. 化学质量运算工具 */}
        {currentTool === 'chemistry-mass' && (
          <ChemicalMassCalculator
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 13. 元素周期表工具 */}
        {currentTool === 'periodic-table' && (
          <PeriodicTableTool
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 14. 文言文工具 */}
        {currentTool === 'wenyan' && (
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex-1 flex flex-col">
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
                  selectedGenre={selectedGenre}
                  onSelectGenre={setSelectedGenre}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />

                <ArticleCardList
                  articles={filteredArticles}
                  selectedArticleId={selectedArticleId}
                  onSelectArticle={handleSelectArticle}
                  searchQuery={searchQuery}
                  viewMode={viewMode}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {currentTool !== 'timeline' && currentTool !== 'history-context' && currentTool !== 'history-summary' && currentTool !== 'history-territory' && currentTool !== 'history-system' && currentTool !== 'decibel' && currentTool !== 'quadratic' && currentTool !== 'english' && currentTool !== 'dictation-sheet' && currentTool !== 'chemistry-mass' && currentTool !== 'periodic-table' && (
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
        onNavigateToArticle={(article, sentenceIndex) => {
          setIsMatrixModalOpen(false);
          handleSelectArticle(article, sentenceIndex);
        }}
      />
    </div>
  );
}

export default App;
