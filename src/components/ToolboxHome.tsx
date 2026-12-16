import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Languages,
  FileSpreadsheet,
  Map,
  Landmark,
  Layers,
  Smartphone,
  Monitor,
  Feather,
  BookmarkCheck,
  Scale,
  Atom,
  Timer,
  FileCheck,
  FlaskConical,
  BookMarked,
  ClipboardList,
  BookText,
  Sun,
  Moon
} from 'lucide-react';
import { preloadTool } from '../utils/toolLoaders';

export type ToolType =
  | 'wenyan'
  | 'gushi'
  | 'mingzhu'
  | 'english'
  | 'english-reading-vocab'
  | 'daofa-choice'
  | 'daofa-essay'
  | 'daofa-outline'
  | 'timeline'
  | 'history-territory'
  | 'history-system'
  | 'history-context'
  | 'history-summary'
  | 'history-template'
  | 'chemistry-mass'
  | 'periodic-table'
  | 'chemical-formula'
  | 'chemistry-summary'
  | 'dictation-sheet'
  | 'pomodoro';

export type SubjectCategory = 'all' | 'chinese' | 'english' | 'politics' | 'history' | 'chemistry' | 'other';

interface ToolboxHomeProps {
  onSelectTool: (tool: ToolType) => void;
  deviceMode?: 'mobile' | 'desktop';
  onSelectDeviceMode?: (mode: 'mobile' | 'desktop') => void;
  activeCategory?: SubjectCategory;
  onSelectCategory?: (category: SubjectCategory) => void;
  themeMode?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

interface ToolDefinition {
  id: ToolType;
  title: string;
  subject: 'chinese' | 'english' | 'politics' | 'history' | 'chemistry' | 'other';
  subjectName: string;
  actionText: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: {
    bg: string;
    border: string;
    text: string;
    hoverBorder: string;
    badge: string;
    actionText: string;
  };
}

// 严格按照科目顺序排列：语 -> 英 -> 历史 -> 化学 -> 其他工具
// 颜色规范：语文红色、英语粉色、历史黄色、化学紫色、其他工具黑色
const ALL_TOOLS: ToolDefinition[] = [
  // ================= 1. 语文（红色） =================
  {
    id: 'wenyan',
    title: '文言文研习',
    subject: 'chinese',
    subjectName: '语文',
    actionText: '进入研习',
    icon: BookOpen,
    accentColor: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      hoverBorder: 'hover:border-red-600',
      badge: 'bg-red-50 text-red-700 border-red-200',
      actionText: 'text-red-700 group-hover:text-red-800',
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
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      hoverBorder: 'hover:border-red-600',
      badge: 'bg-red-50 text-red-700 border-red-200',
      actionText: 'text-red-700 group-hover:text-red-800',
    },
  },
  {
    id: 'mingzhu',
    title: '名著',
    subject: 'chinese',
    subjectName: '语文',
    actionText: '研读名著',
    icon: BookMarked,
    accentColor: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      hoverBorder: 'hover:border-red-600',
      badge: 'bg-red-50 text-red-700 border-red-200',
      actionText: 'text-red-700 group-hover:text-red-800',
    },
  },

  // ================= 2. 英语（粉色） =================
  {
    id: 'english',
    title: '翻译',
    subject: 'english',
    subjectName: '英语',
    actionText: '开始翻译',
    icon: Languages,
    accentColor: {
      bg: 'bg-pink-50',
      border: 'border-pink-200',
      text: 'text-pink-600',
      hoverBorder: 'hover:border-pink-500',
      badge: 'bg-pink-50 text-pink-600 border-pink-200',
      actionText: 'text-pink-600 group-hover:text-pink-700',
    },
  },
  {
    id: 'english-reading-vocab',
    title: '阅读生词默写',
    subject: 'english',
    subjectName: '英语',
    actionText: '制作背诵纸',
    icon: BookOpen,
    accentColor: {
      bg: 'bg-pink-50',
      border: 'border-pink-200',
      text: 'text-pink-600',
      hoverBorder: 'hover:border-pink-500',
      badge: 'bg-pink-50 text-pink-600 border-pink-200',
      actionText: 'text-pink-600 group-hover:text-pink-700',
    },
  },

  // ================= 3. 道法/政治（蓝色/青色） =================
  {
    id: 'daofa-choice',
    title: '道法选择题',
    subject: 'politics',
    subjectName: '道法',
    actionText: '开始练习',
    icon: Scale,
    accentColor: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      hoverBorder: 'hover:border-blue-600',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      actionText: 'text-blue-700 group-hover:text-blue-800',
    },
  },
  {
    id: 'daofa-essay',
    title: '道法大题',
    subject: 'politics',
    subjectName: '道法',
    actionText: '查看大题',
    icon: ClipboardList,
    accentColor: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      hoverBorder: 'hover:border-blue-600',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      actionText: 'text-blue-700 group-hover:text-blue-800',
    },
  },
  {
    id: 'daofa-outline',
    title: '道法知识提纲',
    subject: 'politics',
    subjectName: '道法',
    actionText: '查阅提纲',
    icon: BookText,
    accentColor: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      hoverBorder: 'hover:border-blue-600',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      actionText: 'text-blue-700 group-hover:text-blue-800',
    },
  },

  // ================= 4. 历史（黄色 / 琥珀黄） =================
  {
    id: 'timeline',
    title: '历史时间轴',
    subject: 'history',
    subjectName: '历史',
    actionText: '浏览画卷',
    icon: Clock,
    accentColor: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      hoverBorder: 'hover:border-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      actionText: 'text-amber-700 group-hover:text-amber-800',
    },
  },
  {
    id: 'history-territory',
    title: '历史版图',
    subject: 'history',
    subjectName: '历史',
    actionText: '查看版图',
    icon: Map,
    accentColor: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      hoverBorder: 'hover:border-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      actionText: 'text-amber-700 group-hover:text-amber-800',
    },
  },
  {
    id: 'history-system',
    title: '历史制度',
    subject: 'history',
    subjectName: '历史',
    actionText: '研析制度',
    icon: Landmark,
    accentColor: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      hoverBorder: 'hover:border-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      actionText: 'text-amber-700 group-hover:text-amber-800',
    },
  },
  {
    id: 'history-context',
    title: '历史脉络',
    subject: 'history',
    subjectName: '历史',
    actionText: '梳理脉络',
    icon: Layers,
    accentColor: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      hoverBorder: 'hover:border-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      actionText: 'text-amber-700 group-hover:text-amber-800',
    },
  },
  {
    id: 'history-summary',
    title: '历史知识点汇总',
    subject: 'history',
    subjectName: '历史',
    actionText: '查阅汇总',
    icon: BookmarkCheck,
    accentColor: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      hoverBorder: 'hover:border-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      actionText: 'text-amber-700 group-hover:text-amber-800',
    },
  },
  {
    id: 'history-template',
    title: '历史答题模板',
    subject: 'history',
    subjectName: '历史',
    actionText: '查看模板',
    icon: FileCheck,
    accentColor: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      hoverBorder: 'hover:border-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      actionText: 'text-amber-700 group-hover:text-amber-800',
    },
  },

  // ================= 4. 化学（紫色） =================
  {
    id: 'chemistry-mass',
    title: '化学质量',
    subject: 'chemistry',
    subjectName: '化学',
    actionText: '质量运算',
    icon: Scale,
    accentColor: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      hoverBorder: 'hover:border-purple-600',
      badge: 'bg-purple-50 text-purple-700 border-purple-200',
      actionText: 'text-purple-700 group-hover:text-purple-800',
    },
  },
  {
    id: 'periodic-table',
    title: '元素周期表',
    subject: 'chemistry',
    subjectName: '化学',
    actionText: '全景操作',
    icon: Atom,
    accentColor: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      hoverBorder: 'hover:border-purple-600',
      badge: 'bg-purple-50 text-purple-700 border-purple-200',
      actionText: 'text-purple-700 group-hover:text-purple-800',
    },
  },
  {
    id: 'chemical-formula',
    title: '化学式',
    subject: 'chemistry',
    subjectName: '化学',
    actionText: '查方程式',
    icon: FlaskConical,
    accentColor: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      hoverBorder: 'hover:border-purple-600',
      badge: 'bg-purple-50 text-purple-700 border-purple-200',
      actionText: 'text-purple-700 group-hover:text-purple-800',
    },
  },
  {
    id: 'chemistry-summary',
    title: '化学重要知识点',
    subject: 'chemistry',
    subjectName: '化学',
    actionText: '查阅汇总',
    icon: BookmarkCheck,
    accentColor: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      hoverBorder: 'hover:border-purple-600',
      badge: 'bg-purple-50 text-purple-700 border-purple-200',
      actionText: 'text-purple-700 group-hover:text-purple-800',
    },
  },

  // ================= 6. 其他工具（黑色） =================
  {
    id: 'dictation-sheet',
    title: '默写表',
    subject: 'other',
    subjectName: '其他工具',
    actionText: '制作默写表',
    icon: FileSpreadsheet,
    accentColor: {
      bg: 'bg-stone-100',
      border: 'border-stone-300',
      text: 'text-stone-900',
      hoverBorder: 'hover:border-black',
      badge: 'bg-stone-100 text-stone-900 border-stone-300',
      actionText: 'text-stone-900 group-hover:text-black',
    },
  },
  {
    id: 'pomodoro',
    title: '专注番茄钟',
    subject: 'other',
    subjectName: '其他工具',
    actionText: '开启沉浸专注',
    icon: Timer,
    accentColor: {
      bg: 'bg-stone-100',
      border: 'border-stone-300',
      text: 'text-stone-900',
      hoverBorder: 'hover:border-black',
      badge: 'bg-stone-100 text-stone-900 border-stone-300',
      actionText: 'text-stone-900 group-hover:text-black',
    },
  },
];

