import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Atom,
  Calculator,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BookOpen,
  Search,
  Scale
} from 'lucide-react';
import {
  parseChemicalFormula,
  ParsedMolecule,
  ATOMIC_MASSES
} from '../utils/chemistryCalculator';
import {
  ALL_JUNIOR_HIGH_EQUATIONS,
  verifyChemicalEquationInput,
  VerificationResult,
  JuniorHighEquation
} from '../data/juniorHighEquations';

interface ChemicalMassCalculatorProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

// 常见初中化学常用字母与元素按键
const COMMON_ELEMENTS = [
  { symbol: 'H', name: '氢' },
  { symbol: 'C', name: '碳' },
  { symbol: 'N', name: '氮' },
  { symbol: 'O', name: '氧' },
  { symbol: 'Na', name: '钠' },
  { symbol: 'Mg', name: '镁' },
  { symbol: 'Al', name: '铝' },
  { symbol: 'Si', name: '硅' },
  { symbol: 'P', name: '磷' },
  { symbol: 'S', name: '硫' },
  { symbol: 'Cl', name: '氯' },
  { symbol: 'K', name: '钾' },
  { symbol: 'Ca', name: '钙' },
  { symbol: 'Mn', name: '锰' },
  { symbol: 'Fe', name: '铁' },
  { symbol: 'Cu', name: '铜' },
  { symbol: 'Zn', name: '锌' },
  { symbol: 'Ag', name: '银' },
  { symbol: 'Ba', name: '钡' },
  { symbol: 'Hg', name: '汞' }
];

// 大写字母按键行（方便用户直接点击输入任意元素字母）
const ALPHABET_KEYS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Z'
];

// 小写辅助字母
const LOWER_KEYS = ['a', 'b', 'c', 'd', 'e', 'g', 'i', 'l', 'm', 'n', 'o', 'r', 's', 't', 'u'];

// 数字与下标按键
const DIGIT_KEYS = [
  { char: '0', label: '0' },
  { char: '1', label: '1' },
  { char: '2', label: '2' },
  { char: '3', label: '3' },
  { char: '4', label: '4' },
  { char: '5', label: '5' },
  { char: '6', label: '6' },
  { char: '7', label: '7' },
  { char: '8', label: '8' },
  { char: '9', label: '9' },
  { char: '₂', label: '下标 2' },
  { char: '₃', label: '下标 3' },
  { char: '₄', label: '下标 4' },
  { char: '₅', label: '下标 5' }
];

// 符号按键
const OPERATOR_KEYS = [
  { char: '+', label: '+' },
  { char: '=', label: '=' },
  { char: '(', label: '(' },
  { char: ')', label: ')' },
  { char: '·', label: '·(结晶水)' },
  { char: '↑', label: '↑(气)' },
  { char: '↓', label: '↓(沉)' }
];

// 常用反应条件
const REACTION_CONDITIONS = [
  { text: '点燃', display: '点燃' },
  { text: '△', display: '加热(△)' },
  { text: '高温', display: '高温' },
  { text: '通电', display: '通电' },
  { text: 'MnO2', display: 'MnO₂催化' }
];

