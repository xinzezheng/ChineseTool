// 统一跨浏览器与多端客户端 Web Speech API 增强兼容层 + 双引擎保底架构
// 彻底解决 iOS Safari, Chrome, Edge, Android 浏览器、微信/QQ/UC/百度等内置浏览器中：
// 1. voices 为空未就绪
// 2. 处于 suspended / paused 假死状态未激活
// 3. 点击播放无声音也无响应（长文本中断、未触发 onend、cancel-speak 竞争冲突）
// 4. 部分低配/限制环境 Web Speech API 完全不可用时的在线原生高清人声保底（HTML5 Audio）

let audioContext: AudioContext | null = null;
let keepAliveTimer: any = null;
let activeHtml5Audio: HTMLAudioElement | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];

// 严格对标用户上传视频（维克多英语）的教辅原声录音语速：沉稳、清晰、从容，标准 1.0x 对应 0.94 基准率
export const BASE_SPEED_BOOST_FACTOR = 0.94;

export function calculateActualRate(userRate: number = 1.0): number {
  return Math.min(2.0, Math.max(0.6, userRate * BASE_SPEED_BOOST_FACTOR));
}

// 单词与短语停顿时间动态计算：停顿时间基准——单词严格 2.7 秒，短语严格 3.5 秒
export function calculateWordPauseMs(isPhrase: boolean, userRate: number = 1.0): number {
  const baseMs = isPhrase ? 3500 : 2700;
  const rateFactor = Math.max(0.7, userRate);
  return Math.round(baseMs / rateFactor);
}

// 在用户首次或任意手势点击时彻底激活音频上下文与 TTS 引擎
export function unlockAudioContext(): void {
  try {
    if (typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        if (!audioContext || audioContext.state === 'closed') {
          audioContext = new AudioCtx();
        }
        if (audioContext.state === 'suspended') {
          audioContext.resume().catch(() => {});
        }
        // 核心技术：在 iOS Safari 与移动端播放 0.01 秒超轻微振幅缓冲，
        // 强制 CoreAudio 将音频路由由 ambient（静音模式下哑音）提升至 active playback，
        // 彻底解决手机端点击播放“毫无声音”与“静音开关误拦截”的顽疾
        try {
          const buffer = audioContext.createBuffer(1, 1, 22050);
          const source = audioContext.createBufferSource();
          source.buffer = buffer;
          source.connect(audioContext.destination);
          source.start(0);
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore
  }

  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }
  } catch {
    // ignore
  }
}

// 确保 voices 就绪加载
export function getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve([]);
      return;
    }
    if (cachedVoices.length > 0) {
      resolve(cachedVoices);
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      cachedVoices = voices;
      resolve(voices);
      return;
    }
    const handler = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handler);
      const v = window.speechSynthesis.getVoices() || [];
      if (v.length > 0) cachedVoices = v;
      resolve(v);
    };
    window.speechSynthesis.addEventListener('voiceschanged', handler);
    // 500ms 超时保底返回
    setTimeout(() => {
      window.speechSynthesis.removeEventListener('voiceschanged', handler);
      const v = window.speechSynthesis.getVoices() || [];
      if (v.length > 0) cachedVoices = v;
      resolve(v);
    }, 500);
  });
}

// 寻找最佳发音语音对象（优先英式地道，支持男女声区分匹配视频效果）
export function findBestEnglishVoice(
  voices: SpeechSynthesisVoice[],
  preferredGender?: 'male' | 'female'
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const maleNames = ['daniel', 'oliver', 'george', 'arthur', 'guy', 'david', 'mark', 'ryan', 'male'];
  const femaleNames = ['serena', 'hazel', 'stephanie', 'victoria', 'sonia', 'samantha', 'jenny', 'karen', 'zira', 'female'];

  if (preferredGender) {
    const targetNames = preferredGender === 'male' ? maleNames : femaleNames;

    // 优先匹配目标性别的英式高品质语音
    const matchedUk = voices.find(
      (v) =>
        (v.lang === 'en-GB' || v.lang === 'en_GB') &&
        targetNames.some((k) => v.name.toLowerCase().includes(k))
    );
    if (matchedUk) return matchedUk;

    // 匹配目标性别的英语自然语音
    const matchedAny = voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith('en') &&
        targetNames.some((k) => v.name.toLowerCase().includes(k))
    );
    if (matchedAny) return matchedAny;
  }

  // 1. 优先英式自然人声
  const ukNatural = voices.find(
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
  );
  if (ukNatural) return ukNatural;

  // 2. 任意英式语音
  const ukAny = voices.find(
    (v) =>
      v.lang === 'en-GB' ||
      v.lang === 'en_GB' ||
      v.name.toLowerCase().includes('united kingdom') ||
      v.name.toLowerCase().includes('british') ||
      v.name.toLowerCase().includes('uk english')
  );
  if (ukAny) return ukAny;

  // 3. 美式优质人声
  const usNatural = voices.find(
    (v) =>
      (v.lang === 'en-US' || v.lang === 'en_US') &&
      (v.name.includes('Natural') ||
        v.name.includes('Neural') ||
        v.name.includes('Google') ||
        v.name.includes('Samantha') ||
        v.name.includes('Jenny') ||
        v.name.includes('Guy'))
  );
  if (usNatural) return usNatural;

  // 4. 任意英语语音
  const anyEnglish = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  if (anyEnglish) return anyEnglish;

  return null;
}

