import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowLeft,
  Settings2,
  Check,
  Clock,
  BellRing,
  BookOpen,
  X,
  Palette,
  ListTodo,
  School,
  FileText,
  BookMarked,
  PenTool,
  Coffee,
  Droplets,
  Sparkle
} from 'lucide-react';

interface PomodoroTimerProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

type TimerMode = 'pomodoro' | 'stopwatch' | 'clock';
type PomodoroPhase = 'work' | 'break';

interface ThemeConfig {
  id: string;
  name: string;
  category: string;
  bgGradient: string;
  cardBg: string;
  textColor: string;
  accentColor: string;
  glowColor: string;
  digitBg: string;
}

const THEMES: ThemeConfig[] = [
  {
    id: 'midnight',
    name: '深邃暗夜',
    category: '极夜',
    bgGradient: 'bg-gradient-to-br from-neutral-950 via-zinc-900 to-black',
    cardBg: 'bg-white/5 border-white/10 backdrop-blur-xl',
    textColor: 'text-zinc-100',
    accentColor: 'text-amber-400 bg-amber-400/20 border-amber-400/40',
    glowColor: 'shadow-[0_0_50px_rgba(251,191,36,0.15)]',
    digitBg: 'bg-white/[0.04] border-white/10 text-white',
  },
  {
    id: 'aurora',
    name: '晨曦青竹',
    category: '青绿',
    bgGradient: 'bg-gradient-to-br from-teal-950 via-emerald-950 to-neutral-950',
    cardBg: 'bg-emerald-950/40 border-emerald-500/20 backdrop-blur-xl',
    textColor: 'text-emerald-100',
    accentColor: 'text-emerald-400 bg-emerald-400/20 border-emerald-400/40',
    glowColor: 'shadow-[0_0_50px_rgba(52,211,153,0.15)]',
    digitBg: 'bg-emerald-900/20 border-emerald-500/20 text-emerald-100',
  },
  {
    id: 'sunset',
    name: '落日晚霞',
    category: '暖橙',
    bgGradient: 'bg-gradient-to-br from-slate-950 via-rose-950 to-amber-950',
    cardBg: 'bg-rose-950/30 border-rose-500/20 backdrop-blur-xl',
    textColor: 'text-rose-100',
    accentColor: 'text-rose-400 bg-rose-400/20 border-rose-400/40',
    glowColor: 'shadow-[0_0_50px_rgba(251,113,133,0.15)]',
    digitBg: 'bg-rose-900/20 border-rose-500/20 text-rose-100',
  },
  {
    id: 'cosmos',
    name: '星辰宇宙',
    category: '星空',
    bgGradient: 'bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950',
    cardBg: 'bg-indigo-950/30 border-indigo-500/20 backdrop-blur-xl',
    textColor: 'text-indigo-100',
    accentColor: 'text-indigo-400 bg-indigo-400/20 border-indigo-400/40',
    glowColor: 'shadow-[0_0_50px_rgba(129,140,248,0.15)]',
    digitBg: 'bg-indigo-900/20 border-indigo-500/20 text-indigo-100',
  },
  {
    id: 'ricepaper',
    name: '雅致宣纸',
    category: '书卷',
    bgGradient: 'bg-gradient-to-br from-[#F5F1E8] via-[#ECE5D8] to-[#DFD6C5]',
    cardBg: 'bg-[#EAE2D2]/80 border-[#C9BC9F] backdrop-blur-md',
    textColor: 'text-[#2D2821]',
    accentColor: 'text-[#8C2E22] bg-[#8C2E22]/10 border-[#8C2E22]/30',
    glowColor: 'shadow-[0_0_50px_rgba(140,46,34,0.1)]',
    digitBg: 'bg-[#FAF7F0] border-[#D6CAB4] text-[#241E17]',
  },
];

