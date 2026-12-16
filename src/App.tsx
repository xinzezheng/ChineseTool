import React, { useState, useEffect, Suspense, lazy, ComponentType } from 'react';
import { ToolboxHome, ToolType, SubjectCategory } from './components/ToolboxHome';
import { safeStorage } from './utils/safeStorage';
import { Smartphone, Monitor, ArrowLeft, Loader2, Sun, Moon } from 'lucide-react';

function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const mod = await factory();
        try {
          sessionStorage.removeItem('chunk_retry_reloaded');
        } catch {
          // ignore
        }
        return mod;
      } catch (err) {
        lastError = err;
        await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
      }
    }
    try {
      const alreadyReloaded = sessionStorage.getItem('chunk_retry_reloaded');
      if (!alreadyReloaded) {
        sessionStorage.setItem('chunk_retry_reloaded', '1');
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
    } catch {
      // ignore
    }
    throw lastError;
  });
}

// 全工具按需懒加载，首屏只加载首页与轻量核心模块，大幅提升加载速度
const WenyanTool = lazyWithRetry(() => import('./components/WenyanTool').then(m => ({ default: m.WenyanTool })));
const HistoryTimeline = lazyWithRetry(() => import('./components/HistoryTimeline').then(m => ({ default: m.HistoryTimeline })));
const HistoricalTerritoryTool = lazyWithRetry(() => import('./components/HistoricalTerritoryTool').then(m => ({ default: m.HistoricalTerritoryTool })));
const HistoricalSystemTool = lazyWithRetry(() => import('./components/HistoricalSystemTool').then(m => ({ default: m.HistoricalSystemTool })));
const HistoryContextTimeline = lazyWithRetry(() => import('./components/HistoryContextTimeline').then(m => ({ default: m.HistoryContextTimeline })));
const HistoryTemplateTool = lazyWithRetry(() => import('./components/HistoryTemplateTool').then(m => ({ default: m.HistoryTemplateTool })));
const InstantTranslator = lazyWithRetry(() => import('./components/InstantTranslator').then(m => ({ default: m.InstantTranslator })));
const EnglishReadingVocabTool = lazyWithRetry(() => import('./components/EnglishReadingVocabTool').then(m => ({ default: m.EnglishReadingVocabTool })));
const DictationCenter = lazyWithRetry(() => import('./components/DictationCenter').then(m => ({ default: m.DictationCenter })));
const AncientPoetryTool = lazyWithRetry(() => import('./components/AncientPoetryTool').then(m => ({ default: m.AncientPoetryTool })));
const ClassicLiteratureTool = lazyWithRetry(() => import('./components/ClassicLiteratureTool').then(m => ({ default: m.ClassicLiteratureTool })));
const ChemicalMassCalculator = lazyWithRetry(() => import('./components/ChemicalMassCalculator').then(m => ({ default: m.ChemicalMassCalculator })));
const PeriodicTableTool = lazyWithRetry(() => import('./components/PeriodicTableTool').then(m => ({ default: m.PeriodicTableTool })));
const ChemicalFormulaTool = lazyWithRetry(() => import('./components/ChemicalFormulaTool').then(m => ({ default: m.ChemicalFormulaTool })));
const ChemistryKnowledgeSummary = lazyWithRetry(() => import('./components/ChemistryKnowledgeSummary').then(m => ({ default: m.ChemistryKnowledgeSummary })));
const DaofaChoiceTool = lazyWithRetry(() => import('./components/DaofaChoiceTool').then(m => ({ default: m.DaofaChoiceTool })));
const DaofaEssayTool = lazyWithRetry(() => import('./components/DaofaEssayTool').then(m => ({ default: m.DaofaEssayTool })));
const DaofaOutlineTool = lazyWithRetry(() => import('./components/DaofaOutlineTool').then(m => ({ default: m.DaofaOutlineTool })));
const PomodoroTimer = lazyWithRetry(() => import('./components/PomodoroTimer').then(m => ({ default: m.PomodoroTimer })));

// 历史知识点汇总依赖 VisualChartRenderer（内含 mermaid 等大型图表库，数百 KB）。
// 首屏用不到它，改为懒加载，避免把整个图表库塞进主包拖慢首屏。
const HistoryKnowledgeSummary = lazyWithRetry(
  () => import('./components/HistoryKnowledgeSummary').then(m => ({ default: m.HistoryKnowledgeSummary }))
);

