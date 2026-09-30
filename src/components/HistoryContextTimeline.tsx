import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  RotateCw,
  Layers,
  ArrowRight,
} from 'lucide-react';
import {
  HistoryContextGroup,
  HistoryContextEvent,
  INTERNATIONAL_CONTEXT_GROUPS,
  DOMESTIC_CONTEXT_GROUPS,
} from '../data/historyContextData';

interface HistoryContextTimelineProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const HistoryContextTimeline: React.FC<HistoryContextTimelineProps> = ({
  onBack,
  deviceMode,
}) => {
  // 1. 国内 vs 世界 分类切换（已简化命名为“国内”和“世界”）
  const [activeRegion, setActiveRegion] = useState<'domestic' | 'international'>('domestic');

  // 当前分类的数据列表
  const currentGroups: HistoryContextGroup[] = useMemo(() => {
    return activeRegion === 'domestic' ? DOMESTIC_CONTEXT_GROUPS : INTERNATIONAL_CONTEXT_GROUPS;
  }, [activeRegion]);

  // 国内年级分类列表
  const gradesList = useMemo(() => {
    if (activeRegion === 'domestic') {
      return ['全部年级', '七年级上册', '七年级下册', '八年级上册', '八年级下册'];
    }
    return ['全部年级', '九年级上册'];
  }, [activeRegion]);

  const [selectedGrade, setSelectedGrade] = useState<string>('全部年级');

  // 根据选中的年级过滤出脉络主题
  const filteredGroups = useMemo(() => {
    if (selectedGrade === '全部年级') return currentGroups;
    return currentGroups.filter((g) => g.grade === selectedGrade);
  }, [currentGroups, selectedGrade]);

  // 当前选中的脉络事件主题（不显示数字序号，直接显示事件名称）
  const [selectedGroupId, setSelectedGroupId] = useState<string>(() => {
    return currentGroups[0]?.id || '';
  });

  // 当切换国内/世界时，重置年级与选中的脉络主题
  useEffect(() => {
    setSelectedGrade('全部年级');
    if (currentGroups.length > 0) {
      setSelectedGroupId(currentGroups[0].id);
    }
  }, [activeRegion, currentGroups]);

  // 当年级筛选变动时，若当前选中的不在列表中，则重置为第一个
  useEffect(() => {
    if (filteredGroups.length > 0 && !filteredGroups.some((g) => g.id === selectedGroupId)) {
      setSelectedGroupId(filteredGroups[0].id);
    }
  }, [filteredGroups, selectedGroupId]);

  // 当前高亮展示的脉络主题
  const activeGroup = useMemo(() => {
    return filteredGroups.find((g) => g.id === selectedGroupId) || filteredGroups[0] || currentGroups[0];
  }, [filteredGroups, selectedGroupId, currentGroups]);

  // 脉络中的事件列表：按时间先后顺序严格排列
  const sortedEvents: HistoryContextEvent[] = useMemo(() => {
    if (!activeGroup) return [];
    return [...activeGroup.events].sort((a, b) => a.yearSortKey - b.yearSortKey);
  }, [activeGroup]);

  // 移动端横竖屏切换状态
  const [isLandscape, setIsLandscape] = useState(false);

  // 电脑版横向卷轴与进度条Ref
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 鼠标拖拽横向滚动
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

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

  // 滚动监听
  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0) {
      setScrollProgress((el.scrollLeft / maxScroll) * 100);
    } else {
      setScrollProgress(0);
    }
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState, sortedEvents]);

  // 切换脉络时自动重置滚动条到最左侧
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [selectedGroupId]);

  const scrollByAmount = (amount: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const isMobile = deviceMode === 'mobile' || (typeof window !== 'undefined' && window.innerWidth < 768);

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col bg-[#F8F5EE] text-[#241F1A] select-none overflow-hidden font-serif ${
        isLandscape
          ? 'portrait:w-[100vh] portrait:h-[100vw] portrait:fixed portrait:top-1/2 portrait:left-1/2 portrait:-translate-x-1/2 portrait:-translate-y-1/2 portrait:rotate-90 portrait:origin-center scale-[0.92] sm:scale-100'
          : ''
      }`}
    >
      {/* 1. 顶栏：返回按钮 + 国内/世界切换 + 横竖屏切换 */}
      <header className="flex-none h-14 px-3 sm:px-6 border-b border-[#E3D8C8] bg-[#FAF7F0] flex items-center justify-between gap-2 z-30 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer shadow-2xs shrink-0"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
            <span>返回</span>
          </button>

          {/* 横屏 / 竖屏切换 */}
          <button
            type="button"
            onClick={() => setIsLandscape((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-2xs shrink-0 border ${
              isLandscape
                ? 'bg-[#8C2E22] text-white border-[#742318]'
                : 'bg-[#FAF3E8] hover:bg-[#F2E5D3] text-[#8C2E22] border-[#E5D5BF]'
            }`}
            title="切换横竖屏"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isLandscape ? 'rotate-90' : ''}`} />
            <span className="hidden sm:inline">{isLandscape ? '竖屏' : '横屏'}</span>
          </button>

          <div className="flex items-center gap-1.5 ml-1">
            <div className="p-1 rounded-lg bg-[#8C2E22] text-white">
              <Layers className="w-4 h-4" />
            </div>
            <h1 className="text-base sm:text-lg font-bold text-[#1E1B18] tracking-tight">
              历史脉络
            </h1>
          </div>
        </div>

        {/* 中间/右侧：国内与世界切换（命名按照要求修改为简洁的“国内”与“世界”） */}
        <div className="flex items-center bg-[#EAE0CE] p-1 rounded-xl shadow-inner shrink-0">
          <button
            type="button"
            onClick={() => setActiveRegion('domestic')}
            className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeRegion === 'domestic'
                ? 'bg-[#8C2E22] text-white shadow-xs'
                : 'text-[#695C4C] hover:text-black'
            }`}
          >
            国内
          </button>
          <button
            type="button"
            onClick={() => setActiveRegion('international')}
            className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeRegion === 'international'
                ? 'bg-[#2B4C7E] text-white shadow-xs'
                : 'text-[#695C4C] hover:text-black'
            }`}
          >
            世界
          </button>
        </div>
      </header>

      {/* 2. 年级分类过滤栏（按年级进行分类） */}
      <div className="flex-none bg-[#F7F2E7] border-b border-[#E3D8C8] px-3 sm:px-6 py-1.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        <span className="text-xs font-bold text-[#6A5A4A] shrink-0 mr-1">年级分类：</span>
        {gradesList.map((gr) => (
          <button
            key={gr}
            type="button"
            onClick={() => setSelectedGrade(gr)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer border ${
              selectedGrade === gr
                ? 'bg-[#8C2E22] text-white border-[#742318] shadow-xs'
                : 'bg-white/80 hover:bg-white text-[#5C4D3E] border-[#DDD0BE]'
            }`}
          >
            {gr}
          </button>
        ))}
      </div>

      {/* 3. 事件主题小分类栏（无数字显示，直接显示纯事件名称） */}
      <div className="flex-none bg-[#F2EBDE] border-b border-[#E3D8C8] px-3 sm:px-6 py-2 overflow-x-auto scrollbar-none flex items-center gap-2">
        {filteredGroups.map((group) => {
          const isSelected = selectedGroupId === group.id;
          return (
            <button
              key={group.id}
              onClick={() => setSelectedGroupId(group.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer border ${
                isSelected
                  ? activeRegion === 'domestic'
                    ? 'bg-[#8C2E22] text-white border-[#742318] shadow-xs'
                    : 'bg-[#2B4C7E] text-white border-[#1E3A66] shadow-xs'
                  : 'bg-white/80 hover:bg-white text-[#4A3E31] border-[#DDD0BE]'
              }`}
            >
              {group.title}
            </button>
          );
        })}
      </div>

      {/* 4. 核心逻辑横向置顶栏：常亮显示在最上面的横向位置 */}
      <div className="flex-none bg-[#FCF8EE] border-b-2 border-[#D8C7A8] px-3 sm:px-6 py-3 shadow-2xs z-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2">
          {/* 脉络名称 */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="px-2 py-0.5 rounded-md bg-[#8C2E22]/10 text-[#8C2E22] font-bold text-xs border border-[#8C2E22]/20">
              核心逻辑
            </span>
            <span className="font-bold text-sm sm:text-base text-[#1E1B18]">
              {activeGroup?.title}
            </span>
          </div>

          {/* 横向常亮显示的递进因果链 */}
          <div className="flex-1 bg-white/90 border border-[#ECCDC7] rounded-xl px-3 py-2 shadow-2xs overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-sans font-medium text-[#29221C] whitespace-nowrap">
              {activeGroup?.coreLogic.split('→').map((step, idx, arr) => (
                <React.Fragment key={idx}>
                  <span className="px-2 py-1 rounded-lg bg-[#FAF3F2] text-[#8C2E22] border border-[#ECCDC7]/60 font-semibold shadow-2xs">
                    {step.trim()}
                  </span>
                  {idx < arr.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#B85D52] shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5. 下方主体：时间轴（手机版与电脑版格式与时间轴完全一致，包含时间跨度） */}
      <div className="flex-1 relative flex flex-col overflow-hidden">
        {/* 电脑端或横屏模式：全景横向卷轴时间轴 */}
        {!isMobile || isLandscape ? (
          <div className="flex-1 flex flex-col relative overflow-hidden bg-[#FAF6EE]">
            {/* 左右快速滚动翻页悬浮按钮 */}
            <button
              onClick={() => scrollByAmount(-500)}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#5C4D3E] border border-[#DDD0BE] shadow-lg cursor-pointer transition-all hover:scale-105"
              title="向左滚动"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              onClick={() => scrollByAmount(500)}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#5C4D3E] border border-[#DDD0BE] shadow-lg cursor-pointer transition-all hover:scale-105"
              title="向右滚动"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* 横向时间轴滚动视窗 */}
            <div
              ref={scrollContainerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className="flex-1 overflow-x-auto overflow-y-hidden select-none cursor-grab active:cursor-grabbing px-16 py-12 flex flex-col justify-center"
            >
              <div className="relative inline-flex items-center min-w-max h-full py-16">
                {/* 贯穿全景的横向主时间轴基准实线 */}
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[3px] bg-[#8C2E22] rounded-full z-0 shadow-2xs" />

                {/* 节点事件序列 */}
                <div className="flex items-center gap-16 relative z-10">
                  {sortedEvents.map((ev, index) => {
                    // 上下交替排布：奇数在上，偶数在下
                    const isAbove = index % 2 === 0;

                    return (
                      <div
                        key={ev.id}
                        className="relative flex flex-col items-center min-w-[280px] max-w-[340px]"
                      >
                        {/* 上半部分：位于时间轴线上方的事件卡片 */}
                        {isAbove ? (
                          <div className="flex flex-col items-center mb-6">
                            {/* 事件卡片（白底黑字黑框经典质感） */}
                            <div className="bg-white border-2 border-[#1E1B18] rounded-2xl p-4 shadow-md hover:shadow-xl transition-all w-full text-center space-y-2">
                              {/* 时间与跨度 */}
                              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#8C2E22]">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{ev.time}</span>
                                {ev.spanYears && ev.spanYears > 0 && (
                                  <span className="px-1.5 py-0.5 rounded-full bg-[#FAF1F0] border border-[#ECCDC7] text-[11px] text-[#A33526]">
                                    跨度约 {ev.spanYears} 年
                                  </span>
                                )}
                              </div>

                              {/* 事件名称 */}
                              <div className="font-bold text-base text-[#1E1B18] leading-snug">
                                {ev.event}
                              </div>
                            </div>

                            {/* 垂直连接虚线 */}
                            <div className="w-0.5 h-8 border-l-2 border-dashed border-[#8C2E22]/70 mt-1" />
                          </div>
                        ) : (
                          /* 占位空间，保持轴线对齐 */
                          <div className="h-[120px]" />
                        )}

                        {/* 主轴连接圆点 */}
                        <div className="w-5 h-5 rounded-full bg-[#8C2E22] border-3 border-white shadow-md relative z-20 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        </div>

                        {/* 时间标尺（轴线上方/下方刻度时间文本） */}
                        <div className="mt-2 text-center">
                          <span className="font-sans font-bold text-xs text-[#6A5A4A] bg-[#EAE0CE] px-2 py-0.5 rounded-md">
                            {ev.time}
                          </span>
                        </div>

                        {/* 下半部分：位于时间轴线下方的事件卡片 */}
                        {!isAbove ? (
                          <div className="flex flex-col items-center mt-6">
                            {/* 垂直连接虚线 */}
                            <div className="w-0.5 h-8 border-l-2 border-dashed border-[#8C2E22]/70 mb-1" />

                            {/* 事件卡片 */}
                            <div className="bg-white border-2 border-[#1E1B18] rounded-2xl p-4 shadow-md hover:shadow-xl transition-all w-full text-center space-y-2">
                              {/* 时间与跨度 */}
                              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#2B4C7E]">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{ev.time}</span>
                                {ev.spanYears && ev.spanYears > 0 && (
                                  <span className="px-1.5 py-0.5 rounded-full bg-[#EFF5FC] border border-[#BFDBFE] text-[11px] text-[#1E3A8A]">
                                    跨度约 {ev.spanYears} 年
                                  </span>
                                )}
                              </div>

                              {/* 事件名称 */}
                              <div className="font-bold text-base text-[#1E1B18] leading-snug">
                                {ev.event}
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* 占位空间 */
                          <div className="h-[120px]" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 底部拖动进度指示条 */}
            <div className="flex-none px-6 py-2 bg-[#F2EBDE] border-t border-[#E3D8C8] flex items-center justify-between text-xs text-[#7A6D5E]">
              <div className="flex items-center gap-2">
                <span>时空流转进度</span>
                <div className="w-48 h-2 bg-[#DDD0BE] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8C2E22] transition-all duration-150"
                    style={{ width: `${Math.max(5, scrollProgress)}%` }}
                  />
                </div>
              </div>
              <div className="font-bold text-[#4D3F33]">
                当前主题共 {sortedEvents.length} 个核心历史节点
              </div>
            </div>
          </div>
        ) : (
          /* 手机竖屏模式：纵向瀑布流垂直时间轴 */
          <div className="flex-1 overflow-y-auto px-4 py-6 bg-[#FAF6EE] space-y-6">
            <div className="relative pl-6 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#8C2E22]">
              {sortedEvents.map((ev) => (
                <div key={ev.id} className="relative group">
                  {/* 时间轴节点圆点 */}
                  <div className="absolute -left-[19px] top-4 w-4 h-4 rounded-full bg-[#8C2E22] border-2 border-white shadow-xs z-10" />

                  {/* 垂直卡片 */}
                  <div className="bg-white border-2 border-[#1E1B18] rounded-2xl p-4 shadow-sm space-y-2">
                    {/* 时间与跨度 */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#EFE8DD] pb-2">
                      <span className="font-sans font-bold text-xs text-[#8C2E22] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {ev.time}
                      </span>
                      {ev.spanYears && ev.spanYears > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FAF1F0] text-[11px] font-bold text-[#A33526] border border-[#ECCDC7]">
                          历史跨度约 {ev.spanYears} 年
                        </span>
                      )}
                    </div>

                    {/* 事件名称 */}
                    <div className="text-base font-bold text-[#1E1B18] pt-1">
                      {ev.event}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 底部版权 */}
      <footer className="flex-none bg-[#FAF7F0] border-t border-[#E5DACB] py-2 px-6 flex flex-col items-center justify-center">
        <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
          Mr.Zheng制作
        </div>
      </footer>
    </div>
  );
};

export default HistoryContextTimeline;