interface TaskPreset {
  id: string;
  title: string;
  minutes: number;
  category: 'study' | 'life';
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const TASK_PRESETS: TaskPreset[] = [
  {
    id: 'class',
    title: '课堂上课与听讲',
    minutes: 45,
    category: 'study',
    icon: School,
    description: '45分钟标准课堂听讲与要点笔记',
  },
  {
    id: 'exam',
    title: '限时刷题与做卷子',
    minutes: 60,
    category: 'study',
    icon: FileText,
    description: '60分钟全真模拟试卷练习与查漏补缺',
  },
  {
    id: 'recite',
    title: '课文背诵与默写',
    minutes: 25,
    category: 'study',
    icon: BookMarked,
    description: '25分钟集中记忆古诗文与词汇',
  },
  {
    id: 'homework',
    title: '日常各科作业书写',
    minutes: 30,
    category: 'study',
    icon: PenTool,
    description: '30分钟独立完成学科练习题',
  },
  {
    id: 'break_short',
    title: '课间小休与放松眼部',
    minutes: 10,
    category: 'life',
    icon: Coffee,
    description: '10分钟闭目养神与远眺放松',
  },
  {
    id: 'water',
    title: '离座饮水与活动',
    minutes: 5,
    category: 'life',
    icon: Droplets,
    description: '5分钟补充水分与肢体伸展',
  },
  {
    id: 'clean',
    title: '整理书桌与收拾文具',
    minutes: 15,
    category: 'life',
    icon: Sparkle,
    description: '15分钟环境归纳与学习准备',
  },
];

// 纯物理上下滑动数字动效组件
interface SlidingDigitProps {
  value: number;
  digitBg: string;
  sizeClass?: string;
  isLight?: boolean;
}

function SlidingDigit({ value, digitBg, sizeClass = 'h-24 sm:h-36 w-16 sm:w-24 text-5xl sm:text-7xl', isLight }: SlidingDigitProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border shadow-lg font-bold select-none ${digitBg} ${sizeClass}`}
      style={{
        fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif",
        boxShadow: isLight
          ? 'inset 0 2px 4px rgba(0,0,0,0.04), 0 8px 16px -4px rgba(0,0,0,0.06)'
          : 'inset 0 2px 6px rgba(255,255,255,0.08), 0 10px 25px -5px rgba(0,0,0,0.5)',
      }}
    >
      <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white/15 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/25 to-transparent pointer-events-none z-10" />

      <div
        className="absolute top-0 left-0 w-full h-[1000%] flex flex-col transition-transform duration-500 will-change-transform"
        style={{
          transform: `translateY(-${value * 10}%)`,
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <div
            key={num}
            className="w-full h-[10%] shrink-0 flex items-center justify-center text-center leading-none font-bold tracking-tight"
          >
            <span>{num}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 蜂鸣/舒缓钟声合成音 (Web Audio API)
function playGentleBell(type: 'workEnd' | 'breakEnd' | 'tick' = 'workEnd') {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (type === 'tick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
      return;
    }

    const freqs = type === 'workEnd' ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25, 880];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const startTime = ctx.currentTime + idx * 0.08;
      const duration = 2.4;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.18, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  } catch {
    // 忽略未交互时的音频限制
  }
}

export function PomodoroTimer({ onBack }: PomodoroTimerProps) {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  
  const [workMinutes, setWorkMinutes] = useState<number>(25);
  const [breakMinutes, setBreakMinutes] = useState<number>(5);
  const [currentPhase, setCurrentPhase] = useState<PomodoroPhase>('work');
  
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  
  const [stopwatchSeconds, setStopwatchSeconds] = useState<number>(0);
  
  const [nowTime, setNowTime] = useState<{ hours: number; minutes: number; seconds: number; dateStr: string }>({
    hours: new Date().getHours(),
    minutes: new Date().getMinutes(),
    seconds: new Date().getSeconds(),
    dateStr: new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' }),
  });

  // 专属提醒任务目标，默认不强加任何预设，允许用户自定义
  const [focusTarget, setFocusTarget] = useState<string>('');
  const [isEditingTarget, setIsEditingTarget] = useState<boolean>(false);
  const [tempTarget, setTempTarget] = useState<string>('');

  // 主题与弹窗面板
  const [activeThemeId, setActiveThemeId] = useState<string>('midnight');
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [tickSoundEnabled, setTickSoundEnabled] = useState<boolean>(false);

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [fullscreenNotice, setFullscreenNotice] = useState<string | null>(null);

  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isPresetDrawerOpen, setIsPresetDrawerOpen] = useState<boolean>(false);

  const [showFinishedAlert, setShowFinishedAlert] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const activeTheme = useMemo(() => THEMES.find((t) => t.id === activeThemeId) || THEMES[0], [activeThemeId]);
  const isLightTheme = activeTheme.id === 'ricepaper';

  // 点击外部关闭主题菜单
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 监听全屏
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        } else if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
        setIsFullscreen(true);
        triggerNotice('已进入全屏沉浸模式 (可按 F11 或 Esc 随时退出)');
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
        setIsFullscreen(false);
      }
    } catch {
      triggerNotice('提示：您也可直接按下键盘 F11 键进入原生系统全屏');
    }
  };

  const triggerNotice = (msg: string) => {
    setFullscreenNotice(msg);
    setTimeout(() => {
      setFullscreenNotice((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // 实时时钟更新
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      setNowTime({
        hours: d.getHours(),
        minutes: d.getMinutes(),
        seconds: d.getSeconds(),
        dateStr: d.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' }),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 番茄倒计时主逻辑
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        if (mode === 'pomodoro') {
          if (tickSoundEnabled) {
            playGentleBell('tick');
          }

          setTimeLeft((prev) => {
            if (prev <= 1) {
              setIsRunning(false);
              if (soundEnabled) {
                playGentleBell(currentPhase === 'work' ? 'workEnd' : 'breakEnd');
              }
              setShowFinishedAlert(true);

              if (currentPhase === 'work') {
                setCurrentPhase('break');
                return breakMinutes * 60;
              } else {
                setCurrentPhase('work');
                return workMinutes * 60;
              }
            }
            return prev - 1;
          });
        } else if (mode === 'stopwatch') {
          setStopwatchSeconds((prev) => prev + 1);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, mode, currentPhase, workMinutes, breakMinutes, soundEnabled, tickSoundEnabled]);

  const handleTogglePlay = () => {
    if (!isRunning) {
      setIsRunning(true);
      if (!document.fullscreenElement) {
        toggleFullscreen();
      }
    } else {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    if (mode === 'pomodoro') {
      setTimeLeft(currentPhase === 'work' ? workMinutes * 60 : breakMinutes * 60);
    } else if (mode === 'stopwatch') {
      setStopwatchSeconds(0);
    }
  };

  // 选中预设任务事项
  const handleSelectPreset = (preset: TaskPreset) => {
    setWorkMinutes(preset.minutes);
    setTimeLeft(preset.minutes * 60);
    setFocusTarget(preset.title);
    setIsRunning(false);
    setCurrentPhase('work');
    setIsPresetDrawerOpen(false);
    triggerNotice(`已应用事项：${preset.title} (${preset.minutes} 分钟)`);
  };

  const applySettings = (wMin: number, bMin: number) => {
    setWorkMinutes(wMin);
    setBreakMinutes(bMin);
    setIsRunning(false);
    setCurrentPhase('work');
    setTimeLeft(wMin * 60);
    setIsSettingsOpen(false);
  };

  const displayDigits = useMemo(() => {
    let tensM = 0;
    let unitsM = 0;
    let tensS = 0;
    let unitsS = 0;

    if (mode === 'pomodoro') {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      tensM = Math.floor(minutes / 10);
      unitsM = minutes % 10;
      tensS = Math.floor(seconds / 10);
      unitsS = seconds % 10;
    } else if (mode === 'stopwatch') {
      const minutes = Math.floor(stopwatchSeconds / 60);
      const seconds = stopwatchSeconds % 60;
      tensM = Math.floor(minutes / 10);
      unitsM = minutes % 10;
      tensS = Math.floor(seconds / 10);
      unitsS = seconds % 10;
    } else if (mode === 'clock') {
      const minutes = nowTime.minutes;
      const seconds = nowTime.seconds;
      tensM = Math.floor(nowTime.hours / 10);
      unitsM = nowTime.hours % 10;
      tensS = Math.floor(minutes / 10);
      unitsS = minutes % 10;
    }

    return { tensM, unitsM, tensS, unitsS };
  }, [mode, timeLeft, stopwatchSeconds, nowTime]);

  const totalSeconds = currentPhase === 'work' ? workMinutes * 60 : breakMinutes * 60;
  const progressPercent = mode === 'pomodoro' ? Math.max(0, Math.min(100, ((totalSeconds - timeLeft) / totalSeconds) * 100)) : 0;

  return (
    <div
      ref={containerRef}
      className={`relative w-full min-h-screen flex flex-col justify-between select-none transition-colors duration-700 overflow-x-hidden ${activeTheme.bgGradient} ${activeTheme.textColor}`}
      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" }}
    >
      {/* 全屏通知 */}
      {fullscreenNotice && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[80] px-5 py-2.5 rounded-full bg-black/80 text-white text-xs sm:text-sm font-medium border border-white/20 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-300 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          <span>{fullscreenNotice}</span>
        </div>
      )}

      {/* 顶部控制栏 */}
      <header className="relative z-30 w-full px-4 sm:px-8 pt-5 pb-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => {
              if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
              }
              onBack();
            }}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${activeTheme.cardBg} hover:scale-105 active:scale-95`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-sans">返回工具箱</span>
          </button>

          {/* 模式选择 */}
          <div className={`hidden sm:flex items-center p-1 rounded-xl border ${activeTheme.cardBg}`}>
            <button
              type="button"
              onClick={() => {
                setMode('pomodoro');
                setIsRunning(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                mode === 'pomodoro' ? activeTheme.accentColor : 'opacity-60 hover:opacity-100'
              }`}
            >
              番茄专注
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('stopwatch');
                setIsRunning(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                mode === 'stopwatch' ? activeTheme.accentColor : 'opacity-60 hover:opacity-100'
              }`}
            >
              正向秒表
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('clock');
                setIsRunning(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                mode === 'clock' ? activeTheme.accentColor : 'opacity-60 hover:opacity-100'
              }`}
            >
              即时时钟
            </button>
          </div>
        </div>

        {/* 右侧：主题、声音、全屏与设置 */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* 主题选择 (可稳定点击，鼠标移走不会消失) */}
          <div className="relative" ref={themeMenuRef}>
            <button
              type="button"
              onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
              title="切换沉浸主题背景"
              className={`p-2 sm:p-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${activeTheme.cardBg} hover:scale-105 flex items-center space-x-1`}
            >
              <Palette className="w-4 h-4" />
              <span className="text-xs hidden md:inline">{activeTheme.name}</span>
            </button>

            {isThemeMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 p-2 rounded-2xl bg-neutral-900/95 border border-white/10 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="text-[11px] font-bold text-neutral-400 px-2 py-1 mb-1 border-b border-white/10 flex items-center justify-between">
                  <span>切换背景氛围</span>
                  <button
                    type="button"
                    onClick={() => setIsThemeMenuOpen(false)}
                    className="p-0.5 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1">
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        setActiveThemeId(theme.id);
                        setIsThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        activeThemeId === theme.id ? 'bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30' : 'text-neutral-300 hover:bg-white/10'
                      }`}
                    >
                      <span>{theme.name}</span>
                      <span className="text-[10px] opacity-60">{theme.category}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? '已开启提示钟声' : '已静音'}
            className={`p-2 sm:p-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${activeTheme.cardBg} hover:scale-105`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? '退出全屏 (Esc)' : '开启浏览器全屏沉浸模式 (F11)'}
            className={`p-2 sm:p-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${activeTheme.cardBg} hover:scale-105 flex items-center space-x-1`}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="text-xs hidden md:inline">{isFullscreen ? '退出全屏' : '全屏专注'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            title="时钟与提醒设置"
            className={`p-2 sm:p-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${activeTheme.cardBg} hover:scale-105`}
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 手机端模式标签条 */}
      <div className="flex sm:hidden justify-center px-4 pt-2">
        <div className={`flex items-center p-1 rounded-xl border ${activeTheme.cardBg}`}>
          <button
            type="button"
            onClick={() => {
              setMode('pomodoro');
              setIsRunning(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              mode === 'pomodoro' ? activeTheme.accentColor : 'opacity-60'
            }`}
          >
            番茄专注
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('stopwatch');
              setIsRunning(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              mode === 'stopwatch' ? activeTheme.accentColor : 'opacity-60'
            }`}
          >
            正向秒表
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('clock');
              setIsRunning(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              mode === 'clock' ? activeTheme.accentColor : 'opacity-60'
            }`}
          >
            即时时钟
          </button>
        </div>
      </div>

      {/* 核心主展示区 */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-6 max-w-4xl mx-auto w-full">
        {/* 专注目标提醒区 (完全移除强加预设与身心调整标签) */}
        <div className="text-center mb-6 sm:mb-8">
          {mode === 'clock' ? (
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md">
              <Clock className="w-4 h-4 text-teal-400" />
              <span>{nowTime.dateStr}</span>
            </div>
          ) : (
            <div className="flex items-center justify-center">
              {isEditingTarget ? (
                <div className="flex items-center space-x-2 bg-black/50 p-2 rounded-2xl border border-white/20 shadow-xl backdrop-blur-md">
                  <input
                    type="text"
                    value={tempTarget}
                    onChange={(e) => setTempTarget(e.target.value)}
                    placeholder="输入要提醒的专注目标 / 事项要点..."
                    maxLength={40}
                    className="bg-transparent px-3 py-1 text-sm sm:text-base text-white focus:outline-hidden w-64 sm:w-80 font-sans"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFocusTarget(tempTarget.trim());
                      setIsEditingTarget(false);
                    }}
                    className="p-1.5 rounded-xl bg-amber-400 text-neutral-950 font-bold hover:bg-amber-300"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTempTarget(focusTarget);
                    setIsEditingTarget(true);
                  }}
                  className={`group flex items-center space-x-2 text-sm sm:text-base font-serif tracking-wider px-4 py-1.5 rounded-2xl transition-all hover:bg-white/10 ${
                    isLightTheme ? 'text-stone-800' : 'text-zinc-200'
                  }`}
                  title="点击自定义专注目标"
                >
                  <BookOpen className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                  {focusTarget ? (
                    <span>目标：{focusTarget}</span>
                  ) : (
                    <span className="opacity-50 italic">点击添加专注目标提醒事项...</span>
                  )}
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/10 opacity-60 group-hover:opacity-100">
                    修改
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* 动态时间展示板：滑动数字动效 (Sliding Numbers) */}
        <div className={`relative flex items-center justify-center p-6 sm:p-12 rounded-3xl sm:rounded-[2.5rem] border transition-all duration-500 ${activeTheme.cardBg} ${activeTheme.glowColor}`}>
          <div className="flex items-center space-x-2 sm:space-x-5">
            <SlidingDigit value={displayDigits.tensM} digitBg={activeTheme.digitBg} isLight={isLightTheme} />
            <SlidingDigit value={displayDigits.unitsM} digitBg={activeTheme.digitBg} isLight={isLightTheme} />

            <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-5 px-1 sm:px-2">
              <span
                className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-opacity duration-300 ${
                  isLightTheme ? 'bg-stone-800' : 'bg-white'
                } ${isRunning || mode === 'clock' ? 'animate-ping opacity-90' : 'opacity-70'}`}
              />
              <span
                className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-opacity duration-300 ${
                  isLightTheme ? 'bg-stone-800' : 'bg-white'
                } ${isRunning || mode === 'clock' ? 'animate-ping opacity-90' : 'opacity-70'}`}
              />
            </div>

            <SlidingDigit value={displayDigits.tensS} digitBg={activeTheme.digitBg} isLight={isLightTheme} />
            <SlidingDigit value={displayDigits.unitsS} digitBg={activeTheme.digitBg} isLight={isLightTheme} />
          </div>

          {mode === 'clock' && (
            <div className="absolute right-4 bottom-3 sm:right-6 sm:bottom-4 text-xs sm:text-sm font-mono opacity-60">
              {nowTime.seconds.toString().padStart(2, '0')} 秒
            </div>
          )}
        </div>

        {/* 进度条 */}
        {mode === 'pomodoro' && (
          <div className="w-full max-w-md mt-6 px-4">
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden p-0.5 backdrop-blur-xs">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-emerald-400 rounded-full transition-all duration-1000 ease-linear shadow-[0_0_12px_rgba(251,191,36,0.5)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[11px] opacity-60 mt-1.5 font-mono">
              <span>进度: {progressPercent.toFixed(0)}%</span>
              <span>剩余 {Math.floor(timeLeft / 60)} 分 {timeLeft % 60} 秒</span>
            </div>
          </div>
        )}

        {/* 底部控制按键区域：左侧重置、中间开始、右侧“预设事项”弹出库 */}
        {mode !== 'clock' ? (
          <div className="flex items-center space-x-5 sm:space-x-8 mt-8 sm:mt-10">
            <button
              type="button"
              onClick={handleReset}
              title="重置时间"
              className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${activeTheme.cardBg} hover:scale-110 active:scale-95 opacity-80 hover:opacity-100`}
            >
              <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className={`flex items-center space-x-3 px-8 sm:px-12 py-3.5 sm:py-4 rounded-2xl sm:rounded-3xl font-bold text-base sm:text-lg shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 ${
                isRunning
                  ? 'bg-rose-500/80 hover:bg-rose-600 text-white shadow-rose-500/30'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold shadow-amber-500/30'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                  <span>暂停专注</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                  <span>开始沉浸</span>
                </>
              )}
            </button>

            {/* 新的预设事项按钮 (替代旧茶杯)，可一键选择上课、做卷子等各类学习与生活预设 */}
            <button
              type="button"
              onClick={() => setIsPresetDrawerOpen(true)}
              title="预设事项与快捷任务"
              className={`flex items-center space-x-2 px-4 py-3.5 sm:py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${activeTheme.cardBg} hover:scale-105 active:scale-95 opacity-90 hover:opacity-100`}
            >
              <ListTodo className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
              <span className="text-xs sm:text-sm font-bold hidden sm:inline">预设事项</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 text-center text-xs sm:text-sm opacity-60">
            即时时钟已与本地标准时同步，静心感受时间流动
          </div>
        )}
      </main>

      {/* 底部贴士 */}
      <footer className="relative z-20 w-full py-4 text-center text-xs opacity-50 font-sans tracking-wide">
        按 <kbd className="px-1.5 py-0.5 rounded-md bg-white/10 font-mono text-[10px]">F11</kbd> 开启或退出浏览器原生全屏 • 保持专注与自律
      </footer>

      {/* 预设专注事项库侧边弹出窗口 (列表化显示学习与生活常用事项并标注分钟) */}
      {isPresetDrawerOpen && (
        <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="max-w-md w-full p-6 rounded-3xl bg-neutral-900 border border-white/15 text-white shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <ListTodo className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold">快捷预设事项</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsPresetDrawerOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              选择预设事项将自动同步设置专注时长并录入提醒目标：
            </p>

            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
              <div className="text-[11px] font-bold text-amber-400/80 uppercase tracking-wider px-1">
                📚 学习与备考预设
              </div>
              {TASK_PRESETS.filter((p) => p.category === 'study').map((preset) => {
                const IconComp = preset.icon;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className="w-full p-3 rounded-2xl bg-white/5 hover:bg-amber-400/15 border border-white/10 hover:border-amber-400/40 transition-all text-left flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 group-hover:scale-110 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-amber-300">
                          {preset.title}
                        </div>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          {preset.description}
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300 text-xs font-mono font-bold shrink-0">
                      {preset.minutes} 分钟
                    </span>
                  </button>
                );
              })}

              <div className="text-[11px] font-bold text-emerald-400/80 uppercase tracking-wider px-1 pt-3">
                ☕ 生活与休整预设
              </div>
              {TASK_PRESETS.filter((p) => p.category === 'life').map((preset) => {
                const IconComp = preset.icon;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className="w-full p-3 rounded-2xl bg-white/5 hover:bg-emerald-400/15 border border-white/10 hover:border-emerald-400/40 transition-all text-left flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-emerald-400/10 text-emerald-400 group-hover:scale-110 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-emerald-300">
                          {preset.title}
                        </div>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          {preset.description}
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 text-emerald-300 text-xs font-mono font-bold shrink-0">
                      {preset.minutes} 分钟
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPresetDrawerOpen(false)}
              className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              取消
            </button>
          </div>
        </div>
      )}

      {/* 完成提醒弹窗 */}
      {showFinishedAlert && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-neutral-900 border border-amber-400/30 text-white shadow-2xl text-center space-y-6">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-400/20 text-amber-400 flex items-center justify-center animate-bounce">
              <BellRing className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight">专注阶段完成！</h3>
              <p className="text-neutral-400 text-sm mt-2">太棒了，您刚完成了一段高效专注体验。</p>
            </div>

            {focusTarget && (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left">
                <div className="text-[11px] text-amber-400/80 font-bold uppercase tracking-wider mb-1 flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>专注提醒总结</span>
                </div>
                <div className="text-sm font-medium text-white leading-relaxed">
                  {focusTarget}
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowFinishedAlert(false);
                  setIsRunning(true);
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm transition-colors cursor-pointer"
              >
                开始下一阶段
              </button>
              <button
                type="button"
                onClick={() => setShowFinishedAlert(false)}
                className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm transition-colors cursor-pointer"
              >
                好的，知道了
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 设置面板 */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-3xl bg-neutral-900 border border-white/10 text-white shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Settings2 className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold">番茄钟与提醒个性化设置</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                专注工作时长 (分钟)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[15, 25, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => applySettings(mins, breakMinutes)}
                    className={`py-2 rounded-xl text-sm font-bold border transition-all ${
                      workMinutes === mins
                        ? 'bg-amber-400 text-neutral-950 border-amber-400 shadow-md'
                        : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
                    }`}
                  >
                    {mins} 分钟
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                修整休息时长 (分钟)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 15].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => applySettings(workMinutes, mins)}
                    className={`py-2 rounded-xl text-sm font-bold border transition-all ${
                      breakMinutes === mins
                        ? 'bg-emerald-400 text-neutral-950 border-emerald-400 shadow-md'
                        : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
                    }`}
                  >
                    {mins} 分钟
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between py-1">
                <div>
                  <div className="text-sm font-medium">到时悠扬磬声提醒</div>
                  <div className="text-xs text-neutral-400">时间结束时自动奏响空灵合成钟声</div>
                </div>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                  className="w-5 h-5 accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-1">
                <div>
                  <div className="text-sm font-medium">秒针微弱机械滴答动效音</div>
                  <div className="text-xs text-neutral-400">模拟真实机械表盘微声</div>
                </div>
                <input
                  type="checkbox"
                  checked={tickSoundEnabled}
                  onChange={(e) => setTickSoundEnabled(e.target.checked)}
                  className="w-5 h-5 accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                保存并返回
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default PomodoroTimer;
