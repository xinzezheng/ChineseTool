import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Volume2,
  Copy,
  Check,
  Zap,
  ArrowRightLeft,
  BookOpen,
  Sparkles,
  X,
  Languages,
} from 'lucide-react';
import {
  instantBilingualTranslate,
  speakBritishEnglish,
  TranslationResult,
  detectLanguage,
} from '../utils/bidirectionalTranslator';

interface InstantTranslatorProps {
  onBack: () => void;
  initialQuery?: string;
}

const QUICK_SAMPLES = [
  'Practice makes perfect.',
  '成长的过程需要耐心与毅力。',
  'Where there is a will, there is a way.',
  'I am particularly fond of traditional culture.',
  '杰出人物用智慧与坚毅塑造了我们的世界。',
  'Two Geniuses Who Changed Our Understanding of the World',
];

export const InstantTranslator: React.FC<InstantTranslatorProps> = ({
  onBack,
  initialQuery = '',
}) => {
  const [inputText, setInputText] = useState(initialQuery);
  const [direction, setDirection] = useState<'auto' | 'zh-to-en' | 'en-to-zh'>('auto');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 执行翻译
  const handleTranslate = async (textToTranslate: string, dir = direction) => {
    const raw = textToTranslate.trim();
    if (!raw) {
      setResult(null);
      return;
    }
    setIsTranslating(true);
    try {
      const res = await instantBilingualTranslate(raw, dir);
      setResult(res);
    } catch {
      // ignore
    } finally {
      setIsTranslating(false);
    }
  };

  // 监听输入变化（防抖 120ms，真正实现打字即译的秒级体验）
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (!inputText.trim()) {
      setResult(null);
      return;
    }
    debounceTimerRef.current = setTimeout(() => {
      handleTranslate(inputText, direction);
    }, 120);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [inputText, direction]);

  // 复制译文
  const handleCopy = () => {
    if (!result?.translatedText) return;
    navigator.clipboard.writeText(result.translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 播放英式英语发音
  const handleSpeak = async (englishText: string) => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
      return;
    }
    setIsPlayingAudio(true);
    await speakBritishEnglish(englishText, 0.84);
    setIsPlayingAudio(false);
  };

  // 交换源语言与目标语言内容
  const handleSwap = () => {
    if (result && result.translatedText) {
      const newSource = result.translatedText;
      setInputText(newSource);
      if (direction === 'zh-to-en') setDirection('en-to-zh');
      else if (direction === 'en-to-zh') setDirection('zh-to-en');
      else {
        // auto
        const currentLang = detectLanguage(newSource);
        setDirection(currentLang === 'zh' ? 'zh-to-en' : 'en-to-zh');
      }
    }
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
      <header className="w-full h-14 px-4 sm:px-8 border-b border-[#E8DFC9] bg-[#FAF6EC] flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
          <span>返回工具箱</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#8C2E22] bg-[#8C2E22]/10 border border-[#8C2E22]/20 px-2.5 py-1 rounded-full flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>毫秒级双向直出</span>
          </span>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full hidden sm:inline-flex items-center gap-1">
            <span>🇬🇧</span>
            <span>英式标准发音 (en-GB)</span>
          </span>
        </div>
      </header>

      {/* 核心工作区 */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        
        {/* 控制横条：方向切换与模式指示 */}
        <div className="flex items-center justify-between bg-white border border-[#E3D7C5] rounded-2xl p-2 sm:p-2.5 shadow-2xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDirection('auto')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                direction === 'auto'
                  ? 'bg-[#8C2E22] text-white shadow-2xs'
                  : 'text-[#6A5A4A] hover:bg-[#FAF6EC]'
              }`}
            >
              🔄 智能双向自动识别
            </button>
            <button
              type="button"
              onClick={() => setDirection('zh-to-en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                direction === 'zh-to-en'
                  ? 'bg-[#8C2E22] text-white shadow-2xs'
                  : 'text-[#6A5A4A] hover:bg-[#FAF6EC]'
              }`}
            >
              🇨🇳 中译英 (Zh → En)
            </button>
            <button
              type="button"
              onClick={() => setDirection('en-to-zh')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                direction === 'en-to-zh'
                  ? 'bg-[#8C2E22] text-white shadow-2xs'
                  : 'text-[#6A5A4A] hover:bg-[#FAF6EC]'
              }`}
            >
              🇬🇧 英译中 (En → Zh)
            </button>
          </div>

          {result && (
            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#55473A] bg-[#FAF6EC] hover:bg-[#EFE5D3] border border-[#DDD0BE] transition-colors cursor-pointer"
              title="互换源文与译文"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">互换</span>
            </button>
          )}
        </div>

        {/* 快速填入样例文本 */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[#8C7A68] shrink-0 font-medium">快速体验:</span>
          {QUICK_SAMPLES.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setInputText(sample)}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E3D7C5] hover:border-[#8C2E22] text-[#4F4336] shrink-0 transition-colors cursor-pointer truncate max-w-xs"
            >
              {sample}
            </button>
          ))}
        </div>

        {/* 双栏交互卡片：输入框与瞬时译文卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* 左侧：输入框 */}
          <div className="bg-white border border-[#DFD5C6] rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between min-h-[260px]">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0E8DC]">
              <span className="text-xs font-bold text-[#7A6B5B] flex items-center gap-1">
                <Languages className="w-3.5 h-3.5 text-[#8C2E22]" />
                {direction === 'zh-to-en'
                  ? '中文输入'
                  : direction === 'en-to-zh'
                  ? 'English Input'
                  : '原文输入（自动检测中英）'}
              </span>
              {inputText && (
                <button
                  type="button"
                  onClick={() => setInputText('')}
                  className="text-xs text-[#9E8E7E] hover:text-red-700 transition-colors cursor-pointer p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="在此输入或粘贴任何英文或中文单词、短语、整句或段落，即刻秒级呈现译文..."
              rows={6}
              className="w-full mt-3 p-2 bg-transparent text-[#231E18] text-base leading-relaxed resize-none focus:outline-none placeholder:text-[#A89A89]"
              style={{
                fontFamily:
                  "'Microsoft YaHei', '微软雅黑', 'PingFang SC', sans-serif",
              }}
            />

            <div className="flex items-center justify-between pt-2 border-t border-[#F0E8DC] text-xs text-[#8C7A68]">
              <span>{inputText.length} 字符</span>
              {inputText.trim() && (
                <span className="text-emerald-700 font-medium">⚡ 实时监听响应中</span>
              )}
            </div>
          </div>

          {/* 右侧：秒级译文输出卡片 */}
          <div className="bg-[#FAF6EE] border-2 border-[#D8CABE] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between min-h-[260px] relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-[#E8DFC9]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#8C2E22]">
                    {result?.targetLang === 'en' ? '🇬🇧 英译结果' : '🇨🇳 中文释义'}
                  </span>
                  {result && (
                    <span className="text-[11px] font-mono font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
                      ⚡ 耗时 {result.speedMs} ms · 极速直出
                    </span>
                  )}
                </div>

                {result?.translatedText && (
                  <div className="flex items-center gap-1.5">
                    {/* 英式发音按键 */}
                    {(result.targetLang === 'en' || result.sourceLang === 'en') && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            result.targetLang === 'en'
                              ? result.translatedText
                              : result.sourceText
                          )
                        }
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isPlayingAudio
                            ? 'bg-[#8C2E22] text-white border-[#8C2E22] animate-pulse'
                            : 'bg-white hover:bg-[#F2ECE0] text-[#8C2E22] border-[#DDD0BE]'
                        }`}
                        title="标准英式发音 (en-GB 0.84x 清晰适中)"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}

                    {/* 复制 */}
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="p-1.5 rounded-lg bg-white hover:bg-[#F2ECE0] text-[#55473A] border border-[#DDD0BE] transition-colors cursor-pointer"
                      title="复制翻译内容"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* 译文内容 */}
              <div className="mt-4">
                {result?.translatedText ? (
                  <div>
                    <div
                      className="text-xl sm:text-2xl font-bold text-[#231E18] leading-relaxed select-text"
                      style={{
                        fontFamily:
                          "'Microsoft YaHei', '微软雅黑', 'PingFang SC', sans-serif",
                      }}
                    >
                      {result.translatedText}
                    </div>

                    {/* 音标展示（若存在） */}
                    {result.phonetic && (
                      <div className="mt-2">
                        <span className="text-sm font-mono font-bold text-black bg-black/5 border border-black/10 px-2.5 py-0.5 rounded-md">
                          {result.phonetic}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-center text-[#9E8F7F]">
                    <Sparkles className="w-8 h-8 stroke-1 text-[#C4B5A2] mb-2" />
                    <p className="text-sm">在左侧输入内容，右侧将瞬间呈现双向精准翻译</p>
                    <p className="text-xs text-[#B5A695] mt-1">
                      支持单词、初中教材词组、句型、中考重点文段双向转换
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 语法点或例句提示 */}
            {result?.grammarNotes && result.grammarNotes.length > 0 && (
              <div className="mt-4 pt-3 border-t border-[#E8DFC9] text-xs text-[#7A6A58] space-y-1">
                {result.grammarNotes.map((note, idx) => (
                  <div key={idx} className="flex items-start gap-1">
                    <span className="text-[#8C2E22] font-bold">💡</span>
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 核心词汇抽取与详细考点分析面板（提升中考英语应用价值） */}
        {result && result.keyWords.length > 0 && (
          <div className="bg-white border border-[#DFD5C6] rounded-2xl p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#231E18] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#8C2E22]" />
                <span>核心词汇解析与英式音标卡片</span>
              </h4>
              <span className="text-xs text-[#8C7A68]">
                共识别提取 {result.keyWords.length} 个重点词
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {result.keyWords.map((kw, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF6EC] border border-[#E3D7C5] rounded-xl p-3 flex flex-col justify-between space-y-2 hover:border-[#8C2E22] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-base font-bold text-[#241F1A]"
                        style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                      >
                        {kw.word}
                      </span>
                      <span className="text-[10px] font-bold text-[#8C2E22] bg-[#8C2E22]/10 px-1.5 py-0.5 rounded">
                        {kw.pos}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => speakBritishEnglish(kw.word, 0.84)}
                      className="p-1 text-[#8C2E22] hover:bg-[#EFE5D3] rounded cursor-pointer transition-colors"
                      title="朗读该词（英式发音）"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {kw.phonetic && (
                    <div className="text-xs font-mono font-bold text-black tracking-wide">
                      {kw.phonetic}
                    </div>
                  )}

                  <div className="text-xs text-[#5C4F41] font-medium leading-normal line-clamp-2">
                    {kw.meaning}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 典型双语例句 */}
        {result && result.exampleSentences && result.exampleSentences.length > 0 && (
          <div className="bg-white border border-[#DFD5C6] rounded-2xl p-5 shadow-2xs space-y-2.5">
            <h4 className="text-sm font-bold text-[#231E18]">典型中考标准双语例句</h4>
            <div className="space-y-2">
              {result.exampleSentences.map((s, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E8DFC9] flex items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <p
                      className="text-sm font-bold text-[#241F1A]"
                      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif" }}
                    >
                      {s.en}
                    </p>
                    <p className="text-xs text-[#7A6A58]">{s.cn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakBritishEnglish(s.en, 0.84)}
                    className="p-1.5 text-[#8C2E22] hover:bg-[#EFE5D3] rounded-lg cursor-pointer shrink-0"
                    title="英式朗读例句"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* 底部小署名 */}
      <footer className="w-full py-2.5 px-4 flex justify-center border-t border-[#E5DACB] bg-[#FAF7F0]/80 shrink-0">
        <div className="text-[11px] text-[#7A6E5E] tracking-wider">Mr.Zheng制作</div>
      </footer>
    </div>
  );
};
