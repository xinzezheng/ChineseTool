import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Globe2,
  Landmark,
  Clock,
  Calendar,
  MapPin,
  Users,
  BookOpen,
  Compass,
  HelpCircle,
  Milestone,
  CheckCircle2,
  Flame,
  Tag,
  Award,
  Sparkles,
  Lightbulb,
  X,
  Layers,
  SlidersHorizontal,
  GitBranch,
  ArrowUpRight,
  RotateCw,
  Map,
} from 'lucide-react';
import {
  UnifiedTimelineEvent,
  TimelineColumnGroup,
  MacroSpanTrackItem,
  UNIFIED_DOMESTIC_EVENTS,
  UNIFIED_INTERNATIONAL_EVENTS,
  buildTimelineGroups,
  buildMacroSpanTracks,
} from '../data/timelineModel';
import { getEventCausality, CausalityQueryResult } from '../data/eventCausality';
import { HistoricalTerritoryModal } from './HistoricalTerritoryModal';
import { HistoricalSystemModal } from './HistoricalSystemModal';
import { findBestMatchingEvent, searchHistoryEvents } from '../utils/historySearchEngine';

interface HistoryTimelineProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

// 维度三分类定义
export interface DimensionCategory {
  id: 'background' | 'subject' | 'impact';
  title: string;
  badge: string;
  desc: string;
  headerColor: string;
  badgeClass: string;
  borderClass: string;
  bgClass: string;
  itemKeys: string[];
}

export const DIMENSION_CATEGORIES: DimensionCategory[] = [
  {
    id: 'background',
    title: '一、背景要素',
    badge: '包含：时间 · 地点 · 人物',
    desc: '构成历史事件发生的时空坐标与核心参与人物',
    headerColor: 'text-[#8C2E22]',
    badgeClass: 'bg-[#FAF1F0] text-[#8C2E22] border-[#ECCDC7]',
    borderClass: 'border-[#EADCC8]',
    bgClass: 'bg-[#FCFAF7]',
    itemKeys: ['time', 'location', 'figures'],
  },
  {
    id: 'subject',
    title: '二、主体过程',
    badge: '包含：背景 · 原因 · 经过 · 结果',
    desc: '还原历史事件从起因渊源、发生过程到最终结果的脉络全貌',
    headerColor: 'text-[#B45309]',
    badgeClass: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    borderClass: 'border-[#EBDBC6]',
    bgClass: 'bg-[#FAF6F0]',
    itemKeys: ['background', 'cause', 'process', 'result'],
  },
  {
    id: 'impact',
    title: '三、影响评价',
    badge: '包含：影响 · 性质 · 地位 · 作用',
    desc: '深度提炼历史事件的性质定性、历史地位、深远作用与启示',
    headerColor: 'text-[#2B4C7E]',
    badgeClass: 'bg-[#EFF5FC] text-[#1E3A8A] border-[#BFDBFE]',
    borderClass: 'border-[#D9E6F5]',
    bgClass: 'bg-[#F4F8FC]',
    itemKeys: ['impact', 'nature', 'status', 'action', 'insight'],
  },
];

// 维度配置列表
const DIMENSION_CONFIG = [
  { key: 'time', label: '时间', icon: Clock, category: 'background', color: 'text-[#8C2E22] bg-[#FAF1F0] border-[#ECCDC7]' },
  { key: 'location', label: '地点', icon: MapPin, category: 'background', color: 'text-[#2B4C7E] bg-[#EFF5FC] border-[#D0E2F7]' },
  { key: 'figures', label: '人物', icon: Users, category: 'background', color: 'text-[#5B4636] bg-[#F5EFE6] border-[#DFD3C3]' },
  { key: 'background', label: '背景', icon: Compass, category: 'subject', color: 'text-[#475569] bg-[#F1F5F9] border-[#CBD5E1]' },
  { key: 'cause', label: '原因', icon: HelpCircle, category: 'subject', color: 'text-[#B45309] bg-[#FEF3C7] border-[#FDE68A]' },
  { key: 'process', label: '经过', icon: Milestone, category: 'subject', color: 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]' },
  { key: 'result', label: '结果', icon: CheckCircle2, category: 'subject', color: 'text-[#0369A1] bg-[#E0F2FE] border-[#BAE6FD]' },
  { key: 'impact', label: '影响', icon: Flame, category: 'impact', color: 'text-[#BE123C] bg-[#FFE4E6] border-[#FECDD3]' },
  { key: 'nature', label: '性质', icon: Tag, category: 'impact', color: 'text-[#6D28D9] bg-[#F5F3FF] border-[#DDD6FE]' },
  { key: 'status', label: '地位', icon: Award, category: 'impact', color: 'text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]' },
  { key: 'action', label: '作用', icon: Sparkles, category: 'impact', color: 'text-[#1D4ED8] bg-[#EFF6FF] border-[#BFDBFE]' },
  { key: 'insight', label: '认识/启示', icon: Lightbulb, category: 'impact', color: 'text-[#A16207] bg-[#FEFCE8] border-[#FEF08A]' },
] as const;

