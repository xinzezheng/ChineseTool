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

  // 【核心需求】：进入单元直接展示第一个单词超大卡片（索引 0）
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

  // 【发音要求】：读英式标准发音(en-GB)，默认1.0倍速，慢速0.75倍（清晰逐词无连音），快速1.1倍，单词停顿3秒，短语停顿3.5秒
  const [isPlayingAutoWords, setIsPlayingAutoWords] = useState<boolean>(false);
  const [isSpeakingCurrent, setIsSpeakingCurrent] = useState<boolean>(false);
  const [repeatPhase, setRepeatPhase] = useState<'idle' | 'round1' | 'pause1' | 'round2' | 'pause2'>('idle');
  const [readSpeed, setReadSpeed] = useState<number>(1.0);
  const autoPlayCancelRef = useRef<boolean>(false);
  // 全局播放会话令牌（递增计数），用于彻底阻断切单元、切词或停止时的旧循环与跨单元打架
  const playbackSessionRef = useRef<number>(0);

  // 课文朗读状态与口语全篇朗读状态
  const [isPlayingTextAudio, setIsPlayingTextAudio] = useState<boolean>(false);
  const [currentReadingParagraph, setCurrentReadingParagraph] = useState<number>(-1);
  const [isPlayingSpeakingAudio, setIsPlayingSpeakingAudio] = useState<boolean>(false);
  const [currentSpeakingDialogueIndex, setCurrentSpeakingDialogueIndex] = useState<number>(-1);

  // 【中英文字号独立调节】：默认 2 档（大号），支持 1(标准) / 2(大号) / 3(特大) / 4(超大)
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
    // dialogue / general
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

  // 当前正在展示的那个【超大单词卡片】
  const activeWordItem: UnitWordItem | undefined = useMemo(() => {
    if (currentUnitWords.length === 0) return undefined;
    const safeIdx = Math.min(Math.max(0, currentWordIndex), currentUnitWords.length - 1);
    return currentUnitWords[safeIdx];
  }, [currentUnitWords, currentWordIndex]);

  // 判断当前卡片是否为短语（单词数 >= 2 或词性包含“短语”）
  const isCurrentPhrase = useMemo(() => {
    if (!activeWordItem) return false;
    return isPhraseWord(activeWordItem.word, activeWordItem.pos);
  }, [activeWordItem, isPhraseWord]);

  // 当前单元全章节数据（Reading, Listening, Speaking, Focusing, Cross）
  const currentChapterData = useMemo(() => {
    return UNIT_FULL_CHAPTERS[selectedUnit] || UNIT_FULL_CHAPTERS[1];
  }, [selectedUnit]);

  // 当用户点击切换单元时：立即终止前一单元全部朗读与定时器，严格重置为新单元第一个单词，绝不自动播放！
  const handleSelectUnit = (unit: number) => {
    stopAutoWordSequence();
    stopTextSequence();
    setSelectedUnit(unit);
    setCurrentWordIndex(0); // 严格重置为新单元第 1 个单词（索引 0）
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
    return () => {
      isMounted = false;
      stopAutoWordSequence();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // 获取标准地道英式发音语音对象 (en-GB / British English)
  const getBritishVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find(
        (v) =>
          (v.lang === 'en-GB' || v.lang === 'en_GB') &&
          (v.name.includes('Natural') ||
            v.name.includes('Online') ||
            v.name.includes('Neural') ||
            v.name.includes('Google') ||
            v.name.includes('Daniel') ||
            v.name.includes('Oliver') ||
            v.name.includes('George') ||
            v.name.includes('Hazel') ||
            v.name.includes('Serena'))
      ) ||
      voices.find((v) => v.lang === 'en-GB' || v.lang === 'en_GB') ||
      voices.find(
        (v) =>
          v.name.toLowerCase().includes('united kingdom') ||
          v.name.toLowerCase().includes('british') ||
          v.name.toLowerCase().includes('uk english')
      ) ||
      voices.find((v) => v.lang.startsWith('en')) ||
      null
    );
  }, []);

  // 纯英文英式标准发音底层函数（en-GB，支持0.75x/1.0x/1.1x语速调节，自动展开缩写并消除连音粘连，实现逐词清晰流畅朗读）
  const speakEnglishOnly = useCallback(
    (text: string, rate = readSpeed, session?: number): Promise<boolean> => {
      return new Promise((resolve) => {
        if (!('speechSynthesis' in window)) {
          resolve(true);
          return;
        }
        if (session !== undefined && playbackSessionRef.current !== session) {
          resolve(false);
          return;
        }
        window.speechSynthesis.cancel();

        // 展开缩写并规范连字号，防止语音合成器产生模糊连读或吞音
        let processed = text
          .replace(/\bI'm\b/gi, 'I am')
          .replace(/\bYou're\b/gi, 'You are')
          .replace(/\bHe's\b/gi, 'He is')
          .replace(/\bShe's\b/gi, 'She is')
          .replace(/\bIt's\b/gi, 'It is')
          .replace(/\bWe're\b/gi, 'We are')
          .replace(/\bThey're\b/gi, 'They are')
          .replace(/\bThat's\b/gi, 'That is')
          .replace(/\bThere's\b/gi, 'There is')
          .replace(/\bWhat's\b/gi, 'What is')
          .replace(/\bWho's\b/gi, 'Who is')
          .replace(/\bWhere's\b/gi, 'Where is')
          .replace(/\bHere's\b/gi, 'Here is')
          .replace(/\bHow's\b/gi, 'How is')
          .replace(/\bDon't\b/gi, 'Do not')
          .replace(/\bDoesn't\b/gi, 'Does not')
          .replace(/\bDidn't\b/gi, 'Did not')
          .replace(/\bWon't\b/gi, 'Will not')
          .replace(/\bCan't\b/gi, 'Cannot')
          .replace(/\bCouldn't\b/gi, 'Could not')
          .replace(/\bShouldn't\b/gi, 'Should not')
          .replace(/\bWouldn't\b/gi, 'Would not')
          .replace(/\bIsn't\b/gi, 'Is not')
          .replace(/\bAren't\b/gi, 'Are not')
          .replace(/\bWasn't\b/gi, 'Was not')
          .replace(/\bWeren't\b/gi, 'Were not')
          .replace(/\bHaven't\b/gi, 'Have not')
          .replace(/\bHasn't\b/gi, 'Has not')
          .replace(/\bHadn't\b/gi, 'Had not')
          .replace(/\bI've\b/gi, 'I have')
          .replace(/\bYou've\b/gi, 'You have')
          .replace(/\bWe've\b/gi, 'We have')
          .replace(/\bThey've\b/gi, 'They have')
          .replace(/\bI'll\b/gi, 'I will')
          .replace(/\bYou'll\b/gi, 'You will')
          .replace(/\bHe'll\b/gi, 'He will')
          .replace(/\bShe'll\b/gi, 'She will')
          .replace(/\bWe'll\b/gi, 'We will')
          .replace(/\bThey'll\b/gi, 'They will')
          .replace(/\bI'd\b/gi, 'I would')
          .replace(/\bYou'd\b/gi, 'You would')
          .replace(/\bHe'd\b/gi, 'He would')
          .replace(/\bShe'd\b/gi, 'She would')
          .replace(/\bWe'd\b/gi, 'We would')
          .replace(/\bThey'd\b/gi, 'They would')
          .replace(/(\w)-(\w)/g, '$1 $2');

        const utter = new SpeechSynthesisUtterance(processed);
        utter.lang = 'en-GB';
        utter.rate = rate;
        utter.pitch = 1.0;
        const ukVoice = getBritishVoice();
        if (ukVoice) utter.voice = ukVoice;

        utter.onstart = () => {
          setIsSpeakingCurrent(true);
        };
        utter.onend = () => {
          setIsSpeakingCurrent(false);
          resolve(session === undefined || playbackSessionRef.current === session);
        };
        utter.onerror = () => {
          setIsSpeakingCurrent(false);
          resolve(session === undefined || playbackSessionRef.current === session);
        };
        window.speechSynthesis.speak(utter);
      });
    },
    [getBritishVoice, readSpeed]
  );

  // 停止自动连读及发音：立即作废旧会话令牌，取消浏览器TTS，重置所有播放状态
  const stopAutoWordSequence = useCallback(() => {
    playbackSessionRef.current += 1;
    autoPlayCancelRef.current = true;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAutoWords(false);
    setIsSpeakingCurrent(false);
    setRepeatPhase('idle');
    setIsPlayingTextAudio(false);
    setCurrentReadingParagraph(-1);
  }, []);

  // 带会话检查的秒级细粒度安全休眠（每50ms检查一次令牌，切单元或点击暂停50ms内必退）
  const safeSleep = useCallback(async (ms: number, session: number): Promise<boolean> => {
    const step = 50;
    let elapsed = 0;
    while (elapsed < ms) {
      if (playbackSessionRef.current !== session) return false;
      await new Promise((r) => setTimeout(r, Math.min(step, ms - elapsed)));
      elapsed += step;
    }
    return playbackSessionRef.current === session;
  }, []);

  // 核心发音流程：
  // 1. 每个单词读完一次之后必须停止 3 秒
  // 2. 如果是短语，也就是单词数超过两个及以上的就要停止 3.5 秒
  // 3. 然后再读下一次重复这个单词的音频
  // 4. 重复发音结束后，同样停止 3 秒（短语 3.5 秒）
  const speakWordTwice = useCallback(
    async (word: string, pos?: string, rate = readSpeed, session?: number): Promise<boolean> => {
      const currentSession = session ?? playbackSessionRef.current;
      if (playbackSessionRef.current !== currentSession) return false;

      const isPhrase = isPhraseWord(word, pos);
      const pauseDuration = isPhrase ? 3500 : 3000;

      // ====== 第 1 遍朗读 (英式发音) ======
      setRepeatPhase('round1');
      const ok1 = await speakEnglishOnly(word, rate, currentSession);
      if (!ok1 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      // 停止停顿：单词 3 秒，短语 3.5 秒
      setRepeatPhase('pause1');
      const waitOk1 = await safeSleep(pauseDuration, currentSession);
      if (!waitOk1 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      // ====== 第 2 遍朗读 (英式发音) ======
      setRepeatPhase('round2');
      const ok2 = await speakEnglishOnly(word, rate, currentSession);
      if (!ok2 || playbackSessionRef.current !== currentSession) {
        setRepeatPhase('idle');
        return false;
      }

      // 再次停止停顿：单词 3 秒，短语 3.5 秒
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

  // 启动严格顺序连读：严格从第一个到最后一个从先到后，两个单元绝不打架，无随机乱跳
  const startAutoWordSequence = async (fromStart = false) => {
    const words = unitWordsMap[selectedUnit] || [];
    if (!words.length) return;
    if (!('speechSynthesis' in window)) {
      alert('您的浏览器不支持语音朗读功能');
      return;
    }

    // 终止所有前置与跨单元播放
    stopTextSequence();
    stopAutoWordSequence();

    // 生成全新唯一会话令牌
    const session = ++playbackSessionRef.current;
    autoPlayCancelRef.current = false;
    setIsPlayingAutoWords(true);

    // 严格从第一个单词（若已到最后或指定从头）或当前指定下标（从先到后）顺序迭代至最后一个单词
    const startIdx = fromStart || currentWordIndex >= words.length - 1
      ? 0
      : Math.max(0, currentWordIndex);

    for (let i = startIdx; i < words.length; i++) {
      if (playbackSessionRef.current !== session) break;
      setCurrentWordIndex(i);

      const item = words[i];
      // 每个单词读两遍，英式标准发音(en-GB)，单词停顿3秒，短语停顿3.5秒
      const ok = await speakWordTwice(item.word, item.pos, readSpeed, session);
      if (!ok || playbackSessionRef.current !== session) break;
    }

    if (playbackSessionRef.current === session) {
      setIsPlayingAutoWords(false);
      setRepeatPhase('idle');
    }
  };

  // 点击朗读当前超大卡片（严格读两遍英式发音，单词停顿3秒，短语停顿3.5秒）
  const handleSpeakCurrentCard = () => {
    if (activeWordItem) {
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

  // 键盘快捷键监听：左右键切词，空格键朗读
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

  // 【核心修复】：已坚决移除进入页面或切换单词时的自动播放副作用！进入页面绝对不自动朗读单词，只在用户主动点击播放时才按严格顺序播放。

  // 批量导入处理：带平滑进度条视觉反馈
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

  // 播放课文文段朗读（严格带会话令牌隔离，英式标准发音，支持当前语速）
  const startTextSequence = async () => {
    if (!currentTextContent.paragraphs || currentTextContent.paragraphs.length === 0) return;
    if (!('speechSynthesis' in window)) return;

    stopAutoWordSequence();
    stopTextSequence();

    const session = ++playbackSessionRef.current;
    setIsPlayingTextAudio(true);

    for (let i = 0; i < currentTextContent.paragraphs.length; i++) {
      if (playbackSessionRef.current !== session) break;
      setCurrentReadingParagraph(i);
      const para = currentTextContent.paragraphs[i];
      const ok = await speakEnglishOnly(para.en, readSpeed, session);
      if (!ok || playbackSessionRef.current !== session) break;
      const waitOk = await safeSleep(800, session);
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
    if (!('speechSynthesis' in window)) return;

    stopAutoWordSequence();
    stopTextSequence();

    const session = ++playbackSessionRef.current;
    setIsPlayingTextAudio(true);

    for (let i = 0; i < paragraphs.length; i++) {
      if (playbackSessionRef.current !== session) break;
      setCurrentReadingParagraph(i);
      const para = paragraphs[i];
      const ok = await speakEnglishOnly(para.en, readSpeed, session);
      if (!ok || playbackSessionRef.current !== session) break;
      const waitOk = await safeSleep(800, session);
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
    if (!('speechSynthesis' in window)) return;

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
        const ok = await speakEnglishOnly(`${d.speaker}: ${d.en}`, readSpeed, session);
        if (!ok || playbackSessionRef.current !== session) break;
        const waitOk = await safeSleep(700, session);
        if (!waitOk || playbackSessionRef.current !== session) break;
      }
    }

    if (playbackSessionRef.current === session) {
      setIsPlayingSpeakingAudio(false);
      setCurrentSpeakingDialogueIndex(-1);
    }
  };

  // 停止课文与口语朗读：立即作废会话令牌，取消浏览器TTS，防止跨单元打架与乱跳
  const stopTextSequence = useCallback(() => {
    playbackSessionRef.current += 1;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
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
          alert('请在顶部点击“关联桌面文件夹”或“批量选本地文件”重新连接该文件。');
        });
    }
  };

  const currentUnitInfo = UNIT_INFOS.find((u) => u.unit === selectedUnit) || {
    unit: selectedUnit,
    title: `Unit ${selectedUnit}`,
    chineseTitle: '',
  };

  return (
    <div
      data-english-scope="true"
      className="min-h-screen w-full bg-[#FAF7F0] text-[#241F1A] flex flex-col selection:bg-[#8C2E22]/15 selection:text-[#8C2E22]"
      style={{
        fontFamily:
          "'Microsoft YaHei', '微软雅黑', 'PingFang SC', 'Hiragino Sans GB', -apple-system, sans-serif",
      }}
    >
      {/* 极简顶栏 */}
      <header className={`w-full min-h-12 py-2 px-2 sm:px-8 border-b border-[#E8DFC9] bg-[#FAF6EC] flex items-center justify-between gap-1.5 shrink-0 overflow-x-auto scrollbar-none font-sans ${deviceMode === 'mobile' ? 'pl-11 sm:pl-8' : ''}`}>
        {deviceMode !== 'mobile' && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.2]" />
            <span>返回</span>
          </button>
        )}

        {/* 顶部工具按钮组 */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* 翻译入口按钮 */}
          <button
            type="button"
            onClick={() => setShowTranslatorModal(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#8C2E22] bg-[#FAF3F2] hover:bg-[#F5E6E4] border border-[#EED7D4] transition-colors cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
            title="打开翻译"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>翻译</span>
          </button>

          {resources.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('确认清空所有已建立的本地文件索引吗？（不影响电脑原文件）')) {
                  setResources([]);
                  memoryIndexRef.current.clear();
                  clearLastDirectoryHandle();
                  localStorage.removeItem(STORAGE_KEY);
                }
              }}
              className="text-xs text-[#9E8B79] hover:text-red-700 px-1.5 py-1 transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清空</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => multiFileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#55473A] bg-[#EFE7DA] hover:bg-[#E2D8C7] border border-[#DDD0BE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>导入文件</span>
          </button>

          <button
            type="button"
            onClick={handleConnectDirectory}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-white bg-[#8C2E22] hover:bg-[#732319] transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0"
          >
            <HardDrive className="w-3.5 h-3.5" />
            <span>关联文件夹</span>
          </button>

          {/* 隐藏原生输入框 */}
          <input
            ref={multiFileInputRef}
            type="file"
            multiple
            accept="video/*,audio/*,.txt,.pdf,.doc,.docx"
            onChange={(e) => {
              if (e.target.files) processFilesWithProgress(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />
          <input
            ref={folderInputRef}
            type="file"
            // @ts-ignore
            webkitdirectory="true"
            directory="true"
            multiple
            onChange={(e) => {
              if (e.target.files) processFilesWithProgress(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />
        </div>
      </header>

      {/* 批量导入进度视觉反馈组件（提升操作透明度） */}
      {importProgress.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-[#DFD3BF] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className={`p-2 rounded-xl ${
                    importProgress.isCompleted
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-[#8C2E22]/10 text-[#8C2E22]'
                  }`}
                >
                  {importProgress.isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Sparkles className="w-5 h-5 animate-spin" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#231E18]">
                    {importProgress.isCompleted ? '批量导入完成' : '正在建立本地内存索引'}
                  </h3>
                  <p className="text-xs text-[#7B6E5F]">{importProgress.statusText}</p>
                </div>
              </div>
              <span className="text-sm font-mono font-bold text-[#8C2E22]">
                {importProgress.percent}%
              </span>
            </div>

            {/* 进度条 */}
            <div className="w-full h-2.5 bg-[#EFE7DA] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#8C2E22] to-[#B84232] transition-all duration-150 rounded-full"
                style={{ width: `${importProgress.percent}%` }}
              />
            </div>

            {/* 数量统计明细 */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#F0E8DC] text-center">
              <div className="bg-[#FAF6EC] py-2 rounded-xl">
                <div className="text-[11px] text-[#7C6D5D]">已载入总数</div>
                <div className="text-sm font-bold text-[#231E18]">
                  {importProgress.current} / {importProgress.total}
                </div>
              </div>
              <div className="bg-[#FAF6EC] py-2 rounded-xl">
                <div className="text-[11px] text-[#7C6D5D]">单词视频</div>
                <div className="text-sm font-bold text-[#8C2E22]">{importProgress.wordCount}</div>
              </div>
              <div className="bg-[#FAF6EC] py-2 rounded-xl">
                <div className="text-[11px] text-[#7C6D5D]">课文/学评</div>
                <div className="text-sm font-bold text-[#55473A]">
                  {importProgress.textCount + importProgress.sunshineCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 主体学习区 */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7 flex flex-col font-sans">
        {/* 分类选项卡：单词、课文精读、听力训练、口语表达、文化聚焦、跨学科拓展、阳光学评（自适应无右侧遮挡截断） */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFE7DA] border border-[#DFD3C0] rounded-2xl mb-4 w-full">
          {CHAPTER_METAS.map((item) => {
            const isSelected =
              activeTab === item.type ||
              (activeTab === 'word' && item.type === 'words') ||
              (activeTab === 'text' && item.type === 'reading');
            return (
              <button
                key={item.type}
                type="button"
                onClick={() => {
                  setActiveTab(item.type);
                  stopAutoWordSequence();
                  stopTextSequence();
                }}
                className={`flex items-center gap-1.5 py-2 px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#8C2E22] shadow-xs ring-1 ring-[#8C2E22]/15'
                    : 'text-[#5C5043] hover:text-[#231E18] hover:bg-white/40'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.title}</span>
                <span className={`text-[10px] font-normal hidden lg:inline-block ${isSelected ? 'text-[#8C2E22]/70' : 'text-[#8C7B6B]'}`}>
                  {item.enTitle}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setActiveTab('sunshine');
              stopAutoWordSequence();
              stopTextSequence();
            }}
            className={`flex items-center gap-1.5 py-2 px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'sunshine'
                ? 'bg-white text-[#8C2E22] shadow-xs ring-1 ring-[#8C2E22]/15'
                : 'text-[#5C5043] hover:text-[#231E18] hover:bg-white/40'
            }`}
          >
            <span>☀️</span>
            <span>阳光学评</span>
          </button>
        </div>

        {/* 单元选择横栏：点击单元直接弹出该单元第一个单词超大卡片 */}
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
              title="朗读语速（0.75x慢速清晰逐词无连音 / 1.0x标准默认 / 1.1x快速）"
            >
              <option value={0.75}>0.75x 慢速（清晰逐词·无连音）</option>
              <option value={1.0}>1.0x 标准（默认）</option>
              <option value={1.1}>1.1x 快速</option>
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
                  onClick={handleSpeakCurrentCard}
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

                {/* 语速下拉选框：直接简洁展示 0.75x / 1.0x / 1.1x */}
                <select
                  value={readSpeed}
                  onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
                  className="px-2 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold shrink-0"
                  title="朗读语速（英式标准音）"
                >
                  <option value={0.75}>0.75x</option>
                  <option value={1.0}>1.0x</option>
                  <option value={1.1}>1.1x</option>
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
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#DDD0BE] hover:border-[#8C2E22] text-xs font-bold text-[#231E18] transition-colors cursor-pointer shrink-0"
                  >
                    <Play className="w-3 h-3 fill-current text-[#8C2E22]" />
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            )}

            {/* ====== 学堂清雅·大屏居中单词卡片 ====== */}
            <div className="w-full max-w-2xl mx-auto bg-[#FDFBF7] border-2 border-[#DFD5C6] rounded-3xl p-8 sm:p-12 shadow-sm ring-1 ring-[#D8CBBA]/40 relative overflow-hidden transition-all animate-fade-in flex flex-col items-center justify-center text-center">
              
              {/* 顶部标识行：单元、序号与短语/单词归类标识与英音标志 */}
              <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
                <span className="text-xs font-bold text-[#8C2E22] tracking-widest px-3 py-1 rounded-full bg-[#8C2E22]/5 border border-[#8C2E22]/15">
                  UNIT {selectedUnit} · 第 {String(currentWordIndex + 1).padStart(2, '0')} / {currentUnitWords.length} 词
                </span>

                {/* 短语/单词归类标识显示到这一行 */}
                {isCurrentPhrase ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                    <span>【短语】</span>
                    <span className="text-[10px] opacity-80">多词短语 · 停顿 3.5s</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#55473A] bg-[#EFE9DD] border border-[#DDD0BE] px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C6652]" />
                    <span>【单词】</span>
                    <span className="text-[10px] opacity-80">单词 · 停顿 3.0s</span>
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
                  onClick={handleSpeakCurrentCard}
                  className={`p-2.5 sm:p-3 rounded-full transition-all cursor-pointer ${
                    isSpeakingCurrent || repeatPhase !== 'idle'
                      ? 'bg-[#8C2E22] text-white shadow-md scale-105 ring-2 ring-[#8C2E22]/30'
                      : 'bg-[#F2ECE1] hover:bg-[#E8DFD0] text-[#8C2E22] border border-[#DDD1C0]'
                  }`}
                  title="朗读当前词（两遍英式英文，单词停顿3秒，短语停顿3.5秒）"
                >
                  <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
                </button>
              </div>

              {/* ====== 英文和中文的中间添加英语的黑色字体的音标 ====== */}
              {activeWordItem.phonetic && (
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

              {/* 朗读与停顿状态反馈（单词停顿3秒，短语停顿3.5秒） */}
              <div className="h-7 flex items-center justify-center mb-1 font-sans">
                {repeatPhase === 'round1' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#8C2E22] bg-[#8C2E22]/10 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5" />
                    正在朗读英文 (第 1 遍)
                  </span>
                )}
                {repeatPhase === 'pause1' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#7C6652] bg-[#EFE8DC]">
                    {isCurrentPhrase ? '停顿中（短语停止 3.5 秒）' : '停顿中（单词停止 3 秒）'}
                  </span>
                )}
                {repeatPhase === 'round2' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#8C2E22] bg-[#8C2E22]/10 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5" />
                    重复朗读英文 (第 2 遍)
                  </span>
                )}
                {repeatPhase === 'pause2' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-[#7C6652] bg-[#EFE8DC]">
                    {isCurrentPhrase ? '停顿中（短语停止 3.5 秒）' : '停顿中（单词停止 3 秒）'}
                  </span>
                )}
              </div>

              {/* 底部翻页控制（极简、协调、对称） */}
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

            {/* 单元所有单词的横向索引标签条：点击直接弹出对应的单词卡片 */}
            <div className="w-full max-w-2xl mx-auto bg-white/90 border border-[#E3D7C5] rounded-2xl p-4 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#55473A]">
                  Unit {selectedUnit} 词汇全览（点击可直接切换超大卡片）：
                </span>
                <span className="text-xs text-[#8C7A68]">
                  共 {currentUnitWords.length} 个单词/短语
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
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
                    <span>官方标准文本 · 支持0.75x慢速无连音逐词朗读</span>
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
                  onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
                  className="px-2.5 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold"
                  title="朗读语速（0.75x慢速清晰逐词 / 1.0x标准 / 1.1x快速）"
                >
                  <option value={0.75}>0.75x 慢速（清晰逐词·无连音）</option>
                  <option value={1.0}>1.0x 标准（默认）</option>
                  <option value={1.1}>1.1x 快速</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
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
                      <Volume2 className="w-4 h-4" />
                      <span>播放课文英文朗读 (清晰逐词)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 本地配套音频文件（如有） */}
            {currentUnitMediaFiles.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto py-1">
                <span className="text-xs text-[#7A6B5B] font-bold shrink-0">本地音频:</span>
                {currentUnitMediaFiles.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePlayMedia(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#DDD0BE] hover:border-[#8C2E22] text-xs font-bold text-[#231E18] transition-colors cursor-pointer shrink-0"
                  >
                    <Play className="w-3 h-3 fill-current text-[#8C2E22]" />
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            )}

            {/* 课文双语文段直接展示列表（严格按照录入课文，每段中英文对照展示） */}
            <div className="space-y-4">
              {currentChapterData.reading.paragraphs.map((para, idx) => {
                const isCurrent = currentReadingParagraph === idx;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-2xl p-5 sm:p-6 border transition-all ${
                      isCurrent
                        ? 'border-[#8C2E22] shadow-md bg-[#FFFDFB] ring-2 ring-[#8C2E22]/20'
                        : 'border-[#E3D7C5]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                        Paragraph {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          window.speechSynthesis?.cancel();
                          setCurrentReadingParagraph(idx);
                          speakEnglishOnly(para.en, readSpeed).then(() => {
                            setCurrentReadingParagraph(-1);
                          });
                        }}
                        className="text-xs text-[#78695A] hover:text-[#8C2E22] flex items-center gap-1 cursor-pointer font-bold"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>单段英式朗读</span>
                      </button>
                    </div>

                    <p
                      className={`${getEnFontSizeClass('reading')} text-[#241F1A] font-bold tracking-normal mb-3`}
                      style={{
                        fontFamily:
                          "'Microsoft YaHei', '微软雅黑', 'PingFang SC', -apple-system, sans-serif",
                      }}
                    >
                      {para.en}
                    </p>

                    {para.cn && (
                      <p
                        className={`${getCnFontSizeClass('text')} text-[#736353] pt-3 border-t border-[#F2ECE0] font-medium`}
                        style={{
                          fontFamily:
                            "'Microsoft YaHei', '微软雅黑', 'PingFang SC', sans-serif",
                        }}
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
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Listening 听力训练
                  </span>
                  {selectedUnit === 1 ? (
                    <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Headphones className="w-3 h-3 text-emerald-700" />
                      <span>配套音频: Unit1 02 Listening2.mp3</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-sans text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Headphones className="w-3 h-3 text-amber-700" />
                      <span>音频待录入（训练材料已就绪）</span>
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#231E18]">
                  {currentChapterData.listening.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {/* 语速选择器 */}
                <select
                  value={readSpeed}
                  onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
                  className="px-2.5 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold"
                  title="朗读语速（0.75x慢速清晰逐词 / 1.0x标准 / 1.1x快速）"
                >
                  <option value={0.75}>0.75x 慢速（清晰逐词·无连音）</option>
                  <option value={1.0}>1.0x 标准（默认）</option>
                  <option value={1.1}>1.1x 快速</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    const fullText = currentChapterData.listening.dialogues
                      .map((d) => `${d.speaker}: ${d.en}`)
                      .join('. ');
                    speakEnglishOnly(fullText, readSpeed);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#8C2E22] hover:bg-[#732319] text-white transition-all shadow-xs cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>在线试听对白朗读</span>
                </button>
              </div>
            </div>

            {/* 听力情景对白 */}
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
              <h4 className="text-sm font-bold text-[#231E18] flex items-center gap-2 border-b border-[#F2ECE0] pb-2">
                <Headphones className="w-4 h-4 text-[#8C2E22]" />
                <span>听力对话录音剧本 (Transcript)</span>
              </h4>

              <div className="space-y-3">
                {currentChapterData.listening.dialogues.map((dlg, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#FAF7F0] border border-[#EDE4D5]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-[#8C2E22] px-2 py-0.5 rounded bg-[#8C2E22]/10">
                        {dlg.speaker}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglishOnly(dlg.en, readSpeed)}
                        className="text-xs text-[#7A6B5B] hover:text-[#8C2E22] flex items-center gap-1 cursor-pointer font-bold"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>单句试听</span>
                      </button>
                    </div>
                    <p
                      className={`${getEnFontSizeClass('dialogue')} text-[#241F1A] mb-1 font-bold`}
                      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                    >
                      {dlg.en}
                    </p>
                    <p className={`${getCnFontSizeClass('text')} text-[#736353] font-sans pt-1 border-t border-[#F0E6D6]`}>
                      {dlg.cn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 听力理解练习题 */}
            {currentChapterData.listening.questions.length > 0 && (
              <div className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
                <h4 className="text-sm font-bold text-[#231E18] flex items-center gap-2 border-b border-[#F2ECE0] pb-2">
                  <HelpCircle className="w-4 h-4 text-[#8C2E22]" />
                  <span>听力理解小测验 (Comprehension Check)</span>
                </h4>

                <div className="space-y-4">
                  {currentChapterData.listening.questions.map((q, qIdx) => {
                    const qKey = `q-${selectedUnit}-${qIdx}`;
                    const selectedAns = userAnswers[qKey];
                    const isExplanationOpen = revealedExplanations[qKey];

                    return (
                      <div key={qIdx} className="p-4 rounded-xl border border-[#E8DFC9] bg-[#FAF8F3]">
                        <p
                          className="text-sm sm:text-base font-bold text-[#231E18] mb-3"
                          style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                        >
                          {qIdx + 1}. {q.question}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 font-sans">
                          {q.options.map((opt) => {
                            const optKey = opt.charAt(0);
                            const isChosen = selectedAns === optKey;
                            const isCorrect = optKey === q.answer;

                            let btnStyle = 'bg-white text-[#4A3F33] border-[#DDD0BE] hover:bg-[#F2ECE0]';
                            if (selectedAns) {
                              if (isCorrect) {
                                btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold';
                              } else if (isChosen) {
                                btnStyle = 'bg-red-100 border-red-400 text-red-900 font-bold';
                              }
                            }

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setUserAnswers((prev) => ({ ...prev, [qKey]: optKey }));
                                  setRevealedExplanations((prev) => ({ ...prev, [qKey]: true }));
                                }}
                                className={`text-left text-xs sm:text-sm p-2.5 rounded-lg border transition-all cursor-pointer ${btnStyle}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {isExplanationOpen && (
                          <div className="p-3 rounded-lg bg-[#EFE9DD] border border-[#DDD3C2] text-xs space-y-1 font-sans animate-fade-in">
                            <div className="font-bold text-[#8C2E22] flex items-center gap-1">
                              <span>参考正确答案：{q.answer}</span>
                              {selectedAns === q.answer ? ' (回答正确！)' : ' (继续加油！)'}
                            </div>
                            <p className="text-[#55473A] leading-relaxed">{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. 口语表达分类面板 (Speaking) */}
        {activeTab === 'speaking' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Speaking 口语交际
                  </span>
                  {selectedUnit === 1 ? (
                    <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Mic className="w-3 h-3 text-emerald-700" />
                      <span>配套音频: Unit1 03 Speaking3.mp3</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-sans text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Mic className="w-3 h-3 text-amber-700" />
                      <span>支持全篇连读与单句试听 · 发音已就绪</span>
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#231E18]">
                  {currentChapterData.speaking.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={readSpeed}
                  onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
                  className="px-2.5 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold"
                  title="朗读语速（0.75x慢速清晰逐词 / 1.0x标准 / 1.1x快速）"
                >
                  <option value={0.75}>0.75x 慢速（清晰逐词·无连音）</option>
                  <option value={1.0}>1.0x 标准（默认）</option>
                  <option value={1.1}>1.1x 快速</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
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
                      <span>暂停口语朗读</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>播放口语全篇情景演练</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 情景对话演练 */}
            {currentChapterData.speaking.situations.map((sit, sIdx) => (
              <div key={sIdx} className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-[#F2ECE0] pb-2">
                  <h4 className="text-sm font-bold text-[#8C2E22] flex items-center gap-2">
                    <Mic className="w-4 h-4" />
                    <span>情景演练：{sit.topic}</span>
                  </h4>
                </div>

                <div className="space-y-3">
                  {sit.dialogue.map((d, dIdx) => {
                    const isCurrent = currentSpeakingDialogueIndex === (sIdx * 100 + dIdx);
                    return (
                      <div
                        key={dIdx}
                        className={`p-3.5 rounded-xl border transition-all flex flex-col gap-1 ${
                          isCurrent
                            ? 'bg-[#FFFDFB] border-[#8C2E22] shadow-md ring-2 ring-[#8C2E22]/20'
                            : 'bg-[#FAF7F0] border-[#ECE2D2]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#8C2E22] px-2 py-0.5 rounded bg-[#8C2E22]/10">
                            {d.speaker}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              window.speechSynthesis?.cancel();
                              speakEnglishOnly(`${d.speaker}: ${d.en}`, readSpeed);
                            }}
                            className="text-xs text-[#7A6B5B] hover:text-[#8C2E22] flex items-center gap-1 cursor-pointer font-bold"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>示范发音</span>
                          </button>
                        </div>
                        <p
                          className={`${getEnFontSizeClass('dialogue')} text-[#241F1A] font-bold`}
                          style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                        >
                          {d.en}
                        </p>
                        <p className={`${getCnFontSizeClass('text')} text-[#736353] font-sans pt-1 border-t border-[#F0E6D6]`}>{d.cn}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* 常用高频地道表达 */}
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-5 sm:p-6 shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-[#231E18] flex items-center gap-2 border-b border-[#F2ECE0] pb-2">
                <span>高频口语表达句型 (Useful Expressions)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                {currentChapterData.speaking.usefulExpressions.map((exp, idx) => (
                  <div
                    key={idx}
                    onClick={() => speakEnglishOnly(exp.en, readSpeed)}
                    className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E5DAC8] hover:border-[#8C2E22] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold text-[#8C2E22]">Expression {(idx + 1).toString().padStart(2, '0')}</span>
                      <Volume2 className="w-3.5 h-3.5 text-[#8C2E22] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p
                      className={`${getEnFontSizeClass('dialogue')} font-bold text-[#241F1A] mb-0.5`}
                      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                    >
                      {exp.en}
                    </p>
                    <p className={`${getCnFontSizeClass('text')} text-[#736353]`}>{exp.cn}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. 文化聚焦分类面板 (Focusing on culture) */}
        {activeTab === 'focusing' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Focusing on culture 文化聚焦
                  </span>
                  {selectedUnit === 1 ? (
                    <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Landmark className="w-3 h-3 text-emerald-700" />
                      <span>配套音频: Unit1 04 Focusing on culture4.mp3</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-sans text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Landmark className="w-3 h-3 text-amber-700" />
                      <span>音频待录入（文献已就绪）</span>
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#231E18]">
                  {currentChapterData.focusing.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={readSpeed}
                  onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
                  className="px-2.5 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold"
                  title="朗读语速（0.75x慢速清晰逐词 / 1.0x标准 / 1.1x快速）"
                >
                  <option value={0.75}>0.75x 慢速（清晰逐词·无连音）</option>
                  <option value={1.0}>1.0x 标准（默认）</option>
                  <option value={1.1}>1.1x 快速</option>
                </select>

                <button
                  type="button"
                  onClick={() => startChapterTextSequence(currentChapterData.focusing.paragraphs)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#8C2E22] hover:bg-[#732319] text-white transition-all shadow-xs cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>朗读文化专题全文</span>
                </button>
              </div>
            </div>

            {/* 双语篇章 */}
            <div className="space-y-4">
              {currentChapterData.focusing.paragraphs.map((para, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E3D7C5]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                      Section {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglishOnly(para.en, readSpeed)}
                      className="text-xs text-[#78695A] hover:text-[#8C2E22] flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>单段朗读</span>
                    </button>
                  </div>
                  <p
                    className={`${getEnFontSizeClass('reading')} text-[#241F1A] mb-3 font-bold`}
                    style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                  >
                    {para.en}
                  </p>
                  <p className={`${getCnFontSizeClass('text')} text-[#736353] pt-3 border-t border-[#F2ECE0] font-sans`}>
                    {para.cn}
                  </p>
                </div>
              ))}
            </div>

            {/* 文化深度启示 */}
            {currentChapterData.focusing.culturalInsight && (
              <div className="bg-[#FDFBF7] border-2 border-[#DFD4C2] rounded-2xl p-5 sm:p-6 shadow-xs font-sans">
                <div className="flex items-center gap-2 mb-2 text-sm font-bold text-[#8C2E22]">
                  <Landmark className="w-4 h-4" />
                  <span>文化纵深与时代启示 (Cultural Insight)</span>
                </div>
                <p className={`${getCnFontSizeClass('text')} text-[#4E4134]`}>
                  {currentChapterData.focusing.culturalInsight}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 6. 跨学科拓展分类面板 (Cross-curricular connection) */}
        {activeTab === 'cross' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                    Unit {selectedUnit} · Cross-curricular 跨学科
                  </span>
                  <span className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
                    {currentChapterData.cross.subject}
                  </span>
                  {selectedUnit === 1 ? (
                    <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Globe className="w-3 h-3 text-emerald-700" />
                      <span>配套音频: Unit1 05 Cross-curricular connection5.mp3</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-sans text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Globe className="w-3 h-3 text-amber-700" />
                      <span>音频待录入（文献已就绪）</span>
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#231E18]">
                  {currentChapterData.cross.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={readSpeed}
                  onChange={(e) => setReadSpeed(parseFloat(e.target.value))}
                  className="px-2.5 py-2 rounded-xl text-xs bg-[#FAF6EC] border border-[#DDD0BE] text-[#44382B] cursor-pointer font-bold"
                  title="朗读语速（0.75x慢速清晰逐词 / 1.0x标准 / 1.1x快速）"
                >
                  <option value={0.75}>0.75x 慢速（清晰逐词·无连音）</option>
                  <option value={1.0}>1.0x 标准（默认）</option>
                  <option value={1.1}>1.1x 快速</option>
                </select>

                <button
                  type="button"
                  onClick={() => startChapterTextSequence(currentChapterData.cross.paragraphs)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#8C2E22] hover:bg-[#732319] text-white transition-all shadow-xs cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>朗读跨学科全文</span>
                </button>
              </div>
            </div>

            {/* 双语篇章 */}
            <div className="space-y-4">
              {currentChapterData.cross.paragraphs.map((para, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E3D7C5]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#8C2E22]/10">
                      Paragraph {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglishOnly(para.en, readSpeed)}
                      className="text-xs text-[#78695A] hover:text-[#8C2E22] flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>单段朗读</span>
                    </button>
                  </div>
                  <p
                    className={`${getEnFontSizeClass('reading')} text-[#241F1A] mb-3 font-bold`}
                    style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                  >
                    {para.en}
                  </p>
                  <p className={`${getCnFontSizeClass('text')} text-[#736353] pt-3 border-t border-[#F2ECE0] font-sans`}>
                    {para.cn}
                  </p>
                </div>
              ))}
            </div>

            {/* 跨学科知识链接 */}
            {currentChapterData.cross.knowledgeLink && (
              <div className="bg-[#F8F5EE] border-2 border-[#DFD3BE] rounded-2xl p-5 sm:p-6 shadow-xs font-sans">
                <div className="flex items-center gap-2 mb-2 text-sm font-bold text-[#8C2E22]">
                  <Globe className="w-4 h-4" />
                  <span>学科原理与知识串联 (Knowledge Link)</span>
                </div>
                <p className={`${getCnFontSizeClass('text')} text-[#4E4134]`}>
                  {currentChapterData.cross.knowledgeLink}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 7. 阳光学评分类面板 (Sunshine) */}
        {activeTab === 'sunshine' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E3D7C5] rounded-2xl p-4 sm:p-5 shadow-xs flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#231E18]">
                  Unit {selectedUnit} 阳光学评配套资料
                </h3>
                <p className="text-xs text-[#7A6B5B] mt-0.5">
                  单元习题讲解、听力原文与训练音频
                </p>
              </div>
            </div>

            {currentUnitMediaFiles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {currentUnitMediaFiles.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E3D8C6] rounded-xl p-4 flex flex-col justify-between hover:border-[#8C2E22] transition-colors"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded bg-[#8C2E22]/10 text-[#8C2E22] text-xs font-bold font-mono">
                        Unit {item.unitNumber}
                      </span>
                      <h4 className="font-bold text-[#231E18] text-sm sm:text-base mt-2 mb-1">
                        {item.title}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-[#F0E8DC] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handlePlayMedia(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#8C2E22] hover:bg-[#732319] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>播放音频</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 bg-white border border-dashed border-[#D5C7B2] rounded-2xl flex flex-col items-center justify-center text-center p-4">
                <BookOpen className="w-10 h-10 text-[#8C2E22] mb-2" />
                <h4 className="text-sm font-bold text-[#231E18] mb-1">
                  当前单元暂无阳光学评音频
                </h4>
                <p className="text-xs text-[#7A6B5B] max-w-sm mb-3">
                  点击顶栏「批量选本地文件」或「关联桌面文件夹」，导入包含“阳光/学评”字样的音频文件即可在此播放。
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* 秒级中英双向翻译器独立全屏/浮层交互 */}
      {showTranslatorModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-fade-in">
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF7F0] rounded-3xl shadow-2xl border border-[#DFD3BF] relative">
            <InstantTranslator onBack={() => setShowTranslatorModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};
