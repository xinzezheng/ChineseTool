import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Volume2,
  Copy,
  Check,
  Zap,
  Sparkles,
  X,
  Languages,
  Database,
  Trash2,
  Search,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import {
  executeBaiduTranslation,
  speakTextPronunciation,
  getAllCachedTranslations,
  clearAllTranslationCache,
  BaiduTranslateResponse,
  TranslationCacheEntry,
} from '../services/baiduTranslateService';

interface InstantTranslatorProps {
  onBack: () => void;
  initialQuery?: string;
  deviceMode?: 'mobile' | 'desktop';
}

export const InstantTranslator: React.FC<InstantTranslatorProps> = ({
  onBack,
  initialQuery = '',
  deviceMode = 'desktop',
}) => {
  const [inputText, setInputText] = useState(initialQuery);
  const [result, setResult] = useState<BaiduTranslateResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // 缓存历史记录抽屉与搜索
  const [showCachePanel, setShowCachePanel] = useState(false);
  const [cachedHistory, setCachedHistory] = useState<TranslationCacheEntry[]>(() =>
    getAllCachedTranslations()
  );
  const [historySearch, setHistorySearch] = useState('');

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 执行百度翻译逻辑（调用百度通用文本翻译 API 文档 21 专用通道）
  const handleTranslate = async (textToTranslate: string, forceFresh = true) => {
    const raw = textToTranslate.trim();
    if (!raw) {
      setResult(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    try {
      // 显式指定 forceFresh 为 true，直接从百度通用文本翻译 API 获取最新准确结果
      const res = await executeBaiduTranslation(raw, 'auto', forceFresh);
      setResult(res);
      // 刷新缓存记录列表
      setCachedHistory(getAllCachedTranslations());
    } catch (err) {
      console.error('Translation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 移除自动防抖翻译，改为仅在初始化传入 initialQuery 时自动执行一次，其余全凭用户点击【确认翻译】触发
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      handleTranslate(initialQuery);
    }
  }, [initialQuery]);

  // 复制译文
  const handleCopy = () => {
    if (!result?.translatedText) return;
    navigator.clipboard.writeText(result.translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 语音播报
  const handleSpeak = async (textToSpeak: string) => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
      return;
    }
    setIsPlayingAudio(true);
    await speakTextPronunciation(textToSpeak, 0.84);
    setIsPlayingAudio(false);
  };

  // 清空所有本地翻译缓存
  const handleClearCache = () => {
    if (window.confirm('确定清空本地保存的所有翻译历史缓存吗？')) {
      clearAllTranslationCache();
      setCachedHistory([]);
    }
  };

  // 过滤历史缓存列表
  const filteredHistory = cachedHistory.filter((item) => {
    if (!historySearch.trim()) return true;
    const q = historySearch.toLowerCase().trim();
    return item.sourceText.toLowerCase().includes(q) || item.translatedText.toLowerCase().includes(q);
  });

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
      <header className={`w-full h-14 px-4 sm:px-8 border-b border-[#E8DFC9] bg-[#FAF6EC] flex items-center justify-between shrink-0 ${deviceMode === 'mobile' ? 'pl-11 sm:pl-8' : ''}`}>
        <div className="flex items-center gap-3">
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
          <h1 className="text-base sm:text-lg font-bold font-classical text-[#231E18] flex items-center gap-1.5">
            <Languages className="w-5 h-5 text-[#8C2E22]" />
            <span>翻译</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* 本地缓存记录指示器与抽屉切换 */}
          <button
            type="button"
            onClick={() => setShowCachePanel(!showCachePanel)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
              showCachePanel
                ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                : 'text-[#8C2E22] bg-[#FAF3F2] hover:bg-[#F5E6E4] border-[#EED7D4]'
            }`}
            title="查看与管理本地 LocalStorage 翻译缓存"
          >
            <Database className="w-3.5 h-3.5" />
            <span>本地缓存 ({cachedHistory.length})</span>
          </button>
        </div>
      </header>

      {/* 核心工作区 */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        {/* 双栏交互卡片：输入框与百度翻译即时译文卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 左侧：输入框 */}
          <div className="bg-white border border-[#DFD5C6] rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-[#F0E8DC]">
                <span className="text-xs font-bold text-[#7A6B5B] flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5 text-[#8C2E22]" />
                  原文输入
                </span>
                {inputText && (
                  <button
                    type="button"
                    onClick={() => {
                      setInputText('');
                      setResult(null);
                    }}
                    className="text-xs text-[#9E8E7E] hover:text-red-700 transition-colors cursor-pointer p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    handleTranslate(inputText);
                  }
                }}
                placeholder="在此输入或粘贴英文/中文单词、短语或句子，点击“确认翻译”按钮进行翻译..."
                rows={5}
                className="w-full mt-3 p-2 bg-transparent text-[#231E18] text-base leading-relaxed resize-none focus:outline-none placeholder:text-[#A89A89]"
                style={{
                  fontFamily:
                    "'Microsoft YaHei', '微软雅黑', 'PingFang SC', sans-serif",
                }}
              />
            </div>

            <div className="pt-2 border-t border-[#F0E8DC] flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-[#8C7A68]">
                <span>{inputText.length} 字符</span>
                <span className="text-[#A09383]">支持 Ctrl + Enter 快捷键</span>
              </div>

              <button
                type="button"
                onClick={() => handleTranslate(inputText)}
                disabled={isLoading || !inputText.trim()}
                className="w-full py-2.5 px-4 bg-[#8C2E22] hover:bg-[#722318] active:scale-[0.99] disabled:bg-[#E2DACD] disabled:text-[#A09383] disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>正在翻译中...</span>
                  </>
                ) : (
                  <>
                    <Languages className="w-4 h-4" />
                    <span>确认翻译</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 右侧：百度翻译输出卡片 */}
          <div className="bg-[#FAF6EE] border-2 border-[#D8CABE] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between min-h-[260px] relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-[#E8DFC9]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#8C2E22]">
                    {result?.to === 'en' ? '🇬🇧 英译结果' : '🇨🇳 中文释义'}
                  </span>
                  {result && (
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        result.fromCache
                          ? 'text-emerald-800 bg-emerald-100 border border-emerald-300'
                          : 'text-amber-900 bg-amber-100 border border-amber-300'
                      }`}
                    >
                      {result.fromCache ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>本地缓存秒级命中 · 0ms</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-3 h-3 text-amber-600" />
                          <span>耗时 {result.speedMs} ms</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                {result?.translatedText && (
                  <div className="flex items-center gap-1.5">
                    {/* 发音按键 */}
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          result.to === 'en' ? result.translatedText : result.sourceText
                        )
                      }
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isPlayingAudio
                          ? 'bg-[#8C2E22] text-white border-[#8C2E22] animate-pulse'
                          : 'bg-white hover:bg-[#F2ECE0] text-[#8C2E22] border-[#DDD0BE]'
                      }`}
                      title="标准发音"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    {/* 复制 */}
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="p-1.5 rounded-lg bg-white hover:bg-[#F2ECE0] text-[#55473A] border border-[#DDD0BE] transition-colors cursor-pointer"
                      title="复制翻译结果"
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
                  </div>
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-center text-[#9E8F7F]">
                    <Sparkles className="w-8 h-8 stroke-1 text-[#C4B5A2] mb-2" />
                    <p className="text-sm">在左侧输入文本后，点击“确认翻译”即可获取智谱大模型 (GLM-4) 精译结果</p>
                    <p className="text-xs text-[#B5A695] mt-1">
                      输入英文自动翻译为中文，输入中文自动翻译为英文
                    </p>
                  </div>
                )}
              </div>
            </div>

            {result && (
              <div className="pt-3 border-t border-[#E8DFC9] flex items-center justify-between text-xs text-[#7A6A58]">
                <span>源语言: {result.from === 'zh' ? '中文' : '英语'} → 目标语言: {result.to === 'en' ? '英语' : '中文'}</span>
                <span className="text-[11px] text-[#8C2E22] font-medium bg-[#FAF3F2] px-2 py-0.5 rounded border border-[#EED7D4]">
                  智谱 GLM-4 大模型
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 本地 LocalStorage 缓存与历史翻译记录抽屉 */}
        {showCachePanel && (
          <div className="bg-white border-2 border-[#8C2E22]/25 rounded-2xl p-5 shadow-sm space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0E8DC]">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#8C2E22] text-white">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#1F1C18]">
                    本地 LocalStorage 翻译缓存中心
                  </h3>
                  <p className="text-xs text-[#7A6E5E]">
                    已缓存 {cachedHistory.length} 个历史翻译条目，相同词句再次查询时 0ms 秒出，0 API消耗
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cachedHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCache}
                    className="text-xs text-red-600 hover:text-red-800 flex items-center gap-1 cursor-pointer px-2 py-1 rounded hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>清空缓存</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowCachePanel(false)}
                  className="p-1 text-[#8C7A68] hover:text-black rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 缓存搜索 */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C7A68]" />
              <input
                type="text"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="在已缓存的词条与译文中搜索..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF7F1] border border-[#DDD0BE] rounded-xl focus:outline-none focus:border-[#8C2E22]"
              />
            </div>

            {/* 缓存列表 */}
            {filteredHistory.length > 0 ? (
              <div className="max-h-60 overflow-y-auto border border-[#E8DFC9] rounded-xl divide-y divide-[#F0E8DC]">
                {filteredHistory.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setInputText(item.sourceText);
                      setResult({
                        sourceText: item.sourceText,
                        translatedText: item.translatedText,
                        from: item.from,
                        to: item.to,
                        fromCache: true,
                        speedMs: 0,
                      });
                    }}
                    className="p-3 hover:bg-[#FAF6EE] cursor-pointer transition-colors flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <div className="font-bold text-[#1F1C18] truncate flex items-center gap-1.5">
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#8C2E22]/10 text-[#8C2E22]">
                          {item.from} → {item.to}
                        </span>
                        <span>{item.sourceText}</span>
                      </div>
                      <div className="text-[#6D5E50] truncate">{item.translatedText}</div>
                    </div>

                    <span className="text-[10px] text-[#A09282] shrink-0 font-mono">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-[#9E8E7E]">
                暂无匹配的本地缓存记录
              </div>
            )}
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
