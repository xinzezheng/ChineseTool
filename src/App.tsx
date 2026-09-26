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
import { DecibelDetector } from './components/DecibelDetector';
import { QuadraticFunctionVisualizer } from './components/QuadraticFunctionVisualizer';
import { InstantTranslator } from './components/InstantTranslator';
import { EnglishResourcesViewer } from './components/EnglishResourcesViewer';
import { EnglishDictationSheet } from './components/EnglishDictationSheet';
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

  // 当前处于哪一个子工具：'toolbox' | 'wenyan' | 'timeline' | 'decibel' | 'quadratic' | 'english' | 'english-resources'
  const [currentTool, setCurrentTool] = useState<ToolType | 'toolbox'>('toolbox');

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

  // 严格精准的搜索与筛选匹配算法：
  // 杜绝因现代白话译文中的杂字产生误导匹配；若搜索词在标题/作者/原文/考点字词/例句中均不存在，坚决不硬显！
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

        // 2. 原文段落与文言文原句（不检测译文，保证搜“雪”等字时仅当古汉语原文存在该字才命中）
        const inOriginalText =
          art.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
          art.sentencePairs.some((sp) => sp.original.toLowerCase().includes(q));
        if (inOriginalText) return true;

        // 3. 八类核心知识点字词或例句匹配（严格匹配目标字词本身与原文例句，不匹配现代汉语翻译杂词）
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
      {/* 仅在手机模式下的子工具页面显示极简白色圆形图标返回按钮（无“返回”文字，绝不重复） */}
      {deviceMode === 'mobile' && currentTool !== 'toolbox' && (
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

        {/* 3. 分贝检测工具 */}
        {currentTool === 'decibel' && (
          <DecibelDetector
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 4. 二次函数模拟图像 */}
        {currentTool === 'quadratic' && (
          <QuadraticFunctionVisualizer
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 5. 秒级中英双向翻译器 */}
        {currentTool === 'english' && (
          <InstantTranslator
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 6. 英语资料分类中心 */}
        {currentTool === 'english-resources' && (
          <EnglishResourcesViewer
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 7. 默写表（英语科目：白底黑字黑框图片生成） */}
        {currentTool === 'dictation-sheet' && (
          <EnglishDictationSheet
            onBack={() => setCurrentTool('toolbox')}
            deviceMode={deviceMode}
          />
        )}

        {/* 8. 文言文工具 */}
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

      {currentTool !== 'timeline' && currentTool !== 'decibel' && currentTool !== 'quadratic' && currentTool !== 'english' && currentTool !== 'dictation-sheet' && (
        <footer className="w-full mt-auto py-2.5 px-4 flex flex-col items-center justify-center border-t border-[#E5DACB] bg-[#FAF7F0]/80 shrink-0">
          <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
            Mr.Zheng制作
          </div>
        </footer>
      )}

      {/* 核心改动：进入网站时的两个超大版本选择按钮面板 */}
      {showModeSelectorModal && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#FAF7F0] border-2 border-[#8C2E22]/40 rounded-3xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl text-center space-y-6 my-auto">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8C2E22]/10 text-[#8C2E22] tracking-wider uppercase border border-[#8C2E22]/20">
                请选择您的浏览版本
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-sans text-[#1F1C18] mt-3 tracking-tight">
                欢迎进入学习工具箱
              </h2>
              <p className="text-xs sm:text-sm text-[#7A6E5E] mt-2 font-sans max-w-lg mx-auto">
                已专门针对手机竖屏手势与电脑大屏做深度重构适配，请点击下方大按钮选择适合您的版本：
              </p>
            </div>

            {/* 两个超大按钮选项 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              {/* 手机适配版 (超大按钮) */}
              <button
                type="button"
                onClick={() => handleSelectDeviceMode('mobile')}
                className={`group cursor-pointer p-6 sm:p-8 rounded-2xl border-3 transition-all duration-300 text-left flex flex-col justify-between relative overflow-hidden ${
                  deviceMode === 'mobile'
                    ? 'bg-[#FAF1F0] border-[#8C2E22] ring-4 ring-[#8C2E22]/20 shadow-xl'
                    : 'bg-white hover:bg-[#FAF1F0]/50 border-[#E8DFC9] hover:border-[#8C2E22]'
                }`}
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#8C2E22] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Smartphone className="w-8 h-8 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl sm:text-2xl font-bold font-sans text-[#1F1C18] group-hover:text-[#8C2E22]">
                        📱 手机适配版
                      </h3>
                      {deviceMode === 'mobile' && (
                        <CheckCircle2 className="w-6 h-6 text-[#8C2E22]" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#6E6050] font-sans mt-2 leading-relaxed">
                      专为手机竖屏优化！采用竖版流式时间轴、防滑防挡控制条、地图旋转横置大图与大触控按键，告别按键重叠点不到的问题。
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8DFC9] text-xs sm:text-sm font-bold text-[#8C2E22] flex items-center justify-between">
                  <span>进入手机专享视图</span>
                  <span className="text-lg font-bold">→</span>
                </div>
              </button>

              {/* 电脑高清版 (超大按钮) */}
              <button
                type="button"
                onClick={() => handleSelectDeviceMode('desktop')}
                className={`group cursor-pointer p-6 sm:p-8 rounded-2xl border-3 transition-all duration-300 text-left flex flex-col justify-between relative overflow-hidden ${
                  deviceMode === 'desktop'
                    ? 'bg-[#EFF5FC] border-[#2B4C7E] ring-4 ring-[#2B4C7E]/20 shadow-xl'
                    : 'bg-white hover:bg-[#EFF5FC]/50 border-[#E8DFC9] hover:border-[#2B4C7E]'
                }`}
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#2B4C7E] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Monitor className="w-8 h-8 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl sm:text-2xl font-bold font-sans text-[#1F1C18] group-hover:text-[#2B4C7E]">
                        💻 电脑高清版
                      </h3>
                      {deviceMode === 'desktop' && (
                        <CheckCircle2 className="w-6 h-6 text-[#2B4C7E]" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C6A7E] font-sans mt-2 leading-relaxed">
                      全景横向双向长卷画卷！多维考点浮窗、交互式漫游拉条与高清全景画布，非常适合电脑桌面大屏幕浏览。
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8DFC9] text-xs sm:text-sm font-bold text-[#2B4C7E] flex items-center justify-between">
                  <span>进入电脑大屏视图</span>
                  <span className="text-lg font-bold">→</span>
                </div>
              </button>
            </div>

            <div className="pt-2 text-[11px] text-[#8C7A68]">
              （提示：进入后随时可点击顶部“切换版本”按钮随时更换版型）
            </div>
          </div>
        </div>
      )}

      {/* Cross-Article 8-Category Knowledge Matrix Modal */}
      <KnowledgeMatrixModal
        isOpen={isMatrixModalOpen}
        onClose={() => setIsMatrixModalOpen(false)}
        articles={articles}
        onSelectArticle={(art) => {
          setCurrentTool('wenyan');
          handleSelectArticle(art);
        }}
      />

    </div>
  );
}
export default App;
