import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  FlaskConical,
  Flame,
  Zap,
  Layers,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Filter,
  Wrench
} from 'lucide-react';
import {
  CHEMICAL_EQUATIONS,
  ChemicalEquationItem
} from '../data/chemicalEquationsData';

interface ChemicalFormulaToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

/**
 * 格式化渲染化学分子式（智能识别元素符号、括号、角标数字，并区分大写配平系数）
 */
export function FormattedFormula({ text }: { text: string }) {
  // 如果文本中已经包含了 Unicode 下标数字（如 ₂ ₃ ₄ ₅），直接以高质量排版展示
  return (
    <span className="font-sans font-bold tracking-normal inline-block select-text">
      {text}
    </span>
  );
}

/**
 * 标准化学反应等号 / 箭头组件（条件严格居中置于符号上方，如“点燃”、“△”、“通电”、“高温”、“MnO₂”）
 */
export function ReactionOperator({
  isBalanced,
  condition,
  subCondition
}: {
  isBalanced: boolean;
  condition?: string;
  subCondition?: string;
}) {
  return (
    <div className="inline-flex flex-col items-center justify-center mx-2 sm:mx-3 shrink-0 select-none align-middle min-w-[36px] sm:min-w-[48px]">
      {/* 顶部主条件（如 点燃、△、高温、通电、MnO₂） */}
      {condition && (
        <span className="text-[10px] sm:text-xs font-bold text-amber-700 leading-none mb-0.5 tracking-wider px-1">
          {condition}
        </span>
      )}
      {/* 催化剂/次条件（如 MnO₂ 下方的 △） */}
      {subCondition && (
        <span className="text-[9px] sm:text-[10px] font-bold text-amber-600 leading-none mb-0.5 px-0.5">
          {subCondition}
        </span>
      )}

      {/* 反应主体符号：配平用长双横线等号“=”，未配平用箭头“→” */}
      <div className="text-base sm:text-xl font-black font-mono leading-none tracking-tighter text-[#1F1C18] flex items-center justify-center">
        {isBalanced ? (
          <span className="inline-block tracking-[-2px] scale-x-125 font-bold">=</span >
        ) : (
          <span className="inline-block text-lg sm:text-xl font-bold">→</span>
        )}
      </div>
    </div>
  );
}

