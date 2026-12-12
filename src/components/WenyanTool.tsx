import React, { useState, useMemo, useCallback } from 'react';
import { Check, ListChecks } from 'lucide-react';
import { DEFAULT_ARTICLES } from '../data/defaultArticles';
import { Article, GradeType, VolumeType } from '../types';
import { Header } from './Header';
import { GradeVolumeSelector, KnowledgeCategoryFilter } from './GradeVolumeSelector';
import { ArticleCardList } from './ArticleCardList';
import { WenyanKnowledgeGrid } from './WenyanKnowledgeGrid';
import { ArticleReader } from './ArticleReader';
import { KnowledgeMatrixModal } from './KnowledgeMatrixModal';

interface WenyanToolProps {
  deviceMode: 'mobile' | 'desktop';
  selectedArticleId: string | null;
  onSelectArticleId: (id: string | null) => void;
  targetSentenceIndex: number | null;
  onTargetSentenceIndexChange: (idx: number | null) => void;
  onBackToToolbox: () => void;
  onNavigateToDictation: (item: any) => void;
}

export const WenyanTool: React.FC<WenyanToolProps> = ({
  deviceMode,
  selectedArticleId,
  onSelectArticleId,
  targetSentenceIndex,
  onTargetSentenceIndexChange,
  onBackToToolbox,
  onNavigateToDictation,
}) => {
  const [articles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [isMatrixModalOpen, setIsMatrixModalOpen] = useState<boolean>(false);

  const [selectedGrade, setSelectedGrade] = useState<GradeType | 'all'>('all');
  const [selectedVolume, setSelectedVolume] = useState<VolumeType | 'all'>('all');
  const [selectedKnowledgeCategory, setSelectedKnowledgeCategory] = useState<KnowledgeCategoryFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [isBatchMode, setIsBatchMode] = useState<boolean>(false);
  const [selectedBatchArticleIds, setSelectedBatchArticleIds] = useState<string[]>([]);

  // 重点字词「选择背诵」多选状态（严格保留点击顺序）与每字题数上限（最高 20）
  const [isZiciSelectMode, setIsZiciSelectMode] = useState<boolean>(false);
  const [selectedZiciWords, setSelectedZiciWords] = useState<string[]>([]);
  const [questionsPerWord, setQuestionsPerWord] = useState<number>(20);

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
    onNavigateToDictation({
      type: 'batch_wenyan',
      mode: 'recitation_twocol',
      articles: selectedArticles,
    });
    setIsBatchMode(false);
    setSelectedBatchArticleIds([]);
  };

  const handleToggleZiciSelectMode = useCallback(() => {
    setIsZiciSelectMode((prev) => {
      if (prev) {
        setSelectedZiciWords([]);
      }
      return !prev;
    });
  }, []);

  const handleToggleZiciWord = useCallback((word: string) => {
    setSelectedZiciWords((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]
    );
  }, []);

  const handleRemoveZiciWord = useCallback((word: string) => {
    setSelectedZiciWords((prev) => prev.filter((w) => w !== word));
  }, []);

  const handleClearZiciWords = useCallback(() => {
    setSelectedZiciWords([]);
  }, []);

  const handleSelectAllZiciWords = useCallback((words: string[]) => {
    setSelectedZiciWords((prev) => {
      const existing = new Set(prev);
      const nextAdded = words.filter((w) => !existing.has(w));
      return [...prev, ...nextAdded];
    });
  }, []);

  const handleQuestionsPerWordChange = useCallback((count: number) => {
    setQuestionsPerWord(Math.max(1, Math.min(20, count)));
  }, []);

  const handleGenerateZiciQuiz = useCallback(() => {
    if (selectedZiciWords.length === 0) return;
    onNavigateToDictation({
      type: 'zici_choice',
      mode: 'zici_choice',
      selectedWords: [...selectedZiciWords],
      questionsPerWord: Math.max(1, Math.min(20, questionsPerWord)),
      grade: selectedGrade,
      volume: selectedVolume,
    });
  }, [selectedZiciWords, questionsPerWord, selectedGrade, selectedVolume, onNavigateToDictation]);

  const selectedArticle = useMemo(() => {
    return articles.find((a) => a.id === selectedArticleId) || null;
  }, [articles, selectedArticleId]);

  const handleSelectArticle = (article: Article, sentenceIndex?: number) => {
    onSelectArticleId(article.id);
    onTargetSentenceIndexChange(sentenceIndex !== undefined ? sentenceIndex : null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredArticles = useMemo(() => {
    return articles
      .filter((art) => {
        if (selectedGrade !== 'all' && art.grade !== selectedGrade) return false;
        if (selectedVolume !== 'all' && art.volume !== selectedVolume) return false;

        if (selectedKnowledgeCategory === 'all' && searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const inBasic =
            art.title.toLowerCase().includes(q) ||
            art.author.toLowerCase().includes(q) ||
            art.dynasty.toLowerCase().includes(q);
          if (inBasic) return true;

          const inOriginalText =
            art.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
            art.sentencePairs.some((sp) => sp.original.toLowerCase().includes(q));
          if (inOriginalText) return true;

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
          const inZhongdianZici = (art.knowledge.zhongdianZici || []).some(
            (zc) => zc.word.includes(q) || zc.meaning.includes(q) || zc.sentence.includes(q)
          );

          return (
            inTongjia ||
            inGujin ||
            inYici ||
            inHuoyong ||
            inXuci ||
            inJushi ||
            inGuding ||
            inZhuyin ||
            inZhongdianZici
          );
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
  }, [articles, selectedGrade, selectedVolume, selectedKnowledgeCategory, searchQuery]);

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenKnowledgeMatrix={() => setIsMatrixModalOpen(true)}
        currentTool="wenyan"
        deviceMode={deviceMode}
        onBackToToolbox={() => {
          onSelectArticleId(null);
          onTargetSentenceIndexChange(null);
          onBackToToolbox();
        }}
      />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex-1 flex flex-col relative">
        {selectedArticle ? (
          <ArticleReader
            article={selectedArticle}
            onBack={() => {
              onSelectArticleId(null);
              onTargetSentenceIndexChange(null);
            }}
            onOpenRecitation={() => {}}
            targetSentenceIndex={targetSentenceIndex}
            onNavigateToDictation={onNavigateToDictation}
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
                if (cat !== 'zhongdianZici') {
                  setIsZiciSelectMode(false);
                  setSelectedZiciWords([]);
                }
              }}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              isBatchMode={isBatchMode}
              onToggleBatchMode={() => {
                setIsBatchMode((prev) => !prev);
                setSelectedBatchArticleIds([]);
              }}
              isZiciSelectMode={isZiciSelectMode}
              onToggleZiciSelectMode={handleToggleZiciSelectMode}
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
                isZiciSelectMode={isZiciSelectMode}
                onToggleZiciSelectMode={handleToggleZiciSelectMode}
                selectedZiciWords={selectedZiciWords}
                onToggleZiciWord={handleToggleZiciWord}
                onRemoveZiciWord={handleRemoveZiciWord}
                onClearZiciWords={handleClearZiciWords}
                onSelectAllZiciWords={handleSelectAllZiciWords}
                questionsPerWord={questionsPerWord}
                onQuestionsPerWordChange={handleQuestionsPerWordChange}
                onGenerateZiciQuiz={handleGenerateZiciQuiz}
              />
            )}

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

            {selectedKnowledgeCategory === 'zhongdianZici' &&
              isZiciSelectMode &&
              selectedZiciWords.length > 0 && (
                <div className="fixed bottom-8 right-8 z-[80]">
                  <button
                    type="button"
                    onClick={handleGenerateZiciQuiz}
                    className="px-5 py-3 rounded-full bg-[#8C2E22] hover:bg-[#722319] active:scale-95 text-white font-bold text-sm shadow-2xl flex items-center gap-2 border-2 border-[#ECCDC7] cursor-pointer transition-all"
                    title="按已选字词顺序生成六选一模拟测试表"
                  >
                    <ListChecks className="w-5 h-5 stroke-[2.5]" />
                    <span>生成重点字词选择题 ({selectedZiciWords.length}词)</span>
                  </button>
                </div>
              )}
          </div>
        )}
      </div>

      <KnowledgeMatrixModal
        isOpen={isMatrixModalOpen}
        onClose={() => setIsMatrixModalOpen(false)}
        articles={articles}
        onSelectArticle={(article) => {
          setIsMatrixModalOpen(false);
          handleSelectArticle(article);
        }}
      />
    </>
  );
};

export default WenyanTool;
