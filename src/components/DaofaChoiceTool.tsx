import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ListOrdered,
  X,
  Eye,
  EyeOff,
  Filter,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import {
  DaofaChoiceItem,
  DaofaLesson,
  INITIAL_DAOFA_ITEMS,
  INITIAL_DAOFA_LESSONS,
} from '../data/daofaChoiceData';

interface DaofaChoiceToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const DaofaChoiceTool: React.FC<DaofaChoiceToolProps> = ({ onBack }) => {
  const [lessons] = useState<DaofaLesson[]>(INITIAL_DAOFA_LESSONS);
  const [items] = useState<DaofaChoiceItem[]>(INITIAL_DAOFA_ITEMS);

  // 选中的课程过滤 (0 为全部)
  const [selectedLessonNumber, setSelectedLessonNumber] = useState<number>(0);

  // 是否打开目录侧边栏/弹窗
  const [isDirectoryOpen, setIsDirectoryOpen] = useState<boolean>(false);

  // 是否全局显示答案
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);

  // 单题展开查看答案状态
  const [revealedAnswerIds, setRevealedAnswerIds] = useState<Set<string>>(new Set());

  // 用户个人答题选择记录
  const [userSelections, setUserSelections] = useState<Record<string, string>>({});

  const toggleRevealAnswer = (id: string) => {
    setRevealedAnswerIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectOption = (itemId: string, letter: string) => {
    setUserSelections((prev) => ({
      ...prev,
      [itemId]: letter,
    }));
  };

  // 过滤后的题目列表
  const filteredItems = useMemo(() => {
    if (selectedLessonNumber === 0) return items;
    return items.filter((it) => it.lessonNumber === selectedLessonNumber);
  }, [items, selectedLessonNumber]);

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] text-[#1F1C18] flex flex-col font-serif select-text pb-16">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-40 bg-[#F7F2EA] border-b border-[#DDD0BC] px-3 sm:px-6 py-3 shadow-2xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-1.5 sm:p-2 rounded-xl bg-white hover:bg-[#EFE8DD] text-[#3B2F23] border border-[#DDD0BC] shadow-2xs transition-colors cursor-pointer"
              title="返回工具箱"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-xl font-bold tracking-wide text-[#2C241B]">
                道法选择题
              </h1>
              <p className="text-[11px] sm:text-xs text-[#7A6E5E] font-sans">
                易混易错选择题与核心知识点辨析
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* 课程目录按钮 */}
            <button
              type="button"
              onClick={() => setIsDirectoryOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#EFE8DD] text-[#1F1C18] border border-[#DDD0BC] text-xs sm:text-sm font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <ListOrdered className="w-4 h-4 text-[#8C2E22]" />
              <span>目录</span>
              {selectedLessonNumber > 0 && (
                <span className="px-1.5 py-0.2 rounded bg-[#FAF1F0] text-[#A33526] text-xs font-mono">
                  第{selectedLessonNumber}课
                </span>
              )}
            </button>

            {/* 显示/隐藏答案开关 */}
            <button
              type="button"
              onClick={() => setShowAllAnswers((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                showAllAnswers
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-white text-[#55473A] border-[#DDD0BC] hover:bg-[#EFE8DD]'
              }`}
            >
              {showAllAnswers ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span>{showAllAnswers ? '隐藏答案' : '显示答案'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 课程快捷筛选栏（当存在课程目录时显示） */}
      {lessons.length > 0 && (
        <nav className="bg-[#FAF7F0] border-b border-[#E8DDCD] px-3 sm:px-6 py-2 overflow-x-auto">
          <div className="max-w-6xl mx-auto flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#7A6E5E] shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              课程筛选：
            </span>
            <button
              type="button"
              onClick={() => setSelectedLessonNumber(0)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                selectedLessonNumber === 0
                  ? 'bg-[#8C2E22] text-white shadow-xs'
                  : 'bg-white text-[#4A3E31] hover:bg-[#EFE8DD] border border-[#DDD0BC]'
              }`}
            >
              全部课程 ({items.length})
            </button>
            {lessons.map((lesson) => {
              const isSelected = selectedLessonNumber === lesson.lessonNumber;
              const count = items.filter((it) => it.lessonNumber === lesson.lessonNumber).length;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setSelectedLessonNumber(lesson.lessonNumber)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-[#8C2E22] text-white shadow-xs'
                      : 'bg-white text-[#4A3E31] hover:bg-[#EFE8DD] border border-[#DDD0BC]'
                  }`}
                >
                  第{lesson.lessonNumber}课 {lesson.title}
                  {count > 0 && <span className="ml-1 opacity-75">({count})</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* 主体题目展示区 */}
      <main className="max-w-4xl mx-auto w-full px-3 sm:px-6 pt-6 flex-1">
        {filteredItems.length === 0 ? (
          <div className="py-20 px-4 text-center bg-white rounded-2xl border border-[#DDD0BC] shadow-xs space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF4EB] border border-[#E8DDCD] flex items-center justify-center text-[#8C2E22]">
              <HelpCircle className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#2C241B]">
              暂无选择题数据
            </h3>
            <p className="text-xs sm:text-sm text-[#7A6E5E] max-w-md mx-auto leading-relaxed">
              请提供道法目录与题目内容，系统将按课程与易混知识点准确录入。
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredItems.map((item, index) => {
              const isAnswerShown = showAllAnswers || revealedAnswerIds.has(item.id);
              const selectedOption = userSelections[item.id];

              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#DDD0BC] rounded-2xl p-4 sm:p-6 shadow-xs space-y-4 transition-all"
                >
                  {/* 题目头部：序号与课程标识 */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#EFE8DD] pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm sm:text-base text-[#8C2E22]">
                        {index + 1}.
                      </span>
                      {item.lessonNumber > 0 && (
                        <span className="text-xs font-bold text-[#6B5A4B] bg-[#FAF4EB] px-2.5 py-0.5 rounded-md border border-[#E8DCC9]">
                          第{item.lessonNumber}课 {item.lessonTitle || ''}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRevealAnswer(item.id)}
                      className="text-xs font-bold text-[#8C2E22] hover:underline cursor-pointer"
                    >
                      {isAnswerShown ? '收起解析' : '查看答案'}
                    </button>
                  </div>

                  {/* 提示 / 知识点 / 题干 */}
                  <div className="text-sm sm:text-base text-[#1F1C18] leading-relaxed font-bold">
                    {item.prompt}
                  </div>

                  {/* 选项列表 */}
                  <div className="grid grid-cols-1 gap-2 pt-1">
                    {item.options.map((opt) => {
                      const isSelected = selectedOption === opt.letter;
                      const isCorrect = isAnswerShown && item.correctAnswer === opt.letter;
                      const isWrong = isAnswerShown && isSelected && item.correctAnswer !== opt.letter;

                      let borderClass = 'border-[#E0D5C3] hover:border-[#8C2E22]';
                      let bgClass = 'bg-[#FAF8F5]';

                      if (isCorrect) {
                        borderClass = 'border-emerald-500 ring-1 ring-emerald-500';
                        bgClass = 'bg-emerald-50/70 text-emerald-950 font-bold';
                      } else if (isWrong) {
                        borderClass = 'border-rose-400 ring-1 ring-rose-400';
                        bgClass = 'bg-rose-50/70 text-rose-950';
                      } else if (isSelected) {
                        borderClass = 'border-[#8C2E22] ring-1 ring-[#8C2E22]';
                        bgClass = 'bg-[#FAF1F0] text-[#8C2E22] font-bold';
                      }

                      return (
                        <button
                          key={opt.letter}
                          type="button"
                          onClick={() => handleSelectOption(item.id, opt.letter)}
                          className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${borderClass} ${bgClass}`}
                        >
                          <span className="font-mono font-bold shrink-0 mt-0.5">
                            {opt.letter}.
                          </span>
                          <span className="flex-1 leading-relaxed">
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* 答案与解析展开区 */}
                  {isAnswerShown && (
                    <div className="mt-3 pt-3 border-t border-dashed border-[#E0D5C3] space-y-2 text-xs sm:text-sm bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EDE2D0]">
                      {item.correctAnswer && (
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-emerald-800 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            正确答案：
                          </span>
                          <span className="font-mono font-black text-emerald-800 text-base">
                            {item.correctAnswer}
                          </span>
                        </div>
                      )}

                      {item.explanation && (
                        <div className="text-[#3E342B] leading-relaxed pt-1 border-t border-[#EAE0D0]">
                          <span className="font-bold text-[#8A5A2B] mr-1">知识点辨析：</span>
                          <span>{item.explanation}</span>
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

      {/* 课程目录侧边抽屉 */}
      {isDirectoryOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs font-serif"
          onClick={() => setIsDirectoryOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-[#FDFBF7] h-full shadow-2xl border-l border-[#DDD0BC] flex flex-col p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DDD0BC] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <ListOrdered className="w-5 h-5 text-[#8C2E22]" />
                <h3 className="font-bold text-base text-[#2C241B]">课程目录</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDirectoryOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 flex-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedLessonNumber(0);
                  setIsDirectoryOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-between ${
                  selectedLessonNumber === 0
                    ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                    : 'bg-white text-[#3B2F23] border-[#DDD0BC] hover:bg-[#FAF4EB]'
                }`}
              >
                <span>全部课程</span>
                <span className="font-mono text-xs opacity-80">{items.length} 题</span>
              </button>

              {lessons.length === 0 ? (
                <div className="py-12 text-center text-xs text-neutral-400 leading-relaxed">
                  暂未录入课程目录，后续输入目录即可在此快速跳转选择
                </div>
              ) : (
                lessons.map((lesson) => {
                  const isSelected = selectedLessonNumber === lesson.lessonNumber;
                  const count = items.filter((it) => it.lessonNumber === lesson.lessonNumber).length;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => {
                        setSelectedLessonNumber(lesson.lessonNumber);
                        setIsDirectoryOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#8C2E22] text-white border-[#8C2E22]'
                          : 'bg-white text-[#3B2F23] border-[#DDD0BC] hover:bg-[#FAF4EB]'
                      }`}
                    >
                      <div className="truncate pr-2">
                        <span>第{lesson.lessonNumber}课 </span>
                        <span>{lesson.title}</span>
                      </div>
                      <span className="font-mono text-xs opacity-75 shrink-0">
                        {count} 题
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DaofaChoiceTool;
