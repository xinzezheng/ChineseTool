import React, { useState, useRef, useMemo } from 'react';
import { ArrowLeft, Search, ChevronLeft, ChevronRight, Globe2, Landmark, Clock, Calendar } from 'lucide-react';
import {
  UnifiedTimelineEvent,
  TimelineColumnGroup,
  UNIFIED_DOMESTIC_EVENTS,
  UNIFIED_INTERNATIONAL_EVENTS,
  buildTimelineGroups,
} from '../data/timelineModel';

interface HistoryTimelineProps {
  onBack: () => void;
}

export const HistoryTimeline: React.FC<HistoryTimelineProps> = ({ onBack }) => {
  // 当前分类：国内 或 国外
  const [activeRegion, setActiveRegion] = useState<'domestic' | 'international'>('domestic');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEventId, setActiveEventId] = useState<number | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  // 根据当前选择的分类，获取对应的事件列表并生成时间柱金字塔分组
  const currentEvents = useMemo(() => {
    return activeRegion === 'domestic' ? UNIFIED_DOMESTIC_EVENTS : UNIFIED_INTERNATIONAL_EVENTS;
  }, [activeRegion]);

  const timelineGroups: TimelineColumnGroup[] = useMemo(() => {
    return buildTimelineGroups(currentEvents);
  }, [currentEvents]);

  // 全局检索：支持国内与国外跨库搜索
  const cleanSearch = searchQuery.trim().toLowerCase();
  const allEvents = useMemo(() => {
    return [...UNIFIED_DOMESTIC_EVENTS, ...UNIFIED_INTERNATIONAL_EVENTS];
  }, []);

  const searchResults = useMemo(() => {
    if (!cleanSearch) return [];
    return allEvents.filter((e) => {
      const matchTitle = e.title.toLowerCase().includes(cleanSearch);
      const matchDate = e.date.toLowerCase().includes(cleanSearch);
      const matchYear = e.yearDisplay.toLowerCase().includes(cleanSearch);
      return matchTitle || matchDate || matchYear;
    });
  }, [cleanSearch, allEvents]);

  // 点击搜索结果跳转
  const scrollToEvent = (ev: UnifiedTimelineEvent) => {
    if (ev.region !== activeRegion) {
      setActiveRegion(ev.region);
    }
    setActiveEventId(ev.id);
    setIsSearching(false);

    // 延迟片刻等待 DOM 切换
    setTimeout(() => {
      const targetElement = document.getElementById(`timeline-event-${ev.id}`);
      if (targetElement && scrollContainerRef.current) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }, 100);
  };

  // 鼠标拖拽横向滚动
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // 滚轮横向滑动
  const handleWheel = (e: React.WheelEvent) => {
    if (scrollContainerRef.current && e.deltaY) {
      scrollContainerRef.current.scrollLeft += e.deltaY * 1.2;
    }
  };

  // 左右控制箭头
  const scrollByAmount = (amount: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      scrollToEvent(searchResults[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[#F8F5EE] text-[#241F1A] select-none overflow-hidden font-serif">
      {/* 顶部工具栏：左侧返回 + 中间“国内/国外”两大分类按钮 + 右侧精准搜索 */}
      <header className="flex-none h-14 px-4 sm:px-8 border-b border-[#E3D8C8] bg-[#FAF7F0] flex items-center justify-between gap-4 z-20 shadow-xs">
        {/* 左上角返回 */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer shadow-2xs shrink-0"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
          <span>返回</span>
        </button>

        {/* 核心分类切换按钮：国内 vs 国外 */}
        <div className="inline-flex items-center p-1 bg-[#ECE3D2] rounded-xl border border-[#DCD0BD] shadow-inner">
          <button
            type="button"
            onClick={() => {
              setActiveRegion('domestic');
              setActiveEventId(null);
            }}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer ${
              activeRegion === 'domestic'
                ? 'bg-white text-[#8C2E22] shadow-sm scale-[1.02]'
                : 'text-[#695C4C] hover:text-[#231F1B] hover:bg-white/40'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>国内历史</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FAF3E8] text-[#8C2E22]/80 border border-[#E8DEC8]">
              {UNIFIED_DOMESTIC_EVENTS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveRegion('international');
              setActiveEventId(null);
            }}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer ${
              activeRegion === 'international'
                ? 'bg-white text-[#2B4C7E] shadow-sm scale-[1.02]'
                : 'text-[#695C4C] hover:text-[#231F1B] hover:bg-white/40'
            }`}
          >
            <Globe2 className="w-4 h-4" />
            <span>国外历史</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#EFF5FC] text-[#2B4C7E]/80 border border-[#D3E2F4]">
              {UNIFIED_INTERNATIONAL_EVENTS.length}
            </span>
          </button>
        </div>

        {/* 右上角搜索栏 */}
        <div className="relative w-48 sm:w-64">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C7F6F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearching(true);
              }}
              onFocus={() => setIsSearching(true)}
              onKeyDown={handleKeyDown}
              placeholder="搜索事件、年份或日期..."
              className="w-full pl-9 pr-7 py-1.5 text-xs sm:text-sm bg-white border border-[#D5C9B8] rounded-full focus:outline-none focus:border-[#A33526] text-[#241F1A] placeholder-[#968A7C] transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8C7F6F] hover:text-[#231F1B]"
              >
                ✕
              </button>
            )}
          </div>

          {/* 实时搜索结果弹窗 */}
          {isSearching && searchQuery.trim() && (
            <div className="absolute right-0 top-full mt-2 w-72 sm:w-84 max-h-80 overflow-y-auto bg-white rounded-xl shadow-xl border border-[#E3D8C8] p-2 space-y-1 z-50 text-xs font-serif">
              <div className="px-2.5 py-1 text-[11px] text-[#8C7F6F] border-b border-[#F0E8DC] flex justify-between">
                <span>找到 {searchResults.length} 条匹配事件</span>
                <span>回车直达首项</span>
              </div>
              {searchResults.length === 0 ? (
                <div className="py-6 text-center text-[#8C7F6F]">未检索到包含“{searchQuery}”的事件</div>
              ) : (
                searchResults.map((item) => (
                  <div
                    key={`${item.region}-${item.id}`}
                    onClick={() => scrollToEvent(item)}
                    className="p-2 rounded-lg hover:bg-[#F7F2E8] cursor-pointer transition-colors flex items-start justify-between gap-2 group"
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#231F1B] group-hover:text-[#A33526] transition-colors line-clamp-1">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#8C2E22] font-sans font-bold flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#8C2E22]/70" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 font-sans ${
                        item.region === 'domestic'
                          ? 'bg-[#FDF0EE] text-[#8C2E22] border border-[#F3CEC8]'
                          : 'bg-[#EFF5FC] text-[#2B4C7E] border border-[#D0E2F7]'
                      }`}
                    >
                      {item.region === 'domestic' ? '国内' : '国外'}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </header>

      {/* 提示辅助小条：塔式层叠规范说明 */}
      <div className="flex-none px-6 py-1 bg-[#F4EDE0] border-b border-[#E3D8C8] flex items-center justify-between text-[11px] text-[#7A6D5D]">
        <div className="flex items-center gap-3">
          <span className="font-bold text-[#4D4133]">
            {activeRegion === 'domestic' ? '🇨🇳 中国历史时间轴' : '🌍 世界历史时间轴'}
          </span>
          <span className="hidden sm:inline text-[#8C7E6E]">
            · 坐标轴上方：展示完整事件与时间段（跨度长的大事件稳固居于底层，小跨度事件像塔形向上堆叠）
          </span>
          <span className="hidden sm:inline text-[#8C7E6E]">
            · 坐标轴下方：上行年份、下行具体日期，独立规整展示
          </span>
        </div>
        <div className="text-[#8C7E6E] font-sans">
          共收录 {currentEvents.length} 项重大历史事件
        </div>
      </div>

      {/* 主横向滚动画卷区域 */}
      <div className="flex-1 flex overflow-hidden relative">
        <main
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onWheel={handleWheel}
          className="flex-1 overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing select-none relative flex flex-col scroll-smooth classical-scroll-x"
          style={{ scrollbarWidth: 'thin' }}
        >
          {/* 画卷内容容器：横向延展 */}
          <div className="min-w-max h-full flex flex-col justify-end relative px-12 sm:px-20 pb-4">
            
            {/* 上半部分：所有历史事件卡片（位于坐标轴上方） */}
            {/* 使用 flex-1 占据绝大部分高度，并通过 flex items-end 紧贴坐标轴 */}
            <div className="flex-1 flex items-end relative z-10 pt-8 pb-3">
              <div className="flex items-end gap-10 sm:gap-14 relative">
                {timelineGroups.map((group) => {
                  return (
                    <div
                      key={group.key}
                      className="flex flex-col items-center shrink-0 w-64 sm:w-72 relative group"
                    >
                      {/* 同一时间柱上的事件卡片群：向上金字塔堆叠 */}
                      {/* group.events 已经按照 spanYears 降序排好：
                          index 0 是跨度最广的事件（最底座），后续越往上跨度越小。
                          使用 flex-col-reverse 时：
                          第 0 项在最下面，后面的项逐层叠在上方，形成下宽上窄的金字塔！ */}
                      <div className="w-full flex flex-col-reverse gap-2.5 mb-2.5">
                        {group.events.map((event, idx) => {
                          const isSelected = activeEventId === event.id;
                          const isWideSpan = event.spanYears >= 3;

                          return (
                            <div
                              key={event.id}
                              id={`timeline-event-${event.id}`}
                              onClick={() => setActiveEventId(event.id)}
                              className={`p-3 rounded-xl border transition-all duration-200 shadow-xs cursor-pointer w-full text-left relative ${
                                isSelected
                                  ? 'bg-white border-[#A33526] ring-2 ring-[#A33526]/25 shadow-md scale-[1.02] z-30'
                                  : 'bg-[#FCFAF7] hover:bg-white border-[#E4DCCE] hover:border-[#B5A591]'
                              }`}
                            >
                              {/* 卡片上方：完整显示事件时间（上方只显示时间与内容） */}
                              <div className="flex items-center justify-between gap-1.5 mb-1.5 flex-wrap">
                                <span
                                  className={`text-[11px] px-2.5 py-0.5 rounded font-sans font-bold leading-tight flex items-center gap-1 ${
                                    event.region === 'domestic'
                                      ? 'bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7]'
                                      : 'bg-[#EFF5FC] text-[#2B4C7E] border border-[#D0E2F7]'
                                  }`}
                                >
                                  <Clock className="w-3 h-3 shrink-0 opacity-75" />
                                  <span>{event.date}</span>
                                </span>

                                {event.era && (
                                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#F0EBE0] text-[#7A6F62] font-sans">
                                    {event.era}
                                  </span>
                                )}
                              </div>

                              {/* 事件完整名称 */}
                              <h3 className="font-classical font-bold text-sm sm:text-base text-[#1F1C18] leading-snug group-hover:text-[#A33526] transition-colors">
                                {event.title}
                              </h3>

                              {/* 超长时间备注 / 跨度说明（用户要求：如果有超长的时间的话，以最长的时间形式显示在那里，然后备注是很长时间的到达哪个时间） */}
                              {event.durationNote && (
                                <div className="mt-1.5 pt-1.5 border-t border-[#EDE4D5] flex items-center gap-1 text-[11px] text-[#8C5D30] font-sans">
                                  <Calendar className="w-3 h-3 shrink-0 text-[#8C5D30]/80" />
                                  <span className="font-medium">{event.durationNote}</span>
                                </div>
                              )}

                              {/* 金字塔层级标记：如果是多重叠事件，显示底层基座与上层位置 */}
                              {group.events.length > 1 && (
                                <div className="absolute right-2 -bottom-2 text-[9px] px-1.5 py-0.2 rounded-full bg-[#EFE6D8] text-[#7A6F60] font-sans font-bold border border-[#DDD0BF]">
                                  {idx === 0
                                    ? '底座大跨度'
                                    : `塔叠第 ${idx + 1} 层`}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* 连接竖线：将事件卡片引向下方坐标轴 */}
                      <div className="w-0.5 h-4 bg-[#8A5A2B]/40 group-hover:bg-[#A33526] transition-colors" />

                      {/* 坐标轴节点圆圈 */}
                      <div
                        className="w-6 h-6 rounded-full border-2 border-[#8A5A2B] bg-[#FCFAF7] group-hover:border-[#A33526] group-hover:scale-110 flex items-center justify-center transition-all cursor-pointer shadow-xs z-20"
                        title={`${group.yearDisplay}${group.specificDate ? ' ' + group.specificDate : ''}`}
                      >
                        <div className="w-2 h-2 rounded-full bg-[#8A5A2B] group-hover:bg-[#A33526]" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 贯穿全图的水平时间坐标主轴 */}
            <div className="relative h-1.5 bg-gradient-to-r from-[#A33526]/60 via-[#8A5A2B] to-[#2B4C7E]/60 rounded-full z-10 shadow-2xs w-full" />

            {/* 下半部分：只显示日期（严格按照用户要求：提前在坐标轴上面显示年份为第一行，具体日期换行显示在第二行，与上方完全分离，决不重叠） */}
            <div className="h-20 flex items-start pt-2 relative z-10">
              <div className="flex items-start gap-10 sm:gap-14 relative">
                {timelineGroups.map((group) => {
                  return (
                    <div
                      key={`date-${group.key}`}
                      className="shrink-0 w-64 sm:w-72 flex flex-col items-center text-center space-y-1"
                    >
                      {/* 第一行：年份 */}
                      <div className="font-classical font-bold text-sm sm:text-base text-[#8C2E22] tracking-wide bg-[#F4EBDB] px-3 py-0.5 rounded-full border border-[#E2D4C0] shadow-2xs whitespace-nowrap">
                        {group.yearDisplay}
                      </div>

                      {/* 第二行：具体日期（如果有具体日期就换行显示在第二行） */}
                      {group.specificDate ? (
                        <div className="text-xs font-sans font-medium text-[#5E5142] bg-[#EFE7D8]/80 px-2.5 py-0.5 rounded-md border border-[#E0D4C2] leading-tight whitespace-nowrap">
                          {group.specificDate}
                        </div>
                      ) : (
                        <div className="text-xs font-sans text-transparent select-none py-0.5 leading-tight">
                          -
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </main>

        {/* 快捷左右平移悬浮按钮 */}
        <button
          type="button"
          onClick={() => scrollByAmount(-550)}
          className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-lg border border-[#DDD2C2] text-[#473F35] hover:text-[#A33526] flex items-center justify-center cursor-pointer transition-all z-30"
          title="向左平移"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={() => scrollByAmount(550)}
          className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-lg border border-[#DDD2C2] text-[#473F35] hover:text-[#A33526] flex items-center justify-center cursor-pointer transition-all z-30"
          title="向右平移"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* 底部统一步伐与全局署名要求：细横线 + 隔开小一点 + 一行小字 Mr.Zheng制作 */}
      <footer className="flex-none bg-[#FAF7F0] border-t border-[#E5DACB] py-2 px-6 flex flex-col items-center justify-center">
        <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
          Mr.Zheng制作
        </div>
      </footer>
    </div>
  );
};
