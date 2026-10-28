import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Check,
  BookOpen,
  CheckSquare,
  Square,
  Sparkles,
  Layers
} from 'lucide-react';
import {
  JUNIOR_ENGLISH_VOCAB,
  SemesterData,
  UnitData,
  WordEntry
} from '../data/juniorEnglishVocabData';

interface EnglishWordSelectorProps {
  onBack: () => void;
  onSelectWords: (words: WordEntry[], titleSuggestion: string) => void;
}

export const EnglishWordSelector: React.FC<EnglishWordSelectorProps> = ({
  onBack,
  onSelectWords,
}) => {
  // 选中的学期（默认：七上）
  const [selectedSemesterName, setSelectedSemesterName] = useState<string>('七上');

  // 当前学期对象
  const currentSemester = useMemo(() => {
    return (
      JUNIOR_ENGLISH_VOCAB.find((s) => s.name === selectedSemesterName) ||
      JUNIOR_ENGLISH_VOCAB[0]
    );
  }, [selectedSemesterName]);

  // 选中的单元集合（每个单元点击默认勾选状态，默认勾选当前学期 Unit 1）
  const [selectedUnitNumbers, setSelectedUnitNumbers] = useState<Set<number>>(
    new Set([1])
  );

  // 个别取消勾选的单词标识（key: `${unitNum}_${word}`），用于微调
  const [excludedWordKeys, setExcludedWordKeys] = useState<Set<string>>(new Set());

  // 切换学期时，重置勾选第 1 单元
  const handleSelectSemester = (semName: string) => {
    setSelectedSemesterName(semName);
    setSelectedUnitNumbers(new Set([1]));
    setExcludedWordKeys(new Set());
  };

  // 点击单元按钮（8个按钮之一），切换勾选状态
  const handleToggleUnit = (unitNum: number) => {
    setSelectedUnitNumbers((prev) => {
      const next = new Set(prev);
      if (next.has(unitNum)) {
        // 如果已勾选且不仅此一个，则取消；如果只剩一个则保留
        if (next.size > 1) {
          next.delete(unitNum);
        } else {
          next.delete(unitNum);
        }
      } else {
        // 勾选该单元
        next.add(unitNum);
      }
      return next;
    });
  };

  // 快速全选 / 反选 8 个单元
  const handleSelectAllUnits = () => {
    if (selectedUnitNumbers.size === 8) {
      setSelectedUnitNumbers(new Set([1]));
    } else {
      setSelectedUnitNumbers(new Set([1, 2, 3, 4, 5, 6, 7, 8]));
    }
  };

  // 当前选中单元下汇集的所有单词（默认全部为勾选状态）
  const candidateWords = useMemo(() => {
    const list: { unitNumber: number; entry: WordEntry }[] = [];
    currentSemester.units.forEach((unit) => {
      if (selectedUnitNumbers.has(unit.unitNumber)) {
        unit.words.forEach((entry) => {
          list.push({ unitNumber: unit.unitNumber, entry });
        });
      }
    });
    return list;
  }, [currentSemester, selectedUnitNumbers]);

  // 最终勾选的词汇列表
  const finalSelectedWords = useMemo(() => {
    return candidateWords
      .filter((item) => {
        const key = `${item.unitNumber}_${item.entry.word}`;
        return !excludedWordKeys.has(key);
      })
      .map((item) => item.entry);
  }, [candidateWords, excludedWordKeys]);

  // 单词单独切换
  const handleToggleSingleWord = (unitNum: number, word: string) => {
    const key = `${unitNum}_${word}`;
    setExcludedWordKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  // 点击右上角“完成”按钮
  const handleComplete = () => {
    if (finalSelectedWords.length === 0) {
      alert('请至少选择一个单元或单词');
      return;
    }

    const unitListStr = Array.from(selectedUnitNumbers)
      .sort((a: number, b: number) => a - b)
      .map((n) => `Unit ${n}`)
      .join(' & ');

    const titleSuggestion = `${currentSemester.fullName} ${unitListStr} 词汇默写表`;
    onSelectWords(finalSelectedWords, titleSuggestion);
  };

  return (
    <div
      className="min-h-screen bg-[#F8F9FA] text-[#1E1B18] flex flex-col"
      style={{ fontFamily: "'Microsoft YaHei', '微软雅黑', system-ui, -apple-system, sans-serif" }}
    >
      {/* 极简顶栏：左边返回按钮，中间标题，右上角完成按钮 */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E2D8C8] px-3 sm:px-6 py-3 shadow-2xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          {/* 左侧返回按钮 */}
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#FAF5EE] hover:bg-[#F0E6D8] border border-[#DDD0BC] text-[#4A3B2C] font-bold text-xs sm:text-sm transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>返回</span>
          </button>

          {/* 页面标题 */}
          <div className="text-center">
            <h1 className="text-base sm:text-xl font-bold text-[#1E1B18] tracking-tight">
              选择单词 / 短语
            </h1>
            <p className="text-[11px] text-[#7A6E5E] hidden sm:block">
              勾选所需学期与单元，点击完成自动导入并生成默写表
            </p>
          </div>

          {/* 右上角完成按钮 */}
          <button
            type="button"
            onClick={handleComplete}
            disabled={finalSelectedWords.length === 0}
            className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95 shrink-0"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>完成 ({finalSelectedWords.length}词)</span>
          </button>
        </div>
      </header>

      {/* 核心主选择区域 */}
      <main className="max-w-5xl w-full mx-auto flex-1 p-3 sm:p-6 space-y-5">
        {/* 第一层级：5 个学期选择 (七上、七下、八上、八下、九上) */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs">
          <div className="text-xs sm:text-sm font-bold text-[#554738] mb-3 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-black" />
            <span>第一步：选择学期</span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {JUNIOR_ENGLISH_VOCAB.map((sem) => {
              const isSelected = sem.name === selectedSemesterName;
              return (
                <button
                  key={sem.id}
                  type="button"
                  onClick={() => handleSelectSemester(sem.name)}
                  className={`py-2.5 sm:py-3.5 px-2 rounded-xl text-center font-bold text-xs sm:text-base transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-black text-white border-black shadow-md scale-102'
                      : 'bg-[#FAF9F5] text-[#4A3B2C] border-[#DDD0BC] hover:border-black hover:bg-white'
                  }`}
                >
                  <span className="block">{sem.name}</span>
                  <span className={`text-[10px] sm:text-xs block mt-0.5 font-normal ${isSelected ? 'text-neutral-300' : 'text-[#8C7D6B]'}`}>
                    {sem.fullName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 第二层级：Unit 1 到 Unit 8 8个按钮（默认勾选状态） */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs sm:text-sm font-bold text-[#554738] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-black" />
              <span>第二步：选择单元（共8个单元，点击勾选）</span>
            </div>

            <button
              type="button"
              onClick={handleSelectAllUnits}
              className="text-xs font-bold text-neutral-600 hover:text-black underline cursor-pointer"
            >
              {selectedUnitNumbers.size === 8 ? '只选Unit 1' : '全选 8 个单元'}
            </button>
          </div>

          {/* 8 个单元按钮网格 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {currentSemester.units.map((unit) => {
              const isChecked = selectedUnitNumbers.has(unit.unitNumber);
              const count = unit.words.length;

              return (
                <button
                  key={unit.unitNumber}
                  type="button"
                  onClick={() => handleToggleUnit(unit.unitNumber)}
                  className={`relative p-3 sm:p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    isChecked
                      ? 'bg-[#1E1B18] text-white border-black shadow-md'
                      : 'bg-[#FAF9F5] text-[#554738] border-[#DDD0BC] hover:border-black hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="text-sm sm:text-base font-bold flex items-center gap-1.5">
                      <span>{unit.unitName}</span>
                    </div>
                    <div
                      className={`text-[11px] sm:text-xs mt-0.5 ${
                        isChecked ? 'text-neutral-300' : 'text-[#8C7D6B]'
                      }`}
                    >
                      {count > 0 ? `${count} 个词汇` : '无词汇'}
                    </div>
                  </div>

                  {/* 勾选标识 */}
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                      isChecked
                        ? 'bg-white text-black border-white'
                        : 'border-[#CBD5E1] bg-white'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 词汇详细预览（已选词汇默认勾选，支持一键微调） */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E2D8C8] shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F0EAE1]">
            <div className="text-xs sm:text-sm font-bold text-[#554738] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>
                已勾选词汇列表 (共 {finalSelectedWords.length} 条，点击右上角【完成】即可生成默写表)
              </span>
            </div>

            <div className="text-xs text-[#8C7D6B] font-bold">
              包含 {selectedUnitNumbers.size} 个单元
            </div>
          </div>

          {candidateWords.length === 0 ? (
            <div className="py-8 text-center text-sm font-bold text-[#8C7D6B] border border-dashed border-[#DDD0BC] rounded-xl bg-[#FAF9F5]">
              请勾选上方至少一个 Unit 单元按钮以加载词汇
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-[420px] overflow-y-auto pr-1">
              {candidateWords.map((item, idx) => {
                const key = `${item.unitNumber}_${item.entry.word}`;
                const isSelected = !excludedWordKeys.has(key);

                return (
                  <div
                    key={idx}
                    onClick={() => handleToggleSingleWord(item.unitNumber, item.entry.word)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2 select-none ${
                      isSelected
                        ? 'bg-[#F9FBFD] border-[#BFDBFE] text-[#1E293B]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] opacity-50'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded mt-0.5 shrink-0 flex items-center justify-center border ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs sm:text-sm truncate">
                          {item.entry.word}
                        </span>
                        {item.entry.pos && (
                          <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                            {item.entry.pos}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                        {item.entry.meaning}
                      </div>
                    </div>

                    <span className="text-[9px] text-[#94A3B8] font-mono shrink-0">
                      U{item.unitNumber}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
