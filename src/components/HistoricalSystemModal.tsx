import React, { useState } from 'react';
import { X, Landmark, Globe, Search, Calendar, User, ChevronRight, BookOpen, Layers } from 'lucide-react';
import {
  DOMESTIC_HISTORICAL_SYSTEMS,
  INTERNATIONAL_COUNTRIES_WITH_SYSTEMS,
  HistoricalSystemItem,
  CountryWithSystems,
} from '../data/historicalSystems';

interface HistoricalSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HistoricalSystemModal: React.FC<HistoricalSystemModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'domestic' | 'international'>('domestic');
  const [selectedDomesticGrade, setSelectedDomesticGrade] = useState<string>('all');
  const [selectedCountryKey, setSelectedCountryKey] = useState<string>('britain');
  const [searchQuery, setSearchQuery] = useState('');

  // 手机端二级页面状态：'list'（选择国家列表页） | 'detail'（查看该国制度详情页）
  const [mobileStep, setMobileStep] = useState<'list' | 'detail'>('list');

  if (!isOpen) return null;

  // 国内制度筛选
  const filteredDomesticSystems = DOMESTIC_HISTORICAL_SYSTEMS.filter((sys) => {
    const matchGrade = selectedDomesticGrade === 'all' || sys.gradeBook === selectedDomesticGrade;
    const matchSearch =
      !searchQuery ||
      sys.name.includes(searchQuery) ||
      sys.countryOrDynasty.includes(searchQuery) ||
      sys.coreContent.includes(searchQuery);
    return matchGrade && matchSearch;
  });

  // 国外选中国家
  const selectedCountry =
    INTERNATIONAL_COUNTRIES_WITH_SYSTEMS.find((c) => c.key === selectedCountryKey) ||
    INTERNATIONAL_COUNTRIES_WITH_SYSTEMS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-[#FAF7F0] w-full max-w-6xl h-[92vh] max-h-[880px] rounded-2xl border-2 border-[#D8CEBC] shadow-2xl flex flex-col overflow-hidden text-[#29231E]">
        {/* 顶部工具栏：精简响应式布局，绝不挤压挤爆文字 */}
        <header className="flex-none min-h-14 px-3 sm:px-6 py-2 border-b border-[#E3D8C8] bg-[#F2EBDE] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-1.5 sm:p-2 rounded-xl bg-[#2B4C7E] text-white shadow-xs shrink-0">
              <Landmark className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-serif font-bold text-[#1F1B17] flex items-center gap-1.5 truncate">
                <span>统治制度</span>
                <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-[#DCE4F0] text-[#1D3A63] font-sans font-medium">
                  {activeTab === 'domestic' ? '历代王朝统治制度' : '世界统治制度'}
                </span>
              </h2>
            </div>
          </div>

          {/* 国内/国外模式切换（简化文本为：国内、国外） */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="inline-flex items-center p-0.5 sm:p-1 bg-[#E4DAC8] rounded-xl border border-[#D5C7B2]">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('domestic');
                  setSearchQuery('');
                  setMobileStep('list');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'domestic'
                    ? 'bg-white text-[#8C2E22] shadow-xs'
                    : 'text-[#6A5E52] hover:text-[#1F1B17]'
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
                <span>国内</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('international');
                  setSearchQuery('');
                  setMobileStep('list');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'international'
                    ? 'bg-white text-[#2B4C7E] shadow-xs'
                    : 'text-[#6A5E52] hover:text-[#1F1B17]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>国外</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl bg-[#E8DFD0] hover:bg-[#DDD2C0] text-[#594C3F] transition-colors cursor-pointer shrink-0"
              title="关闭"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </header>

        {/* 次级筛选栏与搜索 */}
        <div className="flex-none px-3 sm:px-6 py-2 bg-[#FAF6EE] border-b border-[#E7DDCC] flex flex-wrap items-center justify-between gap-2">
          {activeTab === 'domestic' ? (
            <div className="flex items-center gap-1 overflow-x-auto py-0.5 scrollbar-none max-w-full">
              {[
                { id: 'all', label: '全部' },
                { id: '7上', label: '七上' },
                { id: '7下', label: '七下' },
                { id: '8上', label: '八上' },
                { id: '8下', label: '八下' },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedDomesticGrade(g.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedDomesticGrade === g.id
                      ? 'bg-[#8C2E22] text-white shadow-2xs'
                      : 'bg-[#EFE8DC] text-[#635547] hover:bg-[#E5DDCF]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="text-xs text-[#6A5D50] flex items-center gap-1 truncate">
              <span className="font-bold text-[#2B4C7E]">时期指引：</span>
              <span className="truncate">点击国家可切换至该国统治制度详情页</span>
            </div>
          )}

          {/* 实时搜索框 */}
          <div className="relative w-36 sm:w-56">
            <Search className="w-3.5 h-3.5 text-[#8C7E72] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索制度/人物..."
              className="w-full pl-7 pr-2 py-1 text-xs bg-white border border-[#D5C9B8] rounded-full focus:outline-none focus:border-[#2B4C7E] text-[#241F1A]"
            />
          </div>
        </div>

        {/* 内容主体区域：支持移动端 2 页面流畅切换 (页面 1: 选择国家/时期; 页面 2: 查看制度详情) */}
        <div className="flex-1 min-h-0 flex overflow-hidden relative">
          {activeTab === 'domestic' ? (
            // 国内历史制度流
            <main className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-3 bg-[#FAF7F0] overscroll-contain touch-pan-y">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {filteredDomesticSystems.map((sys) => (
                  <div
                    key={sys.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E3D8C8] shadow-xs space-y-3 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="text-base sm:text-lg font-serif font-bold text-[#1F1B17]">
                          <span className="text-[#8C2E22]">【{sys.name}】</span>
                        </h3>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FAF2E6] text-[#8C2E22] border border-[#EADBCA] whitespace-nowrap shrink-0">
                          {sys.periodEra}
                        </span>
                      </div>

                      <div className="space-y-1 text-xs text-[#6B5E50] mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#A33526] shrink-0" />
                          <span>统治时间：</span>
                          <strong className="text-[#231F1B] font-mono">{sys.exactTime}</strong>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Landmark className="w-3.5 h-3.5 text-[#2B4C7E] shrink-0" />
                          <span>统治政权：</span>
                          <span className="text-[#231F1B] font-medium">{sys.countryOrDynasty}</span>
                        </div>
                        {sys.keyFigures && (
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-[#5C7E3A] shrink-0" />
                            <span>代表人物：</span>
                            <span className="text-[#231F1B]">{sys.keyFigures}</span>
                          </div>
                        )}
                      </div>

                      <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#EAE1D2] text-xs sm:text-sm text-[#3E342B] leading-relaxed">
                        <span className="font-bold text-[#7A3628] block mb-1">统治制度核心机制：</span>
                        {sys.coreContent}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#EFE7D8] text-xs text-[#524538] leading-relaxed">
                      <strong className="text-[#2A231C]">历史影响：</strong>
                      {sys.historicalImpact}
                    </div>
                  </div>
                ))}
              </div>
            </main>
          ) : (
            // 国外历史制度：移动端支持页面 1 (国家列表) -> 页面 2 (详情)，完美解决无法滑动与切换页面的问题
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0 w-full">
              {/* 页面 1：选择国家与时期 (移动端下若处于 detail 步骤则隐藏，处于 list 步骤时全屏显示) */}
              <aside
                className={`w-full md:w-80 border-b md:border-b-0 md:border-r border-[#E5DAC8] bg-[#F7F3E9] overflow-y-auto p-3 space-y-2 shrink-0 overscroll-contain touch-pan-y ${
                  mobileStep === 'detail' ? 'hidden md:block' : 'block'
                }`}
              >
                <div className="text-xs font-bold text-[#7E7062] px-1 py-1 flex items-center justify-between">
                  <span>时期与国家列表</span>
                  <span className="text-[10px] text-[#2B4C7E] font-normal">点击跳转制度详情页面 →</span>
                </div>
                {INTERNATIONAL_COUNTRIES_WITH_SYSTEMS.map((country) => {
                  const isSelected = country.key === selectedCountry.key;
                  return (
                    <button
                      key={country.key}
                      type="button"
                      onClick={() => {
                        setSelectedCountryKey(country.key);
                        setMobileStep('detail');
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between active:scale-[0.98] ${
                        isSelected
                          ? 'bg-white border-[#2B4C7E] text-[#2B4C7E] shadow-sm ring-1 ring-[#2B4C7E]/20'
                          : 'bg-[#F2ECE0] hover:bg-[#EBE2D4] border-[#E0D4C2] text-[#3A332B]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif font-bold text-sm sm:text-base flex items-center gap-1.5">
                          <span>{country.flagEmoji}</span>
                          <span>{country.name}</span>
                        </span>
                        <span className="text-[11px] px-1.5 py-0.2 rounded bg-[#E4ECF7] text-[#1E3E6E] font-medium">
                          {country.systems.length} 个制度
                        </span>
                      </div>
                      <p className="text-xs text-[#7A6D5E] leading-snug font-sans">
                        时期：{country.eraHint}
                      </p>
                    </button>
                  );
                })}
              </aside>

              {/* 页面 2：统治制度详情页 (移动端点击国家后可进入此第二页面，附带明确的返回按钮) */}
              <main
                className={`flex-1 overflow-y-auto p-3 sm:p-6 bg-[#FAF7F0] space-y-3 sm:space-y-4 overscroll-contain touch-pan-y ${
                  mobileStep === 'list' ? 'hidden md:block' : 'block'
                }`}
              >
                {/* 移动端导航返回顶部栏：支持一键跳回第一页面 */}
                <div className="md:hidden flex items-center justify-between bg-[#EAE0CE] p-2 rounded-xl border border-[#DCD0BD]">
                  <button
                    type="button"
                    onClick={() => setMobileStep('list')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2B4C7E] text-white text-xs font-bold shadow-xs cursor-pointer active:scale-[0.98]"
                  >
                    <span>← 返回国家列表（页面一）</span>
                  </button>
                  <span className="text-xs font-bold text-[#2B4C7E]">
                    第 2 页：{selectedCountry.flagEmoji} {selectedCountry.name}
                  </span>
                </div>

                <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E3D8C8] shadow-xs flex items-center justify-between">
                  <div>
                    <h3 className="text-base sm:text-xl font-serif font-bold text-[#1E1A16] flex items-center gap-2">
                      <span>{selectedCountry.flagEmoji}</span>
                      <span>{selectedCountry.name} 历史制度演变</span>
                    </h3>
                    <p className="text-xs text-[#7A6E60] mt-1">{selectedCountry.regionDescription}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-lg bg-[#EBF1FA] text-[#2B4C7E] font-medium shrink-0">
                    {selectedCountry.systems.length} 个制度
                  </span>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {selectedCountry.systems.map((sys) => (
                    <div
                      key={sys.id}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E3D8C8] shadow-xs space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE7D8]">
                        <h4 className="text-base sm:text-lg font-serif font-bold text-[#2B4C7E]">
                          {sys.name}
                        </h4>
                        <div className="flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF4E6] text-[#8C5E28] border border-[#EADBCA]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>统治时间：{sys.exactTime}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#6B5E50]">
                        <div>
                          <strong>统治主体：</strong> {sys.countryOrDynasty}
                        </div>
                        {sys.keyFigures && (
                          <div>
                            <strong>代表人物：</strong> {sys.keyFigures}
                          </div>
                        )}
                      </div>

                      <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#EAE1D2] text-xs sm:text-sm text-[#3E342B] leading-relaxed">
                        <strong className="text-[#1D3A63] block mb-1">制度具体内容：</strong>
                        {sys.coreContent}
                      </div>

                      <div className="pt-1.5 text-xs text-[#524538] leading-relaxed">
                        <strong className="text-[#2A231C]">历史深远影响：</strong>
                        {sys.historicalImpact}
                      </div>
                    </div>
                  ))}
                </div>
              </main>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
