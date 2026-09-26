import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Mic2,
  TrendingUp,
  Languages,
  FolderArchive,
  FileSpreadsheet,
  Smartphone,
  Monitor,
} from 'lucide-react';

export type ToolType =
  | 'wenyan'
  | 'timeline'
  | 'decibel'
  | 'quadratic'
  | 'english'
  | 'english-resources'
  | 'dictation-sheet';

export type SubjectCategory = 'all' | 'chinese' | 'history' | 'math' | 'english' | 'other';

interface ToolboxHomeProps {
  onSelectTool: (tool: ToolType) => void;
  deviceMode?: 'mobile' | 'desktop';
  onSelectDeviceMode?: (mode: 'mobile' | 'desktop') => void;
}

interface ToolDefinition {
  id: ToolType;
  title: string;
  subject: 'chinese' | 'history' | 'math' | 'english' | 'other';
  subjectName: string;
  actionText: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: {
    bg: string;
    border: string;
    text: string;
    hoverBorder: string;
  };
}

const ALL_TOOLS: ToolDefinition[] = [
  // 语文
  {
    id: 'wenyan',
    title: '文言文研习',
    subject: 'chinese',
    subjectName: '语文',
    actionText: '进入研习',
    icon: BookOpen,
    accentColor: {
      bg: 'bg-[#FAF3F2]',
      border: 'border-[#EED7D4]',
      text: 'text-[#A33526]',
      hoverBorder: 'hover:border-[#A33526]',
    },
  },

  // 历史
  {
    id: 'timeline',
    title: '历史时间轴',
    subject: 'history',
    subjectName: '历史',
    actionText: '浏览画卷',
    icon: Clock,
    accentColor: {
      bg: 'bg-[#FAF5EC]',
      border: 'border-[#E8DFC9]',
      text: 'text-[#8A5A2B]',
      hoverBorder: 'hover:border-[#8A5A2B]',
    },
  },

  // 数学
  {
    id: 'quadratic',
    title: '二次函数模拟图像',
    subject: 'math',
    subjectName: '数学',
    actionText: '开始模拟',
    icon: TrendingUp,
    accentColor: {
      bg: 'bg-[#EFF5FC]',
      border: 'border-[#D0E2F7]',
      text: 'text-[#2B4C7E]',
      hoverBorder: 'hover:border-[#2B4C7E]',
    },
  },

  // 英语：翻译
  {
    id: 'english',
    title: '翻译',
    subject: 'english',
    subjectName: '英语',
    actionText: '开始翻译',
    icon: Languages,
    accentColor: {
      bg: 'bg-[#FAF3F2]',
      border: 'border-[#EED7D4]',
      text: 'text-[#8C2E22]',
      hoverBorder: 'hover:border-[#8C2E22]',
    },
  },

  // 英语：英语资料
  {
    id: 'english-resources',
    title: '英语资料',
    subject: 'english',
    subjectName: '英语',
    actionText: '查看资料',
    icon: FolderArchive,
    accentColor: {
      bg: 'bg-[#F0FDF4]',
      border: 'border-[#BBF7D0]',
      text: 'text-[#16A34A]',
      hoverBorder: 'hover:border-[#16A34A]',
    },
  },

  // 英语：默写表（白底黑字黑框图片生成）
  {
    id: 'dictation-sheet',
    title: '默写表',
    subject: 'english',
    subjectName: '英语',
    actionText: '制作默写表',
    icon: FileSpreadsheet,
    accentColor: {
      bg: 'bg-[#F8F9FA]',
      border: 'border-[#000000]/25',
      text: 'text-[#1E1B18]',
      hoverBorder: 'hover:border-black',
    },
  },

  // 其他工具：分贝检测仪
  {
    id: 'decibel',
    title: '分贝检测仪',
    subject: 'other',
    subjectName: '其他工具',
    actionText: '开启检测',
    icon: Mic2,
    accentColor: {
      bg: 'bg-[#EDF7F2]',
      border: 'border-[#CDE5D8]',
      text: 'text-[#0D9488]',
      hoverBorder: 'hover:border-[#0D9488]',
    },
  },
];

