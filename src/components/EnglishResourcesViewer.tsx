import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Upload,
  Video,
  FileText,
  BookOpen,
  Play,
  Pause,
  Volume2,
  Trash2,
  HardDrive,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Check,
  Headphones,
  Mic,
  Globe,
  Landmark,
  FileAudio,
  HelpCircle,
  ExternalLink,
  Languages,
} from 'lucide-react';
import {
  EnglishResourceCategory,
  EnglishResourceItem,
  UnitWordItem,
  UnitTextContent,
  UNIT_INFOS,
  DEFAULT_UNIT_WORDS,
  DEFAULT_UNIT_TEXTS,
  UNIT_FULL_CHAPTERS,
  CHAPTER_METAS,
  EnglishChapterType,
  extractUnitNumberFromTitle,
  detectCategoryFromFileName,
} from '../data/englishResourcesData';
import { RainbowVideoPlayer } from './RainbowVideoPlayer';
import { InstantTranslator } from './InstantTranslator';
import {
  saveLastDirectoryHandle,
  getLastDirectoryHandle,
  verifyHandlePermission,
  clearLastDirectoryHandle,
} from '../utils/localFileStorage';
import {
  unlockAudioContext,
  getAvailableVoices,
  universalSpeak,
  calculateWordPauseMs,
  stopAllSpeech,
  stopSpeechKeepAlive,
} from '../utils/speechHelper';

interface EnglishResourcesViewerProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

const STORAGE_KEY = 'learning_english_local_resources_v5';

