import React, { useState, useEffect } from 'react';
import { Type, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface FontSizeControllerProps {
  className?: string;
}

const STORAGE_FONT_KEY = 'wenyan_font_size_scale_percent';

export const FontSizeController: React.FC<FontSizeControllerProps> = ({ className = '' }) => {
  const [scalePercent, setScalePercent] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FONT_KEY);
      if (saved) {
        const val = Number(saved);
        if (val >= 85 && val <= 140) {
          return val;
        }
      }
    } catch {
      // ignore
    }
    return 100;
  });

  const [isOpen, setIsOpen] = useState(false);

  // 动态同步到 document.documentElement 的 fontSize，实现整站无极缩放
  useEffect(() => {
    // 浏览器默认基准为 16px，scalePercent 为 100 时正好 16px
    const basePx = 16;
    const targetPx = (basePx * scalePercent) / 100;
    document.documentElement.style.fontSize = `${targetPx}px`;

    try {
      localStorage.setItem(STORAGE_FONT_KEY, scalePercent.toString());
    } catch {
      // ignore
    }
  }, [scalePercent]);

  const handleDecrease = () => {
    setScalePercent((prev) => Math.max(85, prev - 3));
  };

  const handleIncrease = () => {
    setScalePercent((prev) => Math.min(140, prev + 3));
  };

  const handleReset = () => {
    setScalePercent(100);
  };

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      {/* 调大字体无极控制触发条：移动端紧凑模式，桌面端完整模式 */}
      
      {/* 移动端紧凑小药丸 (< sm) */}
      <button
        id="btn-font-toggle-slider-mobile"
        onClick={() => setIsOpen((prev) => !prev)}
        className="sm:hidden flex items-center gap-1 px-2 py-1 text-xs font-serif font-bold text-[#4D453C] hover:text-[#A33526] bg-[#F3ECE1] border border-[#DDD3C2] rounded-full shadow-2xs transition-colors shrink-0"
        title="点击调整整站字号"
      >
        <Type className="w-3.5 h-3.5 text-[#A33526]" />
        <span>{scalePercent}%</span>
      </button>

      {/* 桌面端/平板完整条 (>= sm) */}
      <div className="hidden sm:flex items-center bg-[#F3ECE1] border border-[#DDD3C2] rounded-full p-0.5 shadow-xs shrink-0">
        <button
          id="btn-font-zoom-out"
          onClick={handleDecrease}
          disabled={scalePercent <= 85}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[#74695D] hover:text-[#2A2622] hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
          title="缩小网页字号 (A-)"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        {/* 点击展开更详细的无极滑块浮层 */}
        <button
          id="btn-font-toggle-slider"
          onClick={() => setIsOpen((prev) => !prev)}
          className="px-2.5 py-1 text-xs font-serif font-medium text-[#4D453C] hover:text-[#A33526] flex items-center gap-1 transition-colors cursor-pointer"
          title="点击打开无极调大字号面板"
        >
          <Type className="w-3.5 h-3.5 text-[#A33526]" />
          <span>字号 {scalePercent}%</span>
        </button>

        <button
          id="btn-font-zoom-in"
          onClick={handleIncrease}
          disabled={scalePercent >= 140}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[#74695D] hover:text-[#2A2622] hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
          title="无极调大网页字号 (A+)"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 无极滑动条弹窗 / 浮层 */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 w-72 max-w-[calc(100vw-2rem)] bg-[#FCFAF6] border border-[#DCD1C0] rounded-xl shadow-xl p-4 space-y-3 font-serif animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#EFE7D8] pb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#2E2822]">
                <Type className="w-4 h-4 text-[#A33526]" />
                <span>整网字号无极缩放</span>
              </div>
              <button
                onClick={handleReset}
                className="text-[11px] text-[#8C8070] hover:text-[#A33526] flex items-center gap-0.5 transition-colors cursor-pointer"
                title="恢复默认 100%"
              >
                <RotateCcw className="w-3 h-3" />
                <span>重置</span>
              </button>
            </div>

            {/* Range Slider 无极滑动条 */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] text-[#8A7D6C]">
                <span>小 (85%)</span>
                <span className="font-bold text-[#A33526] text-xs font-mono">
                  {scalePercent}%
                </span>
                <span>大 (140%)</span>
              </div>

              <input
                id="range-font-scale-slider"
                type="range"
                min="85"
                max="140"
                step="1"
                value={scalePercent}
                onChange={(e) => setScalePercent(Number(e.target.value))}
                className="w-full h-1.5 bg-[#E7DECE] rounded-lg appearance-none cursor-pointer accent-[#A33526]"
              />
            </div>

            {/* 快捷档位预设 */}
            <div className="grid grid-cols-4 gap-1.5 text-center text-xs">
              {[
                { label: '标准', val: 100 },
                { label: '适中', val: 110 },
                { label: '偏大', val: 120 },
                { label: '超大', val: 135 },
              ].map((item) => (
                <button
                  key={item.val}
                  onClick={() => setScalePercent(item.val)}
                  className={`py-1 rounded border text-[11px] transition-colors cursor-pointer ${
                    scalePercent === item.val
                      ? 'bg-[#A33526] text-white border-[#8E2C20] font-bold'
                      : 'bg-[#F5EFE4] text-[#5A5043] border-[#DFD6C7] hover:bg-[#EBE3D3]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="text-[10px] text-[#9A8D7C] text-center leading-tight">
              采用全站矢量与排版流，调节后文字清晰放大，版面与行距自适应舒展。
            </p>
          </div>
        </>
      )}
    </div>
  );
};
