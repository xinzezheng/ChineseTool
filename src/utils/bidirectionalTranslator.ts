// 100% 中国大陆免 VPN · 百度官方翻译 API + 纯本地离线全能映射双引擎
// 支持百度文心/通用翻译 API 实时调用，并深度融合全量核心词库 (COMPREHENSIVE_CORE_VOCAB) + 牛津词典 + 用户导入 PDF 字典

import { OXFORD_DICTIONARY_DB, OXFORD_CHINESE_LOOKUP } from '../data/oxfordDictionaryData';
import { EXPANDED_VOCAB_DB, EXPANDED_CHINESE_MAP } from '../data/expandedVocab';
import { RAW_UNIT_WORDS } from '../data/unitWordsData';
import { COMPREHENSIVE_CORE_VOCAB, COMPREHENSIVE_CHINESE_MAP } from '../data/comprehensiveCoreVocab';
import { lookupBilingualQuick, FormattedLookupResult } from '../data/englishDictionary';
import { getStoredCustomDictionary } from './pdfDictionaryParser';

export interface KeyWordDetail {
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
}

export interface TranslationResult {
  sourceText: string;
  translatedText: string;
  sourceLang: 'zh' | 'en';
  targetLang: 'zh' | 'en';
  speedMs: number;
  phonetic?: string;
  keyWords: KeyWordDetail[];
  grammarNotes?: string[];
  exampleSentences?: { en: string; cn: string }[];
  isPatternMatch?: boolean;
  dictionaryDetails?: FormattedLookupResult | null;
  provider?: 'baidu_api' | 'local_engine';
}

// 常见句型与固定搭配秒级模板库
interface SentencePattern {
  zhPattern: RegExp;
  enTemplate: string | ((match: RegExpMatchArray) => string);
  enPattern: RegExp;
  zhTemplate: string | ((match: RegExpMatchArray) => string);
  grammar: string;
}

// 常用英语不规则动词与词形还原映射表 (Irregular Verbs Lemmatization)
const IRREGULAR_VERB_MAP: Record<string, string> = {
  'am': 'be', 'is': 'be', 'are': 'be', 'was': 'be', 'were': 'be', 'been': 'be',
  'has': 'have', 'had': 'have',
  'does': 'do', 'did': 'do', 'done': 'do',
  'goes': 'go', 'went': 'go', 'gone': 'go',
  'comes': 'come', 'came': 'come',
  'sees': 'see', 'saw': 'see', 'seen': 'see',
  'takes': 'take', 'took': 'take', 'taken': 'take',
  'makes': 'make', 'made': 'make',
  'gets': 'get', 'got': 'get', 'gotten': 'get',
  'knows': 'know', 'knew': 'know', 'known': 'know',
  'thinks': 'think', 'thought': 'think',
  'says': 'say', 'said': 'say',
  'tells': 'tell', 'told': 'tell',
  'gives': 'give', 'gave': 'give', 'given': 'give',
  'finds': 'find', 'found': 'find',
  'leaves': 'leave', 'left': 'leave',
  'feels': 'feel', 'felt': 'feel',
  'buys': 'buy', 'bought': 'buy',
  'brings': 'bring', 'brought': 'bring',
  'writes': 'write', 'wrote': 'write', 'written': 'write',
  'reads': 'read',
  'speaks': 'speak', 'spoke': 'speak', 'spoken': 'speak',
  'runs': 'run', 'ran': 'run',
  'eats': 'eat', 'ate': 'eat', 'eaten': 'eat',
  'drinks': 'drink', 'drank': 'drink', 'drunk': 'drink',
  'sleeps': 'sleep', 'slept': 'sleep',
  'meets': 'meet', 'met': 'meet',
  'hears': 'hear', 'heard': 'hear',
  'teaches': 'teach', 'taught': 'teach',
  'builds': 'build', 'built': 'build',
  'spends': 'spend', 'spent': 'spend',
  'sits': 'sit', 'sat': 'sit',
  'stands': 'stand', 'stood': 'stand',
  'understands': 'understand', 'understood': 'understand',
};

