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
  Map,
  Landmark,
  Layers,
  Smartphone,
  Monitor,
  Feather,
  BookmarkCheck,
} from 'lucide-react';

export type ToolType =
  | 'wenyan'
  | 'gushi'
  | 'timeline'
  | 'history-territory'
  | 'history-system'
  | 'history-context'
  | 'history-summary'
  | 'quadratic'
  | 'english'
  | 'english-resources'
  | 'dictation-sheet'
  | 'decibel';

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

  {
    id: 'gushi',
    title: '古诗研习',
    subject: 'chinese',
    subjectName: '语文',
    actionText: '进入研习',
    icon: Feather,
    accentColor: {
      bg: 'bg-[#FAF5ED]',
      border: 'border-[#EBDCCF]',
      text: 'text-[#963826]',
      hoverBorder: 'hover:border-[#963826]',
    },
  },

  // 历史：历史时间轴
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

  // 历史：历史版图（从时间轴独立出来作为新工具）
  {
    id: 'history-territory',
    title: '历史版图',
    subject: 'history',
    subjectName: '历史',
    actionText: '查看版图',
    icon: Map,
    accentColor: {
      bg: 'bg-[#FDF2ED]',
      border: 'border-[#ECCDC7]',
      text: 'text-[#8C2E22]',
      hoverBorder: 'hover:border-[#8C2E22]',
    },
  },

  // 历史：历史制度（从时间轴独立出来作为新工具）
  {
    id: 'history-system',
    title: '历史制度',
    subject: 'history',
    subjectName: '历史',
    actionText: '研析制度',
    icon: Landmark,
    accentColor: {
      bg: 'bg-[#EFF5FC]',
      border: 'border-[#BFDBFE]',
      text: 'text-[#2B4C7E]',
      hoverBorder: 'hover:border-[#2B4C7E]',
    },
  },

  // 历史：历史脉络（新工具）
  {
    id: 'history-context',
    title: '历史脉络',
    subject: 'history',
    subjectName: '历史',
    actionText: '梳理脉络',
    icon: Layers,
    accentColor: {
      bg: 'bg-[#FCF8EE]',
      border: 'border-[#E5D7B7]',
      text: 'text-[#B45309]',
      hoverBorder: 'hover:border-[#B45309]',
    },
  },

  // 历史：历史知识点汇总（新工具）
  {
    id: 'history-summary',
    title: '历史知识点汇总',
    subject: 'history',
    subjectName: '历史',
    actionText: '查阅汇总',
    icon: BookmarkCheck,
    accentColor: {
      bg: 'bg-[#FDF4E7]',
      border: 'border-[#F8D5A3]',
      text: 'text-[#C25E00]',
      hoverBorder: 'hover:border-[#C25E00]',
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

  // 其他工具：默写表（点进去再次分为英语默写表和语文默写表）
  {
    id: 'dictation-sheet',
    title: '默写表',
    subject: 'other',
    subjectName: '其他工具',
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
  const [activeCategory, setActiveCategory] = useState<SubjectCategory>('all');

  const categories: { key: SubjectCategory; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'chinese', label: '语文' },
    { key: 'history', label: '历史' },
    { key: 'math', label: '数学' },
    { key: 'english', label: '英语' },
    { key: 'other', label: '其他工具' },
  ];

  const filteredTools = ALL_TOOLS.filter(
    (tool) => activeCategory === 'all' || tool.subject === activeCategory
  );

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col space-y-6">
      {/* 顶栏：欢迎标题与学科分类筛选栏 + 设备模式切换按钮 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8DFC9] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A33526] px-2 py-0.5 rounded-full bg-[#FAF1F0] border border-[#ECCDC7]">
              古韵学堂 · 学科工具库
            </span>
            <span className="text-xs text-[#8C7A68]">
              初中教学全场景辅助工具
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1B18] tracking-tight mt-1">
            学科工具中心
          </h1>
        </div>

        {/* 顶部右侧：设备模式切换按钮 + 分类过滤 */}
        <div className="flex flex-wrap items-center gap-3">
          {onSelectDeviceMode && (
            <div className="flex items-center bg-[#EFE8DC] p-1 rounded-xl border border-[#DDD0BE]">
              <button
                type="button"
                onClick={() => onSelectDeviceMode('desktop')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer ${
                  deviceMode === 'desktop'
                    ? 'bg-white text-[#8C2E22] shadow-xs'
                    : 'text-[#6A5A4A] hover:text-black'
                }`}
                title="切换为电脑版界面"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>电脑版</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectDeviceMode('mobile')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer ${
                  deviceMode === 'mobile'
                    ? 'bg-white text-[#8C2E22] shadow-xs'
                    : 'text-[#6A5A4A] hover:text-black'
                }`}
                title="切换为手机版界面"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>手机版</span>
              </button>
            </div>
          )}

          {/* 学科分类 Tab */}
          <div className="flex items-center gap-1 bg-[#EAE0CE] p-1 rounded-xl">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#8C2E22] shadow-xs'
                      : 'text-[#695C4C] hover:text-[#1F1B17]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 工具列表网格卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              className={`group relative bg-white rounded-2xl p-6 border-2 border-[#E2D8C8] ${tool.accentColor.hoverBorder} shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4`}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`w-12 h-12 rounded-xl ${tool.accentColor.bg} ${tool.accentColor.border} border flex items-center justify-center ${tool.accentColor.text} shadow-xs group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-serif font-bold px-2.5 py-1 rounded-full bg-[#FAF5EE] text-[#736353] border border-[#DDD0BC]">
                  {tool.subjectName}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-[#1E1B18] tracking-tight group-hover:text-[#A33526] transition-colors">
                  {tool.title}
                </h3>
              </div>

              <div className="pt-2 border-t border-[#F2ECE1] flex items-center justify-between text-xs font-bold text-[#736353] group-hover:text-[#A33526] transition-colors">
                <span>{tool.actionText}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ToolboxHome;
