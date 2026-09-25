import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Play,
  Pause,
  Sliders,
  Move,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Target,
  HelpCircle,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

interface QuadraticProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

type MainTab = 'basic' | 'interval';
type FormType = 'standard' | 'vertex' | 'intercept';
type IntervalProblemType = 'fixed' | 'moving_axis' | 'moving_interval';

// 辅助数值截断函数：严格保留最多 2 位小数
const to2 = (val: number): number => Math.round(val * 100) / 100;

export const QuadraticFunctionVisualizer: React.FC<QuadraticProps> = ({
  onBack,
  deviceMode = 'desktop',
}) => {
  // 顶部只保留两个简洁核心选项：'basic' (基础) | 'interval' (区间问题)
  const [mainTab, setMainTab] = useState<MainTab>('interval');

  // ==========================================
  // 【模块一：基础函数探究状态】
  // ==========================================
  const [formType, setFormType] = useState<FormType>('standard');
  const [expAStr, setExpAStr] = useState<string>('1');
  const [expBStr, setExpBStr] = useState<string>('-4');
  const [expCStr, setExpCStr] = useState<string>('3');

  const basicA = useMemo(() => {
    const val = parseFloat(expAStr);
    return isNaN(val) || val === 0 ? 0.001 : val;
  }, [expAStr]);

  const basicB = useMemo(() => {
    const val = parseFloat(expBStr);
    return isNaN(val) ? 0 : val;
  }, [expBStr]);

  const basicC = useMemo(() => {
    const val = parseFloat(expCStr);
    return isNaN(val) ? 0 : val;
  }, [expCStr]);

  // 基础探究开关与视窗
  const [showVertex, setShowVertex] = useState<boolean>(true);
  const [showSymmetryAxis, setShowSymmetryAxis] = useState<boolean>(true);
  const [showIntercepts, setShowIntercepts] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(true);

  const [basicScale, setBasicScale] = useState<number>(34);
  const [basicOffset, setBasicOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [basicProbe, setBasicProbe] = useState<{
    x: number;
    y: number;
    name?: string;
    desc?: string;
  } | null>(null);

  const basicSvgRef = useRef<SVGSVGElement>(null);
  const [basicSvgSize, setBasicSvgSize] = useState<{ width: number; height: number }>({ width: 680, height: 480 });

  useEffect(() => {
    const updateSize = () => {
      if (basicSvgRef.current) {
        const rect = basicSvgRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setBasicSvgSize({ width: rect.width, height: rect.height });
        }
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [mainTab]);

  // 基础性质计算
  const basicProps = useMemo(() => {
    const aVal = basicA === 0 ? 0.0001 : basicA;
    const delta = basicB * basicB - 4 * aVal * basicC;
    const h = -basicB / (2 * aVal);
    const k = (4 * aVal * basicC - basicB * basicB) / (4 * aVal);

    let x1: number | null = null;
    let x2: number | null = null;
    if (delta > 0) {
      const sqrtDelta = Math.sqrt(delta);
      x1 = (-basicB - sqrtDelta) / (2 * aVal);
      x2 = (-basicB + sqrtDelta) / (2 * aVal);
      if (x1 > x2) {
        const t = x1;
        x1 = x2;
        x2 = t;
      }
    } else if (Math.abs(delta) < 0.00001) {
      x1 = -basicB / (2 * aVal);
      x2 = x1;
    }

    return {
      a: to2(aVal),
      b: to2(basicB),
      c: to2(basicC),
      delta: to2(delta),
      h: to2(h),
      k: to2(k),
      isOpenUp: aVal > 0,
      x1: x1 !== null ? to2(x1) : null,
      x2: x2 !== null ? to2(x2) : null,
      yIntercept: to2(basicC),
    };
  }, [basicA, basicB, basicC]);

  const basicMathToSvg = useCallback(
    (mx: number, my: number) => {
      const centerX = basicSvgSize.width / 2 + basicOffset.x;
      const centerY = basicSvgSize.height / 2 + basicOffset.y;
      return {
        x: centerX + mx * basicScale,
        y: centerY - my * basicScale,
      };
    },
    [basicSvgSize, basicOffset, basicScale]
  );

  const basicSvgToMath = useCallback(
    (sx: number, sy: number) => {
      const centerX = basicSvgSize.width / 2 + basicOffset.x;
      const centerY = basicSvgSize.height / 2 + basicOffset.y;
      return {
        x: (sx - centerX) / basicScale,
        y: (centerY - sy) / basicScale,
      };
    },
    [basicSvgSize, basicOffset, basicScale]
  );

  // ==========================================
  // 【模块二：区间最值独立专属工具】
  // ==========================================
  const [intervalType, setIntervalType] = useState<IntervalProblemType>('fixed');

  // 参数允许输入正负数、负号与小数
  const [intAStr, setIntAStr] = useState<string>('1');
  const [intBStr, setIntBStr] = useState<string>('-4');
  const [intCStr, setIntCStr] = useState<string>('3');
  const [intMStr, setIntMStr] = useState<string>('-1');
  const [intNStr, setIntNStr] = useState<string>('4');

  // 解析输入数值
  const parsedIntA = useMemo(() => {
    const val = parseFloat(intAStr);
    return isNaN(val) || val === 0 ? 1 : val;
  }, [intAStr]);

  const parsedIntB = useMemo(() => {
    const val = parseFloat(intBStr);
    return isNaN(val) ? 0 : val;
  }, [intBStr]);

  const parsedIntC = useMemo(() => {
    const val = parseFloat(intCStr);
    return isNaN(val) ? 0 : val;
  }, [intCStr]);

  const parsedM = useMemo(() => {
    const val = parseFloat(intMStr);
    return isNaN(val) ? -1 : val;
  }, [intMStr]);

  const parsedN = useMemo(() => {
    const val = parseFloat(intNStr);
    return isNaN(val) ? 4 : val;
  }, [intNStr]);

  const m = Math.min(parsedM, parsedN);
  const n = Math.max(parsedM, parsedN);

  // 专属区间动点 P 在 [m, n] 内的运动进度 (0 到 1)
  const [pointProgress, setPointProgress] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const animFrameRef = useRef<number | null>(null);
  const pointDirRef = useRef<number>(1);

  // 动态题型（动轴/动区间）演播
  const dynTProgressRef = useRef<number>(0);

  const intervalSvgRef = useRef<SVGSVGElement>(null);
  const [intervalSvgSize, setIntervalSvgSize] = useState<{ width: number; height: number }>({ width: 680, height: 420 });

  useEffect(() => {
    const updateSize = () => {
      if (intervalSvgRef.current) {
        const rect = intervalSvgRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setIntervalSvgSize({ width: rect.width, height: rect.height });
        }
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [mainTab]);

  // 专属区间动图主动画循环：专注于区间内部的点和参数动态演变
  useEffect(() => {
    if (!isPlaying || mainTab !== 'interval') {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // 1. 动点 P 在 [m, n] 内来回扫描
      setPointProgress((prev) => {
        let next = prev + dt * 0.35 * speed * pointDirRef.current;
        if (next >= 1) {
          pointDirRef.current = -1;
          next = 1;
        } else if (next <= 0) {
          pointDirRef.current = 1;
          next = 0;
        }
        return next;
      });

      // 2. 动轴或动区间的演变
      if (intervalType === 'moving_axis') {
        dynTProgressRef.current = (dynTProgressRef.current + dt * 0.2 * speed) % 1;
        const pingPong = dynTProgressRef.current < 0.5 ? dynTProgressRef.current * 2 : 2 - dynTProgressRef.current * 2;
        const currentAxisT = to2(-2 + pingPong * 7); // 轴在 [-2, 5] 变动
        const newB = to2(-2 * parsedIntA * currentAxisT);
        setIntBStr(newB.toString());
      } else if (intervalType === 'moving_interval') {
        dynTProgressRef.current = (dynTProgressRef.current + dt * 0.2 * speed) % 1;
        const pingPong = dynTProgressRef.current < 0.5 ? dynTProgressRef.current * 2 : 2 - dynTProgressRef.current * 2;
        const currentM = to2(-4 + pingPong * 6);
        const currentN = to2(currentM + 3);
        setIntMStr(currentM.toString());
        setIntNStr(currentN.toString());
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, speed, mainTab, intervalType, parsedIntA]);

  // 区间最值核心数学数据与分析
  const intervalAnalysis = useMemo(() => {
    const aVal = parsedIntA;
    const bVal = parsedIntB;
    const cVal = parsedIntC;

    const h = to2(-bVal / (2 * aVal));
    const k = to2((4 * aVal * cVal - bVal * bVal) / (4 * aVal));
    const fM = to2(aVal * m * m + bVal * m + cVal);
    const fN = to2(aVal * n * n + bVal * n + cVal);

    const isOpenUp = aVal > 0;
    const isVertexIn = h >= m && h <= n;

    // 当前区间内的动点 P(x, y)
    const curX = to2(m + pointProgress * (n - m));
    const curY = to2(aVal * curX * curX + bVal * curX + cVal);

    let maxY = fM;
    let maxAt = `x = ${m}`;
    let minY = fM;
    let minAt = `x = ${m}`;

    if (isOpenUp) {
      if (isVertexIn) {
        minY = k;
        minAt = `顶点 x = ${h}`;
        if (fM >= fN) {
          maxY = fM;
          maxAt = `端点 x = ${m}`;
        } else {
          maxY = fN;
          maxAt = `端点 x = ${n}`;
        }
      } else if (h < m) {
        minY = fM;
        minAt = `左端点 x = ${m}`;
        maxY = fN;
        maxAt = `右端点 x = ${n}`;
      } else {
        minY = fN;
        minAt = `右端点 x = ${n}`;
        maxY = fM;
        maxAt = `左端点 x = ${m}`;
      }
    } else {
      if (isVertexIn) {
        maxY = k;
        maxAt = `顶点 x = ${h}`;
        if (fM <= fN) {
          minY = fM;
          minAt = `端点 x = ${m}`;
        } else {
          minY = fN;
          minAt = `端点 x = ${n}`;
        }
      } else if (h < m) {
        maxY = fM;
        maxAt = `左端点 x = ${m}`;
        minY = fN;
        minAt = `右端点 x = ${n}`;
      } else {
        maxY = fN;
        maxAt = `右端点 x = ${n}`;
        minY = fM;
        minAt = `左端点 x = ${m}`;
      }
    }

    return {
      a: aVal,
      b: bVal,
      c: cVal,
      m,
      n,
      h,
      k,
      fM,
      fN,
      curX,
      curY,
      isOpenUp,
      isVertexIn,
      maxY: to2(maxY),
      maxAt,
      minY: to2(minY),
      minAt,
    };
  }, [parsedIntA, parsedIntB, parsedIntC, m, n, pointProgress]);

  // 专属区间坐标自适应映射（让区间段居中自适应展示，消除四周杂乱）
  const intervalCoord = useMemo(() => {
    const { h, minY, maxY, fM, fN, k } = intervalAnalysis;
    const allX = [m, n, h, 0];
    const allY = [minY, maxY, fM, fN, k, 0];

    const mathMinX = Math.min(...allX) - 1.8;
    const mathMaxX = Math.max(...allX) + 1.8;
    const mathMinY = Math.min(...allY) - 1.8;
    const mathMaxY = Math.max(...allY) + 1.8;

    const spanX = Math.max(4, mathMaxX - mathMinX);
    const spanY = Math.max(4, mathMaxY - mathMinY);

    const pad = 40;
    const availW = Math.max(260, intervalSvgSize.width - pad * 2);
    const availH = Math.max(220, intervalSvgSize.height - pad * 2);

    const scale = Math.min(availW / spanX, availH / spanY, 55);

    const centerX = (mathMinX + mathMaxX) / 2;
    const centerY = (mathMinY + mathMaxY) / 2;

    const originSvgX = intervalSvgSize.width / 2 - centerX * scale;
    const originSvgY = intervalSvgSize.height / 2 + centerY * scale;

    const toSvg = (mx: number, my: number) => ({
      x: originSvgX + mx * scale,
      y: originSvgY - my * scale,
    });

    return {
      toSvg,
      scale,
      minX: Math.floor(mathMinX),
      maxX: Math.ceil(mathMaxX),
      minY: Math.floor(mathMinY),
      maxY: Math.ceil(mathMaxY),
    };
  }, [intervalAnalysis, m, n, intervalSvgSize]);

  // 专属区间抛物线 Path：仅区间内实线高亮 + 全景极淡虚线
  const intervalPaths = useMemo(() => {
    const { toSvg, minX, maxX } = intervalCoord;
    const { a: aVal, b: bVal, c: cVal } = intervalAnalysis;

    // 1. 全局背景极淡虚线
    const fullPoints: string[] = [];
    for (let x = minX - 2; x <= maxX + 2; x += 0.08) {
      const y = aVal * x * x + bVal * x + cVal;
      const pt = toSvg(x, y);
      fullPoints.push(`${fullPoints.length === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    }

    // 2. 选定区间 [m, n] 内的实体抛物线
    const intPoints: string[] = [];
    const step = Math.max(0.02, (n - m) / 70);
    for (let x = m; x <= n; x += step) {
      const y = aVal * x * x + bVal * x + cVal;
      const pt = toSvg(x, y);
      intPoints.push(`${intPoints.length === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    }
    const endPt = toSvg(n, aVal * n * n + bVal * n + cVal);
    intPoints.push(`L ${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}`);

    // 3. 区间阴影区域
    const areaPoints = [...intPoints];
    const br = toSvg(n, 0);
    const bl = toSvg(m, 0);
    areaPoints.push(`L ${br.x.toFixed(1)} ${br.y.toFixed(1)}`);
    areaPoints.push(`L ${bl.x.toFixed(1)} ${bl.y.toFixed(1)}`);
    areaPoints.push('Z');

    return {
      fullPath: fullPoints.join(' '),
      intervalPath: intPoints.join(' '),
      areaPath: areaPoints.join(' '),
    };
  }, [intervalCoord, intervalAnalysis, m, n]);

  return (
    <div className="w-full flex-1 flex flex-col bg-[#FAF7F0] text-[#2C2825]">
      {/* 顶部主导航栏 */}
      <header className="w-full bg-[#FCFAF7] border-b border-[#E8DFC9] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 shadow-2xs shrink-0">
        <div className={`flex items-center gap-3 ${deviceMode === 'mobile' ? 'pl-11 sm:pl-0' : ''}`}>
          {deviceMode !== 'mobile' && (
            <>
              <button
                onClick={onBack}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF3E8] hover:bg-[#F2E5D2] border border-[#E0D0BD] text-[#8C2E22] font-classical font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回学习工具箱</span>
              </button>

              <div className="h-4 w-px bg-[#E3D7C5]" />
            </>
          )}

          {/* 顶栏两个纯粹标签页：基础 | 区间问题 */}
          <div className="flex bg-[#F2EADB] p-1 rounded-xl border border-[#DECBB4]">
            <button
              onClick={() => setMainTab('basic')}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold font-classical transition-all cursor-pointer ${
                mainTab === 'basic'
                  ? 'bg-[#2B4C7E] text-white shadow-xs'
                  : 'text-[#68533C] hover:text-[#1F1C18] hover:bg-[#EBE0CD]'
              }`}
            >
              基础
            </button>

            <button
              onClick={() => setMainTab('interval')}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold font-classical transition-all cursor-pointer ${
                mainTab === 'interval'
                  ? 'bg-[#8C2E22] text-white shadow-xs'
                  : 'text-[#68533C] hover:text-[#1F1C18] hover:bg-[#EBE0CD]'
              }`}
            >
              区间问题
            </button>
          </div>
        </div>

        {/* 简洁状态指示 */}
        <div className="text-xs text-[#8C765C] font-mono hidden sm:block">
          {mainTab === 'interval' ? `区间 [${m}, ${n}] 最值分析` : `y = ax² + bx + c 基础探究`}
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 视图一：【区间问题】完全独立抽离的专属工具卡片 */}
      {/* ========================================================================= */}
      {mainTab === 'interval' && (
        <div className="flex-1 w-full px-3 sm:px-6 py-4 flex flex-col gap-4 overflow-y-auto classical-scroll-y">
          {/* 上部：独立题型卡片与直接数值输入 */}
          <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 shadow-xs">
            {/* 题型三档切换（简洁无冗余文字） */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E8DC] pb-3 mb-3">
              <span className="font-classical font-bold text-sm sm:text-base text-[#1F1C18]">
                区间最值问题探究
              </span>

              <div className="flex bg-[#FAF3E8] p-1 rounded-xl border border-[#E0D0BD] text-xs font-sans">
                <button
                  onClick={() => setIntervalType('fixed')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    intervalType === 'fixed'
                      ? 'bg-[#8C2E22] text-white shadow-2xs'
                      : 'text-[#7A6040] hover:text-[#1F1C18]'
                  }`}
                >
                  定轴定区间
                </button>
                <button
                  onClick={() => setIntervalType('moving_axis')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    intervalType === 'moving_axis'
                      ? 'bg-[#8C2E22] text-white shadow-2xs'
                      : 'text-[#7A6040] hover:text-[#1F1C18]'
                  }`}
                >
                  动轴定区间
                </button>
                <button
                  onClick={() => setIntervalType('moving_interval')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    intervalType === 'moving_interval'
                      ? 'bg-[#8C2E22] text-white shadow-2xs'
                      : 'text-[#7A6040] hover:text-[#1F1C18]'
                  }`}
                >
                  定轴动区间
                </button>
              </div>
            </div>

            {/* 参数输入网格：2列并排，加 min-w-0 绝不撑爆屏幕 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs font-sans w-full min-w-0 overflow-hidden">
              {/* 二次项系数 a */}
              <div className="p-2 sm:p-2.5 rounded-xl bg-[#FAF1F0] border border-[#ECCDC7] space-y-1 min-w-0">
                <div className="font-bold text-[#8C2E22] truncate text-[11px] sm:text-xs">二次项 a</div>
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#8C2E22] shrink-0">a=</span>
                  <input
                    type="text"
                    value={intAStr}
                    onChange={(e) => setIntAStr(e.target.value)}
                    placeholder="1"
                    className="w-0 flex-1 min-w-0 px-1.5 py-1 font-mono font-bold text-xs bg-white border border-[#ECCDC7] rounded text-[#8C2E22] focus:outline-none focus:ring-1 focus:ring-[#8C2E22]"
                  />
                  <button
                    onClick={() => setIntAStr((prev) => (parseFloat(prev) * -1 || -1).toString())}
                    className="px-1 py-1 rounded bg-white hover:bg-[#FAF3E8] border border-[#ECCDC7] text-[10px] font-bold text-[#8C2E22] shrink-0"
                    title="切换正负号"
                  >
                    ±
                  </button>
                </div>
              </div>

              {/* 一次项系数 b */}
              <div className="p-2 sm:p-2.5 rounded-xl bg-[#EFF5FC] border border-[#CBDDF5] space-y-1 min-w-0">
                <div className="font-bold text-[#2B4C7E] truncate text-[11px] sm:text-xs">一次项 b</div>
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#2B4C7E] shrink-0">b=</span>
                  <input
                    type="text"
                    value={intBStr}
                    onChange={(e) => setIntBStr(e.target.value)}
                    placeholder="-4"
                    disabled={intervalType === 'moving_axis' && isPlaying}
                    className="w-0 flex-1 min-w-0 px-1.5 py-1 font-mono font-bold text-xs bg-white border border-[#CBDDF5] rounded text-[#2B4C7E] focus:outline-none focus:ring-1 focus:ring-[#2B4C7E] disabled:bg-gray-100"
                  />
                  <button
                    onClick={() => setIntBStr((prev) => (parseFloat(prev) * -1 || -1).toString())}
                    className="px-1 py-1 rounded bg-white hover:bg-[#EFF5FC] border border-[#CBDDF5] text-[10px] font-bold text-[#2B4C7E] shrink-0"
                    title="切换正负号"
                  >
                    ±
                  </button>
                </div>
              </div>

              {/* 常数项 c */}
              <div className="p-2 sm:p-2.5 rounded-xl bg-[#FAF5EC] border border-[#E8DFC9] space-y-1 min-w-0">
                <div className="font-bold text-[#8A5A2B] truncate text-[11px] sm:text-xs">常数项 c</div>
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#8A5A2B] shrink-0">c=</span>
                  <input
                    type="text"
                    value={intCStr}
                    onChange={(e) => setIntCStr(e.target.value)}
                    placeholder="3"
                    className="w-0 flex-1 min-w-0 px-1.5 py-1 font-mono font-bold text-xs bg-white border border-[#E8DFC9] rounded text-[#8A5A2B] focus:outline-none focus:ring-1 focus:ring-[#8A5A2B]"
                  />
                  <button
                    onClick={() => setIntCStr((prev) => (parseFloat(prev) * -1 || -1).toString())}
                    className="px-1 py-1 rounded bg-white hover:bg-[#FAF5EC] border border-[#E8DFC9] text-[10px] font-bold text-[#8A5A2B] shrink-0"
                    title="切换正负号"
                  >
                    ±
                  </button>
                </div>
              </div>

              {/* 区间左端点 m */}
              <div className="p-2 sm:p-2.5 rounded-xl bg-[#FEF3C7]/40 border border-[#FDE68A] space-y-1 min-w-0">
                <div className="font-bold text-[#B45309] truncate text-[11px] sm:text-xs">左端点 m</div>
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#B45309] shrink-0">m=</span>
                  <input
                    type="text"
                    value={intMStr}
                    onChange={(e) => setIntMStr(e.target.value)}
                    placeholder="-1"
                    disabled={intervalType === 'moving_interval' && isPlaying}
                    className="w-0 flex-1 min-w-0 px-1.5 py-1 font-mono font-bold text-xs bg-white border border-[#FDE68A] rounded text-[#B45309] focus:outline-none focus:ring-1 focus:ring-[#B45309] disabled:bg-gray-100"
                  />
                  <button
                    onClick={() => setIntMStr((prev) => (parseFloat(prev) * -1 || -1).toString())}
                    className="px-1 py-1 rounded bg-white hover:bg-[#FEF3C7] border border-[#FDE68A] text-[10px] font-bold text-[#B45309] shrink-0"
                    title="切换正负号"
                  >
                    ±
                  </button>
                </div>
              </div>

              {/* 区间右端点 n */}
              <div className="p-2 sm:p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1 min-w-0 col-span-2 sm:col-span-1">
                <div className="font-bold text-[#047857] truncate text-[11px] sm:text-xs">右端点 n</div>
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#047857] shrink-0">n=</span>
                  <input
                    type="text"
                    value={intNStr}
                    onChange={(e) => setIntNStr(e.target.value)}
                    placeholder="4"
                    disabled={intervalType === 'moving_interval' && isPlaying}
                    className="w-0 flex-1 min-w-0 px-1.5 py-1 font-mono font-bold text-xs bg-white border border-[#A7F3D0] rounded text-[#047857] focus:outline-none focus:ring-1 focus:ring-[#047857] disabled:bg-gray-100"
                  />
                  <button
                    onClick={() => setIntNStr((prev) => (parseFloat(prev) * -1 || -1).toString())}
                    className="px-1 py-1 rounded bg-white hover:bg-[#ECFDF5] border border-[#A7F3D0] text-[10px] font-bold text-[#047857] shrink-0"
                    title="切换正负号"
                  >
                    ±
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 下部左右并排布局：左侧 65% 专属区间独立动图画布 | 右侧 35% 结论卡片 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
            {/* 左侧：专属区间动图独立视窗 (占据 8 列) */}
            <div className="lg:col-span-8 bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 shadow-xs flex flex-col min-h-[420px]">
              {/* 画布顶部状态与播放控制 */}
              <div className="flex items-center justify-between gap-2 border-b border-[#F0E8DC] pb-2 mb-2">
                <span className="font-classical font-bold text-xs sm:text-sm text-[#1F1C18]">
                  区间内点与函数值动态演变
                </span>

                <div className="flex items-center gap-2 text-xs">
                  <div className="flex items-center gap-1 text-[#7A6040]">
                    <span>速度:</span>
                    <button
                      onClick={() => setSpeed(0.5)}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        speed === 0.5 ? 'bg-[#8C2E22] text-white' : 'bg-[#FAF3E8] text-[#7A6040]'
                      }`}
                    >
                      慢
                    </button>
                    <button
                      onClick={() => setSpeed(1)}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        speed === 1 ? 'bg-[#8C2E22] text-white' : 'bg-[#FAF3E8] text-[#7A6040]'
                      }`}
                    >
                      中
                    </button>
                    <button
                      onClick={() => setSpeed(2)}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        speed === 2 ? 'bg-[#8C2E22] text-white' : 'bg-[#FAF3E8] text-[#7A6040]'
                      }`}
                    >
                      快
                    </button>
                  </div>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FAF1F0] hover:bg-[#F5E2E0] border border-[#ECCDC7] text-[#8C2E22] font-bold text-xs cursor-pointer shadow-2xs"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? '暂停' : '播放'}</span>
                  </button>
                </div>
              </div>

              {/* 核心 SVG 专属区间动动画布（纯净、无冗余图例、无遮挡红线） */}
              <div className="flex-1 w-full relative bg-[#FAF6EE] rounded-xl border border-[#E5DAC6] overflow-hidden">
                <svg
                  ref={intervalSvgRef}
                  className="w-full h-full select-none"
                  style={{ minHeight: '360px' }}
                >
                  <defs>
                    <linearGradient id="cleanAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#8C2E22" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#8C2E22" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* 1. 坐标轴与网格 */}
                  {(() => {
                    const { toSvg, minX, maxX, minY, maxY } = intervalCoord;
                    const lines: React.ReactNode[] = [];
                    const labels: React.ReactNode[] = [];

                    for (let x = minX; x <= maxX; x++) {
                      const p1 = toSvg(x, minY);
                      const isAxis = x === 0;
                      lines.push(
                        <line
                          key={`ivx-${x}`}
                          x1={p1.x}
                          y1={0}
                          x2={p1.x}
                          y2={intervalSvgSize.height}
                          stroke={isAxis ? '#635342' : '#E8DFC9'}
                          strokeWidth={isAxis ? 1.5 : 0.8}
                          strokeDasharray={isAxis ? undefined : '2,2'}
                        />
                      );
                      if (x !== 0 && x % 2 === 0) {
                        const originY = toSvg(0, 0).y;
                        labels.push(
                          <text
                            key={`ixl-${x}`}
                            x={p1.x}
                            y={Math.max(14, Math.min(intervalSvgSize.height - 6, originY + 14))}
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

                    for (let y = minY; y <= maxY; y++) {
                      const p1 = toSvg(minX, y);
                      const isAxis = y === 0;
                      lines.push(
                        <line
                          key={`ihy-${y}`}
                          x1={0}
                          y1={p1.y}
                          x2={intervalSvgSize.width}
                          y2={p1.y}
                          stroke={isAxis ? '#635342' : '#E8DFC9'}
                          strokeWidth={isAxis ? 1.5 : 0.8}
                          strokeDasharray={isAxis ? undefined : '2,2'}
                        />
                      );
                      if (y !== 0 && y % 2 === 0) {
                        const originX = toSvg(0, 0).x;
                        labels.push(
                          <text
                            key={`iyl-${y}`}
                            x={Math.max(16, Math.min(intervalSvgSize.width - 6, originX - 6))}
                            y={p1.y + 3}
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
                  })()}

                  {/* 2. 区间阴影区域 */}
                  <path d={intervalPaths.areaPath} fill="url(#cleanAreaGrad)" />

                  {/* 3. 背景全局抛物线（淡灰色极细虚线） */}
                  <path
                    d={intervalPaths.fullPath}
                    fill="none"
                    stroke="#D4C4AE"
                    strokeWidth="1.2"
                    strokeDasharray="4,4"
                    opacity="0.5"
                  />

                  {/* 4. 选定区间 [m, n] 内的实体高亮抛物线 */}
                  <path
                    d={intervalPaths.intervalPath}
                    fill="none"
                    stroke="#8C2E22"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* 5. 对称轴垂直线 */}
                  {(() => {
                    const { toSvg } = intervalCoord;
                    const { h } = intervalAnalysis;
                    const topSvg = toSvg(h, intervalCoord.maxY);

                    return (
                      <g>
                        <line
                          x1={topSvg.x}
                          y1={0}
                          x2={topSvg.x}
                          y2={intervalSvgSize.height}
                          stroke="#2B4C7E"
                          strokeWidth="1.5"
                          strokeDasharray="4,3"
                        />
                        <text
                          x={topSvg.x}
                          y={16}
                          textAnchor="middle"
                          fontSize="10"
                          fill="#2B4C7E"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          对称轴 x = {h}
                        </text>
                      </g>
                    );
                  })()}

                  {/* 6. 区间端点与垂直虚线 */}
                  {(() => {
                    const { toSvg } = intervalCoord;
                    const { fM, fN } = intervalAnalysis;
                    const mPt = toSvg(m, fM);
                    const nPt = toSvg(n, fN);

                    return (
                      <g>
                        {/* 左端点 */}
                        <line
                          x1={mPt.x}
                          y1={0}
                          x2={mPt.x}
                          y2={intervalSvgSize.height}
                          stroke="#B45309"
                          strokeWidth="1"
                          strokeDasharray="3,3"
                        />
                        <circle cx={mPt.x} cy={mPt.y} r="5" fill="#B45309" stroke="#FFF" strokeWidth="2" />
                        <text
                          x={mPt.x}
                          y={mPt.y - 8}
                          textAnchor="middle"
                          fontSize="11"
                          fill="#B45309"
                          fontWeight="bold"
                        >
                          ({m}, {fM})
                        </text>

                        {/* 右端点 */}
                        <line
                          x1={nPt.x}
                          y1={0}
                          x2={nPt.x}
                          y2={intervalSvgSize.height}
                          stroke="#047857"
                          strokeWidth="1"
                          strokeDasharray="3,3"
                        />
                        <circle cx={nPt.x} cy={nPt.y} r="5" fill="#047857" stroke="#FFF" strokeWidth="2" />
                        <text
                          x={nPt.x}
                          y={nPt.y - 8}
                          textAnchor="middle"
                          fontSize="11"
                          fill="#047857"
                          fontWeight="bold"
                        >
                          ({n}, {fN})
                        </text>
                      </g>
                    );
                  })()}

                  {/* 7. 顶点（若在区间内则突出标示） */}
                  {intervalAnalysis.isVertexIn && (() => {
                    const { toSvg } = intervalCoord;
                    const { h, k, isOpenUp } = intervalAnalysis;
                    const vPt = toSvg(h, k);
                    return (
                      <g>
                        <circle cx={vPt.x} cy={vPt.y} r="5.5" fill="#8C2E22" stroke="#FFF" strokeWidth="2" />
                        <text
                          x={vPt.x}
                          y={isOpenUp ? vPt.y + 14 : vPt.y - 8}
                          textAnchor="middle"
                          fontSize="11"
                          fill="#8C2E22"
                          fontWeight="bold"
                        >
                          顶点 ({h}, {k})
                        </text>
                      </g>
                    );
                  })()}

                  {/* 8. 专属区间动态扫描点 P(x, y) */}
                  {(() => {
                    const { toSvg } = intervalCoord;
                    const { curX, curY } = intervalAnalysis;
                    const pSvg = toSvg(curX, curY);
                    const xProj = toSvg(curX, 0);
                    const yProj = toSvg(0, curY);

                    return (
                      <g>
                        {/* 到坐标轴的轻量投射虚线 */}
                        <line
                          x1={pSvg.x}
                          y1={pSvg.y}
                          x2={xProj.x}
                          y2={xProj.y}
                          stroke="#8C2E22"
                          strokeWidth="1"
                          strokeDasharray="2,2"
                        />
                        <line
                          x1={pSvg.x}
                          y1={pSvg.y}
                          x2={yProj.x}
                          y2={yProj.y}
                          stroke="#2B4C7E"
                          strokeWidth="1"
                          strokeDasharray="2,2"
                        />

                        {/* 动点 P 核心圆点 */}
                        <circle cx={pSvg.x} cy={pSvg.y} r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />

                        {/* 动点坐标悬浮标签 */}
                        <g transform={`translate(${pSvg.x}, ${pSvg.y - 12})`}>
                          <rect
                            x="-44"
                            y="-16"
                            width="88"
                            height="18"
                            rx="4"
                            fill="#1F1C18"
                            opacity="0.85"
                          />
                          <text
                            x="0"
                            y="-4"
                            textAnchor="middle"
                            fontSize="10"
                            fill="#FFFFFF"
                            fontFamily="monospace"
                            fontWeight="bold"
                          >
                            P({curX}, {curY})
                          </text>
                        </g>
                      </g>
                    );
                  })()}
                </svg>
              </div>
            </div>

            {/* 右侧：精炼求解结论看板 (占据 4 列，清爽专注) */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="bg-[#FAF1F0] border-2 border-[#ECCDC7] rounded-2xl p-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#ECCDC7] pb-2 mb-3">
                  <span className="font-classical font-bold text-xs sm:text-sm text-[#8C2E22]">
                    区间 [{m}, {n}] 求解结论
                  </span>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white text-[#8C2E22] border border-[#ECCDC7]">
                    值域 [{intervalAnalysis.minY}, {intervalAnalysis.maxY}]
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 my-2">
                  <div className="p-2.5 rounded-xl bg-white border border-[#ECCDC7] space-y-0.5">
                    <div className="text-[11px] font-bold text-[#047857]">最大值 y_max</div>
                    <div className="text-base sm:text-lg font-mono font-bold text-[#047857]">
                      {intervalAnalysis.maxY}
                    </div>
                    <div className="text-[10px] text-[#557A68]">在 {intervalAnalysis.maxAt} 取到</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white border border-[#ECCDC7] space-y-0.5">
                    <div className="text-[11px] font-bold text-[#8C2E22]">最小值 y_min</div>
                    <div className="text-base sm:text-lg font-mono font-bold text-[#8C2E22]">
                      {intervalAnalysis.minY}
                    </div>
                    <div className="text-[10px] text-[#7A5852]">在 {intervalAnalysis.minAt} 取到</div>
                  </div>
                </div>
              </div>

              {/* 核心判断依据小结 */}
              <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 shadow-xs space-y-2 text-xs font-serif leading-relaxed text-[#4A3E31]">
                <div className="font-classical font-bold text-[#1F1C18] border-b border-[#F0E8DC] pb-1.5">
                  解题核心判定
                </div>
                <div className="space-y-1.5">
                  <p>
                    • 对称轴位置：<strong className="font-mono">x = {intervalAnalysis.h}</strong>
                    {intervalAnalysis.isVertexIn ? '（落在区间内部）' : '（落在区间外部）'}
                  </p>
                  <p>
                    • 开口方向：{intervalAnalysis.isOpenUp ? '开口向上 ∪，顶点为函数最低谷' : '开口向下 ∩，顶点为函数最高峰'}
                  </p>
                  <p>
                    • 端点函数值：
                    <br />
                    &nbsp;&nbsp;左端点 <strong className="font-mono">f({m}) = {intervalAnalysis.fM}</strong>
                    <br />
                    &nbsp;&nbsp;右端点 <strong className="font-mono">f({n}) = {intervalAnalysis.fN}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 视图二：【基础】通用二次函数基础探究 */}
      {/* ========================================================================= */}
      {mainTab === 'basic' && (
        <div className="flex-1 w-full px-3 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-y-auto classical-scroll-y">
          {/* 左侧：基础参数输入 (占据 4 列) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 shadow-xs text-left">
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#F0E8DC]">
                <span className="text-xs font-classical font-bold text-[#8C2E22] flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  解析式直接修改
                </span>
                <div className="flex bg-[#FAF3E8] p-0.5 rounded-lg border border-[#E0D0BD] text-xs font-sans">
                  <button
                    onClick={() => setFormType('standard')}
                    className={`px-2 py-0.5 rounded-md font-bold transition-all cursor-pointer ${
                      formType === 'standard' ? 'bg-[#8C2E22] text-white' : 'text-[#7A6040]'
                    }`}
                  >
                    一般式
                  </button>
                  <button
                    onClick={() => setFormType('vertex')}
                    className={`px-2 py-0.5 rounded-md font-bold transition-all cursor-pointer ${
                      formType === 'vertex' ? 'bg-[#8C2E22] text-white' : 'text-[#7A6040]'
                    }`}
                  >
                    顶点式
                  </button>
                  <button
                    onClick={() => setFormType('intercept')}
                    className={`px-2 py-0.5 rounded-md font-bold transition-all cursor-pointer ${
                      formType === 'intercept' ? 'bg-[#8C2E22] text-white' : 'text-[#7A6040]'
                    }`}
                  >
                    交点式
                  </button>
                </div>
              </div>

              {/* 公式看板 */}
              <div className="bg-[#F8F3EA] border border-[#E2D4C0] rounded-xl p-3 text-center my-2">
                <div className="text-base sm:text-lg font-serif font-bold text-[#8C2E22]">
                  y = {basicA === 1 ? '' : basicA === -1 ? '-' : basicA}x²{' '}
                  {basicB >= 0 ? `+ ${basicB}x` : `- ${Math.abs(basicB)}x`}{' '}
                  {basicC >= 0 ? `+ ${basicC}` : `- ${Math.abs(basicC)}`}
                </div>
                <div className="text-[11px] text-[#8C7355] mt-0.5">
                  顶点 ({basicProps.h}, {basicProps.k})，Δ = {basicProps.delta}
                </div>
              </div>

              {/* 无实数根深度原理解析 */}
              {basicProps.delta < 0 && (
                <div className="p-2.5 bg-[#FAF1F0] border border-[#ECCDC7] rounded-xl text-xs space-y-1 my-2">
                  <div className="font-bold text-[#8C2E22] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>为什么无实数根？（Δ &lt; 0 原理解析）</span>
                  </div>
                  <p className="text-[#553C38] leading-relaxed">
                    在实数范围内，任何实数的平方都不为负数。当判别式 Δ = b² - 4ac = {basicProps.delta} &lt; 0 时，方程 ax² + bx + c = 0 在求根公式中需要对负数开平方根 √({basicProps.delta})，在初中实数集中无解。
                  </p>
                </div>
              )}

              {/* 系数输入 */}
              <div className="space-y-2 text-xs font-sans mt-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF3E8] border border-[#E8DFC9]">
                  <span className="font-bold text-[#8C2E22]">a (二次项系数):</span>
                  <input
                    type="text"
                    value={expAStr}
                    onChange={(e) => setExpAStr(e.target.value)}
                    className="w-24 px-2 py-1 bg-white border border-[#ECCDC7] rounded font-mono font-bold text-center text-[#8C2E22]"
                  />
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#EFF5FC] border border-[#CBDDF5]">
                  <span className="font-bold text-[#2B4C7E]">b (一次项系数):</span>
                  <input
                    type="text"
                    value={expBStr}
                    onChange={(e) => setExpBStr(e.target.value)}
                    className="w-24 px-2 py-1 bg-white border border-[#CBDDF5] rounded font-mono font-bold text-center text-[#2B4C7E]"
                  />
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5EC] border border-[#E8DFC9]">
                  <span className="font-bold text-[#8A5A2B]">c (常数项截距):</span>
                  <input
                    type="text"
                    value={expCStr}
                    onChange={(e) => setExpCStr(e.target.value)}
                    className="w-24 px-2 py-1 bg-white border border-[#E8DFC9] rounded font-mono font-bold text-center text-[#8A5A2B]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：基础探究画布 (占据 8 列) */}
          <div className="lg:col-span-8 bg-[#FCFAF7] border border-[#E4DCCE] rounded-2xl p-4 shadow-xs flex flex-col min-h-[440px]">
            <div className="flex items-center justify-between gap-2 border-b border-[#F0E8DC] pb-2 mb-2">
              <span className="font-classical font-bold text-xs sm:text-sm text-[#1F1C18]">
                函数图像全景
              </span>

              <div className="flex items-center gap-1.5 text-xs">
                <label className="flex items-center gap-1 cursor-pointer text-[#7A6040] text-[11px] mr-1">
                  <input
                    type="checkbox"
                    checked={showVertex}
                    onChange={(e) => setShowVertex(e.target.checked)}
                    className="accent-[#8C2E22] rounded"
                  />
                  <span>顶点</span>
                </label>
                <label className="flex items-center gap-1 cursor-pointer text-[#7A6040] text-[11px] mr-1">
                  <input
                    type="checkbox"
                    checked={showSymmetryAxis}
                    onChange={(e) => setShowSymmetryAxis(e.target.checked)}
                    className="accent-[#2B4C7E] rounded"
                  />
                  <span>对称轴</span>
                </label>
                <label className="flex items-center gap-1 cursor-pointer text-[#7A6040] text-[11px] mr-2">
                  <input
                    type="checkbox"
                    checked={showIntercepts}
                    onChange={(e) => setShowIntercepts(e.target.checked)}
                    className="accent-[#047857] rounded"
                  />
                  <span>交点</span>
                </label>
                <button
                  onClick={() => setBasicScale((s) => Math.min(60, s + 5))}
                  className="p-1 rounded bg-[#FAF3E8] border border-[#E0D0BD] text-[#68533C]"
                  title="放大"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setBasicScale((s) => Math.max(15, s - 5))}
                  className="p-1 rounded bg-[#FAF3E8] border border-[#E0D0BD] text-[#68533C]"
                  title="缩小"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setBasicScale(34);
                    setBasicOffset({ x: 0, y: 0 });
                  }}
                  className="p-1 rounded bg-[#FAF3E8] border border-[#E0D0BD] text-[#68533C]"
                  title="复位"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 w-full relative bg-[#FAF6EE] rounded-xl border border-[#E5DAC6] overflow-hidden">
              <svg
                ref={basicSvgRef}
                className="w-full h-full select-none"
                style={{ minHeight: '380px' }}
              >
                {/* 坐标轴与网格 */}
                {(() => {
                  const minMath = basicSvgToMath(0, basicSvgSize.height);
                  const maxMath = basicSvgToMath(basicSvgSize.width, 0);
                  const lines: React.ReactNode[] = [];
                  const labels: React.ReactNode[] = [];

                  for (let x = Math.floor(minMath.x) - 1; x <= Math.ceil(maxMath.x) + 1; x++) {
                    const { x: svgX } = basicMathToSvg(x, 0);
                    const isAxis = x === 0;
                    lines.push(
                      <line
                        key={`bvx-${x}`}
                        x1={svgX}
                        y1={0}
                        x2={svgX}
                        y2={basicSvgSize.height}
                        stroke={isAxis ? '#635342' : '#E8DEC8'}
                        strokeWidth={isAxis ? 1.5 : 0.8}
                        strokeDasharray={isAxis ? undefined : '2,2'}
                      />
                    );
                    if (x !== 0 && x % 2 === 0) {
                      const originY = basicMathToSvg(0, 0).y;
                      labels.push(
                        <text
                          key={`bxl-${x}`}
                          x={svgX}
                          y={Math.max(14, Math.min(basicSvgSize.height - 6, originY + 14))}
                          textAnchor="middle"
                          fontSize="10"
                          fill="#8C7355"
                        >
                          {x}
                        </text>
                      );
                    }
                  }

                  for (let y = Math.floor(minMath.y) - 1; y <= Math.ceil(maxMath.y) + 1; y++) {
                    const { y: svgY } = basicMathToSvg(0, y);
                    const isAxis = y === 0;
                    lines.push(
                      <line
                        key={`bhy-${y}`}
                        x1={0}
                        y1={svgY}
                        x2={basicSvgSize.width}
                        y2={svgY}
                        stroke={isAxis ? '#635342' : '#E8DEC8'}
                        strokeWidth={isAxis ? 1.5 : 0.8}
                        strokeDasharray={isAxis ? undefined : '2,2'}
                      />
                    );
                    if (y !== 0 && y % 2 === 0) {
                      const originX = basicMathToSvg(0, 0).x;
                      labels.push(
                        <text
                          key={`byl-${y}`}
                          x={Math.max(16, Math.min(basicSvgSize.width - 6, originX - 6))}
                          y={svgY + 3}
                          textAnchor="end"
                          fontSize="10"
                          fill="#8C7355"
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
                })()}

                {/* 抛物线绘制 */}
                {(() => {
                  const minMath = basicSvgToMath(0, 0).x - 2;
                  const maxMath = basicSvgToMath(basicSvgSize.width, 0).x + 2;
                  const points: string[] = [];
                  for (let x = minMath; x <= maxMath; x += 0.05) {
                    const y = basicA * x * x + basicB * x + basicC;
                    const pt = basicMathToSvg(x, y);
                    points.push(`${points.length === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
                  }
                  return (
                    <path
                      d={points.join(' ')}
                      fill="none"
                      stroke="#8C2E22"
                      strokeWidth="2.5"
                    />
                  );
                })()}

                {/* 对称轴与特征点 */}
                {showSymmetryAxis && (() => {
                  const { x } = basicMathToSvg(basicProps.h, 0);
                  return (
                    <line
                      x1={x}
                      y1={0}
                      x2={x}
                      y2={basicSvgSize.height}
                      stroke="#2B4C7E"
                      strokeWidth="1.2"
                      strokeDasharray="4,3"
                    />
                  );
                })()}

                {/* 顶点 */}
                {showVertex && (() => {
                  const pt = basicMathToSvg(basicProps.h, basicProps.k);
                  return (
                    <g>
                      <circle cx={pt.x} cy={pt.y} r="5" fill="#8C2E22" stroke="#FFF" strokeWidth="2" />
                      <text
                        x={pt.x}
                        y={basicProps.isOpenUp ? pt.y + 14 : pt.y - 8}
                        textAnchor="middle"
                        fontSize="11"
                        fill="#8C2E22"
                        fontWeight="bold"
                      >
                        ({basicProps.h}, {basicProps.k})
                      </text>
                    </g>
                  );
                })()}

                {/* 截距点 */}
                {showIntercepts && (() => {
                  const elements: React.ReactNode[] = [];
                  const yPt = basicMathToSvg(0, basicProps.yIntercept);
                  elements.push(
                    <g key="y-int">
                      <circle cx={yPt.x} cy={yPt.y} r="4.5" fill="#8A5A2B" stroke="#FFF" strokeWidth="2" />
                      <text
                        x={yPt.x + 8}
                        y={yPt.y + 3}
                        fontSize="10"
                        fill="#8A5A2B"
                        fontWeight="bold"
                      >
                        (0, {basicProps.yIntercept})
                      </text>
                    </g>
                  );

                  if (basicProps.x1 !== null) {
                    const x1Pt = basicMathToSvg(basicProps.x1, 0);
                    elements.push(
                      <g key="x1-int">
                        <circle cx={x1Pt.x} cy={x1Pt.y} r="4.5" fill="#047857" stroke="#FFF" strokeWidth="2" />
                        <text
                          x={x1Pt.x}
                          y={x1Pt.y + 14}
                          textAnchor="middle"
                          fontSize="10"
                          fill="#047857"
                          fontWeight="bold"
                        >
                          ({basicProps.x1}, 0)
                        </text>
                      </g>
                    );
                  }
                  if (basicProps.x2 !== null && basicProps.x2 !== basicProps.x1) {
                    const x2Pt = basicMathToSvg(basicProps.x2, 0);
                    elements.push(
                      <g key="x2-int">
                        <circle cx={x2Pt.x} cy={x2Pt.y} r="4.5" fill="#047857" stroke="#FFF" strokeWidth="2" />
                        <text
                          x={x2Pt.x}
                          y={x2Pt.y + 14}
                          textAnchor="middle"
                          fontSize="10"
                          fill="#047857"
                          fontWeight="bold"
                        >
                          ({basicProps.x2}, 0)
                        </text>
                      </g>
                    );
                  }
                  return <g>{elements}</g>;
                })()}
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
