import React from 'react';
import { ArrowRight, BookOpen, Clock, Mic2, TrendingUp } from 'lucide-react';

interface ToolboxHomeProps {
  onSelectTool: (tool: 'wenyan' | 'timeline' | 'decibel' | 'quadratic') => void;
}

export const ToolboxHome: React.FC<ToolboxHomeProps> = ({ onSelectTool }) => {
  return (
    <div className="max-w-6xl w-full mx-auto py-8 sm:py-12 px-4 sm:px-6 flex flex-col items-start text-left">
      
      {/* 居左标题区：简洁优雅，规整大方 */}
      <div className="w-full mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl font-classical font-bold text-[#1F1C18] tracking-wider antialiased">
          学习工具箱
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-[#7A6E5E] font-serif">
          多维学科辅助平台 · 汇聚文史数理交互工具
        </p>
        <div className="mt-3 w-10 h-0.5 bg-[#A33526] rounded-full" />
      </div>

      {/* 四大核心工具卡片：全靠左对齐网格布局，极简精致 */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        
        {/* 工具 1：文言文 */}
        <div
          id="tool-card-wenyan"
          onClick={() => onSelectTool('wenyan')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#A33526] rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF3F2] border border-[#EED7D4] text-[#A33526] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-6 h-6 stroke-[1.8]" />
            </div>

            <div>
              <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#FAF3F2] text-[#A33526] font-bold border border-[#EED7D4]">
                语文 · 古文研读
              </span>
              <h2 className="text-lg font-classical font-bold text-[#1F1C18] group-hover:text-[#A33526] transition-colors tracking-wide antialiased mt-2">
                文言文研习
              </h2>
              <p className="text-xs text-[#7A6E5E] font-serif mt-1 line-clamp-2">
                初中古诗文全篇通译与八类核心考点字词库
              </p>
            </div>
          </div>

          <div className="pt-4 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#A33526]">
            <span>进入研习</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 工具 2：历史时间轴 */}
        <div
          id="tool-card-timeline"
          onClick={() => onSelectTool('timeline')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#8A5A2B] rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF5EC] border border-[#E8DFC9] text-[#8A5A2B] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Clock className="w-6 h-6 stroke-[1.8]" />
            </div>

            <div>
              <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#FAF5EC] text-[#8A5A2B] font-bold border border-[#E8DFC9]">
                历史 · 通史长卷
              </span>
              <h2 className="text-lg font-classical font-bold text-[#1F1C18] group-hover:text-[#8A5A2B] transition-colors tracking-wide antialiased mt-2">
                历史时间轴
              </h2>
              <p className="text-xs text-[#7A6E5E] font-serif mt-1 line-clamp-2">
                中国与世界历史对照横向画卷与12维度考点
              </p>
            </div>
          </div>

          <div className="pt-4 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#8A5A2B]">
            <span>浏览画卷</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 工具 3：二次函数模拟图像 */}
        <div
          id="tool-card-quadratic"
          onClick={() => onSelectTool('quadratic')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#2B4C7E] rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EFF5FC] border border-[#D0E2F7] text-[#2B4C7E] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <TrendingUp className="w-6 h-6 stroke-[1.8]" />
            </div>

            <div>
              <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#EFF5FC] text-[#2B4C7E] font-bold border border-[#D0E2F7]">
                数学 · 数形结合
              </span>
              <h2 className="text-lg font-classical font-bold text-[#1F1C18] group-hover:text-[#2B4C7E] transition-colors tracking-wide antialiased mt-2">
                二次函数模拟图像
              </h2>
              <p className="text-xs text-[#7A6E5E] font-serif mt-1 line-clamp-2">
                解析式动态演变、顶点对称轴与典型中考模型
              </p>
            </div>
          </div>

          <div className="pt-4 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#2B4C7E]">
            <span>开始模拟</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 工具 4：分贝检测 */}
        <div
          id="tool-card-decibel"
          onClick={() => onSelectTool('decibel')}
          className="group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] hover:border-[#10B981] rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EDF7F2] border border-[#CDE5D8] text-[#10B981] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Mic2 className="w-6 h-6 stroke-[1.8]" />
            </div>

            <div>
              <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#EDF7F2] text-[#10B981] font-bold border border-[#CDE5D8]">
                工具 · 声学感知
              </span>
              <h2 className="text-lg font-classical font-bold text-[#1F1C18] group-hover:text-[#10B981] transition-colors tracking-wide antialiased mt-2">
                分贝检测仪
              </h2>
              <p className="text-xs text-[#7A6E5E] font-serif mt-1 line-clamp-2">
                麦克风实时环境噪音监测与自适应色阶反馈
              </p>
            </div>
          </div>

          <div className="pt-4 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold text-[#10B981]">
            <span>开启检测</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>
    </div>
  );
};
