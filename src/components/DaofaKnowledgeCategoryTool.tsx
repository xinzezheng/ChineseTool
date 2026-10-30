import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Search,
  Check,
  Copy,
  Layers,
  Shield,
  Landmark,
  Scale,
  Users,
  Compass,
  Heart,
  Globe,
  User,
  Home,
  Cpu,
  Lock,
  Building2,
  TrendingUp,
  FileText,
  X
} from 'lucide-react';
import {
  DAOFA_CATEGORIES,
  DaofaCategory,
  DaofaGroupedItem
} from '../data/daofaKnowledgeData';

interface DaofaKnowledgeCategoryToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  国家类: Landmark,
  社会类: Users,
  民族类: Compass,
  文化类: BookOpen,
  生态类: Heart,
  法治类: Scale,
  政党类: Shield,
  世界类: Globe,
  个人类: User,
  集体类: Layers,
  家庭类: Home,
  科技类: Cpu,
  安全类: Lock,
  政府类: Building2,
  经济类: TrendingUp,
};

export const DaofaKnowledgeCategoryTool: React.FC<DaofaKnowledgeCategoryToolProps> = ({
  onBack,
  deviceMode = 'desktop'
}) => {
  // 当前选中的大题知识点类别（默认国家类）
  const [selectedCategoryName, setSelectedCategoryName] = useState<string>('国家类');
  // 搜索关键字
  const [searchQuery, setSearchQuery] = useState<string>('');
  // 复制反馈
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeCategory = useMemo(() => {
    return (
      DAOFA_CATEGORIES.find((c) => c.name === selectedCategoryName) ||
      DAOFA_CATEGORIES[0]
    );
  }, [selectedCategoryName]);

  // 过滤当前类别下的大框知识条目
  const displayedGroups = useMemo(() => {
    if (!searchQuery.trim()) {
      return activeCategory.groups;
    }
    const q = searchQuery.trim().toLowerCase();
    return activeCategory.groups.filter((group) => {
      if (group.topic.toLowerCase().includes(q)) return true;
      if (group.location.toLowerCase().includes(q)) return true;
      return group.points.some((p) => p.toLowerCase().includes(q));
    });
  }, [activeCategory, searchQuery]);

  // 全局搜索所有分类匹配数量统计
  const categoryMatchCounts = useMemo(() => {
    if (!searchQuery.trim()) return {};
    const q = searchQuery.trim().toLowerCase();
    const map: Record<string, number> = {};
    DAOFA_CATEGORIES.forEach((cat) => {
      map[cat.name] = cat.groups.filter((group) => {
        if (group.topic.toLowerCase().includes(q)) return true;
        if (group.location.toLowerCase().includes(q)) return true;
        return group.points.some((p) => p.toLowerCase().includes(q));
      }).length;
    });
    return map;
  }, [searchQuery]);

  const handleCopyGroup = (group: DaofaGroupedItem, idx: number) => {
    const lines = [
      `${idx + 1}. 【${group.location}】 ${group.topic}`,
      ...group.points.map((pt, pIdx) => `${pIdx + 1}. ${pt}`)
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopiedId(group.id);
      setTimeout(() => setCopiedId(null), 1800);
    });
  };

  const IconComponent = CATEGORY_ICONS[activeCategory.name] || FileText;

  return (
    <div
      className="min-h-screen bg-[#F6F8FC] text-[#1E293B] flex flex-col"
      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" }}
    >
      {/* 顶栏 Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-2xs px-3 sm:px-6 py-2.5 sm:py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* 返回按钮 */}
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] font-bold text-xs sm:text-sm transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            <span>返回道法工具</span>
          </button>

          {/* 标题（已删除副标题 2026 九年级上册道法 · 15 大板块重点知识库） */}
          <div className="flex items-center gap-2 text-center">
            <div className="p-1.5 rounded-lg bg-blue-100 text-blue-700 hidden sm:inline-flex">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-xl font-bold text-[#0F172A] tracking-tight">
                大题类型知识点分类
              </h1>
            </div>
          </div>

          {/* 搜索框 */}
          <div className="relative w-36 sm:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索知识点..."
              className="w-full pl-8 pr-7 py-1 sm:py-1.5 bg-[#F1F5F9] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all font-sans font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1E293B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 主体双栏 / 宽屏响应式布局 */}
      <div className="max-w-7xl mx-auto w-full flex-1 p-2 sm:p-5 flex flex-col md:flex-row gap-4">
        {/* 左侧/顶部：15 个分类切换面板 */}
        <aside className="w-full md:w-64 shrink-0 bg-white border border-[#E2E8F0] rounded-2xl p-2.5 sm:p-3 shadow-xs md:sticky md:top-20 md:self-start md:max-h-[calc(100vh-6rem)] md:overflow-y-auto">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#F1F5F9] px-1">
            <span className="text-xs font-bold text-[#475569] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              大题分类库 (15类)
            </span>
            <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded-full border border-blue-200">
              共 15 大类
            </span>
          </div>

          {/* 移动端横向滑动，桌面端纵向列表 */}
          <div className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible pb-1 md:pb-0 scrollbar-none">
            {DAOFA_CATEGORIES.map((cat) => {
              const CatIcon = CATEGORY_ICONS[cat.name] || FileText;
              const isSelected = cat.name === selectedCategoryName;
              const matchCount = categoryMatchCounts[cat.name];

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryName(cat.name)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all cursor-pointer shrink-0 md:w-full ${
                    isSelected
                      ? 'bg-blue-600 text-white font-bold shadow-sm'
                      : 'bg-[#F8FAFC] md:bg-transparent text-[#334155] hover:bg-[#F1F5F9] border border-[#E2E8F0] md:border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CatIcon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
                    <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                      {cat.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 ml-2">
                    {searchQuery.trim() && matchCount !== undefined && matchCount > 0 && (
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                        isSelected ? 'bg-white/30 text-white' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {matchCount}
                      </span>
                    )}
                    <span
                      className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {cat.groups.length}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* 右侧：当前分类知识点大框列表展示 */}
        <main className="flex-1 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-3 sm:p-6 shadow-xs flex flex-col">
          {/* 分类标题条（已删除副标题 严格保留 PDF 中带下划线/黑体的重点语句...） */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
                <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h2 className="text-base sm:text-xl font-bold text-[#0F172A] flex items-center gap-2">
                  <span>【{activeCategory.name}】</span>
                  <span className="text-xs sm:text-sm font-bold text-blue-700 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200">
                    共 {activeCategory.groups.length} 大题考点
                  </span>
                </h2>
              </div>
            </div>

            {searchQuery && (
              <span className="text-xs text-[#64748B] font-bold bg-[#F1F5F9] px-2.5 py-1 rounded-lg">
                当前搜索匹配到: <strong className="text-blue-600">{displayedGroups.length}</strong> 组考点
              </span>
            )}
          </div>

          {/* 知识点条目卡片流：每个大分类按照大框展示 */}
          <div className="space-y-4 flex-1">
            {/* 家庭类特殊说明（0条） */}
            {activeCategory.emptyNote && activeCategory.groups.length === 0 && (
              <div className="p-8 text-center bg-[#F8FAFC] border-2 border-dashed border-[#CBD5E1] rounded-2xl space-y-2">
                <Home className="w-10 h-10 text-[#94A3B8] mx-auto" />
                <p className="text-base sm:text-lg font-bold text-[#475569]">
                  {activeCategory.emptyNote}
                </p>
                <p className="text-xs text-[#94A3B8] font-medium">
                  注：九年级上册道德与法治课标大题提纲中本分类无对应划线考点
                </p>
              </div>
            )}

            {displayedGroups.length === 0 && !activeCategory.emptyNote && (
              <div className="p-8 text-center bg-[#F8FAFC] border-2 border-dashed border-[#CBD5E1] rounded-2xl">
                <p className="text-sm sm:text-base font-bold text-[#64748B]">
                  未找到包含 “{searchQuery}” 的相关知识点
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-xs text-blue-600 font-bold hover:underline cursor-pointer"
                >
                  清除搜索条件
                </button>
              </div>
            )}

            {/* 大框知识点列表 */}
            {displayedGroups.map((group, idx) => {
              const isCopied = copiedId === group.id;

              return (
                <div
                  key={group.id}
                  className="group relative p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] hover:bg-white border-2 border-[#E2E8F0] hover:border-blue-400 transition-all duration-200 shadow-2xs hover:shadow-md"
                >
                  {/* 大框顶栏：序号. 【知识点位置】 核心主题标题 + 复制按钮 */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                    <div className="flex items-start gap-2 flex-wrap flex-1">
                      {/* 序号 */}
                      <span className="text-base sm:text-lg font-black text-blue-700 font-mono shrink-0 mt-0.5">
                        {idx + 1}.
                      </span>

                      {/* 知识点位置：放于序号后、主题标题前 */}
                      {group.location && (
                        <span className="inline-flex items-center text-xs sm:text-sm font-bold text-blue-800 bg-blue-100/80 border border-blue-200 px-2 py-0.5 rounded-lg shrink-0 select-text">
                          【{group.location}】
                        </span>
                      )}

                      {/* 核心主题标题 */}
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] leading-relaxed flex-1 select-text">
                        {group.topic}
                      </h3>
                    </div>

                    {/* 复制整组按钮 */}
                    <button
                      type="button"
                      onClick={() => handleCopyGroup(group, idx)}
                      title="复制本题大框知识点"
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer shrink-0 opacity-70 group-hover:opacity-100 ${
                        isCopied
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : 'bg-white hover:bg-blue-50 text-[#64748B] hover:text-blue-700 border-[#CBD5E1]'
                      }`}
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* 大框主体：四小点1234排下去 */}
                  <div className="pt-3.5 space-y-2.5">
                    {group.points.map((pointText, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-start gap-2.5 p-2 rounded-xl bg-white/70 hover:bg-blue-50/50 transition-colors border border-[#E9EEF4]"
                      >
                        {/* 小点序号 1, 2, 3, 4 */}
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-800 font-bold font-mono text-xs shrink-0 mt-0.5 border border-blue-200">
                          {pIdx + 1}
                        </span>

                        {/* 具体考点内容文本 */}
                        <p className="text-xs sm:text-sm leading-relaxed text-[#1E293B] font-bold select-text tracking-wide flex-1">
                          {pointText}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};
