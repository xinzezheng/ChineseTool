import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

interface DecibelDetectorProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

type SoundLevel = 'quiet' | 'moderate' | 'loud' | 'extreme';

interface LevelConfig {
  key: SoundLevel;
  text: string;
  bgHex: string; // 柔和渐变色
  bgClass: string;
  pulseColor: string;
  emojis: string[];
}

const LEVEL_CONFIGS: Record<SoundLevel, LevelConfig> = {
  quiet: {
    key: 'quiet',
    text: '很好',
    bgHex: '#10B981', // 纯粹绿
    bgClass: 'bg-emerald-500',
    pulseColor: 'rgba(255, 255, 255, 0.22)',
    emojis: ['😊', '🌿', '🌱', '✨', '🍃', '🕊️'],
  },
  moderate: {
    key: 'moderate',
    text: '小声点',
    bgHex: '#F59E0B', // 柔和橙黄
    bgClass: 'bg-amber-500',
    pulseColor: 'rgba(255, 255, 255, 0.25)',
    emojis: ['🤫', '👂', '🍂', '👀', '🤐'],
  },
  loud: {
    key: 'loud',
    text: '太吵了',
    bgHex: '#EF4444', // 警示红
    bgClass: 'bg-red-500',
    pulseColor: 'rgba(255, 255, 255, 0.3)',
    emojis: ['🙉', '⚡', '🔥', '📢', '⚠️'],
  },
  extreme: {
    key: 'extreme',
    text: '啊！',
    bgHex: '#8B5CF6', // 爆表紫
    bgClass: 'bg-violet-600',
    pulseColor: 'rgba(255, 255, 255, 0.35)',
    emojis: ['😱', '💥', '🚨', '🎆', '🤯'],
  },
};

