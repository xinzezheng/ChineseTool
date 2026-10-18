import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ListOrdered,
  X,
  FileText,
  Table as TableIcon,
  Sparkles,
  Layers,
  FileDown
} from 'lucide-react';
import {
  HistoryKnowledgeItem,
  WORLD_HISTORY_LESSONS,
  INITIAL_KNOWLEDGE_SUMMARY_DATA,
  KnowledgeCategoryType
} from '../data/historyKnowledgeSummaryData';
import { VisualChartRenderer } from './VisualChartRenderer';
import { HistoryKnowledgeA4Export } from './HistoryKnowledgeA4Export';

interface HistoryKnowledgeSummaryProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

// 预设主题色彩映射
const COLOR_THEMES = {
  red: {
    headerBg: 'bg-gradient-to-r from-red-700 to-rose-700 text-white',
    border: 'border-red-200',
    highlightCol: 'bg-red-50/60 font-medium text-red-900',
    badge: 'bg-white/90 text-red-800'
  },
  blue: {
    headerBg: 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white',
    border: 'border-blue-200',
    highlightCol: 'bg-blue-50/60 font-medium text-blue-900',
    badge: 'bg-white/90 text-blue-800'
  },
  emerald: {
    headerBg: 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white',
    border: 'border-emerald-200',
    highlightCol: 'bg-emerald-50/60 font-medium text-emerald-900',
    badge: 'bg-white/90 text-emerald-800'
  },
  purple: {
    headerBg: 'bg-gradient-to-r from-purple-700 to-indigo-800 text-white',
    border: 'border-purple-200',
    highlightCol: 'bg-purple-50/60 font-medium text-purple-900',
    badge: 'bg-white/90 text-purple-800'
  },
  amber: {
    headerBg: 'bg-gradient-to-r from-amber-700 to-orange-700 text-white',
    border: 'border-amber-200',
    highlightCol: 'bg-amber-50/60 font-medium text-amber-900',
    badge: 'bg-white/90 text-amber-800'
  },
  rose: {
    headerBg: 'bg-gradient-to-r from-rose-700 to-red-800 text-white',
    border: 'border-rose-200',
    highlightCol: 'bg-rose-50/60 font-medium text-rose-900',
    badge: 'bg-white/90 text-rose-800'
  },
  cyan: {
    headerBg: 'bg-gradient-to-r from-teal-700 to-cyan-700 text-white',
    border: 'border-cyan-200',
    highlightCol: 'bg-cyan-50/60 font-medium text-cyan-900',
    badge: 'bg-white/90 text-teal-800'
  }
};

const CATEGORY_LABELS: Record<KnowledgeCategoryType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  major: { label: '大分类', icon: Layers },
  text: { label: '文字', icon: FileText },
  table: { label: '表格', icon: TableIcon },
  formula: { label: '公式', icon: Sparkles }
};

interface ParsedKnowledgeBox {
  label?: string;
  value?: string;
  content: string;
}

// 智能分框算法：
// 1. 换行的优先级大于冒号
// 2. 如果连续行带序号（1. 2. 3. 或 ① ② 或 *），与前导标题合并为完整条目框
// 3. 如果单行内有逗号/分号且两边各带独立冒号（如“工业革命开始标志：...，工业革命标志：...”），以标点为准分裂为两个框
function parseKnowledgeTextToBoxes(text: string): ParsedKnowledgeBox[] {
  const result: ParsedKnowledgeBox[] = [];
  const rawParagraphs = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);

  let i = 0;
  while (i < rawParagraphs.length) {
    const line = rawParagraphs[i];

    // 检查本行后面是否紧随序号子项列表
    const bullets: string[] = [];
    let j = i + 1;
    while (j < rawParagraphs.length) {
      const nextLine = rawParagraphs[j];
      if (/^(\d+[\.、\)]|[①②③④⑤⑥⑦⑧⑨⑩]|\*|\-|•)/.test(nextLine)) {
        bullets.push(nextLine);
        j++;
      } else {
        break;
      }
    }

    if (bullets.length > 0) {
      const colonMatch = line.match(/^([^：:]{2,25})[：:](.*)$/);
      const fullContent = [line, ...bullets].join('\n');
      if (colonMatch) {
        result.push({
          label: colonMatch[1] + '：',
          value: colonMatch[2] ? colonMatch[2] + '\n' + bullets.join('\n') : bullets.join('\n'),
          content: fullContent
        });
      } else {
        result.push({
          content: fullContent
        });
      }
      i = j;
      continue;
    }

    // 单行检查：是否包含多个用标点隔开且都有冒号的知识点短语
    const commaParts = line.split(/[，,；;]/).map((s) => s.trim()).filter(Boolean);
    const partsWithColon = commaParts.filter((s) => /[:：]/.test(s));

    if (partsWithColon.length >= 2 && partsWithColon.length === commaParts.length) {
      for (const part of commaParts) {
        const cMatch = part.match(/^([^：:]{2,25})[：:](.*)$/);
        if (cMatch) {
          result.push({
            label: cMatch[1] + '：',
            value: cMatch[2],
            content: part
          });
        } else {
          result.push({
            content: part
          });
        }
      }
      i++;
      continue;
    }

    // 普通行
    const colonMatch = line.match(/^([^：:]{2,25})[：:](.*)$/);
    if (colonMatch) {
      result.push({
        label: colonMatch[1] + '：',
        value: colonMatch[2],
        content: line
      });
    } else {
      result.push({
        content: line
      });
    }
    i++;
  }

  return result;
}

