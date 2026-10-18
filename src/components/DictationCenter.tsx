import React, { useState } from 'react';
import {
  ArrowLeft,
  FileSpreadsheet,
  BookOpen,
  Languages,
  ArrowRight,
} from 'lucide-react';
import { EnglishDictationSheet } from './EnglishDictationSheet';
import { ChineseDictationSheet } from './ChineseDictationSheet';

interface DictationCenterProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
  initialDictationData?: any;
}

export const DictationCenter: React.FC<DictationCenterProps> = ({
  onBack,
  deviceMode,
  initialDictationData,
}) => {
  // 'home' (默写表主选择页) | 'english' (英语默写表) | 'chinese' (语文默写表)
  const [activeSheet, setActiveSheet] = useState<'home' | 'english' | 'chinese'>(
    initialDictationData ? 'chinese' : 'home'
  );

  if (activeSheet === 'english') {
    return (
      <EnglishDictationSheet
        onBack={() => setActiveSheet('home')}
        deviceMode={deviceMode}
      />
    );
  }

  if (activeSheet === 'chinese') {
    return (
      <ChineseDictationSheet
        onBack={() => setActiveSheet('home')}
        deviceMode={deviceMode}
        initialItem={initialDictationData}
      />
    );
  }

  return (
    <div className="max-w-5xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center font-serif">
      {/* 顶部标题栏 */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-[#E2D8C8] shadow-xs mb-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] text-[#4A3B2C] border border-[#DDD0BC] transition-colors cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回工具箱</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1E1B18] tracking-tight">
                默写表中心
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* 核心两大卡片选择：英语默写表 vs 语文默写表（彻底删除图一中圈出的所有冗余副标题文字与长段描述） */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-auto">
        {/* 1. 英语默写表 */}
        <div
          onClick={() => setActiveSheet('english')}
          className="group bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#D8CEBC] hover:border-black shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-neutral-900 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Languages className="w-7 h-7" />
            </div>

            <div>
              <div>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-neutral-100 text-neutral-800 border border-neutral-300">
                  英语学科
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#1E1B18] mt-2 group-hover:text-black">
                英语默写表
              </h2>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EFE8DD] flex items-center justify-between text-black font-bold text-sm">
            <span>进入英语默写表</span>
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* 2. 语文默写表 */}
        <div
          onClick={() => setActiveSheet('chinese')}
          className="group bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EADCC8] hover:border-[#8C2E22] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#8C2E22] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <BookOpen className="w-7 h-7" />
            </div>

            <div>
              <div>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-[#FAF1F0] text-[#8C2E22] border border-[#ECCDC7]">
                  语文学科
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#1E1B18] mt-2 group-hover:text-[#8C2E22]">
                语文默写表
              </h2>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EFE8DD] flex items-center justify-between text-[#8C2E22] font-bold text-sm">
            <span>进入语文默写表</span>
            <div className="w-8 h-8 rounded-full bg-[#8C2E22] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DictationCenter;