export const ToolboxHome: React.FC<ToolboxHomeProps> = ({
  onSelectTool,
  deviceMode = 'desktop',
  onSelectDeviceMode,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectCategory>('all');

  const subjectTabs: { id: SubjectCategory; label: string; count: number }[] = [
    { id: 'all', label: '全部科目', count: ALL_TOOLS.length },
    { id: 'chinese', label: '语文', count: ALL_TOOLS.filter((t) => t.subject === 'chinese').length },
    { id: 'history', label: '历史', count: ALL_TOOLS.filter((t) => t.subject === 'history').length },
    { id: 'math', label: '数学', count: ALL_TOOLS.filter((t) => t.subject === 'math').length },
    { id: 'english', label: '英语', count: ALL_TOOLS.filter((t) => t.subject === 'english').length },
    { id: 'other', label: '其他工具', count: ALL_TOOLS.filter((t) => t.subject === 'other').length },
  ];

  const filteredTools = selectedSubject === 'all'
    ? ALL_TOOLS
    : ALL_TOOLS.filter((t) => t.subject === selectedSubject);

  return (
    <div className="max-w-6xl w-full mx-auto py-8 sm:py-12 px-4 sm:px-6 flex flex-col items-start text-left">
      {/* 标题区：学习工具箱 + 手机/电脑快捷切换 */}
      <div className="w-full mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-sans text-[#1F1C18] tracking-tight antialiased">
            学习工具箱
          </h1>
          <div className="mt-2.5 w-12 h-1 bg-[#8C2E22] rounded-full" />
        </div>

        {/* 极简手机/电脑版本切换按钮 (红色手机，蓝色电脑) */}
        <div className="flex items-center gap-2 font-sans shrink-0">
          <button
            type="button"
            onClick={() => onSelectDeviceMode?.('mobile')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              deviceMode === 'mobile'
                ? 'bg-[#8C2E22] text-white border-[#8C2E22] shadow-xs'
                : 'bg-white text-[#8C2E22] border-[#8C2E22]/40 hover:bg-[#8C2E22]/10'
            }`}
          >
            <Smartphone className="w-4 h-4 stroke-[2]" />
            <span>手机版</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectDeviceMode?.('desktop')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              deviceMode === 'desktop'
                ? 'bg-[#2B4C7E] text-white border-[#2B4C7E] shadow-xs'
                : 'bg-white text-[#2B4C7E] border-[#2B4C7E]/40 hover:bg-[#2B4C7E]/10'
            }`}
          >
            <Monitor className="w-4 h-4 stroke-[2]" />
            <span>电脑版</span>
          </button>
        </div>
      </div>

      {/* 科目分类快速筛选标签 */}
      <div className="w-full mb-8 flex flex-wrap items-center gap-2 font-sans border-b border-[#E8DFC9] pb-4">
        {subjectTabs.map((tab) => {
          const isActive = selectedSubject === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedSubject(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#8C2E22] text-white shadow-xs'
                  : 'bg-[#F2ECE0] text-[#5A4F42] hover:bg-[#E8DFC9] hover:text-[#231E18]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#E2D6C3] text-[#695B4C]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 工具卡片网格 */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.id}
              id={`tool-card-${tool.id}`}
              onClick={() => onSelectTool(tool.id)}
              className={`group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] ${tool.accentColor.hoverBorder} rounded-xl sm:rounded-2xl p-3.5 sm:p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left min-h-[135px] sm:min-h-[170px]`}
            >
              <div className="space-y-2.5 sm:space-y-4">
                <div
                  className={`w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl ${tool.accentColor.bg} border ${tool.accentColor.border} ${tool.accentColor.text} flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300`}
                >
                  <Icon className="w-4 h-4 sm:w-6 sm:h-6 stroke-[2]" />
                </div>

                <div>
                  <h2
                    className={`text-sm sm:text-2xl font-bold font-sans text-[#1F1C18] group-hover:${tool.accentColor.text} transition-colors tracking-tight leading-snug antialiased`}
                  >
                    {tool.title}
                  </h2>
                </div>
              </div>

              <div
                className={`pt-2.5 sm:pt-4 mt-2 sm:mt-4 border-t border-[#F0E8DC] flex items-center justify-between text-xs sm:text-sm font-bold font-sans ${tool.accentColor.text}`}
              >
                <span>{tool.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
