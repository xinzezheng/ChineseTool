import React, { useEffect, useRef, useState } from 'react';
import {
  Eye,
  Code,
  AlertCircle,
  Copy,
  Check,
  Maximize2,
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react';

let mermaidModulePromise: Promise<typeof import('mermaid')['default']> | null = null;
function getMermaid() {
  if (!mermaidModulePromise) {
    mermaidModulePromise = import('mermaid').then((m) => m.default);
  }
  return mermaidModulePromise;
}

interface VisualChartRendererProps {
  code: string;
  type?: 'mermaid' | 'flowchart' | 'mindmap' | 'ascii' | 'chart';
  title?: string;
  themeColor?: string;
  chartId?: string;
}

export const VisualChartRenderer: React.FC<VisualChartRendererProps> = ({
  code,
  type = 'mermaid',
  title,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fullscreenContainerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'visual' | 'code'>('visual');
  const [copied, setCopied] = useState(false);

  // 全屏浏览状态与缩放/旋转
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRotated, setIsRotated] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // 判断是否为横向长流程图（用于移动端与桌面端保持合理伸展，杜绝缩成细条）
  const isHorizontalFlow = code.includes('flowchart LR') || code.includes('graph LR');

  useEffect(() => {
    let isMounted = true;
    const renderDiagram = async () => {
      if (!code.trim()) return;

      let trimmedCode = code.trim();

      // 如果未显式设置 curve，注入平滑贝塞尔曲线指令
      if (!trimmedCode.includes('curve') && (trimmedCode.startsWith('flowchart') || trimmedCode.startsWith('graph'))) {
        trimmedCode = `%%{init: {"flowchart": {"curve": "basis", "htmlLabels": true}}}%%\n${trimmedCode}`;
      }

      const isLikelyMermaid =
        trimmedCode.startsWith('graph') ||
        trimmedCode.startsWith('flowchart') ||
        trimmedCode.startsWith('sequenceDiagram') ||
        trimmedCode.startsWith('classDiagram') ||
        trimmedCode.startsWith('stateDiagram') ||
        trimmedCode.startsWith('erDiagram') ||
        trimmedCode.startsWith('gantt') ||
        trimmedCode.startsWith('pie') ||
        trimmedCode.startsWith('mindmap') ||
        trimmedCode.startsWith('gitGraph') ||
        trimmedCode.includes('-->') ||
        trimmedCode.includes('---') ||
        trimmedCode.includes('<-->') ||
        trimmedCode.includes('%%{init:');

      if (!isLikelyMermaid && type !== 'mermaid') {
        setError(null);
        setSvgContent('');
        return;
      }

      try {
        const mermaid = await getMermaid();
        if (!isMounted) return;

        mermaid.initialize({
          startOnLoad: false,
          theme: 'default',
          securityLevel: 'loose',
          fontFamily: 'system-ui, -apple-system, "Noto Serif SC", sans-serif',
          flowchart: {
            curve: 'basis',
            htmlLabels: true,
            padding: 14,
            nodeSpacing: 45,
            rankSpacing: 48,
            useMaxWidth: false
          },
          themeVariables: {
            primaryColor: '#FFFBF5',
            primaryTextColor: '#1F1C18',
            primaryBorderColor: '#8C2E22',
            lineColor: '#8C2E22',
            secondaryColor: '#FFFBF5',
            tertiaryColor: '#FAF0E4',
            fontSize: '16px'
          }
        });

        const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
        const { svg } = await mermaid.render(id, trimmedCode);
        if (isMounted) {
          setSvgContent(svg);
          setError(null);
        }
      } catch (err: unknown) {
        if (isMounted) {
          console.warn('Mermaid render error:', err);
          setError(err instanceof Error ? err.message : '图表解析失败，已切换至代码与结构化视窗');
        }
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [code, type]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setIsRotated(false);
  };

  return (
    <div className="rounded-xl md:rounded-2xl border border-[#E5DAC8] md:border-2 bg-[#FAF8F3] overflow-hidden shadow-2xs md:shadow-xs my-2 md:my-4">
      {/* 注入样式保证所有图表字体与红框王权与教权一样大且清晰 */}
      <style>{`
        .mermaid-chart-container svg {
          max-width: 100% !important;
          height: auto !important;
          display: block;
          margin-left: auto;
          margin-right: auto;
        }
        @media (max-width: 767px) {
          .mermaid-chart-container.is-horizontal svg {
            min-width: 520px !important;
          }
          .mermaid-chart-container.is-vertical svg {
            max-width: 100% !important;
          }
          .mermaid-chart-container .node text,
          .mermaid-chart-container .node .label,
          .mermaid-chart-container .node span,
          .mermaid-chart-container .node p,
          .mermaid-chart-container .node div {
            font-size: 14px !important;
            font-weight: 700 !important;
            line-height: 1.35 !important;
          }
          .mermaid-chart-container .edgeLabel,
          .mermaid-chart-container .edgeLabel span {
            font-size: 12px !important;
            font-weight: 600 !important;
          }
        }
        @media (min-width: 768px) {
          .mermaid-chart-container.is-horizontal svg {
            min-width: min(100%, 820px) !important;
          }
          .mermaid-chart-container svg {
            max-width: 100% !important;
          }
          .mermaid-chart-container .node text,
          .mermaid-chart-container .node .label,
          .mermaid-chart-container .node span,
          .mermaid-chart-container .node p,
          .mermaid-chart-container .node div {
            font-size: 16px !important;
            font-weight: 700 !important;
            line-height: 1.45 !important;
          }
          .mermaid-chart-container .edgeLabel,
          .mermaid-chart-container .edgeLabel span {
            font-size: 14px !important;
            font-weight: 600 !important;
          }
        }
      `}</style>

      {/* 图表顶栏（手机端小而紧凑，电脑端大而舒展） */}
      <div className="bg-[#EFE8DC] px-2.5 md:px-4 py-1.5 md:py-2.5 flex items-center justify-between gap-2 border-b border-[#DDD0BC]">
        {/* 左侧：标题单行横向展示 */}
        <div className="flex items-center gap-1.5 md:gap-2 min-w-0 flex-1 mr-1">
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
          <span className="font-bold font-serif text-[#3A2F24] text-xs md:text-sm truncate">
            {title || '可视化图表'}
          </span>
        </div>

        {/* 右侧：全屏按钮 + 图形/代码切换 + 复制按钮 */}
        <div className="flex items-center gap-1 md:gap-2 shrink-0">
          {/* 全屏放大按钮 */}
          <button
            type="button"
            onClick={() => {
              setIsFullscreen(true);
              setZoomLevel(1);
              setIsRotated(false);
            }}
            className="flex items-center gap-1 px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-md md:rounded-lg bg-white/90 hover:bg-white text-[#8C2E22] border border-[#DDD0BC] text-[10px] md:text-xs font-bold transition-all cursor-pointer shadow-2xs whitespace-nowrap active:scale-95"
            title="全屏放大/横屏旋转查看"
          >
            <Maximize2 className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" />
            <span>全屏</span>
          </button>

          {/* 图形与代码 Tab 切换 */}
          <div className="flex bg-[#E2D6C3] p-0.5 rounded-md md:rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('visual')}
              className={`flex items-center gap-0.5 px-1.5 md:px-2.5 py-0.5 rounded md:rounded-md text-[10px] md:text-xs transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'visual'
                  ? 'bg-white text-[#8C2E22] font-bold shadow-2xs'
                  : 'text-[#695C4D] hover:text-black'
              }`}
            >
              <Eye className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" />
              <span>图形</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`flex items-center gap-0.5 px-1.5 md:px-2.5 py-0.5 rounded md:rounded-md text-[10px] md:text-xs transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'code'
                  ? 'bg-white text-[#8C2E22] font-bold shadow-2xs'
                  : 'text-[#695C4D] hover:text-black'
              }`}
            >
              <Code className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" />
              <span>代码</span>
            </button>
          </div>

          {/* 复制代码 */}
          <button
            type="button"
            onClick={handleCopy}
            className="p-1 md:p-1.5 rounded-md hover:bg-white text-[#695C4D] transition-colors cursor-pointer shrink-0"
            title="复制代码"
          >
            {copied ? (
              <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3 md:w-3.5 md:h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* 视图内容区（电脑端宽敞舒展，手机端小巧自适应） */}
      <div className="p-2 md:p-5 overflow-x-auto min-h-[70px] md:min-h-[130px]">
        {activeTab === 'visual' ? (
          svgContent ? (
            <div className="w-full space-y-1.5">
              <div className="w-full overflow-x-auto py-1 md:py-3 flex justify-center no-scrollbar">
                <div
                  ref={containerRef}
                  className={`w-full flex justify-center items-center mermaid-chart-container ${
                    isHorizontalFlow ? 'is-horizontal' : 'is-vertical'
                  }`}
                  dangerouslySetInnerHTML={{ __html: svgContent }}
                />
              </div>

              {/* 移动端提示（仅在横向长流程图时显示微提示） */}
              {isHorizontalFlow && (
                <div className="md:hidden flex items-center justify-between text-[10px] text-[#8C7A68] px-1 pt-1 border-t border-[#EFE5D5]">
                  <span>← 左右滑动可平移查看完整流程 →</span>
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    className="text-[#8C2E22] font-bold flex items-center gap-0.5 hover:underline cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>全屏横屏查看</span>
                  </button>
                </div>
              )}
            </div>
          ) : error ? (
            <div className="w-full space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>图表结构流展示：</span>
              </div>
              <pre className="p-2.5 md:p-3 rounded-lg md:rounded-xl bg-white border border-[#DDD0BC] text-xs md:text-sm font-mono text-[#332A20] whitespace-pre-wrap leading-relaxed shadow-inner">
                {code}
              </pre>
            </div>
          ) : (
            <div className="w-full">
              <pre className="p-2.5 md:p-3 rounded-lg md:rounded-xl bg-white border border-[#DDD0BC] text-xs md:text-sm font-mono text-[#332A20] whitespace-pre-wrap leading-relaxed shadow-inner">
                {code}
              </pre>
            </div>
          )
        ) : (
          <pre className="w-full p-2.5 md:p-4 rounded-lg md:rounded-xl bg-[#282C34] text-[#ABB2BF] font-mono text-xs md:text-sm overflow-x-auto leading-relaxed shadow-inner">
            <code>{code}</code>
          </pre>
        )}
      </div>

      {/* 全屏放大与横屏旋转模态窗 */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[250] bg-[#FAF7F0] text-[#1F1C18] flex flex-col animate-in fade-in select-none">
          {/* 全屏顶栏工具条 */}
          <div className="h-11 md:h-14 bg-[#F2E8D8] border-b border-[#DDD0BC] px-3 md:px-6 flex items-center justify-between gap-2 shrink-0 shadow-xs">
            {/* 左侧：图表标题 */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <h3 className="font-bold font-serif text-[#2B231C] text-xs md:text-base truncate">
                {title || '图表全屏'}
              </h3>
            </div>

            {/* 右侧：横屏旋转 + 缩放控制 + 退出全屏 */}
            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              {/* 横屏旋转按钮 */}
              <button
                type="button"
                onClick={() => setIsRotated((prev) => !prev)}
                className={`flex items-center gap-1 px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm font-bold border transition-all cursor-pointer shadow-xs ${
                  isRotated
                    ? 'bg-[#8C2E22] text-white border-[#742318]'
                    : 'bg-white hover:bg-[#FAF3E8] text-[#8C2E22] border-[#DDD0BC]'
                }`}
                title={isRotated ? '恢复竖屏' : '旋转为横屏'}
              >
                <RotateCw className={`w-3.5 h-3.5 ${isRotated ? 'rotate-90' : ''}`} />
                <span className="whitespace-nowrap">{isRotated ? '竖屏' : '横屏'}</span>
              </button>

              {/* 缩放控制器 */}
              <div className="flex items-center bg-white border border-[#DDD0BC] rounded-lg p-0.5 md:p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-1 hover:bg-[#FAF3E8] text-[#5C4D3E] rounded transition-colors cursor-pointer"
                  title="缩小"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-1.5 text-xs font-mono font-bold text-[#3B2F23]">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-1 hover:bg-[#FAF3E8] text-[#5C4D3E] rounded transition-colors cursor-pointer"
                  title="放大"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="p-1 hover:bg-[#FAF3E8] text-[#8C2E22] rounded border-l border-[#EFE5D5] transition-colors cursor-pointer"
                  title="重置"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>

              {/* 退出全屏 */}
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-700 border border-red-200 transition-colors cursor-pointer shadow-xs active:scale-95"
                title="退出全屏"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 全屏画布主体 */}
          <div className="flex-1 overflow-auto p-3 md:p-8 flex items-center justify-center bg-[#FDFBF7]">
            <div
              ref={fullscreenContainerRef}
              style={{
                transform: `rotate(${isRotated ? 90 : 0}deg) scale(${zoomLevel})`,
                transformOrigin: 'center center',
                transition: 'transform 0.25s ease-out'
              }}
              className="flex items-center justify-center mermaid-chart-container"
            >
              <div
                className="[&_svg]:max-w-none [&_svg]:h-auto flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: svgContent }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