// 分类及其定制专属配色
const CATEGORY_CONFIG: {
  key: SubjectCategory;
  label: string;
  activeClass: string;
  inactiveClass: string;
}[] = [
  {
    key: 'all',
    label: '全部',
    activeClass: 'bg-black text-white border-black shadow-xs',
    inactiveClass: 'bg-white text-stone-700 border-stone-300 hover:border-black hover:text-black',
  },
  {
    key: 'chinese',
    label: '语文',
    activeClass: 'bg-red-600 text-white border-red-600 shadow-xs',
    inactiveClass: 'bg-white text-red-700 border-red-200 hover:border-red-600 hover:text-red-700 hover:bg-red-50/50',
  },
  {
    key: 'english',
    label: '英语',
    activeClass: 'bg-pink-500 text-white border-pink-500 shadow-xs',
    inactiveClass: 'bg-white text-pink-600 border-pink-200 hover:border-pink-500 hover:text-pink-600 hover:bg-pink-50/50',
  },
  {
    key: 'politics',
    label: '道法',
    activeClass: 'bg-blue-600 text-white border-blue-600 shadow-xs',
    inactiveClass: 'bg-white text-blue-700 border-blue-200 hover:border-blue-600 hover:text-blue-700 hover:bg-blue-50/50',
  },
  {
    key: 'history',
    label: '历史',
    activeClass: 'bg-amber-500 text-white border-amber-500 shadow-xs',
    inactiveClass: 'bg-white text-amber-700 border-amber-200 hover:border-amber-500 hover:text-amber-700 hover:bg-amber-50/50',
  },
  {
    key: 'chemistry',
    label: '化学',
    activeClass: 'bg-purple-600 text-white border-purple-600 shadow-xs',
    inactiveClass: 'bg-white text-purple-700 border-purple-200 hover:border-purple-600 hover:text-purple-700 hover:bg-purple-50/50',
  },
  {
    key: 'other',
    label: '其他工具',
    activeClass: 'bg-black text-white border-black shadow-xs',
    inactiveClass: 'bg-white text-stone-800 border-stone-300 hover:border-black hover:text-black hover:bg-stone-50',
  },
];

