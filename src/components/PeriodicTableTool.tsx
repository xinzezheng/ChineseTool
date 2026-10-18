import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  X,
  Search,
  FlaskConical,
  Info,
  ChevronLeft,
  ChevronRight,
  Atom,
  GraduationCap,
  Layers,
  LayoutGrid,
  ListFilter,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles
} from 'lucide-react';
import {
  PERIODIC_ELEMENTS,
  ChemicalElement,
  ElementCategory
} from '../data/periodicTableData';

interface PeriodicTableToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

// 元素分类样式与配色定义
export const CATEGORY_CONFIG: Record<
  string,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    lightBg: string;
    pillBg: string;
    gradient: string;
    badgeBg: string;
    accentColor: string;
  }
> = {
  nonmetal: {
    label: '非金属',
    bg: 'bg-[#E3F2FD]',
    border: 'border-[#90CAF9]',
    text: 'text-[#0D47A1]',
    lightBg: 'bg-[#F0F8FF]',
    pillBg: 'bg-[#BBDEFB] text-[#0D47A1]',
    gradient: 'from-[#1976D2] to-[#0D47A1]',
    badgeBg: 'bg-blue-100 text-blue-900 border border-blue-300',
    accentColor: '#0D47A1'
  },
  alkali: {
    label: '碱金属',
    bg: 'bg-[#FFEBEE]',
    border: 'border-[#EF9A9A]',
    text: 'text-[#B71C1C]',
    lightBg: 'bg-[#FFF5F5]',
    pillBg: 'bg-[#FFCDD2] text-[#B71C1C]',
    gradient: 'from-[#E53935] to-[#B71C1C]',
    badgeBg: 'bg-red-100 text-red-900 border border-red-300',
    accentColor: '#B71C1C'
  },
  alkaline_earth: {
    label: '碱土金属',
    bg: 'bg-[#FFF3E0]',
    border: 'border-[#FFCC80]',
    text: 'text-[#E65100]',
    lightBg: 'bg-[#FFF8F0]',
    pillBg: 'bg-[#FFE0B2] text-[#E65100]',
    gradient: 'from-[#FB8C00] to-[#E65100]',
    badgeBg: 'bg-orange-100 text-orange-950 border border-orange-300',
    accentColor: '#E65100'
  },
  transition: {
    label: '过渡金属',
    bg: 'bg-[#EDE7F6]',
    border: 'border-[#D1C4E9]',
    text: 'text-[#4A148C]',
    lightBg: 'bg-[#F7F4FB]',
    pillBg: 'bg-[#D1C4E9] text-[#4A148C]',
    gradient: 'from-[#7B1FA2] to-[#4A148C]',
    badgeBg: 'bg-purple-100 text-purple-900 border border-purple-300',
    accentColor: '#4A148C'
  },
  metal: {
    label: '主族金属',
    bg: 'bg-[#E8F5E9]',
    border: 'border-[#A5D6A7]',
    text: 'text-[#1B5E20]',
    lightBg: 'bg-[#F2FAF3]',
    pillBg: 'bg-[#C8E6C9] text-[#1B5E20]',
    gradient: 'from-[#388E3C] to-[#1B5E20]',
    badgeBg: 'bg-green-100 text-green-950 border border-green-300',
    accentColor: '#1B5E20'
  },
  noble: {
    label: '稀有气体',
    bg: 'bg-[#F3E5F5]',
    border: 'border-[#CE93D8]',
    text: 'text-[#6A1B9A]',
    lightBg: 'bg-[#FAF3FB]',
    pillBg: 'bg-[#E1BEE7] text-[#6A1B9A]',
    gradient: 'from-[#8E24AA] to-[#5E35B1]',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-950 border border-fuchsia-300',
    accentColor: '#6A1B9A'
  },
  halogen: {
    label: '卤素',
    bg: 'bg-[#E0F2F1]',
    border: 'border-[#80CBC4]',
    text: 'text-[#004D40]',
    lightBg: 'bg-[#F0FAF9]',
    pillBg: 'bg-[#B2DFDB] text-[#004D40]',
    gradient: 'from-[#00897B] to-[#004D40]',
    badgeBg: 'bg-teal-100 text-teal-950 border border-teal-300',
    accentColor: '#004D40'
  },
  lanthanide: {
    label: '镧系金属',
    bg: 'bg-[#FFF8E1]',
    border: 'border-[#FFE082]',
    text: 'text-[#F57F17]',
    lightBg: 'bg-[#FFFDF6]',
    pillBg: 'bg-[#FFECB3] text-[#F57F17]',
    gradient: 'from-[#FFA000] to-[#E65100]',
    badgeBg: 'bg-amber-100 text-amber-950 border border-amber-300',
    accentColor: '#F57F17'
  },
  actinide: {
    label: '锕系金属',
    bg: 'bg-[#FBE9E7]',
    border: 'border-[#FFAB91]',
    text: 'text-[#BF360C]',
    lightBg: 'bg-[#FDF3F1]',
    pillBg: 'bg-[#FFCCBC] text-[#BF360C]',
    gradient: 'from-[#F4511E] to-[#BF360C]',
    badgeBg: 'bg-rose-100 text-rose-950 border border-rose-300',
    accentColor: '#BF360C'
  }
};

// 初中阶段必须掌握的重点元素编号集合：
// 1~20号 (H~Ca) 是初中课标绝对核心！
// 加上初中必考常见金属与非金属：Fe(26), Cu(29), Zn(30), Ag(47), Ba(56), Mn(25), Hg(80), Pt(78), Au(79), Pb(82), I(53), Br(35)
export const JUNIOR_HIGH_ELEMENT_NUMBERS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  25, 26, 29, 30, 35, 47, 53, 56, 78, 79, 80, 82
]);

// 细化元素分类
export function getDetailedCategoryKey(el: ChemicalElement): string {
  if (el.series === 'lanthanide') return 'lanthanide';
  if (el.series === 'actinide') return 'actinide';
  if (el.category === 'noble') return 'noble';
  if (el.group === 17) return 'halogen';
  if (el.group === 1 && el.number !== 1) return 'alkali';
  if (el.group === 2) return 'alkaline_earth';
  if (el.category === 'transition') return 'transition';
  if (el.category === 'metal') return 'metal';
  return 'nonmetal';
}