export const HistoryTimeline: React.FC<HistoryTimelineProps> = ({ onBack, deviceMode }) => {
  // 当前分类：国内 或 国外
  const [activeRegion, setActiveRegion] = useState<'domestic' | 'international'>('domestic');
  const [searchQuery, setSearchQuery] = useState('');
  
  // 移动竖屏专属展开事件与时期筛选状态
  const isMobileMode = deviceMode === 'mobile' || (typeof window !== 'undefined' && window.innerWidth < 768);
  const [expandedMobileEventId, setExpandedMobileEventId] = useState<number | null>(null);
  const [selectedMobileEra, setSelectedMobileEra] = useState<string>('all');
  
  // 横竖屏切换状态
  const [isLandscape, setIsLandscape] = useState(false);

  // 选中的事件与单维度互斥展开状态
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
  const [activeDimension, setActiveDimension] = useState<string | null>(null);
  // 是否打开“相关史事”向上弹出面板
  const [showCausalityModal, setShowCausalityModal] = useState(false);

  // 历史版图与历史统治制度弹窗状态
  const [showTerritoryModal, setShowTerritoryModal] = useState(false);
  const [showSystemModal, setShowSystemModal] = useState(false);

  const [isSearching, setIsSearching] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const scrollTopRef = useRef(0);

  // 高响应度进度条状态与Refs
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const isScrubbingRef = useRef(false);
  const progressBarTrackRef = useRef<HTMLDivElement>(null);

  // 根据当前选择的分类，获取对应的事件列表并生成时间柱金字塔分组
  const currentEvents = useMemo(() => {
    return activeRegion === 'domestic' ? UNIFIED_DOMESTIC_EVENTS : UNIFIED_INTERNATIONAL_EVENTS;
  }, [activeRegion]);

  const timelineGroups: TimelineColumnGroup[] = useMemo(() => {
    return buildTimelineGroups(currentEvents);
  }, [currentEvents]);

  // 跨越时间超过10年(国内)/50年(国外)的宏观大事件多层分轨
  const macroSpanTracks: MacroSpanTrackItem[] = useMemo(() => {
    return buildMacroSpanTracks(currentEvents, timelineGroups);
  }, [currentEvents, timelineGroups]);

  // 计算各列在横向卷轴上的精确水平布局坐标（以 gap-12 对应的 48px 为标准间距，center 为严格轴心）
  const columnOffsets = useMemo(() => {
    const gap = 48;
    let offset = 0;
    const positions: { left: number; width: number; center: number; right: number }[] = [];
    timelineGroups.forEach((g) => {
      positions.push({
        left: offset,
        width: g.columnWidth,
        center: offset + g.columnWidth / 2,
        right: offset + g.columnWidth,
      });
      offset += g.columnWidth + gap;
    });
    return positions;
  }, [timelineGroups]);

  const maxTrackLevel = useMemo(() => {
    if (macroSpanTracks.length === 0) return 0;
    return Math.max(...macroSpanTracks.map((t) => t.trackLevel)) + 1;
  }, [macroSpanTracks]);

  // 当前选中的事件对象
  const selectedEvent = useMemo(() => {
    if (selectedEventId === null) return null;
    return currentEvents.find((e) => e.id === selectedEventId) || null;
  }, [selectedEventId, currentEvents]);

  // 获取当前选中事件的前因后果相关史事（传入 details 作为兜底，100% 完整补齐）
  const causalityData: CausalityQueryResult = useMemo(() => {
    if (!selectedEvent) return { causes: [], effects: [] };
    return getEventCausality(selectedEvent.title, selectedEvent.details);
  }, [selectedEvent]);

  // 当切换事件时，清空当前激活的维度与弹窗状态
  const handleSelectEvent = (event: UnifiedTimelineEvent, openCausality: boolean = false) => {
    setSelectedEventId(event.id);
    setActiveDimension(null);
    if (openCausality) {
      setShowCausalityModal(true);
    }
  };

  // 互斥切换维度展示
  const toggleDimension = (dimKey: string) => {
    setActiveDimension((prev) => (prev === dimKey ? null : dimKey));
    setShowCausalityModal(false);
  };

  // 全局检索：支持国内与国外跨库搜索、同义词库与考点关联词联想及智能相关度排序
  const allEvents = useMemo(() => {
    return [...UNIFIED_DOMESTIC_EVENTS, ...UNIFIED_INTERNATIONAL_EVENTS];
  }, []);

  const searchResults = useMemo(() => {
    return searchHistoryEvents(allEvents, searchQuery);
  }, [searchQuery, allEvents]);

  // 点击搜索结果或相关史事跳转
  const scrollToEvent = (ev: UnifiedTimelineEvent) => {
    if (ev.region !== activeRegion) {
      setActiveRegion(ev.region);
    }
    setSelectedEventId(ev.id);
    setActiveDimension(null);
    setIsSearching(false);
    setShowCausalityModal(false);

    setTimeout(() => {
      const targetElement =
        document.getElementById(`timeline-event-${ev.id}`) ||
        document.getElementById(`macro-event-${ev.id}`);
      if (targetElement && scrollContainerRef.current) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }, 120);
  };

  // 根据标题或因果链条定位并跳转到事件（采用高敏捷度历史智能搜索引擎，支持条约全称/简称、战役、典故、多义联想）
  const jumpToEventByTitle = (title: string) => {
    const rawClean = title.trim();
    if (!rawClean) return;

    // 1. 使用历史智能搜索引擎在全库中检索最佳命中事件
    const found = findBestMatchingEvent(allEvents, rawClean);

    if (found) {
      scrollToEvent(found);
    } else {
      // 2. 若无单点强匹配，提取最具代表性的短语填入搜索框并打开检索面板
      const normalizedQuery = rawClean
        .replace(/[《》\(\)（）\s·\-—，,。、"“”'‘’！!？?：:【】\[\]]/g, '')
        .slice(0, 10);
      setSearchQuery(normalizedQuery || rawClean);
      setIsSearching(true);
      setShowCausalityModal(false);
    }
  };

  // 滚动位置监听，更新滚动条进度与左右滑动指示器状态
  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0) {
      if (!isScrubbingRef.current) {
        const ratio = Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100));
        setScrollProgress(ratio);
      }
      setCanScrollLeft(el.scrollLeft > 15);
      setCanScrollRight(el.scrollLeft < maxScroll - 15);
    } else {
      setScrollProgress(0);
      setCanScrollLeft(false);
      setCanScrollRight(false);
    }
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const onScroll = () => {
      requestAnimationFrame(updateScrollState);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    updateScrollState();
    return () => el.removeEventListener('scroll', onScroll);
  }, [updateScrollState, timelineGroups]);

  // 鼠标与触控拖拽横向与纵向自由滚动
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input')) return;

    isDraggingRef.current = true;
    startXRef.current = e.pageX - scrollContainerRef.current.offsetLeft;
    startYRef.current = e.pageY - scrollContainerRef.current.offsetTop;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
    scrollTopRef.current = scrollContainerRef.current.scrollTop;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const y = e.pageY - scrollContainerRef.current.offsetTop;
    const walkX = (x - startXRef.current) * 1.5;
    const walkY = (y - startYRef.current) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walkX;
    scrollContainerRef.current.scrollTop = scrollTopRef.current - walkY;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // 手机移动端触屏上下左右滑动支持
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input')) return;

    const touch = e.touches[0];
    isDraggingRef.current = true;
    startXRef.current = touch.pageX - scrollContainerRef.current.offsetLeft;
    startYRef.current = touch.pageY - scrollContainerRef.current.offsetTop;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
    scrollTopRef.current = scrollContainerRef.current.scrollTop;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current || !scrollContainerRef.current) return;
    const touch = e.touches[0];
    const x = touch.pageX - scrollContainerRef.current.offsetLeft;
    const y = touch.pageY - scrollContainerRef.current.offsetTop;
    const walkX = (x - startXRef.current) * 1.3;
    const walkY = (y - startYRef.current) * 1.3;
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walkX;
    scrollContainerRef.current.scrollTop = scrollTopRef.current - walkY;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  // 滚轮平滑滚动（支持纵向和横向双向平滑滑动）
  const handleWheel = (e: React.WheelEvent) => {
    if (scrollContainerRef.current) {
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        scrollContainerRef.current.scrollLeft += (e.deltaX || e.deltaY) * 1.2;
      } else {
        const el = scrollContainerRef.current;
        const canScrollVertically = el.scrollHeight > el.clientHeight;
        if (canScrollVertically && !e.altKey) {
          el.scrollTop += e.deltaY * 1.1;
        } else {
          el.scrollLeft += e.deltaY * 1.2;
        }
      }
    }
  };

  // 左右与上下控制箭头平滑滚动
  const scrollByAmount = (amount: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const scrollVerticalByAmount = (amount: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ top: amount, behavior: 'smooth' });
    }
  };

  const scrollToVerticalPosition = (position: 'top' | 'bottom') => {
    if (scrollContainerRef.current) {
      if (position === 'top') {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollContainerRef.current.scrollTo({ top: scrollContainerRef.current.scrollHeight, behavior: 'smooth' });
      }
    }
  };

  // 拖动时空漫游进度条
  const handleScrubberAction = useCallback((clientX: number) => {
    const track = progressBarTrackRef.current;
    const el = scrollContainerRef.current;
    if (!track || !el) return;

    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    const clampedX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const ratio = (clampedX / rect.width) * 100;

    setScrollProgress(ratio);
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollLeft = (ratio / 100) * maxScroll;
  }, []);

  const handleScrubberPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    handleScrubberAction(e.clientX);
  };

  const handleScrubberPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    handleScrubberAction(e.clientX);
  };

  const handleScrubberPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const scrollToRatio = (targetRatio: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (targetRatio / 100) * maxScroll, behavior: 'smooth' });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      scrollToEvent(searchResults[0]);
    }
  };

  // 当前选中的考点分类标签：'all' | 'background' | 'subject' | 'impact'
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'background' | 'subject' | 'impact'>('all');

  // 将考点要素精准规整为三大类别：一、背景（时间·地点·人物）、二、主体（背景·原因·经过·结果）、三、影响（影响·性质·地位·作用·启示）
  // 严格执行去重逻辑：如果10类要素中有内容相同的，只保留第一个，彻底消除重复显示
  const categorizedDimensions = useMemo(() => {
    if (!selectedEvent) return [];
    const details = selectedEvent.details;
    const seenContentSet = new Set<string>();

    return DIMENSION_CATEGORIES.map((cat) => {
      const catItems = cat.itemKeys
        .map((key) => {
          const config = DIMENSION_CONFIG.find((d) => d.key === key);
          if (!config) return null;
          let content = '';
          if (details && (details as any)[key]) {
            content = (details as any)[key];
          } else {
            if (key === 'time') content = selectedEvent.date;
            if (key === 'background' && selectedEvent.era) content = `所属时期：${selectedEvent.era}`;
          }

          const trimmed = content.trim();
          if (!trimmed) return null;

          // 标准化去标点空白进行内容去重比对
          const normalizedContent = trimmed.replace(/[\s\p{P}]/gu, '');
          if (seenContentSet.has(normalizedContent)) {
            return null; // 去重：若此前分类或维度已展示过完全相同的内容，直接过滤
          }
          seenContentSet.add(normalizedContent);

          return {
            ...config,
            content: trimmed,
            hasContent: true,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null && item.hasContent);

      return {
        ...cat,
        items: catItems,
        hasContent: catItems.length > 0,
      };
    }).filter((cat) => cat.hasContent);
  }, [selectedEvent]);

  // 获取当前选中事件的可用维度列表
  const availableDimensions = useMemo(() => {
    if (!selectedEvent) return [];
    const details = selectedEvent.details;

    return DIMENSION_CONFIG.map((dim) => {
      let content = '';
      if (details && (details as any)[dim.key]) {
        content = (details as any)[dim.key];
      } else {
        if (dim.key === 'time') content = selectedEvent.date;
        if (dim.key === 'background' && selectedEvent.era) content = `所属时期：${selectedEvent.era}`;
      }
      return {
        ...dim,
        content: content.trim(),
        hasContent: Boolean(content.trim()),
      };
    }).filter((d) => d.hasContent);
  }, [selectedEvent]);

  // 跨度卡片垂直阶梯高度（横屏与紧凑模式下动态微调）
  const baseMacroCardBottomY = isLandscape ? 170 : 210;
  const macroTrackStepY = isLandscape ? 110 : 125;

  // 手机竖屏专属重构布局 (Mobile Vertical Stream Timeline)
  if (isMobileMode && !isLandscape) {
    const filteredMobileEvents = currentEvents.filter((ev) => {
      if (selectedMobileEra !== 'all' && ev.era !== selectedMobileEra) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.date.toLowerCase().includes(q) ||
          (ev.details?.location && ev.details.location.toLowerCase().includes(q)) ||
          (ev.era && ev.era.toLowerCase().includes(q))
        );
      }
      return true;
    });

    const uniqueEras = Array.from(new Set(currentEvents.map((e) => e.era).filter(Boolean)));

    return (
      <div className="fixed inset-0 z-40 flex flex-col bg-[#F8F5EE] text-[#241F1A] font-serif select-none overflow-hidden">
        {/* 手机竖屏顶栏：左侧给 App.tsx 的悬浮白色圆圈返回按钮预留 pl-11 空间，绝不重叠 */}
        <header className="flex-none pl-11 pr-2 py-2 border-b border-[#E3D8C8] bg-[#FAF7F0] flex items-center justify-between gap-1 shadow-xs shrink-0 overflow-x-auto scrollbar-none">
          {/* 分类切换：中国史 / 世界史 */}
          <div className="flex items-center bg-[#EAE0CE] p-0.5 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveRegion('domestic');
                setExpandedMobileEventId(null);
              }}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeRegion === 'domestic'
                  ? 'bg-[#8C2E22] text-white shadow-xs'
                  : 'text-[#695C4C]'
              }`}
            >
              中国史
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveRegion('international');
                setExpandedMobileEventId(null);
              }}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeRegion === 'international'
                  ? 'bg-[#2B4C7E] text-white shadow-xs'
                  : 'text-[#695C4C]'
              }`}
            >
              世界史
            </button>
          </div>

          {/* 版图与制度按钮 */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setShowTerritoryModal(true)}
              className="px-1.5 py-1 rounded-lg bg-[#FDF2ED] text-[#8C2E22] border border-[#ECCDC7] cursor-pointer text-xs font-bold flex items-center gap-0.5"
              title="历史版图"
            >
              <Map className="w-3.5 h-3.5" />
              <span>版图</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSystemModal(true)}
              className="px-1.5 py-1 rounded-lg bg-[#EFF5FC] text-[#2B4C7E] border border-[#BFDBFE] cursor-pointer text-xs font-bold flex items-center gap-0.5"
              title="历史制度"
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>制度</span>
            </button>
          </div>
        </header>

        {/* 快捷搜索与时期筛选标签 */}
        <div className="flex-none px-3 py-2 bg-[#F3ECE0] border-b border-[#E3D8C8] space-y-2 shrink-0">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C7A68]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索历史事件、人物、战役、典故..."
              className="w-full pl-9 pr-8 py-1.5 text-xs bg-white border border-[#DDD0BE] rounded-xl focus:outline-none focus:border-[#8C2E22]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C7A68] hover:text-black"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 时期快速跳转 Chip 列表 */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none text-xs">
            <button
              type="button"
              onClick={() => setSelectedMobileEra('all')}
              className={`px-2.5 py-1 rounded-lg font-bold shrink-0 transition-colors cursor-pointer border ${
                selectedMobileEra === 'all'
                  ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                  : 'bg-white text-[#5C4D3E] border-[#DDD0BE]'
              }`}
            >
              全部时期 ({currentEvents.length})
            </button>
            {uniqueEras.map((era) => {
              const isSelected = selectedMobileEra === era;
              return (
                <button
                  key={era}
                  type="button"
                  onClick={() => setSelectedMobileEra(era)}
                  className={`px-2.5 py-1 rounded-lg font-bold shrink-0 transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                      : 'bg-white text-[#5C4D3E] border-[#DDD0BE]'
                  }`}
                >
                  {era}
                </button>
              );
            })}
          </div>
        </div>

        {/* 竖向流式时间轴主列表 */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 pb-20 relative">
          <div className="absolute left-6 top-4 bottom-4 w-1 bg-[#8C2E22]/30 rounded-full pointer-events-none" />

          {filteredMobileEvents.map((ev) => {
            const isExpanded = expandedMobileEventId === ev.id;
            const isSelected = selectedEventId === ev.id;

            return (
              <div
                key={`mobile-event-${ev.id}`}
                id={`mobile-event-${ev.id}`}
                className="relative pl-10 space-y-2"
              >
                {/* 时间轴节点图标 */}
                <div
                  className={`absolute left-4 top-3.5 -translate-x-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-transform ${
                    isSelected
                      ? 'bg-[#8C2E22] border-white ring-2 ring-[#8C2E22]/30 scale-125'
                      : 'bg-white border-[#8C2E22]'
                  }`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8C2E22]" />
                </div>

                {/* 事件主卡片 */}
                <div
                  className={`bg-white rounded-2xl border p-4 shadow-2xs transition-all ${
                    isSelected
                      ? 'border-[#8C2E22] ring-2 ring-[#8C2E22]/15 bg-[#FCFAF7]'
                      : 'border-[#E3D8C8] hover:border-[#8C2E22]/50'
                  }`}
                >
                  {/* 顶栏：时期与日期 */}
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#8C2E22]/10 text-[#8C2E22] border border-[#8C2E22]/20">
                        {ev.era || '历史时期'}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#8C2E22] flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{ev.date}</span>
                      </span>
                    </div>
                    {ev.details?.location && (
                      <span className="text-[11px] text-[#7A6E60] font-sans flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#2B4C7E]" />
                        <span>{ev.details.location}</span>
                      </span>
                    )}
                  </div>

                  {/* 标题 */}
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#1F1C18] leading-snug">
                    {ev.title}
                  </h3>

                  {/* 考点与意义摘要 */}
                  {(ev.details?.impact || ev.details?.status || ev.details?.action) && (
                    <p className="text-xs text-[#6E6050] font-serif mt-1.5 leading-relaxed line-clamp-2">
                      {ev.details?.impact || ev.details?.status || ev.details?.action}
                    </p>
                  )}

                  {/* 操作按键组 */}
                  <div className="mt-3 pt-2.5 border-t border-[#F0E8DC] flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectEvent(ev);
                        setExpandedMobileEventId(isExpanded ? null : ev.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                        isExpanded
                          ? 'bg-[#8C2E22] text-white'
                          : 'bg-[#FAF3E8] text-[#8C2E22] hover:bg-[#F2E5D3]'
                      }`}
                    >
                      <span>{isExpanded ? '收起考点分析' : '展开 3 维考点分析'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectEvent(ev, true)}
                      className="px-3 py-1.5 rounded-xl font-bold text-[#2B4C7E] bg-[#EFF5FC] hover:bg-[#DCE7F7] border border-[#BFDBFE] cursor-pointer flex items-center gap-1"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>前因后果</span>
                    </button>
                  </div>

                  {/* 展开的三维考点垂直折叠列表 */}
                  {isExpanded && (
                    <div className="mt-4 pt-3 border-t-2 border-[#E8DFC9] space-y-3 animate-in fade-in duration-150">
                      {categorizedDimensions.map((cat) => (
                        <div
                          key={cat.id}
                          className={`p-3 rounded-xl border ${cat.borderClass} ${cat.bgClass} space-y-2`}
                        >
                          <div className={`font-bold text-xs ${cat.headerColor} flex items-center justify-between`}>
                            <span>{cat.title}</span>
                            <span className="text-[10px] opacity-75">{cat.badge}</span>
                          </div>
                          <div className="space-y-1.5 divide-y divide-black/5">
                            {cat.items.map((item) => (
                              <div key={item.key} className="pt-1.5 first:pt-0 text-xs leading-relaxed">
                                <span className={`inline-block font-bold px-1.5 py-0.2 rounded text-[10px] border mr-1.5 ${item.color}`}>
                                  {item.label}
                                </span>
                                <span className="text-[#3A3127] font-serif">{item.content}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 史事因果前因后果抽屉 */}
        {showCausalityModal && selectedEvent && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-[#FAF7F0] w-full sm:max-w-2xl max-h-[80vh] rounded-t-3xl sm:rounded-2xl border-2 border-[#D8CEBC] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-200">
              <div className="p-4 border-b border-[#E3D8C8] bg-[#F4EFE6] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-[#8C2E22]" />
                  <h3 className="font-serif font-bold text-base text-[#1F1C18]">
                    前因后果：{selectedEvent.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCausalityModal(false)}
                  className="p-1.5 rounded-lg bg-[#E8DFD0] hover:bg-[#DDD2C0] text-[#594C3F]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-4 text-xs sm:text-sm">
                <div className="space-y-2">
                  <div className="font-bold text-[#8C2E22] text-xs uppercase tracking-wider">
                    【前因】起因历史因论 ({causalityData.causes.length} 条)
                  </div>
                  {causalityData.causes.length === 0 ? (
                    <div className="text-xs text-gray-500 italic">暂无前因记录</div>
                  ) : (
                    causalityData.causes.map((c, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-xl border border-[#ECCDC7] space-y-1">
                        <div className="font-bold text-[#8C2E22]">{c.fromEvent}</div>
                        <div className="text-[#4A3D31]">{c.reason}</div>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-[#E8DFC9]">
                  <div className="font-bold text-[#2B4C7E] text-xs uppercase tracking-wider">
                    【后果】后续深远影响 ({causalityData.effects.length} 条)
                  </div>
                  {causalityData.effects.length === 0 ? (
                    <div className="text-xs text-gray-500 italic">暂无后果记录</div>
                  ) : (
                    causalityData.effects.map((ef, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-xl border border-[#BFDBFE] space-y-1">
                        <div className="font-bold text-[#2B4C7E]">{ef.toEvent}</div>
                        <div className="text-[#4A3D31]">{ef.resultingEffect}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 历史版图全景弹窗 */}
        <HistoricalTerritoryModal
          isOpen={showTerritoryModal}
          onClose={() => setShowTerritoryModal(false)}
        />

        {/* 历史统治制度全景弹窗 */}
        <HistoricalSystemModal
          isOpen={showSystemModal}
          onClose={() => setShowSystemModal(false)}
        />

        <footer className="flex-none bg-[#FAF7F0] border-t border-[#E5DACB] py-2 px-6 flex flex-col items-center justify-center">
          <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
            Mr.Zheng制作
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col bg-[#F8F5EE] text-[#241F1A] select-none overflow-hidden font-serif transition-all duration-300 ${
        isLandscape
          ? 'portrait:w-[100vh] portrait:h-[100vw] portrait:fixed portrait:top-1/2 portrait:left-1/2 portrait:-translate-x-1/2 portrait:-translate-y-1/2 portrait:rotate-90 portrait:origin-center scale-[0.92] sm:scale-100'
          : ''
      }`}
    >
      {/* 顶部工具栏：左侧返回与横竖屏切换 + 中间“国内/国外”两大分类按钮 + 右侧精准搜索 */}
      <header className="flex-none h-14 px-2 sm:px-6 border-b border-[#E3D8C8] bg-[#FAF7F0] flex items-center justify-between gap-1.5 sm:gap-4 z-30 shadow-xs">
        {/* 左侧操作组：返回 + 横竖屏切换 + 历史版图 + 历史制度 */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer shadow-2xs shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
            <span>返回</span>
          </button>

          {/* 横屏 / 竖屏切换按钮 */}
          <button
            type="button"
            onClick={() => setIsLandscape((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer shadow-2xs shrink-0 whitespace-nowrap border ${
              isLandscape
                ? 'bg-[#8C2E22] text-white border-[#742318] ring-2 ring-[#8C2E22]/20'
                : 'bg-[#FAF3E8] hover:bg-[#F2E5D3] text-[#8C2E22] border-[#E5D5BF]'
            }`}
            title={isLandscape ? '切换为普通竖屏视图' : '切换为横屏移动端宽屏视界'}
          >
            <RotateCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform ${isLandscape ? 'rotate-90' : ''}`} />
            <span className="hidden sm:inline">{isLandscape ? '竖屏' : '横屏'}</span>
          </button>

          {/* 历史版图：国内各历史时期版图与国外帝国形成版图 */}
          <button
            type="button"
            onClick={() => setShowTerritoryModal(true)}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold text-[#8C2E22] bg-[#FDF2ED] hover:bg-[#FBE5DA] border border-[#ECCDC7] transition-all cursor-pointer shadow-2xs shrink-0 whitespace-nowrap"
            title="查看历史版图（国内各历史时期疆域与国外帝国形成版图）"
          >
            <Map className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C2E22]" />
            <span>历史版图</span>
          </button>

          {/* 历史制度：国内时期统治制度与国外国家时期统治制度（在历史版图右边） */}
          <button
            type="button"
            onClick={() => setShowSystemModal(true)}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold text-[#2B4C7E] bg-[#EFF5FC] hover:bg-[#DEEAFC] border border-[#C6DCF6] transition-all cursor-pointer shadow-2xs shrink-0 whitespace-nowrap"
            title="查看历史统治制度（历代统治制度演进与世界统治制度）"
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2B4C7E]" />
            <span>历史制度</span>
          </button>
        </div>

        {/* 核心分类切换按钮：国内 vs 国外（加强 shrink-0 与 whitespace-nowrap 杜绝换行变形） */}
        <div className="inline-flex items-center p-0.5 sm:p-1 bg-[#ECE3D2] rounded-xl border border-[#DCD0BD] shadow-inner shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveRegion('domestic');
              setSelectedEventId(null);
              setActiveDimension(null);
              setShowCausalityModal(false);
            }}
            className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeRegion === 'domestic'
                ? 'bg-white text-[#8C2E22] shadow-sm scale-[1.02]'
                : 'text-[#695C4C] hover:text-[#231F1B] hover:bg-white/40'
            }`}
          >
            <Landmark className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="whitespace-nowrap">国内历史</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FAF3E8] text-[#8C2E22]/80 border border-[#E8DEC8] shrink-0">
              {UNIFIED_DOMESTIC_EVENTS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveRegion('international');
              setSelectedEventId(null);
              setActiveDimension(null);
              setShowCausalityModal(false);
            }}
            className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-classical font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
              activeRegion === 'international'
                ? 'bg-white text-[#2B4C7E] shadow-sm scale-[1.02]'
                : 'text-[#695C4C] hover:text-[#231F1B] hover:bg-white/40'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="whitespace-nowrap">国外历史</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#EFF5FC] text-[#2B4C7E]/80 border border-[#D3E2F4] shrink-0">
              {UNIFIED_INTERNATIONAL_EVENTS.length}
            </span>
          </button>
        </div>

        {/* 右上角搜索栏：自适应弹性宽度 */}
        <div className="relative w-24 sm:w-48 md:w-60 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C7F6F] absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearching(true);
              }}
              onFocus={() => setIsSearching(true)}
              onKeyDown={handleKeyDown}
              placeholder="搜索事件/年份..."
              className="w-full pl-7 sm:pl-9 pr-6 sm:pr-7 py-1 sm:py-1.5 text-xs sm:text-sm bg-white border border-[#D5C9B8] rounded-full focus:outline-none focus:border-[#A33526] text-[#241F1A] placeholder-[#968A7C] transition-all shadow-2xs whitespace-nowrap truncate"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8C7F6F] hover:text-[#231F1B]"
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

      {/* 主横向+纵向自由滚动画卷区域（支持自由上下拖动浏览密集卡片与全貌） */}
      <div className="flex-1 flex overflow-hidden relative">
        <main
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
          className="flex-1 overflow-x-auto overflow-y-auto select-none cursor-grab active:cursor-grabbing classical-scroll-x classical-scroll-y relative flex flex-col"
        >
          <div className="min-w-max min-h-full flex flex-col justify-end mt-auto relative px-10 sm:px-20 pb-6 pt-10">
            
            {/* 上半部分：分层排布（常规事件柱 + 跨度分级显示：国内大括号/国外右侧虚线） */}
            <div
              className="flex-1 flex flex-col justify-end relative z-10 pb-3"
              style={{
                minHeight: maxTrackLevel > 0 ? `${maxTrackLevel * macroTrackStepY + baseMacroCardBottomY + 60}px` : '320px',
                paddingTop: maxTrackLevel > 0 ? `${maxTrackLevel * macroTrackStepY + 40}px` : '20px',
              }}
            >
              {/* 分级跨度大事件层（国内>=10年显示大括号及年份；国外>=50年显示右侧虚线竖线，虚线止于事件底部） */}
              {macroSpanTracks.length > 0 && (
                <div className="absolute inset-0 pointer-events-none z-20">
                  {macroSpanTracks.map((item) => {
                    const isSelected = selectedEventId === item.event.id;
                    const startPos = columnOffsets[item.startGroupIndex];
                    const endPos = columnOffsets[item.endGroupIndex];
                    if (!startPos) return null;

                    // 虚线与大括号严格以列中心 (center) 轴线为准
                    const leftCenter = startPos.center;
                    const rightCenter = endPos ? endPos.center : leftCenter + 280;
                    const spanWidth = Math.max(280, rightCenter - leftCenter);

                    // 卡片距离底部主轴的垂直基准高度，虚线精准止步于该高度（不延伸整个页面）
                    const cardBottomY = baseMacroCardBottomY + item.trackLevel * macroTrackStepY;
                    const lineHeight = cardBottomY - 24; // 主轴节点 (bottom: 24px) 延伸至卡片底部

                    const isDomestic = item.event.region === 'domestic';
                    const themeColor = isDomestic ? '#A33526' : '#2B4C7E';
                    const themeBorder = isDomestic ? 'border-[#A33526]' : 'border-[#2B4C7E]';
                    const themeDashedBorder = isDomestic ? 'border-[#A33526]/75' : 'border-[#2B4C7E]/75';
                    const themeBg = isDomestic ? 'bg-[#FAF1F0]' : 'bg-[#EFF5FC]';
                    const themeText = isDomestic ? 'text-[#8C2E22]' : 'text-[#2B4C7E]';

                    return (
                      <div key={`macro-track-${item.event.id}-${item.trackLevel}`} className="absolute inset-0 pointer-events-none">
                        {/* 起始垂直虚线：从起始主轴节点垂直向上延伸，精确到达卡片底部即停止 */}
                        <div
                          style={{
                            position: 'absolute',
                            left: `${leftCenter}px`,
                            bottom: '24px',
                            height: `${lineHeight}px`,
                          }}
                          className={`w-0 border-l-2 border-dashed transition-all duration-300 z-10 ${
                            isSelected ? `${themeBorder} opacity-100` : `${themeDashedBorder} opacity-70`
                          }`}
                        >
                          {/* 底部主轴连接圆点 */}
                          <div
                            style={{ backgroundColor: themeColor }}
                            className="absolute -bottom-1 -left-[5px] w-2.5 h-2.5 rounded-full border-2 border-white shadow-xs"
                          />
                        </div>

                        {/* 终止垂直虚线：对于国外>=50年显示右侧虚线竖线，从结束主轴节点垂直向上延伸到达卡片底部即停止 */}
                        <div
                          style={{
                            position: 'absolute',
                            left: `${rightCenter}px`,
                            bottom: '24px',
                            height: `${lineHeight}px`,
                          }}
                          className={`w-0 border-l-2 border-dashed transition-all duration-300 z-10 ${
                            isSelected ? `${themeBorder} opacity-100` : `${themeDashedBorder} opacity-70`
                          }`}
                        >
                          {/* 底部主轴连接圆点 */}
                          <div
                            style={{ backgroundColor: themeColor }}
                            className="absolute -bottom-1 -left-[5px] w-2.5 h-2.5 rounded-full border-2 border-white shadow-xs"
                          />
                        </div>

                        {/* 针对国内历史跨度>10年的上方大括号拱形装饰或跨度顶梁 */}
                        {isDomestic && (
                          <div
                            style={{
                              position: 'absolute',
                              left: `${leftCenter}px`,
                              width: `${spanWidth}px`,
                              bottom: `${cardBottomY - 14}px`,
                              height: '14px',
                            }}
                            className="flex items-end justify-center pointer-events-none z-15 opacity-85"
                          >
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 14">
                              {/* 经典大括号拱形曲线 */}
                              <path
                                d="M 0 14 Q 0 0, 10 0 L 45 0 Q 50 0, 50 -3 Q 50 0, 55 0 L 90 0 Q 100 0, 100 14"
                                fill="none"
                                stroke="#A33526"
                                strokeWidth="2"
                                strokeDasharray="3 3"
                              />
                            </svg>
                          </div>
                        )}

                        {/* 宏观大事件卡片实体（位于虚线与大括号上方作为跨度顶梁） */}
                        <div
                          id={`macro-event-${item.event.id}`}
                          onClick={() => handleSelectEvent(item.event)}
                          style={{
                            position: 'absolute',
                            left: `${leftCenter}px`,
                            bottom: `${cardBottomY}px`,
                            width: `${spanWidth}px`,
                          }}
                          className={`pointer-events-auto rounded-2xl border-2 transition-all duration-300 p-3 sm:p-3.5 shadow-md cursor-pointer text-left z-20 ${
                            isSelected
                              ? `bg-white ${themeBorder} ring-3 ring-[#A33526]/30 shadow-xl scale-[1.01]`
                              : 'bg-[#FCFAF7] hover:bg-white border-[#8C2E22]/60 hover:border-[#A33526] hover:shadow-lg'
                          }`}
                        >
                          {/* 卡片头部：时间跨度与宏观标识 */}
                          <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                            <span
                              className={`text-[11px] px-2.5 py-0.5 rounded-full font-sans font-bold leading-tight flex items-center gap-1 border ${
                                themeBg
                              } ${themeText} ${isDomestic ? 'border-[#ECCDC7]' : 'border-[#D0E2F7]'}`}
                            >
                              <Clock className="w-3 h-3 shrink-0 opacity-80" />
                              <span className="whitespace-nowrap">{item.event.date}</span>
                            </span>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {/* 相关史事快捷入口按钮 */}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectEvent(item.event, true);
                                }}
                                className="text-[11px] px-2.5 py-0.5 rounded-md font-classical font-bold bg-[#8C2E22] text-white hover:bg-[#A33526] transition-colors flex items-center gap-1 shadow-2xs cursor-pointer whitespace-nowrap"
                                title="查看该事件的前因后果相关史事"
                              >
                                <GitBranch className="w-3 h-3" />
                                <span>相关史事</span>
                              </button>
                            </div>
                          </div>

                          {/* 事件完整名称 */}
                          <h3 className="font-classical font-bold text-sm sm:text-base text-[#1F1C18] leading-tight group-hover:text-[#A33526] transition-colors mb-2 break-words">
                            {item.event.title}
                          </h3>

                          {/* 起止方格与全景延伸带 */}
                          {item.event.startDateStr && item.event.endDateStr && (
                            <div className="pt-2 border-t border-[#E8DEC8] flex items-center justify-between gap-2 text-xs font-sans">
                              {/* 起始方格 */}
                              <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FAF3E8] border border-[#E0D0BD] text-[#8C2E22] font-bold shrink-0 shadow-2xs whitespace-nowrap">
                                <span className="text-[10px] text-[#A65B32] font-serif">起:</span>
                                <span>{item.event.startDateStr}</span>
                              </div>

                              {/* 跨度延伸连线 */}
                              <div className="flex-1 flex items-center justify-center relative px-2">
                                <div className="w-full h-1 bg-gradient-to-r from-[#A33526]/70 via-[#8A5A2B] to-[#2B4C7E]/70 rounded-full" />
                              </div>

                              {/* 终止方格 */}
                              <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#EFF5FC] border border-[#CBDDF5] text-[#2B4C7E] font-bold shrink-0 shadow-2xs whitespace-nowrap">
                                <span className="text-[10px] text-[#4A72A8] font-serif">止:</span>
                                <span>{item.event.endDateStr}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 下方常规历史事件列（按时间柱严格居中排布，圆圈与年份精准轴线对齐，多事件自适应字体与缩放） */}
              <div className="flex items-end gap-12 relative z-10">
                {timelineGroups.map((group) => {
                  const eventCount = group.events.length;
                  const isDense = eventCount >= 2;

                  return (
                    <div
                      key={group.key}
                      style={{
                        width: `${group.columnWidth}px`,
                      }}
                      className="flex flex-col items-center justify-end shrink-0 relative group transition-all duration-300 text-center"
                    >
                      {/* 同一时间柱上的常规事件卡片群：居中金字塔向上堆叠 */}
                      {group.events.length > 0 ? (
                        <div className={`w-full flex flex-col-reverse items-center ${isDense ? 'gap-2 mb-2' : 'gap-2.5 mb-2.5'}`}>
                          {group.events.map((event) => {
                            const isSelected = selectedEventId === event.id;

                            return (
                              <div
                                key={event.id}
                                id={`timeline-event-${event.id}`}
                                onClick={() => handleSelectEvent(event)}
                                style={{ width: `${event.boxWidth}px` }}
                                className={`rounded-xl border transition-all duration-300 shadow-xs cursor-pointer text-left relative ${
                                  isDense ? 'p-2.5' : 'p-3'
                                } ${
                                  isSelected
                                    ? 'bg-white border-[#A33526] ring-2 ring-[#A33526]/30 shadow-lg scale-[1.02] z-30'
                                    : 'bg-[#FCFAF7] hover:bg-white border-[#E4DCCE] hover:border-[#B5A591] hover:shadow-md'
                                }`}
                              >
                                {/* 卡片上方：完整显示事件时间 + 快捷相关史事按钮 */}
                                <div className="flex items-center justify-between gap-1.5 mb-1.5 flex-wrap">
                                  <span
                                    className={`text-[11px] px-2 py-0.5 rounded font-sans font-bold leading-tight flex items-center gap-1 shrink-0 whitespace-nowrap ${
                                      event.region === 'domestic'
                                        ? 'bg-[#FAF1F0] text-[#A33526] border border-[#ECCDC7]'
                                        : 'bg-[#EFF5FC] text-[#2B4C7E] border border-[#D0E2F7]'
                                    }`}
                                  >
                                    <Clock className="w-3 h-3 shrink-0 opacity-75" />
                                    <span className="whitespace-nowrap">{event.date}</span>
                                  </span>

                                  {/* 卡片右上角快捷“相关史事”按钮 */}
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleSelectEvent(event, true);
                                    }}
                                    className="text-[10px] px-2 py-0.5 rounded font-classical font-bold bg-[#FAF3E8] hover:bg-[#8C2E22] text-[#8C2E22] hover:text-white border border-[#E5D7C3] transition-colors flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
                                    title="查看前因后果相关史事"
                                  >
                                    <GitBranch className="w-3 h-3" />
                                    <span>相关史事</span>
                                  </button>
                                </div>

                                {/* 事件完整名称：根据多事件密集度自适应字体大小 */}
                                <h3
                                  className={`font-classical font-bold text-[#1F1C18] leading-snug group-hover:text-[#A33526] transition-colors break-words ${
                                    isDense ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                                  }`}
                                >
                                  {event.title}
                                </h3>

                                {/* 起止方格与跨度显示 */}
                                {event.isOverCentury ? (
                                  <div className="mt-2 pt-1.5 border-t border-[#E8DEC8] flex flex-col gap-1 text-xs font-sans">
                                    <div className="flex items-center justify-between gap-1 flex-wrap">
                                      {/* 起始方格 */}
                                      <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF3E8] border border-[#E0D0BD] text-[#8C2E22] font-bold text-[11px] sm:text-xs min-w-0 max-w-full">
                                        <span className="text-[10px] text-[#A65B32] font-serif shrink-0">起:</span>
                                        <span className="truncate">{event.startDateStr || event.yearDisplay}</span>
                                      </div>

                                      {/* 跨度渐变连线 */}
                                      <div className="hidden min-[360px]:flex flex-1 items-center justify-center relative px-1 min-w-[10px]">
                                        <div className="w-full h-0.5 bg-gradient-to-r from-[#A33526]/40 via-[#8A5A2B]/40 to-[#2B4C7E]/40 rounded-full" />
                                      </div>

                                      {/* 终止方格 */}
                                      <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#EFF5FC] border border-[#CBDDF5] text-[#2B4C7E] font-bold text-[11px] sm:text-xs min-w-0 max-w-full">
                                        <span className="text-[10px] text-[#4A72A8] font-serif shrink-0">止:</span>
                                        <span className="truncate">{event.endDateStr || '—'}</span>
                                      </div>
                                    </div>

                                    {/* 跨度时间备注胶囊 */}
                                    <div className="flex items-center justify-between gap-1 mt-0.5 flex-wrap">
                                      <span className="px-2 py-0.5 text-[10px] sm:text-xs bg-[#FAF3E8] text-[#8C5D30] font-bold border border-[#E0D0BD] rounded-md shadow-2xs whitespace-nowrap">
                                        跨度约 {Math.round(event.spanYears)} 年
                                      </span>
                                      {event.durationNote && (
                                        <span className="text-[10px] sm:text-xs text-[#7A6B5D] truncate font-serif" title={event.durationNote}>
                                          {event.durationNote}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ) : event.showStartEndBracket && event.startDateStr && event.endDateStr ? (
                                  <div className="mt-2 pt-1.5 border-t border-[#E8DEC8] flex flex-col gap-1 text-xs font-sans">
                                    <div className="flex items-center justify-between gap-1 flex-wrap">
                                      <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF3E8] border border-[#E0D0BD] text-[#8C2E22] font-bold text-[11px] sm:text-xs min-w-0 max-w-full">
                                        <span className="text-[10px] text-[#A65B32] font-serif shrink-0">起:</span>
                                        <span className="truncate">{event.startDateStr}</span>
                                      </div>

                                      <div className="hidden min-[360px]:flex flex-1 items-center justify-center relative px-1 min-w-[10px]">
                                        <div className="w-full h-0.5 bg-gradient-to-r from-[#A33526]/40 via-[#8A5A2B]/40 to-[#2B4C7E]/40 rounded-full" />
                                      </div>

                                      <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#EFF5FC] border border-[#CBDDF5] text-[#2B4C7E] font-bold text-[11px] sm:text-xs min-w-0 max-w-full">
                                        <span className="text-[10px] text-[#4A72A8] font-serif shrink-0">止:</span>
                                        <span className="truncate">{event.endDateStr}</span>
                                      </div>
                                    </div>
                                    {event.spanYears >= 1 && (
                                      <div className="flex items-center justify-end">
                                        <span className="text-[10px] sm:text-xs text-[#8C5D30] font-sans font-medium">
                                          历时约 {Math.round(event.spanYears)} 年
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                ) : null}

                                {/* 超长时间备注 */}
                                {event.durationNote && !event.showStartEndBracket && (
                                  <div className="mt-1.5 pt-1.5 border-t border-[#EDE4D5] flex items-center gap-1 text-[11px] text-[#8C5D30] font-sans">
                                    <Calendar className="w-3 h-3 shrink-0 text-[#8C5D30]/80" />
                                    <span className="font-medium whitespace-nowrap">{event.durationNote}</span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="w-full h-6 mb-2.5" />
                      )}

                      {/* 连接竖线：严格居中将事件卡片引向下方坐标轴 */}
                      <div className="w-0.5 h-4 bg-[#8A5A2B]/40 group-hover:bg-[#A33526] transition-colors mx-auto" />

                      {/* 坐标轴节点圆圈：严格居中 */}
                      <div
                        onClick={() => {
                          if (group.events.length > 0) {
                            handleSelectEvent(group.events[0]);
                          }
                        }}
                        className={`w-6 h-6 rounded-full border-2 bg-[#FCFAF7] group-hover:scale-110 flex items-center justify-center transition-all cursor-pointer shadow-xs z-20 mx-auto ${
                          group.isEndMarker
                            ? 'border-[#266B3F] group-hover:border-[#1E7238]'
                            : 'border-[#8A5A2B] group-hover:border-[#A33526]'
                        }`}
                        title={`${group.yearDisplay}${group.specificDate ? ' ' + group.specificDate : ''}`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            group.isEndMarker
                              ? 'bg-[#266B3F] group-hover:bg-[#1E7238]'
                              : 'bg-[#8A5A2B] group-hover:bg-[#A33526]'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 贯穿全图的水平时间坐标主轴 */}
            <div className="relative h-1.5 bg-gradient-to-r from-[#A33526]/60 via-[#8A5A2B] to-[#2B4C7E]/60 rounded-full z-10 shadow-2xs w-full" />

            {/* 下半部分：只显示日期（第一行年份，第二行具体日期，独立规整展示；结束时间以统一绿色区域标示） */}
            <div className="h-20 flex items-start pt-2 relative z-10">
              <div className="flex items-start gap-12 relative">
                {timelineGroups.map((group) => {
                  return (
                    <div
                      key={`date-${group.key}`}
                      style={{ width: `${group.columnWidth}px` }}
                      className="shrink-0 flex flex-col items-center justify-start text-center space-y-1 transition-all duration-300"
                    >
                      {/* 第一行：年份 (结束日期统一使用绿色区域标签，起始/常规使用红褐色胶囊标签) */}
                      {group.isEndMarker ? (
                        <div className="font-classical font-bold text-xs sm:text-sm text-[#1E7238] tracking-wide bg-[#EAF6EE] px-3 py-0.5 rounded-full border border-[#B8E2C4] shadow-2xs whitespace-nowrap flex items-center gap-1">
                          <span className="text-[10px] text-[#2F855A] font-serif font-normal">止:</span>
                          <span>{group.yearDisplay}</span>
                        </div>
                      ) : (
                        <div className="font-classical font-bold text-xs sm:text-sm text-[#8C2E22] tracking-wide bg-[#F4EBDB] px-3 py-0.5 rounded-full border border-[#E2D4C0] shadow-2xs whitespace-nowrap">
                          {group.yearDisplay}
                        </div>
                      )}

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

        {/* 左右滑动的悬浮指示器 */}
        <button
          type="button"
          onClick={() => scrollByAmount(-600)}
          disabled={!canScrollLeft}
          className={`absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white shadow-xl border border-[#DDD2C2] text-[#473F35] flex items-center justify-center transition-all z-30 ${
            canScrollLeft
              ? 'hover:text-[#A33526] hover:scale-110 cursor-pointer opacity-100'
              : 'opacity-35 cursor-not-allowed'
          }`}
          title="向左平移浏览历史"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
        </button>

        <button
          type="button"
          onClick={() => scrollByAmount(600)}
          disabled={!canScrollRight}
          className={`absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white shadow-xl border border-[#DDD2C2] text-[#473F35] flex items-center justify-center transition-all z-30 ${
            canScrollRight
              ? 'hover:text-[#A33526] hover:scale-110 cursor-pointer opacity-100 ring-2 ring-[#A33526]/20 animate-pulse'
              : 'opacity-35 cursor-not-allowed'
          }`}
          title="向右平移浏览历史"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
        </button>
        {/* 垂直上下滑动悬浮辅助导航条（支持用户在密集/横屏高度不足时随时一键滑动至高位事件或主轴） */}
        <div className="absolute right-3 sm:right-6 bottom-5 flex flex-col items-center gap-1.5 z-30 bg-white/90 backdrop-blur-xs p-1 rounded-xl shadow-lg border border-[#DDD2C2]">
          <button
            type="button"
            onClick={() => scrollToVerticalPosition('top')}
            className="w-8 h-8 rounded-lg bg-[#FAF5EE] hover:bg-[#8C2E22] text-[#6B5A49] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs group"
            title="一键滑至顶部（查看最高层级事件）"
          >
            <ChevronUp className="w-4 h-4 stroke-[2.5]" />
          </button>
          <button
            type="button"
            onClick={() => scrollVerticalByAmount(-220)}
            className="w-8 h-8 rounded-lg bg-[#FAF5EE] hover:bg-[#8C2E22] text-[#6B5A49] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            title="向上微移"
          >
            <span className="text-[11px] font-bold">▲</span>
          </button>
          <span className="text-[9px] font-classical font-bold text-[#8C2E22] select-none py-0.5">
            上下
          </span>
          <button
            type="button"
            onClick={() => scrollVerticalByAmount(220)}
            className="w-8 h-8 rounded-lg bg-[#FAF5EE] hover:bg-[#8C2E22] text-[#6B5A49] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            title="向下微移"
          >
            <span className="text-[11px] font-bold">▼</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToVerticalPosition('bottom')}
            className="w-8 h-8 rounded-lg bg-[#FAF5EE] hover:bg-[#8C2E22] text-[#6B5A49] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            title="一键滑至底部时间轴"
          >
            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* 独立时空漫游进度条 */}
      <div className="flex-none bg-[#F7F2E8] border-t border-[#E4D7C4] px-2 sm:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4 z-20 shadow-xs">
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <span className="text-xs font-classical font-bold text-[#8C2E22] flex items-center gap-1">
            <span className="whitespace-nowrap">漫游</span>
            <span className="font-sans font-bold bg-[#FAF2E5] text-[#8C2E22] px-1.5 py-0.5 rounded border border-[#ECDCC7] text-[10px] sm:text-[11px] whitespace-nowrap">
              {Math.round(scrollProgress)}%
            </span>
          </span>
        </div>

        {/* 高跟手性无延迟滑动触控条 */}
        <div
          ref={progressBarTrackRef}
          onPointerDown={handleScrubberPointerDown}
          onPointerMove={handleScrubberPointerMove}
          onPointerUp={handleScrubberPointerUp}
          onPointerCancel={handleScrubberPointerUp}
          className="relative flex-1 h-8 flex items-center cursor-pointer touch-none select-none group"
          title="点击或拖动直接跳转到对应时空"
        >
          {/* 底轨 */}
          <div className="w-full h-2 bg-[#E6DCCF] rounded-full overflow-hidden shadow-inner border border-[#D8CCBD]">
            {/* 填充进度条 */}
            <div
              className="h-full bg-gradient-to-r from-[#8C2E22] via-[#B45309] to-[#2B4C7E] rounded-full transition-none"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* 跟手滑块 */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border-2 border-[#8C2E22] shadow-md flex items-center justify-center pointer-events-none group-hover:scale-110 active:scale-125 transition-transform"
            style={{ left: `${scrollProgress}%` }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#8C2E22]" />
          </div>
        </div>

        {/* 快捷步进控制按钮组（含横向与纵向快速滑动） */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 text-xs font-sans text-[#5A4F42]">
          <button
            type="button"
            onClick={() => scrollToRatio(0)}
            className="px-1.5 sm:px-2 py-1 rounded bg-[#EFE7D8] hover:bg-[#E5DAC8] text-[#524434] transition-colors cursor-pointer text-[10px] sm:text-[11px] font-medium whitespace-nowrap"
            title="回到时间轴最开端"
          >
            ⏮ 始端
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(-350)}
            className="px-1.5 sm:px-2 py-1 rounded bg-[#EFE7D8] hover:bg-[#E5DAC8] text-[#524434] transition-colors cursor-pointer text-[10px] sm:text-[11px] font-medium whitespace-nowrap"
            title="向左平滑回退"
          >
            ◀ 慢退
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(350)}
            className="px-1.5 sm:px-2 py-1 rounded bg-[#EFE7D8] hover:bg-[#E5DAC8] text-[#524434] transition-colors cursor-pointer text-[10px] sm:text-[11px] font-medium whitespace-nowrap"
            title="向右平滑推进"
          >
            快进 ▶
          </button>
          <button
            type="button"
            onClick={() => scrollToRatio(100)}
            className="px-1.5 sm:px-2 py-1 rounded bg-[#EFE7D8] hover:bg-[#E5DAC8] text-[#524434] transition-colors cursor-pointer text-[10px] sm:text-[11px] font-medium whitespace-nowrap"
            title="跳转到时间轴最末端"
          >
            末端 ⏭
          </button>
          <div className="h-3.5 w-px bg-[#D5C7B4] mx-0.5 hidden sm:block" />
          <button
            type="button"
            onClick={() => scrollToVerticalPosition('top')}
            className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-1 rounded bg-[#E8E2D5] hover:bg-[#DCD4C4] text-[#8C2E22] transition-colors cursor-pointer text-[10px] font-medium whitespace-nowrap"
            title="滑至顶层事件"
          >
            <ChevronUp className="w-3 h-3" />
            <span>置顶</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToVerticalPosition('bottom')}
            className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-1 rounded bg-[#E8E2D5] hover:bg-[#DCD4C4] text-[#8C2E22] transition-colors cursor-pointer text-[10px] font-medium whitespace-nowrap"
            title="滑至轴心基线"
          >
            <ChevronDown className="w-3 h-3" />
            <span>归轴</span>
          </button>
        </div>
      </div>

      {/* 底部关键考点研读看板：三列并排布局（左侧：全景三类总览 | 中间：【前因】此前史事引起 | 右侧：【后果】影响并引发后事） */}
      {selectedEvent && (
        <div className="flex-none bg-[#FAF7F0] border-t-2 border-[#D8C7B0] px-3 sm:px-6 py-2 shadow-2xl relative z-30 transition-all duration-300 max-h-[46vh] sm:max-h-[350px] flex flex-col w-full">
          <div className="w-full flex flex-col h-full min-h-0 space-y-1.5">
            {/* 上部标题栏：事件名称 + 完整时间 + 起止跨度 + 关闭按钮 */}
            <div className="flex items-center justify-between gap-2 shrink-0 pb-1.5 border-b border-[#E8DCCB]">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-base font-classical font-bold text-[#1F1C18] tracking-wide flex items-center gap-1.5">
                  <span className={`w-2 h-3.5 rounded-xs ${selectedEvent.region === 'domestic' ? 'bg-[#8C2E22]' : 'bg-[#2B4C7E]'}`} />
                  <span>{selectedEvent.title}</span>
                </h2>

                <div className="flex items-center gap-1 text-[11px] sm:text-xs text-[#7A6C5C] font-sans bg-[#F0E9DC] px-2 py-0.5 rounded-md border border-[#DFD4C2]">
                  <Clock className="w-3 h-3 text-[#8C2E22]" />
                  <span>{selectedEvent.date}</span>
                </div>

                {selectedEvent.showStartEndBracket && selectedEvent.startDateStr && selectedEvent.endDateStr && (
                  <div className="hidden sm:flex items-center gap-1 text-[11px] font-sans">
                    <span className="px-1.5 py-0.5 rounded bg-[#FAF2E6] text-[#8A5A2B] border border-[#E5D7C3] font-medium">
                      起：{selectedEvent.startDateStr}
                    </span>
                    <span className="text-[#8A5A2B]">→</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#EFF5FC] text-[#2B4C7E] border border-[#D0E2F7] font-medium">
                      止：{selectedEvent.endDateStr}
                    </span>
                    <span className="text-[#7A6D5E]">
                      (约 {Math.round(selectedEvent.spanYears)} 年)
                    </span>
                  </div>
                )}
              </div>

              {/* 右侧关闭看板 */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEventId(null);
                    setActiveDimension(null);
                    setShowCausalityModal(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md text-[#7A6D5E] hover:text-[#231F1B] hover:bg-[#ECE3D2] border border-transparent hover:border-[#D5C7B4] transition-colors cursor-pointer"
                  title="关闭考点卡片"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>关闭</span>
                </button>
              </div>
            </div>

            {/* 移动端专属三列切换 Tab (小屏幕便捷切换，大屏幕直接呈现三列) */}
            <div className="flex md:hidden items-center gap-1 shrink-0 pb-1 overflow-x-auto classical-scroll-x">
              <button
                type="button"
                onClick={() => setActiveCategoryTab('all')}
                className={`px-2.5 py-0.5 rounded-md text-xs font-classical font-bold transition-all cursor-pointer border ${
                  activeCategoryTab === 'all'
                    ? 'bg-[#2E2822] text-[#F5EFE6] border-[#2E2822]'
                    : 'bg-white text-[#5C5042] border-[#DED3C4]'
                }`}
              >
                全景三类总览
              </button>
              <button
                type="button"
                onClick={() => setActiveCategoryTab('subject')}
                className={`px-2.5 py-0.5 rounded-md text-xs font-classical font-bold transition-all cursor-pointer border ${
                  activeCategoryTab === 'subject'
                    ? 'bg-[#B45309] text-white border-[#B45309]'
                    : 'bg-white text-[#B45309] border-[#DED3C4]'
                }`}
              >
                【前因】({causalityData.causes.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveCategoryTab('impact')}
                className={`px-2.5 py-0.5 rounded-md text-xs font-classical font-bold transition-all cursor-pointer border ${
                  activeCategoryTab === 'impact'
                    ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
                    : 'bg-white text-[#2B4C7E] border-[#DED3C4]'
                }`}
              >
                【后果】({causalityData.effects.length})
              </button>
            </div>

            {/* 左右核心并排展示区：左侧 1/2 考点全景总览 | 右侧 1/2 前因与后果（各占 1/4） */}
            <div className="flex flex-col md:flex-row gap-3 flex-1 min-h-0 overflow-hidden">
              
              {/* 左侧 1/2（50%）：全景考点总览（去重后 10 类要素精编，字号加大，层级明晰） */}
              <div className={`p-3 rounded-xl bg-white border border-[#E3D7C5] shadow-xs flex flex-col min-h-0 overflow-hidden w-full md:w-1/2 ${
                activeCategoryTab !== 'all' ? 'hidden md:flex' : 'flex'
              }`}>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#F0E5D4] shrink-0">
                  <div className="flex items-center gap-2 font-classical font-bold text-sm sm:text-base text-[#2E2822]">
                    <span className="w-2 h-4 bg-[#8C2E22] rounded-xs" />
                    <span>考点全景总览 (10维深度剖析)</span>
                  </div>
                  <span className="text-xs text-[#8C765C] font-serif">
                    背景 · 主体 · 影响
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto pr-1.5 space-y-3 classical-scroll-y">
                  {categorizedDimensions.map((cat) => (
                    <div
                      key={cat.id}
                      className={`p-2.5 sm:p-3 rounded-xl border ${cat.borderClass} ${cat.bgClass} shadow-2xs space-y-2`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-classical font-bold text-xs sm:text-sm ${cat.headerColor}`}>
                          {cat.title}
                        </span>
                        <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full border font-sans font-medium ${cat.badgeClass}`}>
                          {cat.badge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {cat.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={item.key}
                              className="p-2 sm:p-2.5 rounded-lg bg-white border border-[#EADBCC] text-left space-y-1 shadow-2xs"
                            >
                              <div className="flex items-center gap-1.5 font-classical font-bold text-xs sm:text-sm text-[#332A20]">
                                <span className={`p-1 rounded border ${item.color}`}>
                                  <Icon className="w-3 h-3" />
                                </span>
                                <span>{item.label}</span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 whitespace-pre-wrap">
                                {item.content}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 右侧 1/2（50%）：前因与后果结合区（内部平分为前因 25%、后果 25%） */}
              <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-h-0 overflow-hidden flex-1 md:flex-initial">
                
                {/* 右侧前半（25%）：【前因】此前史事引起 */}
                <div className={`p-2.5 rounded-xl bg-[#FAF5F0] border border-[#E8DCCB] shadow-xs flex flex-col min-h-0 overflow-hidden ${
                  activeCategoryTab !== 'subject' && activeCategoryTab !== 'all' ? 'hidden md:flex' : 'flex'
                }`}>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E8D7C0] shrink-0">
                    <div className="flex items-center gap-1.5 font-classical font-bold text-xs sm:text-sm text-[#B45309]">
                      <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-xs font-sans">
                        【前因】
                      </span>
                      <span>此前史事引起</span>
                    </div>
                    <span className="text-xs text-[#8C765C] font-sans font-bold">
                      {causalityData.causes.length} 条起因
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 classical-scroll-y font-serif">
                    {causalityData.causes.length === 0 ? (
                      <div className="text-xs sm:text-sm text-[#8C7E70] py-8 text-center">
                        暂无直接前因记录
                      </div>
                    ) : (
                      causalityData.causes.map((cause, idx) => (
                        <div
                          key={`cause-${idx}`}
                          className="p-2.5 sm:p-3 rounded-xl bg-white border border-[#E6DACB] shadow-2xs space-y-2 hover:border-[#B45309] transition-all"
                        >
                          {/* 链条标题：前因事件 -> 本事件 */}
                          <div className="flex items-center justify-between gap-1 flex-wrap pb-1.5 border-b border-[#F4EBE0]">
                            <button
                              type="button"
                              onClick={() => jumpToEventByTitle(cause.fromEvent)}
                              className="font-classical font-bold text-xs sm:text-sm text-[#8C2E22] hover:underline flex items-center gap-1 cursor-pointer"
                              title="点击定位该前因事件"
                            >
                              <span>{cause.fromEvent}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                            </button>
                            <span className="text-xs text-[#B45309] font-sans font-medium flex items-center gap-0.5">
                              <span>→ 导致本事件</span>
                            </span>
                          </div>

                          {/* 原因分块：独立标签与多行文本换行 */}
                          <div className="space-y-0.5">
                            <div className="inline-flex items-center font-bold text-[#B45309] bg-[#FEF3C7] px-1.5 py-0.5 rounded text-xs border border-[#FDE68A]">
                              【原因】
                            </div>
                            <div className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
                              {cause.reason}
                            </div>
                          </div>

                          {/* 怎么影响分块：独立标签与多行文本换行 */}
                          <div className="space-y-0.5">
                            <div className="inline-flex items-center font-bold text-[#0369A1] bg-[#E0F2FE] px-1.5 py-0.5 rounded text-xs border border-[#BAE6FD]">
                              【怎么影响】
                            </div>
                            <div className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
                              {cause.howItInfluences}
                            </div>
                          </div>

                          {/* 导致后果分块：独立标签与多行文本换行 */}
                          <div className="space-y-0.5">
                            <div className="inline-flex items-center font-bold text-[#8C2E22] bg-[#FAF1F0] px-1.5 py-0.5 rounded text-xs border border-[#ECCDC7]">
                              【导致后果】
                            </div>
                            <div className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
                              {cause.resultingEffect}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* 右侧后半（25%）：【后果】本事件影响并引发后事 */}
                <div className={`p-2.5 rounded-xl bg-[#F0F5FA] border border-[#CBDDF2] shadow-xs flex flex-col min-h-0 overflow-hidden ${
                  activeCategoryTab !== 'impact' && activeCategoryTab !== 'all' ? 'hidden md:flex' : 'flex'
                }`}>
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#C3D7EF] shrink-0">
                    <div className="flex items-center gap-1.5 font-classical font-bold text-xs sm:text-sm text-[#2B4C7E]">
                      <span className="px-1.5 py-0.5 rounded bg-[#EFF5FC] text-[#1E3A8A] border border-[#BFDBFE] text-xs font-sans">
                        【后果】
                      </span>
                      <span>影响引发后事</span>
                    </div>
                    <span className="text-xs text-[#486B9E] font-sans font-bold">
                      {causalityData.effects.length} 条后续
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 classical-scroll-y font-serif">
                    {causalityData.effects.length === 0 ? (
                      <div className="text-xs sm:text-sm text-[#738CA8] py-8 text-center">
                        暂无直接后果记录
                      </div>
                    ) : (
                      causalityData.effects.map((effect, idx) => (
                        <div
                          key={`effect-${idx}`}
                          className="p-2.5 sm:p-3 rounded-xl bg-white border border-[#D0E2F7] shadow-2xs space-y-2 hover:border-[#2B4C7E] transition-all"
                        >
                          {/* 链条标题：本事件 -> 后果事件 */}
                          <div className="flex items-center justify-between gap-1 flex-wrap pb-1.5 border-b border-[#E2EEFC]">
                            <span className="text-xs text-[#2B4C7E] font-sans font-medium flex items-center gap-0.5">
                              <span>本事件 → 引起</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => jumpToEventByTitle(effect.toEvent)}
                              className="font-classical font-bold text-xs sm:text-sm text-[#2B4C7E] hover:underline flex items-center gap-1 cursor-pointer"
                              title="点击定位该后果事件"
                            >
                              <span>{effect.toEvent}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                            </button>
                          </div>

                          {/* 原因分块：独立标签与多行文本换行 */}
                          <div className="space-y-0.5">
                            <div className="inline-flex items-center font-bold text-[#B45309] bg-[#FEF3C7] px-1.5 py-0.5 rounded text-xs border border-[#FDE68A]">
                              【原因】
                            </div>
                            <div className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
                              {effect.reason}
                            </div>
                          </div>

                          {/* 怎么影响分块：独立标签与多行文本换行 */}
                          <div className="space-y-0.5">
                            <div className="inline-flex items-center font-bold text-[#0369A1] bg-[#E0F2FE] px-1.5 py-0.5 rounded text-xs border border-[#BAE6FD]">
                              【怎么影响】
                            </div>
                            <div className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
                              {effect.howItInfluences}
                            </div>
                          </div>

                          {/* 导致后果分块：独立标签与多行文本换行 */}
                          <div className="space-y-0.5">
                            <div className="inline-flex items-center font-bold text-[#8C2E22] bg-[#FAF1F0] px-1.5 py-0.5 rounded text-xs border border-[#ECCDC7]">
                              【导致后果】
                            </div>
                            <div className="text-xs sm:text-sm text-[#382E24] font-serif leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
                              {effect.resultingEffect}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* 历史版图全景弹窗 */}
      <HistoricalTerritoryModal
        isOpen={showTerritoryModal}
        onClose={() => setShowTerritoryModal(false)}
      />

      {/* 历史统治制度全景弹窗 */}
      <HistoricalSystemModal
        isOpen={showSystemModal}
        onClose={() => setShowSystemModal(false)}
      />

      {/* 底部统一步伐与全局署名要求：细横线 + 隔开小一点 + 一行小字 Mr.Zheng制作 */}
      <footer className="flex-none bg-[#FAF7F0] border-t border-[#E5DACB] py-2 px-6 flex flex-col items-center justify-center">
        <div className="text-[11px] text-[#7A6E5E] font-serif tracking-wider">
          Mr.Zheng制作
        </div>
      </footer>
    </div>
  );
};