const ToolLoadingFallback = () => (
  <div className="flex-1 w-full min-h-[280px] flex flex-col items-center justify-center p-8 space-y-2.5">
    <Loader2 className="w-7 h-7 text-[#8C2E22] animate-spin" />
    <span className="text-xs font-serif text-[#7A6E5E]">正在打开...</span>
  </div>
);

const TOOL_SUBJECT_MAP: Record<ToolType, SubjectCategory> = {
  'wenyan': 'chinese',
  'gushi': 'chinese',
  'mingzhu': 'chinese',
  'english': 'english',
  'english-reading-vocab': 'english',
  'daofa-choice': 'politics',
  'daofa-essay': 'politics',
  'daofa-outline': 'politics',
  'timeline': 'history',
  'history-territory': 'history',
  'history-system': 'history',
  'history-context': 'history',
  'history-summary': 'history',
  'history-template': 'history',
  'chemistry-mass': 'chemistry',
  'periodic-table': 'chemistry',
  'chemical-formula': 'chemistry',
  'chemistry-summary': 'chemistry',
  'dictation-sheet': 'other',
  'pomodoro': 'other',
};

const TOOLS_WITH_FOOTER = new Set<ToolType | 'toolbox'>(['toolbox', 'wenyan', 'gushi', 'mingzhu']);