// 计算单个原子的真实实际微观质量 (克 g)
// 1 amu = 1.66053906660 × 10⁻²⁴ g
export function getDetailedAtomicMassInfo(atomicMass: number | string, atomicNumber: number) {
  const massVal = typeof atomicMass === 'number' ? atomicMass : parseFloat(String(atomicMass)) || 1;
  const singleAtomGrams = massVal * 1.6605390666e-24;
  const expStr = singleAtomGrams.toExponential(3);
  const [coeff, exp] = expStr.split('e');
  const powerNum = parseInt(exp, 10);

  const supMap: Record<string, string> = {
    '-': '⁻', '+': '⁺', '0': '⁰', '1': '¹', '2': '²', '3': '³',
    '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
  };
  const supPower = String(powerNum).split('').map((ch) => supMap[ch] || ch).join('');

  return {
    singleAtomGramsFormatted: `${coeff} × 10${supPower} g`,
    approxNeutrons: Math.max(0, Math.round(massVal - atomicNumber)),
    protonMassGrams: '1.673 × 10⁻²⁴ g',
    neutronMassGrams: '1.675 × 10⁻²⁴ g',
    singleElectronGrams: '9.109 × 10⁻²⁸ g',
    molarMassFormatted: `≈ ${massVal} g/mol`
  };
}