const SENTENCE_PATTERNS: SentencePattern[] = [
  // 日常高频问候与基础对话
  {
    zhPattern: /^(?:你好|您好)[，, ]?(?:你好|您好)?$/i,
    enTemplate: 'Hello! How are you?',
    enPattern: /^(?:hello|hi)[, ]?(?:how are you\??)?$/i,
    zhTemplate: '你好！你好吗？',
    grammar: '日常英语标准问候用语。',
  },
  {
    zhPattern: /^你叫什么名字\??$/i,
    enTemplate: 'What is your name?',
    enPattern: /^what is your name\??$/i,
    zhTemplate: '你叫什么名字？',
    grammar: '特殊疑问句：what 引导的询问姓名句型。',
  },
  {
    zhPattern: /^我叫(.+)$/i,
    enTemplate: (m) => `My name is ${m[1].trim()}.`,
    enPattern: /^my name is (.+)$/i,
    zhTemplate: (m) => `我的名字是${m[1].trim()}。`,
    grammar: '自我介绍标准句型：My name is...',
  },
  {
    zhPattern: /^你是哪里人\??|^你来自哪里\??$/i,
    enTemplate: 'Where are you from?',
    enPattern: /^where are you from\??$/i,
    zhTemplate: '你来自哪里？',
    grammar: '特殊疑问句：where 引导询问出生地或国籍。',
  },
  {
    zhPattern: /^我来自(.+)$/i,
    enTemplate: (m) => `I come from ${m[1].trim()}.`,
    enPattern: /^i come from (.+)|^i am from (.+)$/i,
    zhTemplate: (m) => `我来自${m[1] || m[2]}。`,
    grammar: 'come from / be from + 地名，表示“来自某地”。',
  },
  {
    zhPattern: /^今天天气(?:真好|很好|怎么样)\??$/i,
    enTemplate: 'The weather is very nice today.',
    enPattern: /^the weather is (?:very )?nice today\.?$/i,
    zhTemplate: '今天天气非常好。',
    grammar: '系表结构：主语 (The weather) + is + 形容词 (nice)。',
  },
  {
    zhPattern: /^我是一名?学生$/i,
    enTemplate: 'I am a student.',
    enPattern: /^i am a student\.?$/i,
    zhTemplate: '我是一名学生。',
    grammar: '主系表基本句型：I am a student.',
  },
  {
    zhPattern: /^他是(?:一名)?老师$/i,
    enTemplate: 'He is a teacher.',
    enPattern: /^he is a teacher\.?$/i,
    zhTemplate: '他是一名老师。',
    grammar: '主系表句型，不定冠词 a 修饰单数可数名词。',
  },

  // 经典名言与中考重点句式
  {
    zhPattern: /熟能生巧/i,
    enTemplate: 'Practice makes perfect.',
    enPattern: /practice makes perfect/i,
    zhTemplate: '熟能生巧。',
    grammar: '经典英语谚语，动词单三形式与名词搭配。',
  },
  {
    zhPattern: /有志者事竟成/i,
    enTemplate: 'Where there is a will, there is a way.',
    enPattern: /where there is a will,? there is a way/i,
    zhTemplate: '有志者，事竟成。',
    grammar: 'where 引导的地点状语从句，表达恒心与毅力。',
  },
  {
    zhPattern: /不仅(.+?)[，, ]而且(.+)/i,
    enTemplate: (m) => `Not only ${m[1].trim()} but also ${m[2].trim()}.`,
    enPattern: /not only (.+?) but also (.+)/i,
    zhTemplate: (m) => `不仅${m[1].trim()}，而且${m[2].trim()}。`,
    grammar: 'Not only... but also... 连接并列结构，遵循并列平行原则。',
  },
  {
    zhPattern: /越(.+?)[，, ]就?越(.+)/i,
    enTemplate: (m) => `The more ${m[1].trim()}, the more ${m[2].trim()}.`,
    enPattern: /the (?:more|better|faster|harder) (.+?), the (?:more|better|faster|harder) (.+)/i,
    zhTemplate: (m) => `越${m[1].trim()}，就越${m[2].trim()}。`,
    grammar: 'The + 比较级..., the + 比较级... 经典中考句型。',
  },
  {
    zhPattern: /做(.+?)对我们来说是?(?:很|非常)?重要的?/i,
    enTemplate: (m) => `It is very important for us to ${m[1].trim()}.`,
    enPattern: /it is (?:very )?important for us to (.+)/i,
    zhTemplate: (m) => `对我们来说，${m[1].trim()}是非常重要的。`,
    grammar: 'It is + adj. + for sb. + to do sth. 形式主语中考必考句型。',
  },
  {
    zhPattern: /保护环境[，, ]人人有责/i,
    enTemplate: "Protecting the environment is everyone's responsibility.",
    enPattern: /protecting the environment is everyone'?s responsibility/i,
    zhTemplate: '保护环境，人人有责。',
    grammar: '动名词短语 Protecting the environment 作主语。',
  },
];