export const HistoryKnowledgeSummary: React.FC<HistoryKnowledgeSummaryProps> = ({
  onBack,
}) => {
  // 加载知识点列表
  const [items] = useState<HistoryKnowledgeItem[]>(INITIAL_KNOWLEDGE_SUMMARY_DATA);

  // 当前选中的课时：0 表示“全部 22 课”，1-22 表示具体课时
  const [selectedLessonId, setSelectedLessonId] = useState<number>(0);

  // 分类筛选状态：全部 | 大分类 | 文字 | 表格 | 公式
  const [selectedCategory, setSelectedCategory] = useState<'all' | KnowledgeCategoryType>('all');

  // 折叠状态记录
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});

  // 复制反馈状态
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 目录弹窗状态 (1~22竖向表格目录，只需课时和名称)
  const [isDirectoryOpen, setIsDirectoryOpen] = useState<boolean>(false);

  // 知识点导出模式状态 (开启后方框整体缩小，左上角显示勾选框，右下角显示绿色打勾悬浮按钮)
  const [isExportSelectMode, setIsExportSelectMode] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isA4PageOpen, setIsA4PageOpen] = useState<boolean>(false);

  // 勾选/取消勾选单个知识点
  const toggleSelectItem = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 全选当前可见知识点
  const handleSelectAllVisible = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      filteredItems.forEach((it) => next.add(it.id));
      return next;
    });
  };

  // 清空已勾选知识点
  const handleClearSelected = () => {
    setSelectedIds(new Set());
  };

  // 切换折叠
  const toggleCollapse = (id: string) => {
    setCollapsedMap((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // 复制知识点内容
  const handleCopyItem = (item: HistoryKnowledgeItem) => {
    const lesson = WORLD_HISTORY_LESSONS.find((l) => l.id === item.lessonId);
    let text = `【${lesson ? `${lesson.lessonNum} ${lesson.title}` : ''}】${item.title}\n\n`;

    if (item.text) {
      text += item.text + '\n\n';
    }

    if (item.tableData) {
      text += item.tableData.headers.join('\t') + '\n';
      item.tableData.rows.forEach((row) => {
        text += row.join('\t') + '\n';
      });
      if (item.tableData.note) text += `\n${item.tableData.note}\n`;
    }

    if (item.codeDiagram) {
      text += `\n【公式图表】:\n${item.codeDiagram.code}\n`;
    }

    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  // 每节课拥有的知识点数量统计
  const lessonCounts = useMemo(() => {
    const counts: { [lessonId: number]: number } = {};
    items.forEach((item) => {
      counts[item.lessonId] = (counts[item.lessonId] || 0) + 1;
    });
    return counts;
  }, [items]);

  // 根据课时和分类共同过滤知识点列表
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // 课时过滤
      if (selectedLessonId !== 0 && item.lessonId !== selectedLessonId) {
        return false;
      }
      // 分类过滤（大分类、文字、表格、公式）
      if (selectedCategory !== 'all' && item.type !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [items, selectedLessonId, selectedCategory]);

  // 若已进入 A4 黑白打印页面，全屏切换展示
  if (isA4PageOpen) {
    const exportList = items.filter((it) => selectedIds.has(it.id));
    return (
      <HistoryKnowledgeA4Export
        selectedItems={exportList.length > 0 ? exportList : filteredItems}
        onBack={() => setIsA4PageOpen(false)}
      />
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] flex flex-col font-sans select-none pb-12">
      {/* 顶部极简导航栏 */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8DEC9] shadow-2xs py-1.5 md:py-3.5 px-2.5 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* 左侧：返回按钮 + 标题 */}
          <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
            <button
              type="button"
              onClick={onBack}
              className="p-1 md:py-2 md:px-3 rounded-lg md:rounded-xl bg-white hover:bg-[#F3ECE0] text-[#7C2D12] border border-[#DDD0BC] transition-all cursor-pointer shadow-xs active:scale-95 flex items-center gap-1 text-xs md:text-sm font-bold shrink-0"
              title="返回学科工具中心"
            >
              <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#8C2E22]" />
              <span className="hidden sm:inline">返回</span>
            </button>

            <h1 className="text-sm md:text-xl lg:text-2xl font-bold font-serif text-[#1F1C18] truncate">
              历史知识点汇总
            </h1>
          </div>

          {/* 右侧：分类筛选（大分类 / 文字 / 表格 / 公式） + 目录按钮 */}
          <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
            {/* 分类筛选器：全部 | 大分类 | 文字 | 表格 | 公式 */}
            <div className="flex items-center bg-[#EAE0CE] p-0.5 md:p-1 rounded-lg md:rounded-xl">
              {[
                { key: 'all', label: '全部' },
                { key: 'major', label: '大分类' },
                { key: 'text', label: '文字' },
                { key: 'table', label: '表格' },
                { key: 'formula', label: '公式' }
              ].map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.key as 'all' | KnowledgeCategoryType);
                      if (cat.key === 'major') {
                        // 切换到大分类时默认切回全部22课，方便一次性饱览4大表格
                        setSelectedLessonId(0);
                      }
                    }}
                    className={`px-1.5 py-0.5 md:px-3 md:py-1.5 rounded md:rounded-lg text-[10px] md:text-xs lg:text-sm font-serif font-bold transition-all cursor-pointer whitespace-nowrap ${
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

            {/* 目录按钮 */}
            <button
              type="button"
              onClick={() => setIsDirectoryOpen(true)}
              className="flex items-center gap-1 px-2 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl bg-white hover:bg-[#F5EDE1] text-[#8C2E22] border border-[#DDD0BC] text-xs md:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
              title="查看1~22课目录"
            >
              <ListOrdered className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#8C2E22]" />
              <span>目录</span>
            </button>

            {/* 右上角导出按钮 */}
            <button
              type="button"
              onClick={() => {
                setIsExportSelectMode((prev) => {
                  const next = !prev;
                  if (next && selectedIds.size === 0) {
                    setSelectedIds(new Set(filteredItems.map((it) => it.id)));
                  }
                  return next;
                });
              }}
              className={`flex items-center gap-1 px-2 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl text-xs md:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-95 whitespace-nowrap ${
                isExportSelectMode
                  ? 'bg-emerald-700 text-white border border-emerald-700 shadow-md ring-2 ring-emerald-300'
                  : 'bg-white hover:bg-[#F5EDE1] text-[#8C2E22] border border-[#DDD0BC]'
              }`}
              title="勾选知识点并导出为A4黑白打印页"
            >
              <FileDown className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{isExportSelectMode ? '退出选择' : '导出'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 导出勾选模式提示与快捷工具栏 */}
      {isExportSelectMode && (
        <div className="bg-emerald-50 border-b border-emerald-200 py-1.5 md:py-2 px-2.5 sm:px-6 md:px-8 flex flex-wrap items-center justify-between gap-2 text-xs md:text-sm font-sans text-emerald-900 animate-in fade-in duration-200 sticky top-[49px] md:top-[65px] z-25 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>导出勾选模式：</span>
            </span>
            <span className="text-emerald-800">
              已选中 <strong className="font-mono text-emerald-950 font-black">{selectedIds.size}</strong> 项知识点
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={handleSelectAllVisible}
              className="px-2 py-0.5 rounded bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold cursor-pointer transition-colors"
            >
              全选当前显示 ({filteredItems.length})
            </button>
            <button
              type="button"
              onClick={handleClearSelected}
              className="px-2 py-0.5 rounded bg-white hover:bg-red-50 text-stone-700 hover:text-red-700 border border-stone-300 font-bold cursor-pointer transition-colors"
            >
              清空勾选
            </button>
            <button
              type="button"
              onClick={() => setIsExportSelectMode(false)}
              className="px-2 py-0.5 rounded bg-stone-200 hover:bg-stone-300 text-stone-700 font-bold cursor-pointer transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      )}

      {/* 22课时横向滚动导航条（手机端小而紧凑，电脑端大而舒适） */}
      <div className="bg-[#FAF3E8] border-b border-[#E8DEC9] py-1.5 md:py-3 px-2.5 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 md:gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedLessonId(0)}
            className={`px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl text-[11px] md:text-sm font-serif font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedLessonId === 0
                ? 'bg-[#8C2E22] text-white shadow-xs'
                : 'bg-white text-[#6B5A49] border border-[#DDD0BC] hover:border-[#8C2E22]'
            }`}
          >
            <span>全部 22 课</span>
            {items.length > 0 && (
              <span
                className={`text-[9px] md:text-xs px-1.5 py-0.2 rounded-full font-sans ${
                  selectedLessonId === 0 ? 'bg-white/20 text-white' : 'bg-[#EAE0CE] text-[#554738]'
                }`}
              >
                {items.length}
              </span>
            )}
          </button>

          {WORLD_HISTORY_LESSONS.map((lesson) => {
            const count = lessonCounts[lesson.id] || 0;
            const isSelected = selectedLessonId === lesson.id;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedLessonId(lesson.id)}
                className={`px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl text-[11px] md:text-sm font-serif font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#8C2E22] text-white shadow-xs'
                    : 'bg-white text-[#5C4D3E] border border-[#DDD0BC] hover:border-[#8C2E22]'
                }`}
                title={`${lesson.lessonNum} ${lesson.title}`}
              >
                <span>{lesson.lessonNum}</span>
                <span className="hidden md:inline font-normal text-xs truncate max-w-[140px]">
                  {lesson.title}
                </span>
                {count > 0 && (
                  <span
                    className={`text-[9px] md:text-xs px-1.5 py-0.2 rounded-full font-sans font-bold ${
                      isSelected ? 'bg-white text-[#8C2E22]' : 'bg-[#FAF0E4] text-[#B45309]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 主展示区（手机端紧凑省空间，电脑端大比例舒适阅读） */}
      <main className="max-w-7xl w-full mx-auto px-2.5 sm:px-6 md:px-8 py-3.5 md:py-7 space-y-4 md:space-y-7 flex-1">
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center text-[#786A5A] text-sm md:text-base font-serif space-y-3">
            <p>当前课时暂无该分类的知识点</p>
            {selectedCategory === 'major' && selectedLessonId !== 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedLessonId(0)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#8C2E22] text-white text-xs md:text-sm font-bold shadow-xs hover:bg-[#742318] transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>切换至【全部 22 课】查看全部 4 大核心汇总表</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 md:space-y-7">
            {filteredItems.map((item) => {
              const themeStyle = COLOR_THEMES[item.colorTheme] || COLOR_THEMES.blue;
              const isCollapsed = !!collapsedMap[item.id];
              const lesson = WORLD_HISTORY_LESSONS.find((l) => l.id === item.lessonId);
              const catInfo = CATEGORY_LABELS[item.type] || CATEGORY_LABELS.text;
              const isChecked = selectedIds.has(item.id);

              return (
                <article
                  key={item.id}
                  onClick={() => {
                    if (isExportSelectMode) {
                      toggleSelectItem(item.id);
                    }
                  }}
                  className={`bg-white rounded-xl md:rounded-2xl border md:border-2 ${themeStyle.border} shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col relative ${
                    isExportSelectMode
                      ? 'scale-[0.96] ring-2 ring-emerald-500/50 shadow-md cursor-pointer'
                      : ''
                  }`}
                >
                  {/* 导出模式时在左侧每个方框左上角添加一个方框用来勾选 */}
                  {isExportSelectMode && (
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSelectItem(item.id);
                      }}
                      className="absolute top-2.5 left-2.5 md:top-3.5 md:left-3.5 z-20 cursor-pointer"
                    >
                      <div
                        className={`w-5 h-5 md:w-6 md:h-6 rounded border-2 flex items-center justify-center transition-all shadow-xs ${
                          isChecked
                            ? 'bg-emerald-600 border-white text-white scale-105'
                            : 'bg-white/95 border-stone-400 hover:border-emerald-600'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[3]" />}
                      </div>
                    </div>
                  )}

                  {/* 卡片头部（课时 + 分类标签 + 标题） */}
                  <div className={`p-3 md:p-5 md:px-6 ${themeStyle.headerBg} flex flex-wrap items-center justify-between gap-2 md:gap-3 ${isExportSelectMode ? 'pl-9 md:pl-12' : ''}`}>
                    <div className="flex items-center gap-2 md:gap-3 min-w-0">
                      <div>
                        <div className="flex items-center gap-1.5 md:gap-2 mb-1">
                          {lesson && (
                            <span className="text-[10px] md:text-xs font-bold px-2 md:px-2.5 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs border border-white/25 truncate max-w-[200px] md:max-w-none">
                              {lesson.lessonNum} · {lesson.title}
                            </span>
                          )}
                          {/* 分类标签：大分类 / 文字 / 表格 / 公式 */}
                          <span className={`text-[9px] md:text-xs font-bold px-2 py-0.5 rounded-full ${themeStyle.badge}`}>
                            {catInfo.label}
                          </span>
                        </div>
                        <h2 className="text-sm md:text-lg lg:text-xl font-bold font-serif tracking-tight text-white leading-snug">
                          {item.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 md:gap-2.5">
                      {/* 一键复制按钮 */}
                      <button
                        type="button"
                        onClick={() => handleCopyItem(item)}
                        className="px-2 py-1 md:py-2 md:px-3 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer flex items-center gap-1 text-[11px] md:text-sm font-medium"
                        title="复制整条知识点"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-300" />
                            <span className="text-emerald-200">已复制</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            <span>复制</span>
                          </>
                        )}
                      </button>

                      {/* 折叠/展开按钮 */}
                      <button
                        type="button"
                        onClick={() => toggleCollapse(item.id)}
                        className="p-1.5 md:p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
                        title={isCollapsed ? '展开知识点' : '折叠知识点'}
                      >
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronUp className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 卡片主体 */}
                  {!isCollapsed && (
                    <div className="p-3 md:p-6 space-y-3.5 md:space-y-5">
                      {/* 1. 文本内容（优化手机版文本字号大2号：从14.5px放大到17px，桌面不变；按标点与换行智能分框） */}
                      {item.text && (
                        <div className="space-y-2.5 md:space-y-3.5">
                          {parseKnowledgeTextToBoxes(item.text).map((box, bIdx) => (
                            <div
                              key={bIdx}
                              className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-[#FCFAF6] border border-[#E8DFC9] shadow-2xs hover:border-[#D6C5AA] transition-colors"
                            >
                              {box.label ? (
                                <div className="space-y-1.5">
                                  <div className="flex items-baseline gap-1.5 flex-wrap">
                                    <span className="font-serif font-bold text-[#8C2E22] text-[17px] sm:text-[17.5px] md:text-base lg:text-lg shrink-0">
                                      {box.label}
                                    </span>
                                    {box.value && (
                                      <span className="font-serif text-[#26201B] text-[17px] sm:text-[17.5px] md:text-base lg:text-lg leading-relaxed whitespace-pre-wrap">
                                        {box.value}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <p className="text-[17px] sm:text-[17.5px] md:text-base lg:text-lg text-[#26201B] leading-relaxed md:leading-loose whitespace-pre-wrap font-serif">
                                  {box.content}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 2. 表格展示 */}
                      {item.tableData && (
                        <div className="space-y-2">
                          <div className="overflow-x-auto rounded-xl border border-[#DDD0BC] shadow-xs">
                            <table className="w-full text-left border-collapse text-xs md:text-sm lg:text-base">
                              <thead>
                                <tr className="bg-[#F4ECE0] text-[#33261C] border-b border-[#DDD0BC] font-serif font-bold">
                                  {item.tableData.headers.map((th, idx) => (
                                    <th
                                      key={idx}
                                      className="py-2.5 px-3 md:py-3.5 md:px-4 border-r border-[#DDD0BC] last:border-r-0 whitespace-nowrap"
                                    >
                                      {th}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#EFE5D5]">
                                {item.tableData.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className={`transition-colors hover:bg-[#FAF5EC] ${
                                      rIdx % 2 === 1 ? 'bg-[#FCFAF6]' : 'bg-white'
                                    }`}
                                  >
                                    {row.map((cell, cIdx) => {
                                      const isHighlighted = item.tableData?.highlightColumns?.includes(cIdx);
                                      return (
                                        <td
                                          key={cIdx}
                                          className={`py-2 px-3 md:py-3 md:px-4 border-r border-[#EFE5D5] last:border-r-0 leading-relaxed align-top ${
                                            isHighlighted
                                              ? `${themeStyle.highlightCol} font-semibold`
                                              : 'text-[#2B231C]'
                                          }`}
                                        >
                                          {cell.split('\n').map((line, lIdx) => (
                                            <p key={lIdx} className={lIdx > 0 ? 'mt-1' : ''}>
                                              {line}
                                            </p>
                                          ))}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          {item.tableData.note && (
                            <p className="text-xs md:text-sm text-[#8C4A14] bg-[#FFF8EB] border border-[#FBE3B5] p-2.5 rounded-xl font-medium">
                              {item.tableData.note}
                            </p>
                          )}
                        </div>
                      )}

                      {/* 3. 公式图表展示（平滑曲线，字体与红框王权与教权一样大且清晰） */}
                      {item.codeDiagram && (
                        <div className="pt-1">
                          <VisualChartRenderer
                            code={item.codeDiagram.code}
                            type={item.codeDiagram.type}
                            title={item.codeDiagram.title || item.title}
                            chartId={item.id}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* 极简竖向目录弹窗 (仅包含课时和名称，不带任何多余杂质) */}
      {isDirectoryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setIsDirectoryOpen(false)}
        >
          <div
            className="bg-[#FCFAF7] border-2 border-[#8C2E22] rounded-2xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 目录顶栏 */}
            <div className="p-3.5 bg-gradient-to-r from-red-800 to-rose-800 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <ListOrdered className="w-5 h-5" />
                <h3 className="font-serif font-bold text-base md:text-lg">世界历史 1~22 课目录</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDirectoryOpen(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="关闭目录"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 1~22 纯粹竖向表格目录 (只保留课时与名称) */}
            <div className="p-3 overflow-y-auto flex-1">
              <table className="w-full text-left border-collapse border border-[#DDD0BC] text-xs sm:text-sm font-serif">
                <thead>
                  <tr className="bg-[#F4ECE0] text-[#33261C] border-b border-[#DDD0BC] font-bold">
                    <th className="py-2 px-3 border-r border-[#DDD0BC] w-20 text-center">课时</th>
                    <th className="py-2 px-3">课程名称</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE5D5]">
                  {WORLD_HISTORY_LESSONS.map((lesson) => {
                    const isSelected = selectedLessonId === lesson.id;
                    return (
                      <tr
                        key={lesson.id}
                        onClick={() => {
                          setSelectedLessonId(lesson.id);
                          setIsDirectoryOpen(false);
                        }}
                        className={`transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF0ED] font-bold text-[#8C2E22]'
                            : 'hover:bg-[#FAF5EC] text-[#2B231C]'
                        }`}
                      >
                        <td className="py-2 px-3 border-r border-[#EFE5D5] text-center font-bold">
                          {lesson.lessonNum}
                        </td>
                        <td className="py-2 px-3">{lesson.title}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 底部重置为全部22课快捷栏 */}
            <div className="p-3 bg-[#FAF3E8] border-t border-[#E8DEC9] flex justify-between items-center shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedLessonId(0);
                  setIsDirectoryOpen(false);
                }}
                className="text-xs font-serif font-bold text-[#8C2E22] hover:underline cursor-pointer"
              >
                显示全部 22 课内容
              </button>
              <button
                type="button"
                onClick={() => setIsDirectoryOpen(false)}
                className="px-3.5 py-1.5 rounded-lg bg-[#8C2E22] text-white text-xs font-bold hover:bg-[#742318] transition-colors cursor-pointer"
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 悬浮绿色打勾按钮 (用户勾选完之后，点击直接进入黑白A4打印导出新页面) */}
      {isExportSelectMode && (
        <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <button
            type="button"
            onClick={() => {
              if (selectedIds.size === 0) {
                alert('请先在知识点左上角勾选需要导出的内容！');
                return;
              }
              setIsA4PageOpen(true);
            }}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white shadow-2xl flex items-center justify-center cursor-pointer transition-all border-3 border-white ring-4 ring-emerald-500/40 relative group"
            title="确认勾选并进入A4黑白打印导出页面"
          >
            <Check className="w-7 h-7 md:w-8 md:h-8 stroke-[3] text-white" />
            {selectedIds.size > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-md border-2 border-white">
                {selectedIds.size}
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
