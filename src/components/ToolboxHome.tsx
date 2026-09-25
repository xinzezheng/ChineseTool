import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Mic2,
  TrendingUp,
  Languages,
  FolderArchive,
  Layers,
  Sparkles,
  ChefHat,
} from 'lucide-react';

export type ToolType =
  | 'wenyan'
  | 'timeline'
  | 'decibel'
  | 'quadratic'
  | 'english'
  | 'english-resources'
  | 'lanzhou-noodle';

export type SubjectCategory = 'all' | 'chinese' | 'history' | 'math' | 'english' | 'other';

interface ToolboxHomeProps {
  onSelectTool: (tool: ToolType) => void;
}

interface ToolDefinition {
  id: ToolType;
  title: string;
  subject: 'chinese' | 'history' | 'math' | 'english' | 'other';
  subjectName: string;
  badge: string;
  desc: string;
  actionText: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: {
    bg: string;
    border: string;
    text: string;
    hoverBorder: string;
    badgeBg: string;
  };
}

const ALL_TOOLS: ToolDefinition[] = [
  // 语文
  {
    id: 'wenyan',
    title: '文言文研习',
    subject: 'chinese',
    subjectName: '语文',
    badge: '语文 · 古文研读',
    desc: '初中古诗文全篇通译、逐字注音解析与八类知识点库',
    actionText: '进入研习',
    icon: BookOpen,
    accentColor: {
      bg: 'bg-[#FAF3F2]',
      border: 'border-[#EED7D4]',
      text: 'text-[#A33526]',
      hoverBorder: 'hover:border-[#A33526]',
      badgeBg: 'bg-[#FAF3F2]',
    },
  },

  // 历史
  {
    id: 'timeline',
    title: '历史时间轴',
    subject: 'history',
    subjectName: '历史',
    badge: '历史 · 通史长卷',
    desc: '中国与世界历史对照横向画卷、权威历史版图与考点矩阵',
    actionText: '浏览画卷',
    icon: Clock,
    accentColor: {
      bg: 'bg-[#FAF5EC]',
      border: 'border-[#E8DFC9]',
      text: 'text-[#8A5A2B]',
      hoverBorder: 'hover:border-[#8A5A2B]',
      badgeBg: 'bg-[#FAF5EC]',
    },
  },

  // 数学
  {
    id: 'quadratic',
    title: '二次函数模拟图像',
    subject: 'math',
    subjectName: '数学',
    badge: '数学 · 数形结合',
    desc: '解析式动态演变、顶点对称轴与典型中考几何代数模型',
    actionText: '开始模拟',
    icon: TrendingUp,
    accentColor: {
      bg: 'bg-[#EFF5FC]',
      border: 'border-[#D0E2F7]',
      text: 'text-[#2B4C7E]',
      hoverBorder: 'hover:border-[#2B4C7E]',
      badgeBg: 'bg-[#EFF5FC]',
    },
  },

  // 英语：秒级中英双向翻译器
  {
    id: 'english',
    title: '秒级中英双向翻译器',
    subject: 'english',
    subjectName: '英语',
    badge: '英语 · 秒级双向直出',
    desc: '中英双向即时秒级互译、标准英式发音(en-GB)、音标解析、中考重点词汇提取与句法考点拆解',
    actionText: '立即翻译',
    icon: Languages,
    accentColor: {
      bg: 'bg-[#FAF3F2]',
      border: 'border-[#EED7D4]',
      text: 'text-[#8C2E22]',
      hoverBorder: 'hover:border-[#8C2E22]',
      badgeBg: 'bg-[#FAF3F2]',
    },
  },

  // 英语：英语资料
  {
    id: 'english-resources',
    title: '英语资料',
    subject: 'english',
    subjectName: '英语',
    badge: '英语 · 单元资料库',
    desc: '按 Unit 严格排序：包含单词（视频格式）、课文与阳光学评三大分类，支持自由导入',
    actionText: '查看资料',
    icon: FolderArchive,
    accentColor: {
      bg: 'bg-[#F0FDF4]',
      border: 'border-[#BBF7D0]',
      text: 'text-[#16A34A]',
      hoverBorder: 'hover:border-[#16A34A]',
      badgeBg: 'bg-[#F0FDF4]',
    },
  },

  // 其他工具：分贝检测仪
  {
    id: 'decibel',
    title: '分贝检测仪',
    subject: 'other',
    subjectName: '其他工具',
    badge: '其他工具 · 声学感知',
    desc: '麦克风实时环境噪音监测与自适应色阶反馈',
    actionText: '开启检测',
    icon: Mic2,
    accentColor: {
      bg: 'bg-[#EDF7F2]',
      border: 'border-[#CDE5D8]',
      text: 'text-[#0D9488]',
      hoverBorder: 'hover:border-[#0D9488]',
      badgeBg: 'bg-[#EDF7F2]',
    },
  },

  // 传统饮食文化：100% 正宗兰州牛肉拉面秘方 (A选项)
  {
    id: 'lanzhou-noodle',
    title: '兰州牛肉拉面秘方 (A选项)',
    subject: 'other',
    subjectName: '传统文化与食养',
    badge: '百年非遗 · A选项秘制方子',
    desc: '100% 正宗兰州拉面 A选项：煮肉煨汤二十四味天然香料配方、智能克重换算、君臣佐使与古法吊清汤系统',
    actionText: '研习秘方',
    icon: ChefHat,
    accentColor: {
      bg: 'bg-[#FAF3F0]',
      border: 'border-[#ECD7D0]',
      text: 'text-[#8C2E22]',
      hoverBorder: 'hover:border-[#8C2E22]',
      badgeBg: 'bg-[#FAF3F0]',
    },
  },
];

export const ToolboxHome: React.FC<ToolboxHomeProps> = ({ onSelectTool }) => {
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
      {/* 标题区 */}
      <div className="w-full mb-6">
        <h1 className="text-2xl sm:text-3xl font-classical font-bold text-[#1F1C18] tracking-wider antialiased">
          学习工具箱
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-[#7A6E5E] font-serif">
          多维学科辅助平台 · 严格按科目分类（语文、历史、数学、英语、其他工具）
        </p>
        <div className="mt-3 w-10 h-0.5 bg-[#A33526] rounded-full" />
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
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.id}
              id={`tool-card-${tool.id}`}
              onClick={() => onSelectTool(tool.id)}
              className={`group cursor-pointer bg-[#FDFCFA] hover:bg-white border border-[#E3D9CB] ${tool.accentColor.hoverBorder} rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left`}
            >
              <div className="space-y-4">
                <div
                  className={`w-12 h-12 rounded-xl ${tool.accentColor.bg} border ${tool.accentColor.border} ${tool.accentColor.text} flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-sans px-2 py-0.5 rounded-full ${tool.accentColor.badgeBg} ${tool.accentColor.text} font-bold border ${tool.accentColor.border}`}
                    >
                      {tool.badge}
                    </span>
                  </div>

                  <h2
                    className={`text-lg font-classical font-bold text-[#1F1C18] group-hover:${tool.accentColor.text} transition-colors tracking-wide antialiased mt-2`}
                  >
                    {tool.title}
                  </h2>
                  <p className="text-xs text-[#7A6E5E] font-serif mt-1 line-clamp-2">
                    {tool.desc}
                  </p>
                </div>
              </div>

              <div
                className={`pt-4 mt-5 border-t border-[#F0E8DC] flex items-center justify-between text-xs font-classical font-bold ${tool.accentColor.text}`}
              >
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
