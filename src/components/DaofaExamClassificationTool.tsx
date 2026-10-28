import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Search,
  BookOpen,
  Copy,
  Check,
  Tag,
  ChevronRight,
  Layers,
  Sparkles,
  Filter,
  FileText,
  ShieldCheck,
  Globe2,
  Users,
  Home,
  Cpu,
  Landmark,
  Coins,
  Scale,
  HeartHandshake,
  Flag,
  TreePine,
  RotateCcw
} from 'lucide-react';
import { DAOFA_CATEGORIES, DaofaCategory } from '../data/daofaKnowledgeData';

interface DaofaExamClassificationToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

// 针对15个大类设计的个性化图标和主题色
const CATEGORY_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    accentColor: string;
    bgLight: string;
    borderColor: string;
    badgeColor: string;
    desc: string;
  }
> = {
  guojia: {
    icon: Flag,
    accentColor: 'text-red-700',
    bgLight: 'bg-red-50/70',
    borderColor: 'border-red-200',
    badgeColor: 'bg-red-100 text-red-800 border-red-300',
    desc: '强国建设、复兴伟业、治国理政方略'
  },
  shehui: {
    icon: Users,
    accentColor: 'text-orange-700',
    bgLight: 'bg-orange-50/70',
    borderColor: 'border-orange-200',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-300',
    desc: '民生福祉、社会治理、共同富裕'
  },
  minzu: {
    icon: HeartHandshake,
    accentColor: 'text-amber-700',
    bgLight: 'bg-amber-50/70',
    borderColor: 'border-amber-200',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    desc: '中华民族共同体意识、民族团结、祖国统一'
  },
  wenhua: {
    icon: BookOpen,
    accentColor: 'text-rose-700',
    bgLight: 'bg-rose-50/70',
    borderColor: 'border-rose-200',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    desc: '精神谱系、核心价值观、文化自信'
  },
  shengtai: {
    icon: TreePine,
    accentColor: 'text-emerald-700',
    bgLight: 'bg-emerald-50/70',
    borderColor: 'border-emerald-200',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    desc: '绿水青山、绿色低碳、美丽中国建设'
  },
  fazhi: {
    icon: Scale,
    accentColor: 'text-blue-700',
    bgLight: 'bg-blue-50/70',
    borderColor: 'border-blue-200',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    desc: '依法治国、法治中国建设、法律保障'
  },
  zhengdang: {
    icon: Flag,
    accentColor: 'text-red-800',
    bgLight: 'bg-red-50/80',
    borderColor: 'border-red-300',
    badgeColor: 'bg-red-200 text-red-900 border-red-400',
    desc: '党的领导、全面从严治党、初心使命'
  },
  shijie: {
    icon: Globe2,
    accentColor: 'text-teal-700',
    bgLight: 'bg-teal-50/70',
    borderColor: 'border-teal-200',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-300',
    desc: '人类命运共同体、中国特色大国外交'
  },
  geren: {
    icon: Sparkles,
    accentColor: 'text-indigo-700',
    bgLight: 'bg-indigo-50/70',
    borderColor: 'border-indigo-200',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    desc: '新时代青少年担当、个人修养与奋斗'
  },
  jiti: {
    icon: Users,
    accentColor: 'text-cyan-700',
    bgLight: 'bg-cyan-50/70',
    borderColor: 'border-cyan-200',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300',
    desc: '凝聚中国力量、集体团结奋进'
  },
  jiating: {
    icon: Home,
    accentColor: 'text-stone-700',
    bgLight: 'bg-stone-50/70',
    borderColor: 'border-stone-200',
    badgeColor: 'bg-stone-100 text-stone-800 border-stone-300',
    desc: '家风建设与家庭生活'
  },
  keji: {
    icon: Cpu,
    accentColor: 'text-violet-700',
    bgLight: 'bg-violet-50/70',
    borderColor: 'border-violet-200',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-300',
    desc: '守正创新、科技跨越、新发展理念'
  },
  anquan: {
    icon: ShieldCheck,
    accentColor: 'text-sky-700',
    bgLight: 'bg-sky-50/70',
    borderColor: 'border-sky-200',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
    desc: '总体国家安全观、平安中国、国防军队'
  },
  zhengfu: {
    icon: Landmark,
    accentColor: 'text-purple-700',
    bgLight: 'bg-purple-50/70',
    borderColor: 'border-purple-200',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    desc: '政府职能转变、国家治理体系与治理能力'
  },
  jingji: {
    icon: Coins,
    accentColor: 'text-emerald-800',
    bgLight: 'bg-emerald-50/80',
    borderColor: 'border-emerald-300',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    desc: '基本经济制度、高质量发展、新发展格局'
  }
};

