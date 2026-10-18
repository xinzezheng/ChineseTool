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
  Sparkles,
  RotateCw,
  Maximize2,
  Minimize2,
  Filter
} from 'lucide-react';
import {
  PERIODIC_ELEMENTS,
  ChemicalElement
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
// 加上初中必考高频常见金属与非金属：Fe(26), Cu(29), Zn(30), Ag(47), Ba(56), Mn(25), Hg(80), Pt(78), Au(79), Pb(82), I(53), Br(35)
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
  // 视口尺寸动态监听
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1080,
    height: typeof window !== 'undefined' ? window.innerHeight : 720
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const isPortraitScreen = windowSize.height > windowSize.width;
  const isMobileEnvironment = deviceMode === 'mobile' || windowSize.width < 768;

  // 手机端自动横向旋转模式：
  // 'auto' (手机端且为竖屏时，自动旋转90度为横屏；已经是横屏则自然显示)
  // 'clockwise' (90度顺时针横向)
  // 'counter' (270度反向横向)
  // 'portrait' (恢复竖向)
  const [rotationSetting, setRotationSetting] = useState<'auto' | 'clockwise' | 'counter' | 'portrait'>('auto');

  // 当前实际旋转角度 (0, 90, 270)
  const effectiveRotation = useMemo(() => {
    if (rotationSetting === 'clockwise') return 90;
    if (rotationSetting === 'counter') return 270;
    if (rotationSetting === 'portrait') return 0;
    // 'auto' 模式：如果是手机端且屏幕目前处于竖屏状态，则自动旋转90度横向
    if (isMobileEnvironment && isPortraitScreen) {
      return 90;
    }
    return 0;
  }, [rotationSetting, isMobileEnvironment, isPortraitScreen]);

  const isRotatedLandscape = effectiveRotation === 90 || effectiveRotation === 270;

  // 旋转后的有效内部渲染宽高 (横向空间)
  const contentWidth = isRotatedLandscape ? windowSize.height : windowSize.width;
  const contentHeight = isRotatedLandscape ? windowSize.width : windowSize.height;

  // 表格显示模式切换：'junior' (初中重点版) | 'all' (全部 1-118 号完整元素周期表)
  const [tableScope, setTableScope] = useState<'junior' | 'all'>('junior');

  // 视图模式：'grid' (18族完整化学元素周期表) | 'cards' (初中必背清单) | 'list' (按分类分组)
  const [activeViewMode, setActiveViewMode] = useState<'grid' | 'cards' | 'list'>('grid');

  // 缩放模式：'fit' (一屏尽览，自动根据高度与宽度缩放，无截断无滚动) | 'full' (100%放大滑动)
  const [zoomMode, setZoomMode] = useState<'fit' | 'full'>('fit');

  // 选中的元素（弹窗卡片展示）
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);

  // 动画状态：'idle' | 'opening' | 'open' | 'closing'
  const [animPhase, setAnimPhase] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');

  // 记录点击格子的局部几何坐标 (相对于容器中心)
  const [originDelta, setOriginDelta] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

  // 定时器与 rAF 引用
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRafRef = useRef<number | null>(null);
  const rootContainerRef = useRef<HTMLDivElement>(null);

  // 搜索关键词
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 选中的分类筛选
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState<boolean>(false);

  // 选中的卡片子页面标签：'experiments' | 'properties'
  const [activeCardTab, setActiveCardTab] = useState<'experiments' | 'properties'>('experiments');

  // 计算点击格子相对于内部横向中心点的位移 (100% 免疫外层旋转与平移)
  const handleElementClick = (el: ChemicalElement, e?: React.MouseEvent) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }

    const container = rootContainerRef.current;
    let delta = { x: 0, y: 0, width: 44, height: 40 };

    if (container) {
      const targetCenterX = contentWidth / 2;
      const targetCenterY = contentHeight / 2;

      let targetTile: HTMLElement | null = null;
      if (e && e.currentTarget) {
        targetTile = e.currentTarget as HTMLElement;
      } else {
        targetTile = document.getElementById(`element-tile-${el.number}`);
      }

      if (targetTile) {
        // 计算目标在 container 内的相对位置
        const tileRect = targetTile.getBoundingClientRect();
        const contRect = container.getBoundingClientRect();

        let tileLocalX = 0;
        let tileLocalY = 0;

        if (effectiveRotation === 90) {
          // 顺时针旋转90度时：屏幕Y轴对应容器X轴，屏幕X轴反向对应容器Y轴
          tileLocalX = tileRect.top - contRect.top + tileRect.height / 2;
          tileLocalY = contRect.right - tileRect.right + tileRect.width / 2;
        } else if (effectiveRotation === 270) {
          tileLocalX = contRect.bottom - tileRect.bottom + tileRect.height / 2;
          tileLocalY = tileRect.left - contRect.left + tileRect.width / 2;
        } else {
          tileLocalX = tileRect.left - contRect.left + tileRect.width / 2;
          tileLocalY = tileRect.top - contRect.top + tileRect.height / 2;
        }

        delta = {
          x: tileLocalX - targetCenterX,
          y: tileLocalY - targetCenterY,
          width: targetTile.offsetWidth || 44,
          height: targetTile.offsetHeight || 40
        };
      }
    }

    setOriginDelta(delta);
    setSelectedElement(el);
    setAnimPhase('opening');
    setActiveCardTab(el.coreExperiments && el.coreExperiments.length > 0 ? 'experiments' : 'properties');

    // 双重 rAF 确保首帧在原框起点渲染后，丝滑放大飞至视口中央
    openRafRef.current = requestAnimationFrame(() => {
      openRafRef.current = requestAnimationFrame(() => {
        setAnimPhase('open');
      });
    });
  };

  // 关闭卡片：触发反向倒放动画，回到点击前的小框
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
      setOriginDelta(null);
      closeTimerRef.current = null;
    }, 280);
  };

  // 顺序切换元素
  const selectElementByNumber = (num: number) => {
    const el = PERIODIC_ELEMENTS.find((item) => item.number === num);
    if (!el) return;
    setSelectedElement(el);
  };

  const handlePrevElement = () => {
    if (!selectedElement || selectedElement.number <= 1) return;
    selectElementByNumber(selectedElement.number - 1);
  };

  const handleNextElement = () => {
    if (!selectedElement || selectedElement.number >= 118) return;
    selectElementByNumber(selectedElement.number + 1);
  };

  // 键盘快捷键支持 (ESC 关闭，方向键切换)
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

  // 计算卡片放大与缩小倒放的动画样式
  const getCardAnimStyle = (): React.CSSProperties => {
    const cardRefWidth = Math.min(840, contentWidth - 24);
    const scale = originDelta ? Math.max(originDelta.width / cardRefWidth, 0.08) : 0.12;
    const dx = originDelta ? originDelta.x : 0;
    const dy = originDelta ? originDelta.y : 0;

    if (animPhase === 'opening') {
      return {
        transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
        opacity: 0.9,
        borderRadius: '14px',
        transition: 'none',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    if (animPhase === 'open') {
      return {
        transform: 'translate3d(0, 0, 0) scale(1)',
        opacity: 1,
        borderRadius: '20px',
        transition:
          'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 340ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, border-radius'
      };
    }

    if (animPhase === 'closing') {
      return {
        transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
        opacity: 0,
        borderRadius: '14px',
        transition:
          'transform 280ms cubic-bezier(0.35, 0, 0.25, 1), opacity 220ms cubic-bezier(0.35, 0, 0.25, 1), border-radius 280ms ease',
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

  // 初中必背清单过滤列表
  const juniorHighlightElements = useMemo(() => {
    return PERIODIC_ELEMENTS.filter((el) => {
      if (!JUNIOR_HIGH_ELEMENT_NUMBERS.has(el.number)) return false;
      return isElementMatched(el);
    }).sort((a, b) => a.number - b.number);
  }, [selectedCategory, searchQuery]);

  // 按分类分组的全部元素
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

  // 计算自适应整表缩放比例，让 18 族周期表在横屏高度中 100% 完整显示无任何裁切与截断
  const baseTableWidth = 980;
  const baseTableHeight = 460;
  const fitScale = useMemo(() => {
    if (zoomMode === 'full') return 1;
    // 减去顶栏高度约 44px 及内边距
    const availableW = Math.max(320, contentWidth - 16);
    const availableH = Math.max(220, contentHeight - 48);

    const scaleW = availableW / baseTableWidth;
    const scaleH = availableH / baseTableHeight;

    // 取宽高缩放中的最小值，确保长和宽都绝对完全容纳在屏幕内
    return Math.min(1.05, Math.min(scaleW, scaleH));
  }, [zoomMode, contentWidth, contentHeight]);

  // 当前选中元素对应的颜色配置
  const activeElementCategoryKey = selectedElement ? getDetailedCategoryKey(selectedElement) : 'nonmetal';
  const activeElementStyle = CATEGORY_CONFIG[activeElementCategoryKey] || CATEGORY_CONFIG.nonmetal;

  // 旋转切换动作：顺时针90° -> 反向270° -> 竖向0° -> 循环
  const cycleRotation = () => {
    if (rotationSetting === 'auto') {
      setRotationSetting(effectiveRotation === 90 ? 'counter' : 'clockwise');
    } else if (rotationSetting === 'clockwise') {
      setRotationSetting('counter');
    } else if (rotationSetting === 'counter') {
      setRotationSetting('portrait');
    } else {
      setRotationSetting('auto');
    }
  };

  // 外层包裹容器的横屏变换样式
  const containerTransformStyle: React.CSSProperties = useMemo(() => {
    if (effectiveRotation === 90) {
      return {
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${windowSize.height}px`,
        height: `${windowSize.width}px`,
        transformOrigin: 'top left',
        transform: `rotate(90deg) translateY(-${windowSize.width}px)`,
        zIndex: 50
      };
    }
    if (effectiveRotation === 270) {
      return {
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${windowSize.height}px`,
        height: `${windowSize.width}px`,
        transformOrigin: 'top left',
        transform: `rotate(-90deg) translateX(-${windowSize.height}px)`,
        zIndex: 50
      };
    }
    return {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 50
    };
  }, [effectiveRotation, windowSize]);

  return (
    <div
      ref={rootContainerRef}
      style={containerTransformStyle}
      className="bg-[#F4EFE6] text-[#1E1B18] select-none flex flex-col overflow-hidden font-sans"
    >
      {/* ================= 极简高集成度横向顶栏 (所有按钮整齐横向排布，一览无余) ================= */}
      <header className="shrink-0 h-10 px-2 sm:px-3 bg-[#FAF6F0] border-b border-[#E3D7C5] flex items-center justify-between gap-1.5 shadow-2xs z-30 select-none">
        {/* 左侧：返回、标题与初中/全部范围 */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#DDD0BE] text-[#8C2E22] hover:bg-[#8C2E22] hover:text-white transition-colors cursor-pointer shadow-2xs text-xs font-bold active:scale-95"
            title="返回主页工具箱"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden xs:inline">返回</span>
          </button>

          <div className="flex items-center gap-1 pl-1">
            <div className="p-0.5 rounded-md bg-[#8C2E22] text-white">
              <Atom className="w-3.5 h-3.5 animate-spin-slow" />
            </div>
            <h1 className="text-xs sm:text-sm font-serif font-bold text-[#1E1B18] tracking-tight whitespace-nowrap">
              元素周期表
            </h1>
          </div>

          {/* 切换初中重点 vs 全部118 */}
          <div className="flex items-center bg-[#E8DFC9] p-0.5 rounded-md text-[11px] font-bold shadow-inner ml-1">
            <button
              type="button"
              onClick={() => setTableScope('junior')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded transition-all cursor-pointer ${
                tableScope === 'junior'
                  ? 'bg-[#8C2E22] text-white shadow-2xs'
                  : 'text-[#6A5A4A] hover:text-[#1E1B18]'
              }`}
              title="只高亮初中课标重点 20+ 个元素"
            >
              <GraduationCap className="w-3 h-3" />
              <span>初中必背</span>
            </button>
            <button
              type="button"
              onClick={() => setTableScope('all')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded transition-all cursor-pointer ${
                tableScope === 'all'
                  ? 'bg-[#8C2E22] text-white shadow-2xs'
                  : 'text-[#6A5A4A] hover:text-[#1E1B18]'
              }`}
              title="显示全部 1~118 号化学元素"
            >
              <Layers className="w-3 h-3" />
              <span>全部(118)</span>
            </button>
          </div>
        </div>

        {/* 中间：视图切换 (表盘 / 必背卡片 / 分类) */}
        <div className="flex items-center bg-[#EAE2D2] p-0.5 rounded-md text-[11px] font-bold shrink-0">
          <button
            type="button"
            onClick={() => setActiveViewMode('grid')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded transition-all cursor-pointer ${
              activeViewMode === 'grid'
                ? 'bg-white text-[#8C2E22] shadow-2xs'
                : 'text-[#7A6B5C] hover:text-[#1E1B18]'
            }`}
            title="18族完整化学元素周期表"
          >
            <LayoutGrid className="w-3 h-3" />
            <span>全景表盘</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveViewMode('cards')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded transition-all cursor-pointer ${
              activeViewMode === 'cards'
                ? 'bg-white text-[#8C2E22] shadow-2xs'
                : 'text-[#7A6B5C] hover:text-[#1E1B18]'
            }`}
            title="初中考纲必背卡片"
          >
            <Sparkles className="w-3 h-3" />
            <span>必背卡</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveViewMode('list')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded transition-all cursor-pointer ${
              activeViewMode === 'list'
                ? 'bg-white text-[#8C2E22] shadow-2xs'
                : 'text-[#7A6B5C] hover:text-[#1E1B18]'
            }`}
            title="按族与类别分组"
          >
            <ListFilter className="w-3 h-3" />
            <span>分类列表</span>
          </button>
        </div>

        {/* 右侧功能区：分类筛选、搜索框、缩放切换、横竖屏旋转 */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* 分类筛选下拉按钮 */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer shadow-2xs ${
                selectedCategory !== 'all'
                  ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                  : 'bg-white border-[#DDD0BE] text-[#55473A] hover:bg-[#F2ECE1]'
              }`}
              title="按元素类别过滤"
            >
              <Filter className="w-3 h-3" />
              <span>
                {selectedCategory === 'all'
                  ? '全部族类'
                  : CATEGORY_CONFIG[selectedCategory]?.label || '分类'}
              </span>
            </button>

            {/* 分类下拉菜单浮层 */}
            {isCategoryDropdownOpen && (
              <div
                className="absolute right-0 top-full mt-1 w-44 bg-white border border-[#DDD0BE] rounded-xl shadow-xl p-1.5 z-40 grid grid-cols-2 gap-1 text-[11px]"
                onClick={() => setIsCategoryDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-2 py-1 rounded-md text-left transition-colors cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#8C2E22] text-white font-bold'
                      : 'hover:bg-[#FAF6F0] text-[#4A3E31]'
                  }`}
                >
                  全部族类
                </button>
                {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedCategory(key)}
                    className={`px-2 py-1 rounded-md text-left transition-colors cursor-pointer flex items-center justify-between ${
                      selectedCategory === key
                        ? 'bg-[#8C2E22] text-white font-bold'
                        : 'hover:bg-[#FAF6F0] text-[#4A3E31]'
                    }`}
                  >
                    <span>{cfg.label}</span>
                    <span className={`w-2 h-2 rounded-full ${cfg.bg} border ${cfg.border}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 紧凑搜索框 */}
          <div className="relative w-24 sm:w-32">
            <Search className="w-3 h-3 text-[#8C7A68] absolute left-2 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索符号/名"
              className="w-full pl-6 pr-5 py-0.5 rounded-lg bg-white border border-[#DDD0BE] text-[11px] text-[#1E1B18] placeholder:text-[#9C8B7B] focus:outline-none focus:border-[#8C2E22] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#8C7A68] hover:text-[#1E1B18]"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            )}
          </div>

          {/* 一屏尽览 / 100% 缩放切换 */}
          {activeViewMode === 'grid' && (
            <button
              type="button"
              onClick={() => setZoomMode(zoomMode === 'fit' ? 'full' : 'fit')}
              className={`p-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer shadow-2xs ${
                zoomMode === 'fit'
                  ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                  : 'bg-white border-[#DDD0BE] text-[#55473A] hover:bg-[#F2ECE1]'
              }`}
              title={zoomMode === 'fit' ? '切换为100%自由滑动' : '切换为一屏全显(无裁切)'}
            >
              {zoomMode === 'fit' ? (
                <Maximize2 className="w-3.5 h-3.5" />
              ) : (
                <Minimize2 className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {/* 屏幕方向切换 (顺时针90° / 270° / 还原0°) */}
          <button
            type="button"
            onClick={cycleRotation}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer shadow-2xs ${
              isRotatedLandscape
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-white border-[#DDD0BE] text-[#55473A] hover:bg-[#F2ECE1]'
            }`}
            title={`当前方向: ${effectiveRotation}° (点击切换90°/270°/竖屏)`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="text-[10px] hidden sm:inline">{effectiveRotation}°</span>
          </button>
        </div>
      </header>

      {/* ================= 主视图内容区域 (横向完全铺满) ================= */}
      <main className="flex-1 overflow-auto relative w-full h-full p-1 sm:p-2">
        {/* ================= 视图 1：全景 18 族化学元素周期表盘 ================= */}
        {activeViewMode === 'grid' && (
          <div
            className={`flex flex-col items-center justify-start mx-auto ${
              zoomMode === 'fit' ? 'h-full overflow-hidden' : 'min-w-[980px]'
            }`}
            style={
              zoomMode === 'fit'
                ? {
                    width: `${baseTableWidth * fitScale}px`,
                    height: `${baseTableHeight * fitScale}px`,
                    transform: `scale(${fitScale})`,
                    transformOrigin: 'top center'
                  }
                : {
                    minWidth: `${baseTableWidth}px`
                  }
            }
          >
            {/* 族序号标头 1-18 */}
            <div className="grid grid-cols-[24px_repeat(18,1fr)] gap-0.5 sm:gap-1 text-center font-mono font-bold text-[9px] sm:text-[10px] text-[#7A6B5C] px-0.5 mb-0.5 w-[980px]">
              <span className="text-left font-serif text-[9px]">周期</span>
              {Array.from({ length: 18 }, (_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>

            {/* 周期 1-7 网格 */}
            <div className="space-y-0.5 sm:space-y-1 w-[980px]">
              {gridCells.mainGrid.map((row, rIdx) => {
                const periodNum = rIdx + 1;
                return (
                  <div
                    key={rIdx}
                    id={`period-row-${periodNum}`}
                    className="grid grid-cols-[24px_repeat(18,1fr)] gap-0.5 sm:gap-1 items-stretch"
                  >
                    {/* 左侧周期数 */}
                    <div className="flex items-center justify-center font-mono font-bold text-[10px] text-[#8C7A68]">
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
                            className={`rounded-md border border-dashed border-[#F57F17]/50 bg-[#FFF8E1]/80 p-0.5 flex flex-col items-center justify-center text-center shadow-2xs h-9 sm:h-10 ${
                              tableScope === 'junior' ? 'opacity-30' : 'opacity-100'
                            }`}
                          >
                            <span className="text-[8px] font-bold text-[#F57F17] leading-none">57-71</span>
                            <span className="text-[9px] font-bold text-[#B76E00] leading-none mt-0.5">镧系</span>
                          </div>
                        );
                      }

                      // 锕系占位符 (第7周期 第3族)
                      if (periodNum === 7 && groupNum === 3) {
                        return (
                          <div
                            key={cIdx}
                            className={`rounded-md border border-dashed border-[#BF360C]/50 bg-[#FBE9E7]/80 p-0.5 flex flex-col items-center justify-center text-center shadow-2xs h-9 sm:h-10 ${
                              tableScope === 'junior' ? 'opacity-30' : 'opacity-100'
                            }`}
                          >
                            <span className="text-[8px] font-bold text-[#BF360C] leading-none">89-103</span>
                            <span className="text-[9px] font-bold text-[#A72B00] leading-none mt-0.5">锕系</span>
                          </div>
                        );
                      }

                      if (!el) {
                        return <div key={cIdx} className="invisible h-9 sm:h-10" />;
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
                          className={`relative group rounded-md p-0.5 sm:p-1 flex flex-col justify-between text-left border transition-all duration-150 cursor-pointer shadow-2xs hover:scale-115 hover:z-20 hover:shadow-md active:scale-95 h-9 sm:h-10 ${
                            style.bg
                          } ${style.border} ${
                            isDimmed
                              ? 'opacity-20 grayscale'
                              : isJuniorCore && tableScope === 'junior'
                              ? 'ring-1.5 ring-[#8C2E22] ring-offset-0.5 font-bold shadow-xs'
                              : 'opacity-100'
                          }`}
                        >
                          {/* 原子序数 */}
                          <div className="flex items-center justify-between w-full leading-none">
                            <span className="font-mono text-[8px] font-bold text-[#55473A]">
                              {el.number}
                            </span>
                            {isJuniorCore && tableScope === 'junior' && (
                              <span className="text-[7px] text-[#8C2E22] font-black" title="初中重点元素">
                                ★
                              </span>
                            )}
                          </div>

                          {/* 元素大符号与中文名 */}
                          <div className="text-center my-auto leading-none">
                            <span
                              className={`font-mono font-black text-xs sm:text-sm leading-none block ${style.text}`}
                            >
                              {el.symbol}
                            </span>
                            <span className="text-[9px] sm:text-[10px] font-serif font-bold text-[#1E1B18] block leading-none mt-0.5">
                              {el.name}
                            </span>
                          </div>

                          {/* 相对原子质量 */}
                          <div className="text-center leading-none">
                            <span className="font-mono text-[7px] text-[#6A5A4A] truncate block">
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
              className={`pt-1.5 mt-1 border-t border-[#DECDBD] space-y-0.5 sm:space-y-1 w-[980px] transition-opacity duration-300 ${
                tableScope === 'junior' ? 'opacity-35' : 'opacity-100'
              }`}
            >
              {/* 镧系 */}
              <div className="grid grid-cols-[60px_repeat(15,1fr)] gap-0.5 sm:gap-1 items-stretch">
                <div className="flex items-center justify-end pr-1.5 font-serif font-bold text-[10px] text-[#B76E00]">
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
                      className={`rounded-md p-0.5 flex flex-col justify-between text-left border transition-all duration-150 cursor-pointer shadow-2xs hover:scale-115 hover:z-20 hover:shadow-md active:scale-95 h-9 sm:h-10 ${
                        style.bg
                      } ${style.border} ${isDimmed ? 'opacity-20 grayscale' : 'opacity-100'}`}
                    >
                      <span className="font-mono text-[7.5px] font-bold text-[#55473A]">
                        {el.number}
                      </span>
                      <div className="text-center my-auto leading-none">
                        <span className={`font-mono font-bold text-[11px] block ${style.text}`}>
                          {el.symbol}
                        </span>
                        <span className="text-[9px] font-serif font-bold text-[#1E1B18] block">
                          {el.name}
                        </span>
                      </div>
                      <span className="font-mono text-[7px] text-[#6A5A4A] text-center truncate block">
                        {typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(1) : el.atomicMass}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 锕系 */}
              <div className="grid grid-cols-[60px_repeat(15,1fr)] gap-0.5 sm:gap-1 items-stretch">
                <div className="flex items-center justify-end pr-1.5 font-serif font-bold text-[10px] text-[#A72B00]">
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
                      className={`rounded-md p-0.5 flex flex-col justify-between text-left border transition-all duration-150 cursor-pointer shadow-2xs hover:scale-115 hover:z-20 hover:shadow-md active:scale-95 h-9 sm:h-10 ${
                        style.bg
                      } ${style.border} ${isDimmed ? 'opacity-20 grayscale' : 'opacity-100'}`}
                    >
                      <span className="font-mono text-[7.5px] font-bold text-[#55473A]">
                        {el.number}
                      </span>
                      <div className="text-center my-auto leading-none">
                        <span className={`font-mono font-bold text-[11px] block ${style.text}`}>
                          {el.symbol}
                        </span>
                        <span className="text-[9px] font-serif font-bold text-[#1E1B18] block">
                          {el.name}
                        </span>
                      </div>
                      <span className="font-mono text-[7px] text-[#6A5A4A] text-center truncate block">
                        {typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(1) : el.atomicMass}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= 视图 2：初中必背清单 (横向自适应多列卡片流) ================= */}
        {activeViewMode === 'cards' && (
          <div className="max-w-5xl mx-auto space-y-3 pb-8">
            <div className="p-2.5 bg-[#FAF6F0] rounded-xl border border-[#E3D7C5] flex items-center justify-between text-xs text-[#7A6B5C]">
              <span>💡 涵盖前 20 号元素 (1~20) 与初中必考高频金属，点击卡片直接进入微观结构与核心实验</span>
              <span className="font-bold text-[#8C2E22]">共 {juniorHighlightElements.length} 个元素</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {juniorHighlightElements.map((el) => {
                const catKey = getDetailedCategoryKey(el);
                const style = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.nonmetal;
                return (
                  <button
                    key={el.number}
                    id={`element-tile-${el.number}`}
                    type="button"
                    onClick={(e) => handleElementClick(el, e)}
                    className={`rounded-xl p-2.5 border text-left transition-all hover:shadow-md active:scale-98 cursor-pointer flex flex-col justify-between ${style.bg} ${style.border} shadow-2xs`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-[#55473A]">
                        No.{el.number}
                      </span>
                      <span className={`text-[9px] px-1 py-0.5 rounded font-bold ${style.pillBg}`}>
                        {style.label}
                      </span>
                    </div>

                    <div className="my-1.5 flex items-baseline justify-between">
                      <div>
                        <span className={`font-mono text-xl font-black block ${style.text}`}>
                          {el.symbol}
                        </span>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="font-serif font-bold text-xs text-[#1E1B18]">{el.name}</span>
                          <span className="text-[9px] text-[#7A6B5C] font-mono">({el.pinyin})</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-[#7A6B5C] block">原子量</span>
                        <span className="font-mono text-xs font-bold text-[#4A3E31]">
                          ≈ {el.atomicMass}
                        </span>
                      </div>
                    </div>

                    <div className="pt-1.5 border-t border-black/5 flex items-center justify-between text-[9px] text-[#6A5A4A]">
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

        {/* ================= 视图 3：按分类分组列表 ================= */}
        {activeViewMode === 'list' && (
          <div className="max-w-5xl mx-auto space-y-3 pb-8">
            {(Object.entries(categorizedElements) as [string, ChemicalElement[]][]).map(([catKey, list]) => {
              if (list.length === 0) return null;
              const style = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.nonmetal;
              return (
                <div
                  key={catKey}
                  className="bg-white rounded-xl border border-[#E3D7C5] overflow-hidden shadow-2xs"
                >
                  <div
                    className={`px-3 py-1.5 flex items-center justify-between border-b border-black/5 bg-gradient-to-r ${style.gradient} text-white`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-xs">{style.label}</span>
                      <span className="text-[9px] bg-white/20 px-1.5 py-0.5 rounded-full font-bold">
                        {list.length} 个元素
                      </span>
                    </div>
                    <span className="text-[10px] opacity-80">点击任一元素查看详细档案</span>
                  </div>

                  <div className="p-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
                    {list.map((el) => (
                      <button
                        key={el.number}
                        id={`element-tile-${el.number}`}
                        type="button"
                        onClick={(e) => handleElementClick(el, e)}
                        className="p-1.5 rounded-lg border border-[#EDE3D5] hover:border-[#8C2E22] hover:bg-[#FAF6F0] flex items-center justify-between transition-colors text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[9px] font-bold text-[#8C7A68] w-4">
                            {el.number}
                          </span>
                          <div>
                            <span className="font-mono font-bold text-xs text-[#1E1B18] block leading-none">
                              {el.symbol}
                            </span>
                            <span className="font-serif text-[10px] text-[#55473A]">{el.name}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-[9px] text-[#7A6B5C] block">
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

      {/* ================= 弹出的所有东西全部为横向 (用户明确要求：弹出的所有东西，只要是化学元素周期表的都要是横向的，只要是手机版) ================= */}
      {selectedElement && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-2 sm:p-4 overflow-hidden select-none">
          {/* 毛玻璃模糊背景遮罩 */}
          <div
            className="absolute inset-0 bg-black/50 cursor-pointer"
            style={{
              opacity: animPhase === 'open' ? 1 : 0,
              backdropFilter: animPhase === 'open' ? 'blur(10px)' : 'blur(0px)',
              WebkitBackdropFilter: animPhase === 'open' ? 'blur(10px)' : 'blur(0px)',
              transition:
                animPhase === 'closing'
                  ? 'opacity 260ms cubic-bezier(0.35, 0, 0.25, 1), backdrop-filter 260ms ease, -webkit-backdrop-filter 260ms ease'
                  : 'opacity 320ms cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 320ms ease, -webkit-backdrop-filter 320ms ease',
              pointerEvents: animPhase === 'closing' ? 'none' : 'auto'
            }}
            onClick={handleCloseCard}
          />

          {/* 丝滑从原小框飞入放大的横向大卡片容器 */}
          <div
            className="w-[96%] max-w-4xl h-[92%] max-h-[380px] my-auto relative z-10 flex flex-col"
            style={getCardAnimStyle()}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 核心横向大卡片 */}
            <div
              className="bg-[#FCFAF7] border-2 rounded-2xl shadow-2xl overflow-hidden relative flex flex-col w-full h-full"
              style={{
                borderColor: activeElementStyle.accentColor,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 0, 0, 0.08)'
              }}
            >
              {/* 卡片顶栏 (紧凑横向排布：大符号、中文名、拼音、原子量约等于、族周期、化合价、前后切换与关闭) */}
              <div
                className={`bg-gradient-to-r ${activeElementStyle.gradient} px-3 py-2 text-white relative shadow-sm shrink-0 flex items-center justify-between`}
              >
                {/* 左侧主要信息 */}
                <div className="flex items-center gap-2.5">
                  {/* 大号元素方块 */}
                  <div
                    className="w-10 h-10 rounded-lg bg-white flex flex-col justify-between p-1 shadow-md border border-white/60 shrink-0 text-center"
                    style={{ color: activeElementStyle.accentColor }}
                  >
                    <div className="text-[7.5px] font-mono font-bold text-[#8C7A68] leading-none">
                      {selectedElement.number}
                    </div>
                    <div className="font-mono font-black text-base leading-none">
                      {selectedElement.symbol}
                    </div>
                    <div className="font-serif font-bold text-[8.5px] text-[#1E1B18] leading-none">
                      {selectedElement.name}
                    </div>
                  </div>

                  {/* 标题及主要属性 */}
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h2 className="text-base font-serif font-bold text-white tracking-wide leading-none">
                        {selectedElement.name}
                      </h2>
                      <span className="font-mono text-white/90 text-xs">
                        ({selectedElement.pinyin})
                      </span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/25 text-white font-bold backdrop-blur-xs">
                        {activeElementStyle.label}
                      </span>
                      <span className="text-white/80 font-mono text-[10px]">
                        {selectedElement.englishName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[9.5px] text-white/90 pt-1 flex-wrap">
                      <span className="bg-black/20 px-1.5 py-0.5 rounded font-mono font-bold">
                        相对原子质量 ≈ {selectedElement.atomicMass}
                      </span>
                      <span className="bg-black/20 px-1.5 py-0.5 rounded">
                        第 {selectedElement.period} 周期
                        {selectedElement.group > 0 && ` · 第 ${selectedElement.group} 族`}
                      </span>
                      {selectedElement.commonValences && (
                        <span className="bg-black/20 px-1.5 py-0.5 rounded font-mono">
                          化合价: {selectedElement.commonValences}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 右上角关闭与前后导航按钮 */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrevElement}
                    disabled={selectedElement.number <= 1}
                    className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white disabled:opacity-30 transition-colors cursor-pointer"
                    title="上一个元素"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextElement}
                    disabled={selectedElement.number >= 118}
                    className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white disabled:opacity-30 transition-colors cursor-pointer"
                    title="下一个元素"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseCard}
                    className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer ml-1"
                    title="关闭 (ESC)"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 卡片正文：左右两栏横向排布 (<=20号显示左栏实验/属性+右栏原子模型；>20号不显示原子示意图且完全删除其下方数据，左栏自适应占满) */}
              <div className="flex-1 overflow-hidden grid grid-cols-12 gap-2 p-2 sm:p-2.5">
                {/* 左栏：<=20号占 7/12；>20号占 12/12 满屏 */}
                <div className={`${selectedElement.number <= 20 ? 'col-span-7 border-r border-[#E5DACB] pr-2' : 'col-span-12 border-none pr-0'} flex flex-col h-full overflow-hidden`}>
                  {/* 选项卡切换 */}
                  <div className="flex border-b border-[#E5DACB] pb-1 gap-1.5 text-xs font-bold shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveCardTab('experiments')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer text-[11px] ${
                        activeCardTab === 'experiments'
                          ? 'bg-[#8C2E22] text-white shadow-2xs'
                          : 'text-[#7A6B5C] hover:text-[#1E1B18] bg-[#F2EAE0]'
                      }`}
                    >
                      <FlaskConical className="w-3 h-3 text-emerald-400" />
                      <span>核心实验与方程式</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveCardTab('properties')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer text-[11px] ${
                        activeCardTab === 'properties'
                          ? 'bg-[#8C2E22] text-white shadow-2xs'
                          : 'text-[#7A6B5C] hover:text-[#1E1B18] bg-[#F2EAE0]'
                      }`}
                    >
                      <Info className="w-3 h-3 text-sky-400" />
                      <span>学科性质与数据</span>
                    </button>
                  </div>

                  {/* 滚动内容区 */}
                  <div className="flex-1 overflow-y-auto pt-2 space-y-2 pr-1 font-sans text-xs">
                    {activeCardTab === 'experiments' && (
                      <>
                        {selectedElement.coreExperiments && selectedElement.coreExperiments.length > 0 ? (
                          selectedElement.coreExperiments.map((exp, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xl bg-white border border-[#E5DACB] shadow-2xs space-y-1"
                            >
                              <h5
                                className="font-serif font-bold text-xs flex items-center gap-1"
                                style={{ color: activeElementStyle.accentColor }}
                              >
                                <FlaskConical className="w-3 h-3 shrink-0" />
                                <span>{exp.title}</span>
                              </h5>

                              {/* 化学方程式 */}
                              {exp.equation && (
                                <div className="p-1.5 rounded bg-[#FAF6F0] border border-[#EAE0D2] font-mono font-bold text-[11px] text-[#1E1B18] tracking-wide break-all">
                                  {exp.equation}
                                </div>
                              )}

                              {/* 实验操作步骤与描述 */}
                              {exp.description && (
                                <div className="text-[10px] space-y-0.5 text-[#4A3E31]">
                                  <strong className="text-[#1E1B18]">【操作要点】</strong>
                                  <p className="leading-snug">{exp.description}</p>
                                </div>
                              )}

                              {/* 实验现象 */}
                              {exp.phenomenon && (
                                <div className="text-[10px] space-y-0.5 text-[#4A3E31]">
                                  <strong className="text-[#1E1B18]">【实验现象】</strong>
                                  <p className="leading-snug text-[#2C241E] bg-[#FFFBF5] p-1.5 rounded border border-[#F0E6D8]">
                                    {exp.phenomenon}
                                  </p>
                                </div>
                              )}
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center text-xs text-[#7A6B5C] bg-[#FAF6F0] rounded-xl border border-dashed border-[#D8C7B4]">
                            初中化学重点考查该元素的基本符号与相对原子质量，高阶实验请查阅高中拓展教材。
                          </div>
                        )}
                      </>
                    )}

                    {activeCardTab === 'properties' && (
                      <div className={`grid ${selectedElement.number > 20 ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-2'} gap-2 text-xs`}>
                        <div className="p-2 rounded-xl bg-white border border-[#E5DACB] space-y-0.5">
                          <span className="text-[#7A6B5C] block text-[10px]">相对原子质量</span>
                          <strong className="text-xs font-mono text-[#1E1B18] block">
                            ≈ {selectedElement.atomicMass}
                          </strong>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-[#E5DACB] space-y-0.5">
                          <span className="text-[#7A6B5C] block text-[10px]">初中常见化合价</span>
                          <strong className="text-xs font-mono text-[#1E1B18] block">
                            {selectedElement.commonValences || '详见高阶化学'}
                          </strong>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-[#E5DACB] space-y-0.5">
                          <span className="text-[#7A6B5C] block text-[10px]">常温常压状态</span>
                          <strong className="text-xs text-[#1E1B18] block">
                            {selectedElement.stateAtRoomTemp || (selectedElement.category === 'noble' ? '气态' : '固态')}
                          </strong>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-[#E5DACB] space-y-0.5">
                          <span className="text-[#7A6B5C] block text-[10px]">周期表位置</span>
                          <strong className="text-xs font-serif text-[#1E1B18] block">
                            第 {selectedElement.period} 周期 · 第 {selectedElement.group > 0 ? selectedElement.group : 1} 族
                          </strong>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-[#E5DACB] space-y-0.5">
                          <span className="text-[#7A6B5C] block text-[10px]">熔点</span>
                          <strong className="text-xs font-mono text-[#1E1B18] block">
                            {selectedElement.meltingPoint || '未知'}
                          </strong>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-[#E5DACB] space-y-0.5">
                          <span className="text-[#7A6B5C] block text-[10px]">沸点</span>
                          <strong className="text-xs font-mono text-[#1E1B18] block">
                            {selectedElement.boilingPoint || '未知'}
                          </strong>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 右栏 (5/12)：仅在原子数 <= 20 时显示原子微观示意图与详细克数数据；大于20默认不显示且删除所有下方数据 */}
                {selectedElement.number <= 20 && (() => {
                  // 1~20号元素各层实际核外电子排布 (K, L, M, N 层)
                  const SHELLS_DATA: Record<number, number[]> = {
                    1: [1],             // H
                    2: [2],             // He
                    3: [2, 1],          // Li
                    4: [2, 2],          // Be
                    5: [2, 3],          // B
                    6: [2, 4],          // C
                    7: [2, 5],          // N
                    8: [2, 6],          // O
                    9: [2, 7],          // F
                    10: [2, 8],         // Ne
                    11: [2, 8, 1],      // Na
                    12: [2, 8, 2],      // Mg
                    13: [2, 8, 3],      // Al
                    14: [2, 8, 4],      // Si
                    15: [2, 8, 5],      // P
                    16: [2, 8, 6],      // S
                    17: [2, 8, 7],      // Cl
                    18: [2, 8, 8],      // Ar
                    19: [2, 8, 8, 1],   // K
                    20: [2, 8, 8, 2],   // Ca
                  };
                  const currentShells = SHELLS_DATA[selectedElement.number] || [selectedElement.number];
                  const shellRadiiMap: Record<number, number[]> = {
                    1: [36],
                    2: [25, 46],
                    3: [20, 35, 52],
                    4: [17, 29, 42, 56]
                  };
                  const radii = shellRadiiMap[currentShells.length] || [36];

                  return (
                    <div className="col-span-5 flex flex-col h-full overflow-hidden bg-white border border-[#E5DACB] rounded-xl p-2 shadow-2xs">
                      <div className="flex items-center justify-between pb-1 border-b border-[#EAE0D2] shrink-0">
                        <h4 className="font-serif font-bold text-xs text-[#2C241E] flex items-center gap-1">
                          <Atom className="w-3.5 h-3.5 text-amber-600" />
                          <span>原子示意图 (实际电子排布)</span>
                        </h4>
                        <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-900 font-bold">
                          1~20号微观
                        </span>
                      </div>

                      {/* 动态原子微观画布 */}
                      <div className="relative w-full flex-1 min-h-[110px] bg-gradient-to-b from-stone-900 via-[#121217] to-stone-950 rounded-lg overflow-hidden border border-stone-800 flex items-center justify-center select-none shadow-inner my-1">
                        {/* 微观背景点阵 */}
                        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:12px_12px]" />

                        {/* 正负极明确标注 */}
                        <div className="absolute top-1 left-1.5 z-20 flex items-center gap-0.5 px-1 py-0.2 rounded bg-red-950/80 border border-red-500/50 text-[8px] text-red-200">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500 text-white font-black text-[8px] flex items-center justify-center leading-none">
                            +
                          </span>
                          <span>正极核 (+{selectedElement.number})</span>
                        </div>

                        <div className="absolute top-1 right-1.5 z-20 flex items-center gap-0.5 px-1 py-0.2 rounded bg-sky-950/80 border border-sky-500/50 text-[8px] text-sky-200">
                          <span className="w-2.5 h-2.5 rounded-full bg-sky-400 text-slate-900 font-black text-[8px] flex items-center justify-center leading-none">
                            -
                          </span>
                          <span>负极电子 (-{selectedElement.number})</span>
                        </div>

                        {/* 原子核 (正极 +) */}
                        <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-600 via-amber-500 to-rose-400 animate-pulse flex items-center justify-center shadow-[0_0_12px_rgba(239,68,68,0.75)] border border-amber-200/90">
                            <div className="text-center text-white leading-none">
                              <span className="block font-black text-[9.5px]">+{selectedElement.number}</span>
                              <span className="block text-[5.5px] font-bold text-amber-100">正极核</span>
                            </div>
                          </div>
                        </div>

                        {/* 按照真实核外电子层排布绘制各层轨道与缓慢旋转的电子 */}
                        {currentShells.map((countInShell, shellIdx) => {
                          const radius = radii[shellIdx] || (20 + shellIdx * 14);
                          const spinDuration = 20 + shellIdx * 8; // 外层稍慢，匀速旋转
                          const isReverse = shellIdx % 2 === 1;

                          return (
                            <React.Fragment key={shellIdx}>
                              {/* 轨道圆环 */}
                              <div
                                className="absolute rounded-full border border-dashed border-sky-400/30 pointer-events-none"
                                style={{
                                  width: `${radius * 2}px`,
                                  height: `${radius * 2}px`
                                }}
                              />

                              {/* 缓慢旋转的电子层 */}
                              <div
                                className="absolute pointer-events-none"
                                style={{
                                  width: `${radius * 2}px`,
                                  height: `${radius * 2}px`,
                                  animation: `spin ${spinDuration}s linear infinite ${isReverse ? 'reverse' : 'normal'}`
                                }}
                              >
                                {Array.from({ length: countInShell }).map((_, eIdx) => {
                                  const angleDeg = (eIdx * 360) / countInShell;
                                  return (
                                    <div
                                      key={eIdx}
                                      className="absolute top-1/2 left-1/2 w-0 h-0"
                                      style={{
                                        transform: `rotate(${angleDeg}deg) translate(${radius}px) rotate(-${angleDeg}deg)`
                                      }}
                                    >
                                      <div className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-0.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-sky-400 border border-white shadow-[0_0_5px_#38bdf8] flex items-center justify-center text-[7px] font-black text-stone-950 leading-none">
                                          -
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </React.Fragment>
                          );
                        })}

                        {/* 底部各层电子排布与电中性说明 */}
                        <div className="absolute bottom-0.5 z-20 text-[7px] text-stone-300 bg-stone-900/90 px-1.5 py-0.2 rounded-full border border-stone-800">
                          电子排布: {currentShells.join(' - ')} (共 {selectedElement.number} 负极电子)
                        </div>
                      </div>

                      {/* 详细标明多少克的物理质量数据 */}
                      <div className="shrink-0 space-y-1 pt-1 text-[10px]">
                        {(() => {
                          const massInfo = getDetailedAtomicMassInfo(selectedElement.atomicMass, selectedElement.number);
                          return (
                            <>
                              <div className="p-1.5 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-between">
                                <span className="font-bold text-[#4A3E31] text-[9.5px]">单个原子实际质量：</span>
                                <span className="font-mono font-bold text-[#8C2E22] text-[10px]">
                                  ≈ {massInfo.singleAtomGramsFormatted}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 gap-1 text-[8.5px]">
                                <div className="p-1 rounded bg-[#FAF6F0] border border-[#EAE0D2]">
                                  <span className="text-red-700 font-bold block">质子质量 (正极+)</span>
                                  <span className="font-mono text-stone-800 font-semibold block">{massInfo.protonMassGrams}</span>
                                </div>

                                <div className="p-1 rounded bg-[#FAF6F0] border border-[#EAE0D2]">
                                  <span className="text-sky-700 font-bold block">电子质量 (负极-)</span>
                                  <span className="font-mono text-stone-800 font-semibold block">{massInfo.singleElectronGrams}</span>
                                </div>

                                <div className="p-1 rounded bg-[#FAF6F0] border border-[#EAE0D2]">
                                  <span className="text-[#6A5A4A] font-bold block">中子质量 (中性)</span>
                                  <span className="font-mono text-stone-800 font-semibold block">{massInfo.neutronMassGrams}</span>
                                </div>

                                <div className="p-1 rounded bg-[#FAF6F0] border border-[#EAE0D2]">
                                  <span className="text-[#6A5A4A] font-bold block">1摩尔质量 (mol)</span>
                                  <span className="font-mono text-stone-800 font-semibold block">{massInfo.molarMassFormatted}</span>
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
