import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Search,
  Volume2,
  AlertCircle,
  Zap,
} from 'lucide-react';
import {
  lookupBilingualQuick,
  FormattedLookupResult,
} from '../data/englishDictionary';

interface EnglishDictionaryProps {
  onBack: () => void;
}

export const EnglishDictionary: React.FC<EnglishDictionaryProps> = ({ onBack }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<FormattedLookupResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 语音播报发音（标准 Web Speech API 朗读发音）
  const handlePlayPronunciation = (wordToSpeak: string) => {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = 1.0;
      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsPlayingAudio(false);
    }
  };

  // 极速同步检索逻辑（完全基于本地内存预载 Map，毫秒级即刻返回，已移除原有的异步搜索与网络等待）
  const executeSearch = (targetText: string) => {
    const raw = targetText.trim();
    if (!raw) {
      setResult(null);
      setErrorMsg(null);
      return;
    }

    const quickResult = lookupBilingualQuick(raw);
    if (quickResult) {
      setResult(quickResult);
      setErrorMsg(null);
    } else {
      setResult(null);
      setErrorMsg('未找到对应词汇，请检查拼写或输入常用中文。');
    }
  };

  // 即时输入监听（输入字符瞬时毫秒级直出，完全无阻塞）
  const handleInputChange = (val: string) => {
    setQuery(val);
    const raw = val.trim();
    if (!raw) {
      setResult(null);
      setErrorMsg(null);
      return;
    }
    const quickResult = lookupBilingualQuick(raw);
    if (quickResult) {
      setResult(quickResult);
      setErrorMsg(null);
    } else {
      setErrorMsg(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      executeSearch(query);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FBF9F5] text-[#241F1A] font-serif flex flex-col selection:bg-[#A33526]/15 selection:text-[#A33526]">
      {/* 极简顶栏：仅返回按钮，无任何其他多余文字 */}
      <header className="w-full h-14 px-4 sm:px-8 border-b border-[#E8DFC9] bg-[#FAF6EC] flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-1 text-[11px] text-[#786B5A] bg-[#FAF4E9] px-2.5 py-1 rounded-full border border-[#E8DDCB]">
          <Zap className="w-3 h-3 text-[#B45309]" />
          <span>本地内存预载Map引擎 · 毫秒级直出</span>
        </div>
      </header>

      {/* 主体交互区域 */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center">
        {/* 纯粹极速搜索框 */}
        <div className="w-full max-w-2xl mb-8">
          <form onSubmit={handleSubmit} className="relative w-full shadow-xs rounded-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8C7E70] pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="输入中文或英文单词（即刻毫秒级直出）..."
              className="w-full pl-12 pr-24 py-3.5 sm:py-4 text-base sm:text-lg bg-white border-2 border-[#D8CEBC] focus:border-[#8C2E22] rounded-2xl focus:outline-none text-[#1F1C18] placeholder-[#9E9080] font-sans transition-all"
            />
            <button
              type="submit"
              disabled={!query.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 sm:py-2.5 rounded-xl bg-[#8C2E22] hover:bg-[#722319] text-white font-bold text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <span>查询</span>
            </button>
          </form>
        </div>

        {/* 错误提示 */}
        {errorMsg && (
          <div className="w-full max-w-2xl mb-4 p-3 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* 严格按照用户需求顺序输出，只显示用户要求的这四个部分，其他都不需要 */}
        {result && (
          <div className="w-full max-w-2xl space-y-6 pb-12 animate-in fade-in duration-150">
            {/* 1. 顶部第一部分：
                - 用户输入中文时：显示英文的单词，并给出正确的词性
                - 填写英文单词时：显示中文的意思就可以了，并且显示当前填写英文单词的词性 */}
            <div className="bg-white border border-[#E5DAC8] rounded-2xl p-5 sm:p-6 shadow-xs">
              {result.inputMode === 'chinese' ? (
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#8C2E22] bg-[#FAF1E8] px-2.5 py-0.5 rounded-md border border-[#EED9C4]">
                        词性：{result.partOfSpeech}
                      </span>
                      <span className="text-xs text-[#7A6E5E] font-sans">
                        中文查询：{query.trim() || '创新'}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-3 flex-wrap pt-1">
                      <h1 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#1F1C18]">
                        {result.word}
                      </h1>
                      <span className="text-sm font-sans text-[#8C765C] bg-[#FAF5EB] px-2.5 py-0.5 rounded-lg border border-[#E9DEC9]">
                        {result.phonetic}
                      </span>
                    </div>

                    <div className="text-base sm:text-lg text-[#231F1B] font-sans font-bold pt-1">
                      中文意思：{result.chineseMeaning}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlayPronunciation(result.word)}
                    className={`p-2.5 sm:p-3 rounded-xl border transition-all cursor-pointer shadow-2xs shrink-0 ${
                      isPlayingAudio
                        ? 'bg-[#8C2E22] text-white border-[#8C2E22] scale-105'
                        : 'bg-[#FAF4EB] hover:bg-[#F2E5D3] text-[#8C2E22] border-[#E8D9C5]'
                    }`}
                    title="朗读发音"
                  >
                    <Volume2 className="w-5 h-5 stroke-[2]" />
                  </button>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <h1 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#1F1C18]">
                        {result.word}
                      </h1>
                      <span className="text-xs font-bold text-[#8C2E22] bg-[#FAF1E8] px-2.5 py-0.5 rounded-md border border-[#EED9C4]">
                        词性：{result.partOfSpeech}
                      </span>
                      <span className="text-sm font-sans text-[#8C765C] bg-[#FAF5EB] px-2.5 py-0.5 rounded-lg border border-[#E9DEC9]">
                        {result.phonetic}
                      </span>
                    </div>

                    {/* 显示中文的意思就可以了 */}
                    <div className="text-base sm:text-lg text-[#231F1B] font-sans font-bold pt-1">
                      中文意思：{result.chineseMeaning}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlayPronunciation(result.word)}
                    className={`p-2.5 sm:p-3 rounded-xl border transition-all cursor-pointer shadow-2xs shrink-0 ${
                      isPlayingAudio
                        ? 'bg-[#8C2E22] text-white border-[#8C2E22] scale-105'
                        : 'bg-[#FAF4EB] hover:bg-[#F2E5D3] text-[#8C2E22] border-[#E8D9C5]'
                    }`}
                    title="朗读发音"
                  >
                    <Volume2 className="w-5 h-5 stroke-[2]" />
                  </button>
                </div>
              )}
            </div>

            {/* 2. 然后在下面添加：其他词性的这个单词的其他形式 */}
            <div className="bg-white border border-[#E5DAC8] rounded-2xl p-5 sm:p-6 shadow-xs">
              <div className="pb-3 mb-4 border-b border-[#F0E8DC]">
                <h2 className="text-base font-bold text-[#1F1C18]">
                  其他词性的这个单词的其他形式
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {result.otherForms.map((categoryGroup, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#EBE2D3] space-y-2"
                  >
                    <div className="text-xs font-bold text-[#8C2E22] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8C2E22]"></span>
                      <span>{categoryGroup.category}</span>
                    </div>
                    <div className="space-y-1.5 font-sans text-xs">
                      {categoryGroup.items.map((item, iIdx) => (
                        <div
                          key={iIdx}
                          className="flex items-baseline justify-between gap-2 border-b border-[#F0E9DC] pb-1"
                        >
                          <span className="font-bold text-[#1F1C18] text-sm">{item.word}</span>
                          <span className="text-[#6D5E50]">{item.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. 然后在下面就显示：相关的短语，还有固定搭配 */}
            <div className="bg-white border border-[#E5DAC8] rounded-2xl p-5 sm:p-6 shadow-xs">
              <div className="pb-3 mb-4 border-b border-[#F0E8DC]">
                <h2 className="text-base font-bold text-[#1F1C18]">
                  相关的短语与固定搭配
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.collocations.map((col, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#EBE2D3]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold font-sans text-[#1F1C18] text-sm">
                        {col.phrase}
                      </span>
                      <span className="text-[11px] font-sans text-[#8C2E22] bg-[#F5EDE1] px-2 py-0.5 rounded font-bold">
                        {col.type}
                      </span>
                    </div>
                    <div className="text-xs text-[#5C4F42] font-sans">{col.translation}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. 然后最下面才显示：造句子 */}
            <div className="bg-white border border-[#E5DAC8] rounded-2xl p-5 sm:p-6 shadow-xs">
              <div className="pb-3 mb-4 border-b border-[#F0E8DC]">
                <h2 className="text-base font-bold text-[#1F1C18]">
                  造句子
                </h2>
              </div>

              <div className="space-y-3">
                {result.sentences.map((sent, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#EBE2D3] space-y-1.5"
                  >
                    {sent.meaningTag && (
                      <div className="text-[11px] font-bold text-[#8C2E22]">
                        {sent.meaningTag}
                      </div>
                    )}
                    <div className="font-sans font-medium text-sm text-[#1F1C18] leading-relaxed">
                      {sent.en}
                    </div>
                    <div className="font-sans text-xs text-[#635546] leading-relaxed">
                      {sent.cn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default EnglishDictionary;
