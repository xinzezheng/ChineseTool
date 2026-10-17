import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  X,
  Search,
  RotateCw,
  FlaskConical,
  Info,
  ChevronLeft,
  ChevronRight,
  Atom,
  GraduationCap,
  Layers,
  HelpCircle,
  Maximize2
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
const JUNIOR_HIGH_ELEMENT_NUMBERS = new Set([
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
  // 表格显示模式切换（用户核心需求：在上面添加初中还有全部的切换按钮）
  // 'junior' (初中重点版) | 'all' (全部 1-118 号完整元素周期表)
  const [tableScope, setTableScope] = useState<'junior' | 'all'>('junior');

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

  // 手机端横屏强制翻转状态 (针对手机版默认横屏显示)
  const isMobileInitial = deviceMode === 'mobile' || (typeof window !== 'undefined' && window.innerWidth < 768);
  const [isForcedLandscape, setIsForcedLandscape] = useState<boolean>(isMobileInitial);

  // 选中的卡片子页面标签：'experiments' | 'properties' (已移除初中考点与发现史)
  const [activeCardTab, setActiveCardTab] = useState<'experiments' | 'properties'>(
    'experiments'
  );

  // 点击元素触发丝滑放大动画：直接从原小框平滑放大并加速飞至屏幕中央
  const handleElementClick = (el: ChemicalElement, e: React.MouseEvent<HTMLButtonElement>) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height
    };
    setOriginRect(origin);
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
    }, 340);
  };

  // 切换元素时，同步更新原点坐标至新元素的格子，这样关闭时也能精确倒放回对应格子的位置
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

    // 格子宽度与大卡片参考宽度的比例 (从原小框真实比例放大)
    const cardRefWidth = Math.min(672, vw - 32);
    const scale = originRect ? Math.max(originRect.width / cardRefWidth, 0.08) : 0.15;

    if (animPhase === 'opening') {
      return {
        transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${scale})`,
        opacity: 0.95,
        borderRadius: '12px',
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
          'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 350ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 420ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    if (animPhase === 'closing') {
      return {
        transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${scale})`,
        opacity: 0,
        borderRadius: '12px',
        transition:
          'transform 340ms cubic-bezier(0.35, 0, 0.25, 1), opacity 260ms cubic-bezier(0.35, 0, 0.25, 1), border-radius 340ms ease',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    return {};
  };

  // 主周期表元素网格定位映射 (周期 1-7, 族 1-18)
  const gridCells = useMemo(() => {
    // 7 行 × 18 列
    const mainGrid: (ChemicalElement | null)[][] = Array.from({ length: 7 }, () =>
      Array.from({ length: 18 }, () => null)
    );

    // 镧系与锕系单独两行 (各15个)
    const lanthanides: ChemicalElement[] = [];
    const actinides: ChemicalElement[] = [];

    PERIODIC_ELEMENTS.forEach((el) => {
      if (el.series === 'lanthanide') {
        lanthanides.push(el);
      } else if (el.series === 'actinide') {
        actinides.push(el);
      } else {
        const row = el.period - 1;
        const col = el.group - 1;
        if (row >= 0 && row < 7 && col >= 0 && col < 18) {
          mainGrid[row][col] = el;
        }
      }
    });

    lanthanides.sort((a, b) => a.number - b.number);
    actinides.sort((a, b) => a.number - b.number);

    return { mainGrid, lanthanides, actinides };
  }, []);

  // 搜索过滤与初中模式过滤匹配判断
  const isElementMatched = (el: ChemicalElement | null): boolean => {
    if (!el) return false;

    // 如果处于“初中模式”，非初中考查元素做虚化减淡
    if (tableScope === 'junior' && !JUNIOR_HIGH_ELEMENT_NUMBERS.has(el.number)) {
      return false;
    }

    const q = searchQuery.trim().toLowerCase();
    const cat = selectedCategory;

    let matchSearch = true;
    if (q) {
      matchSearch =
        el.name.includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        el.pinyin.toLowerCase().includes(q) ||
        el.englishName.toLowerCase().includes(q) ||
        el.number.toString() === q;
    }

    let matchCat = true;
    if (cat !== 'all') {
      const detailedCat = getDetailedCategoryKey(el);
      matchCat = detailedCat === cat;
    }

    return matchSearch && matchCat;
  };

  // 当前选中元素对应的颜色配置
  const activeElementCategoryKey = selectedElement ? getDetailedCategoryKey(selectedElement) : 'nonmetal';
  const activeElementStyle = CATEGORY_CONFIG[activeElementCategoryKey] || CATEGORY_CONFIG.nonmetal;

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#F4EFE6] text-[#1E1B18] select-none flex flex-col overflow-hidden transition-all duration-300 ${
        isForcedLandscape
          ? 'origin-top-left [transform:rotate(90deg)_translateY(-100%)] w-[100vh] h-[100vw] absolute top-0 left-0'
          : 'w-screen h-screen'
      }`}
    >
      {/* 顶部控制栏 (标题、初中/全部切换按钮、搜索、分类筛选、横竖屏切换) */}
      <header className="shrink-0 px-3 sm:px-4 py-2 bg-[#FAF6F0] border-b border-[#E3D7C5] flex items-center justify-between gap-2.5 shadow-2xs z-20">
        <div className="flex items-center gap-2.5">
          <div className="p-1 rounded-lg bg-[#8C2E22] text-white">
            <Atom className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-serif font-bold text-[#1E1B18] tracking-tight leading-none">
                化学元素周期表
              </h1>
              {/* 初中模式与全部元素切换按钮（用户核心需求） */}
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
                  <span>全部元素 (118)</span>
                </button>
              </div>
            </div>
            <span className="text-[10px] text-[#7A6B5C]">
              {tableScope === 'junior'
                ? '初中考纲精选 · 前20号+必考常见金属高亮 · 附核心实验'
                : 'IUPAC 完整元素周期表 · 1~118号全系全周期全息档案'}
            </span>
          </div>
        </div>

        {/* 搜索框与分类快速筛选 */}
        <div className="flex items-center gap-2 flex-1 max-w-lg mx-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-[#8C7A68] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索元素名称、符号、原子序数 (如: 铁, Fe, 26)..."
              className="w-full pl-8 pr-3 py-1 text-xs rounded-lg border border-[#D8C7B4] bg-white focus:border-[#8C2E22] focus:outline-hidden font-sans"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8C7A68] hover:text-black cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-2 py-1 rounded-lg border border-[#D8C7B4] bg-white text-xs font-medium text-[#2F261E] focus:outline-hidden cursor-pointer"
          >
            <option value="all">全部分类</option>
            <option value="nonmetal">非金属</option>
            <option value="alkali">碱金属</option>
            <option value="alkaline_earth">碱土金属</option>
            <option value="transition">过渡金属</option>
            <option value="metal">主族金属</option>
            <option value="halogen">卤素</option>
            <option value="noble">稀有气体</option>
            <option value="lanthanide">镧系</option>
            <option value="actinide">锕系</option>
          </select>
        </div>

        {/* 顶部右侧辅助功能：横屏切换按钮 */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsForcedLandscape((prev) => !prev)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#DDD0BE] text-[11px] font-bold text-[#5C4D3E] hover:border-[#8C2E22] hover:text-[#8C2E22] transition-colors cursor-pointer shadow-2xs"
            title="旋转屏幕 / 切换横竖屏排版"
          >
            <RotateCw className="w-3 h-3" />
            <span className="hidden sm:inline">
              {isForcedLandscape ? '退出强制横屏' : '横屏展示'}
            </span>
          </button>
        </div>
      </header>

      {/* 周期表主画卷区域 (铺满整屏，支持鼠标滚轮平移) */}
      <main className="flex-1 overflow-auto p-2 sm:p-4 flex flex-col justify-between items-center relative">
        <div className="min-w-[1040px] max-w-[1380px] w-full flex flex-col space-y-1.5 mx-auto my-auto pb-12">
          {/* 族序号标头 1-18 */}
          <div className="grid grid-cols-[30px_repeat(18,1fr)] gap-1 text-center font-mono font-bold text-[10px] text-[#7A6B5C] px-1">
            <span className="text-left font-serif">周期</span>
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>

          {/* 周期 1-7 网格 */}
          {gridCells.mainGrid.map((row, rIdx) => {
            const periodNum = rIdx + 1;
            return (
              <div
                key={rIdx}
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
                          <span className="text-[8px] text-[#8C2E22] font-bold" title="初中必背重点元素">
                            ★
                          </span>
                        )}
                      </div>

                      {/* 元素大符号 */}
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

          {/* 镧系与锕系底栏区域（全部模式时完整展现，初中模式若需对比亦平滑显示） */}
          <div
            className={`pt-2.5 border-t border-[#DECDBD] space-y-1.5 transition-opacity duration-300 ${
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

          {/* 底部图例说明栏 */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px]">
            {Object.entries(CATEGORY_CONFIG).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCategory(selectedCategory === key ? 'all' : key)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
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
      </main>

      {/* 左下角退出按钮 (用户硬性要求: 提供左下角的退出按钮) */}
      <div className="fixed bottom-3.5 left-3.5 z-50">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#8C2E22] hover:bg-[#A33526] text-white font-sans text-xs sm:text-sm font-bold shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-white/30 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>退出周期表</span>
        </button>
      </div>

      {/* ================= 丝滑放大飞跃到眼前的大卡片 (保持原背景并平滑毛玻璃模糊，关闭时精确倒放) ================= */}
      {selectedElement && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          {/* 毛玻璃模糊背景遮罩：随卡片缩放同步渐变模糊，保持原背景清晰可见并在打开时柔和虚化 */}
          <div
            className="fixed inset-0 bg-black/45 cursor-pointer"
            style={{
              opacity: animPhase === 'open' ? 1 : 0,
              backdropFilter: animPhase === 'open' ? 'blur(12px)' : 'blur(0px)',
              WebkitBackdropFilter: animPhase === 'open' ? 'blur(12px)' : 'blur(0px)',
              transition:
                animPhase === 'closing'
                  ? 'opacity 320ms cubic-bezier(0.35, 0, 0.25, 1), backdrop-filter 320ms cubic-bezier(0.35, 0, 0.25, 1), -webkit-backdrop-filter 320ms cubic-bezier(0.35, 0, 0.25, 1)'
                  : 'opacity 420ms cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 420ms cubic-bezier(0.16, 1, 0.3, 1), -webkit-backdrop-filter 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              pointerEvents: animPhase === 'closing' ? 'none' : 'auto'
            }}
            onClick={handleCloseCard}
          />

          {/* 丝滑放大的大卡片容器 */}
          <div
            className="w-full max-w-4xl xl:max-w-5xl my-auto relative z-10"
            style={getCardAnimStyle()}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 核心大卡片：颜色对应元素类型的分类颜色 */}
            <div
              className="bg-[#FCFAF7] border-2 rounded-3xl shadow-2xl overflow-hidden relative flex flex-col max-h-[92vh]"
              style={{
                borderColor: activeElementStyle.accentColor,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(0, 0, 0, 0.05)'
              }}
            >
              {/* 卡片顶栏：背景色与渐变精准对应元素分类颜色 */}
              <div
                className={`bg-gradient-to-r ${activeElementStyle.gradient} p-4 sm:p-6 text-white relative shadow-md`}
              >
                <button
                  type="button"
                  onClick={handleCloseCard}
                  className="absolute right-4 top-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
                  title="关闭 (ESC)"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-start justify-between pr-8">
                  <div className="flex items-center gap-4">
                    {/* 大号元素方块 */}
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white flex flex-col justify-between p-2 shadow-xl border-2 border-white/60"
                      style={{ color: activeElementStyle.accentColor }}
                    >
                      <div className="flex justify-between items-center text-[10px] font-mono font-bold text-[#8C7A68]">
                        <span>{selectedElement.number}</span>
                        {selectedElement.group > 0 && <span>第{selectedElement.group}族</span>}
                      </div>
                      <div
                        className="text-center font-mono font-bold text-3xl sm:text-4xl leading-none"
                        style={{ color: activeElementStyle.accentColor }}
                      >
                        {selectedElement.symbol}
                      </div>
                      <div className="text-center font-mono text-[10px] text-[#6A5A4A]">
                        ≈ {selectedElement.atomicMass}
                      </div>
                    </div>

                    {/* 名称与拼音 */}
                    <div className="space-y-1 text-white">
                      <div className="flex items-baseline gap-2">
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
                          {selectedElement.name}
                        </h2>
                        <span className="text-base sm:text-lg font-sans opacity-95">
                          {selectedElement.pinyin}
                        </span>
                      </div>
                      <p className="text-sm font-sans opacity-90">
                        {selectedElement.englishName}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-white/20">
                          第 {selectedElement.period} 周期{selectedElement.group > 0 ? ` · 第 ${selectedElement.group} 族` : ''}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-white/30">
                          {activeElementStyle.label}
                        </span>
                        {JUNIOR_HIGH_ELEMENT_NUMBERS.has(selectedElement.number) && (
                          <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-yellow-400 text-black">
                            ★ 初中考纲重点
                          </span>
                        )}
                        {selectedElement.isRadioactive && (
                          <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-red-500 text-white">
                            ☢ 放射性
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 前后元素快捷导航 */}
                <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/20 text-xs">
                  <button
                    type="button"
                    onClick={handlePrevElement}
                    disabled={selectedElement.number <= 1}
                    className="flex items-center gap-1 hover:underline disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>上一元素 ({selectedElement.number - 1})</span>
                  </button>
                  <span className="font-mono font-bold">
                    原子序数: {selectedElement.number} / 118
                  </span>
                  <button
                    type="button"
                    onClick={handleNextElement}
                    disabled={selectedElement.number >= 118}
                    className="flex items-center gap-1 hover:underline disabled:opacity-30 cursor-pointer"
                  >
                    <span>下一元素 ({selectedElement.number + 1})</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 卡片选项卡切换：仅保留核心实验与学科数据 */}
              <div className="flex border-b border-[#E5DACB] bg-[#F7F2EB] px-4 pt-2 gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveCardTab('experiments')}
                  className={`py-2 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeCardTab === 'experiments'
                      ? 'bg-white rounded-t-lg'
                      : 'border-transparent text-[#7A6B5C] hover:text-black'
                  }`}
                  style={{
                    borderColor: activeCardTab === 'experiments' ? activeElementStyle.accentColor : 'transparent',
                    color: activeCardTab === 'experiments' ? activeElementStyle.accentColor : undefined
                  }}
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>核心实验 ({selectedElement.coreExperiments?.length || 0})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCardTab('properties')}
                  className={`py-2 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeCardTab === 'properties'
                      ? 'bg-white rounded-t-lg'
                      : 'border-transparent text-[#7A6B5C] hover:text-black'
                  }`}
                  style={{
                    borderColor: activeCardTab === 'properties' ? activeElementStyle.accentColor : 'transparent',
                    color: activeCardTab === 'properties' ? activeElementStyle.accentColor : undefined
                  }}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>学科数据与性质</span>
                </button>
              </div>

              {/* 卡片主体内容区：打开时平滑过渡 */}
              <div
                className="p-4 sm:p-6 max-h-[62vh] overflow-y-auto space-y-4"
                style={{
                  opacity: animPhase === 'open' ? 1 : 0.3,
                  transition: animPhase === 'open' ? 'opacity 300ms ease 80ms' : 'opacity 150ms ease'
                }}
              >
                {/* 1. 核心实验列表 + 最右边原子结构与质量示意图 */}
                {activeCardTab === 'experiments' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* 左侧：核心实验列表 */}
                    <div className="lg:col-span-7 space-y-3.5 min-w-0">
                      <div className="flex items-center justify-between pb-1 border-b border-[#EADFCF]">
                        <h4 className="font-serif font-bold text-sm text-[#4A3E31] flex items-center gap-1.5">
                          <FlaskConical className="w-4 h-4 text-emerald-700" />
                          <span>初中核心实验与反应方程式</span>
                        </h4>
                        <span className="text-[11px] text-[#7A6B5C]">
                          收录 {selectedElement.coreExperiments?.length || 0} 个经典实验
                        </span>
                      </div>

                      {selectedElement.coreExperiments && selectedElement.coreExperiments.length > 0 ? (
                        selectedElement.coreExperiments.map((exp, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-white border border-[#E5DACB] shadow-2xs space-y-2 transition-colors hover:border-gray-400"
                          >
                            <div className="flex items-center justify-between">
                              <h5
                                className="font-serif font-bold text-sm sm:text-base flex items-center gap-1.5"
                                style={{ color: activeElementStyle.accentColor }}
                              >
                                <FlaskConical className="w-4 h-4 shrink-0" />
                                <span>{exp.title}</span>
                              </h5>
                            </div>

                            {/* 化学方程式 */}
                            {exp.equation && (
                              <div className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#EAE0D2] font-mono font-bold text-xs sm:text-sm text-[#1E1B18] tracking-wide break-all">
                                {exp.equation}
                              </div>
                            )}

                            {/* 实验操作步骤与描述 */}
                            {exp.description && (
                              <div className="text-xs space-y-1 font-sans text-[#4A3E31]">
                                <strong className="text-[#1E1B18]">【操作要点与说明】</strong>
                                <p className="leading-relaxed">{exp.description}</p>
                              </div>
                            )}

                            {/* 实验现象 */}
                            {exp.phenomenon && (
                              <div className="text-xs space-y-1 font-sans text-[#4A3E31]">
                                <strong className="text-[#1E1B18]">【实验现象】</strong>
                                <p className="leading-relaxed text-[#2C241E] bg-[#FFFBF5] p-2 rounded-lg border border-[#F0E6D8]">
                                  {exp.phenomenon}
                                </p>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center text-xs text-[#7A6B5C] bg-[#FAF6F0] rounded-2xl border border-dashed border-[#D8C7B4]">
                          初中化学主要考查该元素的基本符号与相对原子质量，高阶专有实验请查阅高中或大学拓展教材。
                        </div>
                      )}
                    </div>

                    {/* 最右边：原子示意图 (微观结构、缓慢旋转电子、正负极、详细克数) */}
                    <div className="lg:col-span-5 bg-white border border-[#E5DACB] rounded-2xl p-4 shadow-2xs space-y-3.5">
                      <div className="flex items-center justify-between pb-1 border-b border-[#EAE0D2]">
                        <h4 className="font-serif font-bold text-sm text-[#2C241E] flex items-center gap-1.5">
                          <Atom className="w-4 h-4 text-amber-600" />
                          <span>原子微观结构示意图</span>
                        </h4>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                          微观粒子
                        </span>
                      </div>

                      {/* 动态原子微观画布 */}
                      <div className="relative w-full h-52 bg-gradient-to-b from-stone-900 via-[#121217] to-stone-950 rounded-2xl overflow-hidden border border-stone-800 flex items-center justify-center p-3 select-none shadow-inner">
                        {/* 背景微观网格光斑 */}
                        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />

                        {/* 明确标注正极与负 */}
                        <div className="absolute top-2 left-2 z-20 flex items-center gap-1 px-2 py-1 rounded-md bg-red-950/80 border border-red-500/50 text-[10px] text-red-200">
                          <span className="w-3.5 h-3.5 rounded-full bg-red-500 text-white font-black text-[10px] flex items-center justify-center shadow-xs">
                            +
                          </span>
                          <span>正极 (原子核 +{selectedElement.number})</span>
                        </div>

                        <div className="absolute top-2 right-2 z-20 flex items-center gap-1 px-2 py-1 rounded-md bg-sky-950/80 border border-sky-500/50 text-[10px] text-sky-200">
                          <span className="w-3.5 h-3.5 rounded-full bg-sky-400 text-slate-900 font-black text-[10px] flex items-center justify-center shadow-xs">
                            -
                          </span>
                          <span>负极 (电子 -{selectedElement.number})</span>
                        </div>

                        {/* 原子核 (带正电荷，正极 +) */}
                        <div className="relative z-10 flex flex-col items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-red-600 via-amber-500 to-rose-400 animate-pulse flex items-center justify-center shadow-[0_0_24px_rgba(239,68,68,0.7)] border-2 border-amber-200/90">
                            <div className="text-center text-white leading-none">
                              <span className="block font-black text-sm drop-shadow-md">+{selectedElement.number}</span>
                              <span className="block text-[8px] font-bold tracking-tight text-amber-100">正极核</span>
                            </div>
                          </div>
                        </div>

                        {/* 第一层核外电子轨道环 (内轨虚线) */}
                        <div className="absolute w-28 h-28 rounded-full border border-dashed border-sky-400/25 pointer-events-none" />

                        {/* 第二层核外电子轨道环 (外轨虚线) */}
                        <div className="absolute w-44 h-44 rounded-full border border-dashed border-sky-400/35 pointer-events-none" />

                        {/* 会转的、但转的很缓慢的电子 (26 秒慢速匀速旋转) */}
                        <div
                          className="absolute w-44 h-44 pointer-events-none"
                          style={{
                            animation: 'spin 26s linear infinite'
                          }}
                        >
                          {/* 电子 1 (顶端外缘，带负电 -) */}
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div className="w-4 h-4 rounded-full bg-sky-400 border border-white shadow-[0_0_10px_#38bdf8] flex items-center justify-center text-[11px] font-black text-stone-950 leading-none">
                              -
                            </div>
                            <span className="text-[8px] font-mono font-bold text-sky-300 mt-0.5 bg-black/70 px-1 rounded">
                              e⁻ 负
                            </span>
                          </div>

                          {/* 电子 2 (对称底端外缘，带负电 -) */}
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex flex-col items-center">
                            <div className="w-4 h-4 rounded-full bg-sky-400 border border-white shadow-[0_0_10px_#38bdf8] flex items-center justify-center text-[11px] font-black text-stone-950 leading-none">
                              -
                            </div>
                            <span className="text-[8px] font-mono font-bold text-sky-300 mt-0.5 bg-black/70 px-1 rounded">
                              e⁻ 负
                            </span>
                          </div>
                        </div>

                        {/* 慢速逆向倾斜辅助电子轨道 (34 秒慢速旋转) */}
                        <div
                          className="absolute w-32 h-32 pointer-events-none rotate-45"
                          style={{
                            animation: 'spin 34s linear infinite reverse'
                          }}
                        >
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center">
                            <div className="w-3.5 h-3.5 rounded-full bg-cyan-300 border border-white shadow-[0_0_8px_#22d3ee] flex items-center justify-center text-[10px] font-black text-stone-950 leading-none">
                              -
                            </div>
                          </div>
                        </div>

                        {/* 底部电中性说明 */}
                        <div className="absolute bottom-1.5 z-20 text-[9px] text-stone-300 bg-stone-900/90 px-2 py-0.5 rounded-full border border-stone-800">
                          电中性：正电荷(+{selectedElement.number}) = 负电荷(-{selectedElement.number})
                        </div>
                      </div>

                      {/* 详细标明多少克的物理质量数据 */}
                      <div className="space-y-2 pt-0.5 text-xs">
                        {/* 单个原子实际质量 */}
                        {(() => {
                          const massInfo = getDetailedAtomicMassInfo(selectedElement.atomicMass, selectedElement.number);
                          return (
                            <>
                              <div className="p-2.5 rounded-xl bg-amber-50/90 border border-amber-200 space-y-1">
                                <div className="flex items-center justify-between text-[#7A6B5C]">
                                  <span className="font-bold text-[#4A3E31]">1 个原子的实际质量：</span>
                                  <span className="text-[10px] bg-amber-200/70 text-amber-900 px-1.5 py-0.5 rounded font-sans font-bold">
                                    绝对质量 (克)
                                  </span>
                                </div>
                                <div className="text-base font-mono font-bold text-amber-950">
                                  ≈ {massInfo.singleAtomGramsFormatted}
                                </div>
                                <p className="text-[10px] text-[#8C7A68] leading-tight">
                                  计算公式：实际质量 ≈ 相对原子质量 × 1.66054 × 10⁻²⁴ 克 (g)
                                </p>
                              </div>

                              {/* 微观组成粒子克数详细对照 */}
                              <div className="grid grid-cols-2 gap-2 text-[11px]">
                                <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="flex items-center gap-1 text-red-700 font-bold">
                                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                                    <span>1个质子质量 (正极+)</span>
                                  </div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.protonMassGrams}</div>
                                  <div className="text-[10px] text-stone-500">原子核含 {selectedElement.number} 个质子</div>
                                </div>

                                <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="flex items-center gap-1 text-sky-700 font-bold">
                                    <span className="w-2 h-2 rounded-full bg-sky-500 inline-block" />
                                    <span>1个电子质量 (负极-)</span>
                                  </div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.singleElectronGrams}</div>
                                  <div className="text-[10px] text-stone-500">核外有 {selectedElement.number} 个电子</div>
                                </div>

                                <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="text-[#6A5A4A] font-bold">1个中子质量 (不带电)</div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.neutronMassGrams}</div>
                                  <div className="text-[10px] text-stone-500">中子数 ≈ {massInfo.approxNeutrons} 个</div>
                                </div>

                                <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#EAE0D2] space-y-0.5">
                                  <div className="text-[#6A5A4A] font-bold">1摩尔(mol)宏观质量</div>
                                  <div className="font-mono text-stone-800 font-semibold">{massInfo.molarMassFormatted}</div>
                                  <div className="text-[10px] text-stone-500">含 6.02×10²³ 个该原子</div>
                                </div>
                              </div>

                              <p className="text-[10px] text-[#7A6B5C] bg-[#FFFBF5] p-2 rounded-lg border border-[#F0E6D8] leading-relaxed">
                                💡 <strong>微观结构规律</strong>：原子绝大部分质量集中在带<strong>正极</strong>的原子核内；带<strong>负极</strong>的电子围绕原子核高速运转，其质量仅为质子的约 1/1836，初中常忽略不计。
                              </p>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. 物理与化学学科数据 (已移除密度、核外电子排布、周期表位置与类别特征，相对原子质量添加约等于) */}
                {activeCardTab === 'properties' && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block">相对原子质量</span>
                      <strong className="text-sm font-mono text-[#1E1B18] block">
                        ≈ {selectedElement.atomicMass}
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block">初中常见化合价</span>
                      <strong className="text-sm font-mono text-[#1E1B18] block">
                        {selectedElement.commonValences || '详见高阶化学'}
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block">常温常压状态</span>
                      <strong className="text-sm text-[#1E1B18] block">
                        {selectedElement.stateAtRoomTemp || (selectedElement.category === 'noble' ? '气体 气态' : '固态 固体')}
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block">熔点</span>
                      <strong className="text-xs font-mono text-[#1E1B18] block">
                        {selectedElement.meltingPoint || '未知'}
                      </strong>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-[#E5DACB] space-y-1">
                      <span className="text-[#7A6B5C] block">沸点</span>
                      <strong className="text-xs font-mono text-[#1E1B18] block">
                        {selectedElement.boilingPoint || '未知'}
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