export function App() {
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>(() => {
    const saved = safeStorage.getItem('app_device_mode');
    if (saved === 'mobile' || saved === 'desktop') return saved;
    return typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop';
  });

  const [showModeSelectorModal, setShowModeSelectorModal] = useState<boolean>(() => {
    return !safeStorage.getItem('app_device_mode');
  });

  // 主题模式：每次默认进入网页一律强制为亮光模式 ('light')，绝不跟随系统/浏览器深色或护眼模式
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
  }, [themeMode]);

  const handleToggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectDeviceMode = (mode: 'mobile' | 'desktop') => {
    setDeviceMode(mode);
    safeStorage.setItem('app_device_mode', mode);
    setShowModeSelectorModal(false);
  };

  const [currentTool, setCurrentTool] = useState<ToolType | 'toolbox'>('toolbox');

  const [activeSubjectCategory, setActiveSubjectCategory] = useState<SubjectCategory>(() => {
    const saved = safeStorage.getItem('app_active_subject');
    if (saved && ['all', 'chinese', 'english', 'history', 'chemistry', 'other'].includes(saved)) {
      return saved as SubjectCategory;
    }
    return 'all';
  });

  const handleSelectCategory = (cat: SubjectCategory) => {
    setActiveSubjectCategory(cat);
    safeStorage.setItem('app_active_subject', cat);
  };

  const handleSelectTool = (tool: ToolType) => {
    const subject = TOOL_SUBJECT_MAP[tool];
    if (subject) {
      setActiveSubjectCategory(subject);
      safeStorage.setItem('app_active_subject', subject);
    }
    setCurrentTool(tool);
  };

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

  const [initialDictationData, setInitialDictationData] = useState<any | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [targetSentenceIndex, setTargetSentenceIndex] = useState<number | null>(null);

  const handleNavigateToDictation = (item: any) => {
    setInitialDictationData(item);
    setActiveSubjectCategory('other');
    setCurrentTool('dictation-sheet');
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8F5EE] text-[#2C2825] font-serif selection:bg-[#A33526]/15 selection:text-[#A33526] ${
        deviceMode === 'mobile' ? 'mobile-mode-active' : 'desktop-mode-active'
      }`}
    >
      {/* 仅在手机模式下的子工具页面显示极简白色圆形图标返回按钮 */}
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

      <main
        key={currentTool}
        className="flex-1 w-full mx-auto flex flex-col page-enter"
      >
        {currentTool === 'toolbox' && (
          <ToolboxHome
            onSelectTool={handleSelectTool}
            deviceMode={deviceMode}
            onSelectDeviceMode={handleSelectDeviceMode}
            activeCategory={activeSubjectCategory}
            onSelectCategory={handleSelectCategory}
            themeMode={themeMode}
            onToggleTheme={handleToggleTheme}
          />
        )}

        {currentTool !== 'toolbox' && (
          <Suspense fallback={<ToolLoadingFallback />}>
            {currentTool === 'wenyan' && (
              <WenyanTool
                deviceMode={deviceMode}
                selectedArticleId={selectedArticleId}
                onSelectArticleId={setSelectedArticleId}
                targetSentenceIndex={targetSentenceIndex}
                onTargetSentenceIndexChange={setTargetSentenceIndex}
                onBackToToolbox={() => handleBackToToolbox('chinese')}
                onNavigateToDictation={handleNavigateToDictation}
              />
            )}

            {currentTool === 'timeline' && (
              <HistoryTimeline onBack={() => handleBackToToolbox('history')} deviceMode={deviceMode} />
            )}

            {currentTool === 'history-territory' && (
              <HistoricalTerritoryTool onBack={() => handleBackToToolbox('history')} deviceMode={deviceMode} />
            )}

            {currentTool === 'history-system' && (
              <HistoricalSystemTool onBack={() => handleBackToToolbox('history')} deviceMode={deviceMode} />
            )}

            {currentTool === 'history-context' && (
              <HistoryContextTimeline onBack={() => handleBackToToolbox('history')} deviceMode={deviceMode} />
            )}

            {currentTool === 'history-summary' && (
              <HistoryKnowledgeSummary onBack={() => handleBackToToolbox('history')} deviceMode={deviceMode} />
            )}

            {currentTool === 'history-template' && (
              <HistoryTemplateTool onBack={() => handleBackToToolbox('history')} deviceMode={deviceMode} />
            )}

            {currentTool === 'english' && (
              <InstantTranslator onBack={() => handleBackToToolbox('english')} deviceMode={deviceMode} />
            )}

            {currentTool === 'english-reading-vocab' && (
              <EnglishReadingVocabTool onBack={() => handleBackToToolbox('english')} deviceMode={deviceMode} />
            )}

            {currentTool === 'daofa-choice' && (
              <DaofaChoiceTool onBack={() => handleBackToToolbox('politics')} deviceMode={deviceMode} />
            )}

            {currentTool === 'daofa-essay' && (
              <DaofaEssayTool onBack={() => handleBackToToolbox('politics')} deviceMode={deviceMode} />
            )}

            {currentTool === 'daofa-outline' && (
              <DaofaOutlineTool onBack={() => handleBackToToolbox('politics')} deviceMode={deviceMode} />
            )}

            {currentTool === 'dictation-sheet' && (
              <DictationCenter
                onBack={() => {
                  setInitialDictationData(null);
                  handleBackToToolbox('other');
                }}
                deviceMode={deviceMode}
                initialDictationData={initialDictationData}
              />
            )}

            {currentTool === 'gushi' && (
              <AncientPoetryTool
                onBack={() => handleBackToToolbox('chinese')}
                deviceMode={deviceMode}
                onNavigateToDictation={handleNavigateToDictation}
              />
            )}

            {currentTool === 'mingzhu' && (
              <ClassicLiteratureTool onBack={() => handleBackToToolbox('chinese')} deviceMode={deviceMode} />
            )}

            {currentTool === 'chemistry-mass' && (
              <ChemicalMassCalculator onBack={() => handleBackToToolbox('chemistry')} deviceMode={deviceMode} />
            )}

            {currentTool === 'periodic-table' && (
              <PeriodicTableTool onBack={() => handleBackToToolbox('chemistry')} deviceMode={deviceMode} />
            )}

            {currentTool === 'chemical-formula' && (
              <ChemicalFormulaTool onBack={() => handleBackToToolbox('chemistry')} deviceMode={deviceMode} />
            )}

            {currentTool === 'chemistry-summary' && (
              <ChemistryKnowledgeSummary onBack={() => handleBackToToolbox('chemistry')} deviceMode={deviceMode} />
            )}

            {currentTool === 'pomodoro' && (
              <PomodoroTimer onBack={() => handleBackToToolbox('other')} deviceMode={deviceMode} />
            )}
          </Suspense>
        )}
      </main>

      {TOOLS_WITH_FOOTER.has(currentTool) && (
        <footer className="w-full mt-auto py-2.5 px-4 flex flex-col items-center justify-center border-t border-[#E5DACB] bg-[#FAF7F0]/80 shrink-0">
          <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
            Mr.Zheng制作
          </div>
        </footer>
      )}

      {/* 子页面右下角悬浮明暗模式快捷切换按钮（打印时自动隐藏） */}
      {currentTool !== 'toolbox' && (
        <button
          type="button"
          onClick={handleToggleTheme}
          className="no-print fixed bottom-4 right-4 z-[90] flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 hover:bg-[#FAF7F0] text-[#1F1C18] border border-[#DDD0BE] shadow-lg text-xs font-sans font-bold transition-all cursor-pointer active:scale-95 backdrop-blur-md"
          title={themeMode === 'dark' ? '切换为亮光模式' : '切换为暗光模式'}
        >
          {themeMode === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>亮光</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-[#8C2E22]" />
              <span>暗光</span>
            </>
          )}
        </button>
      )}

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
    </div>
  );
}

export default App;
