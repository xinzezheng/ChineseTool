import React, { useState } from 'react';
import {
  X,
  ScrollText,
  Landmark,
  Globe2,
  Calendar,
  Search,
  BookOpen,
  Award,
  ChevronRight,
  ShieldAlert,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  DOMESTIC_HISTORICAL_SYSTEMS,
  FOREIGN_HISTORICAL_SYSTEMS,
  HistoricalSystemEntry,
  ForeignCountryGroup,
} from '../data/historicalSystemsData';

interface HistoricalSystemsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToTimelineEvent?: (title: string) => void;
}

export const HistoricalSystemsModal: React.FC<HistoricalSystemsModalProps> = ({
  isOpen,
  onClose,
  onJumpToTimelineEvent,
}) => {
  const [activeTab, setActiveTab] = useState<'domestic' | 'foreign'>('domestic');
  const [domesticPeriodIdx, setDomesticPeriodIdx] = useState<number>(0);
  const [selectedCountryId, setSelectedCountryId] = useState<string>(FOREIGN_HISTORICAL_SYSTEMS[0].id);
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  if (!isOpen) return null;

  const currentCountry =
    FOREIGN_HISTORICAL_SYSTEMS.find((c) => c.id === selectedCountryId) || FOREIGN_HISTORICAL_SYSTEMS[0];

  // 搜索过滤
  const filterSystem = (sys: HistoricalSystemEntry) => {
    if (!searchKeyword.trim()) return true;
    const q = searchKeyword.trim().toLowerCase();
    return (
      sys.name.toLowerCase().includes(q) ||
      sys.specificTime.toLowerCase().includes(q) ||
      sys.coreMechanism.toLowerCase().includes(q) ||
      sys.historicalImpact.toLowerCase().includes(q) ||
      sys.gradeBadge.toLowerCase().includes(q)
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs font-serif animate-fadeIn">
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[860px] bg-[#FAF7F0] border-2 border-[#DCD0BC] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#241F1A]">
        {/* 顶部标题栏 */}
        <div className="flex-none h-14 px-4 sm:px-6 border-b border-[#E3D8C8] bg-[#F5EFE4] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#8A5A2B] text-white flex items-center justify-center shadow-xs">
              <ScrollText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-classical font-bold text-[#1F1C18] flex items-center gap-2">
                <span>历史制度汇编</span>
                <span className="text-[11px] font-sans px-2 py-0.5 rounded-full bg-[#FAF3E8] text-[#8A5A2B] border border-[#E8DEC8]">
                  初中七至九年级全册
                </span>
              </h2>
            </div>
          </div>

          {/* 国内 vs 国外切换 */}
          <div className="inline-flex items-center p-1 bg-[#E8DFC9] rounded-xl border border-[#D5C9B3] shadow-inner">
            <button
              type="button"
              onClick={() => {
                setActiveTab('domestic');
                setSearchKeyword('');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer ${
                activeTab === 'domestic'
                  ? 'bg-white text-[#8C2E22] shadow-xs'
                  : 'text-[#695C4C] hover:text-[#231F1B]'
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>国内历史制度（按时期）</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('foreign');
                setSearchKeyword('');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer ${
                activeTab === 'foreign'
                  ? 'bg-white text-[#2B4C7E] shadow-xs'
                  : 'text-[#695C4C] hover:text-[#231F1B]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>国外历史制度（按国家·时期提示）</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#695C4C] hover:text-[#1F1C18] hover:bg-[#EBE2D3] transition-colors cursor-pointer"
            title="关闭窗口"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 快速搜索工具条 */}
        <div className="flex-none px-4 sm:px-6 py-2.5 bg-[#FAF4EB] border-b border-[#EADBCA] flex items-center justify-between gap-3 flex-wrap">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C765C]" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="搜制度名、时期或核心机制..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-[#D8CEBC] focus:border-[#8A5A2B] rounded-lg focus:outline-none font-sans"
            />
          </div>

          <div className="text-[11px] font-sans text-[#7A6E5E] flex items-center gap-2">
            <span className="font-bold text-[#8A5A2B]">考点提示：</span>
            <span>准确识记统治制度的核心机制与当时统治时间</span>
          </div>
        </div>

        {/* 主体交互区域 */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          
          {/* ======================= 国内分支：时期列表 ======================= */}
          {activeTab === 'domestic' && (
            <>
              {/* 左侧时期选择 */}
              <div className="w-full md:w-72 md:border-r border-[#E5DAC8] bg-[#F9F6EE] flex flex-col shrink-0 overflow-hidden">
                <div className="p-3 border-b border-[#EAE0D0] bg-[#F4EFE6] text-xs font-classical font-bold text-[#7A6E5E]">
                  按历史统治时期浏览
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1.5 classical-scroll-y">
                  {DOMESTIC_HISTORICAL_SYSTEMS.map((group, idx) => {
                    const isSelected = idx === domesticPeriodIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setDomesticPeriodIdx(idx)}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#FAF2ED] border-[#8C2E22] text-[#8C2E22] shadow-xs ring-1 ring-[#8C2E22]/30'
                            : 'bg-white hover:bg-[#F5EFE6] border-[#E8DFC9] text-[#3D352B]'
                        }`}
                      >
                        <div className="space-y-0.5 truncate">
                          <div className="font-classical font-bold text-xs sm:text-sm truncate">
                            {group.period}
                          </div>
                          <div className="text-[11px] font-sans text-[#7A6E5E] truncate">
                            {group.timeRange}
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'translate-x-0.5 opacity-100' : 'opacity-40'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 右侧：展示该时期当时统治的是什么制度 */}
              <div className="flex-1 flex flex-col min-h-0 bg-[#FAF7F0] overflow-y-auto classical-scroll-y p-3 sm:p-5 space-y-4">
                <div className="bg-[#FAF3E8] border border-[#E4D5BE] rounded-xl p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-classical font-bold text-base text-[#1F1C18]">
                      {DOMESTIC_HISTORICAL_SYSTEMS[domesticPeriodIdx].period}
                    </h3>
                    <div className="text-xs font-sans text-[#8A5A2B] mt-0.5">
                      历时跨度：{DOMESTIC_HISTORICAL_SYSTEMS[domesticPeriodIdx].timeRange}
                    </div>
                  </div>
                  <span className="text-xs font-sans bg-white px-2.5 py-1 rounded-lg border border-[#DDD0BC] text-[#695C4C]">
                    共 {DOMESTIC_HISTORICAL_SYSTEMS[domesticPeriodIdx].systems.length} 项核心制度
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {DOMESTIC_HISTORICAL_SYSTEMS[domesticPeriodIdx].systems
                    .filter(filterSystem)
                    .map((sys) => (
                      <div
                        key={sys.id}
                        className="bg-white border border-[#E3D7C5] hover:border-[#8C2E22]/40 rounded-xl p-4 shadow-2xs space-y-3 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2 border-b border-[#F0E8DC] pb-2.5 flex-wrap">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-base sm:text-lg font-classical font-bold text-[#1F1C18]">
                              {sys.name}
                            </span>
                            <span className="text-[11px] font-sans px-2 py-0.5 rounded-full bg-[#FAF0ED] text-[#8C2E22] border border-[#EED0C8]">
                              {sys.gradeBadge}
                            </span>
                          </div>

                          <div className="inline-flex items-center gap-1.5 text-xs font-sans text-[#8A5A2B] bg-[#FCFAF5] px-2.5 py-1 rounded-md border border-[#EFE4D2]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>当时统治时间：{sys.specificTime}</span>
                          </div>
                        </div>

                        {/* 制度详细解析 */}
                        <div className="space-y-2 text-xs sm:text-sm font-sans">
                          <div className="p-2.5 rounded-lg bg-[#FCFAF7] border border-[#EFE5D3] leading-relaxed text-[#2C2825]">
                            <span className="font-bold text-[#8C2E22]">【当时统治制度的核心机制】</span>
                            {sys.coreMechanism}
                          </div>

                          <div className="flex items-center gap-2 text-xs text-[#6B5A49]">
                            <span className="font-bold text-[#4A3E31]">统治者/推行阶级：</span>
                            <span>{sys.rulingClass}</span>
                          </div>

                          <div className="p-2.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A] leading-relaxed">
                            <span className="font-bold">【历史地位与教材考点】：</span>
                            {sys.historicalImpact}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </>
          )}

          {/* ======================= 国外分支：先点击选择国家（带时间时期提示），再详细显示时间与制度 ======================= */}
          {activeTab === 'foreign' && (
            <>
              {/* 左侧：选择国家列表（突出时间时期提示） */}
              <div className="w-full md:w-80 md:border-r border-[#E5DAC8] bg-[#F9F6EE] flex flex-col shrink-0 overflow-hidden">
                <div className="p-3 border-b border-[#EAE0D0] bg-[#F4EFE6] text-xs font-classical font-bold text-[#7A6E5E] flex items-center justify-between">
                  <span>选择国家（带时间时期提示）</span>
                  <span className="text-[10px] font-sans text-[#8A5A2B]">点击查看详细制度</span>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2 classical-scroll-y">
                  {FOREIGN_HISTORICAL_SYSTEMS.map((country) => {
                    const isSelected = country.id === currentCountry.id;
                    return (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => setSelectedCountryId(country.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                          isSelected
                            ? 'bg-[#EFF5FC] border-[#2B4C7E] text-[#1E3A8A] shadow-xs ring-1 ring-[#2B4C7E]/30'
                            : 'bg-white hover:bg-[#F5EFE6] border-[#E8DFC9] text-[#3D352B]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-base">{country.flagOrIcon}</span>
                            <span className="font-classical font-bold text-sm">
                              {country.countryName}
                            </span>
                          </div>
                          <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'translate-x-0.5 opacity-100' : 'opacity-40'}`} />
                        </div>

                        {/* 醒目的时间时期提示，更方便用户寻找！ */}
                        <div className="text-[11px] font-sans font-bold px-2 py-1 rounded bg-[#FCFAF5] border border-[#E6DBCA] text-[#8A5A2B] leading-tight">
                          时期提示：{country.periodHint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 右侧：点击国家后，详细显示当时统治的具体时间与统治制度 */}
              <div className="flex-1 flex flex-col min-h-0 bg-[#FAF7F0] overflow-y-auto classical-scroll-y p-3 sm:p-5 space-y-4">
                
                {/* 选中国家概况 */}
                <div className="bg-[#FAF3E8] border border-[#E4D5BE] rounded-xl p-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{currentCountry.flagOrIcon}</span>
                      <h3 className="font-classical font-bold text-lg text-[#1F1C18]">
                        {currentCountry.countryName} · 当时统治制度
                      </h3>
                    </div>
                    {/* 突出展示时间时期提示 */}
                    <div className="mt-1.5 inline-block text-xs font-sans font-bold px-2.5 py-0.5 rounded-full bg-white border border-[#DDD0BC] text-[#2B4C7E]">
                      历史时期提示：{currentCountry.periodHint}
                    </div>
                    <p className="text-xs font-sans text-[#6B5A49] mt-2 leading-relaxed">
                      {currentCountry.overview}
                    </p>
                  </div>

                  <span className="text-xs font-sans bg-white px-2.5 py-1 rounded-lg border border-[#DDD0BC] text-[#695C4C] shrink-0">
                    {currentCountry.systems.length} 项制度
                  </span>
                </div>

                {/* 再次有详细的时间显示当时是什么制度在统治 */}
                <div className="space-y-4">
                  <div className="text-xs font-classical font-bold text-[#8A5A2B] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>详细统治时期与制度解析：</span>
                  </div>

                  {currentCountry.systems.filter(filterSystem).map((sys) => (
                    <div
                      key={sys.id}
                      className="bg-white border border-[#E3D7C5] hover:border-[#2B4C7E]/40 rounded-xl p-4 shadow-2xs space-y-3 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 border-b border-[#F0E8DC] pb-2.5 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base sm:text-lg font-classical font-bold text-[#1F1C18]">
                            {sys.name}
                          </span>
                          <span className="text-[11px] font-sans px-2 py-0.5 rounded-full bg-[#EFF5FC] text-[#2563EB] border border-[#BFDBFE]">
                            {sys.gradeBadge}
                          </span>
                        </div>

                        {/* 醒目的详细统治时间 */}
                        <div className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-[#1E3A8A] bg-[#EFF6FF] px-2.5 py-1 rounded-md border border-[#BFDBFE]">
                          <Clock className="w-3.5 h-3.5" />
                          <span>统治确切时间：{sys.specificTime}</span>
                        </div>
                      </div>

                      {/* 制度详细机制与考点 */}
                      <div className="space-y-2 text-xs sm:text-sm font-sans">
                        <div className="p-2.5 rounded-lg bg-[#FCFAF7] border border-[#EFE5D3] leading-relaxed text-[#2C2825]">
                          <span className="font-bold text-[#2B4C7E]">【当时统治制度的核心机制】</span>
                          {sys.coreMechanism}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#6B5A49]">
                          <span className="font-bold text-[#4A3E31]">统治者/推行阶层：</span>
                          <span>{sys.rulingClass}</span>
                        </div>

                        <div className="p-2.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A] leading-relaxed">
                          <span className="font-bold">【历史地位与教材考点】：</span>
                          {sys.historicalImpact}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};