export const ChemicalMassCalculator: React.FC<ChemicalMassCalculatorProps> = ({
  onBack,
  deviceMode = 'desktop'
}) => {
  // 用户输入内容 (默认空，不要在上面有预设显示)
  const [inputText, setInputText] = useState<string>('');

  // 提交确认后的分析计算结果 (点击“确定”按钮后生效)
  const [submittedQuery, setSubmittedQuery] = useState<string>('');

  // 键盘字母抽屉切换：'elements' | 'alphabet'
  const [keypadMode, setKeypadMode] = useState<'elements' | 'alphabet'>('elements');

  // 下方初中方程式题库浏览器展开状态
  const [isEquationBrowserOpen, setIsEquationBrowserOpen] = useState<boolean>(false);
  const [equationSearchFilter, setEquationSearchFilter] = useState<string>('');

  // 复制反馈
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // 点击“确定”按钮
  const handleConfirm = () => {
    const q = inputText.trim();
    if (!q) return;
    setSubmittedQuery(q);
  };

  // 回车键响应
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleConfirm();
    }
  };

  // 键盘按键输入
  const handleAppendChar = (char: string) => {
    setInputText((prev) => prev + char);
  };

  // 退格删除
  const handleBackspace = () => {
    setInputText((prev) => prev.slice(0, -1));
  };

  // 一键清空
  const handleClear = () => {
    setInputText('');
    setSubmittedQuery('');
  };

  // 复制结果文本
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    });
  };

  // 计算与检验分析逻辑 (基于 submittedQuery)
  const analysisResult = useMemo(() => {
    if (!submittedQuery) return null;

    // 1. 判断是否含有等号、加号或中文名称，尝试作为化学方程式核验
    const isEquationCandidate =
      /[=→]|-->|->/.test(submittedQuery) ||
      submittedQuery.includes('+') ||
      submittedQuery.includes('电解水') ||
      submittedQuery.includes('燃烧') ||
      submittedQuery.includes('分解') ||
      submittedQuery.includes('制氧') ||
      submittedQuery.includes('炼铁');

    if (isEquationCandidate) {
      const eqVerify: VerificationResult = verifyChemicalEquationInput(submittedQuery);
      return {
        type: 'equation' as const,
        equationResult: eqVerify
      };
    }

    // 2. 尝试解析为单物质化学式，计算相对分子质量
    const parsedMolecule: ParsedMolecule | null = parseChemicalFormula(submittedQuery);
    if (parsedMolecule && parsedMolecule.relativeMolecularMass > 0) {
      return {
        type: 'molecule' as const,
        moleculeResult: parsedMolecule
      };
    }

    // 3. 若既非标准化学式，再次作为方程式检验（可能用户漏写了等号）
    const eqFallback = verifyChemicalEquationInput(submittedQuery);
    if (eqFallback.isEquation) {
      return {
        type: 'equation' as const,
        equationResult: eqFallback
      };
    }

    return {
      type: 'invalid' as const,
      rawInput: submittedQuery
    };
  }, [submittedQuery]);

  // 方程式题库过滤
  const filteredEquations = useMemo(() => {
    if (!equationSearchFilter.trim()) return ALL_JUNIOR_HIGH_EQUATIONS;
    const filter = equationSearchFilter.trim().toLowerCase();
    return ALL_JUNIOR_HIGH_EQUATIONS.filter(
      (eq) =>
        eq.name.toLowerCase().includes(filter) ||
        eq.rawEquation.toLowerCase().includes(filter) ||
        eq.chapter.toLowerCase().includes(filter) ||
        eq.phenomenon.toLowerCase().includes(filter)
    );
  }, [equationSearchFilter]);

  return (
    <div className="max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col space-y-5 animate-in fade-in duration-300">
      {/* 顶部标题与返回导航 */}
      <div className="flex items-center justify-between border-b border-[#E8DFC9] pb-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#DDD0BE] text-[#6A5A4A] hover:text-[#8C2E22] hover:border-[#8C2E22] transition-all shadow-2xs font-sans text-xs sm:text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回工具箱</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-[#8C2E22] text-white">
              <Scale className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-base sm:text-lg font-serif font-bold text-[#1E1B18] tracking-tight leading-none">
                化学质量与方程式核验
              </h1>
              <span className="text-[11px] text-[#7A6B5C]">
                相对分子质量精准计算 · 初中化学方程式科学纠错与证据证明
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 核心输入区与确定按钮 ================= */}
      <div className="bg-[#FCFAF7] border-2 border-[#D8C7B4] rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        {/* 输入框与「确定」按钮行 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs sm:text-sm font-serif font-bold text-[#2C241E] flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#8C2E22]" />
              <span>输入化学式或方程式（支持中文名称如：电解水、红磷燃烧）：</span>
            </label>
            {inputText && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs text-[#8C7A68] hover:text-red-700 cursor-pointer flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>清空</span>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            {/* 输入框：没有预设文字，纯净引导 */}
            <div className="relative flex-1">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="例如输入：CaCO3、Fe2O3、2H2+O2=2H2O、或者直接输：红磷燃烧..."
                className="w-full px-4 py-3 rounded-2xl border-2 border-[#D8C7B4] bg-white text-base sm:text-lg font-mono font-medium text-[#1E1B18] placeholder:text-[#A89887] placeholder:font-sans placeholder:text-sm focus:border-[#8C2E22] focus:outline-hidden transition-all shadow-inner"
              />
            </div>

            {/* 明确的“确定”按钮 */}
            <button
              type="button"
              onClick={handleConfirm}
              className="px-6 py-3 rounded-2xl bg-[#8C2E22] hover:bg-[#A33526] active:scale-95 text-white font-sans text-sm sm:text-base font-bold shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shrink-0 border border-[#8C2E22]"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>确定计算 / 检验</span>
            </button>
          </div>
        </div>

        {/* ================= 字母与常用化学符号键盘 (直接在下面) ================= */}
        <div className="pt-2 border-t border-[#E8DFC9] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs font-bold text-[#5A4B3C]">
              <span>点击直接输入符号与字母：</span>
            </div>
            {/* 键盘模式切换：常用元素 vs A-Z 字母 */}
            <div className="flex items-center bg-[#EFE8DC] p-0.5 rounded-lg text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setKeypadMode('elements')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  keypadMode === 'elements'
                    ? 'bg-white text-[#8C2E22] shadow-2xs'
                    : 'text-[#6A5A4A]'
                }`}
              >
                初中必背元素
              </button>
              <button
                type="button"
                onClick={() => setKeypadMode('alphabet')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  keypadMode === 'alphabet'
                    ? 'bg-white text-[#8C2E22] shadow-2xs'
                    : 'text-[#6A5A4A]'
                }`}
              >
                A-Z 全字母表
              </button>
            </div>
          </div>

          {/* 1. 元素按键行 或 A-Z 字母表 */}
          {keypadMode === 'elements' ? (
            <div className="flex flex-wrap gap-1.5">
              {COMMON_ELEMENTS.map((el) => (
                <button
                  key={el.symbol}
                  type="button"
                  onClick={() => handleAppendChar(el.symbol)}
                  className="px-2.5 py-1.5 rounded-xl bg-white border border-[#D5C6B5] hover:border-[#8C2E22] hover:bg-[#FFF8F5] active:scale-90 text-[#2C241E] font-mono font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer flex items-baseline gap-1"
                  title={`${el.name} (Ar=${ATOMIC_MASSES[el.symbol]?.mass || '?'})`}
                >
                  <span className="text-[#8C2E22]">{el.symbol}</span>
                  <span className="text-[10px] text-[#7A6B5C] font-serif">{el.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-1.5">
              {/* 大写字母 */}
              <div className="flex flex-wrap gap-1">
                {ALPHABET_KEYS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleAppendChar(char)}
                    className="w-8 h-8 rounded-lg bg-white border border-[#D5C6B5] hover:border-[#8C2E22] hover:bg-[#FFF8F5] active:scale-90 text-[#2C241E] font-mono font-bold text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center"
                  >
                    {char}
                  </button>
                ))}
              </div>
              {/* 小写字母 */}
              <div className="flex flex-wrap gap-1">
                <span className="text-[10px] text-[#8C7A68] self-center pr-1">小写:</span>
                {LOWER_KEYS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleAppendChar(char)}
                    className="w-7 h-7 rounded-lg bg-[#FAF5EE] border border-[#DDD0BF] hover:border-[#8C2E22] active:scale-90 text-[#44382E] font-mono font-semibold text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center"
                  >
                    {char}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. 数字、下标与运算符号按键 */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {/* 数字 0-9 */}
            {DIGIT_KEYS.slice(0, 10).map((item) => (
              <button
                key={item.char}
                type="button"
                onClick={() => handleAppendChar(item.char)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white border border-[#D5C6B5] hover:border-[#8C2E22] hover:bg-[#FFF8F5] active:scale-90 text-[#1E1B18] font-mono font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer flex items-center justify-center"
              >
                {item.char}
              </button>
            ))}

            <div className="h-6 w-px bg-[#D5C6B5] mx-1" />

            {/* 常用下标数字 */}
            {DIGIT_KEYS.slice(10).map((item) => (
              <button
                key={item.char}
                type="button"
                onClick={() => handleAppendChar(item.char)}
                className="px-2 h-7 sm:h-8 rounded-lg bg-[#F0EBE1] border border-[#CFC0AF] hover:border-[#8C2E22] active:scale-90 text-[#8C2E22] font-mono font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer flex items-center justify-center"
                title={item.label}
              >
                {item.char}
              </button>
            ))}

            <div className="h-6 w-px bg-[#D5C6B5] mx-1" />

            {/* 符号 +, =, (), ·, ↑, ↓ */}
            {OPERATOR_KEYS.map((item) => (
              <button
                key={item.char}
                type="button"
                onClick={() => handleAppendChar(item.char)}
                className="px-2.5 h-7 sm:h-8 rounded-lg bg-white border border-[#D5C6B5] hover:border-[#8C2E22] active:scale-90 text-[#2C241E] font-mono font-bold text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center"
                title={item.label}
              >
                {item.char}
              </button>
            ))}

            <div className="h-6 w-px bg-[#D5C6B5] mx-1" />

            {/* 反应条件快捷插入 */}
            {REACTION_CONDITIONS.map((cond) => (
              <button
                key={cond.text}
                type="button"
                onClick={() => handleAppendChar(`==(${cond.text})==`)}
                className="px-2 py-1 rounded-lg bg-[#F5EDE2] border border-[#DDD0BE] hover:border-[#8C2E22] text-[#8C2E22] font-sans font-bold text-[11px] shadow-2xs transition-all cursor-pointer"
              >
                {cond.display}
              </button>
            ))}

            {/* 退格键 */}
            <button
              type="button"
              onClick={handleBackspace}
              className="px-3 h-7 sm:h-8 rounded-lg bg-[#EFE7DC] hover:bg-[#E5DACB] active:scale-90 text-[#5A4B3C] font-sans font-bold text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center ml-auto"
              title="退格删除最后一个字符"
            >
              ⌫ 退格
            </button>
          </div>
        </div>
      </div>

      {/* ================= 确定后的分析结果输出区域 ================= */}
      {analysisResult && (
        <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
          {/* 情况 1: 用户输入的是方程式核验结果 */}
          {analysisResult.type === 'equation' && (
            <div className="space-y-4">
              {/* 正确还是错误横幅 */}
              {analysisResult.equationResult.isCorrect ? (
                <div className="p-4 sm:p-5 rounded-3xl bg-[#E8F5E9] border-2 border-[#81C784] shadow-md flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#2E7D32] shrink-0 mt-0.5" />
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#1B5E20]">
                        该化学方程式验证正确！
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#A5D6A7] text-[#1B5E20]">
                        符合客观事实 · 质量守恒
                      </span>
                    </div>
                    <p className="text-xs text-[#2E7D32]">
                      所输入的化学方程式完全符合中国初中化学（人教版/统编版）教材考纲标准，符合质量守恒定律。
                    </p>
                  </div>
                </div>
              ) : (
                /* 错误方程式：必须明确告知是错误的，并且给出切实的科学证明依据 */
                <div className="p-4 sm:p-5 rounded-3xl bg-[#FFEBEE] border-2 border-[#E57373] shadow-md space-y-3">
                  <div className="flex items-start gap-3">
                    <XCircle className="w-6 h-6 text-[#C62828] shrink-0 mt-0.5" />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base sm:text-lg font-serif font-bold text-[#B71C1C]">
                          {analysisResult.equationResult.errorMessage || '该化学方程式是错误的！'}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#EF9A9A] text-[#B71C1C]">
                          {analysisResult.equationResult.errorCategory || '未通过科学验证'}
                        </span>
                      </div>
                      <p className="text-xs text-[#C62828]">
                        初中化学方程式必须严格遵循客观事实与质量守恒定律，以下为您提供切实的证明依据。
                      </p>
                    </div>
                  </div>

                  {/* 切实证明依据卡片 (证明是错误的才行) */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#FFCDD2] shadow-xs space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#B71C1C]">
                      <AlertTriangle className="w-4 h-4" />
                      <span>科学事实与定律证明：为什么该方程式是错误的？</span>
                    </div>

                    <div className="text-xs sm:text-sm font-sans text-[#3E2723] leading-relaxed bg-[#FFF8F8] p-3 rounded-xl border border-[#FFEBEE]">
                      {analysisResult.equationResult.concreteProof}
                    </div>

                    {/* 如果有原子数目不平衡对比表格，清晰可视化列出证明 */}
                    {analysisResult.equationResult.atomicDiff &&
                      analysisResult.equationResult.atomicDiff.some((d) => !d.balanced) && (
                        <div className="overflow-x-auto pt-1">
                          <table className="w-full text-xs text-left border-collapse">
                            <thead>
                              <tr className="bg-[#FFEBEE] text-[#B71C1C] border-b border-[#FFCDD2]">
                                <th className="p-2 font-bold">元素</th>
                                <th className="p-2 font-bold">反应前原子数 (左侧)</th>
                                <th className="p-2 font-bold">反应后原子数 (右侧)</th>
                                <th className="p-2 font-bold">守恒状态</th>
                              </tr>
                            </thead>
                            <tbody>
                              {analysisResult.equationResult.atomicDiff.map((row) => (
                                <tr
                                  key={row.element}
                                  className={`border-b border-[#F5E6E6] ${
                                    row.balanced ? 'bg-white' : 'bg-red-50/60 font-bold'
                                  }`}
                                >
                                  <td className="p-2 font-mono text-[#8C2E22]">{row.element}</td>
                                  <td className="p-2 font-mono">{row.leftCount}</td>
                                  <td className="p-2 font-mono">{row.rightCount}</td>
                                  <td className="p-2">
                                    {row.balanced ? (
                                      <span className="text-green-700">✓ 守恒</span>
                                    ) : (
                                      <span className="text-red-600">
                                        ✗ 不守恒 (相差 {Math.abs(row.leftCount - row.rightCount)})
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                  </div>
                </div>
              )}

              {/* 标准方程式详情展示 (无论是正确匹配还是纠错建议) */}
              {(analysisResult.equationResult.matchedEquation ||
                analysisResult.equationResult.suggestedEquation) && (
                <div className="bg-[#FCFAF7] border-2 border-[#D8C7B4] rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
                  {(() => {
                    const eq =
                      analysisResult.equationResult.matchedEquation ||
                      analysisResult.equationResult.suggestedEquation!;
                    const isSuggested = !analysisResult.equationResult.matchedEquation;

                    return (
                      <>
                        <div className="flex items-center justify-between border-b border-[#E8DFC9] pb-3">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-[#8C2E22] text-white">
                                {isSuggested ? '初中标准正确方程式对照' : '初中标准方程式'}
                              </span>
                              <span className="text-xs font-bold text-[#7A6B5C]">
                                {eq.chapter}
                              </span>
                            </div>
                            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#1E1B18]">
                              {eq.name}
                            </h2>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopy(eq.rawEquation, 'eq_copy')}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#DDD0BE] text-xs font-bold text-[#5A4B3C] hover:border-[#8C2E22] cursor-pointer shadow-2xs"
                          >
                            {copiedKey === 'eq_copy' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-green-600" />
                                <span className="text-green-600">已复制</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>复制方程式</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* 标准方程式大字版展示 */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E0D5C5] text-center shadow-inner">
                          <div className="font-mono font-bold text-lg sm:text-2xl text-[#8C2E22] tracking-wide break-all">
                            {eq.rawEquation}
                          </div>
                          <div className="flex items-center justify-center gap-3 pt-2 text-xs font-sans text-[#7A6B5C]">
                            <span>反应条件：<strong className="text-[#1E1B18]">{eq.condition}</strong></span>
                            <span>•</span>
                            <span>反应类型：<strong className="text-[#1E1B18]">{eq.reactionType}</strong></span>
                          </div>
                        </div>

                        {/* 质量守恒定律验证与式量比 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="p-3.5 rounded-2xl bg-white border border-[#E0D5C5] space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-bold text-[#5A4B3C]">
                              <span className="flex items-center gap-1.5">
                                <Scale className="w-4 h-4 text-[#8C2E22]" />
                                <span>质量守恒定律式量核算</span>
                              </span>
                              <span className="text-green-700">两侧严格相等</span>
                            </div>
                            <div className="flex items-center justify-between text-xs font-mono pt-1">
                              <div>
                                <span className="text-[#7A6B5C]">反应前总式量:</span>{' '}
                                <strong className="text-base text-[#1E1B18]">{eq.leftFormulaMass}</strong>
                              </div>
                              <span className="text-[#8C2E22] font-bold text-sm">===</span>
                              <div>
                                <span className="text-[#7A6B5C]">反应后总式量:</span>{' '}
                                <strong className="text-base text-[#1E1B18]">{eq.rightFormulaMass}</strong>
                              </div>
                            </div>
                            <p className="text-[11px] text-[#7A6B5C] font-sans">
                              各物质质量比：{eq.massRatioDetails}
                            </p>
                          </div>

                          <div className="p-3.5 rounded-2xl bg-white border border-[#E0D5C5] space-y-1.5">
                            <span className="text-xs font-bold text-[#5A4B3C] flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-[#8C2E22]" />
                              <span>实验现象</span>
                            </span>
                            <p className="text-xs text-[#2C241E] leading-relaxed">
                              {eq.phenomenon}
                            </p>
                          </div>
                        </div>

                        {/* 初中考点重点剖析 */}
                        <div className="p-3.5 rounded-2xl bg-[#F7F2EB] border border-[#E0D5C5] space-y-1">
                          <span className="text-xs font-bold text-[#8C2E22] flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4" />
                            <span>初中化学中考高频核心考点</span>
                          </span>
                          <p className="text-xs text-[#4E3F30] leading-relaxed font-sans">
                            {eq.examPoints}
                          </p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* 情况 2: 用户输入的是单物质化学式，输出相对分子质量 */}
          {analysisResult.type === 'molecule' && (
            <div className="bg-[#FCFAF7] border-2 border-[#D8C7B4] rounded-3xl p-4 sm:p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8DFC9] pb-3">
                <div className="flex items-baseline gap-3">
                  <h2 className="text-2xl sm:text-3xl font-mono font-bold text-[#8C2E22]">
                    {analysisResult.moleculeResult.originalFormula}
                  </h2>
                  <span className="text-xs text-[#7A6B5C] font-sans">
                    相对分子质量计算分析
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `化学式: ${analysisResult.moleculeResult.originalFormula}\n相对分子质量 Mr = ${analysisResult.moleculeResult.relativeMolecularMass}\n计算过程: ${analysisResult.moleculeResult.calculationSteps}\n质量比: ${analysisResult.moleculeResult.massRatioString}`,
                      'mol_copy'
                    )
                  }
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#DDD0BE] text-xs font-bold text-[#5A4B3C] hover:border-[#8C2E22] cursor-pointer shadow-2xs self-start sm:self-auto"
                >
                  {copiedKey === 'mol_copy' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-green-600">已复制结果</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>复制计算数据</span>
                    </>
                  )}
                </button>
              </div>

              {/* 核心相对分子质量与计算步骤展示 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-[#E0D5C5] shadow-xs flex flex-col justify-between space-y-2">
                  <span className="text-xs font-serif font-bold text-[#6A5A4A]">
                    相对分子质量 (Mr)
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-mono font-bold text-[#8C2E22] tracking-tight">
                      {analysisResult.moleculeResult.relativeMolecularMass}
                    </span>
                    {analysisResult.moleculeResult.coefficient > 1 && (
                      <span className="text-xs text-[#7A6B5C] font-mono">
                        (含系数{analysisResult.moleculeResult.coefficient}后式量:{' '}
                        {analysisResult.moleculeResult.formulaMass})
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-mono text-[#55473A] bg-[#FAF6F0] p-2 rounded-xl border border-[#EAE0D2]">
                    过程：{analysisResult.moleculeResult.calculationSteps}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E0D5C5] shadow-xs flex flex-col justify-between space-y-2">
                  <span className="text-xs font-serif font-bold text-[#6A5A4A]">
                    元素质量比 (最简整数比)
                  </span>
                  <div className="font-mono font-bold text-base sm:text-lg text-[#1E1B18] py-1">
                    {analysisResult.moleculeResult.massRatioString}
                  </div>
                  <span className="text-[11px] text-[#7A6B5C] font-sans">
                    依据公式：各元素质量比 = 各元素 (相对原子质量 × 原子个数) 之比
                  </span>
                </div>
              </div>

              {/* 各元素质量分数明细表 (含可视化条形进度) */}
              <div className="space-y-2.5">
                <h3 className="text-xs sm:text-sm font-serif font-bold text-[#2C241E] flex items-center gap-1.5">
                  <Atom className="w-4 h-4 text-[#8C2E22]" />
                  <span>各元素原子个数与质量分数 (%)</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {analysisResult.moleculeResult.elements.map((el) => (
                    <div
                      key={el.symbol}
                      className="p-3.5 rounded-2xl bg-white border border-[#E0D5C5] shadow-2xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono font-bold text-lg text-[#8C2E22]">
                            {el.symbol}
                          </span>
                          <span className="font-serif text-xs text-[#55473A]">{el.name}</span>
                          <span className="font-mono text-[10px] text-[#7A6B5C]">
                            (Ar={el.atomicMass})
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF4ED] text-xs font-mono font-bold text-[#8C2E22]">
                          × {el.count}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#7A6B5C]">式量贡献: {el.totalMass}</span>
                        <strong className="font-mono text-sm text-[#1E1B18]">
                          {el.massFraction.toFixed(2)}%
                        </strong>
                      </div>

                      {/* 进度条 */}
                      <div className="w-full bg-[#EFE8DD] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#8C2E22] h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(el.massFraction, 4)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 情况 3: 无效输入提示 */}
          {analysisResult.type === 'invalid' && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                无法解析「<strong>{submittedQuery}</strong>
                」。请确认输入的是规范的初中化学式（如 H2O、CaCO3）或化学方程式（如 2H2 + O2 = 2H2O），或直接输入中文名称如“电解水”。
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= 下方折叠：初中全部化学方程式大全（68个，支持一键检索与填入） ================= */}
      <div className="border border-[#D8C7B4] rounded-3xl bg-[#FCFAF7] p-4 sm:p-5 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setIsEquationBrowserOpen((prev) => !prev)}
            className="flex items-center gap-2 font-serif font-bold text-sm sm:text-base text-[#1E1B18] hover:text-[#8C2E22] cursor-pointer text-left"
          >
            <BookOpen className="w-4 h-4 text-[#8C2E22]" />
            <span>初中化学全部标准方程式资料库（共收录 {ALL_JUNIOR_HIGH_EQUATIONS.length} 个）</span>
            <span className="text-xs text-[#8C2E22] underline font-sans ml-1">
              {isEquationBrowserOpen ? '收起' : '点击展开浏览 / 查阅'}
            </span>
          </button>

          {isEquationBrowserOpen && (
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#8C7A68] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={equationSearchFilter}
                onChange={(e) => setEquationSearchFilter(e.target.value)}
                placeholder="搜索题库方程式、现象..."
                className="w-full pl-8 pr-3 py-1 text-xs rounded-lg border border-[#D8C7B4] bg-white focus:outline-hidden"
              />
            </div>
          )}
        </div>

        {isEquationBrowserOpen && (
          <div className="pt-2 border-t border-[#E8DFC9] space-y-2.5 max-h-[460px] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredEquations.map((eq) => (
                <div
                  key={eq.id}
                  className="p-3 rounded-2xl bg-white border border-[#E0D5C5] hover:border-[#8C2E22] transition-colors shadow-2xs space-y-1.5 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#8C2E22] font-serif">
                      {eq.name}
                    </span>
                    <span className="text-[10px] text-[#7A6B5C] font-mono">
                      {eq.reactionType}
                    </span>
                  </div>

                  <div className="font-mono text-xs font-bold text-[#1E1B18] bg-[#FAF5EE] p-2 rounded-xl border border-[#EFE7DC] break-all">
                    {eq.rawEquation}
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="text-[#7A6B5C] truncate max-w-[200px]" title={eq.phenomenon}>
                      {eq.phenomenon}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setInputText(eq.rawEquation);
                        setSubmittedQuery(eq.rawEquation);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-2 py-0.5 rounded-lg bg-[#FAF0E6] hover:bg-[#8C2E22] hover:text-white text-[#8C2E22] font-bold text-[10px] transition-colors cursor-pointer shrink-0 ml-2"
                    >
                      填入检验 →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
