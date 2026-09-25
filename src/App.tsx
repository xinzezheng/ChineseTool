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
import { EnglishDictionary } from './components/EnglishDictionary';
import { InstantTranslator } from './components/InstantTranslator';
import { EnglishResourcesViewer } from './components/EnglishResourcesViewer';
import { LanzhouNoodleViewer } from './components/LanzhouNoodleViewer';
import { ToolType } from './components/ToolboxHome';

export function App() {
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
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#2C2825] font-serif selection:bg-[#A33526]/15 selection:text-[#A33526]">
      
      {/* 仅在文言文工具页面显示顶部导航搜索栏；工具箱首页、时间轴和分贝检测拥有各自纯粹沉浸式页面 */}
      {currentTool === 'wenyan' && (
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenKnowledgeMatrix={() => setIsMatrixModalOpen(true)}
          currentTool={currentTool}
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
          <ToolboxHome onSelectTool={(tool) => setCurrentTool(tool)} />
        )}

        {/* 2. 历史时间轴（全屏横向长卷） */}
        {currentTool === 'timeline' && (
          <HistoryTimeline onBack={() => setCurrentTool('toolbox')} />
        )}

        {/* 3. 分贝检测工具（全屏纯色变色） */}
        {currentTool === 'decibel' && (
          <DecibelDetector onBack={() => setCurrentTool('toolbox')} />
        )}

        {/* 4. 二次函数模拟图像 */}
        {currentTool === 'quadratic' && (
          <QuadraticFunctionVisualizer onBack={() => setCurrentTool('toolbox')} />
        )}

        {/* 5. 秒级中英双向翻译器（即时双向互译、英式发音、核心考点词拆解） */}
        {currentTool === 'english' && (
          <InstantTranslator onBack={() => setCurrentTool('toolbox')} />
        )}

        {/* 6. 英语资料分类中心（二六沪教九上单词视频彩虹播放器、课文精读、阳光音频） */}
        {currentTool === 'english-resources' && (
          <EnglishResourcesViewer onBack={() => setCurrentTool('toolbox')} />
        )}

        {/* 7. 100% 正宗兰州牛肉拉面秘方研习 (A选项) */}
        {currentTool === 'lanzhou-noodle' && (
          <LanzhouNoodleViewer onBack={() => setCurrentTool('toolbox')} />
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
              /* Grade/Volume Selector and Article Cards Directory */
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

      {/* 全局底部署名：上面细横线隔开小一点，一行小字 Mr.Zheng制作（时间轴、分贝检测、二次函数、英语与兰州拉面内部自带） */}
      {currentTool !== 'timeline' && currentTool !== 'decibel' && currentTool !== 'quadratic' && currentTool !== 'english' && currentTool !== 'lanzhou-noodle' && (
        <footer className="w-full mt-auto py-2.5 px-4 flex flex-col items-center justify-center border-t border-[#E5DACB] bg-[#FAF7F0]/80 shrink-0">
          <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
            Mr.Zheng制作
          </div>
        </footer>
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