// 本地内存极速倒排哈希映射表
const LOCAL_WORD_MAP = new Map<string, { en: string; cn: string; phonetic: string; pos: string }>();
const LOCAL_CN_MAP = new Map<string, { en: string; cn: string; phonetic: string; pos: string }>();

let isMapInitialized = false;

export function initLocalMaps(forceReload = false) {
  if (isMapInitialized && !forceReload) return;
  isMapInitialized = true;
  LOCAL_WORD_MAP.clear();
  LOCAL_CN_MAP.clear();

  // 1. 全量核心基础词汇库 (COMPREHENSIVE_CORE_VOCAB) 优先装载
  for (const [key, val] of Object.entries(COMPREHENSIVE_CORE_VOCAB)) {
    const k = key.toLowerCase();
    LOCAL_WORD_MAP.set(k, {
      en: val.en,
      cn: val.cn,
      phonetic: val.phonetic || `/${val.en}/`,
      pos: val.pos,
    });
  }
  for (const [cnKey, val] of Object.entries(COMPREHENSIVE_CHINESE_MAP)) {
    LOCAL_CN_MAP.set(cnKey, {
      en: val.en,
      cn: val.cn,
      phonetic: val.phonetic || `/${val.en}/`,
      pos: val.pos,
    });
  }

  // 2. Oxford 词典
  for (const [key, val] of Object.entries(OXFORD_DICTIONARY_DB)) {
    const k = key.toLowerCase();
    if (!LOCAL_WORD_MAP.has(k)) {
      LOCAL_WORD_MAP.set(k, {
        en: val.word,
        cn: val.directChinese || '',
        phonetic: val.phonetic || '',
        pos: val.pos || 'n./v.',
      });
    }
  }
  for (const [cnKey, item] of Object.entries(OXFORD_CHINESE_LOOKUP)) {
    const wordEntry = LOCAL_WORD_MAP.get(item.word.toLowerCase());
    if (wordEntry && !LOCAL_CN_MAP.has(cnKey)) {
      LOCAL_CN_MAP.set(cnKey, wordEntry);
    }
  }

  // 3. 扩充词库 (EXPANDED_VOCAB_DB)
  for (const [key, val] of Object.entries(EXPANDED_VOCAB_DB)) {
    const k = key.toLowerCase();
    if (!LOCAL_WORD_MAP.has(k)) {
      LOCAL_WORD_MAP.set(k, {
        en: val.word,
        cn: val.directChinese || '',
        phonetic: val.phonetic || '',
        pos: val.pos || '',
      });
    }
  }
  for (const [cnKey, item] of Object.entries(EXPANDED_CHINESE_MAP)) {
    if (!LOCAL_CN_MAP.has(cnKey)) {
      const entry = LOCAL_WORD_MAP.get(item.word.toLowerCase());
      if (entry) {
        LOCAL_CN_MAP.set(cnKey, entry);
      }
    }
  }

  // 4. 教材八单元词汇 (RAW_UNIT_WORDS)
  for (const list of Object.values(RAW_UNIT_WORDS)) {
    for (const item of list) {
      const k = item.word.toLowerCase();
      if (!LOCAL_WORD_MAP.has(k)) {
        LOCAL_WORD_MAP.set(k, {
          en: item.word,
          cn: item.meaning,
          phonetic: item.phonetic || '',
          pos: item.pos || '',
        });
      }
      if (!LOCAL_CN_MAP.has(item.meaning)) {
        LOCAL_CN_MAP.set(item.meaning, {
          en: item.word,
          cn: item.meaning,
          phonetic: item.phonetic || '',
          pos: item.pos || '',
        });
      }
    }
  }

  // 5. 动态装载用户导入的 PDF/TXT 自定义字典映射库
  const userDict = getStoredCustomDictionary();
  if (userDict && userDict.items && userDict.items.length > 0) {
    for (const item of userDict.items) {
      const k = item.word.toLowerCase();
      LOCAL_WORD_MAP.set(k, {
        en: item.word,
        cn: item.meaning,
        phonetic: item.phonetic || `/${item.word}/`,
        pos: item.pos || '自定义词条',
      });
      LOCAL_CN_MAP.set(item.meaning, {
        en: item.word,
        cn: item.meaning,
        phonetic: item.phonetic || `/${item.word}/`,
        pos: item.pos || '自定义词条',
      });
    }
  }
}

