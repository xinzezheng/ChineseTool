import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Users,
  Feather,
  Copy,
  Check,
  ChevronRight,
  User,
  Clock,
  Tag,
  Sparkles,
  ListChecks
} from 'lucide-react';
import { CLASSIC_BOOKS, SEMESTERS, GradeKey, ClassicBook } from '../data/classicLiteratureData';

interface ClassicLiteratureToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

function getSectionIcon(title: string) {
  if (title.includes('作者介绍')) return User;
  if (title.includes('创作背景')) return Clock;
  if (title.includes('题目含义')) return Tag;
  if (title.includes('主要内容')) return BookOpen;
  if (title.includes('艺术特色')) return Sparkles;
  if (title.includes('核心人物简介')) return Users;
  return Feather;
}

export const ClassicLiteratureTool: React.FC<ClassicLiteratureToolProps> = ({
  onBack,
}) => {
  // 当前选中的学期（严格默认从七年级上册开始）
  const [activeGradeKey, setActiveGradeKey] = useState<GradeKey>('grade7-vol1');

  // 当前点击进入查看详细内容的名著 ID（为 null 时展示当前学期的书籍卡片框）
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  // 详情页知识点分类筛选：'all' | section.title | '__events__'
  const [activeSectionFilter, setActiveSectionFilter] = useState<string>('all');

  // 复制反馈提示
  const [copied, setCopied] = useState<boolean>(false);

  // 切换书籍时重置分类筛选为“全部”
  useEffect(() => {
    setActiveSectionFilter('all');
  }, [activeBookId]);

  // 当前学期下的所有名著
  const currentSemesterBooks = useMemo(() => {
    return CLASSIC_BOOKS.filter((b) => b.gradeKey === activeGradeKey);
  }, [activeGradeKey]);

  // 当前正在研读查看详情的名著对象
  const currentBook = useMemo(() => {
    if (!activeBookId) return null;
    return CLASSIC_BOOKS.find((b) => b.id === activeBookId) || null;
  }, [activeBookId]);

  // 当前学期的信息
  const currentSemester = useMemo(() => {
    return SEMESTERS.find((s) => s.key === activeGradeKey) || SEMESTERS[0];
  }, [activeGradeKey]);

  // 一键复制名著完整研读内容（原封不动包含全部知识点分类）
  const handleCopyBook = (book: ClassicBook) => {
    const parts: string[] = [
      `${book.gradeLabel}${book.title}（${book.author}）`,
    ];

    if (book.knowledgeSections && book.knowledgeSections.length > 0) {
      book.knowledgeSections.forEach((sec) => {
        if (sec.items && sec.items.length > 0) {
          parts.push('', `${sec.title}：`, ...sec.items);
        } else if (sec.content) {
          parts.push('', `${sec.title}：${sec.content}`);
        }
      });
    } else {
      parts.push(
        `${book.authorLabel}：${book.author}`,
        `主要人物：${book.characters}`,
        '',
        `主旨：${book.theme}`
      );
      if (book.events && book.events.length > 0) {
        parts.push(
          '',
          '主要事件：',
          ...book.events.map((e, idx) => `${idx + 1}. 【${e.title}】\n${e.content}`)
        );
      }
    }

    navigator.clipboard.writeText(parts.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const hasKnowledgeSections = Boolean(
    currentBook?.knowledgeSections && currentBook.knowledgeSections.length > 0
  );

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1E1B18] font-sans antialiased pb-20">
      {/* 顶部导航顶栏 */}
      <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E8DFC9] shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (activeBookId) {
                  setActiveBookId(null);
                } else {
                  onBack();
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#F3EFE6] text-[#8C2E22] border border-[#DDD0BE] font-medium text-sm transition-all shadow-xs cursor-pointer active:scale-95"
              title={activeBookId ? `返回${currentSemester.label}` : '返回语文科目'}
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>{activeBookId ? `返回${currentSemester.shortLabel}` : '返回语文'}</span>
            </button>

            <div className="h-4 w-px bg-[#DDD0BE] hidden sm:block" />

            <div className="flex items-baseline gap-2">
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#1E1B18] tracking-tight">
                名著
              </h1>
              {currentBook && (
                <span className="text-sm font-serif text-[#8C2E22] font-semibold">
                  · {currentBook.cleanTitle}
                </span>
              )}
            </div>
          </div>

          {currentBook && (
            <button
              type="button"
              onClick={() => handleCopyBook(currentBook)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F3EFE6] text-[#5C4A3A] border border-[#DDD0BE] text-xs sm:text-sm font-medium transition-all shadow-xs cursor-pointer active:scale-95"
              title="复制全文研读内容"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">已复制</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#8C2E22]" />
                  <span>复制研读书目</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* 学期选择栏：严格按 七上、七下、八上、八下、九上、九下 排列 */}
        <div className="bg-[#F4EFE6] border-t border-[#E8DFC9] px-4">
          <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar">
            {SEMESTERS.map((semester) => {
              const isActive = activeGradeKey === semester.key;
              return (
                <button
                  key={semester.key}
                  type="button"
                  onClick={() => {
                    setActiveGradeKey(semester.key);
                    setActiveBookId(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm sm:text-base font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#8C2E22] text-white shadow-sm'
                      : 'bg-white/80 hover:bg-white text-[#5C4A3A] hover:text-[#1E1B18] border border-[#DDD0BE]'
                  }`}
                >
                  {semester.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 主体内容区域 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* ================= 视图 1：学期书籍卡片列表 ================= */}
        {!activeBookId && (
          <div className="space-y-6 page-enter">
            <div className="flex items-center justify-between border-b border-[#E8DFC9] pb-3">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1B18]">
                  {currentSemester.label}
                </h2>
                <p className="text-sm text-[#7A6959] mt-1 font-serif">
                  请选择下方要研读的名著，点击卡片即可进入分类知识点研读：
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-2">
              {currentSemesterBooks.map((book, index) => (
                <div
                  key={book.id}
                  onClick={() => setActiveBookId(book.id)}
                  className={`group bg-white rounded-2xl p-6 sm:p-7 border-2 border-[#DDD0BE] hover:border-[#8C2E22] shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between animate-card-pop card-interactive ${
                    index === 0 ? 'stagger-1' : 'stagger-2'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-xs font-serif font-semibold text-[#8C2E22] px-2.5 py-0.5 rounded-full bg-[#FAF1F0] border border-[#ECCDC7] mb-2">
                          {currentSemester.shortLabel}必读
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1B18] group-hover:text-[#8C2E22] transition-colors">
                          {book.title}
                        </h3>
                      </div>
                      <div className="w-11 h-11 rounded-xl bg-[#FAF7F0] border border-[#E8DFC9] flex items-center justify-center text-[#8C2E22] group-hover:bg-[#8C2E22] group-hover:text-white transition-all">
                        <BookOpen className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="pt-1 space-y-2 border-t border-[#F2ECE1]">
                      <div className="text-base sm:text-lg text-[#3E3228]">
                        <span className="font-semibold text-[#7A6959]">{book.authorLabel}：</span>
                        <span className="font-bold text-[#1E1B18]">{book.author}</span>
                      </div>
                      <div className="text-sm sm:text-base text-[#5C4A3A] line-clamp-2 leading-relaxed">
                        <span className="font-semibold text-[#7A6959]">
                          {book.knowledgeSections ? '主要内容：' : '主要人物：'}
                        </span>
                        {book.knowledgeSections?.find((s) => s.title.includes('主要内容'))?.content || book.characters}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F2ECE1] flex items-center justify-between text-[#8C2E22] font-semibold text-base">
                    <span>进入研读详细内容</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 视图 2：名著详细内容视图（按知识点分类展示） ================= */}
        {currentBook && (
          <div className="space-y-5 page-enter">
            {/* 书籍信息大标题区 */}
            <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#DDD0BE] shadow-xs animate-card-pop stagger-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-serif font-bold text-[#8C2E22] bg-[#FAF1F0] px-2.5 py-0.5 rounded-full border border-[#ECCDC7]">
                    {currentBook.gradeLabel}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1B18] mt-2 tracking-tight">
                    {currentBook.title}
                  </h2>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-base sm:text-lg font-medium text-[#5C4A3A]">
                    <span className="text-[#8C7A68]">{currentBook.authorLabel}：</span>
                    <span className="font-serif font-bold text-[#1E1B18]">{currentBook.author}</span>
                  </div>
                </div>
              </div>

              {!hasKnowledgeSections && (
                <div className="mt-4 bg-[#FAF7F0] rounded-xl p-3.5 sm:p-4 border border-[#E8DFC9]">
                  <div className="flex items-center gap-1.5 text-sm font-serif font-bold text-[#8C2E22] mb-1">
                    <Users className="w-4 h-4" />
                    <span>主要人物</span>
                  </div>
                  <div className="text-[15px] sm:text-base text-[#2C2520] font-sans leading-relaxed">
                    {currentBook.characters}
                  </div>
                </div>
              )}
            </div>

            {/* 知识点分类导航栏（严格按该名著所含知识点分类切换） */}
            {hasKnowledgeSections && currentBook.knowledgeSections && (
              <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#DDD0BE] shadow-xs">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  <button
                    type="button"
                    onClick={() => setActiveSectionFilter('all')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-serif font-bold transition-all whitespace-nowrap cursor-pointer border ${
                      activeSectionFilter === 'all'
                        ? 'bg-[#8C2E22] text-white border-[#8C2E22] shadow-xs'
                        : 'bg-[#FAF7F0] text-[#5C4A3A] border-[#DDD0BE] hover:border-[#8C2E22] hover:text-[#8C2E22]'
                    }`}
                  >
                    全部知识点
                  </button>

                  {currentBook.knowledgeSections.map((sec) => {
                    const isActive = activeSectionFilter === sec.title;
                    return (
                      <button
                        key={sec.title}
                        type="button"
                        onClick={() => setActiveSectionFilter(sec.title)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-serif font-bold transition-all whitespace-nowrap cursor-pointer border ${
                          isActive
                            ? 'bg-[#8C2E22] text-white border-[#8C2E22] shadow-xs'
                            : 'bg-[#FAF7F0] text-[#5C4A3A] border-[#DDD0BE] hover:border-[#8C2E22] hover:text-[#8C2E22]'
                        }`}
                      >
                        {sec.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 分类知识点内容卡片列表（100% 原封不动展示） */}
            {hasKnowledgeSections && currentBook.knowledgeSections && (
              <div className="space-y-4">
                {currentBook.knowledgeSections
                  .filter(
                    (sec) =>
                      activeSectionFilter === 'all' || activeSectionFilter === sec.title
                  )
                  .map((sec, idx) => {
                    const SectionIcon = getSectionIcon(sec.title);
                    return (
                      <div
                        key={sec.title}
                        className={`bg-white rounded-2xl p-5 sm:p-7 border border-[#DDD0BE] shadow-xs space-y-3.5 animate-card-pop stagger-${Math.min(
                          idx + 1,
                          8
                        )}`}
                      >
                        <div className="flex items-center gap-2 border-b-2 border-[#8C2E22] pb-2.5">
                          <SectionIcon className="w-5 h-5 text-[#8C2E22] shrink-0" />
                          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#1E1B18]">
                            {sec.title}
                          </h3>
                        </div>

                        {sec.items && sec.items.length > 0 ? (
                          <div className="space-y-2.5">
                            {sec.items.map((itemText, itemIdx) => (
                              <div
                                key={itemIdx}
                                className="p-3.5 sm:p-4 rounded-xl bg-[#FAF8F5] border border-[#EADFCB] text-[15px] sm:text-base text-[#241E19] leading-relaxed font-sans select-text"
                              >
                                {itemText}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#EADFCB] text-[15px] sm:text-base text-[#241E19] leading-relaxed font-sans select-text">
                            {sec.content}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            )}

            {/* 仅针对无新版分类数据的书目（如《红星照耀中国》）保留原事件与主旨展示 */}
            {!hasKnowledgeSections && currentBook.events.length > 0 && (
              <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#DDD0BE] shadow-xs space-y-4 animate-card-pop stagger-2">
                <div className="flex items-center gap-2 border-b-2 border-[#8C2E22] pb-2.5">
                  <ListChecks className="w-5 h-5 text-[#8C2E22]" />
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E1B18]">
                    主要事件
                  </h3>
                </div>

                <div className="space-y-4">
                  {currentBook.events.map((event, index) => (
                    <div
                      key={index}
                      className={`p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#EADFCB] hover:border-[#D5C2A5] animate-card-pop card-interactive stagger-${Math.min(
                        index + 1,
                        8
                      )}`}
                    >
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="w-6 h-6 rounded-md bg-[#8C2E22] text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {index + 1}
                        </span>
                        <h4 className="text-base sm:text-lg font-serif font-bold text-[#8C2E22] tracking-tight">
                          {event.title}
                        </h4>
                      </div>
                      <p className="text-[15px] sm:text-base text-[#241E19] leading-relaxed font-sans pl-0.5 select-text">
                        {event.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!hasKnowledgeSections && (
              <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#DDD0BE] shadow-xs animate-card-pop stagger-3">
                <div className="flex items-center gap-2 border-b-2 border-[#8C2E22] pb-2.5 mb-3">
                  <Feather className="w-5 h-5 text-[#8C2E22]" />
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E1B18]">
                    主旨
                  </h3>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF1F0]/70 border border-[#ECCDC7]">
                  <p className="text-[15px] sm:text-base text-[#241E19] leading-relaxed font-sans font-medium select-text">
                    {currentBook.theme}
                  </p>
                </div>
              </div>
            )}

            {/* 底部返回按钮 */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setActiveBookId(null)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#F3EFE6] text-[#8C2E22] border border-[#DDD0BE] font-serif font-bold text-sm sm:text-base transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>返回{currentSemester.label}书目</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

