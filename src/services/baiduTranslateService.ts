// 智谱大模型 (GLM-4) 翻译核心服务与 LocalStorage 本地极速缓存引擎
// 严格接入智谱 BigModel API (https://docs.bigmodel.cn/cn/api/introduction)，提供极速高质量中英互译

export interface TranslationCacheEntry {
  key: string;
  sourceText: string;
  translatedText: string;
  from: string;
  to: string;
  timestamp: number;
}

const STORAGE_CACHE_KEY = 'bigmodel_translate_cache_v1';
const MAX_CACHE_ITEMS = 1000;

// 自动清理旧版遗留的错误缓存（彻底防止 KongFu 等旧缓存影响体验）
try {
  if (typeof window !== 'undefined' && window.localStorage) {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('baidu_translate') || k.includes('KongFu'))) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  }
} catch {
  // ignore
}

// 获取规范化缓存 Key
function generateCacheKey(text: string, from: string, to: string): string {
  return `${from}->${to}:${text.trim().toLowerCase()}`;
}

// 1. 读取本地缓存
export function getCachedTranslation(
  text: string,
  from: string,
  to: string
): TranslationCacheEntry | null {
  try {
    const raw = localStorage.getItem(STORAGE_CACHE_KEY);
    if (!raw) return null;
    const cacheMap: Record<string, TranslationCacheEntry> = JSON.parse(raw);
    const key = generateCacheKey(text, from, to);
    return cacheMap[key] || null;
  } catch {
    return null;
  }
}

// 2. 写入本地缓存（自动淘汰最早的条目，防止 localStorage 溢出）
export function setCachedTranslation(
  text: string,
  from: string,
  to: string,
  translatedText: string
): void {
  try {
    const raw = localStorage.getItem(STORAGE_CACHE_KEY);
    const cacheMap: Record<string, TranslationCacheEntry> = raw ? JSON.parse(raw) : {};
    const key = generateCacheKey(text, from, to);

    cacheMap[key] = {
      key,
      sourceText: text.trim(),
      translatedText: translatedText.trim(),
      from,
      to,
      timestamp: Date.now(),
    };

    // 超过上限则修剪最早的条目
    const entries = Object.values(cacheMap);
    if (entries.length > MAX_CACHE_ITEMS) {
      entries.sort((a, b) => b.timestamp - a.timestamp);
      const prunedMap: Record<string, TranslationCacheEntry> = {};
      entries.slice(0, MAX_CACHE_ITEMS).forEach((item) => {
        prunedMap[item.key] = item;
      });
      localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(prunedMap));
    } else {
      localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(cacheMap));
    }
  } catch {
    // ignore
  }
}

// 3. 获取所有已缓存的历史记录列表
export function getAllCachedTranslations(): TranslationCacheEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_CACHE_KEY);
    if (!raw) return [];
    const cacheMap: Record<string, TranslationCacheEntry> = JSON.parse(raw);
    return Object.values(cacheMap).sort((a, b) => b.timestamp - a.timestamp);
  } catch {
    return [];
  }
}

// 4. 清空缓存
export function clearAllTranslationCache(): void {
  try {
    localStorage.removeItem(STORAGE_CACHE_KEY);
  } catch {
    // ignore
  }
}

// 判定源语言
export function detectTextLanguage(text: string): 'zh' | 'en' {
  return /[\u4e00-\u9fa5]/.test(text) ? 'zh' : 'en';
}

export interface BaiduTranslateResponse {
  sourceText: string;
  translatedText: string;
  from: string;
  to: string;
  fromCache: boolean;
  speedMs: number;
}

// 5. 核心翻译请求逻辑：优先读本地缓存 -> 未命中则调用百度通用文本翻译 API (文档 21) -> 存入缓存
export async function executeBaiduTranslation(
  text: string,
  forcedDirection?: 'auto' | 'zh-to-en' | 'en-to-zh',
  bypassCache = false
): Promise<BaiduTranslateResponse> {
  const startTime = performance.now();
  const trimmed = text.trim();

  if (!trimmed) {
    return {
      sourceText: '',
      translatedText: '',
      from: 'auto',
      to: 'zh',
      fromCache: false,
      speedMs: 0,
    };
  }

  // 计算源语言与目标语言
  let from = 'auto';
  let to = 'zh';

  if (forcedDirection === 'zh-to-en') {
    from = 'zh';
    to = 'en';
  } else if (forcedDirection === 'en-to-zh') {
    from = 'en';
    to = 'zh';
  } else {
    const detected = detectTextLanguage(trimmed);
    from = detected;
    to = detected === 'zh' ? 'en' : 'zh';
  }

  // 1) 检查本地 LocalStorage 缓存 (除非显式指定 bypassCache)
  if (!bypassCache) {
    const cached = getCachedTranslation(trimmed, from, to);
    if (cached && cached.translatedText) {
      const elapsed = Math.round(performance.now() - startTime);
      return {
        sourceText: trimmed,
        translatedText: cached.translatedText,
        from,
        to,
        fromCache: true,
        speedMs: Math.max(1, elapsed),
      };
    }
  }

  // 2) 未命中缓存，发起百度翻译 API 请求
  let translatedText = '';

  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: trimmed,
        from,
        to,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.translatedText) {
        translatedText = data.translatedText;
        if (data.sourceLang) from = data.sourceLang;
        if (data.targetLang) to = data.targetLang;
      }
    }
  } catch (err) {
    console.error('Baidu translate API request failed:', err);
  }

  // 若 API 返回空或异常，提供友好的直接提示
  if (!translatedText) {
    translatedText = '未能获取到翻译结果，请检查网络连接或稍后重试。';
  } else {
    // 写入本地 LocalStorage 缓存
    setCachedTranslation(trimmed, from, to, translatedText);
  }

  const elapsed = Math.round(performance.now() - startTime);

  return {
    sourceText: trimmed,
    translatedText,
    from,
    to,
    fromCache: false,
    speedMs: Math.max(1, elapsed),
  };
}

// 6. 标准英式英语语音合成（Web Speech API）
export function speakTextPronunciation(text: string, rate = 0.84): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const isEnglish = /^[a-zA-Z\s.,!?'"-]+$/.test(text.trim());
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = isEnglish ? 'en-GB' : 'zh-CN';
      utter.rate = rate;
      utter.pitch = 1.0;

      if (isEnglish) {
        const voices = window.speechSynthesis.getVoices();
        const ukVoice =
          voices.find((v) => v.lang === 'en-GB' || v.lang === 'en_GB') ||
          voices.find((v) => v.lang.startsWith('en'));
        if (ukVoice) utter.voice = ukVoice;
      }

      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}