// 判定语言
export function detectLanguage(text: string): 'zh' | 'en' {
  return /[\u4e00-\u9fa5]/.test(text) ? 'zh' : 'en';
}

// 英文单词词形还原辅助函数
export function lemmatizeEnglishToken(token: string): { base: string; suffix?: string } {
  const clean = token.toLowerCase().replace(/[^a-z'-]/g, '');
  if (IRREGULAR_VERB_MAP[clean]) {
    return { base: IRREGULAR_VERB_MAP[clean] };
  }
  if (clean.endsWith('ies')) return { base: clean.slice(0, -3) + 'y', suffix: 'ies' };
  if (clean.endsWith('es')) return { base: clean.slice(0, -2), suffix: 'es' };
  if (clean.endsWith('s') && clean.length > 3) return { base: clean.slice(0, -1), suffix: 's' };
  if (clean.endsWith('ing') && clean.length > 4) {
    return { base: clean.slice(0, -3), suffix: 'ing' };
  }
  if (clean.endsWith('ed') && clean.length > 4) {
    return { base: clean.slice(0, -2), suffix: 'ed' };
  }
  if (clean.endsWith('ly') && clean.length > 4) {
    return { base: clean.slice(0, -2), suffix: 'ly' };
  }
  return { base: clean };
}

// 提取核心词汇解析与音标
export function extractKeyWordDetails(enSentence: string): KeyWordDetail[] {
  initLocalMaps();
  const tokens = enSentence
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  const seen = new Set<string>();
  const results: KeyWordDetail[] = [];

  for (const token of tokens) {
    if (seen.has(token)) continue;
    seen.add(token);

    let match = LOCAL_WORD_MAP.get(token);
    if (!match) {
      const lem = lemmatizeEnglishToken(token);
      match = LOCAL_WORD_MAP.get(lem.base);
    }

    if (match) {
      results.push({
        word: match.en,
        phonetic: match.phonetic || `/${match.en}/`,
        pos: match.pos || '词汇',
        meaning: match.cn,
      });
    }
    if (results.length >= 8) break;
  }

  return results;
}

// 极速中文字符串分词与英译映射
function translateChineseSegmentGreedy(text: string): { translated: string; keyWords: KeyWordDetail[] } {
  const resultWords: string[] = [];
  const keyWords: KeyWordDetail[] = [];
  const seenKw = new Set<string>();

  let i = 0;
  const maxWordLen = 8;

  while (i < text.length) {
    const char = text[i];
    if (/^[，。！？、；：“”‘’（）《》\s.,!?;:()]+$/.test(char)) {
      resultWords.push(char === '，' ? ', ' : char === '。' ? '. ' : char === '？' ? '? ' : char === '！' ? '! ' : ' ');
      i++;
      continue;
    }

    let matched = false;
    for (let len = Math.min(maxWordLen, text.length - i); len >= 1; len--) {
      const sub = text.substr(i, len);
      const entry = LOCAL_CN_MAP.get(sub);
      if (entry) {
        resultWords.push(entry.en);
        if (!seenKw.has(entry.en)) {
          seenKw.add(entry.en);
          keyWords.push({
            word: entry.en,
            phonetic: entry.phonetic || `/${entry.en}/`,
            pos: entry.pos || '词汇',
            meaning: entry.cn,
          });
        }
        i += len;
        matched = true;
        break;
      }
    }

    if (!matched) {
      i++;
    }
  }

  const enSentence = resultWords.join(' ').replace(/\s+([,.\?!])/g, '$1').trim();
  const capitalized = enSentence ? enSentence.charAt(0).toUpperCase() + enSentence.slice(1) : '';
  const finalSentence = capitalized && !/[,.\?!]$/.test(capitalized) ? `${capitalized}.` : capitalized;

  return {
    translated: finalSentence || 'Translation completed.',
    keyWords,
  };
}

// 极速英文字符串分词与汉译映射
function translateEnglishSentenceGreedy(text: string): { translated: string; keyWords: KeyWordDetail[] } {
  const tokens = text.split(/([.,!?;:\s]+)/);
  const translatedSegments: string[] = [];
  const keyWords: KeyWordDetail[] = [];
  const seenKw = new Set<string>();

  for (const rawToken of tokens) {
    const clean = rawToken.trim().toLowerCase();
    if (!clean) {
      translatedSegments.push(rawToken);
      continue;
    }
    if (/^[.,!?;:]+$/.test(clean)) {
      translatedSegments.push(clean === ',' ? '，' : clean === '.' ? '。' : clean === '?' ? '？' : clean === '!' ? '！' : clean);
      continue;
    }

    let match = LOCAL_WORD_MAP.get(clean);
    if (!match) {
      const lem = lemmatizeEnglishToken(clean);
      match = LOCAL_WORD_MAP.get(lem.base);
    }

    if (match) {
      const cleanCn = match.cn.split(/[，,；;（(]/)[0].trim();
      translatedSegments.push(cleanCn);
      if (!seenKw.has(match.en)) {
        seenKw.add(match.en);
        keyWords.push({
          word: match.en,
          phonetic: match.phonetic || `/${match.en}/`,
          pos: match.pos || '词汇',
          meaning: match.cn,
        });
      }
    } else {
      translatedSegments.push(rawToken);
    }
  }

  const rawChinese = translatedSegments.join('').replace(/\s+/g, '');
  return {
    translated: rawChinese || '正在快速重构中文语义...',
    keyWords,
  };
}

// 异步调用后端百度翻译 API
async function fetchBaiduApiTranslation(q: string, from: string, to: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ q, from, to }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.translatedText) {
        return data.translatedText;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

// 极速秒级中英双向翻译主函数（百度 API + 纯本地离线全能映射双引擎）
export async function instantBilingualTranslate(
  rawInput: string,
  forceDirection?: 'auto' | 'zh-to-en' | 'en-to-zh'
): Promise<TranslationResult> {
  const startTime = performance.now();
  initLocalMaps();

  const text = rawInput.trim();
  if (!text) {
    return {
      sourceText: '',
      translatedText: '',
      sourceLang: 'en',
      targetLang: 'zh',
      speedMs: 0,
      keyWords: [],
    };
  }

  let sourceLang: 'zh' | 'en' = 'en';
  let targetLang: 'zh' | 'en' = 'zh';

  if (forceDirection === 'zh-to-en') {
    sourceLang = 'zh';
    targetLang = 'en';
  } else if (forceDirection === 'en-to-zh') {
    sourceLang = 'en';
    targetLang = 'zh';
  } else {
    sourceLang = detectLanguage(text);
    targetLang = sourceLang === 'zh' ? 'en' : 'zh';
  }

  // 1. 若为单字或短词，提取完整四部词典卡
  const isSingleWord =
    (sourceLang === 'en' && text.split(/\s+/).length <= 3) ||
    (sourceLang === 'zh' && text.length <= 6);

  const dictResult: FormattedLookupResult | null = isSingleWord
    ? lookupBilingualQuick(text)
    : null;

  // 2. 经典高频句型优先命中
  for (const pattern of SENTENCE_PATTERNS) {
    if (sourceLang === 'zh') {
      const match = text.match(pattern.zhPattern);
      if (match) {
        const trans = typeof pattern.enTemplate === 'function' ? pattern.enTemplate(match) : pattern.enTemplate;
        const keyWords = extractKeyWordDetails(trans);
        const elapsed = Math.round(performance.now() - startTime);
        return {
          sourceText: text,
          translatedText: trans,
          sourceLang: 'zh',
          targetLang: 'en',
          speedMs: Math.max(1, elapsed),
          keyWords,
          grammarNotes: [pattern.grammar],
          isPatternMatch: true,
          exampleSentences: [{ en: trans, cn: text }],
          dictionaryDetails: dictResult,
          provider: 'local_engine',
        };
      }
    } else {
      const match = text.match(pattern.enPattern);
      if (match) {
        const trans = typeof pattern.zhTemplate === 'function' ? pattern.zhTemplate(match) : pattern.zhTemplate;
        const keyWords = extractKeyWordDetails(text);
        const elapsed = Math.round(performance.now() - startTime);
        return {
          sourceText: text,
          translatedText: trans,
          sourceLang: 'en',
          targetLang: 'zh',
          speedMs: Math.max(1, elapsed),
          keyWords,
          grammarNotes: [pattern.grammar],
          isPatternMatch: true,
          exampleSentences: [{ en: text, cn: trans }],
          dictionaryDetails: dictResult,
          provider: 'local_engine',
        };
      }
    }
  }

  // 3. 单个词条精确哈希匹配（0 ~ 1ms）
  const lowerText = text.toLowerCase();
  if (sourceLang === 'en') {
    let direct = LOCAL_WORD_MAP.get(lowerText);
    if (!direct) {
      const lem = lemmatizeEnglishToken(lowerText);
      direct = LOCAL_WORD_MAP.get(lem.base);
    }
    if (direct && isSingleWord) {
      const elapsed = Math.round(performance.now() - startTime);
      return {
        sourceText: text,
        translatedText: direct.cn,
        sourceLang: 'en',
        targetLang: 'zh',
        speedMs: Math.max(1, elapsed),
        phonetic: direct.phonetic,
        keyWords: [
          {
            word: direct.en,
            phonetic: direct.phonetic,
            pos: direct.pos,
            meaning: direct.cn,
          },
        ],
        grammarNotes: [`词性标注：${direct.pos}`, '本地核心映射库与词典精确命中。'],
        exampleSentences: [
          {
            en: `The teacher explained the key usage of "${direct.en}".`,
            cn: `老师讲解了 "${direct.en}" 的核心用法。`,
          },
        ],
        dictionaryDetails: dictResult,
        provider: 'local_engine',
      };
    }
  } else {
    const direct = LOCAL_CN_MAP.get(text);
    if (direct && isSingleWord) {
      const elapsed = Math.round(performance.now() - startTime);
      return {
        sourceText: text,
        translatedText: direct.en,
        sourceLang: 'zh',
        targetLang: 'en',
        speedMs: Math.max(1, elapsed),
        phonetic: direct.phonetic,
        keyWords: [
          {
            word: direct.en,
            phonetic: direct.phonetic,
            pos: direct.pos,
            meaning: direct.cn,
          },
        ],
        grammarNotes: [`对应英文词性：${direct.pos}`, '中考地道标准英汉映射。'],
        exampleSentences: [
          {
            en: `Remember to use "${direct.en}" correctly in your sentences.`,
            cn: `记得在造句中准确使用 "${direct.en}"。`,
          },
        ],
        dictionaryDetails: dictResult,
        provider: 'local_engine',
      };
    }
  }

  // 4. 尝试异步调用百度翻译 API 进行精准高阶翻译
  const apiPromise = fetchBaiduApiTranslation(text, sourceLang, targetLang);

  // 本地离线备选分词生成（0ms 兜底）
  const localFallback =
    sourceLang === 'en'
      ? translateEnglishSentenceGreedy(text)
      : translateChineseSegmentGreedy(text);

  let finalTranslation = localFallback.translated;
  let finalProvider: 'baidu_api' | 'local_engine' = 'local_engine';

  try {
    const apiResult = await apiPromise;
    if (apiResult) {
      finalTranslation = apiResult;
      finalProvider = 'baidu_api';
    }
  } catch {
    // 降级使用本地离线翻译
  }

  const keyWords =
    sourceLang === 'en' ? extractKeyWordDetails(text) : localFallback.keyWords;

  const elapsed = Math.round(performance.now() - startTime);

  return {
    sourceText: text,
    translatedText: finalTranslation,
    sourceLang,
    targetLang,
    speedMs: Math.max(1, elapsed),
    keyWords,
    grammarNotes: [
      finalProvider === 'baidu_api'
        ? '已通过百度翻译 API 完成高精度智能互译。'
        : '已通过本地全量词典与句法映射引擎完成毫秒级直出。',
    ],
    exampleSentences: [
      {
        en: sourceLang === 'en' ? text : finalTranslation,
        cn: sourceLang === 'en' ? finalTranslation : text,
      },
    ],
    dictionaryDetails: dictResult,
    provider: finalProvider,
  };
}

// 统一标准英式发音语音合成（en-GB，纯净饱满，无网络依赖）
export function speakBritishEnglish(text: string, rate = 0.84): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-GB';
      utter.rate = rate;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const ukVoice =
        voices.find(
          (v) =>
            (v.lang === 'en-GB' || v.lang === 'en_GB') &&
            (v.name.includes('Natural') ||
              v.name.includes('Online') ||
              v.name.includes('Neural') ||
              v.name.includes('Google') ||
              v.name.includes('Daniel') ||
              v.name.includes('Oliver') ||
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
        voices.find((v) => v.lang.startsWith('en'));

      if (ukVoice) {
        utter.voice = ukVoice;
      }

      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}