export const DecibelDetector: React.FC<DecibelDetectorProps> = ({
  onBack,
  deviceMode = 'desktop',
}) => {
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentLevel, setCurrentLevel] = useState<SoundLevel>('quiet');
  const [currentDecibel, setCurrentDecibel] = useState<number>(35);
  const [pulseScale, setPulseScale] = useState<number>(1);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // 启动麦克风检测
  const startListening = async () => {
    try {
      setErrorMessage(null);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setPermissionState('denied');
        setErrorMessage('您的浏览器暂不支持麦克风音量检测。');
        return;
      }

      // 移动端优先使用标准 audio: true 约束，提高 iOS/Android 硬件兼容度
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      mediaStreamRef.current = stream;
      setPermissionState('granted');

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.88;
      source.connect(analyser);
      analyserRef.current = analyser;

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      let smoothedDb = 35;

      const updateDecibel = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i] * dataArray[i];
        }
        const rms = Math.sqrt(sum / bufferLength);

        // 真实环境分贝换算
        const normalizedRms = rms / 255;
        const currentDb = Math.round(30 + normalizedRms * 70);

        smoothedDb = smoothedDb * 0.85 + currentDb * 0.15;
        const roundDb = Math.round(smoothedDb);
        setCurrentDecibel(roundDb);

        // 四级状态平滑映射：很好 / 小声点 / 太吵了 / 啊！
        if (roundDb < 50) {
          setCurrentLevel('quiet');
        } else if (roundDb < 65) {
          setCurrentLevel('moderate');
        } else if (roundDb < 80) {
          setCurrentLevel('loud');
        } else {
          setCurrentLevel('extreme');
        }

        // 根据声音动态缩放
        const scaleVal = 1 + (rms / 255) * 0.45;
        setPulseScale(scaleVal);

        animationFrameRef.current = requestAnimationFrame(updateDecibel);
      };

      updateDecibel();
    } catch (err) {
      console.error('Microphone access failed:', err);
      setPermissionState('denied');
      setErrorMessage('移动端未获取到麦克风权限。请点击下方“允许使用麦克风”重试。');
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  useEffect(() => {
    startListening();
    return () => {
      stopListening();
    };
  }, []);

  const config = LEVEL_CONFIGS[currentLevel];

  // 全屏漂浮 Emoji 背景阵列（随状态更换，完全覆盖全屏）
  const backgroundEmojis = React.useMemo(() => {
    const list = [];
    const emojis = config.emojis;
    for (let i = 0; i < 28; i++) {
      const emoji = emojis[i % emojis.length];
      const top = (i * 13) % 94;
      const left = ((i * 17) + 5) % 94;
      const size = 18 + (i % 5) * 6;
      const delay = (i * 0.3) % 4;
      const duration = 4 + (i % 3) * 2;
      list.push({ id: i, emoji, top, left, size, delay, duration });
    }
    return list;
  }, [currentLevel]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between select-none overflow-hidden transition-colors duration-1000 ease-in-out ${config.bgClass}`}
      style={{ backgroundColor: config.bgHex }}
    >
      {/* 全屏动态 Emoji 覆盖层 (柔和漂浮，增强全屏氛围) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-25">
        {backgroundEmojis.map((item) => (
          <div
            key={`${currentLevel}-${item.id}`}
            className="absolute transition-all duration-1000 ease-in-out animate-pulse"
            style={{
              top: `${item.top}%`,
              left: `${item.left}%`,
              fontSize: `${item.size}px`,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.duration}s`,
            }}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      {/* 左上角返回（仅电脑版显示；手机版由 App.tsx 统一控制浮动白色图标） */}
      <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 pt-6">
        {deviceMode !== 'mobile' && (
          <button
            onClick={() => {
              stopListening();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white hover:bg-white/20 font-classical text-sm sm:text-base font-bold transition-all cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            <span>返回</span>
          </button>
        )}
      </header>

      {/* 居中核心状态显示：全屏纯色，绝无额外框框，中间只显示四种情况：很好 / 小声点 / 太吵了 / 啊！ */}
      <main className="relative z-10 my-auto flex flex-col items-center justify-center text-center px-4">
        {permissionState === 'denied' ? (
          <div className="bg-white/95 rounded-2xl p-6 sm:p-8 max-w-sm shadow-2xl text-center space-y-4 text-gray-800">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-classical font-bold text-red-700">麦克风未授权</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {errorMessage || '请允许麦克风权限后使用环境分贝检测。'}
            </p>
            <button
              onClick={startListening}
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-classical font-bold cursor-pointer transition-colors shadow-sm"
            >
              点击重试授权
            </button>
          </div>
        ) : (
          <div className="relative flex flex-col items-center justify-center">
            {/* 声波动态光圈 (柔和放大扩散) */}
            <div
              className="absolute w-80 h-80 sm:w-112 sm:h-112 rounded-full pointer-events-none transition-transform duration-300 ease-out"
              style={{
                backgroundColor: config.pulseColor,
                transform: `scale(${pulseScale})`,
              }}
            />
            <div
              className="absolute w-96 h-96 sm:w-128 sm:h-128 rounded-full border border-white/20 pointer-events-none animate-ping"
              style={{ animationDuration: '3.5s' }}
            />

            {/* 核心大字：很好 / 小声点 / 太吵了 / 啊！ */}
            <h1 className="relative z-10 text-6xl sm:text-8xl md:text-9xl font-classical font-black text-white tracking-widest drop-shadow-[0_4px_20px_rgba(0,0,0,0.22)] antialiased transition-all duration-700">
              {config.text}
            </h1>

            {/* 数值变化的数字：增加字体大小伸缩或渐变的动画过渡效果 */}
            <div className="relative z-10 mt-6 sm:mt-8 flex items-baseline gap-1 text-white/90">
              <span
                className="font-mono font-bold tracking-tight transition-all duration-300 drop-shadow-md"
                style={{
                  fontSize: `${Math.min(48, Math.max(26, currentDecibel * 0.55))}px`,
                  opacity: 0.85 + (pulseScale - 1) * 0.4,
                }}
              >
                {currentDecibel}
              </span>
              <span className="text-xs sm:text-sm font-sans font-medium text-white/80">dB</span>
            </div>
          </div>
        )}
      </main>

      {/* 底部全页面统一样式：细横线 + 隔开小一点 + 一行小字 Mr.Zheng制作 */}
      <footer className="relative z-20 flex flex-col items-center justify-center pb-3 pt-1 px-6">
        <div className="w-32 h-[1px] bg-white/30 mb-1.5" />
        <div className="text-[11px] text-white/80 font-serif tracking-wider">
          Mr.Zheng制作
        </div>
      </footer>
    </div>
  );
};
