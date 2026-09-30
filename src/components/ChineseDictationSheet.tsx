import React, { useState, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Printer,
  Plus,
  Trash2,
  ScrollText,
  FileText,
  Underline,
  Search,
  Sparkles,
  Sliders,
  ChevronRight,
  Eye,
  Check,
} from 'lucide-react';
import {
  PoemEntry,
  PoemLinePair,
  WenyanPassage,
  WenyanSentenceItem,
  POETRY_DATABASE,
  WENYAN_DATABASE,
} from '../data/chineseClassicData';

interface ChineseDictationSheetProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export type ChineseClassicTab = 'poem' | 'wenyan';

export const ChineseDictationSheet: React.FC<ChineseDictationSheetProps> = ({
  onBack,
}) => {
  // 右上角切换：古诗 vs 文言文（简洁无废话）
  const [activeTab, setActiveTab] = useState<ChineseClassicTab>('poem');

  // ================= 1. 古诗状态管理（初始完全空白） =================
  const [poemTitle, setPoemTitle] = useState('中考语文 古诗名句默写');
  const [poems, setPoems] = useState<PoemEntry[]>([]);
  // 当前正在独立小窗口中编辑的古诗索引（避免堆叠在微小方框中）
  const [activePoemIndex, setActivePoemIndex] = useState<number>(0);

  // 古诗库搜索关键词与搜索下拉
  const [poemSearchQuery, setPoemSearchQuery] = useState('');
  const [showPoemSearchResults, setShowPoemSearchResults] = useState(false);

  // 过滤古诗库
  const filteredPoemDb = useMemo(() => {
    const q = poemSearchQuery.trim().toLowerCase();
    if (!q) return POETRY_DATABASE.slice(0, 10);
    return POETRY_DATABASE.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        (p.dynasty && p.dynasty.toLowerCase().includes(q)) ||
        p.pairs.some(
          (pair) =>
            (pair.frontText && pair.frontText.toLowerCase().includes(q)) ||
            (pair.backText && pair.backText.toLowerCase().includes(q))
        )
    );
  }, [poemSearchQuery]);

  // 从古诗库一键选中导入古诗（自动添加朝代、名字、标题与所有句对）
  const handleSelectPoemFromDb = (dbPoem: PoemEntry) => {
    const newPoem: PoemEntry = {
      id: `poem_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      orderNumber: poems.length + 1,
      title: dbPoem.title,
      dynasty: dbPoem.dynasty || '',
      author: dbPoem.author,
      // 默认提供默写填空：前句留字，后句默写挖空（或者对称留空）
      pairs: dbPoem.pairs.map((p, idx) => ({
        id: `pair_${Date.now()}_${idx}`,
        // 奇数题留前句默写后句，偶数题留后句默写前句（形成经典训练格式）
        frontText: idx % 2 === 0 ? p.frontText : '',
        backText: idx % 2 === 0 ? '' : p.backText,
        punctuation: p.punctuation || '。',
      })),
    };

    setPoems((prev) => [...prev, newPoem]);
    setActivePoemIndex(poems.length); // 聚焦到新建的古诗
    setPoemSearchQuery('');
    setShowPoemSearchResults(false);
  };

  // 手动添加一首全新空白古诗
  const handleAddBlankPoem = () => {
    const newPoem: PoemEntry = {
      id: `poem_${Date.now()}`,
      orderNumber: poems.length + 1,
      title: '',
      dynasty: '',
      author: '',
      pairs: [
        { id: `pair_${Date.now()}_1`, frontText: '', backText: '', punctuation: '。' },
        { id: `pair_${Date.now()}_2`, frontText: '', backText: '', punctuation: '。' },
      ],
    };
    setPoems((prev) => [...prev, newPoem]);
    setActivePoemIndex(poems.length);
  };

  // 删除某首诗
  const handleDeletePoem = (index: number) => {
    setPoems((prev) => {
      const next = prev.filter((_, i) => i !== index);
      return next.map((p, idx) => ({ ...p, orderNumber: idx + 1 }));
    });
    if (activePoemIndex >= index && activePoemIndex > 0) {
      setActivePoemIndex((prev) => prev - 1);
    }
  };

  // 给当前诗增加一行句对
  const handleAddPairToActivePoem = () => {
    if (poems.length === 0 || !poems[activePoemIndex]) return;
    setPoems((prev) => {
      const next = [...prev];
      const target = next[activePoemIndex];
      target.pairs.push({
        id: `pair_${Date.now()}_${target.pairs.length}`,
        frontText: '',
        backText: '',
        punctuation: '。',
      });
      return next;
    });
  };

  // 删除当前诗的某一行句对
  const handleDeletePairFromActivePoem = (pairIndex: number) => {
    if (poems.length === 0 || !poems[activePoemIndex]) return;
    setPoems((prev) => {
      const next = [...prev];
      next[activePoemIndex].pairs = next[activePoemIndex].pairs.filter((_, i) => i !== pairIndex);
      return next;
    });
  };

  // 修改当前诗基础属性
  const handleUpdateActivePoem = (field: keyof PoemEntry, val: any) => {
    if (poems.length === 0 || !poems[activePoemIndex]) return;
    setPoems((prev) => {
      const next = [...prev];
      next[activePoemIndex] = { ...next[activePoemIndex], [field]: val };
      return next;
    });
  };

  // 修改当前诗句子对属性
  const handleUpdateActivePair = (
    pairIndex: number,
    field: keyof PoemLinePair,
    val: string
  ) => {
    if (poems.length === 0 || !poems[activePoemIndex]) return;
    setPoems((prev) => {
      const next = [...prev];
      const targetPair = next[activePoemIndex].pairs[pairIndex];
      next[activePoemIndex].pairs[pairIndex] = { ...targetPair, [field]: val };
      return next;
    });
  };

  // ================= 2. 文言文状态管理（初始完全空白） =================
  const [wenyanPassages, setWenyanPassages] = useState<WenyanPassage[]>([]);
  const [activeWenyanIndex, setActiveWenyanIndex] = useState<number>(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 文言文库搜索
  const [wenyanSearchQuery, setWenyanSearchQuery] = useState('');
  const [showWenyanSearchResults, setShowWenyanSearchResults] = useState(false);

  // 过滤文言文库
  const filteredWenyanDb = useMemo(() => {
    const q = wenyanSearchQuery.trim().toLowerCase();
    if (!q) return WENYAN_DATABASE.slice(0, 10);
    return WENYAN_DATABASE.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        (w.author && w.author.toLowerCase().includes(q)) ||
        (w.dynasty && w.dynasty.toLowerCase().includes(q)) ||
        w.content.toLowerCase().includes(q)
    );
  }, [wenyanSearchQuery]);

  // 从文言文库导入（自动填充朝代、作者、标题、全文及分句）
  const handleSelectWenyanFromDb = (dbWenyan: WenyanPassage) => {
    // 制作挖空文本：将部分句子自动替换为下划线，或者使用原有全文
    const newPassage: WenyanPassage = {
      id: `wenyan_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      title: dbWenyan.title,
      dynasty: dbWenyan.dynasty || '',
      author: dbWenyan.author || '',
      content: dbWenyan.content,
      customLineHeight: 3.2,
      sentenceList: dbWenyan.sentenceList ? JSON.parse(JSON.stringify(dbWenyan.sentenceList)) : [],
    };

    setWenyanPassages((prev) => [...prev, newPassage]);
    setActiveWenyanIndex(wenyanPassages.length);
    setWenyanSearchQuery('');
    setShowWenyanSearchResults(false);
  };

  // 手动添加一篇空白文言文
  const handleAddBlankWenyan = () => {
    const newPassage: WenyanPassage = {
      id: `wenyan_${Date.now()}`,
      title: '',
      dynasty: '',
      author: '',
      content: '',
      customLineHeight: 3.2,
      sentenceList: [],
    };
    setWenyanPassages((prev) => [...prev, newPassage]);
    setActiveWenyanIndex(wenyanPassages.length);
  };

  // 当前激活的文言文
  const currentWenyan = wenyanPassages[activeWenyanIndex] || null;

  // 更新当前文言文字段
  const handleUpdateCurrentWenyan = (field: keyof WenyanPassage, val: any) => {
    if (!currentWenyan) return;
    setWenyanPassages((prev) => {
      const next = [...prev];
      next[activeWenyanIndex] = { ...next[activeWenyanIndex], [field]: val };
      return next;
    });
  };

  // 删除当前文言文篇目
  const handleDeleteCurrentWenyan = () => {
    setWenyanPassages((prev) => prev.filter((_, i) => i !== activeWenyanIndex));
    if (activeWenyanIndex > 0) {
      setActiveWenyanIndex((prev) => prev - 1);
    }
  };

  // 单独删除文言文的某一分句（前句或后句）
  const handleDeleteWenyanSentencePart = (
    sentenceIndex: number,
    part: 'front' | 'back' | 'all'
  ) => {
    if (!currentWenyan || !currentWenyan.sentenceList) return;
    setWenyanPassages((prev) => {
      const next = [...prev];
      const target = next[activeWenyanIndex];
      if (!target.sentenceList) return next;

      if (part === 'all') {
        target.sentenceList = target.sentenceList.filter((_, i) => i !== sentenceIndex);
      } else if (part === 'front') {
        target.sentenceList[sentenceIndex].frontText = '';
        target.sentenceList[sentenceIndex].isBlankFront = true;
      } else if (part === 'back') {
        target.sentenceList[sentenceIndex].backText = '';
        target.sentenceList[sentenceIndex].isBlankBack = true;
      }

      // 同步刷新 content 预览文本
      target.content = target.sentenceList
        .map((s) => {
          const f = s.isBlankFront || !s.frontText ? '________' : s.frontText;
          const b = s.isBlankBack || !s.backText ? '________' : s.backText;
          return `${f}，${b}${s.punctuation || '。'}`;
        })
        .join('');

      return next;
    });
  };

  // 快捷插入下划线挖空标记
  const handleInsertUnderline = (len: number = 8) => {
    const textarea = textareaRef.current;
    if (!textarea || !currentWenyan) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = currentWenyan.content;
    const underlineStr = '________';
    const updated = current.substring(0, start) + underlineStr + current.substring(end);
    handleUpdateCurrentWenyan('content', updated);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + underlineStr.length, start + underlineStr.length);
    }, 0);
  };

  // 将选中选区一键转化为下划线挖空
  const handleWrapSelectionAsUnderline = () => {
    const textarea = textareaRef.current;
    if (!textarea || !currentWenyan) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = currentWenyan.content;
    const selected = current.substring(start, end);
    const underlineStr = selected ? '_'.repeat(Math.max(selected.length * 2, 6)) : '________';
    const updated = current.substring(0, start) + underlineStr + current.substring(end);
    handleUpdateCurrentWenyan('content', updated);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + underlineStr.length, start + underlineStr.length);
    }, 0);
  };

  // 打印功能
  const handlePrint = () => {
    window.print();
  };

  // 动态计算字符数并生成加粗对齐下划线
  const renderPoemUnderline = (targetLengthText?: string, defaultChars: number = 5) => {
    const clean = targetLengthText?.replace(/[\s\p{P}]/gu, '') || '';
    const charCount = clean.length > 0 ? clean.length : defaultChars;
    const pxWidth = Math.max(130, Math.min(270, charCount * 28 + 20));
    return (
      <span
        style={{ width: `${pxWidth}px` }}
        className="inline-block border-b-2 border-black h-5 align-middle mx-1 font-bold"
      />
    );
  };

  // 渲染文言文正文中的挖空下划线（图二格式，全文字号加粗放大）
  const renderWenyanFormattedText = (rawContent: string, lineHeight: number = 3.2) => {
    const lines = rawContent.split('\n');

    return lines.map((line, lineIdx) => {
      if (!line.trim()) return <div key={lineIdx} className="h-4" />;
      const parts = line.split(/(_{2,})/g);

      return (
        <p
          key={lineIdx}
          style={{ lineHeight: `${lineHeight}rem` }}
          className="text-lg sm:text-xl font-bold tracking-wide text-justify indent-10 font-serif text-black"
        >
          {parts.map((part, pIdx) => {
            if (part.startsWith('__')) {
              const underlineLength = Math.max(110, Math.min(240, part.length * 16));
              return (
                <span
                  key={pIdx}
                  style={{ minWidth: `${underlineLength}px` }}
                  className="inline-block border-b-2 border-black align-baseline mx-1.5 h-6 font-bold"
                />
              );
            }
            return <span key={pIdx} className="font-bold">{part}</span>;
          })}
        </p>
      );
    });
  };

  // 古诗双栏排版：左栏前一半，右栏后一半
  const halfLength = Math.ceil(poems.length / 2);
  const leftColumnPoems = poems.slice(0, halfLength);
  const rightColumnPoems = poems.slice(halfLength);

  return (
    <div className="max-w-6xl w-full mx-auto px-2 sm:px-4 lg:px-6 py-4 flex-1 flex flex-col space-y-5 font-serif select-none">
      {/* 1. 顶栏：返回按钮 + 标题 + 右上角古诗/文言文模式切换（干净干练，无废话） */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E2D8C8] shadow-xs gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] text-[#4A3B2C] border border-[#DDD0BC] transition-colors cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-bold"
            title="返回默写中心"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#8C2E22] text-white flex items-center justify-center shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1E1B18] tracking-tight">
                语文默写表
              </h1>
            </div>
          </div>
        </div>

        {/* 右上角模式切换器：古诗 vs 文言文（精简名称，无多余冗词） */}
        <div className="flex items-center bg-[#EAE0CE] p-1.5 rounded-xl shadow-inner self-end sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('poem')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm sm:text-base font-bold transition-all cursor-pointer ${
              activeTab === 'poem'
                ? 'bg-[#8C2E22] text-white shadow-xs'
                : 'text-[#695C4C] hover:text-black'
            }`}
          >
            <ScrollText className="w-4 h-4" />
            <span>古诗</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('wenyan')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm sm:text-base font-bold transition-all cursor-pointer ${
              activeTab === 'wenyan'
                ? 'bg-[#2B4C7E] text-white shadow-xs'
                : 'text-[#695C4C] hover:text-black'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>文言文</span>
          </button>
        </div>
      </div>

      {/* ================= 2. 古诗模式 ================= */}
      {activeTab === 'poem' && (
        <div className="space-y-5">
          {/* 编辑区域 */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-5">
            {/* 顶栏：搜索古诗库 + 快速选择 */}
            <div className="relative">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={poemSearchQuery}
                    onFocus={() => setShowPoemSearchResults(true)}
                    onChange={(e) => {
                      setPoemSearchQuery(e.target.value);
                      setShowPoemSearchResults(true);
                    }}
                    placeholder="搜索并选用古诗（输入诗名、作者、朝代或诗句，如：观沧海、李白、望岳...）"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD0BC] font-bold text-sm bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddBlankPoem}
                  className="px-4 py-2.5 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>添加新诗</span>
                </button>
              </div>

              {/* 搜索结果下拉浮层 */}
              {showPoemSearchResults && (
                <div className="absolute z-20 left-0 right-0 mt-2 bg-white rounded-2xl border border-[#D8CEBE] shadow-xl p-3 max-h-72 overflow-y-auto space-y-1 font-sans">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFE8DD] text-xs font-bold text-[#736353]">
                    <span>古诗名篇知识库（点击一键载入诗名、朝代、作者与诗句）</span>
                    <button
                      type="button"
                      onClick={() => setShowPoemSearchResults(false)}
                      className="text-neutral-400 hover:text-black cursor-pointer text-xs"
                    >
                      关闭
                    </button>
                  </div>
                  {filteredPoemDb.length === 0 ? (
                    <div className="py-4 text-center text-xs text-neutral-400 font-bold">
                      未找到相关古诗，可直接点击右上角“添加新诗”自行录入
                    </div>
                  ) : (
                    filteredPoemDb.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => handleSelectPoemFromDb(p)}
                        className="p-2.5 rounded-xl hover:bg-[#FAF6EC] cursor-pointer transition-all flex items-center justify-between text-xs sm:text-sm border border-transparent hover:border-[#DDD0BC]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#8C2E22]">{p.title}</span>
                          {p.dynasty && (
                            <span className="text-xs px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 font-bold">
                              {p.dynasty}
                            </span>
                          )}
                          <span className="text-neutral-700 font-bold">{p.author}</span>
                        </div>
                        <span className="text-xs text-neutral-400 truncate max-w-[200px]">
                          {p.pairs[0]?.frontText}，{p.pairs[0]?.backText}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* 大标题与诗歌切换控制条（右侧放独立诗歌按钮，消除括号废话） */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFE8DD] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#3B2F23]">试卷大标题:</span>
                <input
                  type="text"
                  value={poemTitle}
                  onChange={(e) => setPoemTitle(e.target.value)}
                  placeholder="请输入大标题"
                  className="px-3 py-1.5 rounded-xl border border-[#DDD0BC] font-bold text-sm text-black bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-black w-72"
                />
              </div>

              {/* 独立小窗口切换按钮条（点击不同按钮控制不同诗歌，不再堆叠） */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {poems.map((poem, pIdx) => (
                  <button
                    key={poem.id}
                    type="button"
                    onClick={() => setActivePoemIndex(pIdx)}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      activePoemIndex === pIdx
                        ? 'bg-[#8C2E22] text-white shadow-xs'
                        : 'bg-[#FAF6EC] text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                    }`}
                  >
                    <span>{pIdx + 1}.</span>
                    <span className="truncate max-w-[90px]">
                      {poem.title || '新诗'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 单独一个大页面小窗口：编辑当前选中的一首诗（不堆叠，宽敞大方） */}
            {poems.length > 0 && poems[activePoemIndex] ? (
              <div className="p-5 sm:p-6 rounded-2xl border-2 border-[#DDD0BC] bg-[#FAF8F3] space-y-5 shadow-xs">
                {/* 诗名、朝代、作者 */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EADCC8] pb-3">
                  <div className="flex items-center gap-3 flex-wrap flex-1">
                    <span className="font-bold text-base text-[#8C2E22]">
                      第 {activePoemIndex + 1} 首诗
                    </span>
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-bold text-[#5A4B3C]">诗名:</label>
                      <input
                        type="text"
                        value={poems[activePoemIndex].title}
                        onChange={(e) => handleUpdateActivePoem('title', e.target.value)}
                        placeholder="如：观沧海"
                        className="px-3 py-1.5 rounded-xl border border-[#DDD0BC] text-sm font-bold bg-white w-44"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-bold text-[#5A4B3C]">朝代:</label>
                      <input
                        type="text"
                        value={poems[activePoemIndex].dynasty || ''}
                        onChange={(e) => handleUpdateActivePoem('dynasty', e.target.value)}
                        placeholder="如：汉"
                        className="px-3 py-1.5 rounded-xl border border-[#DDD0BC] text-sm font-bold bg-white w-28"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-bold text-[#5A4B3C]">作者:</label>
                      <input
                        type="text"
                        value={poems[activePoemIndex].author}
                        onChange={(e) => handleUpdateActivePoem('author', e.target.value)}
                        placeholder="如：曹操"
                        className="px-3 py-1.5 rounded-xl border border-[#DDD0BC] text-sm font-bold bg-white w-32"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAddPairToActivePoem}
                      className="px-3.5 py-1.5 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>加一题句对</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePoem(activePoemIndex)}
                      className="p-1.5 rounded-xl text-neutral-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="删除这首诗"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 句对输入列表（每题前后句单独清晰输入与单独删除） */}
                <div className="space-y-3">
                  {poems[activePoemIndex].pairs.map((pair, pairIdx) => (
                    <div
                      key={pair.id}
                      className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E3D7C5] shadow-2xs"
                    >
                      <span className="font-bold text-sm text-[#7A6B5B] w-8 text-center shrink-0">
                        ({pairIdx + 1})
                      </span>

                      {/* 前句输入 */}
                      <div className="flex-1">
                        <input
                          type="text"
                          value={pair.frontText || ''}
                          onChange={(e) =>
                            handleUpdateActivePair(pairIdx, 'frontText', e.target.value)
                          }
                          placeholder="前句（留空则生成对应长度下划线）"
                          className="w-full px-3 py-2 rounded-lg border border-[#DDD0BC] font-bold text-sm sm:text-base text-black focus:outline-none focus:border-black"
                        />
                      </div>

                      <span className="text-lg font-bold text-[#8C7A68]">，</span>

                      {/* 后句输入 */}
                      <div className="flex-1">
                        <input
                          type="text"
                          value={pair.backText || ''}
                          onChange={(e) =>
                            handleUpdateActivePair(pairIdx, 'backText', e.target.value)
                          }
                          placeholder="后句（留空则生成对应长度下划线）"
                          className="w-full px-3 py-2 rounded-lg border border-[#DDD0BC] font-bold text-sm sm:text-base text-black focus:outline-none focus:border-black"
                        />
                      </div>

                      {/* 单独小题删除按钮 */}
                      <button
                        type="button"
                        onClick={() => handleDeletePairFromActivePoem(pairIdx)}
                        className="p-1.5 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                        title="单独删除此题"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-12 border-2 border-dashed border-[#DDD0BC] rounded-2xl text-center space-y-3 bg-[#FAF8F4]">
                <p className="text-base sm:text-lg font-bold text-[#554738]">
                  当前默写表为空白
                </p>
                <p className="text-xs sm:text-sm text-[#887867]">
                  请在上方搜索框选用古诗（自动载入朝代作者与题目），或点击“添加新诗”自行录入。
                </p>
              </div>
            )}

            {/* 底部动作栏 */}
            <div className="pt-2 border-t border-[#EFE8DD] flex items-center justify-between">
              <span className="text-xs font-bold text-[#7A6D5E]">
                双栏分立排版，加粗大字号，对称下划线
              </span>
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>打印试卷</span>
              </button>
            </div>
          </div>

          {/* 图一标准生成预览（双栏分立 A4 试卷，字体全加粗放大） */}
          <div className="bg-[#EBE7DF] p-4 sm:p-8 rounded-2xl border border-[#D8CEBF] flex flex-col items-center">
            <div className="bg-white text-black border-2 border-black p-8 sm:p-12 w-full max-w-[900px] min-h-[1180px] flex flex-col justify-between shadow-2xl">
              <div>
                {/* 顶栏主标题 */}
                <h2 className="text-center font-bold text-2xl sm:text-3xl tracking-widest text-black pb-1">
                  {poemTitle || '中考语文 古诗文名句默写'}
                </h2>
                <div className="text-center font-bold text-lg sm:text-xl text-black pb-6 border-b-2 border-black">
                  直接型默写训练
                </div>

                {poems.length === 0 ? (
                  <div className="py-24 text-center text-neutral-400 font-bold text-lg">
                    （空白默写试卷，请在上方添加或搜索选择古诗）
                  </div>
                ) : (
                  /* 图一左右分栏排版 */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-6 text-black">
                    {/* 左栏 */}
                    <div className="space-y-5 pr-0 md:pr-4 border-b md:border-b-0 md:border-r-2 border-neutral-300 pb-4 md:pb-0">
                      {leftColumnPoems.map((poem) => (
                        <div key={poem.id} className="space-y-2">
                          {/* 序号、诗名、朝代与作者（加粗放大） */}
                          <div className="font-bold text-base sm:text-lg tracking-wide">
                            <span>{poem.orderNumber}. </span>
                            <span>{poem.title} </span>
                            {poem.dynasty && (
                              <span className="text-sm text-neutral-800 font-bold">
                                【{poem.dynasty}】
                              </span>
                            )}
                            <span className="font-bold">{poem.author}</span>
                          </div>

                          {/* 题目小题列表 */}
                          <div className="space-y-2 pl-2">
                            {poem.pairs.map((pair, pIdx) => {
                              const hasFront = Boolean(pair.frontText?.trim());
                              const hasBack = Boolean(pair.backText?.trim());

                              return (
                                <div
                                  key={pair.id}
                                  className="flex items-center flex-wrap leading-relaxed text-base sm:text-lg font-bold"
                                >
                                  <span className="font-mono mr-1">({pIdx + 1})</span>

                                  {hasFront ? (
                                    <span className="font-bold">{pair.frontText}</span>
                                  ) : (
                                    renderPoemUnderline(pair.backText, 5)
                                  )}

                                  <span className="mx-0.5 font-bold">，</span>

                                  {hasBack ? (
                                    <span className="font-bold">{pair.backText}</span>
                                  ) : (
                                    renderPoemUnderline(pair.frontText, 5)
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 右栏 */}
                    <div className="space-y-5 pl-0 md:pl-2">
                      {rightColumnPoems.map((poem) => (
                        <div key={poem.id} className="space-y-2">
                          <div className="font-bold text-base sm:text-lg tracking-wide">
                            <span>{poem.orderNumber}. </span>
                            <span>{poem.title} </span>
                            {poem.dynasty && (
                              <span className="text-sm text-neutral-800 font-bold">
                                【{poem.dynasty}】
                              </span>
                            )}
                            <span className="font-bold">{poem.author}</span>
                          </div>

                          <div className="space-y-2 pl-2">
                            {poem.pairs.map((pair, pIdx) => {
                              const hasFront = Boolean(pair.frontText?.trim());
                              const hasBack = Boolean(pair.backText?.trim());

                              return (
                                <div
                                  key={pair.id}
                                  className="flex items-center flex-wrap leading-relaxed text-base sm:text-lg font-bold"
                                >
                                  <span className="font-mono mr-1">({pIdx + 1})</span>

                                  {hasFront ? (
                                    <span className="font-bold">{pair.frontText}</span>
                                  ) : (
                                    renderPoemUnderline(pair.backText, 5)
                                  )}

                                  <span className="mx-0.5 font-bold">，</span>

                                  {hasBack ? (
                                    <span className="font-bold">{pair.backText}</span>
                                  ) : (
                                    renderPoemUnderline(pair.frontText, 5)
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 试卷底部页码 */}
              <div className="text-center font-serif text-sm font-bold text-neutral-600 pt-8">
                第 1 页，共 1 页
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 3. 文言文模式 ================= */}
      {activeTab === 'wenyan' && (
        <div className="space-y-5">
          {/* 编辑区域 */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs space-y-5">
            {/* 顶栏：文言文搜索与选用 */}
            <div className="relative">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={wenyanSearchQuery}
                    onFocus={() => setShowWenyanSearchResults(true)}
                    onChange={(e) => {
                      setWenyanSearchQuery(e.target.value);
                      setShowWenyanSearchResults(true);
                    }}
                    placeholder="搜索文言文名篇（输入篇名、作者、朝代或正文，如：三峡、陋室铭、爱莲说、岳阳楼记...）"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD0BC] font-bold text-sm bg-[#FAF9F5] focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddBlankWenyan}
                  className="px-4 py-2.5 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>新建空白文言文</span>
                </button>
              </div>

              {/* 搜索结果浮层 */}
              {showWenyanSearchResults && (
                <div className="absolute z-20 left-0 right-0 mt-2 bg-white rounded-2xl border border-[#D8CEBE] shadow-xl p-3 max-h-72 overflow-y-auto space-y-1 font-sans">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFE8DD] text-xs font-bold text-[#736353]">
                    <span>文言文必背名篇知识库（点击一键载入篇名、朝代、作者与分句）</span>
                    <button
                      type="button"
                      onClick={() => setShowWenyanSearchResults(false)}
                      className="text-neutral-400 hover:text-black cursor-pointer text-xs"
                    >
                      关闭
                    </button>
                  </div>
                  {filteredWenyanDb.length === 0 ? (
                    <div className="py-4 text-center text-xs text-neutral-400 font-bold">
                      未找到相关文言文，可点击右上角“新建空白文言文”自行编辑
                    </div>
                  ) : (
                    filteredWenyanDb.map((w) => (
                      <div
                        key={w.id}
                        onClick={() => handleSelectWenyanFromDb(w)}
                        className="p-2.5 rounded-xl hover:bg-[#FAF6EC] cursor-pointer transition-all flex items-center justify-between text-xs sm:text-sm border border-transparent hover:border-[#DDD0BC]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#2B4C7E]">{w.title}</span>
                          {w.dynasty && (
                            <span className="text-xs px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 font-bold">
                              {w.dynasty}
                            </span>
                          )}
                          <span className="text-neutral-700 font-bold">{w.author}</span>
                        </div>
                        <span className="text-xs text-neutral-400 truncate max-w-[240px]">
                          {w.content.slice(0, 30)}...
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* 文言文切换标签条（右侧放独立篇目按钮，消灭括号文字） */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFE8DD] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-bold text-[#1E1A16]">
                  文言文
                </span>
              </div>

              {/* 篇目按钮组 */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {wenyanPassages.map((passage, wIdx) => (
                  <button
                    key={passage.id}
                    type="button"
                    onClick={() => setActiveWenyanIndex(wIdx)}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      activeWenyanIndex === wIdx
                        ? 'bg-[#2B4C7E] text-white shadow-xs'
                        : 'bg-[#FAF6EC] text-[#55473A] hover:bg-[#F0E6D6] border border-[#DDD0BC]'
                    }`}
                  >
                    <span>{wIdx + 1}.</span>
                    <span className="truncate max-w-[90px]">
                      {passage.title || '新篇'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 当前文言文独立编辑窗口 */}
            {currentWenyan ? (
              <div className="space-y-5">
                {/* 篇名、朝代与作者设置 */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-[#FAF8F3] p-4 rounded-xl border border-[#DDD0BC]">
                  <div>
                    <label className="block text-xs font-bold text-[#4A3E31] mb-1">
                      篇名
                    </label>
                    <input
                      type="text"
                      value={currentWenyan.title}
                      onChange={(e) => handleUpdateCurrentWenyan('title', e.target.value)}
                      placeholder="如：三峡"
                      className="w-full px-3 py-2 rounded-xl border border-[#DDD0BC] font-bold text-sm sm:text-base bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4A3E31] mb-1">
                      朝代
                    </label>
                    <input
                      type="text"
                      value={currentWenyan.dynasty || ''}
                      onChange={(e) => handleUpdateCurrentWenyan('dynasty', e.target.value)}
                      placeholder="如：南北朝"
                      className="w-full px-3 py-2 rounded-xl border border-[#DDD0BC] font-bold text-sm sm:text-base bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4A3E31] mb-1">
                      作者
                    </label>
                    <input
                      type="text"
                      value={currentWenyan.author || ''}
                      onChange={(e) => handleUpdateCurrentWenyan('author', e.target.value)}
                      placeholder="如：郦道元"
                      className="w-full px-3 py-2 rounded-xl border border-[#DDD0BC] font-bold text-sm sm:text-base bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  {/* 自定义行高 */}
                  <div>
                    <label className="block text-xs font-bold text-[#4A3E31] mb-1">
                      自定义行距 ({currentWenyan.customLineHeight || 3.2} rem)
                    </label>
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="range"
                        min="2.2"
                        max="4.5"
                        step="0.2"
                        value={currentWenyan.customLineHeight || 3.2}
                        onChange={(e) =>
                          handleUpdateCurrentWenyan('customLineHeight', parseFloat(e.target.value))
                        }
                        className="w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* 句对单独删除控制区域（前句后句都要删除，不要整段删除） */}
                {currentWenyan.sentenceList && currentWenyan.sentenceList.length > 0 && (
                  <div className="space-y-2 bg-[#FAF8F3] p-4 rounded-xl border border-[#DDD0BC]">
                    <div className="flex items-center justify-between pb-2 border-b border-[#EAE0D0]">
                      <span className="text-sm font-bold text-[#3A2F24]">
                        分句单独管理（支持单句挖空或单独删除前句/后句）
                      </span>
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {currentWenyan.sentenceList.map((st, sIdx) => (
                        <div
                          key={st.id || sIdx}
                          className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-white border border-[#E3D7C5] text-sm font-bold"
                        >
                          <div className="flex items-center gap-2 flex-1 flex-wrap">
                            <span className="text-xs text-neutral-400 font-mono w-6 text-center">
                              {sIdx + 1}.
                            </span>

                            {/* 前句 */}
                            <span
                              className={`px-2 py-0.5 rounded ${
                                st.isBlankFront ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'text-black'
                              }`}
                            >
                              {st.isBlankFront ? '【前句挖空 ________】' : st.frontText || '（前句已删）'}
                            </span>

                            <span className="text-neutral-400">，</span>

                            {/* 后句 */}
                            <span
                              className={`px-2 py-0.5 rounded ${
                                st.isBlankBack ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'text-black'
                              }`}
                            >
                              {st.isBlankBack ? '【后句挖空 ________】' : st.backText || '（后句已删）'}
                            </span>
                            <span>{st.punctuation || '。'}</span>
                          </div>

                          {/* 单独前句/后句/整句删除按钮 */}
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDeleteWenyanSentencePart(sIdx, 'front')}
                              className="px-2 py-1 rounded bg-[#F8F1E9] hover:bg-[#EDE0D0] text-xs font-bold text-[#6D4C2B] cursor-pointer"
                              title="删除前句（转为填空横线）"
                            >
                              删前句
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteWenyanSentencePart(sIdx, 'back')}
                              className="px-2 py-1 rounded bg-[#F8F1E9] hover:bg-[#EDE0D0] text-xs font-bold text-[#6D4C2B] cursor-pointer"
                              title="删除后句（转为填空横线）"
                            >
                              删后句
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteWenyanSentencePart(sIdx, 'all')}
                              className="p-1 rounded text-neutral-300 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                              title="整句移除"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 全文模拟自由编辑大方框 */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="block text-sm font-bold text-[#4A3E31]">
                      文言文全文文本编辑（支持自由编辑，连续下划线 <code className="bg-neutral-100 px-1 py-0.5 rounded text-black font-sans font-bold">________</code> 即为填空横线）
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleWrapSelectionAsUnderline}
                        className="px-3 py-1.5 rounded-xl bg-[#FAF1F0] hover:bg-[#F5E4E2] text-[#8C2E22] border border-[#ECCDC7] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                      >
                        <Underline className="w-3.5 h-3.5" />
                        <span>选区转为填空下划线</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInsertUnderline(8)}
                        className="px-3 py-1.5 rounded-xl bg-[#F0F5FA] hover:bg-[#E2EDF7] text-[#1D3A63] border border-[#BFDBFE] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>插入下划线 (________)</span>
                      </button>
                    </div>
                  </div>

                  <textarea
                    ref={textareaRef}
                    value={currentWenyan.content}
                    onChange={(e) => handleUpdateCurrentWenyan('content', e.target.value)}
                    rows={10}
                    placeholder="请输入文言文正文，需要挖空的地方输入 ________ 或选中文字点击上方“选区转为填空下划线”"
                    className="w-full p-4 rounded-xl border border-[#DDD0BC] font-serif text-base sm:text-lg font-bold leading-relaxed text-black bg-[#FFFEFC] focus:bg-white focus:outline-none focus:border-black resize-y shadow-2xs"
                  />
                </div>

                {/* 底部动作栏 */}
                <div className="pt-2 border-t border-[#EFE8DD] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleDeleteCurrentWenyan}
                    className="px-3 py-1.5 text-neutral-400 hover:text-rose-600 font-bold text-xs cursor-pointer"
                  >
                    删除本篇文言文
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="px-4 py-2 rounded-xl bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Printer className="w-4 h-4" />
                    <span>打印试卷</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 border-2 border-dashed border-[#DDD0BC] rounded-2xl text-center space-y-3 bg-[#FAF8F4]">
                <p className="text-base sm:text-lg font-bold text-[#554738]">
                  当前文言文为空白
                </p>
                <p className="text-xs sm:text-sm text-[#887867]">
                  请在上方搜索框选用文言文（如三峡、陋室铭、爱莲说），或点击“新建空白文言文”自行编写。
                </p>
              </div>
            )}
          </div>

          {/* 图二标准生成预览（居中篇名与朝代作者，加粗放大） */}
          <div className="bg-[#EBE7DF] p-4 sm:p-8 rounded-2xl border border-[#D8CEBF] flex flex-col items-center">
            <div className="bg-white text-black border-2 border-black p-8 sm:p-14 w-full max-w-[850px] min-h-[1180px] flex flex-col justify-between shadow-2xl">
              {currentWenyan ? (
                <div className="space-y-8">
                  {/* 篇名居中（图二格式） */}
                  <div className="text-center space-y-3 pt-4">
                    <h2 className="text-2xl sm:text-4xl font-bold tracking-widest text-black">
                      {currentWenyan.title || '文言文名篇'}
                    </h2>

                    {/* 【朝代】 作者 居中 */}
                    <div className="text-center text-lg sm:text-xl font-bold tracking-wider text-black flex items-center justify-center gap-2">
                      <span>【</span>
                      {currentWenyan.dynasty ? (
                        <span>{currentWenyan.dynasty}</span>
                      ) : (
                        <span className="inline-block border-b-2 border-black w-24 h-4" />
                      )}
                      <span>】</span>

                      {currentWenyan.author ? (
                        <span className="ml-1">{currentWenyan.author}</span>
                      ) : (
                        <span className="inline-block border-b-2 border-black w-28 h-4 ml-1" />
                      )}
                    </div>
                  </div>

                  {/* 文言文正文挖空渲染区域 */}
                  <div className="space-y-4 pt-2">
                    {renderWenyanFormattedText(
                      currentWenyan.content,
                      currentWenyan.customLineHeight || 3.2
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-24 text-center text-neutral-400 font-bold text-lg">
                  （空白文言文试卷，请在上方添加或搜索选择篇目）
                </div>
              )}

              {/* 试卷底部页码 */}
              <div className="text-center font-serif text-sm font-bold text-neutral-600 pt-12">
                第 1 页，共 1 页
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChineseDictationSheet;