export const EnglishResourcesViewer: React.FC<EnglishResourcesViewerProps> = ({
  onBack,
  deviceMode = 'desktop',
}) => {
  // 是否打开秒级中英双向翻译浮层
  const [showTranslatorModal, setShowTranslatorModal] = useState<boolean>(false);

  // 章节分类：单词、课文精读、听力训练、口语表达、文化聚焦、跨学科拓展、阳光学评
  const [activeTab, setActiveTab] = useState<EnglishResourceCategory>('words');

  // 当前选中的单元（默认 Unit 1）
  const [selectedUnit, setSelectedUnit] = useState<number>(1);

  // 进入单元直接展示第一个单词超大卡片（索引 0）
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(0);

  // 听力小测验答题状态
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<string, boolean>>({});

  // 本地导入的多媒体文件索引
  const [resources, setResources] = useState<EnglishResourceItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((item: EnglishResourceItem) => ({
            ...item,
            mediaUrl: undefined,
          }));
        }
      }
    } catch {
      // ignore
    }
    return [];
  });

  // 单元单词数据表（完整 Unit 1 ~ Unit 8 核心词汇库）
  const [unitWordsMap] = useState<Record<number, UnitWordItem[]>>(DEFAULT_UNIT_WORDS);

  // 单元课文文段数据表（完整双语精读文段）
  const [unitTextsMap] = useState<Record<number, UnitTextContent>>(DEFAULT_UNIT_TEXTS);

  // 内存中临时保存的文件对象映射：fileName -> File
  const memoryIndexRef = useRef<Map<string, { file: File; objectUrl?: string }>>(new Map());
  const dirHandleRef = useRef<FileSystemDirectoryHandle | null>(null);

  // 当前正在播放的视频对象
  const [activeVideoItem, setActiveVideoItem] = useState<{
    id: string;
    title: string;
    url: string;
  } | null>(null);

  // 批量导入视觉反馈组件状态
  const [importProgress, setImportProgress] = useState<{
    isOpen: boolean;
    total: number;
    current: number;
    percent: number;
    wordCount: number;
    textCount: number;
    sunshineCount: number;
    statusText: string;
    isCompleted: boolean;
  }>({
    isOpen: false,
    total: 0,
    current: 0,
    percent: 0,
    wordCount: 0,
    textCount: 0,
    sunshineCount: 0,
    statusText: '',
    isCompleted: false,
  });

  // 朗读与语速控制：
  // 按照需求：显示 1.0x，但实际物理语速比原来的 1.0 更快一点（提升约 18%），停顿时间也随之加快（由 ~2.7s 提速为 ~1.8s，短语 ~2.2s）
  const [isPlayingAutoWords, setIsPlayingAutoWords] = useState<boolean>(false);
  const [isSpeakingCurrent, setIsSpeakingCurrent] = useState<boolean>(false);
  const [repeatPhase, setRepeatPhase] = useState<'idle' | 'round1' | 'pause1' | 'round2' | 'pause2'>('idle');
  const [readSpeed, setReadSpeed] = useState<number>(1.0);
  const readSpeedRef = useRef<number>(1.0);

  // 允许在播放中途改变语速，当前正在朗读的不中断不变，下一个词/下一段自动以新语速生效
  const handleSpeedChange = useCallback((newSpeed: number) => {
    setReadSpeed(newSpeed);
    readSpeedRef.current = newSpeed;
  }, []);
  const autoPlayCancelRef = useRef<boolean>(false);
  // 全局播放会话令牌（递增计数），用于彻底阻断切单元、切词或停止时的旧循环与跨单元打架
  const playbackSessionRef = useRef<number>(0);

  // 课文朗读状态与口语全篇朗读状态
  const [isPlayingTextAudio, setIsPlayingTextAudio] = useState<boolean>(false);
  const [currentReadingParagraph, setCurrentReadingParagraph] = useState<number>(-1);
  const [isPlayingSpeakingAudio, setIsPlayingSpeakingAudio] = useState<boolean>(false);
  const [currentSpeakingDialogueIndex, setCurrentSpeakingDialogueIndex] = useState<number>(-1);

  // 中英文字号独立调节：默认 2 档（大号），支持 1(标准) / 2(大号) / 3(特大) / 4(超大)
  const [enFontSizeLevel, setEnFontSizeLevel] = useState<number>(2);
  const [cnFontSizeLevel, setCnFontSizeLevel] = useState<number>(2);

  // 获取英文动态字号样式类
  const getEnFontSizeClass = useCallback((variant: 'card' | 'reading' | 'dialogue' = 'reading'): string => {
    if (variant === 'card') {
      switch (enFontSizeLevel) {
        case 1: return 'text-2xl sm:text-3xl md:text-4xl';
        case 2: return 'text-3xl sm:text-4xl md:text-5xl';
        case 3: return 'text-4xl sm:text-5xl md:text-6xl';
        case 4: return 'text-5xl sm:text-6xl md:text-7xl';
        default: return 'text-3xl sm:text-4xl md:text-5xl';
      }
    }
    if (variant === 'reading') {
      switch (enFontSizeLevel) {
        case 1: return 'text-base sm:text-lg leading-relaxed';
        case 2: return 'text-lg sm:text-xl leading-relaxed';
        case 3: return 'text-xl sm:text-2xl leading-relaxed';
        case 4: return 'text-2xl sm:text-3xl leading-relaxed';
        default: return 'text-lg sm:text-xl leading-relaxed';
      }
    }
    switch (enFontSizeLevel) {
      case 1: return 'text-sm sm:text-base leading-relaxed';
      case 2: return 'text-base sm:text-lg leading-relaxed';
      case 3: return 'text-lg sm:text-xl leading-relaxed';
      case 4: return 'text-xl sm:text-2xl leading-relaxed';
      default: return 'text-base sm:text-lg leading-relaxed';
    }
  }, [enFontSizeLevel]);

  // 获取中文动态字号样式类
  const getCnFontSizeClass = useCallback((variant: 'card' | 'text' = 'text'): string => {
    if (variant === 'card') {
      switch (cnFontSizeLevel) {
        case 1: return 'text-xl sm:text-2xl md:text-3xl leading-relaxed';
        case 2: return 'text-2xl sm:text-3xl md:text-4xl leading-relaxed';
        case 3: return 'text-3xl sm:text-4xl md:text-5xl leading-relaxed';
        case 4: return 'text-4xl sm:text-5xl md:text-6xl leading-relaxed';
        default: return 'text-2xl sm:text-3xl md:text-4xl leading-relaxed';
      }
    }
    switch (cnFontSizeLevel) {
      case 1: return 'text-xs sm:text-sm leading-relaxed';
      case 2: return 'text-sm sm:text-base leading-relaxed';
      case 3: return 'text-base sm:text-lg leading-relaxed';
      case 4: return 'text-lg sm:text-xl leading-relaxed';
      default: return 'text-sm sm:text-base leading-relaxed';
    }
  }, [cnFontSizeLevel]);

  // 隐藏的文件输入组件
  const multiFileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  // 判断是否为短语（单词数 >= 2 或词性包含“短语”）
  const isPhraseWord = useCallback((word: string, pos?: string): boolean => {
    if (pos && (pos.includes('短语') || pos.toLowerCase().includes('phrase'))) return true;
    return word.trim().split(/\s+/).length >= 2;
  }, []);

  // 获取当前单元的全部单词
  const currentUnitWords = useMemo(() => {
    return unitWordsMap[selectedUnit] || [];
  }, [unitWordsMap, selectedUnit]);

  // 当前正在展示的超大单词卡片
  const activeWordItem: UnitWordItem | undefined = useMemo(() => {
    if (currentUnitWords.length === 0) return undefined;
    const safeIdx = Math.min(Math.max(0, currentWordIndex), currentUnitWords.length - 1);
    return currentUnitWords[safeIdx];
  }, [currentUnitWords, currentWordIndex]);

  // 判断当前卡片是否为短语
  const isCurrentPhrase = useMemo(() => {
    if (!activeWordItem) return false;
    return isPhraseWord(activeWordItem.word, activeWordItem.pos);
  }, [activeWordItem, isPhraseWord]);

  // 当前单元全章节数据
  const currentChapterData = useMemo(() => {
    return UNIT_FULL_CHAPTERS[selectedUnit] || UNIT_FULL_CHAPTERS[1];
  }, [selectedUnit]);

  // 切换单元时立即终止所有朗读与定时器，重置到新单元第1个单词
  const handleSelectUnit = (unit: number) => {
    stopAutoWordSequence();
    stopTextSequence();
    setSelectedUnit(unit);
    setCurrentWordIndex(0);
  };

  // 本地存储同步
  useEffect(() => {
    try {
      const lightweight = resources.map(({ mediaUrl, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweight));
    } catch {
      // ignore
    }
  }, [resources]);

  // 后台静默恢复上次选择的本地路径
  useEffect(() => {
    let isMounted = true;
    const restoreHandle = async () => {
      try {
        const savedHandle = await getLastDirectoryHandle();
        if (savedHandle && isMounted) {
          dirHandleRef.current = savedHandle;
          const hasPerm = await verifyHandlePermission(savedHandle, false);
          if (hasPerm) {
            const files: File[] = [];
            // @ts-ignore
            for await (const entry of savedHandle.values()) {
              if (entry.kind === 'file') {
                const f = await entry.getFile();
                files.push(f);
              }
            }
            if (isMounted) {
              for (const f of files) {
                memoryIndexRef.current.set(f.name, {
                  file: f,
                  objectUrl: URL.createObjectURL(f),
                });
              }
            }
          }
        }
      } catch {
        // 静默处理
      }
    };
    restoreHandle();

    // 预热并唤醒 voices 列表，防止部分客户端首次点击无声音
    getAvailableVoices().catch(() => {});

    return () => {
      isMounted = false;
      stopAutoWordSequence();
      stopSpeechKeepAlive();
      stopAllSpeech();
    };
  }, []);

  // 纯英文英式标准发音底层函数（增强客户端兼容性，对标教学视频录音语速，支持男女声交替）
  const speakEnglishOnly = useCallback(
    (
      text: string,
      rate = readSpeed,
      session?: number,
      gender?: 'male' | 'female'
    ): Promise<boolean> => {
      if (session !== undefined && playbackSessionRef.current !== session) {
        return Promise.resolve(false);
      }
      return universalSpeak({
        text,
        userRate: rate,
        lang: 'en-GB',
        gender,
        onStart: () => setIsSpeakingCurrent(true),
        onEnd: () => setIsSpeakingCurrent(false),
        shouldCancel: () => session !== undefined && playbackSessionRef.current !== session,
      });
    },
    [readSpeed]
  );

  // 停止自动连读及发音：立即作废旧会话令牌，停止所有底层语音及保底音频，重置所有播放状态
  const stopAutoWordSequence = useCallback(() => {
    playbackSessionRef.current += 1;
    autoPlayCancelRef.current = true;
    stopAllSpeech();
    setIsPlayingAutoWords(false);
    setIsSpeakingCurrent(false);
    setRepeatPhase('idle');
    setIsPlayingTextAudio(false);
    setCurrentReadingParagraph(-1);
  }, []);

  // 带会话检查的秒级细粒度安全休眠
  const safeSleep = useCallback(async (ms: number, session: number): Promise<boolean> => {
    const step = 30;
    let elapsed = 0;
    while (elapsed < ms) {
      if (playbackSessionRef.current !== session) return false;
      await new Promise((r) => setTimeout(r, Math.min(step, ms - elapsed)));
      elapsed += step;
    }
    return playbackSessionRef.current === session;
  }, []);

  // 核心发音流程：
  // 读得快一点，停顿时间也随着加快（单词停顿缩短至约 1.1 秒，短语停顿约 1.4 秒，随语速同步加速）
  const speakWordTwice = useCallback(
    async (word: string, pos?: string, rate = readSpeed, session?: number): Promise<boolean> => {
      const currentSession = session ?? playbackSessionRef.current;
      if (playbackSessionRef.current !== currentSession) return false;

      // 解锁音频上下文
      unlockAudioContext();

      const isPhrase = isPhraseWord(word, pos);
      // 提速后的停顿时间：随朗读语速同步动态缩减（基础 1.0x 时单词 1100ms，短语 1400ms，绝不拖泥带水）
      const pauseDuration = calculateWordPauseMs(isPhrase, rate);

      // ====== 第 1 遍朗读 (英式男声，标准视频原声语速) ======
      setRepeatPhase('round1');
      const ok1 = await speakEnglishOnly(word, rate, currentSession, 'male');
      if (!ok1 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      // 停顿
      setRepeatPhase('pause1');
      const waitOk1 = await safeSleep(pauseDuration, currentSession);
      if (!waitOk1 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      // ====== 第 2 遍朗读 (英式女声，标准视频原声语速) ======
      setRepeatPhase('round2');
      const ok2 = await speakEnglishOnly(word, rate, currentSession, 'female');
      if (!ok2 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      // 再次停止停顿
      setRepeatPhase('pause2');
      const waitOk2 = await safeSleep(pauseDuration, currentSession);
      if (!waitOk2 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      setRepeatPhase('idle');
      return playbackSessionRef.current === currentSession;
    },
    [readSpeed, speakEnglishOnly, isPhraseWord, safeSleep]
  );

  // 启动严格顺序连读
  const startAutoWordSequence = async (fromStart = false) => {
    const words = unitWordsMap[selectedUnit] || [];
    if (!words.length) return;

    // 核心修复：点击瞬间激活音频上下文
    unlockAudioContext();

    // 终止所有前置与跨单元播放
    stopTextSequence();
    stopAutoWordSequence();

    // 等待 60ms 确保旧音频和 SpeechSynthesis 完全静默清空，绝不发生首词连读竞争
    await new Promise((r) => setTimeout(r, 60));

    // 生成全新唯一会话令牌
    const session = ++playbackSessionRef.current;
    autoPlayCancelRef.current = false;
    setIsPlayingAutoWords(true);

    const startIdx = fromStart || currentWordIndex >= words.length - 1
      ? 0
      : Math.max(0, currentWordIndex);

    for (let i = startIdx; i < words.length; i++) {
      if (playbackSessionRef.current !== session) break;
      setCurrentWordIndex(i);

      const item = words[i];
      // 允许中途调节语速：当前正在读的词保持原速播完，下一个词实时读取最新设定速度生效
      const currentRate = readSpeedRef.current;
      const ok = await speakWordTwice(item.word, item.pos, currentRate, session);
      if (!ok || playbackSessionRef.current !== session) break;
    }

    if (playbackSessionRef.current === session) {
      setIsPlayingAutoWords(false);
      setRepeatPhase('idle');
    }
  };

  // 点击朗读当前超大卡片
  const handleSpeakCurrentCard = () => {
    if (activeWordItem) {
      unlockAudioContext();
      stopAutoWordSequence();
      const session = ++playbackSessionRef.current;
      speakWordTwice(activeWordItem.word, activeWordItem.pos, readSpeed, session);
    }
  };

  // 上一个单词
  const handlePrevWord = () => {
    stopAutoWordSequence();
    setCurrentWordIndex((prev) => (prev > 0 ? prev - 1 : currentUnitWords.length - 1));
  };

  // 下一个单词
  const handleNextWord = () => {
    stopAutoWordSequence();
    setCurrentWordIndex((prev) => (prev < currentUnitWords.length - 1 ? prev + 1 : 0));
  };

  // 键盘快捷键监听
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'words' && activeTab !== 'word') return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleNextWord();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrevWord();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleSpeakCurrentCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, currentUnitWords.length, activeWordItem, readSpeed]);

  // 批量导入处理
  const processFilesWithProgress = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;

    const total = files.length;
    setImportProgress({
      isOpen: true,
      total,
      current: 0,
      percent: 0,
      wordCount: 0,
      textCount: 0,
      sunshineCount: 0,
      statusText: '正在准备读取选定文件...',
      isCompleted: false,
    });

    const newItems: EnglishResourceItem[] = [];
    let words = 0;
    let texts = 0;
    let sunshines = 0;

    for (let i = 0; i < total; i++) {
      const file = files[i];
      const category = detectCategoryFromFileName(file.name, file.type);
      const unitNum = extractUnitNumberFromTitle(file.name);
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '');

      if (category === 'word') words++;
      else if (category === 'text') texts++;
      else sunshines++;

      const objUrl = URL.createObjectURL(file);
      memoryIndexRef.current.set(file.name, { file, objectUrl: objUrl });

      const existing = resources.find((r) => r.fileName === file.name);
      if (!existing) {
        newItems.push({
          id: `local-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          title: cleanTitle,
          fileName: file.name,
          category,
          unitNumber: unitNum,
          type: category === 'word' ? 'video' : file.type.startsWith('audio/') ? 'audio' : 'text',
          createdAt: Date.now(),
        });
      }

      if (i % 2 === 0 || i === total - 1) {
        const current = i + 1;
        const percent = Math.round((current / total) * 100);
        setImportProgress((prev) => ({
          ...prev,
          current,
          percent,
          wordCount: words,
          textCount: texts,
          sunshineCount: sunshines,
          statusText: `正在建立本地内存索引... (${current}/${total})`,
        }));
        await new Promise((r) => setTimeout(r, 15));
      }
    }

    if (newItems.length > 0) {
      setResources((prev) => [...prev, ...newItems]);
    }

    setImportProgress((prev) => ({
      ...prev,
      current: total,
      percent: 100,
      statusText: `导入完成！共处理 ${total} 个文件`,
      isCompleted: true,
    }));

    setTimeout(() => {
      setImportProgress((prev) => ({ ...prev, isOpen: false }));
    }, 1800);
  };

  // 选择文件夹
  const handleConnectDirectory = async () => {
    if ('showDirectoryPicker' in window) {
      try {
        // @ts-ignore
        const dirHandle: FileSystemDirectoryHandle = await window.showDirectoryPicker({ mode: 'read' });
        dirHandleRef.current = dirHandle;
        await saveLastDirectoryHandle(dirHandle);

        const files: File[] = [];
        // @ts-ignore
        for await (const entry of dirHandle.values()) {
          if (entry.kind === 'file') {
            const f = await entry.getFile();
            files.push(f);
          }
        }
        processFilesWithProgress(files);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') return;
      }
    }
    if (folderInputRef.current) {
      folderInputRef.current.click();
    }
  };

  // 课文双语段落
  const currentTextContent = useMemo(() => {
    return (
      unitTextsMap[selectedUnit] || {
        unit: selectedUnit,
        title: `Unit ${selectedUnit} 课文文段`,
        paragraphs: [],
      }
    );
  }, [unitTextsMap, selectedUnit]);

  // 当前单元匹配的本地音视频文件
  const currentUnitMediaFiles = useMemo(() => {
    return resources.filter(
      (r) => (r.unitNumber === selectedUnit || r.unitNumber === 999) && r.category === activeTab
    );
  }, [resources, selectedUnit, activeTab]);

  // 播放课文文段朗读
  const startTextSequence = async () => {
    if (!currentTextContent.paragraphs || currentTextContent.paragraphs.length === 0) return;

    unlockAudioContext();
    stopAutoWordSequence();
    stopTextSequence();

    const session = ++playbackSessionRef.current;
    setIsPlayingTextAudio(true);

    for (let i = 0; i < currentTextContent.paragraphs.length; i++) {
      if (playbackSessionRef.current !== session) break;
      setCurrentReadingParagraph(i);
      const para = currentTextContent.paragraphs[i];
      const currentRate = readSpeedRef.current;
      const ok = await speakEnglishOnly(para.en, currentRate, session);
      if (!ok || playbackSessionRef.current !== session) break;
      const waitOk = await safeSleep(Math.round(380 / Math.max(0.7, currentRate)), session);
      if (!waitOk || playbackSessionRef.current !== session) break;
    }

    if (playbackSessionRef.current === session) {
      setIsPlayingTextAudio(false);
      setCurrentReadingParagraph(-1);
    }
  };

  // 播放指定章节文段朗读（Reading / Focusing / Cross）
  const startChapterTextSequence = async (paragraphs: Array<{ en: string; cn?: string }>) => {
    if (!paragraphs || paragraphs.length === 0) return;

    unlockAudioContext();
    stopAutoWordSequence();
    stopTextSequence();

    const session = ++playbackSessionRef.current;
    setIsPlayingTextAudio(true);

    for (let i = 0; i < paragraphs.length; i++) {
      if (playbackSessionRef.current !== session) break;
      setCurrentReadingParagraph(i);
      const para = paragraphs[i];
      const currentRate = readSpeedRef.current;
      const ok = await speakEnglishOnly(para.en, currentRate, session);
      if (!ok || playbackSessionRef.current !== session) break;
      const waitOk = await safeSleep(Math.round(380 / Math.max(0.7, currentRate)), session);
      if (!waitOk || playbackSessionRef.current !== session) break;
    }

    if (playbackSessionRef.current === session) {
      setIsPlayingTextAudio(false);
      setCurrentReadingParagraph(-1);
    }
  };

  // 播放口语全篇情景演练与对白朗读 (Speaking)
  const startSpeakingSequence = async () => {
    if (!currentChapterData.speaking || currentChapterData.speaking.situations.length === 0) return;

    unlockAudioContext();
    stopAutoWordSequence();
    stopTextSequence();

    const session = ++playbackSessionRef.current;
    setIsPlayingSpeakingAudio(true);

    for (let sIdx = 0; sIdx < currentChapterData.speaking.situations.length; sIdx++) {
      const sit = currentChapterData.speaking.situations[sIdx];
      for (let dIdx = 0; dIdx < sit.dialogue.length; dIdx++) {
        if (playbackSessionRef.current !== session) break;
        setCurrentSpeakingDialogueIndex(sIdx * 100 + dIdx);
        const d = sit.dialogue[dIdx];
        const currentRate = readSpeedRef.current;
        const ok = await speakEnglishOnly(`${d.speaker}: ${d.en}`, currentRate, session);
        if (!ok || playbackSessionRef.current !== session) break;
        const waitOk = await safeSleep(Math.round(280 / Math.max(0.7, currentRate)), session);
        if (!waitOk || playbackSessionRef.current !== session) break;
      }
    }

    if (playbackSessionRef.current === session) {
      setIsPlayingSpeakingAudio(false);
      setCurrentSpeakingDialogueIndex(-1);
    }
  };

  // 停止课文与口语朗读
  const stopTextSequence = useCallback(() => {
    playbackSessionRef.current += 1;
    stopAllSpeech();
    setIsPlayingTextAudio(false);
    setCurrentReadingParagraph(-1);
    setIsPlayingSpeakingAudio(false);
    setCurrentSpeakingDialogueIndex(-1);
  }, []);

  // 播放本地视频文件
  const handlePlayMedia = (item: EnglishResourceItem) => {
    const memory = memoryIndexRef.current.get(item.fileName);
    if (memory) {
      setActiveVideoItem({
        id: item.id,
        title: item.title,
        url: memory.objectUrl || URL.createObjectURL(memory.file),
      });
      return;
    }
    if (dirHandleRef.current) {
      dirHandleRef.current
        .getFileHandle(item.fileName)
        .then((h) => h.getFile())
        .then((f) => {
          const u = URL.createObjectURL(f);
          memoryIndexRef.current.set(item.fileName, { file: f, objectUrl: u });
          setActiveVideoItem({
            id: item.id,
            title: item.title,
            url: u,
          });
        })
        .catch(() => {
          alert('请重新选择本地同步文件夹以授权读取多媒体文件。');
        });
    }
  };

  // 删除单项媒体
  const handleDeleteResource = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setResources((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div
      data-english-scope="true"
      className="min-h-screen w-full bg-[#FAF7F0] text-[#241F1A] flex flex-col font-serif selection:bg-[#8C2E22]/15 selection:text-[#8C2E22]"
    >
      {/* 隐藏的 input 用于选择文件和文件夹 */}
      <input
        type="file"
        ref={multiFileInputRef}
        onChange={(e) => {
          if (e.target.files) processFilesWithProgress(e.target.files);
          e.target.value = '';
        }}
        multiple
        className="hidden"
      />
      <input
        type="file"
        ref={folderInputRef}
        // @ts-ignore
        webkitdirectory="true"
        directory="true"
        onChange={(e) => {
          if (e.target.files) processFilesWithProgress(e.target.files);
          e.target.value = '';
        }}
        className="hidden"
      />

      {/* 极简顶栏 */}
      <header
        className={`w-full h-14 px-3 sm:px-8 border-b border-[#E8DFC9] bg-[#FAF6EC] flex items-center justify-between shrink-0 ${
          deviceMode === 'mobile' ? 'pl-11 sm:pl-8' : ''
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          {deviceMode !== 'mobile' && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>返回工具箱</span>
            </button>
          )}
          <h1 className="text-base sm:text-lg font-bold font-classical text-[#231E18] flex items-center gap-1.5 truncate">
            <BookOpen className="w-5 h-5 text-[#8C2E22] shrink-0" />
            <span className="truncate">英语资料中心</span>
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* 秒级中英双向翻译器按钮 */}
          <button
            type="button"
            onClick={() => {
              unlockAudioContext();
              setShowTranslatorModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-[#FAF1F0] hover:bg-[#F5E4E2] text-[#8C2E22] border border-[#ECCDC7] transition-all cursor-pointer shadow-2xs"
            title="开启秒级中英双向翻译器"
          >
            <Languages className="w-4 h-4 text-[#8C2E22]" />
            <span>翻译</span>
          </button>

          {/* 关联本地多媒体文件夹 */}
          <button
            type="button"
            onClick={handleConnectDirectory}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-[#F2ECE0] text-[#55473A] border border-[#D5C7B2] transition-colors cursor-pointer shadow-2xs"
            title="选择保存有课文配套音频或视频的本地文件夹"
          >
            <HardDrive className="w-4 h-4 text-[#8C2E22]" />
            <span className="hidden sm:inline">关联文件夹</span>
          </button>
        </div>
      </header>

      {/* 主工作区 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col">
        {/* 顶部七大板块导航 */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('words');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'words' || activeTab === 'word'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>单元词汇</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('reading');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'reading' || activeTab === 'text'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>课文精读</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('listening');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'listening'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <Headphones className="w-4 h-4" />
            <span>听力训练</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('speaking');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'speaking'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>口语表达</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('focusing');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'focusing'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>文化聚焦</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('cross');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'cross'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>跨学科拓展</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopAutoWordSequence();
              stopTextSequence();
              setActiveTab('sunshine');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
              activeTab === 'sunshine'
                ? 'bg-[#8C2E22] text-white shadow-sm'
                : 'bg-white hover:bg-[#F5EFE6] text-[#55473A] border border-[#DDD0BE]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>阳光学评</span>
          </button>
        </div>

        {/* 单元选择横栏 */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-3 scrollbar-none">
          {UNIT_INFOS.map((u) => {
            const isSelected = selectedUnit === u.unit;
            return (
              <button
                key={u.unit}
                type="button"
                onClick={() => handleSelectUnit(u.unit)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer flex flex-col items-start ${
                  isSelected
                    ? 'bg-[#8C2E22] text-white shadow-md ring-2 ring-[#8C2E22]/30 scale-[1.02]'
                    : 'bg-white hover:bg-[#F2ECE0] text-[#55473A] border border-[#E3D7C5]'
                }`}
              >
                <span>Unit {u.unit}</span>
                <span className={`text-[10px] font-normal mt-0.5 ${isSelected ? 'text-white/80' : 'text-[#8C7B6B]'}`}>
                  {u.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* 全局中英文字号独立调节与清晰语速控制工具栏 */}
        <div className="bg-[#FAF7F1] border border-[#DFD4C2] rounded-2xl p-3 mb-5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-3 flex-wrap">
            {/* 英文独立字号控制 */}
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-[#DCD0BE] shadow-2xs">
              <span className="text-xs font-bold text-[#8C2E22]">英文字号:</span>
              <button
                type="button"
                onClick={() => setEnFontSizeLevel((p) => Math.max(1, p - 1))}
                className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#FAF5EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] text-xs font-bold text-[#4F4336] cursor-pointer"
                title="缩小英文"
              >
                A-
              </button>
              <span className="text-xs font-bold text-[#8C2E22] min-w-[34px] text-center">
                {enFontSizeLevel === 1 ? '标准' : enFontSizeLevel === 2 ? '大号' : enFontSizeLevel === 3 ? '特大' : '超大'}
              </span>
              <button
                type="button"
                onClick={() => setEnFontSizeLevel((p) => Math.min(4, p + 1))}
                className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#FAF5EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] text-xs font-bold text-[#4F4336] cursor-pointer"
                title="放大英文"
              >
                A+
              </button>
            </div>

            {/* 中文独立字号控制 */}
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-[#DCD0BE] shadow-2xs">
              <span className="text-xs font-bold text-[#8C2E22]">中文字号:</span>
              <button
                type="button"
                onClick={() => setCnFontSizeLevel((p) => Math.max(1, p - 1))}
                className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#FAF5EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] text-xs font-bold text-[#4F4336] cursor-pointer"
                title="缩小中文"
              >
                文-
              </button>
              <span className="text-xs font-bold text-[#8C2E22] min-w-[34px] text-center">
                {cnFontSizeLevel === 1 ? '标准' : cnFontSizeLevel === 2 ? '大号' : cnFontSizeLevel === 3 ? '特大' : '超大'}
              </span>
              <button
                type="button"
                onClick={() => setCnFontSizeLevel((p) => Math.min(4, p + 1))}
                className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#FAF5EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] text-xs font-bold text-[#4F4336] cursor-pointer"
                title="放大中文"
              >
                文+
              </button>
            </div>
          </div>

          {/* 语速下拉选择 */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#6D5D4E]">朗读语速:</span>
            <select
              value={readSpeed}
              onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
              className="px-3 py-1.5 rounded-xl text-xs bg-white border border-[#DCD0BE] text-[#44382B] cursor-pointer font-bold shadow-2xs"
              title="朗读语速（0.75x较缓逐词 / 1.0x标准加快 / 1.1x快速 / 1.25x极速）"
            >
              <option value={1.0}>1.0x 标准（已加速）</option>
              <option value={0.75}>0.75x 稍缓（逐词清晰）</option>
              <option value={1.1}>1.1x 快速</option>
              <option value={1.25}>1.25x 极速</option>
            </select>
          </div>
        </div>

        {/* 站内配套视频播放器（若用户点播本地视频） */}
        {activeVideoItem && (
          <div className="mb-6 bg-white border border-[#D5C7B2] rounded-2xl p-4 sm:p-5 shadow-md animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-[#231F1B]">
                {activeVideoItem.title}
              </span>
              <button
                type="button"
                onClick={() => setActiveVideoItem(null)}
                className="text-xs text-[#7A6C5B] hover:text-[#8C2E22] px-2.5 py-1 rounded hover:bg-[#F3ECE0] transition-colors cursor-pointer"
              >
                关闭播放
              </button>
            </div>
            <RainbowVideoPlayer
              src={activeVideoItem.url}
              title={activeVideoItem.title}
              onClose={() => setActiveVideoItem(null)}
            />
          </div>
        )}

        {/* 1. 单词分类面板：【超大单词卡片】模式 */}
        {(activeTab === 'words' || activeTab === 'word') && activeWordItem && (
          <div className="space-y-4">
            {/* 顶栏控制导航：连读控制、单元内翻页、只读英文调速 */}
            <div className="w-full max-w-2xl mx-auto bg-white/90 border border-[#E3D7C5] rounded-2xl p-2.5 sm:p-3.5 shadow-2xs flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
              {/* 左侧：播放与连读按钮 */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    if (isPlayingAutoWords) {
                      stopAutoWordSequence();
                    } else {
                      startAutoWordSequence();
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer shrink-0 ${
                    isPlayingAutoWords
                      ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                      : 'bg-[#8C2E22] hover:bg-[#732319] text-white'
                  }`}
                  title="自动顺序连读（每词读两遍）"
                >
                  {isPlayingAutoWords ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>暂停</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>顺序</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    handleSpeakCurrentCard();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
                    isSpeakingCurrent || repeatPhase !== 'idle'
                      ? 'bg-[#8C2E22]/10 border-[#8C2E22] text-[#8C2E22]'
                      : 'bg-[#FAF6EC] border-[#DDD0BE] text-[#55473A] hover:bg-[#F0E6D6]'
                  }`}
                  title="朗读当前词（读两遍）"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>当前</span>
                </button>

                {/* 语速下拉选框：1.0x 为视频原声教辅标准语速（支持连读播放中随时调节，下一词自动生效） */}
                <select
                  value={readSpeed}
                  onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                  className="px-2 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold shrink-0"
                  title="朗读语速（支持连读中途调节，当前词播完后在下一词生效）"
                >
                  <option value={1.0}>1.0x 标准</option>
                  <option value={0.75}>0.75x 稍缓</option>
                  <option value={1.1}>1.1x 快速</option>
                  <option value={1.25}>1.25x 极速</option>
                </select>
              </div>

              {/* 右侧：上一个/下一个切换 + 进度计数 */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-mono font-bold text-[#8C7A68]">
                  {currentWordIndex + 1} / {currentUnitWords.length}
                </span>

                <button
                  type="button"
                  onClick={handlePrevWord}
                  className="p-1.5 sm:p-2 rounded-xl bg-[#FAF6EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] text-[#4F4336] transition-colors cursor-pointer shrink-0"
                  title="上一个单词 (←)"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNextWord}
                  className="p-1.5 sm:p-2 rounded-xl bg-[#FAF6EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] text-[#4F4336] transition-colors cursor-pointer shrink-0"
                  title="下一个单词 (→)"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 本地配套单词视频入口（如有） */}
            {currentUnitMediaFiles.length > 0 && (
              <div className="w-full max-w-2xl mx-auto flex items-center gap-2 overflow-x-auto py-1">
                <span className="text-xs text-[#7A6B5B] font-bold shrink-0">本地视频:</span>
                {currentUnitMediaFiles.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePlayMedia(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#DDD0BE] text-xs font-bold hover:border-[#8C2E22] transition-colors cursor-pointer shadow-2xs"
                  >
                    <Video className="w-3.5 h-3.5 text-[#8C2E22]" />
                    <span className="truncate max-w-[140px]">{item.title}</span>
                  </button>
                ))}
              </div>
            )}

            {/* 核心超大卡片主体 */}
            <div className="w-full max-w-2xl mx-auto bg-white border-2 border-[#D8CABE] rounded-3xl p-6 sm:p-10 shadow-lg flex flex-col items-center justify-center text-center relative overflow-hidden transition-all duration-300">
              {/* 卡片顶部类别标签与序号 */}
              <div className="flex items-center justify-between w-full mb-4">
                {isCurrentPhrase ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
                    <span>【短语】</span>
                    <span className="text-[10px] opacity-80">短语 · 停顿 3.5s</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                    <span>【单词】</span>
                    <span className="text-[10px] opacity-80">单词 · 停顿 2.7s</span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <span>🇬🇧</span>
                  <span>英式标准音</span>
                </span>
              </div>

              {/* 放大后的英文单词（结合英文独立字号调节） */}
              <div className="my-2 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                <h1
                  className={`${getEnFontSizeClass('card')} font-bold text-[#241C16] tracking-wide select-text`}
                  style={{
                    fontFamily:
                      "'Microsoft YaHei', '微软雅黑', 'PingFang SC', -apple-system, sans-serif",
                  }}
                >
                  {activeWordItem.word}
                </h1>

                {/* 朗读扬声器按钮 */}
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    handleSpeakCurrentCard();
                  }}
                  className={`p-2.5 sm:p-3 rounded-full transition-all cursor-pointer ${
                    isSpeakingCurrent || repeatPhase !== 'idle'
                      ? 'bg-[#8C2E22] text-white shadow-md scale-105 ring-2 ring-[#8C2E22]/30'
                      : 'bg-[#F2ECE1] hover:bg-[#E8DFD0] text-[#8C2E22] border border-[#DDD1C0]'
                  }`}
                  title="朗读当前词（两遍英式英文，单词停顿2.7秒，短语停顿3.5秒）"
                >
                  <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
                </button>
              </div>

              {/* 英文和中文的中间添加英语的黑色字体的音标（短语不显示音标） */}
              {!isCurrentPhrase && activeWordItem.phonetic && (
                <div className="my-2.5 select-text">
                  <span className="text-xl sm:text-2xl font-mono font-bold text-black tracking-widest px-3.5 py-1 rounded-lg bg-black/5 border border-black/10">
                    {activeWordItem.phonetic}
                  </span>
                </div>
              )}

              {/* 词性标签 */}
              <div className="my-3">
                <span className="inline-block px-5 py-1.5 rounded-full text-base sm:text-lg font-bold text-[#8C2E22] bg-[#8C2E22]/10 border border-[#8C2E22]/20 tracking-wider">
                  {activeWordItem.pos}
                </span>
              </div>

              {/* 居中的中文释义（结合中文独立字号调节） */}
              <div className="mt-1 mb-5 max-w-xl px-4">
                <p
                  className={`${getCnFontSizeClass('card')} font-bold text-[#8C2E22] leading-relaxed select-text tracking-wide`}
                  style={{
                    fontFamily:
                      "'Microsoft YaHei', '微软雅黑', 'PingFang SC', sans-serif",
                  }}
                >
                  {activeWordItem.meaning}
                </p>
              </div>

              {/* 朗读与停顿状态反馈（单词停顿2.7秒，短语停顿3.5秒） */}
              <div className="h-7 flex items-center justify-center mb-1 font-sans">
                {repeatPhase === 'round1' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#8C2E22] bg-[#8C2E22]/10 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5" />
                    正在朗读英文 (第 1 遍 · 男声)
                  </span>
                )}
                {repeatPhase === 'pause1' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#7C6652] bg-[#EFE8DC]">
                    {isCurrentPhrase ? '停顿中（短语停顿 3.5 秒）' : '停顿中（单词停顿 2.7 秒）'}
                  </span>
                )}
                {repeatPhase === 'round2' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#8C2E22] bg-[#8C2E22]/10 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5" />
                    重复朗读英文 (第 2 遍 · 女声)
                  </span>
                )}
                {repeatPhase === 'pause2' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#7C6652] bg-[#EFE8DC]">
                    {isCurrentPhrase ? '停顿中（短语停顿 3.5 秒）' : '停顿中（单词停顿 2.7 秒）'}
                  </span>
                )}
              </div>

              {/* 底部翻页控制 */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 pt-6 mt-4 border-t border-[#EDE5D8] w-full max-w-md font-sans">
                <button
                  type="button"
                  onClick={handlePrevWord}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-[#F5EFE6] hover:bg-[#ECE4D8] text-[#4F4336] border border-[#DDD0BE] transition-colors cursor-pointer shadow-2xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>上一词</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextWord}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-[#8C2E22] hover:bg-[#732319] text-white transition-colors cursor-pointer shadow-xs"
                >
                  <span>下一词</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 单元所有单词的横向索引标签条 */}
            <div className="w-full max-w-2xl mx-auto bg-white/90 border border-[#E3D7C5] rounded-2xl p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#55473A]">
                  Unit {selectedUnit} 词汇全览（点击可直接切换超大卡片）：
                </span>
                <span className="text-[11px] text-[#8C7A68]">
                  共 {currentUnitWords.length} 词
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                {currentUnitWords.map((item, idx) => {
                  const isActive = idx === currentWordIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        stopAutoWordSequence();
                        setCurrentWordIndex(idx);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#8C2E22] text-white font-bold shadow-xs'
                          : 'bg-[#FAF6EC] hover:bg-[#F0E6D6] text-[#4F4336] border border-[#E8DFC9]'
                      }`}
                    >
                      <span className="font-mono text-[10px] mr-1 opacity-70">
                        {idx + 1}.
                      </span>
                      <span>{item.word}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 2. 课文精读分类面板 (Reading) */}
        {(activeTab === 'reading' || activeTab === 'text') && (
          <div className="space-y-4">
            {/* 顶栏控制条 */}
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Reading 课文精读
                  </span>
                  <span className="text-[11px] font-medium text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                    <FileAudio className="w-3 h-3 text-amber-700" />
                    <span>官方标准文本 · 标准语速逐词朗读</span>
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-bold text-[#231E18]"
                  style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                >
                  {currentChapterData.reading.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {/* 语速选择器 */}
                <select
                  value={readSpeed}
                  onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                  className="px-2.5 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold"
                  title="朗读语速（播放中可随时调节，下一段生效）"
                >
                  <option value={1.0}>1.0x 标准</option>
                  <option value={0.75}>0.75x 稍缓</option>
                  <option value={1.1}>1.1x 快速</option>
                  <option value={1.25}>1.25x 极速</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    if (isPlayingTextAudio) {
                      stopTextSequence();
                    } else {
                      startChapterTextSequence(currentChapterData.reading.paragraphs);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer ${
                    isPlayingTextAudio
                      ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                      : 'bg-[#8C2E22] hover:bg-[#732319] text-white'
                  }`}
                >
                  {isPlayingTextAudio ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>暂停朗读</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>播放全文朗读</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 课文主体段落渲染 */}
            <div className="space-y-4">
              {currentChapterData.reading.paragraphs.map((para, idx) => {
                const isCurrent = currentReadingParagraph === idx;
                return (
                  <div
                    key={idx}
                    className={`bg-white border rounded-2xl p-5 sm:p-6 transition-all shadow-2xs ${
                      isCurrent
                        ? 'border-[#8C2E22] ring-2 ring-[#8C2E22]/20 shadow-md bg-[#FAF5EE]'
                        : 'border-[#E3D7C5] hover:border-[#D5C7B2]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="text-xs font-mono font-bold text-[#8C2E22] px-2 py-0.5 rounded bg-[#8C2E22]/10">
                        § {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          unlockAudioContext();
                          stopTextSequence();
                          setCurrentReadingParagraph(idx);
                          speakEnglishOnly(para.en, readSpeed).then(() => {
                            setCurrentReadingParagraph(-1);
                          });
                        }}
                        className="p-1.5 rounded-lg bg-[#FAF5EE] hover:bg-[#EFE5D3] text-[#8C2E22] border border-[#DDD0BE] transition-colors cursor-pointer"
                        title="单独朗读本段"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p
                      className={`${getEnFontSizeClass('reading')} text-[#1F1B17] font-serif leading-relaxed mb-3 select-text`}
                    >
                      {para.en}
                    </p>

                    {para.cn && (
                      <p
                        className={`${getCnFontSizeClass('text')} text-[#705F4F] leading-relaxed pt-2 border-t border-[#F2ECE0] select-text`}
                        style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                      >
                        {para.cn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. 听力训练分类面板 (Listening) */}
        {activeTab === 'listening' && (
          <div className="space-y-5">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Listening 听力理解与技能特训
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-bold text-[#231E18]"
                  style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                >
                  {currentChapterData.listening.title}
                </h3>
              </div>
            </div>

            {/* 对话音频演练与题目 */}
            <div className="space-y-4">
              {currentChapterData.listening.conversations.map((conv, cIdx) => (
                <div
                  key={conv.id || cIdx}
                  className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-[#F0E6D6] pb-2">
                    <span className="font-bold text-sm text-[#8C2E22]">
                      对话录音场景 {cIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        unlockAudioContext();
                        stopTextSequence();
                        speakEnglishOnly(conv.audioScript, readSpeed);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF5EE] hover:bg-[#EFE5D3] text-[#8C2E22] border border-[#DDD0BE] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>播放对话录音</span>
                    </button>
                  </div>

                  {/* 题目 */}
                  <div className="space-y-3">
                    {conv.questions.map((q) => {
                      const userAns = userAnswers[q.id];
                      const isRevealed = revealedExplanations[q.id];
                      const isCorrect = userAns === q.correctAnswer;

                      return (
                        <div
                          key={q.id}
                          className="p-4 rounded-xl bg-[#FAF8F3] border border-[#EAE0D0] space-y-3"
                        >
                          <div className="font-bold text-sm text-[#231E18] leading-relaxed">
                            {q.question}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, oIdx) => {
                              const optKey = ['A', 'B', 'C', 'D'][oIdx];
                              const isSelected = userAns === optKey;

                              return (
                                <button
                                  key={optKey}
                                  type="button"
                                  onClick={() =>
                                    setUserAnswers((prev) => ({ ...prev, [q.id]: optKey }))
                                  }
                                  className={`p-2.5 rounded-xl text-xs sm:text-sm text-left font-medium transition-all border cursor-pointer flex items-center justify-between ${
                                    isSelected
                                      ? optKey === q.correctAnswer
                                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                        : 'bg-rose-50 border-rose-500 text-rose-900 font-bold'
                                      : 'bg-white hover:bg-[#F2ECE0] border-[#DDD0BE] text-[#3D3328]'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {isSelected && (
                                    <span>
                                      {optKey === q.correctAnswer ? (
                                        <Check className="w-4 h-4 text-emerald-600" />
                                      ) : (
                                        <span className="text-rose-600 font-bold">✕</span>
                                      )}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* 答案与解析切换 */}
                          <div className="pt-2 flex items-center justify-between text-xs">
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedExplanations((prev) => ({
                                  ...prev,
                                  [q.id]: !prev[q.id],
                                }))
                              }
                              className="text-[#8C2E22] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <HelpCircle className="w-3.5 h-3.5" />
                              <span>{isRevealed ? '收起解析' : '查看答案与听力原文解析'}</span>
                            </button>
                            {userAns && (
                              <span
                                className={`font-bold ${
                                  isCorrect ? 'text-emerald-700' : 'text-rose-700'
                                }`}
                              >
                                {isCorrect ? '回答正确！' : `正确答案为 ${q.correctAnswer}`}
                              </span>
                            )}
                          </div>

                          {isRevealed && (
                            <div className="p-3 rounded-lg bg-white border border-[#E3D7C5] text-xs space-y-1.5 text-[#55473A] animate-fade-in">
                              <div className="font-bold text-[#8C2E22]">
                                【听力原文文本】: {conv.audioScript}
                              </div>
                              <div>
                                <span className="font-bold text-neutral-800">
                                  【考点解构】:
                                </span>{' '}
                                {q.explanation}
                              </div>
                            </div>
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

        {/* 4. 口语表达分类面板 (Speaking) */}
        {activeTab === 'speaking' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Speaking 口语对话与实际情景
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-bold text-[#231E18]"
                  style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                >
                  {currentChapterData.speaking.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioContext();
                    if (isPlayingSpeakingAudio) {
                      stopTextSequence();
                    } else {
                      startSpeakingSequence();
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer ${
                    isPlayingSpeakingAudio
                      ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                      : 'bg-[#8C2E22] hover:bg-[#732319] text-white'
                  }`}
                >
                  {isPlayingSpeakingAudio ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>暂停演练</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>顺序朗读全部对白</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 对话卡片 */}
            <div className="space-y-4">
              {currentChapterData.speaking.situations.map((sit, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4"
                >
                  <div className="border-b border-[#F0E6D6] pb-2">
                    <span className="font-bold text-sm text-[#8C2E22]">
                      情景主题 {sIdx + 1}: {sit.topic}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {sit.dialogue.map((d, dIdx) => {
                      const isCurrent = currentSpeakingDialogueIndex === sIdx * 100 + dIdx;
                      return (
                        <div
                          key={dIdx}
                          className={`p-3.5 rounded-xl border transition-all ${
                            isCurrent
                              ? 'bg-[#FAF5EE] border-[#8C2E22] ring-2 ring-[#8C2E22]/20 shadow-xs'
                              : 'bg-[#FAF8F3] border-[#E8DFC9]'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-xs text-[#8C2E22] font-mono">
                              {d.speaker}:
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                unlockAudioContext();
                                stopTextSequence();
                                speakEnglishOnly(`${d.speaker}: ${d.en}`, readSpeed);
                              }}
                              className="p-1 rounded bg-white hover:bg-[#EFE5D3] text-[#8C2E22] border border-[#DDD0BE] cursor-pointer"
                              title="单独朗读本句"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p
                            className={`${getEnFontSizeClass('dialogue')} text-[#1E1B18] font-serif`}
                          >
                            {d.en}
                          </p>
                          {d.cn && (
                            <p
                              className={`${getCnFontSizeClass('text')} text-[#705F4F] mt-1 pt-1 border-t border-[#EAE0D0]`}
                            >
                              {d.cn}
                            </p>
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

        {/* 5. 文化聚焦分类面板 (Focusing) */}
        {activeTab === 'focusing' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Culture Focus 文化聚焦
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-bold text-[#231E18]"
                  style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                >
                  {currentChapterData.focusing.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  unlockAudioContext();
                  if (isPlayingTextAudio) {
                    stopTextSequence();
                  } else {
                    startChapterTextSequence(currentChapterData.focusing.paragraphs);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer ${
                  isPlayingTextAudio
                    ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                    : 'bg-[#8C2E22] hover:bg-[#732319] text-white'
                }`}
              >
                {isPlayingTextAudio ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>暂停朗读</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>朗读文化聚焦文段</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              {currentChapterData.focusing.paragraphs.map((para, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-2"
                >
                  <p
                    className={`${getEnFontSizeClass('reading')} text-[#1F1B17] font-serif leading-relaxed select-text`}
                  >
                    {para.en}
                  </p>
                  {para.cn && (
                    <p
                      className={`${getCnFontSizeClass('text')} text-[#705F4F] leading-relaxed pt-2 border-t border-[#F2ECE0] select-text`}
                    >
                      {para.cn}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. 跨学科拓展分类面板 (Cross) */}
        {activeTab === 'cross' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Cross-Curricular 跨学科拓展
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-bold text-[#231E18]"
                  style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                >
                  {currentChapterData.cross.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  unlockAudioContext();
                  if (isPlayingTextAudio) {
                    stopTextSequence();
                  } else {
                    startChapterTextSequence(currentChapterData.cross.paragraphs);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer ${
                  isPlayingTextAudio
                    ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                    : 'bg-[#8C2E22] hover:bg-[#732319] text-white'
                }`}
              >
                {isPlayingTextAudio ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>暂停朗读</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>朗读跨学科文段</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              {currentChapterData.cross.paragraphs.map((para, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-2"
                >
                  <p
                    className={`${getEnFontSizeClass('reading')} text-[#1F1B17] font-serif leading-relaxed select-text`}
                  >
                    {para.en}
                  </p>
                  {para.cn && (
                    <p
                      className={`${getCnFontSizeClass('text')} text-[#705F4F] leading-relaxed pt-2 border-t border-[#F2ECE0] select-text`}
                    >
                      {para.cn}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. 阳光学评配套多媒体 */}
        {activeTab === 'sunshine' && (
          <div className="bg-white border border-[#E3D7C5] rounded-2xl p-6 shadow-xs space-y-4 text-center">
            <Sparkles className="w-10 h-10 text-[#8C2E22] mx-auto" />
            <h3 className="text-lg font-bold text-[#1E1B18]">
              Unit {selectedUnit} 阳光学评配套音视频
            </h3>
            <p className="text-xs sm:text-sm text-[#7A6D5E] max-w-md mx-auto">
              点击上方【关联文件夹】即可将您本地保存在电脑或手机中的《阳光学评》听力 MP3、课后强化巩固真题视频自动无感导入并在本页面即点即播。
            </p>
          </div>
        )}
      </main>

      {/* 底部版权 */}
      <footer className="flex-none bg-[#FAF7F0] border-t border-[#E5DACB] py-2 px-6 flex flex-col items-center justify-center">
        <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
          Mr.Zheng制作
        </div>
      </footer>

      {/* 翻译弹层 */}
      {showTranslatorModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-4xl h-[90vh] max-h-[820px] shadow-2xl border border-[#D5C7B2] overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <InstantTranslator onBack={() => setShowTranslatorModal(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnglishResourcesViewer;
