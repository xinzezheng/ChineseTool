import React, { useState, useMemo, Suspense, lazy } from 'react';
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
  Image as ImageIcon,
  Layers,
  FileDown,
  Loader2
} from 'lucide-react';
import {
  ChemistryKnowledgeItem,
  ChemistrySemester,
  ChemistryKnowledgeCategoryType,
  INITIAL_CHEMISTRY_KNOWLEDGE_DATA,
  getChemistryLessonsBySemester
} from '../data/chemistryKnowledgeSummaryData';
import { VisualChartRenderer } from './VisualChartRenderer';

const ChemistryKnowledgeA4Export = lazy(() =>
  import('./ChemistryKnowledgeA4Export').then((m) => ({ default: m.ChemistryKnowledgeA4Export }))
);

interface ChemistryKnowledgeSummaryProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

const COLOR_THEMES = {
  purple: {
    headerBg: 'bg-gradient-to-r from-purple-700 to-indigo-800 text-white',
    border: 'border-purple-200',
    highlightCol: 'bg-purple-50/70 font-medium text-purple-900',
    badge: 'bg-white/90 text-purple-800'
  },
  blue: {
    headerBg: 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white',
    border: 'border-blue-200',
    highlightCol: 'bg-blue-50/70 font-medium text-blue-900',
    badge: 'bg-white/90 text-blue-800'
  },
  emerald: {
    headerBg: 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white',
    border: 'border-emerald-200',
    highlightCol: 'bg-emerald-50/70 font-medium text-emerald-900',
    badge: 'bg-white/90 text-emerald-800'
  },
  amber: {
    headerBg: 'bg-gradient-to-r from-amber-700 to-orange-700 text-white',
    border: 'border-amber-200',
    highlightCol: 'bg-amber-50/70 font-medium text-amber-900',
    badge: 'bg-white/90 text-amber-800'
  },
  rose: {
    headerBg: 'bg-gradient-to-r from-rose-700 to-red-800 text-white',
    border: 'border-rose-200',
    highlightCol: 'bg-rose-50/70 font-medium text-rose-900',
    badge: 'bg-white/90 text-rose-800'
  },
  cyan: {
    headerBg: 'bg-gradient-to-r from-teal-700 to-cyan-700 text-white',
    border: 'border-cyan-200',
    highlightCol: 'bg-cyan-50/70 font-medium text-cyan-900',
    badge: 'bg-white/90 text-teal-800'
  },
  red: {
    headerBg: 'bg-gradient-to-r from-red-700 to-rose-700 text-white',
    border: 'border-red-200',
    highlightCol: 'bg-red-50/70 font-medium text-red-900',
    badge: 'bg-white/90 text-red-800'
  }
};

const CATEGORY_LABELS: Record<ChemistryKnowledgeCategoryType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  major: { label: '大分类', icon: Layers },
  text: { label: '文字', icon: FileText },
  table: { label: '表格', icon: TableIcon },
  diagram: { label: '图像', icon: ImageIcon }
};

interface ParsedKnowledgeBox {
  label?: string;
  value?: string;
  content: string;
}

