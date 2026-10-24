import React from 'react';
import { ArrowLeft, BookMarked } from 'lucide-react';

interface HistoryTemplateToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const HistoryTemplateTool: React.FC<HistoryTemplateToolProps> = ({
  onBack,
}) => {
  return (
    <div
      className="min-h-screen bg-[#F8F5EE] text-[#1E1B18] flex flex-col p-3 sm:p-6"
      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" }}
    >
      {/* 顶栏 Header */}
      <header className="max-w-4xl w-full mx-auto mb-4 sm:mb-6 flex items-center justify-between bg-white border border-[#E5DACB] rounded-2xl p-3 sm:p-4 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#F2ECE1] border border-[#DDD0BE] text-[#8C2E22] font-bold text-sm sm:text-base transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          <span>返回历史工具</span>
        </button>

        <div className="flex items-center gap-2 text-[#8C2E22] font-bold text-lg sm:text-2xl">
          <BookMarked className="w-6 h-6 sm:w-7 sm:h-7" />
          <h1>历史答题模板</h1>
        </div>

        <div className="w-10 sm:w-28 hidden sm:block" />
      </header>

      {/* 主内容区域 */}
      <main className="max-w-4xl w-full mx-auto flex-1 bg-white border-2 border-[#E5DACB] rounded-3xl p-5 sm:p-8 shadow-md">
        <div className="space-y-4 sm:space-y-6 text-[#1F1C18]">
          {/* 1 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 背景类答题：材料无关及（角度、条件）/ 政治/制度保障；经济基础。
            </p>
          </div>

          {/* 2 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 认识类答题：本质+影响（正，负）/经验/背景
            </p>
          </div>

          {/* 3 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 评价类答题：影响/作用、性质、地位。
            </p>
          </div>

          {/* 4 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs space-y-2">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 影响 = 事件对后世产生的长远、深远后果。
            </p>
            <p className="text-sm sm:text-lg font-bold leading-relaxed text-[#8C2E22] pl-6 sm:pl-8">
              - 套话：推动/促进/为……奠定基础。
            </p>
          </div>

          {/* 5 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs space-y-2">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 作用 = 事件对当时产生的最直接、最现实的效果。
            </p>
            <p className="text-sm sm:text-lg font-bold leading-relaxed text-[#8C2E22] pl-6 sm:pl-8">
              - 套话：有利于/加强/缓解/直接推动。
            </p>
          </div>

          {/* 6 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs space-y-2">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 本质 = 透过现象看到的根本问题。
            </p>
            <p className="text-sm sm:text-lg font-bold leading-relaxed text-[#8C2E22] pl-6 sm:pl-8">
              - 套话：反映了/实质是/根本目的是。
            </p>
          </div>

          {/* 7 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs space-y-2">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 经验 = 从事件中总结出的成功做法或失败教训。
            </p>
            <p className="text-sm sm:text-lg font-bold leading-relaxed text-[#8C2E22] pl-6 sm:pl-8">
              - 套话：说明/启示/表明……重要性。
            </p>
          </div>

          {/* 8 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 背景 = 事件发生前的政治、经济、思想文化等社会环境。
            </p>
          </div>

          {/* 9 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs space-y-2">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 性质 = 事件的根本属性。
            </p>
            <p className="text-sm sm:text-lg font-bold leading-relaxed text-[#8C2E22] pl-6 sm:pl-8">
              - 套话：是……革命/运动/战争；属资产阶级/无产阶级/封建/侵略/改革性质。
            </p>
          </div>

          {/* 10 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] shadow-2xs space-y-2">
            <p className="text-base sm:text-xl font-bold leading-relaxed text-[#1F1C18]">
              - 地位 = 事件在历史进程中的位置，如开端、转折、里程碑。
            </p>
            <p className="text-sm sm:text-lg font-bold leading-relaxed text-[#8C2E22] pl-6 sm:pl-8">
              - 套话：是……开端/转折点/里程碑；标志……开始。
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