// 启动保活定时器，防止长文本播放途中浏览器自动静音挂起
export function startSpeechKeepAlive(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  stopSpeechKeepAlive();
  keepAliveTimer = setInterval(() => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }
  }, 4500);
}

export function stopSpeechKeepAlive(): void {
  if (keepAliveTimer) {
    clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
}

// 停止所有发音（包括 Web Speech 与 HTML5 Audio 保底）
export function stopAllSpeech(): void {
  stopSpeechKeepAlive();
  if (activeHtml5Audio) {
    try {
      activeHtml5Audio.pause();
      activeHtml5Audio.currentTime = 0;
      activeHtml5Audio.src = '';
    } catch {
      // ignore
    }
    activeHtml5Audio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

// 在线真实原声人声保底播放器（当客户端 Web Speech API 哑音、崩溃、无音色或未响应时无缝切换）
export function playOnlineAudioFallback(
  text: string,
  userRate: number = 1.0,
  isBritish = true
): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      if (typeof window === 'undefined') {
        resolve(false);
        return;
      }

      // 清理前一个播放
      if (activeHtml5Audio) {
        try {
          activeHtml5Audio.pause();
        } catch {
          // ignore
        }
      }

      const cleanText = text.trim();
      if (!cleanText) {
        resolve(true);
        return;
      }

      // 有道标准词典真人发音接口（type 1: 英音, type 2: 美音）
      const typeParam = isBritish ? '1' : '2';
      const audioUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(cleanText)}&type=${typeParam}`;

      const audio = new Audio(audioUrl);
      activeHtml5Audio = audio;

      // 同步设置加速语速
      const actualRate = calculateActualRate(userRate);
      audio.playbackRate = actualRate;

      let finished = false;
      const finish = (ok: boolean) => {
        if (finished) return;
        finished = true;
        if (activeHtml5Audio === audio) {
          activeHtml5Audio = null;
        }
        resolve(ok);
      };

      // 安全超时兜底（短词最长 3.5s，长句动态加长）
      const safetyTimeoutMs = Math.max(3500, (cleanText.length / 5) * 1000 + 2000);
      const timer = setTimeout(() => {
        finish(true);
      }, safetyTimeoutMs);

      audio.onended = () => {
        clearTimeout(timer);
        finish(true);
      };

      audio.onerror = () => {
        clearTimeout(timer);
        finish(false);
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          clearTimeout(timer);
          finish(false);
        });
      }
    } catch {
      resolve(false);
    }
  });
}

export interface UniversalSpeakOptions {
  text: string;
  userRate?: number;
  lang?: string;
  gender?: 'male' | 'female';
  onStart?: () => void;
  onEnd?: () => void;
  shouldCancel?: () => boolean;
}

// 终极万能通用英文朗读函数（全端兼容、永不卡死、双引擎自动兜底）
export async function universalSpeak(options: UniversalSpeakOptions): Promise<boolean> {
  const { text, userRate = 1.0, lang = 'en-GB', gender, onStart, onEnd, shouldCancel } = options;

  if (!text || !text.trim()) {
    onEnd?.();
    return true;
  }

  if (shouldCancel && shouldCancel()) {
    return false;
  }

  // 1. 深度激活音频上下文
  unlockAudioContext();

  const cleanText = text
    .replace(/\bI'm\b/gi, 'I am')
    .replace(/\bYou're\b/gi, 'You are')
    .replace(/\bHe's\b/gi, 'He is')
    .replace(/\bShe's\b/gi, 'She is')
    .replace(/\bIt's\b/gi, 'It is')
    .replace(/\bWe're\b/gi, 'We are')
    .replace(/\bThey're\b/gi, 'They are')
    .replace(/\bThat's\b/gi, 'That is')
    .replace(/\bThere's\b/gi, 'There is')
    .replace(/\bDon't\b/gi, 'Do not')
    .replace(/\bDoesn't\b/gi, 'Does not')
    .replace(/\bDidn't\b/gi, 'Did not')
    .replace(/\bCan't\b/gi, 'Cannot')
    .replace(/(\w)-(\w)/g, '$1 $2')
    .trim();

  const actualRate = calculateActualRate(userRate);

  // 检查浏览器是否具备 Web Speech API
  const hasSpeechSynthesis = typeof window !== 'undefined' && 'speechSynthesis' in window;

  if (!hasSpeechSynthesis) {
    // 客户端完全无 TTS 支持，直接走原声 Audio 保底
    onStart?.();
    const ok = await playOnlineAudioFallback(cleanText, userRate, lang.startsWith('en'));
    onEnd?.();
    return ok;
  }

  return new Promise((resolve) => {
    let resolved = false;
    let didStartSpeaking = false;
    let fallbackTriggered = false;
    let watchdogTimer: any = null;
    let maxTimeoutTimer: any = null;

    const cleanupAndResolve = (success: boolean) => {
      if (resolved) return;
      resolved = true;
      if (watchdogTimer) clearTimeout(watchdogTimer);
      if (maxTimeoutTimer) clearTimeout(maxTimeoutTimer);
      stopSpeechKeepAlive();
      onEnd?.();
      resolve(success);
    };

    const triggerFallbackAudio = async () => {
      if (fallbackTriggered || resolved) return;
      fallbackTriggered = true;
      if (watchdogTimer) clearTimeout(watchdogTimer);
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
      const ok = await playOnlineAudioFallback(cleanText, userRate, lang.startsWith('en'));
      cleanupAndResolve(ok);
    };

    // 核心规避 Bug A：如果正在朗读或等待，先 cancel 并等待 40ms 宏任务空隙，
    // 避免 WebKit/Chrome 将新的 speak 与 cancel 当作同批次抹除
    const proceedWithSpeechSynthesis = async () => {
      if (shouldCancel && shouldCancel()) {
        cleanupAndResolve(false);
        return;
      }

      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
        await new Promise((r) => setTimeout(r, 40));
      }

      if (shouldCancel && shouldCancel()) {
        cleanupAndResolve(false);
        return;
      }

      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = lang;
      utter.rate = actualRate;
      utter.pitch = 1.0;

      // 寻找最优英语语音（优先匹配男女声设定）
      const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
      const bestVoice = findBestEnglishVoice(voices, gender);
      if (bestVoice) {
        utter.voice = bestVoice;
        utter.lang = bestVoice.lang;
      }

      utter.onstart = () => {
        didStartSpeaking = true;
        if (watchdogTimer) clearTimeout(watchdogTimer);
        startSpeechKeepAlive();
        onStart?.();
      };

      utter.onend = () => {
        cleanupAndResolve(true);
      };

      utter.onerror = (e: any) => {
        // 关键修复：主动取消或被截断的事件（'canceled' / 'interrupted'），绝不触发在线原声保底！
        // 彻底根除点击开始时旧任务报错触发保底 + 新任务又在朗读导致的“第一个词连续快速发音两次”致命 Bug！
        if (
          e?.error === 'canceled' ||
          e?.error === 'interrupted' ||
          (shouldCancel && shouldCancel())
        ) {
          cleanupAndResolve(false);
          return;
        }

        // 仅在真实未启动且遭遇严重底层错误时，由在线原声保底接管
        if (!didStartSpeaking && !fallbackTriggered) {
          utter.onstart = null;
          utter.onend = null;
          utter.onerror = null;
          triggerFallbackAudio();
        } else {
          cleanupAndResolve(false);
        }
      };

      // 看门狗：如果 1800ms 内浏览器没有触发 onstart（移动端或语音无声假死）
      // 自动切换到在线音频保底，确保必有声音且绝不与真实发音撞车
      watchdogTimer = setTimeout(() => {
        if (!didStartSpeaking && !resolved && !fallbackTriggered) {
          utter.onstart = null;
          utter.onend = null;
          utter.onerror = null;
          triggerFallbackAudio();
        }
      }, 1800);

      // 最大时长保底：根据文本长度估算，防止某些浏览器丢失 onend 导致整个队列永久卡住
      const estimatedDurationMs = Math.max(3000, (cleanText.length / 6) * 1000 + 4000);
      maxTimeoutTimer = setTimeout(() => {
        if (!resolved) {
          cleanupAndResolve(true);
        }
      }, estimatedDurationMs);

      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utter);
      } catch {
        utter.onstart = null;
        utter.onend = null;
        utter.onerror = null;
        triggerFallbackAudio();
      }
    };

    proceedWithSpeechSynthesis();
  });
}