export const ChemicalFormulaTool: React.FC<ChemicalFormulaToolProps> = ({
  onBack,
  deviceMode = 'desktop'
}) => {
  // 顶端滑钮模式切换：'balanced' (配平模式，默认) | 'unbalanced' (未配平模式)
  const [mode, setMode] = useState<'balanced' | 'unbalanced'>('balanced');

  // 学期选择：'九上' | '九下' (默认九年级上册)
  const [selectedSemester, setSelectedSemester] = useState<'九上' | '九下'>('九上');

  // 搜索关键字
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 当前选中的化学式项（非 null 时跳转到第二个页面：实验现象详情页面）
  const [selectedEquation, setSelectedEquation] = useState<ChemicalEquationItem | null>(null);

  // 复制反馈状态
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isBalanced = mode === 'balanced';

  // 过滤当前学期与搜索条件下的化学式
  const filteredList = useMemo(() => {
    return CHEMICAL_EQUATIONS.filter((item) => {
      if (item.semester !== selectedSemester) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        item.title.toLowerCase().includes(q) ||
        item.balanced.fullText.toLowerCase().includes(q) ||
        item.unbalanced.fullText.toLowerCase().includes(q) ||
        item.phenomenon.toLowerCase().includes(q) ||
        Boolean(
          item.apparatus?.some(
            (a) => a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q)
          )
        )
      );
    });
  }, [selectedSemester, searchQuery]);

  // 处理前后翻页（在实验现象详情页）
  const currentSemesterList = useMemo(() => {
    return CHEMICAL_EQUATIONS.filter((item) => item.semester === selectedSemester);
  }, [selectedSemester]);

  const currentIndex = useMemo(() => {
    if (!selectedEquation) return -1;
    return currentSemesterList.findIndex((item) => item.id === selectedEquation.id);
  }, [selectedEquation, currentSemesterList]);

  const handlePrevEquation = () => {
    if (currentIndex > 0) {
      setSelectedEquation(currentSemesterList[currentIndex - 1]);
    }
  };

  const handleNextEquation = () => {
    if (currentIndex < currentSemesterList.length - 1) {
      setSelectedEquation(currentSemesterList[currentIndex + 1]);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    });
  };

  return (
    <div
      className="min-h-screen bg-[#FAF7F2] text-[#1E1B18] flex flex-col"
      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" }}
    >
      {/* ================= 顶栏 Header ================= */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7DFD3] shadow-2xs px-3 sm:px-6 py-2.5 sm:py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* 左侧返回按钮 */}
          <button
            type="button"
            onClick={() => {
              if (selectedEquation) {
                setSelectedEquation(null);
              } else {
                onBack();
              }
            }}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#F7F2EB] hover:bg-[#EFE8DD] border border-[#DDD3C5] text-[#5A2E8A] font-bold text-xs sm:text-sm transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>{selectedEquation ? '返回化学式列表' : '返回工具箱'}</span>
          </button>

          {/* 标题 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-black">
              <FlaskConical className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-xl font-bold text-[#1E1B18] tracking-tight">
                化学式与现象速查
              </h1>
            </div>
          </div>

          {/* 最顶上滑钮模式切换开关：配平 / 未配平（默认配平） */}
          <div className="flex items-center bg-[#EDE7F6] p-1 rounded-xl border border-[#D1C4E9] shadow-inner shrink-0">
            <button
              type="button"
              onClick={() => setMode('balanced')}
              className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                mode === 'balanced'
                  ? 'bg-purple-700 text-white shadow-xs scale-102'
                  : 'text-purple-900 hover:text-purple-950'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${mode === 'balanced' ? 'inline' : 'hidden'}`} />
              <span>配平</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('unbalanced')}
              className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                mode === 'unbalanced'
                  ? 'bg-purple-700 text-white shadow-xs scale-102'
                  : 'text-purple-900 hover:text-purple-950'
              }`}
            >
              <SlidersHorizontal className={`w-3.5 h-3.5 ${mode === 'unbalanced' ? 'inline' : 'hidden'}`} />
              <span>未配平</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================= 页面主内容区域 ================= */}
      <main className="max-w-6xl w-full mx-auto flex-1 p-3 sm:p-6 flex flex-col">
        {/* ================= 视图一：化学式列表页面 ================= */}
        {!selectedEquation ? (
          <div className="space-y-4 sm:space-y-6 flex-1 flex flex-col">
            {/* 顶层学期选择器：九上 / 九下（大按钮直观切换，已去除(20式)） */}
            <div className="bg-white p-3 sm:p-5 rounded-2xl border border-[#E7DFD3] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-xs sm:text-sm font-bold text-[#6B5A4B] shrink-0 flex items-center gap-1">
                  <BookOpen className="w-4 h-4 text-purple-700" />
                  学期分类：
                </span>
                <div className="grid grid-cols-2 gap-2 flex-1 sm:flex-initial">
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('九上')}
                    className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                      selectedSemester === '九上'
                        ? 'bg-purple-700 text-white border-purple-700 shadow-md scale-102'
                        : 'bg-[#FAF7F2] text-[#4A392C] border-[#DDD3C5] hover:border-purple-600 hover:bg-white'
                    }`}
                  >
                    <span>九年级上册</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedSemester('九下')}
                    className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                      selectedSemester === '九下'
                        ? 'bg-purple-700 text-white border-purple-700 shadow-md scale-102'
                        : 'bg-[#FAF7F2] text-[#4A392C] border-[#DDD3C5] hover:border-purple-600 hover:bg-white'
                    }`}
                  >
                    <span>九年级下册</span>
                  </button>
                </div>
              </div>

              {/* 实时搜索框 */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#9C8E7D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索化学反应名称或化学式..."
                  className="w-full pl-9 pr-3 py-1.5 bg-[#FAF7F2] border border-[#DDD3C5] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-purple-600 focus:bg-white transition-all font-sans font-medium"
                />
              </div>
            </div>

            {/* 化学式卡片网格列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 flex-1">
              {filteredList.map((item) => {
                const formulaData = isBalanced ? item.balanced : item.unbalanced;

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedEquation(item)}
                    className="group bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#E7DFD3] hover:border-purple-600 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between relative"
                  >
                    {/* 顶部标题与标签（已去除 #序号 与 复制按钮） */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#1E1B18] group-hover:text-purple-900 transition-colors">
                          {item.title}
                        </h3>
                        {/* 反应类型：加大加粗 */}
                        {item.category && (
                          <div className="mt-1">
                            <span className="text-xs sm:text-sm text-[#6B5A4B] font-bold bg-[#FAF7F2] px-2 py-0.5 rounded-md border border-[#E7DFD3] inline-block">
                              反应类型：{item.category}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 核心标准化学式展示栏（标准化学符号，条件严格置于反应符号正上方） */}
                    <div className="my-2 p-3 sm:p-4 rounded-xl bg-[#FAF8F5] border border-[#EBE2D5] group-hover:bg-[#FAF4FF] group-hover:border-purple-200 transition-colors flex items-center justify-center flex-wrap text-center">
                      <div className="text-base sm:text-lg font-bold text-[#1F1C18] flex items-center justify-center flex-wrap gap-1 leading-normal">
                        {/* 左边反应物 */}
                        <FormattedFormula text={formulaData.left} />

                        {/* 反应符号与反应条件 */}
                        <ReactionOperator
                          isBalanced={isBalanced}
                          condition={formulaData.condition}
                          subCondition={formulaData.subCondition}
                        />

                        {/* 右边生成物 */}
                        <FormattedFormula text={formulaData.right} />
                      </div>
                    </div>

                    {/* 底部跳转提示（现象预览：加大加粗） */}
                    <div className="pt-2.5 border-t border-[#F2ECE1] flex items-center justify-between text-xs sm:text-sm font-bold text-purple-700 group-hover:text-purple-900">
                      <span className="flex items-center gap-1.5 text-xs sm:text-sm text-[#3E3228] font-bold truncate max-w-[230px] sm:max-w-[320px]">
                        <span className="font-extrabold text-purple-800 shrink-0">现象预览:</span>
                        <span className="truncate font-semibold text-[#4A3B2C]">{item.phenomenon}</span>
                      </span>

                      <span className="flex items-center gap-0.5 text-xs sm:text-sm font-bold shrink-0 text-purple-700 group-hover:translate-x-1 transition-transform">
                        <span>{item.apparatus?.length ? '现象与仪器' : '查看实验现象'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ================= 视图二：点击化学式后跳转的第二个页面（实验现象详情页面） ================= */
          <div className="bg-white rounded-3xl border-2 border-purple-200 p-4 sm:p-8 shadow-xl space-y-6 flex-1 flex flex-col justify-between animate-in fade-in zoom-in-95 duration-150">
            {/* 顶栏信息与前后导航 */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E7DFD3] gap-2">
              <button
                type="button"
                onClick={() => setSelectedEquation(null)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE8DD] border border-[#DDD3C5] text-[#5A2E8A] font-bold text-xs sm:text-sm cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回化学式列表</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevEquation}
                  disabled={currentIndex <= 0}
                  className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-purple-50 text-[#4A392C] border border-[#DDD3C5] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  title="上一个化学式"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <span className="text-xs font-mono font-bold text-[#7A6D5E] px-2">
                  {currentIndex + 1} / {currentSemesterList.length}
                </span>

                <button
                  type="button"
                  onClick={handleNextEquation}
                  disabled={currentIndex >= currentSemesterList.length - 1}
                  className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-purple-50 text-[#4A392C] border border-[#DDD3C5] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  title="下一个化学式"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 反应标题与基本信息 */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-bold text-xs border border-purple-200">
                <span>{selectedEquation.semester === '九上' ? '九年级上册' : '九年级下册'}</span>
                {selectedEquation.category && <span>· {selectedEquation.category}</span>}
              </div>

              <h2 className="text-xl sm:text-3xl font-bold text-[#1E1B18] tracking-tight">
                {selectedEquation.title}
              </h2>
            </div>

            {/* 化学方程式与符号表达式双重标准对照展示 */}
            <div className="space-y-4">
              {/* 化学方程式（配平版） */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF4FF] border border-purple-200 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-purple-800 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    化学方程式（配平）
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText(selectedEquation.balanced.fullText, 'detail-bal')}
                    className="text-xs text-purple-700 hover:text-purple-950 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === 'detail-bal' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>复制方程式</span>
                  </button>
                </div>

                <div className="text-lg sm:text-2xl font-bold text-[#1E1B18] flex items-center justify-center flex-wrap py-2">
                  <FormattedFormula text={selectedEquation.balanced.left} />
                  <ReactionOperator
                    isBalanced={true}
                    condition={selectedEquation.balanced.condition}
                    subCondition={selectedEquation.balanced.subCondition}
                  />
                  <FormattedFormula text={selectedEquation.balanced.right} />
                </div>
              </div>

              {/* 符号表达式（未配平版） */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF7F2] border border-[#E7DFD3] shadow-2xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[#7A6D5E] flex items-center gap-1">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    符号表达式（未配平）
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText(selectedEquation.unbalanced.fullText, 'detail-unbal')}
                    className="text-xs text-[#7A6D5E] hover:text-black font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === 'detail-unbal' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>复制</span>
                  </button>
                </div>

                <div className="text-base sm:text-xl font-bold text-[#4A392C] flex items-center justify-center flex-wrap py-1.5">
                  <FormattedFormula text={selectedEquation.unbalanced.left} />
                  <ReactionOperator
                    isBalanced={false}
                    condition={selectedEquation.unbalanced.condition}
                    subCondition={selectedEquation.unbalanced.subCondition}
                  />
                  <FormattedFormula text={selectedEquation.unbalanced.right} />
                </div>
              </div>
            </div>

            {/* 核心重点：实验现象（100% 按照用户给定文字，大字号、醒目突出） */}
            <div className="p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-[#FFF9EE] via-white to-[#FFF4E5] border-2 border-amber-300 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-base sm:text-lg">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                  <span>实验现象</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(selectedEquation.phenomenon, 'phenomenon-copy')}
                  className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 cursor-pointer"
                >
                  {copiedId === 'phenomenon-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>复制现象</span>
                </button>
              </div>

              <div className="text-base sm:text-xl font-bold text-[#2A1D0E] leading-relaxed pt-2 pl-1 select-text tracking-wide">
                现象：{selectedEquation.phenomenon}
              </div>
            </div>

            {/* 仪器作用（置于实验现象正下方） */}
            {selectedEquation.apparatus && selectedEquation.apparatus.length > 0 && (
              <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#F2FAF8] via-white to-[#EDF7F4] border-2 border-teal-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-teal-800 font-bold text-base sm:text-lg">
                    <Wrench className="w-5 h-5 text-teal-600" />
                    <span>仪器作用</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        selectedEquation.apparatus!
                          .map((a) => `${a.name}：${a.role}`)
                          .join('\n'),
                        'apparatus-copy'
                      )
                    }
                    className="text-xs font-bold text-teal-800 hover:text-teal-950 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-100 hover:bg-teal-200 cursor-pointer"
                  >
                    {copiedId === 'apparatus-copy' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>复制仪器作用</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {selectedEquation.apparatus.map((item, idx) => (
                    <div
                      key={`${item.name}-${idx}`}
                      className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/90 border border-teal-100 shadow-2xs"
                    >
                      <span className="shrink-0 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-900 border border-teal-200 font-bold text-xs sm:text-sm">
                        {item.name}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#1E1B18] leading-snug pt-0.5 select-text">
                        {item.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 底部前后快捷翻看 */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={handlePrevEquation}
                disabled={currentIndex <= 0}
                className="px-4 py-2 rounded-xl bg-[#FAF7F2] hover:bg-purple-50 text-xs sm:text-sm font-bold text-purple-900 border border-[#DDD3C5] disabled:opacity-30 cursor-pointer flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>上一条反应</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedEquation(null)}
                className="px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm shadow-md cursor-pointer"
              >
                返回全部化学式
              </button>

              <button
                type="button"
                onClick={handleNextEquation}
                disabled={currentIndex >= currentSemesterList.length - 1}
                className="px-4 py-2 rounded-xl bg-[#FAF7F2] hover:bg-purple-50 text-xs sm:text-sm font-bold text-purple-900 border border-[#DDD3C5] disabled:opacity-30 cursor-pointer flex items-center gap-1"
              >
                <span>下一条反应</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ChemicalFormulaTool;
