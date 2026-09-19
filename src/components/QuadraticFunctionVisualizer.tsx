import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Layers,
  HelpCircle,
  TrendingUp,
  Compass,
  CheckCircle2,
  Sparkles,
  Sliders,
} from 'lucide-react';

interface QuadraticProps {
  onBack: () => void;
}

type FormType = 'standard' | 'vertex' | 'intercept';

interface PresetScenario {
  id: string;
  name: string;
  category: string;
  description: string;
  a: number;
  b: number;
  c: number;
}

const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'basic-up',
    name: '基础开口向上',
    category: '基础曲线',
    description: '最基础的二次函数模型 y = x²，顶点在原点',
    a: 1,
    b: 0,
    c: 0,
  },
  {
    id: 'basic-down',
    name: '倒立抛物线',
    category: '基础曲线',
    description: '开口向下 y = -x² + 4，与 x 轴有两个对称交点',
    a: -1,
    b: 0,
    c: 4,
  },
  {
    id: 'vertex-shift',
    name: '平移变换标准型',
    category: '中考核心',
    description: '顶点在 (2, -3) 的标准抛物线 y = (x-2)² - 3',
    a: 1,
    b: -4,
    c: 1,
  },
  {
    id: 'basketball',
    name: '中考模型：投篮轨迹',
    category: '生活建模',
    description: '篮球出手后在空中划出的抛物线，求最高点与入筐距离',
    a: -0.2,
    b: 1.2,
    c: 2.2,
  },
  {
    id: 'bridge-arch',
    name: '中考模型：拱桥跨径',
    category: '生活建模',
    description: '二次函数拱形桥洞截面，对称轴为水面正中',
    a: -0.15,
    b: 0,
    c: 6,
  },
  {
    id: 'max-profit',
    name: '中考模型：利润最大化',
    category: '经济极值',
    description: '降价促销与总利润模型，当定价达到顶点时利润最高',
    a: -0.5,
    b: 6,
    c: 10,
  },
  {
    id: 'tangent-x',
    name: '判别式 Δ = 0 (相切)',
    category: '根的分布',
    description: '与 x 轴仅有唯一交点 (顶点相切) y = (x - 3)²',
    a: 1,
    b: -6,
    c: 9,
  },
  {
    id: 'no-root',
    name: '判别式 Δ < 0 (无交点)',
    category: '根的分布',
    description: '整个函数图像悬浮在 x 轴上方 y = 0.8x² - 2x + 4',
    a: 0.8,
    b: -2,
    c: 4,
  },
];

