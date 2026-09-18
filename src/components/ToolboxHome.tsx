import React from 'react';
import { ArrowRight, BookOpen, Clock, Mic2 } from 'lucide-react';

interface ToolboxHomeProps {
  onSelectTool: (tool: 'wenyan' | 'timeline' | 'decibel') => void;
}

export const ToolboxHome: React.FC<ToolboxHomeProps> = ({ onSelectTool }) => {
  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-14 px-4 flex flex-col items-center">
      {/* 居中标题：字体缩小，精致典雅，杜绝粗大膨胀 */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-xl sm:text-2xl font-classical font-bold text-[#1F1C18] tracking-widest antialiased">
          学习工具箱
        </h1>
        <div className="mt-2 mx-auto w-8 h-0.5 bg-[#A33526] rounded-full" />
      </div>

      {/* 三大核心工具入口：彻底删除三个卡片底下的附加文字，仅保留纯粹高级标题与图标 */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        
        {/* 工具 1：文言文 */}
        <div
          id="tool-card-wenyan"
          onClick={() => onSelectTool('wenyan')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#A33526] rounded-2xl p-7 sm:p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
        >
          <div className="space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#FAF3F2] border border-[#EED7D4] text-[#A33526] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-7 h-7 stroke-[1.8]" />
            </div>

            <div>
              <h2 className="text-xl font-classical font-bold text-[#1F1C18] group-hover:text-[#A33526] transition-colors tracking-wide antialiased">
                文言文
              </h2>
            </div>
          </div>

          <div className="pt-5 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#A33526]">
            <span>进入研习</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 工具 2：历史时间轴 */}
        <div
          id="tool-card-timeline"
          onClick={() => onSelectTool('timeline')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#8A5A2B] rounded-2xl p-7 sm:p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
        >
          <div className="space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#FAF5EC] border border-[#E8DFC9] text-[#8A5A2B] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Clock className="w-7 h-7 stroke-[1.8]" />
            </div>

            <div>
              <h2 className="text-xl font-classical font-bold text-[#1F1C18] group-hover:text-[#8A5A2B] transition-colors tracking-wide antialiased">
                历史时间轴
              </h2>
            </div>
          </div>

          <div className="pt-5 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#8A5A2B]">
            <span>浏览时间轴</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 工具 3：分贝检测 */}
        <div
          id="tool-card-decibel"
          onClick={() => onSelectTool('decibel')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#10B981] rounded-2xl p-7 sm:p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
        >
          <div className="space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#EDF7F2] border border-[#CDE5D8] text-[#10B981] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Mic2 className="w-7 h-7 stroke-[1.8]" />
            </div>

            <div>
              <h2 className="text-xl font-classical font-bold text-[#1F1C18] group-hover:text-[#10B981] transition-colors tracking-wide antialiased">
                分贝检测
              </h2>
            </div>
          </div>

          <div className="pt-5 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#10B981]">
            <span>开启检测</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>
    </div>
  );
};