export const DaofaExamClassificationTool: React.FC<DaofaExamClassificationToolProps> = ({
  onBack,
  deviceMode = 'desktop'
}) => {
  // 当前选中的子类别（null 表示显示总库分类网格，选择后进入对应子工具大类）
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  // 搜索关键字
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 复制状态提示
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedCategory = useMemo(() => {
    if (!selectedCategoryId) return null;
    return DAOFA_CATEGORIES.find((c) => c.id === selectedCategoryId) || null;
  }, [selectedCategoryId]);

  // 全局搜索或类内搜索匹配
  const filteredCategoryItems = useMemo(() => {
    if (!selectedCategory) return [];
    if (!searchQuery.trim()) return selectedCategory.items;
    const q = searchQuery.toLowerCase().trim();
    return selectedCategory.items.filter((item) => item.toLowerCase().includes(q));
  }, [selectedCategory, searchQuery]);

  // 全局跨分类搜索结果（当处于总库模式且有搜索时）
  const globalSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    const results: { category: DaofaCategory; item: string; index: number }[] = [];
    DAOFA_CATEGORIES.forEach((cat) => {
      cat.items.forEach((item, idx) => {
        if (item.toLowerCase().includes(q)) {
          results.push({ category: cat, item, index: idx });
        }
      });
    });
    return results;
  }, [searchQuery]);

  // 复制知识点文本
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  // 复制当前分类全部知识点
  const handleCopyAllInCategory = (cat: DaofaCategory) => {
    const allText = `${cat.name}\n\n` + cat.items.map((it, idx) => `${idx + 1}. ${it}`).join('\n');
    handleCopy(allText, `cat-all-${cat.id}`);
  };

  return (
    <div
      className="min-h-screen bg-[#F8F5EE] text-[#1E1B18] flex flex-col p-3 sm:p-6"
      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" }}
    >
      {/* 顶栏 Header */}
      <header className="max-w-6xl w-full mx-auto mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#E5DACB] rounded-2xl p-3 sm:p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (selectedCategoryId) {
                // 如果在子类别中，点击返回先回到分类库
                setSelectedCategoryId(null);
                setSearchQuery('');
              } else {
                onBack();
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#F2ECE1] border border-[#DDD0BE] text-[#1E3A8A] font-bold text-xs sm:text-sm transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
            title={selectedCategoryId ? '返回分类库' : '返回道法工具箱'}
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>{selectedCategoryId ? '返回大类库' : '返回道法中心'}</span>
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200">
                道德与法治 · 中考/统考大题专题
              </span>
            </div>
            <h1 className="text-base sm:text-xl font-bold text-[#1E1B18] tracking-tight mt-0.5 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-700" />
              <span>大题类型知识点分类</span>
              {selectedCategory && (
                <span className="text-xs sm:text-sm font-bold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
                  {selectedCategory.name}
                </span>
              )}
            </h1>
          </div>
        </div>

        {/* 搜索过滤框 */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={selectedCategory ? `在【${selectedCategory.name}】中搜索...` : '搜索全国考点、单元课框或关键词...'}
            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl bg-[#FAF6F0] border border-[#DDD0BE] focus:outline-hidden focus:border-blue-500 font-sans"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs px-1"
            >
              ✕
            </button>
          )}
        </div>
      </header>

      {/* 主视图区域 */}
      <main className="max-w-6xl w-full mx-auto flex-1 flex flex-col">
        {/* ================= 模式 1：全局搜索展示（当在总览有搜索词时） ================= */}
        {!selectedCategoryId && searchQuery.trim() && globalSearchResults && (
          <div className="bg-white border-2 border-[#E5DACB] rounded-3xl p-4 sm:p-6 shadow-md flex-1 flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5DACB]">
              <span className="text-xs sm:text-sm font-bold text-[#55473A]">
                搜索关键词 “<strong className="text-blue-700">{searchQuery}</strong>” 匹配到 {globalSearchResults.length} 条大题知识点
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-stone-500 hover:text-stone-900 cursor-pointer"
              >
                清空搜索
              </button>
            </div>

            {globalSearchResults.length === 0 ? (
              <div className="py-16 text-center text-stone-400 text-sm">
                未检索到与 “{searchQuery}” 相关的大题知识点，请尝试更换关键词
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto flex-1 max-h-[70vh] pr-1">
                {globalSearchResults.map((res, idx) => {
                  const meta = CATEGORY_META[res.category.id] || CATEGORY_META.guojia;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] hover:border-blue-300 transition-all flex items-start justify-between gap-3 group"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCategoryId(res.category.id);
                              setSearchQuery('');
                            }}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${meta.badgeColor} cursor-pointer hover:opacity-80`}
                          >
                            {res.category.name}
                          </button>
                          <span className="text-[11px] font-mono text-stone-400">#{idx + 1}</span>
                        </div>
                        <p className="text-sm sm:text-base font-bold text-[#1F1C18] leading-relaxed">
                          {res.item}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(res.item, `global-${idx}`)}
                        className="p-2 rounded-xl bg-white border border-[#DDD0BE] text-stone-600 hover:text-blue-700 hover:border-blue-300 transition-colors cursor-pointer shrink-0"
                        title="复制该知识点"
                      >
                        {copiedId === `global-${idx}` ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= 模式 2：总库分类大看板（未选子类别时） ================= */}
        {!selectedCategoryId && !searchQuery.trim() && (
          <div className="space-y-4">
            {/* 顶部品类引导横幅 */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-5 sm:p-7 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30">
                  全套中考/期末大题 15 大解题类别库
                </span>
                <h2 className="text-xl sm:text-2xl font-bold mt-2 font-sans">
                  选择大题类型子工具库，查看完整知识点
                </h2>
                <p className="text-xs sm:text-sm text-blue-200/90 mt-1 max-w-2xl leading-relaxed">
                  涵盖国家、社会、民族、文化、生态、法治、政党、世界、个人、科技、安全、经济等 15 大模块，直接按题型设问针对性对应调取背诵！
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/15 text-center">
                  <div className="text-2xl font-black text-amber-300">15</div>
                  <div className="text-[10px] text-blue-200 font-bold">大题分类</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/15 text-center">
                  <div className="text-2xl font-black text-blue-300">
                    {DAOFA_CATEGORIES.reduce((acc, c) => acc + (c.items[0] === '无' ? 0 : c.items.length), 0)}
                  </div>
                  <div className="text-[10px] text-blue-200 font-bold">核心考点</div>
                </div>
              </div>
            </div>

            {/* 15 个大题子工具库卡片网格 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {DAOFA_CATEGORIES.map((category) => {
                const meta = CATEGORY_META[category.id] || CATEGORY_META.guojia;
                const IconComponent = meta.icon;
                const itemCount = category.items[0] === '无' ? 0 : category.items.length;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId(category.id);
                      setSearchQuery('');
                    }}
                    className={`group p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#E5DACB] hover:${meta.borderColor} hover:shadow-lg transition-all duration-200 text-left flex flex-col justify-between cursor-pointer relative overflow-hidden`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl ${meta.bgLight} ${meta.accentColor} flex items-center justify-center border ${meta.borderColor} group-hover:scale-110 transition-transform`}
                        >
                          <IconComponent className="w-5 h-5 stroke-[2.2]" />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-[#1F1C18] group-hover:text-blue-800 transition-colors">
                            {category.name}
                          </h3>
                          <span className="text-[10px] text-stone-400 font-medium block">
                            {category.tag}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${meta.badgeColor}`}
                      >
                        {itemCount} 条
                      </span>
                    </div>

                    <p className="text-xs text-[#7A6B5C] line-clamp-2 leading-relaxed mb-3">
                      {meta.desc}
                    </p>

                    <div className="pt-2.5 border-t border-[#F2ECE1] flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-900">
                      <span>进入【{category.name}】子工具</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 模式 3：子工具大类详情展示（用户选定某个具体类别后） ================= */}
        {selectedCategory && (
          <div className="bg-white border-2 border-[#E5DACB] rounded-3xl p-4 sm:p-6 shadow-md flex-1 flex flex-col">
            {/* 子类别顶栏快捷切换标签 */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 border-b border-[#E5DACB] no-scrollbar">
              {DAOFA_CATEGORIES.map((c) => {
                const isCurrent = c.id === selectedCategory.id;
                const meta = CATEGORY_META[c.id] || CATEGORY_META.guojia;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId(c.id);
                      setSearchQuery('');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                      isCurrent
                        ? `${meta.badgeColor} ring-1.5 ring-blue-600 shadow-2xs`
                        : 'bg-[#FAF6F0] text-stone-600 hover:text-black border border-[#E5DACB]'
                    }`}
                  >
                    <span>{c.name}</span>
                    <span className="text-[10px] opacity-75 font-mono">
                      ({c.items[0] === '无' ? 0 : c.items.length})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 子分类标题及操作按钮 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-2 border-b border-[#F2ECE1]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#8C7A68]">
                  当前分类：
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[#1E1B18] flex items-center gap-2">
                  <span>{selectedCategory.name}</span>
                  <span className="text-xs font-normal text-stone-500">
                    （共 {selectedCategory.items[0] === '无' ? 0 : selectedCategory.items.length} 条大题知识点）
                  </span>
                </h2>
              </div>

              {selectedCategory.items[0] !== '无' && (
                <button
                  type="button"
                  onClick={() => handleCopyAllInCategory(selectedCategory)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F0] hover:bg-[#F2ECE1] border border-[#DDD0BE] text-stone-700 hover:text-black text-xs font-bold transition-all cursor-pointer self-start sm:self-auto"
                  title="一键复制本类全部知识点文本"
                >
                  {copiedId === `cat-all-${selectedCategory.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">已复制本分类全部知识点！</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-blue-700" />
                      <span>复制本分类全部知识点</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* 100% 原封不动呈现 txt 对应知识点 */}
            <div className="space-y-3 overflow-y-auto flex-1 max-h-[68vh] pr-1">
              {selectedCategory.items[0] === '无' ? (
                <div className="p-8 text-center bg-[#FAF6F0] rounded-2xl border border-dashed border-[#DDD0BE] my-6">
                  <p className="text-sm sm:text-base font-bold text-stone-500">
                    当前分类知识点标注为：<strong>无</strong>
                  </p>
                  <p className="text-xs text-stone-400 mt-1">
                    课标中该类别暂无独立汇总条目，答题时可参照个人类或社会类综合拓展。
                  </p>
                </div>
              ) : filteredCategoryItems.length === 0 ? (
                <div className="p-8 text-center text-stone-400 text-xs sm:text-sm">
                  未找到包含 “{searchQuery}” 的知识点
                </div>
              ) : (
                filteredCategoryItems.map((item, idx) => {
                  return (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 rounded-2xl bg-[#FFFBF5] border border-[#EADCC8] hover:border-blue-400 hover:shadow-xs transition-all flex items-start justify-between gap-3 group"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
                            #{idx + 1}
                          </span>
                        </div>
                        {/* 100% 原汁原味完整呈现 */}
                        <p className="text-sm sm:text-base font-bold text-[#1F1C18] leading-relaxed select-text">
                          {item}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(item, `item-${idx}`)}
                        className="p-2 rounded-xl bg-white border border-[#DDD0BE] text-stone-500 hover:text-blue-700 hover:border-blue-300 transition-colors cursor-pointer shrink-0"
                        title="复制该条知识点"
                      >
                        {copiedId === `item-${idx}` ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
