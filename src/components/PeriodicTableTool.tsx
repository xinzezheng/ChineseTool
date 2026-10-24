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

// 1~118 号元素真实核外电子层排布 (K, L, M, N, O, P, Q 层)
export function getElectronShells(atomicNumber: number): number[] {
  if (atomicNumber <= 2) return [atomicNumber];
  if (atomicNumber <= 10) return [2, atomicNumber - 2];
  if (atomicNumber <= 18) return [2, 8, atomicNumber - 10];
  if (atomicNumber <= 20) return [2, 8, 8, atomicNumber - 18];
  if (atomicNumber <= 30) {
    if (atomicNumber === 24) return [2, 8, 13, 1];
    if (atomicNumber === 29) return [2, 8, 18, 1];
    return [2, 8, atomicNumber - 12, 2];
  }
  if (atomicNumber <= 36) return [2, 8, 18, atomicNumber - 28];
  if (atomicNumber <= 38) return [2, 8, 18, 8, atomicNumber - 36];
  if (atomicNumber <= 48) {
    if (atomicNumber === 42) return [2, 8, 18, 13, 1];
    if (atomicNumber === 46) return [2, 8, 18, 18];
    if (atomicNumber === 47) return [2, 8, 18, 18, 1];
    return [2, 8, 18, atomicNumber - 38, 2];
  }
  if (atomicNumber <= 54) return [2, 8, 18, 18, atomicNumber - 48];
  if (atomicNumber <= 56) return [2, 8, 18, 18, 8, atomicNumber - 54];
  if (atomicNumber <= 70) return [2, 8, 18, 18 + (atomicNumber - 56), 8, 2];
  if (atomicNumber <= 80) return [2, 8, 18, 32, atomicNumber - 70, 2];
  if (atomicNumber <= 86) return [2, 8, 18, 32, 18, atomicNumber - 80];
  if (atomicNumber <= 88) return [2, 8, 18, 32, 18, 8, atomicNumber - 86];
  if (atomicNumber <= 102) return [2, 8, 18, 32, 18 + (atomicNumber - 88), 8, 2];
  if (atomicNumber <= 112) return [2, 8, 18, 32, 32, atomicNumber - 102, 2];
  return [2, 8, 18, 32, 32, 18, atomicNumber - 112];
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
  const baseTableWidth = 1080;
  const baseTableHeight = 520;
  const fitScale = useMemo(() => {
    if (zoomMode === 'full') return 1;
    // 减去顶栏高度约 44px 及内边距
    const availableW = Math.max(320, contentWidth - 16);
    const availableH = Math.max(220, contentHeight - 48);

    const scaleW = availableW / baseTableWidth;
    const scaleH = availableH / baseTableHeight;

    // 取宽高缩放中的最小值，确保长和宽都绝对完全容纳在屏幕内
    return Math.min(1.15, Math.min(scaleW, scaleH));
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
    const fontStyle = { fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" };
    if (effectiveRotation === 90) {
      return {
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${windowSize.height}px`,
        height: `${windowSize.width}px`,
        transformOrigin: 'top left',
        transform: `rotate(90deg) translateY(-${windowSize.width}px)`,
        zIndex: 50,
        ...fontStyle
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
        zIndex: 50,
        ...fontStyle
      };
    }
    return {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 50,
      ...fontStyle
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
            <div className="grid grid-cols-[28px_repeat(18,1fr)] gap-0.5 sm:gap-1 text-center font-sans font-bold text-[10px] sm:text-[11px] text-[#7A6B5C] px-0.5 mb-0.5 w-[1080px]">
              <span className="text-left font-sans font-bold text-[10px]">周期</span>
              {Array.from({ length: 18 }, (_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>

            {/* 周期 1-7 网格 */}
            <div className="space-y-0.5 sm:space-y-1 w-[1080px]">
              {gridCells.mainGrid.map((row, rIdx) => {
                const periodNum = rIdx + 1;
                return (
                  <div
                    key={rIdx}
                    id={`period-row-${periodNum}`}
                    className="grid grid-cols-[28px_repeat(18,1fr)] gap-0.5 sm:gap-1 items-stretch"
                  >
                    {/* 左侧周期数 */}
                    <div className="flex items-center justify-center font-sans font-bold text-[11px] text-[#8C7A68]">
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
                            className={`rounded-md border border-dashed border-[#F57F17]/50 bg-[#FFF8E1]/80 p-0.5 flex flex-col items-center justify-center text-center shadow-2xs h-11 sm:h-12 overflow-hidden ${
                              tableScope === 'junior' ? 'opacity-30' : 'opacity-100'
                            }`}
                          >
                            <span className="text-[8.5px] font-bold text-[#F57F17] leading-none">57-71</span>
                            <span className="text-[9.5px] font-bold text-[#B76E00] leading-none mt-0.5">镧系</span>
                          </div>
                        );
                      }

                      // 锕系占位符 (第7周期 第3族)
                      if (periodNum === 7 && groupNum === 3) {
                        return (
                          <div
                            key={cIdx}
                            className={`rounded-md border border-dashed border-[#BF360C]/50 bg-[#FBE9E7]/80 p-0.5 flex flex-col items-center justify-center text-center shadow-2xs h-11 sm:h-12 overflow-hidden ${
                              tableScope === 'junior' ? 'opacity-30' : 'opacity-100'
                            }`}
                          >
                            <span className="text-[8.5px] font-bold text-[#BF360C] leading-none">89-103</span>
                            <span className="text-[9.5px] font-bold text-[#A72B00] leading-none mt-0.5">锕系</span>
                          </div>
                        );
                      }

                      if (!el) {
                        return <div key={cIdx} className="invisible h-11 sm:h-12" />;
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
                          className={`relative group rounded-md px-0.5 py-1 flex flex-col justify-between text-left border transition-all duration-150 cursor-pointer shadow-2xs hover:scale-115 hover:z-20 hover:shadow-md active:scale-95 h-11 sm:h-12 overflow-hidden ${
                            style.bg
                          } ${style.border} ${
                            isDimmed
                              ? 'opacity-20 grayscale'
                              : isJuniorCore && tableScope === 'junior'
                              ? 'ring-1.5 ring-[#8C2E22] ring-offset-0.5 font-bold shadow-xs'
                              : 'opacity-100'
                          }`}
                        >
                          {/* 原子序数与星号标注 */}
                          <div className="flex items-center justify-between w-full leading-none px-0.5">
                            <span className="font-sans text-[8.5px] font-bold text-[#55473A]">
                              {el.number}
                            </span>
                            {isJuniorCore && (
                              <span className="text-[8px] text-[#8C2E22] font-black leading-none" title="初中重点必背元素">
                                ★
                              </span>
                            )}
                          </div>

                          {/* 元素大符号与中文名 */}
                          <div className="text-center my-auto leading-none">
                            <span
                              className={`font-sans font-black text-xs sm:text-sm leading-none block ${style.text}`}
                            >
                              {el.symbol}
                            </span>
                            <span className="text-[9.5px] sm:text-[10.5px] font-sans font-bold text-[#1E1B18] block leading-none mt-0.5">
                              {el.name}
                            </span>
                          </div>

                          {/* 相对原子质量 (完美包含在框内不溢出) */}
                          <div className="text-center leading-none px-0.5 pb-0.5">
                            <span className="font-sans text-[7.5px] text-[#6A5A4A] font-bold truncate block">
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
              className={`pt-1.5 mt-1 border-t border-[#DECDBD] space-y-0.5 sm:space-y-1 w-[1080px] transition-opacity duration-300 ${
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
            className={`w-[96%] ${!isMobileEnvironment ? 'max-w-6xl h-[88vh] max-h-[700px]' : 'max-w-4xl h-[92%] max-h-[380px]'} my-auto relative z-10 flex flex-col`}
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
              {/* 卡片顶栏 */}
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

              {/* 卡片正文：电脑版右侧原子示意图占据整个右半部分，左侧适度缩减 */}
              <div className="flex-1 overflow-hidden grid grid-cols-12 gap-2.5 p-2.5 sm:p-3">
                {/* 左栏：电脑版占 4/12，手机版占 7/12 */}
                <div className={`${!isMobileEnvironment ? 'col-span-4' : 'col-span-7'} border-r border-[#E5DACB] pr-2.5 flex flex-col h-full overflow-hidden`}>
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

                              {exp.equation && (
                                <div className="p-1.5 rounded bg-[#FAF6F0] border border-[#EAE0D2] font-mono font-bold text-[11px] text-[#1E1B18] tracking-wide break-all">
                                  {exp.equation}
                                </div>
                              )}

                              {exp.description && (
                                <div className="text-[10px] space-y-0.5 text-[#4A3E31]">
                                  <strong className="text-[#1E1B18]">【操作要点】</strong>
                                  <p className="leading-snug">{exp.description}</p>
                                </div>
                              )}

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
                      <div className="grid grid-cols-2 gap-2 text-xs">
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

                {/* 右栏：针对初中物理/化学重点必背的 1~20 号元素 (H ~ Ca) 以及右上角打星号(★)的重点元素演示微观原子示意图；其余非重点元素显示标准提示 card */}
                {(selectedElement.number <= 20 || JUNIOR_HIGH_ELEMENT_NUMBERS.has(selectedElement.number)) ? (() => {
                  const protonCount = selectedElement.number;
                  const massNum = typeof selectedElement.atomicMass === 'number'
                    ? Math.round(selectedElement.atomicMass)
                    : Math.round(parseFloat(String(selectedElement.atomicMass)) || protonCount);
                  const neutronCount = Math.max(0, massNum - protonCount);
                  const currentShells = getElectronShells(protonCount);
                  const totalNucleons = protonCount + neutronCount;

                  // 黄金分割螺旋紧密组装原子核 (质子+中子) 1:1 真实排列
                  const particles: { isProton: boolean; cx: number; cy: number }[] = [];
                  const cScale = totalNucleons > 20 ? 8 : 10;
                  let pAdded = 0;
                  let nAdded = 0;

                  for (let i = 0; i < totalNucleons; i++) {
                    let isProton = true;
                    if (pAdded < protonCount && nAdded < neutronCount) {
                      isProton = i % 2 === 0;
                    } else if (pAdded < protonCount) {
                      isProton = true;
                    } else {
                      isProton = false;
                    }

                    if (isProton) pAdded++;
                    else nAdded++;

                    const r = cScale * Math.sqrt(i);
                    const theta = i * 137.5 * (Math.PI / 180);
                    const cx = r * Math.cos(theta);
                    const cy = r * Math.sin(theta);

                    particles.push({ isProton, cx, cy });
                  }

                  const nucleusRadius = Math.max(22, Math.sqrt(totalNucleons) * 7.5 + 4);

                  return (
                    <div className={`${!isMobileEnvironment ? 'col-span-8' : 'col-span-5'} flex flex-col h-full overflow-hidden bg-white border border-[#E5DACB] rounded-xl p-2.5 shadow-2xs`}>
                      <div className="flex items-center justify-between pb-1.5 border-b border-[#EAE0D2] shrink-0">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-[#2C241E] flex items-center gap-1.5">
                          <Atom className="w-4 h-4 text-amber-600 animate-spin-slow" />
                          <span>微观原子结构示意图 (初中必背 1~20号及重点元素★)</span>
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] font-bold">
                          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 border border-blue-200">
                            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
                            质子 (+{protonCount})
                          </span>
                          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-stone-100 text-stone-800 border border-stone-200">
                            <span className="w-2 h-2 rounded-full bg-white border border-stone-400 inline-block" />
                            中子 ({neutronCount})
                          </span>
                          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-100 text-red-900 border border-red-200">
                            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                            核外电子 (-{protonCount})
                          </span>
                        </div>
                      </div>

                      {/* 矢量 SVG 画布：百分百精准轨线与圆心对齐 */}
                      <div className="relative w-full flex-1 min-h-[220px] bg-gradient-to-b from-stone-950 via-[#0F1117] to-stone-950 rounded-xl overflow-hidden border border-stone-800 flex items-center justify-center select-none shadow-inner my-1.5 p-2">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:14px_14px]" />

                        <svg
                          viewBox="-170 -170 340 340"
                          className="w-full h-full max-h-[340px] overflow-visible relative z-10"
                        >
                          {/* 居中原子核背景晕球 */}
                          <circle cx="0" cy="0" r={nucleusRadius + 6} fill="#3b82f6" opacity="0.12" />

                          {/* 原子核颗粒：蓝色带+号质子 & 白色中子 */}
                          <g id="nucleus-particles">
                            {particles.map((pt, pIdx) => (
                              <g key={pIdx} transform={`translate(${pt.cx}, ${pt.cy})`}>
                                {pt.isProton ? (
                                  <>
                                    <circle r="6.5" fill="#3b82f6" stroke="#93c5fd" strokeWidth="1" />
                                    <text
                                      x="0"
                                      y="2.5"
                                      textAnchor="middle"
                                      fill="#ffffff"
                                      fontSize="8.5"
                                      fontWeight="bold"
                                      fontFamily="sans-serif"
                                    >
                                      +
                                    </text>
                                  </>
                                ) : (
                                  <circle r="6.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                                )}
                              </g>
                            ))}
                          </g>

                          {/* 核外电子同心轨道与平滑旋转电子 */}
                          {currentShells.map((countInShell, shellIdx) => {
                            const orbitRadius = nucleusRadius + 32 + shellIdx * 28;
                            const spinDuration = 18 + shellIdx * 8;
                            const isReverse = shellIdx % 2 === 1;

                            return (
                              <g key={shellIdx}>
                                {/* 虚线同心轨道线 */}
                                <circle
                                  cx="0"
                                  cy="0"
                                  r={orbitRadius}
                                  fill="none"
                                  stroke="#38bdf8"
                                  strokeWidth="1"
                                  strokeDasharray="3 3"
                                  opacity="0.45"
                                />

                                {/* 旋转电子层容器 */}
                                <g
                                  style={{
                                    transformOrigin: '0px 0px',
                                    animation: `spin ${spinDuration}s linear infinite ${isReverse ? 'reverse' : 'normal'}`
                                  }}
                                >
                                  {Array.from({ length: countInShell }).map((_, eIdx) => {
                                    const angle = (eIdx * 2 * Math.PI) / countInShell;
                                    const ex = orbitRadius * Math.cos(angle);
                                    const ey = orbitRadius * Math.sin(angle);

                                    return (
                                      <g key={eIdx} transform={`translate(${ex}, ${ey})`}>
                                        <circle
                                          r="7.5"
                                          fill="#ef4444"
                                          stroke="#fca5a5"
                                          strokeWidth="1.2"
                                        />
                                        <text
                                          x="0"
                                          y="2.8"
                                          textAnchor="middle"
                                          fill="#ffffff"
                                          fontSize="9"
                                          fontWeight="bold"
                                          fontFamily="sans-serif"
                                        >
                                          -
                                        </text>
                                      </g>
                                    );
                                  })}
                                </g>
                              </g>
                            );
                          })}
                        </svg>

                        {/* 底部微观信息标注 */}
                        <div className="absolute bottom-1.5 z-20 text-[10px] sm:text-xs text-stone-200 bg-stone-900/90 px-3 py-1 rounded-full border border-stone-700 shadow-md backdrop-blur-xs font-mono">
                          核外电子排布: {currentShells.join(' - ')} (共 {protonCount} 负极电子) | 质子: {protonCount} | 中子: {neutronCount}
                        </div>
                      </div>
                    </div>
                  );
                })() : (
                  <div className={`${!isMobileEnvironment ? 'col-span-8' : 'col-span-5'} flex flex-col items-center justify-center h-full bg-white border border-[#E5DACB] rounded-xl p-6 text-center shadow-2xs`}>
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3 border border-amber-200 shadow-sm">
                      <Atom className="w-6 h-6 animate-spin-slow" />
                    </div>
                    <h4 className="font-serif font-bold text-sm text-[#1E1B18] mb-1">
                      {selectedElement.name} ({selectedElement.symbol}) 元素微观数据
                    </h4>
                    <p className="text-xs text-[#7A6B5C] max-w-sm leading-relaxed">
                      初中物理/化学课标重点要求 1~20 号重点元素 (H ~ Ca) 的微观原子结构示意图与电子排布。大于 20 号元素请查阅左侧核心实验与性质数据。
                    </p>
                    <div className="mt-4 p-3 rounded-xl bg-[#FAF6F0] border border-[#EAE0D2] font-mono text-xs text-[#1E1B18] space-y-1.5 text-left w-full max-w-xs">
                      <div className="flex justify-between"><span>原子序数:</span> <strong>{selectedElement.number}</strong></div>
                      <div className="flex justify-between"><span>核电荷数:</span> <strong>+{selectedElement.number}</strong></div>
                      <div className="flex justify-between"><span>相对原子质量:</span> <strong>≈ {selectedElement.atomicMass}</strong></div>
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