function parseKnowledgeTextToBoxes(text: string): ParsedKnowledgeBox[] {
  const result: ParsedKnowledgeBox[] = [];
  const rawParagraphs = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);

  let i = 0;
  while (i < rawParagraphs.length) {
    const line = rawParagraphs[i];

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
      const colonMatch = line.match(/^([^：:]{2,30})[：:](.*)$/);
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

    const colonMatch = line.match(/^([^：:]{2,30})[：:](.*)$/);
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

function getShortUnitTag(unit: string): string {
  if (unit === '绪论') return '';
  const match = unit.match(/^第([一二三四五六七八九十]+)单元/);
  return match ? `${match[1]}·` : '';
}

export const ChemistryKnowledgeSummary: React.FC<ChemistryKnowledgeSummaryProps> = ({
  onBack,
}) => {
  const [items] = useState<ChemistryKnowledgeItem[]>(INITIAL_CHEMISTRY_KNOWLEDGE_DATA);

  // 分册选择：'up' = 九上（人教版九年级上册），'down' = 九下（九年级下册）
  const [selectedSemester, setSelectedSemester] = useState<ChemistrySemester>('up');

  // 当前选中的目录条目：0 表示“全部”，具体 ID 表示对应课题/活动
  const [selectedLessonId, setSelectedLessonId] = useState<number>(0);

  // 分类筛选状态：全部 | 大分类 | 文字 | 表格 | 图像
  const [selectedCategory, setSelectedCategory] = useState<'all' | ChemistryKnowledgeCategoryType>('all');

  // 折叠状态
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});

  // 复制反馈
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 目录弹窗
  const [isDirectoryOpen, setIsDirectoryOpen] = useState<boolean>(false);

  // 导出勾选模式
  const [isExportSelectMode, setIsExportSelectMode] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isA4PageOpen, setIsA4PageOpen] = useState<boolean>(false);

  const currentLessons = useMemo(
    () => getChemistryLessonsBySemester(selectedSemester),
    [selectedSemester]
  );

  const semesterItems = useMemo(
    () => items.filter((item) => item.semester === selectedSemester),
    [items, selectedSemester]
  );

  const handleSwitchSemester = (sem: ChemistrySemester) => {
    setSelectedSemester(sem);
    setSelectedLessonId(0);
    setSelectedIds(new Set());
  };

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

  const handleSelectAllVisible = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      filteredItems.forEach((it) => next.add(it.id));
      return next;
    });
  };

  const handleClearSelected = () => {
    setSelectedIds(new Set());
  };

  const toggleCollapse = (id: string) => {
    setCollapsedMap((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCopyItem = (item: ChemistryKnowledgeItem) => {
    const lesson = getChemistryLessonsBySemester(item.semester).find((l) => l.id === item.lessonId);
    const semText = item.semester === 'down' ? '九年级下册' : '九年级上册';
    let text = `【${semText} ${lesson ? `${lesson.unit} ${lesson.lessonNum} ${lesson.title}` : ''}】${item.title}\n\n`;

    if (item.text) {
      text += item.text + '\n\n';
    }

    if (item.tableData) {
      text += item.tableData.headers.join('\t') + '\n';
      item.tableData.rows.forEach((row) => {
        text += row.filter((c) => c !== '__SPAN_LEFT__').join('\t') + '\n';
      });
      if (item.tableData.note) text += `\n${item.tableData.note}\n`;
    }

    if (item.codeDiagram) {
      text += `\n【图像图示】:\n${item.codeDiagram.code}\n`;
    }

    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const lessonCounts = useMemo(() => {
    const counts: { [lessonId: number]: number } = {};
    semesterItems.forEach((item) => {
      counts[item.lessonId] = (counts[item.lessonId] || 0) + 1;
    });
    return counts;
  }, [semesterItems]);

  const filteredItems = useMemo(() => {
    return semesterItems.filter((item) => {
      if (selectedLessonId !== 0 && item.lessonId !== selectedLessonId) {
        return false;
      }
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'table') {
          if (item.type !== 'table' && !item.tableData) return false;
        } else if (item.type !== selectedCategory) {
          return false;
        }
      }
      return true;
    });
  }, [semesterItems, selectedLessonId, selectedCategory]);

  if (isA4PageOpen) {
    const exportList = items.filter((it) => selectedIds.has(it.id));
    return (
      <Suspense
        fallback={
          <div className="w-full min-h-screen bg-stone-100 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-7 h-7 text-purple-700 animate-spin" />
            <span className="text-xs font-serif text-[#7A6E5E]">正在打开打印排版界面...</span>
          </div>
        }
      >
        <ChemistryKnowledgeA4Export
          selectedItems={exportList.length > 0 ? exportList : filteredItems}
          semester={selectedSemester}
          onBack={() => setIsA4PageOpen(false)}
        />
      </Suspense>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] flex flex-col font-sans select-none pb-12 overflow-x-clip">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-purple-200/80 shadow-2xs">
        <div className="w-full px-2.5 sm:px-4 md:px-5 py-1.5 md:py-3 flex flex-wrap items-center justify-between gap-2">
          {/* 左侧：返回 + 标题 + 九上/九下切换 */}
          <div className="flex items-center gap-1.5 md:gap-3 min-w-0 flex-wrap">
            <button
              type="button"
              onClick={onBack}
              className="px-2 py-1 md:py-2 md:px-3 rounded-lg md:rounded-xl bg-white hover:bg-purple-50 text-purple-900 border border-purple-200 transition-all cursor-pointer shadow-xs active:scale-95 flex items-center gap-1 text-xs md:text-sm font-bold shrink-0"
              title="返回学科工具中心"
            >
              <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4 text-purple-700" />
              <span>返回</span>
            </button>

            <h1 className="text-sm md:text-xl lg:text-2xl font-bold font-serif text-[#1F1C18] truncate whitespace-nowrap">
              化学重要知识点
            </h1>

            <div className="flex items-center bg-purple-100/70 p-0.5 md:p-1 rounded-lg md:rounded-xl border border-purple-200">
              <button
                type="button"
                onClick={() => handleSwitchSemester('up')}
                className={`px-2 py-0.5 md:px-3 md:py-1 rounded md:rounded-lg text-[11px] md:text-xs font-serif font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSemester === 'up'
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'text-purple-900/70 hover:text-purple-950'
                }`}
              >
                九上
              </button>
              <button
                type="button"
                onClick={() => handleSwitchSemester('down')}
                className={`px-2 py-0.5 md:px-3 md:py-1 rounded md:rounded-lg text-[11px] md:text-xs font-serif font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSemester === 'down'
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'text-purple-900/70 hover:text-purple-950'
                }`}
              >
                九下
              </button>
            </div>
          </div>

          {/* 右侧：分类筛选（大分类 / 文字 / 表格 / 图像） + 目录按钮 + 导出按钮 */}
          <div className="flex items-center gap-1.5 md:gap-2.5 flex-wrap justify-end max-w-full">
            <div className="flex items-center bg-purple-100/70 p-0.5 md:p-1 rounded-lg md:rounded-xl">
              {[
                { key: 'all', label: '全部' },
                { key: 'major', label: '大分类' },
                { key: 'text', label: '文字' },
                { key: 'table', label: '表格' },
                { key: 'diagram', label: '图像' }
              ].map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.key as 'all' | ChemistryKnowledgeCategoryType);
                      if (cat.key === 'major') {
                        setSelectedLessonId(0);
                      }
                    }}
                    className={`px-1.5 py-0.5 md:px-2.5 md:py-1 rounded md:rounded-lg text-[10px] md:text-xs lg:text-sm font-serif font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-purple-800 shadow-xs'
                        : 'text-purple-900/70 hover:text-purple-950'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsDirectoryOpen(true)}
              className="flex items-center gap-1 px-2 py-1 md:px-3 md:py-1.5 rounded-lg md:rounded-xl bg-white hover:bg-purple-50 text-purple-800 border border-purple-200 text-xs md:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
              title="查看教材目录"
            >
              <ListOrdered className="w-3.5 h-3.5 md:w-4 md:h-4 text-purple-700" />
              <span>目录</span>
            </button>

            {isExportSelectMode ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedIds.size === 0) return;
                    setIsA4PageOpen(true);
                  }}
                  disabled={selectedIds.size === 0}
                  className="flex items-center gap-1 px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 disabled:text-stone-500 text-white text-xs md:text-sm font-bold shadow-sm transition-all cursor-pointer active:scale-95 whitespace-nowrap"
                  title="完成选择并跳转到打印页面"
                >
                  <Check className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[2.5]" />
                  <span>完成{selectedIds.size > 0 ? ` (${selectedIds.size})` : ''}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsExportSelectMode(false)}
                  className="flex items-center gap-1 px-2 py-1 md:px-3 md:py-1.5 rounded-lg md:rounded-xl bg-white hover:bg-stone-100 text-stone-700 border border-purple-200 text-xs md:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
                  title="退出导出勾选模式"
                >
                  <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span>退出选择</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (selectedIds.size === 0) {
                    setSelectedIds(new Set(filteredItems.map((it) => it.id)));
                  }
                  setIsExportSelectMode(true);
                }}
                className="flex items-center gap-1 px-2 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl bg-white hover:bg-purple-50 text-purple-800 border border-purple-200 text-xs md:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
                title="勾选知识点并导出为A4黑白打印页"
              >
                <FileDown className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>导出</span>
              </button>
            )}
          </div>
        </div>

        {isExportSelectMode && (
          <div className="bg-emerald-50 border-t border-emerald-200 py-1.5 md:py-2 px-2.5 sm:px-4 md:px-5 flex flex-wrap items-center justify-between gap-2 text-xs md:text-sm font-sans text-emerald-900">
            <div className="flex items-center gap-2">
              <span className="font-bold">导出勾选模式：</span>
              <span className="text-emerald-800">
                已选中 <strong className="font-mono text-emerald-950 font-black">{selectedIds.size}</strong> 项知识点
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs flex-wrap">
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
            </div>
          </div>
        )}
      </header>

      {/* 教材目录横向滚动导航条 */}
      <div className="bg-purple-50/60 border-b border-purple-200/70 py-1.5 md:py-3 px-2.5 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 md:gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedLessonId(0)}
            className={`px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl text-[11px] md:text-sm font-serif font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedLessonId === 0
                ? 'bg-purple-700 text-white shadow-xs'
                : 'bg-white text-purple-900/80 border border-purple-200 hover:border-purple-600'
            }`}
          >
            <span>{selectedSemester === 'down' ? '九下全部' : '九上全部'}</span>
            {semesterItems.length > 0 && (
              <span
                className={`text-[9px] md:text-xs px-1.5 py-0.2 rounded-full font-sans ${
                  selectedLessonId === 0 ? 'bg-white/20 text-white' : 'bg-purple-100 text-purple-800'
                }`}
              >
                {semesterItems.length}
              </span>
            )}
          </button>

          {currentLessons.map((lesson) => {
            const count = lessonCounts[lesson.id] || 0;
            const isSelected = selectedLessonId === lesson.id;
            const unitTag = getShortUnitTag(lesson.unit);

            return (
              <button
                key={`${selectedSemester}-${lesson.id}`}
                type="button"
                onClick={() => setSelectedLessonId(lesson.id)}
                className={`px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg md:rounded-xl text-[11px] md:text-sm font-serif font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-purple-700 text-white shadow-xs'
                    : count > 0
                      ? 'bg-white text-purple-950 border border-purple-200 hover:border-purple-600'
                      : 'bg-white/70 text-[#7A6E5E] border border-[#E5DAC8] hover:border-purple-400'
                }`}
                title={`${lesson.unit} · ${lesson.lessonNum} ${lesson.title}`}
              >
                <span>{unitTag}{lesson.lessonNum}</span>
                <span className="hidden md:inline font-normal text-xs truncate max-w-[130px]">
                  {lesson.title}
                </span>
                {count > 0 && (
                  <span
                    className={`text-[9px] md:text-xs px-1.5 py-0.2 rounded-full font-sans font-bold ${
                      isSelected ? 'bg-white text-purple-800' : 'bg-purple-100 text-purple-800'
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

      {/* 主展示区 */}
      <main className="max-w-7xl w-full mx-auto px-2.5 sm:px-6 md:px-8 py-3.5 md:py-7 space-y-4 md:space-y-7 flex-1">
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center text-[#786A5A] text-sm md:text-base font-serif space-y-3">
            <p>
              {selectedSemester === 'down'
                ? '九年级下册目录已就绪，待后续继续录入核心知识点'
                : '当前章节暂无该分类的知识点（后续可继续补充录入）'}
            </p>
            {(selectedLessonId !== 0 || selectedCategory !== 'all') && (
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(0);
                    setSelectedCategory('all');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-purple-700 text-white text-xs md:text-sm font-bold shadow-xs hover:bg-purple-800 transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>查看{selectedSemester === 'down' ? '九下' : '九上'}全部已录入知识点</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 md:space-y-7">
            {filteredItems.map((item) => {
              const themeStyle = COLOR_THEMES[item.colorTheme] || COLOR_THEMES.purple;
              const isCollapsed = !!collapsedMap[item.id];
              const lesson = currentLessons.find((l) => l.id === item.lessonId);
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

                  {/* 卡片头部 */}
                  <div className={`p-3 md:p-5 md:px-6 ${themeStyle.headerBg} flex flex-wrap items-center justify-between gap-2 md:gap-3 ${isExportSelectMode ? 'pl-9 md:pl-12' : ''}`}>
                    <div className="flex items-center gap-2 md:gap-3 min-w-0">
                      <div>
                        <div className="flex items-center gap-1.5 md:gap-2 mb-1 flex-wrap">
                          <span className="text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full bg-black/20 text-white border border-white/20">
                            {item.semester === 'down' ? '九下' : '九上'}
                          </span>
                          {lesson && (
                            <span className="text-[10px] md:text-xs font-bold px-2 md:px-2.5 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs border border-white/25 truncate max-w-[230px] md:max-w-none">
                              {lesson.unit} · {lesson.lessonNum} · {lesson.title}
                              {lesson.page ? ` (P.${lesson.page})` : ''}
                            </span>
                          )}
                          <span className={`text-[9px] md:text-xs font-bold px-2 py-0.5 rounded-full ${themeStyle.badge}`}>
                            {catInfo.label}
                          </span>
                        </div>
                        <h2 className="text-sm md:text-lg lg:text-xl font-bold font-serif tracking-tight text-white leading-snug">
                          {item.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 md:gap-2.5" onClick={(e) => e.stopPropagation()}>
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
                      {/* 1. 文本内容 */}
                      {item.text && (
                        <div className="space-y-2.5 md:space-y-3.5">
                          {parseKnowledgeTextToBoxes(item.text).map((box, bIdx) => (
                            <div
                              key={bIdx}
                              className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-[#FCFAF6] border border-[#E8DFC9] shadow-2xs hover:border-purple-300 transition-colors"
                            >
                              {box.label ? (
                                <div className="space-y-1.5">
                                  <div className="flex items-baseline gap-1.5 flex-wrap">
                                    <span className="font-serif font-bold text-purple-800 text-[16.5px] sm:text-[17px] md:text-base lg:text-lg shrink-0">
                                      {box.label}
                                    </span>
                                    {box.value && (
                                      <span className="font-serif text-[#26201B] text-[16.5px] sm:text-[17px] md:text-base lg:text-lg leading-relaxed whitespace-pre-wrap">
                                        {box.value}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <p className="text-[16.5px] sm:text-[17px] md:text-base lg:text-lg text-[#26201B] leading-relaxed md:leading-loose whitespace-pre-wrap font-serif">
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
                                <tr className="bg-purple-50/80 text-[#2E1065] border-b border-purple-200 font-serif font-bold">
                                  {item.tableData.headers.map((th, idx) => (
                                    <th
                                      key={idx}
                                      className="py-2.5 px-3 md:py-3.5 md:px-4 border-r border-purple-200 last:border-r-0 whitespace-nowrap"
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
                                    className={`transition-colors hover:bg-purple-50/30 ${
                                      rIdx % 2 === 1 ? 'bg-[#FCFAF6]' : 'bg-white'
                                    }`}
                                  >
                                    {row.map((cell, cIdx) => {
                                      if (cell === '__SPAN_LEFT__') return null;
                                      const isSpanNext = row[cIdx + 1] === '__SPAN_LEFT__';
                                      const isHighlighted = item.tableData?.highlightColumns?.includes(cIdx);
                                      return (
                                        <td
                                          key={cIdx}
                                          colSpan={isSpanNext ? 2 : undefined}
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
                            <p className="text-xs md:text-sm text-purple-900 bg-purple-50 border border-purple-200 p-2.5 rounded-xl font-medium">
                              {item.tableData.note}
                            </p>
                          )}
                        </div>
                      )}

                      {/* 3. 图像 / 流程图展示 */}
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

      {/* 化学课本目录弹窗 */}
      {isDirectoryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setIsDirectoryOpen(false)}
        >
          <div
            className="bg-[#FCFAF7] border-2 border-purple-700 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3.5 bg-gradient-to-r from-purple-700 to-indigo-800 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <ListOrdered className="w-5 h-5" />
                <h3 className="font-serif font-bold text-base md:text-lg">
                  初中化学（{selectedSemester === 'down' ? '九年级下册' : '九年级上册'}）教材目录
                </h3>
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

            <div className="p-3 overflow-y-auto flex-1">
              <table className="w-full text-left border-collapse border border-purple-200 text-xs sm:text-sm font-serif">
                <thead>
                  <tr className="bg-purple-50 text-purple-950 border-b border-purple-200 font-bold">
                    <th className="py-2 px-3 border-r border-purple-200 w-24 text-center">章节 / 活动</th>
                    <th className="py-2 px-3">课题名称</th>
                    <th className="py-2 px-2.5 border-l border-purple-200 w-16 text-center">页码</th>
                    <th className="py-2 px-2.5 border-l border-purple-200 w-16 text-center">条数</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE5D5]">
                  {currentLessons.map((lesson, idx) => {
                    const isSelected = selectedLessonId === lesson.id;
                    const prevUnit = idx > 0 ? currentLessons[idx - 1].unit : undefined;
                    const showUnitHeader = lesson.unit && lesson.unit !== prevUnit;
                    const count = lessonCounts[lesson.id] || 0;

                    return (
                      <React.Fragment key={lesson.id}>
                        {showUnitHeader && (
                          <tr className="bg-purple-100/70 text-purple-900 font-bold text-xs">
                            <td colSpan={4} className="py-1.5 px-3 border-y border-purple-200">
                              {lesson.unit}
                            </td>
                          </tr>
                        )}
                        <tr
                          onClick={() => {
                            setSelectedLessonId(lesson.id);
                            setIsDirectoryOpen(false);
                          }}
                          className={`transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-purple-50 font-bold text-purple-900'
                              : 'hover:bg-[#FAF5EC] text-[#2B231C]'
                          }`}
                        >
                          <td className="py-2 px-2.5 border-r border-[#EFE5D5] text-center font-bold whitespace-nowrap">
                            {lesson.lessonNum}
                          </td>
                          <td className="py-2 px-3">{lesson.title}</td>
                          <td className="py-2 px-2.5 border-l border-[#EFE5D5] text-center text-xs font-mono text-[#786A5A]">
                            {lesson.page ? `P.${lesson.page}` : '-'}
                          </td>
                          <td className="py-2 px-2.5 border-l border-[#EFE5D5] text-center text-xs font-mono font-bold text-purple-700">
                            {count > 0 ? count : '-'}
                          </td>
                        </tr>
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-purple-50/70 border-t border-purple-200 flex justify-between items-center shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedLessonId(0);
                  setIsDirectoryOpen(false);
                }}
                className="text-xs font-serif font-bold text-purple-800 hover:underline cursor-pointer"
              >
                显示本册全部章节知识点
              </button>
              <button
                type="button"
                onClick={() => setIsDirectoryOpen(false)}
                className="px-3.5 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-bold hover:bg-purple-800 transition-colors cursor-pointer"
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 悬浮绿色打勾按钮 */}
      {isExportSelectMode && (
        <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <button
            type="button"
            onClick={() => {
              if (selectedIds.size === 0) return;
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