export const QuadraticFunctionVisualizer: React.FC<QuadraticProps> = ({ onBack }) => {
  // 当前表示形式：'standard' (一般式) | 'vertex' (顶点式) | 'intercept' (交点式)
  const [formType, setFormType] = useState<FormType>('standard');

  // 三个核心系数：a, b, c
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(-4);
  const [c, setC] = useState<number>(3);

  // 显示开关
  const [showVertex, setShowVertex] = useState<boolean>(true);
  const [showSymmetryAxis, setShowSymmetryAxis] = useState<boolean>(true);
  const [showIntercepts, setShowIntercepts] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showTranslationOrigin, setShowTranslationOrigin] = useState<boolean>(false);
  const [showTangent, setShowTangent] = useState<boolean>(false);

  // 坐标系视野范围
  const [viewScale, setViewScale] = useState<number>(32); // 1个单位对应的像素数
  const [originOffset, setOriginOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoverCoord, setHoverCoord] = useState<{ x: number; y: number } | null>(null);

  // 动态参数动画控制
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animParam, setAnimParam] = useState<'a' | 'b' | 'c'>('b');
  const animRef = useRef<number | null>(null);
  const animDirectionRef = useRef<number>(1);

  const svgRef = useRef<SVGSVGElement>(null);
  const [svgSize, setSvgSize] = useState<{ width: number; height: number }>({ width: 700, height: 520 });

  // 监听容器大小
  useEffect(() => {
    const updateSize = () => {
      if (svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setSvgSize({ width: rect.width, height: rect.height });
        }
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // 动画循环
  useEffect(() => {
    if (!isAnimating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    const animate = () => {
      if (animParam === 'a') {
        setA((prev) => {
          let next = prev + 0.03 * animDirectionRef.current;
          if (next >= 3) {
            animDirectionRef.current = -1;
            next = 3;
          } else if (next <= -3) {
            animDirectionRef.current = 1;
            next = -3;
          } else if (Math.abs(next) < 0.1) {
            next = animDirectionRef.current > 0 ? 0.1 : -0.1;
          }
          return Math.round(next * 100) / 100;
        });
      } else if (animParam === 'b') {
        setB((prev) => {
          let next = prev + 0.08 * animDirectionRef.current;
          if (next >= 8) {
            animDirectionRef.current = -1;
            next = 8;
          } else if (next <= -8) {
            animDirectionRef.current = 1;
            next = -8;
          }
          return Math.round(next * 10) / 10;
        });
      } else if (animParam === 'c') {
        setC((prev) => {
          let next = prev + 0.08 * animDirectionRef.current;
          if (next >= 8) {
            animDirectionRef.current = -1;
            next = 8;
          } else if (next <= -8) {
            animDirectionRef.current = 1;
            next = -8;
          }
          return Math.round(next * 10) / 10;
        });
      }
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAnimating, animParam]);

  // 数学性质计算
  const mathProps = useMemo(() => {
    const validA = a === 0 ? 0.0001 : a;
    const delta = b * b - 4 * validA * c;
    const h = -b / (2 * validA); // 对称轴 x = h
    const k = (4 * validA * c - b * b) / (4 * validA); // 顶点 y = k

    // 与 x 轴交点
    let x1: number | null = null;
    let x2: number | null = null;
    if (delta > 0) {
      const sqrtDelta = Math.sqrt(delta);
      x1 = (-b - sqrtDelta) / (2 * validA);
      x2 = (-b + sqrtDelta) / (2 * validA);
      if (x1 > x2) {
        const temp = x1;
        x1 = x2;
        x2 = temp;
      }
    } else if (Math.abs(delta) < 0.00001) {
      x1 = -b / (2 * validA);
      x2 = x1;
    }

    // 与 y 轴交点为 (0, c)
    const yIntercept = c;

    return {
      a: validA,
      b,
      c,
      delta: Math.round(delta * 1000) / 1000,
      h: Math.round(h * 1000) / 1000,
      k: Math.round(k * 1000) / 1000,
      isOpenUp: validA > 0,
      x1: x1 !== null ? Math.round(x1 * 1000) / 1000 : null,
      x2: x2 !== null ? Math.round(x2 * 1000) / 1000 : null,
      yIntercept,
    };
  }, [a, b, c]);

  // 函数表达式文本格式化
  const formulaTexts = useMemo(() => {
    // 1. 一般式 y = ax² + bx + c
    let standardStr = 'y = ';
    if (a === 1) standardStr += 'x²';
    else if (a === -1) standardStr += '-x²';
    else standardStr += `${a}x²`;

    if (b > 0) standardStr += ` + ${b === 1 ? '' : b}x`;
    else if (b < 0) standardStr += ` - ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;

    if (c > 0) standardStr += ` + ${c}`;
    else if (c < 0) standardStr += ` - ${Math.abs(c)}`;

    // 2. 顶点式 y = a(x - h)² + k
    const h = mathProps.h;
    const k = mathProps.k;
    let vertexStr = 'y = ';
    if (a !== 1 && a !== -1) vertexStr += `${a}`;
    else if (a === -1) vertexStr += '-';

    if (h === 0) {
      vertexStr += 'x²';
    } else if (h > 0) {
      vertexStr += `(x - ${Math.abs(h)})²`;
    } else {
      vertexStr += `(x + ${Math.abs(h)})²`;
    }

    if (k > 0) vertexStr += ` + ${k}`;
    else if (k < 0) vertexStr += ` - ${Math.abs(k)}`;

    // 3. 交点式 y = a(x - x1)(x - x2)
    let interceptStr = '无实数交点';
    if (mathProps.x1 !== null && mathProps.x2 !== null) {
      if (mathProps.x1 === mathProps.x2) {
        let x1Str = mathProps.x1 > 0 ? `(x - ${mathProps.x1})²` : mathProps.x1 < 0 ? `(x + ${Math.abs(mathProps.x1)})²` : 'x²';
        interceptStr = `y = ${a === 1 ? '' : a === -1 ? '-' : a}${x1Str}`;
      } else {
        let part1 = mathProps.x1 > 0 ? `(x - ${mathProps.x1})` : mathProps.x1 < 0 ? `(x + ${Math.abs(mathProps.x1)})` : 'x';
        let part2 = mathProps.x2 > 0 ? `(x - ${mathProps.x2})` : mathProps.x2 < 0 ? `(x + ${Math.abs(mathProps.x2)})` : 'x';
        interceptStr = `y = ${a === 1 ? '' : a === -1 ? '-' : a}${part1}${part2}`;
      }
    }

    return { standardStr, vertexStr, interceptStr };
  }, [a, b, c, mathProps]);

  // 坐标转换计算 (数学坐标 -> SVG 像素坐标)
  const mathToSvg = useCallback(
    (mx: number, my: number) => {
      const centerX = svgSize.width / 2 + originOffset.x;
      const centerY = svgSize.height / 2 + originOffset.y;
      return {
        x: centerX + mx * viewScale,
        y: centerY - my * viewScale,
      };
    },
    [svgSize, originOffset, viewScale]
  );

  // 坐标转换计算 (SVG 像素坐标 -> 数学坐标)
  const svgToMath = useCallback(
    (sx: number, sy: number) => {
      const centerX = svgSize.width / 2 + originOffset.x;
      const centerY = svgSize.height / 2 + originOffset.y;
      return {
        x: (sx - centerX) / viewScale,
        y: (centerY - sy) / viewScale,
      };
    },
    [svgSize, originOffset, viewScale]
  );

  // 生成抛物线 SVG Path 数据
  const parabolaPathData = useMemo(() => {
    const minMathX = svgToMath(0, 0).x - 2;
    const maxMathX = svgToMath(svgSize.width, 0).x + 2;

    const points: string[] = [];
    const step = 0.05;
    for (let mx = minMathX; mx <= maxMathX; mx += step) {
      const my = a * mx * mx + b * mx + c;
      const { x, y } = mathToSvg(mx, my);
      points.push(`${points.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return points.join(' ');
  }, [a, b, c, svgSize, mathToSvg, svgToMath]);

  // 生成原点标准抛物线 y = ax² Path (用于对比平移)
  const originParabolaPathData = useMemo(() => {
    if (!showTranslationOrigin) return '';
    const minMathX = svgToMath(0, 0).x - 2;
    const maxMathX = svgToMath(svgSize.width, 0).x + 2;

    const points: string[] = [];
    const step = 0.05;
    for (let mx = minMathX; mx <= maxMathX; mx += step) {
      const my = a * mx * mx;
      const { x, y } = mathToSvg(mx, my);
      points.push(`${points.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return points.join(' ');
  }, [a, showTranslationOrigin, svgSize, mathToSvg, svgToMath]);

  // 生成网格线与刻度
  const gridElements = useMemo(() => {
    if (!showGrid) return null;
    const minMath = svgToMath(0, svgSize.height);
    const maxMath = svgToMath(svgSize.width, 0);

    const minX = Math.floor(minMath.x);
    const maxX = Math.ceil(maxMath.x);
    const minY = Math.floor(minMath.y);
    const maxY = Math.ceil(maxMath.y);

    const lines: React.ReactNode[] = [];
    const labels: React.ReactNode[] = [];

    // 垂直网格线 (X 刻度)
    for (let x = minX; x <= maxX; x++) {
      const { x: svgX } = mathToSvg(x, 0);
      const isOrigin = x === 0;
      lines.push(
        <line
          key={`v-${x}`}
          x1={svgX}
          y1={0}
          x2={svgX}
          y2={svgSize.height}
          stroke={isOrigin ? '#8C7355' : '#E8E1D3'}
          strokeWidth={isOrigin ? 1.8 : 0.8}
          strokeDasharray={isOrigin ? undefined : '2,2'}
        />
      );

      if (!isOrigin && x % (viewScale < 24 ? 2 : 1) === 0) {
        const { y: axisY } = mathToSvg(0, 0);
        const clampedY = Math.max(16, Math.min(svgSize.height - 10, axisY + 14));
        labels.push(
          <text
            key={`xl-${x}`}
            x={svgX}
            y={clampedY}
            textAnchor="middle"
            fontSize="10"
            fill="#8C7355"
            fontFamily="sans-serif"
          >
            {x}
          </text>
        );
      }
    }

    // 水平网格线 (Y 刻度)
    for (let y = minY; y <= maxY; y++) {
      const { y: svgY } = mathToSvg(0, y);
      const isOrigin = y === 0;
      lines.push(
        <line
          key={`h-${y}`}
          x1={0}
          y1={svgY}
          x2={svgSize.width}
          y2={svgY}
          stroke={isOrigin ? '#8C7355' : '#E8E1D3'}
          strokeWidth={isOrigin ? 1.8 : 0.8}
          strokeDasharray={isOrigin ? undefined : '2,2'}
        />
      );

      if (!isOrigin && y % (viewScale < 24 ? 2 : 1) === 0) {
        const { x: axisX } = mathToSvg(0, 0);
        const clampedX = Math.max(16, Math.min(svgSize.width - 24, axisX - 8));
        labels.push(
          <text
            key={`yl-${y}`}
            x={clampedX}
            y={svgY + 3}
            textAnchor="end"
            fontSize="10"
            fill="#8C7355"
            fontFamily="sans-serif"
          >
            {y}
          </text>
        );
      }
    }

    return (
      <g>
        {lines}
        {labels}
      </g>
    );
  }, [showGrid, svgSize, viewScale, mathToSvg, svgToMath]);

  // 处理画布鼠标移动
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const { x: mx } = svgToMath(sx, sy);
    const my = a * mx * mx + b * mx + c;
    setHoverCoord({
      x: Math.round(mx * 100) / 100,
      y: Math.round(my * 100) / 100,
    });
  };

  const handleMouseLeave = () => {
    setHoverCoord(null);
  };

  // 重置视图与参数
  const handleReset = () => {
    setA(1);
    setB(-4);
    setC(3);
    setViewScale(32);
    setOriginOffset({ x: 0, y: 0 });
    setIsAnimating(false);
  };

  // 居中顶点
  const handleCenterVertex = () => {
    const targetSvg = mathToSvg(mathProps.h, mathProps.k);
    setOriginOffset({
      x: svgSize.width / 2 - targetSvg.x + originOffset.x,
      y: svgSize.height / 2 - targetSvg.y + originOffset.y,
    });
  };

  // 切线几何计算 (当鼠标在曲线上时)
  const tangentData = useMemo(() => {
    if (!showTangent || !hoverCoord) return null;
    const x0 = hoverCoord.x;
    const y0 = hoverCoord.y;
    const slope = 2 * a * x0 + b; // 导数 k = 2ax + b

    const xLeft = x0 - 3;
    const yLeft = y0 + slope * (xLeft - x0);
    const xRight = x0 + 3;
    const yRight = y0 + slope * (xRight - x0);

    const p1 = mathToSvg(xLeft, yLeft);
    const p2 = mathToSvg(xRight, yRight);

    return {
      p1,
      p2,
      slope: Math.round(slope * 100) / 100,
      x0,
      y0,
    };
  }, [showTangent, hoverCoord, a, b, mathToSvg]);

  return (
    <div className="w-full flex-1 flex flex-col bg-[#FAF7F0] text-[#2C2825]">
      
      {/* 顶部工具栏：左对齐，古典雅致，层级清晰 */}
      <header className="w-full bg-[#FCFAF7] border-b border-[#E8DFC9] px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF3E8] hover:bg-[#F2E5D2] border border-[#E0D0BD] text-[#8C2E22] font-classical font-bold text-sm transition-all duration-200 cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回学习工具箱</span>
          </button>

          <div className="h-4 w-px bg-[#E3D7C5] hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#EFF5FC] border border-[#D0E2F7] text-[#2B4C7E] flex items-center justify-center font-bold shadow-2xs">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-classical font-bold text-[#1F1C18] leading-tight flex items-center gap-2">
                <span>二次函数模拟图像</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#FAF1F0] text-[#A33526] font-sans border border-[#ECCDC7]">
                  初高中数理互动实验
                </span>
              </h1>
            </div>
          </div>
        </div>

        {/* 预设场景下拉与重置按钮 */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 bg-[#FAF3E8] border border-[#E0D0BD] rounded-lg px-2.5 py-1 text-xs text-[#7A6040] font-sans">
            <Sparkles className="w-3.5 h-3.5 text-[#A33526]" />
            <span>典型题型：</span>
            <select
              onChange={(e) => {
                const target = PRESET_SCENARIOS.find((p) => p.id === e.target.value);
                if (target) {
                  setA(target.a);
                  setB(target.b);
                  setC(target.c);
                }
              }}
              defaultValue="vertex-shift"
              className="bg-transparent font-bold text-[#1F1C18] focus:outline-none cursor-pointer"
            >
              {PRESET_SCENARIOS.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.category}] {p.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FCFAF7] hover:bg-[#FAF3E8] border border-[#E0D0BD] text-xs font-sans font-bold text-[#6B5A44] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置</span>
          </button>
        </div>
      </header>

      {/* 主体操作视窗：左侧参数面板 + 中间交互坐标系 + 右侧考点解析 */}
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* 左侧：系数调节与函数表达式控制区 (占据 4 列) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* 表达式展示卡片 */}
          <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 sm:p-5 shadow-xs text-left">
            <div className="flex items-center justify-between mb-3 border-b border-[#F0E8DC] pb-2.5">
              <span className="text-xs font-classical font-bold text-[#8C2E22] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                解析式形态切换
              </span>
              <div className="flex bg-[#FAF3E8] p-0.5 rounded-lg border border-[#E0D0BD] text-xs font-sans">
                <button
                  onClick={() => setFormType('standard')}
                  className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                    formType === 'standard' ? 'bg-[#A33526] text-white shadow-2xs' : 'text-[#7A6040] hover:text-[#1F1C18]'
                  }`}
                >
                  一般式
                </button>
                <button
                  onClick={() => setFormType('vertex')}
                  className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                    formType === 'vertex' ? 'bg-[#A33526] text-white shadow-2xs' : 'text-[#7A6040] hover:text-[#1F1C18]'
                  }`}
                >
                  顶点式
                </button>
                <button
                  onClick={() => setFormType('intercept')}
                  className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                    formType === 'intercept' ? 'bg-[#A33526] text-white shadow-2xs' : 'text-[#7A6040] hover:text-[#1F1C18]'
                  }`}
                >
                  交点式
                </button>
              </div>
            </div>

            {/* 高亮数学公式看板 */}
            <div className="bg-[#F8F3EA] border border-[#E2D4C0] rounded-xl p-3.5 text-center my-2 shadow-inner">
              <div className="text-lg sm:text-xl font-serif font-bold text-[#1F1C18] tracking-wider text-[#A33526]">
                {formType === 'standard' && formulaTexts.standardStr}
                {formType === 'vertex' && formulaTexts.vertexStr}
                {formType === 'intercept' && formulaTexts.interceptStr}
              </div>
              <div className="mt-1 text-[11px] text-[#8C7355] font-sans">
                {formType === 'standard' && 'y = ax² + bx + c'}
                {formType === 'vertex' && 'y = a(x - h)² + k (h = -b/2a, k = (4ac-b²)/4a)'}
                {formType === 'intercept' && 'y = a(x - x₁)(x - x₂) (需 Δ ≥ 0)'}
              </div>
            </div>

            {/* 三大参数滑块 (a, b, c) */}
            <div className="space-y-4 mt-4 text-left">
              
              {/* 参数 a */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="font-bold text-[#1F1C18] flex items-center gap-1">
                    <span className="text-[#A33526] font-serif font-bold text-sm">a</span>
                    <span>(二次项系数，开口方向与扁胖)</span>
                  </span>
                  <span className="font-mono font-bold text-sm px-2 py-0.5 bg-[#FAF3E8] border border-[#E0D0BD] rounded text-[#8C2E22]">
                    {a}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="-4"
                    max="4"
                    step="0.1"
                    value={a}
                    onChange={(e) => {
                      let val = parseFloat(e.target.value);
                      if (val === 0) val = 0.1;
                      setA(Math.round(val * 10) / 10);
                    }}
                    className="flex-1 accent-[#A33526] cursor-pointer"
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={() => setA((prev) => Math.round((prev - 0.1) * 10) / 10 || -0.1)}
                      className="px-1.5 py-0.5 rounded bg-[#FAF3E8] hover:bg-[#F2E5D2] text-xs font-bold"
                    >
                      -
                    </button>
                    <button
                      onClick={() => setA((prev) => Math.round((prev + 0.1) * 10) / 10 || 0.1)}
                      className="px-1.5 py-0.5 rounded bg-[#FAF3E8] hover:bg-[#F2E5D2] text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* 参数 b */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="font-bold text-[#1F1C18] flex items-center gap-1">
                    <span className="text-[#2B4C7E] font-serif font-bold text-sm">b</span>
                    <span>(一次项系数，配合a决定对称轴)</span>
                  </span>
                  <span className="font-mono font-bold text-sm px-2 py-0.5 bg-[#EFF5FC] border border-[#CBDDF5] rounded text-[#2B4C7E]">
                    {b}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="-8"
                    max="8"
                    step="0.5"
                    value={b}
                    onChange={(e) => setB(parseFloat(e.target.value))}
                    className="flex-1 accent-[#2B4C7E] cursor-pointer"
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={() => setB((prev) => Math.round((prev - 0.5) * 10) / 10)}
                      className="px-1.5 py-0.5 rounded bg-[#EFF5FC] hover:bg-[#DDEBFA] text-xs font-bold"
                    >
                      -
                    </button>
                    <button
                      onClick={() => setB((prev) => Math.round((prev + 0.5) * 10) / 10)}
                      className="px-1.5 py-0.5 rounded bg-[#EFF5FC] hover:bg-[#DDEBFA] text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* 参数 c */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="font-bold text-[#1F1C18] flex items-center gap-1">
                    <span className="text-[#8A5A2B] font-serif font-bold text-sm">c</span>
                    <span>(常数项，y轴交点坐标 (0, c))</span>
                  </span>
                  <span className="font-mono font-bold text-sm px-2 py-0.5 bg-[#FAF5EC] border border-[#E8DFC9] rounded text-[#8A5A2B]">
                    {c}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="-8"
                    max="8"
                    step="0.5"
                    value={c}
                    onChange={(e) => setC(parseFloat(e.target.value))}
                    className="flex-1 accent-[#8A5A2B] cursor-pointer"
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={() => setC((prev) => Math.round((prev - 0.5) * 10) / 10)}
                      className="px-1.5 py-0.5 rounded bg-[#FAF5EC] hover:bg-[#F5ECE0] text-xs font-bold"
                    >
                      -
                    </button>
                    <button
                      onClick={() => setC((prev) => Math.round((prev + 0.5) * 10) / 10)}
                      className="px-1.5 py-0.5 rounded bg-[#FAF5EC] hover:bg-[#F5ECE0] text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* 动态参数演变动画播放器 */}
            <div className="mt-5 pt-3.5 border-t border-[#F0E8DC] flex items-center justify-between gap-2 text-xs font-sans">
              <div className="flex items-center gap-1 text-[#7A6040]">
                <span>参数动态演示:</span>
                <select
                  value={animParam}
                  onChange={(e) => setAnimParam(e.target.value as 'a' | 'b' | 'c')}
                  className="bg-[#FAF3E8] border border-[#E0D0BD] rounded px-1.5 py-0.5 font-bold text-[#1F1C18]"
                >
                  <option value="a">系数 a (开口变化)</option>
                  <option value="b">系数 b (左右平移)</option>
                  <option value="c">系数 c (上下升降)</option>
                </select>
              </div>

              <button
                onClick={() => setIsAnimating(!isAnimating)}
                className={`flex items-center gap-1 px-3 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                  isAnimating
                    ? 'bg-[#A33526] text-white shadow-xs'
                    : 'bg-[#FCFAF7] border border-[#E0D0BD] text-[#8C2E22] hover:bg-[#FAF3E8]'
                }`}
              >
                {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isAnimating ? '暂停' : '播放'}</span>
              </button>
            </div>
          </div>

          {/* 辅助图层开关 */}
          <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 shadow-xs text-left">
            <div className="text-xs font-classical font-bold text-[#1F1C18] mb-2.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#8A5A2B]" />
              图层特征显隐
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-sans">
              <label className="flex items-center gap-1.5 cursor-pointer text-[#4A3E31]">
                <input
                  type="checkbox"
                  checked={showVertex}
                  onChange={(e) => setShowVertex(e.target.checked)}
                  className="accent-[#A33526]"
                />
                <span>顶点坐标与标记</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-[#4A3E31]">
                <input
                  type="checkbox"
                  checked={showSymmetryAxis}
                  onChange={(e) => setShowSymmetryAxis(e.target.checked)}
                  className="accent-[#A33526]"
                />
                <span>对称轴 x = -b/2a</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-[#4A3E31]">
                <input
                  type="checkbox"
                  checked={showIntercepts}
                  onChange={(e) => setShowIntercepts(e.target.checked)}
                  className="accent-[#A33526]"
                />
                <span>坐标轴交点</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-[#4A3E31]">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                  className="accent-[#A33526]"
                />
                <span>网格刻度线</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-[#4A3E31]">
                <input
                  type="checkbox"
                  checked={showTranslationOrigin}
                  onChange={(e) => setShowTranslationOrigin(e.target.checked)}
                  className="accent-[#A33526]"
                />
                <span>原点母函数 y=ax²</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-[#4A3E31]">
                <input
                  type="checkbox"
                  checked={showTangent}
                  onChange={(e) => setShowTangent(e.target.checked)}
                  className="accent-[#A33526]"
                />
                <span>鼠标点切线与斜率</span>
              </label>
            </div>
          </div>
        </div>

        {/* 中间：高精度 SVG 动态交互坐标系 (占据 8 列) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {/* 画布容器 */}
          <div className="relative w-full h-[480px] sm:h-[530px] bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl overflow-hidden shadow-sm select-none">
            
            {/* 画布浮动控制按钮 (缩放、居中) */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-[#FCFAF7]/90 backdrop-blur-xs p-1 rounded-xl border border-[#E0D0BD] shadow-xs">
              <button
                onClick={() => setViewScale((s) => Math.min(60, s + 6))}
                title="放大"
                className="p-1.5 rounded-lg hover:bg-[#FAF3E8] text-[#4A3E31] transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewScale((s) => Math.max(16, s - 6))}
                title="缩小"
                className="p-1.5 rounded-lg hover:bg-[#FAF3E8] text-[#4A3E31] transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={handleCenterVertex}
                title="居中顶点"
                className="p-1.5 rounded-lg hover:bg-[#FAF3E8] text-[#8C2E22] transition-colors flex items-center gap-1 text-xs font-bold"
              >
                <Compass className="w-4 h-4" />
                <span className="hidden sm:inline">对焦顶点</span>
              </button>
            </div>

            {/* 鼠标悬浮当前坐标信息提示 */}
            {hoverCoord && (
              <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-[#A33526]/40 shadow-md text-xs font-sans">
                <span className="text-[#8C7355]">当前点: </span>
                <span className="font-mono font-bold text-[#A33526]">
                  ({hoverCoord.x}, {hoverCoord.y})
                </span>
                {tangentData && (
                  <span className="ml-2 pl-2 border-l border-[#E0D0BD] text-[#2B4C7E]">
                    切线斜率 k = {tangentData.slope}
                  </span>
                )}
              </div>
            )}

            {/* SVG 坐标平面 */}
            <svg
              ref={svgRef}
              className="w-full h-full cursor-crosshair"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <defs>
                {/* 箭头标记 */}
                <marker
                  id="axis-arrow"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C7355" />
                </marker>
              </defs>

              {/* 1. 网格与刻度 */}
              {gridElements}

              {/* 2. X轴与Y轴主干线 */}
              {(() => {
                const { x: originX, y: originY } = mathToSvg(0, 0);
                return (
                  <g>
                    {/* X轴 */}
                    <line
                      x1={0}
                      y1={originY}
                      x2={svgSize.width}
                      y2={originY}
                      stroke="#8C7355"
                      strokeWidth="2"
                      markerEnd="url(#axis-arrow)"
                    />
                    <text
                      x={svgSize.width - 16}
                      y={originY - 8}
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="serif"
                      fill="#8C7355"
                    >
                      x
                    </text>

                    {/* Y轴 */}
                    <line
                      x1={originX}
                      y1={svgSize.height}
                      x2={originX}
                      y2={0}
                      stroke="#8C7355"
                      strokeWidth="2"
                      markerEnd="url(#axis-arrow)"
                    />
                    <text
                      x={originX + 10}
                      y={18}
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="serif"
                      fill="#8C7355"
                    >
                      y
                    </text>

                    {/* 原点 O */}
                    <text
                      x={originX - 12}
                      y={originY + 14}
                      fontSize="11"
                      fontFamily="serif"
                      fill="#8C7355"
                      fontWeight="bold"
                    >
                      O
                    </text>
                  </g>
                );
              })()}

              {/* 3. 对称轴 (虚线) */}
              {showSymmetryAxis && (() => {
                const { x: symX } = mathToSvg(mathProps.h, 0);
                return (
                  <g>
                    <line
                      x1={symX}
                      y1={0}
                      x2={symX}
                      y2={svgSize.height}
                      stroke="#2B4C7E"
                      strokeWidth="1.5"
                      strokeDasharray="5,4"
                      opacity="0.75"
                    />
                    <text
                      x={symX + 6}
                      y={30}
                      fontSize="11"
                      fill="#2B4C7E"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      x = {mathProps.h}
                    </text>
                  </g>
                );
              })()}

              {/* 4. 原点母函数 (y = ax²) 对比 */}
              {showTranslationOrigin && originParabolaPathData && (
                <path
                  d={originParabolaPathData}
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                  opacity="0.6"
                />
              )}

              {/* 5. 主二次函数抛物线 */}
              <path
                d={parabolaPathData}
                fill="none"
                stroke="#A33526"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* 6. 切线 (当开启切线并悬停时) */}
              {tangentData && (
                <line
                  x1={tangentData.p1.x}
                  y1={tangentData.p1.y}
                  x2={tangentData.p2.x}
                  y2={tangentData.p2.y}
                  stroke="#0284C7"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
              )}

              {/* 7. 关键特征点标注 (顶点、X交点、Y交点) */}
              {/* 顶点 */}
              {showVertex && (() => {
                const p = mathToSvg(mathProps.h, mathProps.k);
                return (
                  <g>
                    <circle cx={p.x} cy={p.y} r="5" fill="#A33526" stroke="#FFFFFF" strokeWidth="2" />
                    <rect
                      x={p.x + 8}
                      y={p.y - 20}
                      width="100"
                      height="20"
                      rx="4"
                      fill="white"
                      stroke="#A33526"
                      strokeWidth="1"
                      opacity="0.92"
                    />
                    <text
                      x={p.x + 12}
                      y={p.y - 6}
                      fontSize="10"
                      fontWeight="bold"
                      fill="#8C2E22"
                      fontFamily="sans-serif"
                    >
                      顶点 ({mathProps.h}, {mathProps.k})
                    </text>
                  </g>
                );
              })()}

              {/* Y轴交点 (0, c) */}
              {showIntercepts && (() => {
                const p = mathToSvg(0, mathProps.yIntercept);
                return (
                  <g>
                    <circle cx={p.x} cy={p.y} r="4.5" fill="#8A5A2B" stroke="#FFFFFF" strokeWidth="2" />
                    <text
                      x={p.x + 8}
                      y={p.y + 4}
                      fontSize="10"
                      fontWeight="bold"
                      fill="#8A5A2B"
                      fontFamily="sans-serif"
                    >
                      (0, {mathProps.yIntercept})
                    </text>
                  </g>
                );
              })()}

              {/* X轴交点 */}
              {showIntercepts && (
                <g>
                  {mathProps.x1 !== null && (() => {
                    const p = mathToSvg(mathProps.x1, 0);
                    return (
                      <g key="x1-point">
                        <circle cx={p.x} cy={p.y} r="4.5" fill="#2B4C7E" stroke="#FFFFFF" strokeWidth="2" />
                        <text
                          x={p.x}
                          y={p.y + 16}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="bold"
                          fill="#2B4C7E"
                          fontFamily="sans-serif"
                        >
                          ({mathProps.x1}, 0)
                        </text>
                      </g>
                    );
                  })()}
                  {mathProps.x2 !== null && mathProps.x2 !== mathProps.x1 && (() => {
                    const p = mathToSvg(mathProps.x2, 0);
                    return (
                      <g key="x2-point">
                        <circle cx={p.x} cy={p.y} r="4.5" fill="#2B4C7E" stroke="#FFFFFF" strokeWidth="2" />
                        <text
                          x={p.x}
                          y={p.y + 16}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="bold"
                          fill="#2B4C7E"
                          fontFamily="sans-serif"
                        >
                          ({mathProps.x2}, 0)
                        </text>
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* 鼠标指示追踪圆环 */}
              {hoverCoord && (() => {
                const p = mathToSvg(hoverCoord.x, hoverCoord.y);
                return (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="6"
                    fill="none"
                    stroke="#A33526"
                    strokeWidth="2.5"
                    className="animate-pulse"
                  />
                );
              })()}
            </svg>
          </div>

          {/* 底部考点属性详表：严谨规整，直观清晰 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-left">
            
            {/* 1. 开口与极值 */}
            <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-xl p-3 shadow-2xs">
              <div className="text-xs text-[#8C7355] font-classical font-bold mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A33526]" />
                开口与最值
              </div>
              <div className="text-sm font-bold text-[#1F1C18]">
                {mathProps.isOpenUp ? '开口向上 (a > 0)' : '开口向下 (a < 0)'}
              </div>
              <div className="text-xs text-[#7A6040] mt-1">
                当 x = {mathProps.h} 时取得{mathProps.isOpenUp ? '最小值' : '最大值'}{' '}
                <span className="font-bold text-[#A33526]">{mathProps.k}</span>
              </div>
            </div>

            {/* 2. 对称轴与顶点 */}
            <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-xl p-3 shadow-2xs">
              <div className="text-xs text-[#8C7355] font-classical font-bold mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2B4C7E]" />
                对称轴与顶点
              </div>
              <div className="text-sm font-bold text-[#1F1C18]">
                对称轴: x = {mathProps.h}
              </div>
              <div className="text-xs text-[#7A6040] mt-1">
                顶点坐标:{' '}
                <span className="font-mono font-bold text-[#2B4C7E]">
                  ({mathProps.h}, {mathProps.k})
                </span>
              </div>
            </div>

            {/* 3. 判别式与交点 */}
            <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-xl p-3 shadow-2xs">
              <div className="text-xs text-[#8C7355] font-classical font-bold mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8A5A2B]" />
                根与判别式 Δ
              </div>
              <div className="text-sm font-bold text-[#1F1C18]">
                Δ = {mathProps.delta}{' '}
                <span className="text-xs font-normal">
                  ({mathProps.delta > 0 ? '2个交点' : mathProps.delta === 0 ? '1个相切点' : '无交点'})
                </span>
              </div>
              <div className="text-xs text-[#7A6040] mt-1 truncate">
                {mathProps.x1 !== null && mathProps.x2 !== null
                  ? `x₁=${mathProps.x1}, x₂=${mathProps.x2}`
                  : '图象与 x 轴无交点'}
              </div>
            </div>

            {/* 4. 单调增减区间 */}
            <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-xl p-3 shadow-2xs">
              <div className="text-xs text-[#8C7355] font-classical font-bold mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                增减性单调区间
              </div>
              <div className="text-xs text-[#1F1C18] font-bold">
                {mathProps.isOpenUp ? (
                  <>
                    x &lt; {mathProps.h}: 随 x 增大而减小
                    <br />
                    x &gt; {mathProps.h}: 随 x 增大而增大
                  </>
                ) : (
                  <>
                    x &lt; {mathProps.h}: 随 x 增大而增大
                    <br />
                    x &gt; {mathProps.h}: 随 x 增大而减小
                  </>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