export const ToolboxHome: React.FC<ToolboxHomeProps> = ({
  onSelectTool,
  deviceMode = 'desktop',
  onSelectDeviceMode,
  activeCategory: propCategory,
  onSelectCategory,
  themeMode = 'light',
  onToggleTheme,
}) => {
  const [internalCategory, setInternalCategory] = useState<SubjectCategory>('all');

  const activeCategory = propCategory !== undefined ? propCategory : internalCategory;

  const handleCategorySelect = (cat: SubjectCategory) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else {
      setInternalCategory(cat);
    }
  };

  const filteredTools = ALL_TOOLS.filter(
    (tool) => activeCategory === 'all' || tool.subject === activeCategory
  );

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col space-y-6">
      {/* 顶栏：欢迎标题与学科分类筛选栏 + 设备模式切换按钮 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8DFC9] pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1B18] tracking-tight">
            学科工具中心
          </h1>
        </div>

        {/* 顶部右侧：明暗模式切换 + 设备模式切换按钮 */}
        <div className="flex flex-wrap items-center gap-3">
          {onToggleTheme && (
            <div className="flex items-center bg-[#EFE8DC] p-1 rounded-xl border border-[#DDD0BE]">
              <button
                type="button"
                onClick={() => {
                  if (themeMode !== 'light') onToggleTheme();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer ${
                  themeMode === 'light'
                    ? 'bg-white text-[#8C2E22] shadow-xs'
                    : 'text-[#6A5A4A] hover:text-black'
                }`}
                title="切换为亮光模式"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>亮光</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (themeMode !== 'dark') onToggleTheme();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer ${
                  themeMode === 'dark'
                    ? 'bg-white text-[#8C2E22] shadow-xs'
                    : 'text-[#6A5A4A] hover:text-black'
                }`}
                title="切换为暗光模式"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>暗光</span>
              </button>
            </div>
          )}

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
        </div>
      </div>

      {/* 学科分类选项卡：语文、英语、历史、化学、其他工具，分类按钮色彩严格对应 */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORY_CONFIG.map((cat) => {
          const isActive = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => handleCategorySelect(cat.key)}
              className={`px-4 py-2 rounded-xl text-sm font-sans font-bold transition-all whitespace-nowrap cursor-pointer border ${
                isActive ? cat.activeClass : cat.inactiveClass
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 工具卡片列表网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filteredTools.map((tool, index) => {
          const Icon = tool.icon;
          const staggerClass = `stagger-${Math.min(index + 1, 12)}`;
          return (
            <div
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              onMouseEnter={() => preloadTool(tool.id)}
              onTouchStart={() => preloadTool(tool.id)}
              className={`group bg-white rounded-2xl border-2 ${tool.accentColor.border} ${tool.accentColor.hoverBorder} p-5 flex flex-col justify-between hover:shadow-lg transition-all duration-300 cursor-pointer space-y-4 animate-card-pop card-interactive ${staggerClass}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`p-3 rounded-xl ${tool.accentColor.bg} ${tool.accentColor.text} group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${tool.accentColor.badge}`}>
                    {tool.subjectName}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-serif font-bold text-[#1E1B18] group-hover:text-black transition-colors">
                    {tool.title}
                  </h3>
                </div>
              </div>

              <div className={`pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-bold ${tool.accentColor.actionText} group-hover:translate-x-1 transition-transform`}>
                <span>{tool.actionText}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