export const PeriodicTableTool: React.FC<PeriodicTableToolProps> = ({
  onBack,
  deviceMode = 'desktop'
}) => {
  // 表格显示模式切换：'junior' (初中重点版) | 'all' (全部 1-118 号完整元素周期表)
  const [tableScope, setTableScope] = useState<'junior' | 'all'>('junior');

  // 手机端/响应式视图模式：
  // 'grid' (全景表盘 - 支持整表缩放自适应与自由平移)
  // 'cards' (初中必背清单 - 适合手机垂直滑动的精美卡片)
  // 'list' (按族与分类全览 - 垂直分组查看)
  const [activeViewMode, setActiveViewMode] = useState<'grid' | 'cards' | 'list'>('grid');

  // 手机端全景表盘缩放模式：'fit' (整表自适应缩放铺满屏幕) | 'full' (100% 原始尺寸平滑滑动)
  const [gridZoomMode, setGridZoomMode] = useState<'fit' | 'full'>('fit');

  // 屏幕宽度自适应监听
  const [windowWidth, setWindowWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1080
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobileScreen = deviceMode === 'mobile' || windowWidth < 768;

  // 选中的元素（弹窗卡片展示）
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);

  // 动画状态：'idle' | 'opening' | 'open' | 'closing'
  const [animPhase, setAnimPhase] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');

  // 点击格子的源位置信息 { left, top, width, height }
  const [originRect, setOriginRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  // 定时器与 rAF 引用，防止快速连点或关闭时状态竞态
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRafRef = useRef<number | null>(null);

  // 搜索关键词
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 选中的分类筛选
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // 选中的卡片子页面标签：'experiments' | 'properties'
  const [activeCardTab, setActiveCardTab] = useState<'experiments' | 'properties'>('experiments');

  // 点击元素触发丝滑放大动画：直接从原小框平滑放大并加速飞至屏幕中央
  const handleElementClick = (el: ChemicalElement, e?: React.MouseEvent) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }

    if (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      setOriginRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      });
    } else {
      const tile = document.getElementById(`element-tile-${el.number}`);
      if (tile) {
        const rect = tile.getBoundingClientRect();
        setOriginRect({
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height
        });
      } else {
        setOriginRect(null);
      }
    }

    setSelectedElement(el);
    setAnimPhase('opening');
    setActiveCardTab(el.coreExperiments && el.coreExperiments.length > 0 ? 'experiments' : 'properties');

    // 采用双重 rAF 确保浏览器首帧绘制完毕原框位置后，平滑过渡至视口中心大卡片
    openRafRef.current = requestAnimationFrame(() => {
      openRafRef.current = requestAnimationFrame(() => {
        setAnimPhase('open');
      });
    });
  };

  // 关闭卡片：触发反向倒放动画，回到点击前的小框位置与大小
  const handleCloseCard = () => {
    if (animPhase === 'closing' || !selectedElement) return;
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }

    setAnimPhase('closing');
    closeTimerRef.current = setTimeout(() => {
      setSelectedElement(null);
      setAnimPhase('idle');
      setOriginRect(null);
      closeTimerRef.current = null;
    }, 320);
  };

  // 切换元素时，同步更新原点坐标至新元素的格子
  const selectElementByNumber = (num: number) => {
    const el = PERIODIC_ELEMENTS.find((item) => item.number === num);
    if (!el) return;
    const tile = document.getElementById(`element-tile-${num}`);
    if (tile) {
      const rect = tile.getBoundingClientRect();
      setOriginRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      });
    }
    setSelectedElement(el);
  };

  // 键盘快捷键支持 (ESC 关闭，方向键切换元素)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedElement) {
          handleCloseCard();
        } else {
          onBack();
        }
      } else if (selectedElement) {
        if (e.key === 'ArrowLeft' && selectedElement.number > 1) {
          selectElementByNumber(selectedElement.number - 1);
        } else if (e.key === 'ArrowRight' && selectedElement.number < 118) {
          selectElementByNumber(selectedElement.number + 1);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElement, animPhase, onBack]);

  // 组件卸载时清理定时器
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (openRafRef.current) cancelAnimationFrame(openRafRef.current);
    };
  }, []);

  // 前后元素切换
  const handlePrevElement = () => {
    if (!selectedElement || selectedElement.number <= 1) return;
    selectElementByNumber(selectedElement.number - 1);
  };

  const handleNextElement = () => {
    if (!selectedElement || selectedElement.number >= 118) return;
    selectElementByNumber(selectedElement.number + 1);
  };

  // 计算卡片从原小框飞入视口中心及倒放缩小的 GPU 硬件加速样式
  const getCardAnimStyle = (): React.CSSProperties => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;

    const targetCenterX = vw / 2;
    const targetCenterY = vh / 2;

    const originCenterX = originRect ? originRect.left + originRect.width / 2 : targetCenterX;
    const originCenterY = originRect ? originRect.top + originRect.height / 2 : targetCenterY;

    const deltaX = originCenterX - targetCenterX;
    const deltaY = originCenterY - targetCenterY;

    const cardRefWidth = Math.min(720, vw - 24);
    const scale = originRect ? Math.max(originRect.width / cardRefWidth, 0.08) : 0.15;

    if (animPhase === 'opening') {
      return {
        transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${scale})`,
        opacity: 0.95,
        borderRadius: '16px',
        transition: 'none',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    if (animPhase === 'open') {
      return {
        transform: 'translate3d(0, 0, 0) scale(1)',
        opacity: 1,
        borderRadius: '24px',
        transition:
          'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 380ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    if (animPhase === 'closing') {
      return {
        transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${scale})`,
        opacity: 0,
        borderRadius: '16px',
        transition:
          'transform 300ms cubic-bezier(0.35, 0, 0.25, 1), opacity 240ms cubic-bezier(0.35, 0, 0.25, 1), border-radius 300ms ease',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    return {};
  };

  // 主周期表元素网格定位映射 (周期 1-7, 族 1-18)
  const gridCells = useMemo(() => {
    const mainGrid: (ChemicalElement | null)[][] = Array.from({ length: 7 }, () =>
      Array.from({ length: 18 }, () => null)
    );

    const lanthanides: ChemicalElement[] = [];
    const actinides: ChemicalElement[] = [];

    PERIODIC_ELEMENTS.forEach((el) => {
      if (el.series === 'lanthanide') {
        lanthanides.push(el);
      } else if (el.series === 'actinide') {
        actinides.push(el);
      } else if (el.period >= 1 && el.period <= 7 && el.group >= 1 && el.group <= 18) {
        mainGrid[el.period - 1][el.group - 1] = el;
      }
    });

    lanthanides.sort((a, b) => a.number - b.number);
    actinides.sort((a, b) => a.number - b.number);

    return { mainGrid, lanthanides, actinides };
  }, []);

  // 搜索与过滤判定
  const isElementMatched = (el: ChemicalElement): boolean => {
    if (selectedCategory !== 'all') {
      const detailedCat = getDetailedCategoryKey(el);
      if (detailedCat !== selectedCategory) return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      el.name.toLowerCase().includes(q) ||
      el.symbol.toLowerCase().includes(q) ||
      el.pinyin.toLowerCase().includes(q) ||
      el.englishName.toLowerCase().includes(q) ||
      String(el.number) === q
    );
  };

  // 针对手机端模式 2：初中必背清单过滤列表
  const juniorHighlightElements = useMemo(() => {
    return PERIODIC_ELEMENTS.filter((el) => {
      if (!JUNIOR_HIGH_ELEMENT_NUMBERS.has(el.number)) return false;
      return isElementMatched(el);
    }).sort((a, b) => a.number - b.number);
  }, [selectedCategory, searchQuery]);

  // 针对手机端模式 3：按分类分组的全部元素
  const categorizedElements = useMemo(() => {
    const groups: Record<string, ChemicalElement[]> = {};
    Object.keys(CATEGORY_CONFIG).forEach((k) => {
      groups[k] = [];
    });
    PERIODIC_ELEMENTS.forEach((el) => {
      if (tableScope === 'junior' && !JUNIOR_HIGH_ELEMENT_NUMBERS.has(el.number)) return;
      if (!isElementMatched(el)) return;
      const catKey = getDetailedCategoryKey(el);
      if (groups[catKey]) {
        groups[catKey].push(el);
      }
    });
    return groups;
  }, [tableScope, selectedCategory, searchQuery]);

  // 计算自适应整屏缩放系数 (在手机竖屏时，自动缩放使得 18 族周期表100%完全展现无截断)
  const baseTableWidth = 1040;
  const fitScale = useMemo(() => {
    if (!isMobileScreen || gridZoomMode === 'full') return 1;
    const padding = 20;
    const availableW = Math.max(320, windowWidth - padding);
    return Math.min(1, availableW / baseTableWidth);
  }, [isMobileScreen, gridZoomMode, windowWidth]);

  // 滚动至指定周期
  const scrollToPeriod = (periodNum: number) => {
    const target = document.getElementById(`period-row-${periodNum}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // 当前选中元素对应的颜色配置
  const activeElementCategoryKey = selectedElement ? getDetailedCategoryKey(selectedElement) : 'nonmetal';
  const activeElementStyle = CATEGORY_CONFIG[activeElementCategoryKey] || CATEGORY_CONFIG.nonmetal;

  return (
    <div className="fixed inset-0 z-50 bg-[#F4EFE6] text-[#1E1B18] select-none flex flex-col overflow-hidden w-full h-full font-sans">
      {/* 顶部控制栏 (全面重构为多层响应式导航，适配手机与桌面端，绝不截断) */}
      <header className="shrink-0 px-2.5 sm:px-4 py-2 bg-[#FAF6F0] border-b border-[#E3D7C5] flex flex-col gap-2 shadow-2xs z-20">
        {/* 第 1 行：退出返回、标题、初中/全部切换、视图模式切换 */}
        <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
          {/* 左侧：返回按钮与标题 */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              className="p-1.5 rounded-lg bg-white border border-[#DDD0BE] text-[#8C2E22] hover:bg-[#8C2E22] hover:text-white transition-colors cursor-pointer shadow-2xs"
              title="返回工具箱"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            <div className="flex items-center gap-1.5">
              <div className="p-1 rounded-md bg-[#8C2E22] text-white">
                <Atom className="w-4 h-4 animate-spin-slow" />
              </div>
              <h1 className="text-sm sm:text-base font-serif font-bold text-[#1E1B18] tracking-tight whitespace-nowrap">
                化学元素周期表
              </h1>
            </div>
          </div>

          {/* 中间/右侧：初中必背 vs 全部118 切换胶囊 */}
          <div className="flex items-center bg-[#E8DFC9] p-0.5 rounded-lg text-xs font-bold shadow-inner">
            <button
              type="button"
              onClick={() => setTableScope('junior')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                tableScope === 'junior'
                  ? 'bg-[#8C2E22] text-white shadow-xs'
                  : 'text-[#6A5A4A] hover:text-[#1E1B18]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>初中必背</span>
            </button>
            <button
              type="button"
              onClick={() => setTableScope('all')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                tableScope === 'all'
                  ? 'bg-[#8C2E22] text-white shadow-xs'
                  : 'text-[#6A5A4A] hover:text-[#1E1B18]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>全部(118)</span>
            </button>
          </div>

          {/* 手机端视图模式切换标签 (网格表盘 / 必背清单 / 分类全览) */}
          <div className="flex items-center bg-[#EAE2D2] p-0.5 rounded-lg text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setActiveViewMode('grid')}
              className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all cursor-pointer ${
                activeViewMode === 'grid'
                  ? 'bg-white text-[#8C2E22] shadow-xs'
                  : 'text-[#7A6B5C] hover:text-[#1E1B18]'
              }`}
              title="18族完整化学元素周期表"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">全景表盘</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewMode('cards')}
              className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all cursor-pointer ${
                activeViewMode === 'cards'
                  ? 'bg-white text-[#8C2E22] shadow-xs'
                  : 'text-[#7A6B5C] hover:text-[#1E1B18]'
              }`}
              title="初中考纲必背卡片流"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">必背清单</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewMode('list')}
              className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all cursor-pointer ${
                activeViewMode === 'list'
                  ? 'bg-white text-[#8C2E22] shadow-xs'
                  : 'text-[#7A6B5C] hover:text-[#1E1B18]'
              }`}
              title="按元素分类族群垂直浏览"
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">分类全览</span>
            </button>
          </div>
        </div>

        {/* 第 2 行：搜索栏与横向滑动的分类标签 */}
        <div className="flex items-center gap-2">
          {/* 搜索框 */}
          <div className="relative flex-1 max-w-xs sm:max-w-sm">
            <Search className="w-3.5 h-3.5 text-[#8C7A68] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索名称/符号/原子序数 (如: 铁, Fe, 26)..."
              className="w-full pl-8 pr-7 py-1 text-xs rounded-lg border border-[#D8C7B4] bg-white focus:border-[#8C2E22] focus:outline-hidden font-sans"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8C7A68] hover:text-black cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* 横向滚动的分类过滤药丸 */}
          <div className="flex-1 overflow-x-auto no-scrollbar flex items-center gap-1 py-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-2 py-0.5 rounded-md whitespace-nowrap border transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#8C2E22] text-white border-[#8C2E22] font-bold shadow-xs'
                  : 'bg-white text-[#5C4D3E] border-[#DDD0BE] hover:border-[#8C2E22]'
              }`}
            >
              全部分类
            </button>
            {Object.entries(CATEGORY_CONFIG).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCategory(selectedCategory === key ? 'all' : key)}
                className={`px-2 py-0.5 rounded-md whitespace-nowrap border transition-all cursor-pointer ${
                  item.bg
                } ${item.border} ${
                  selectedCategory === key ? 'ring-2 ring-[#8C2E22] font-bold shadow-xs' : ''
                }`}
              >
                <span className={`font-medium ${item.text}`}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 仅在【全景表盘】模式下显示的辅助小工具条（自适应屏幕开关 & 快速跳周期导航） */}
        {activeViewMode === 'grid' && (
          <div className="flex items-center justify-between gap-2 text-[10px] text-[#7A6B5C] pt-0.5 border-t border-[#EAE0D2]">
            {/* 缩放自适应开关（手机端关键功能：整表缩放无截断 vs 100%滑动浏览） */}
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#55473A]">显示方式:</span>
              <button
                type="button"
                onClick={() => setGridZoomMode(gridZoomMode === 'fit' ? 'full' : 'fit')}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold transition-all cursor-pointer ${
                  gridZoomMode === 'fit'
                    ? 'bg-[#8C2E22] text-white border-[#8C2E22] shadow-2xs'
                    : 'bg-white text-[#5C4D3E] border-[#D8C7B4]'
                }`}
              >
                {gridZoomMode === 'fit' ? (
                  <>
                    <ZoomOut className="w-3 h-3" />
                    <span>整表自适应 (完整展现)</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3 h-3" />
                    <span>细节浏览 (100%平移)</span>
                  </>
                )}
              </button>
            </div>

            {/* 周期快速跳转锚点 */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <span className="font-bold shrink-0">跳至周期:</span>
              {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => scrollToPeriod(p)}
                  className="w-5 h-4.5 rounded bg-white hover:bg-[#8C2E22] hover:text-white border border-[#D8C7B4] flex items-center justify-center font-mono font-bold text-[9px] text-[#55473A] transition-colors cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* 主视图区域：根据 activeViewMode 切换三种模式 */}
      <main className="flex-1 overflow-auto p-2 sm:p-4 relative w-full h-full">
        {/* ================= 视图 1：全景 18 族化学元素周期表盘 ================= */}
        {activeViewMode === 'grid' && (
          <div
            className="w-full flex flex-col pb-20"
            style={
              gridZoomMode === 'fit' && isMobileScreen
                ? {
                    width: `${baseTableWidth * fitScale}px`,
                    height: `${620 * fitScale}px`,
                    transform: `scale(${fitScale})`,
                    transformOrigin: 'top left'
                  }
                : {
                    minWidth: `${baseTableWidth}px`
                  }
            }
          >
            {/* 族序号标头 1-18 */}
            <div className="grid grid-cols-[30px_repeat(18,1fr)] gap-1 text-center font-mono font-bold text-[10px] text-[#7A6B5C] px-1 mb-1">
              <span className="text-left font-serif">周期</span>
              {Array.from({ length: 18 }, (_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>

            {/* 周期 1-7 网格 */}
            <div className="space-y-1">
              {gridCells.mainGrid.map((row, rIdx) => {
                const periodNum = rIdx + 1;
                return (
                  <div
                    key={rIdx}
                    id={`period-row-${periodNum}`}
                    className="grid grid-cols-[30px_repeat(18,1fr)] gap-1 items-stretch"
                  >
                    {/* 左侧周期数 */}
                    <div className="flex items-center justify-center font-mono font-bold text-xs text-[#8C7A68]">
                      {periodNum}
                    </div>

                    {/* 18 族单元格 */}
                    {row.map((el, cIdx) => {
                      const groupNum = cIdx + 1;

                      // 镧系占位符 (第6周期 第3族)
                      if (periodNum === 6 && groupNum === 3) {
                        return (
                          <div
                            key={cIdx}
                            className={`rounded-lg border-2 border-dashed border-[#F57F17]/50 bg-[#FFF8E1]/80 p-1 flex flex-col items-center justify-center text-center shadow-2xs ${
                              tableScope === 'junior' ? 'opacity-30' : 'opacity-100'
                            }`}
                          >
                            <span className="text-[10px] font-bold text-[#F57F17]">57-71</span>
                            <span className="text-[11px] font-bold text-[#B76E00]">镧系</span>
                          </div>
                        );
                      }

                      // 锕系占位符 (第7周期 第3族)
                      if (periodNum === 7 && groupNum === 3) {
                        return (
                          <div
                            key={cIdx}
                            className={`rounded-lg border-2 border-dashed border-[#BF360C]/50 bg-[#FBE9E7]/80 p-1 flex flex-col items-center justify-center text-center shadow-2xs ${
                              tableScope === 'junior' ? 'opacity-30' : 'opacity-100'
                            }`}
                          >
                            <span className="text-[10px] font-bold text-[#BF360C]">89-103</span>
                            <span className="text-[11px] font-bold text-[#A72B00]">锕系</span>
                          </div>
                        );
                      }

                      if (!el) {
                        return <div key={cIdx} className="invisible" />;
                      }

                      const catKey = getDetailedCategoryKey(el);
                      const style = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.nonmetal;
                      const isMatch = isElementMatched(el);
                      const isDimmed = !isMatch;
                      const isJuniorCore = JUNIOR_HIGH_ELEMENT_NUMBERS.has(el.number);

                      return (
                        <button
                          key={cIdx}
                          id={`element-tile-${el.number}`}
                          data-element-number={el.number}
                          type="button"
                          onClick={(e) => handleElementClick(el, e)}
                          className={`relative group rounded-lg p-1 sm:p-1.5 flex flex-col justify-between text-left border transition-all duration-200 cursor-pointer shadow-2xs hover:scale-110 hover:z-20 hover:shadow-lg active:scale-95 ${
                            style.bg
                          } ${style.border} ${
                            isDimmed
                              ? 'opacity-20 grayscale'
                              : isJuniorCore && tableScope === 'junior'
                              ? 'ring-2 ring-[#8C2E22] ring-offset-1 font-bold'
                              : 'opacity-100'
                          }`}
                        >
                          {/* 原子序数 */}
                          <div className="flex items-center justify-between w-full leading-none">
                            <span className="font-mono text-[9px] font-bold text-[#55473A]">
                              {el.number}
                            </span>
                            {isJuniorCore && tableScope === 'junior' && (
                              <span className="text-[8px] text-[#8C2E22] font-bold" title="初中重点元素">
                                ★
                              </span>
                            )}
                          </div>

                          {/* 元素大符号与中文名 */}
                          <div className="text-center my-0.5">
                            <span
                              className={`font-mono font-bold text-sm sm:text-base leading-none block ${style.text}`}
                            >
                              {el.symbol}
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-serif font-bold text-[#1E1B18] block leading-none mt-0.5">
                              {el.name}
                            </span>
                          </div>

                          {/* 相对原子质量 */}
                          <div className="text-center leading-none">
                            <span className="font-mono text-[8px] text-[#6A5A4A] truncate block">
                              {typeof el.atomicMass === 'number'
                                ? el.atomicMass.toFixed(el.atomicMass < 10 ? 2 : 1)
                                : el.atomicMass}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* 镧系与锕系底栏区域 */}
            <div
              className={`pt-2.5 mt-2 border-t border-[#DECDBD] space-y-1.5 transition-opacity duration-300 ${
                tableScope === 'junior' ? 'opacity-35' : 'opacity-100'
              }`}
            >
              {/* 镧系 */}
              <div className="grid grid-cols-[80px_repeat(15,1fr)] gap-1 items-stretch">
                <div className="flex items-center justify-end pr-2 font-serif font-bold text-xs text-[#B76E00]">
                  * 镧系
                </div>
                {gridCells.lanthanides.map((el, idx) => {
                  const style = CATEGORY_CONFIG.lanthanide;
                  const isMatch = isElementMatched(el);
                  const isDimmed = !isMatch;
                  return (
                    <button
                      key={idx}
                      id={`element-tile-${el.number}`}
                      data-element-number={el.number}
                      type="button"
                      onClick={(e) => handleElementClick(el, e)}
                      className={`rounded-lg p-1 flex flex-col justify-between text-left border transition-all duration-200 cursor-pointer shadow-2xs hover:scale-110 hover:z-20 hover:shadow-md active:scale-95 ${
                        style.bg
                      } ${style.border} ${isDimmed ? 'opacity-20 grayscale' : 'opacity-100'}`}
                    >
                      <span className="font-mono text-[8.5px] font-bold text-[#55473A]">
                        {el.number}
                      </span>
                      <div className="text-center my-0.5">
                        <span className={`font-mono font-bold text-xs block ${style.text}`}>
                          {el.symbol}
                        </span>
                        <span className="text-[10px] font-serif font-bold text-[#1E1B18] block">
                          {el.name}
                        </span>
                      </div>
                      <span className="font-mono text-[8px] text-[#6A5A4A] text-center truncate block">
                        {typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(1) : el.atomicMass}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 锕系 */}
              <div className="grid grid-cols-[80px_repeat(15,1fr)] gap-1 items-stretch">
                <div className="flex items-center justify-end pr-2 font-serif font-bold text-xs text-[#A72B00]">
                  ** 锕系
                </div>
                {gridCells.actinides.map((el, idx) => {
                  const style = CATEGORY_CONFIG.actinide;
                  const isMatch = isElementMatched(el);
                  const isDimmed = !isMatch;
                  return (
                    <button
                      key={idx}
                      id={`element-tile-${el.number}`}
                      data-element-number={el.number}
                      type="button"
                      onClick={(e) => handleElementClick(el, e)}
                      className={`rounded-lg p-1 flex flex-col justify-between text-left border transition-all duration-200 cursor-pointer shadow-2xs hover:scale-110 hover:z-20 hover:shadow-md active:scale-95 ${
                        style.bg
                      } ${style.border} ${isDimmed ? 'opacity-20 grayscale' : 'opacity-100'}`}
                    >
                      <span className="font-mono text-[8.5px] font-bold text-[#55473A]">
                        {el.number}
                      </span>
                      <div className="text-center my-0.5">
                        <span className={`font-mono font-bold text-xs block ${style.text}`}>
                          {el.symbol}
                        </span>
                        <span className="text-[10px] font-serif font-bold text-[#1E1B18] block">
                          {el.name}
                        </span>
                      </div>
                      <span className="font-mono text-[8px] text-[#6A5A4A] text-center truncate block">
                        {typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(1) : el.atomicMass}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= 视图 2：初中必背清单 (专为手机端优化的垂直卡片流) ================= */}
        {activeViewMode === 'cards' && (
          <div className="max-w-4xl mx-auto space-y-4 pb-20">
            <div className="p-3 bg-[#FAF6F0] rounded-xl border border-[#E3D7C5] flex items-center justify-between text-xs text-[#7A6B5C]">
              <span>💡 涵盖前 20 号元素 (1~20) 与初中必考高频金属，点击卡片查看微观结构与核心实验</span>
              <span className="font-bold text-[#8C2E22]">共 {juniorHighlightElements.length} 个元素</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {juniorHighlightElements.map((el) => {
                const catKey = getDetailedCategoryKey(el);
                const style = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.nonmetal;
                return (
                  <button
                    key={el.number}
                    id={`element-tile-${el.number}`}
                    type="button"
                    onClick={(e) => handleElementClick(el, e)}
                    className={`rounded-xl p-3 border text-left transition-all hover:shadow-md active:scale-98 cursor-pointer flex flex-col justify-between ${style.bg} ${style.border} shadow-2xs`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#55473A]">
                        No.{el.number}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${style.pillBg}`}>
                        {style.label}
                      </span>
                    </div>

                    <div className="my-2 flex items-baseline justify-between">
                      <div>
                        <span className={`font-mono text-2xl font-bold block ${style.text}`}>
                          {el.symbol}
                        </span>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="font-serif font-bold text-sm text-[#1E1B18]">{el.name}</span>
                          <span className="text-[10px] text-[#7A6B5C] font-mono">{el.pinyin}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-[#7A6B5C] block">原子量</span>
                        <span className="font-mono text-xs font-bold text-[#4A3E31]">
                          ≈ {el.atomicMass}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-black/5 flex items-center justify-between text-[10px] text-[#6A5A4A]">
                      <span>第{el.period}周期 · 第{el.group > 0 ? el.group : 1}族</span>
                      {el.commonValences && (
                        <span className="font-mono font-bold text-[#8C2E22]">
                          {el.commonValences.split(',')[0]}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 视图 3：按族与分类全览 (垂直折叠与分组查看) ================= */}
        {activeViewMode === 'list' && (
          <div className="max-w-4xl mx-auto space-y-4 pb-20">
            {(Object.entries(categorizedElements) as [string, ChemicalElement[]][]).map(([catKey, list]) => {
              if (list.length === 0) return null;
              const style = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.nonmetal;
              return (
                <div
                  key={catKey}
                  className="bg-white rounded-2xl border border-[#E3D7C5] overflow-hidden shadow-2xs"
                >
                  <div
                    className={`px-4 py-2.5 flex items-center justify-between border-b border-black/5 bg-gradient-to-r ${style.gradient} text-white`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-sm">{style.label}</span>
                      <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">
                        {list.length} 个元素
                      </span>
                    </div>
                    <span className="text-[11px] opacity-80">点击任一元素查看详细档案</span>
                  </div>

                  <div className="p-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {list.map((el) => (
                      <button
                        key={el.number}
                        id={`element-tile-${el.number}`}
                        type="button"
                        onClick={(e) => handleElementClick(el, e)}
                        className="p-2 rounded-xl border border-[#EDE3D5] hover:border-[#8C2E22] hover:bg-[#FAF6F0] flex items-center justify-between transition-colors text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-[#8C7A68] w-5">
                            {el.number}
                          </span>
                          <div>
                            <span className="font-mono font-bold text-sm text-[#1E1B18] block leading-none">
                              {el.symbol}
                            </span>
                            <span className="font-serif text-[11px] text-[#55473A]">{el.name}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-[10px] text-[#7A6B5C] block">
                            ≈ {el.atomicMass}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* 左下角退出按钮 (保留桌面与手机双重退出支持) */}
      <div className="fixed bottom-3.5 left-3.5 z-40">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#8C2E22] hover:bg-[#A33526] text-white font-sans text-xs font-bold shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 border border-white/30 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>退出周期表</span>
        </button>
      </div>

      {/* ================= 丝滑放大飞跃到眼前的大卡片 (全面优化移动端尺寸与触控) ================= */}
      {selectedElement && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-5 overflow-hidden">
          {/* 毛玻璃模糊背景遮罩 */}
          <div
            className="fixed inset-0 bg-black/45 cursor-pointer"
            style={{
              opacity: animPhase === 'open' ? 1 : 0,
              backdropFilter: animPhase === 'open' ? 'blur(12px)' : 'blur(0px)',
              WebkitBackdropFilter: animPhase === 'open' ? 'blur(12px)' : 'blur(0px)',
              transition:
                animPhase === 'closing'
                  ? 'opacity 300ms cubic-bezier(0.35, 0, 0.25, 1), backdrop-filter 300ms ease, -webkit-backdrop-filter 300ms ease'
                  : 'opacity 380ms cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 380ms ease, -webkit-backdrop-filter 380ms ease',
              pointerEvents: animPhase === 'closing' ? 'none' : 'auto'
            }}
            onClick={handleCloseCard}
          />

          {/* 丝滑放大的大卡片容器 */}
          <div
            className="w-full max-w-lg sm:max-w-3xl lg:max-w-4xl my-auto relative z-10"
            style={getCardAnimStyle()}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 核心大卡片 */}
            <div
              className="bg-[#FCFAF7] border-2 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative flex flex-col max-h-[90vh]"
              style={{
                borderColor: activeElementStyle.accentColor,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(0, 0, 0, 0.05)'
              }}
            >
              {/* 卡片顶栏：背景色与渐变精准对应元素分类颜色 */}
              <div
                className={`bg-gradient-to-r ${activeElementStyle.gradient} p-3.5 sm:p-5 text-white relative shadow-md`}
              >
                {/* 右上角关闭与前后导航按钮 */}
                <div className="absolute right-3 top-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevElement}
                    disabled={selectedElement.number <= 1}
                    className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white disabled:opacity-30 transition-colors cursor-pointer"
                    title="上一个元素"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextElement}
                    disabled={selectedElement.number >= 118}
                    className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white disabled:opacity-30 transition-colors cursor-pointer"
                    title="下一个元素"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseCard}
                    className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer ml-1"
                    title="关闭 (ESC)"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3.5 pr-20">
                  {/* 大号元素方块 */}
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white flex flex-col justify-between p-1.5 shadow-xl border-2 border-white/60 shrink-0"
                    style={{ color: activeElementStyle.accentColor }}
                  >
                    <div className="flex justify-between items-center text-[9px] font-mono font-bold text-[#8C7A68]">
                      <span>{selectedElement.number}</span>
                      {selectedElement.group > 0 && (
                        <span>第{selectedElement.group}族</span>
                      )}
                    </div>
                    <div className="text-center">
                      <span className="font-mono font-black text-2xl sm:text-3xl leading-none block">
                        {selectedElement.symbol}
                      </span>
                      <span className="font-serif font-bold text-xs sm:text-sm text-[#1E1B18] block leading-none mt-0.5">
                        {selectedElement.name}
                      </span>
                    </div>
                    <div className="text-center font-mono text-[9px] text-[#6A5A4A] truncate">
                      ≈ {selectedElement.atomicMass}
                    </div>
                  </div>

                  {/* 标题及主要属性 */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg sm:text-2xl font-serif font-bold text-white tracking-wide">
                        {selectedElement.name}
                      </h2>
                      <span className="font-mono text-white/90 text-xs sm:text-sm">
                        ({selectedElement.pinyin})
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/25 text-white font-bold backdrop-blur-xs">
                        {activeElementStyle.label}
                      </span>
                    </div>
                    <p className="text-white/80 font-mono text-xs">
                      {selectedElement.englishName} · 原子序数: {selectedElement.number}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-white/90 pt-0.5 flex-wrap">
                      <span className="bg-black/20 px-2 py-0.5 rounded">
                        第 {selectedElement.period} 周期
                        {selectedElement.group > 0 && ` · 第 ${selectedElement.group} 族`}
                      </span>
                      {selectedElement.commonValences && (
                        <span className="bg-black/20 px-2 py-0.5 rounded font-mono">
                          常见化合价: {selectedElement.commonValences}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 卡片选项卡切换：仅保留核心实验与学科数据 */}
              <div className="flex border-b border-[#E5DACB] bg-[#F7F2EB] px-3 sm:px-4 pt-2 gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveCardTab('experiments')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-xl transition-colors cursor-pointer ${
                    activeCardTab === 'experiments'
                      ? 'bg-[#FCFAF7] text-[#8C2E22] border-t-2 border-[#8C2E22]'
                      : 'text-[#7A6B5C] hover:text-[#1E1B18]'
                  }`}
                >
                  <FlaskConical className="w-3.5 h-3.5 text-emerald-700" />
                  <span>核心实验与原子模型</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveCardTab('properties')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-xl transition-colors cursor-pointer ${
                    activeCardTab === 'properties'
                      ? 'bg-[#FCFAF7] text-[#8C2E22] border-t-2 border-[#8C2E22]'
                      : 'text-[#7A6B5C] hover:text-[#1E1B18]'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 text-sky-700" />
                  <span>学科数据与性质</span>
                </button>
              </div>

              {/* 卡片正文内容区域 (可垂直滚动) */}
              <div className="p-3 sm:p-5 overflow-y-auto max-h-[62vh] space-y-4 font-sans text-xs sm:text-sm">
                {/* 1. 核心实验与最右侧原子模型示意图 */}
                {activeCardTab === 'experiments' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    {/* 左侧：核心实验列表 */}
                    <div className="lg:col-span-7 space-y-3 min-w-0">
                      <div className="flex items-center justify-between pb-1 border-b border-[#EADFCF]">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-[#4A3E31] flex items-center gap-1.5">
                          <FlaskConical className="w-4 h-4 text-emerald-700" />
                          <span>初中核心实验与反应方程式</span>
                        </h4>
                        <span className="text-[10px] text-[#7A6B5C]">
                          收录 {selectedElement.coreExperiments?.length || 0} 个经典实验
                        </span>
                      </div>

                      {selectedElement.coreExperiments && selectedElement.coreExperiments.length > 0 ? (
                        selectedElement.coreExperiments.map((exp, idx) => (
                          <div
                            key={idx}
                            className="p-3 sm:p-3.5 rounded-xl bg-white border border-[#E5DACB] shadow-2xs space-y-1.5"
                          >
                            <h5
                              className="font-serif font-bold text-xs sm:text-sm flex items-center gap-1.5"
                              style={{ color: activeElementStyle.accentColor }}
                            >
                              <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                              <span>{exp.title}</span>
                            </h5>

                            {/* 化学方程式 */}
                            {exp.equation && (
                              <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] font-mono font-bold text-xs text-[#1E1B18] tracking-wide break-all">
                                {exp.equation}
                              </div>
                            )}

                            {/* 实验操作步骤与描述 */}
                            {exp.description && (
                              <div className="text-[11px] sm:text-xs space-y-0.5 text-[#4A3E31]">
                                <strong className="text-[#1E1B18]">【操作要点】</strong>
                                <p className="leading-relaxed">{exp.description}</p>
                              </div>
                            )}

                            {/* 实验现象 */}
                            {exp.phenomenon && (
                              <div className="text-[11px] sm:text-xs space-y-0.5 text-[#4A3E31]">
                                <strong className="text-[#1E1B18]">【实验现象】</strong>
                                <p className="leading-relaxed text-[#2C241E] bg-[#FFFBF5] p-2 rounded-md border border-[#F0E6D8]">
                                  {exp.phenomenon}
                                </p>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="p-6 text-center text-xs text-[#7A6B5C] bg-[#FAF6F0] rounded-xl border border-dashed border-[#D8C7B4]">
                          初中化学主要考查该元素的基本符号与相对原子质量，高阶专有实验请查阅高中拓展教材。
                        </div>
                      )}
                    </div>

                    {/* 最右边：原子示意图 (微观结构、缓慢旋转电子、正负极、详细克数) */}
                    <div className="lg:col-span-5 bg-white border border-[#E5DACB] rounded-2xl p-3 sm:p-4 shadow-2xs space-y-3">
                      <div className="flex items-center justify-between pb-1 border-b border-[#EAE0D2]">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-[#2C241E] flex items-center gap-1.5">
                          <Atom className="w-4 h-4 text-amber-600" />
                          <span>原子微观结构示意图</span>
                        </h4>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                          微观粒子
                        </span>
                      </div>

                      {/* 动态原子微观画布 */}
                      <div className="relative w-full h-44 sm:h-48 bg-gradient-to-b from-stone-900 via-[#121217] to-stone-950 rounded-xl overflow-hidden border border-stone-800 flex items-center justify-center p-2 select-none shadow-inner">
                        {/* 背景微观网格光斑 */}
                        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />

                        {/* 明确标注正极与负 */}
                        <div className="absolute top-2 left-2 z-20 flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-950/80 border border-red-500/50 text-[9px] text-red-200">
                          <span className="w-3 h-3 rounded-full bg-red-500 text-white font-black text-[9px] flex items-center justify-center">
                            +
                          </span>
                          <span>正极核 (+{selectedElement.number})</span>
                        </div>

                        <div className="absolute top-2 right-2 z-20 flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-950/80 border border-sky-500/50 text-[9px] text-sky-200">
                          <span className="w-3 h-3 rounded-full bg-sky-400 text-slate-900 font-black text-[9px] flex items-center justify-center">
                            -
                          </span>
                          <span>负极电子 (-{selectedElement.number})</span>
                        </div>

                        {/* 原子核 (带正电荷，正极 +) */}
                        <div className="relative z-10 flex flex-col items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 via-amber-500 to-rose-400 animate-pulse flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.7)] border-2 border-amber-200/90">
                            <div className="text-center text-white leading-none">
                              <span className="block font-black text-xs drop-shadow-md">+{selectedElement.number}</span>
                              <span className="block text-[7px] font-bold tracking-tight text-amber-100">正极核</span>
                            </div>
                          </div>
                        </div>

                        {/* 第一层核外电子轨道环 (内轨虚线) */}
                        <div className="absolute w-24 h-24 rounded-full border border-dashed border-sky-400/25 pointer-events-none" />

                        {/* 第二层核外电子轨道环 (外轨虚线) */}
                        <div className="absolute w-36 h-36 rounded-full border border-dashed border-sky-400/35 pointer-events-none" />

                        {/* 会转的、但转的很缓慢的电子 (26 秒慢速匀速旋转) */}
                        <div
                          className="absolute w-36 h-36 pointer-events-none"
                          style={{
                            animation: 'spin 26s linear infinite'
                          }}
                        >
                          {/* 电子 1 (顶端外缘，带负电 -) */}
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div className="w-3.5 h-3.5 rounded-full bg-sky-400 border border-white shadow-[0_0_8px_#38bdf8] flex items-center justify-center text-[10px] font-black text-stone-950 leading-none">
                              -
                            </div>
                            <span className="text-[7px] font-mono font-bold text-sky-300 mt-0.5 bg-black/70 px-1 rounded">
                              e⁻ 负
                            </span>
                          </div>

                          {/* 电子 2 (对称底端外缘，带负电 -) */}
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex flex-col items-center">
                            <div className="w-3.5 h-3.5 rounded-full bg-sky-400 border border-white shadow-[0_0_8px_#38bdf8] flex items-center justify-center text-[10px] font-black text-stone-950 leading-none">
                              -
                            </div>
                            <span className="text-[7px] font-mono font-bold text-sky-300 mt-0.5 bg-black/70 px-1 rounded">
                              e⁻ 负
                            </span>
                          </div>
                        </div>

                        {/* 慢速逆向倾斜辅助电子轨道 (34 秒慢速旋转) */}
                        <div
                          className="absolute w-28 h-28 pointer-events-none rotate-45"
                          style={{
                            animation: 'spin 34s linear infinite reverse'
                          }}
                        >
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center">
                            <div className="w-3 h-3 rounded-full bg-cyan-300 border border-white shadow-[0_0_6px_#22d3ee] flex items-center justify-center text-[9px] font-black text-stone-950 leading-none">
                              -
                            </div>
                          </div>
                        </div>

                        {/* 底部电中性说明 */}
                        <div className="absolute bottom-1 z-20 text-[8px] text-stone-300 bg-stone-900/90 px-2 py-0.5 rounded-full border border-stone-800">
                          正电荷(+{selectedElement.number}) = 负电荷(-{selectedElement.number})
                        </div>
                      </div>

                      {/* 详细标明多少克的物理质量数据 */}
                      <div className="space-y-1.5 pt-0.5 text-xs">
                        {(() => {
                          const massInfo = getDetailedAtomicMassInfo(selectedElement.atomicMass, selectedElement.number);
                          return (
                            <>
                              <div className="p-2 rounded-xl bg-amber-50/90 border border-amber-200 space-y-0.5">
                                <div className="flex items-center justify-between text-[#7A6B5C]">
                                  <span className="font-bold text-[#4A3E31] text-[11px]">单个原子实际质量：</span>
                                  <span className="text-[9px] bg-amber-200/70 text-amber-900 px-1.5 py-0.5 rounded font-sans font-bold">
                                    绝对质量 (克)
                                  </span>
                                </div>
                                <div className="text-sm font-mono font-bold text-amber-950">
                                  ≈ {massInfo.singleAtomGramsFormatted}
                                </div>
                                <p className="text-[9px] text-[#8C7A68] leading-tight">
                                  公式：真实质量 ≈ 相对原子质量 × 1.66054 × 10⁻²⁴ 克 (g)
                                </p>
                              </div>

                              {/* 微观组成粒子克数详细对照 */}
                              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                                <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="flex items-center gap-1 text-red-700 font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
                                    <span>质子质量 (正极+)</span>
                                  </div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.protonMassGrams}</div>
                                  <div className="text-[9px] text-stone-500">含 {selectedElement.number} 个质子</div>
                                </div>

                                <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="flex items-center gap-1 text-sky-700 font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 inline-block" />
                                    <span>电子质量 (负极-)</span>
                                  </div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.singleElectronGrams}</div>
                                  <div className="text-[9px] text-stone-500">含 {selectedElement.number} 个电子</div>
                                </div>

                                <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="text-[#6A5A4A] font-bold">中子质量 (不带电)</div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.neutronMassGrams}</div>
                                  <div className="text-[9px] text-stone-500">中子数 ≈ {massInfo.approxNeutrons}</div>
                                </div>

                                <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="text-[#6A5A4A] font-bold">1摩尔(mol)质量</div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.molarMassFormatted}</div>
                                  <div className="text-[9px] text-stone-500">含 6.02×10²³ 个该原子</div>
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. 物理与化学学科数据 */}
                {activeCardTab === 'properties' && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block text-[11px]">相对原子质量</span>
                      <strong className="text-sm font-mono text-[#1E1B18] block">
                        ≈ {selectedElement.atomicMass}
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block text-[11px]">初中常见化合价</span>
                      <strong className="text-sm font-mono text-[#1E1B18] block">
                        {selectedElement.commonValences || '详见高阶化学'}
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block text-[11px]">常温常压状态</span>
                      <strong className="text-sm text-[#1E1B18] block">
                        {selectedElement.stateAtRoomTemp || (selectedElement.category === 'noble' ? '气态' : '固态')}
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block text-[11px]">熔点</span>
                      <strong className="text-xs font-mono text-[#1E1B18] block">
                        {selectedElement.meltingPoint || '未知'}
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block text-[11px]">沸点</span>
                      <strong className="text-xs font-mono text-[#1E1B18] block">
                        {selectedElement.boilingPoint || '未知'}
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block text-[11px]">周期表位置</span>
                      <strong className="text-xs font-serif text-[#1E1B18] block">
                        第 {selectedElement.period} 周期 · 第 {selectedElement.group > 0 ? selectedElement.group : 1} 族
                      </strong>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
