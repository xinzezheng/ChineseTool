import React, { useState, useMemo } from 'react';
import { PEP_VOLUMES, ALL_PEP_EXPERIMENTS } from '../../data/fullPepExperiments';
import { TextbookVolume, FullPepExperiment, Apparatus3DType } from '../../types/physics';
import { ExperimentDetailView } from './ExperimentDetailView';
import { ThreeApparatusViewer } from './ThreeApparatusViewer';
import { Phet3DSimulations } from './Phet3DSimulations';
import { APPARATUS_METADATA } from './apparatus3DModels';
import { PhetSimType } from '../../types/physics';
import {
  ArrowLeft,
  Atom,
  BookOpen,
  FlaskConical,
  Search,
  ChevronRight,
  Sparkles,
  Layers,
  GraduationCap,
  Box,
  X,
  Gauge
} from 'lucide-react';

interface PhysicsLabStudioProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

// 彻底清除标题中的“想想做做”、“演示”、“实验”等多余描述，保证纯粹工整
function formatCleanTitle(title: string): string {
  return title
    .replace(/[（(].*?(想想做做|演示|实验|活动|跨学科|拓展|问题情境).*?[）)]/g, '')
    .trim();
}

export const PhysicsLabStudio: React.FC<PhysicsLabStudioProps> = ({
  onBack,
  deviceMode = 'desktop',
}) => {
  // 当前选择的教材册次：八上、八下、九上、九下
  const [selectedVolume, setSelectedVolume] = useState<TextbookVolume>('grade8-vol1');
  // 选中的实验 ID
  const [selectedExpId, setSelectedExpId] = useState<string>(ALL_PEP_EXPERIMENTS[0].id);
  // 章节/实验搜索过滤
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 是否直接打开 3D 器材陈列库
  const [showApparatusMuseum, setShowApparatusMuseum] = useState<boolean>(false);
  const [museumApparatusType, setMuseumApparatusType] = useState<Apparatus3DType>('ruler');

  // 是否直接打开 PhET 3D 动力学仿真模拟
  const [showPhetMuseum, setShowPhetMuseum] = useState<boolean>(false);
  const [currentPhetSim, setCurrentPhetSim] = useState<PhetSimType>('optics_convex_lens');

  // 当前册次的信息
  const currentVolumeInfo = useMemo(() => {
    return PEP_VOLUMES.find((v) => v.id === selectedVolume) || PEP_VOLUMES[0];
  }, [selectedVolume]);

  // 当前册次下的所有实验
  const volumeExperiments = useMemo(() => {
    return ALL_PEP_EXPERIMENTS.filter((e) => e.volume === selectedVolume);
  }, [selectedVolume]);

  // 搜索过滤后的实验列表
  const filteredExperiments = useMemo(() => {
    if (!searchQuery.trim()) return volumeExperiments;
    const q = searchQuery.toLowerCase();
    return volumeExperiments.filter((e) => {
      const cleanT = formatCleanTitle(e.title).toLowerCase();
      return (
        cleanT.includes(q) ||
        e.chapterTitle.toLowerCase().includes(q) ||
        e.purpose.toLowerCase().includes(q) ||
        e.apparatus.some((a) => a.toLowerCase().includes(q)) ||
        e.precautions.toLowerCase().includes(q)
      );
    });
  }, [volumeExperiments, searchQuery]);

  // 按章节对实验进行分组展示
  const groupedExperiments = useMemo(() => {
    const groups: { chapterNum: number; chapterTitle: string; items: FullPepExperiment[] }[] = [];
    filteredExperiments.forEach((exp) => {
      let g = groups.find((item) => item.chapterNum === exp.chapterNumber);
      if (!g) {
        g = { chapterNum: exp.chapterNumber, chapterTitle: exp.chapterTitle, items: [] };
        groups.push(g);
      }
      g.items.push(exp);
    });
    return groups;
  }, [filteredExperiments]);

  // 当前选中的实验实体
  const currentExperiment = useMemo(() => {
    return (
      ALL_PEP_EXPERIMENTS.find((e) => e.id === selectedExpId) ||
      volumeExperiments[0] ||
      ALL_PEP_EXPERIMENTS[0]
    );
  }, [selectedExpId, volumeExperiments]);

  // 3D 器材总库列表
  const all3DTypes: Apparatus3DType[] = [
    'ruler',
    'stopwatch',
    'thermometer',
    'alcohol_burner',
    'plane_mirror',
    'convex_lens',
    'balance',
    'spring_dynamometer',
    'incline_cart',
    'u_tube_manometer',
    'lever',
    'pulley_system',
    'sliding_rheostat',
    'ammeter_voltmeter',
    'solenoid_magnet',
    'horseshoe_magnet',
  ];

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#05070B] text-slate-100 flex flex-col font-sans">
      {/* 1. 顶部导航栏 */}
      <header className="border-b border-slate-800/80 bg-[#07090E]/95 backdrop-blur-md px-4 sm:px-6 py-3.5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-slate-500 text-slate-200 hover:text-white transition-all text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回工具箱</span>
            </button>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
                <Atom className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    初中物理实验室
                  </h1>
                  <span className="text-[11px] font-bold text-cyan-300 bg-cyan-950 px-2.5 py-0.5 rounded-md border border-cyan-800/60">
                    2024人教版课本同步
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  八年级与九年级课本实验全集 · 实验器材一比一三维仿真
                </p>
              </div>
            </div>
          </div>

          {/* 右侧：3D 器材展厅按键与搜索框 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPhetMuseum(true)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/25 cursor-pointer whitespace-nowrap"
            >
              <Gauge className="w-4 h-4" />
              <span>PhET 3D 仿真</span>
            </button>

            <button
              onClick={() => setShowApparatusMuseum(true)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-colors shadow-md shadow-cyan-500/20 cursor-pointer whitespace-nowrap"
            >
              <Box className="w-4 h-4" />
              <span>3D 器材展厅</span>
            </button>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="搜索实验名称或器材..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0F172A] border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-400 font-medium focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. 四册教材切换卡 */}
      <div className="bg-[#0A0D14] border-b border-slate-800 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {PEP_VOLUMES.map((vol) => {
            const isSelected = selectedVolume === vol.id;
            const count = ALL_PEP_EXPERIMENTS.filter((e) => e.volume === vol.id).length;
            return (
              <button
                key={vol.id}
                onClick={() => {
                  setSelectedVolume(vol.id);
                  const firstExp = ALL_PEP_EXPERIMENTS.find((e) => e.volume === vol.id);
                  if (firstExp) setSelectedExpId(firstExp.id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                <GraduationCap className={`w-4 h-4 ${isSelected ? 'text-slate-950' : 'text-cyan-400'}`} />
                <span>{vol.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-md ${
                    isSelected ? 'bg-slate-950/20 text-slate-900 font-extrabold' : 'bg-slate-800 text-slate-400 font-semibold'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. 主工作区：左侧大字加粗实验目录 + 右侧实验全要素详情 */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 左侧：章节实验索引目录 (加粗放大字号，去除多余标签) */}
        <aside className="lg:col-span-5 xl:col-span-4 bg-[#0F172A] border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col h-[720px]">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>{currentVolumeInfo.name} · 实验目录</span>
            </div>
            <span className="text-xs font-mono font-bold text-cyan-400">
              共 {volumeExperiments.length} 个实验
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {groupedExperiments.map((group) => (
              <div key={group.chapterNum} className="space-y-1.5">
                {/* 章节标题：大字加粗 */}
                <div className="text-xs sm:text-sm font-bold text-cyan-300 px-3 py-1.5 bg-slate-900/80 rounded-xl border border-slate-800/80">
                  第 {group.chapterNum} 章 · {group.chapterTitle}
                </div>

                {/* 实验项：大字加粗，无繁琐冗余标签 */}
                <div className="space-y-1.5">
                  {group.items.map((exp) => {
                    const isSelected = selectedExpId === exp.id;
                    const cleanTitleText = formatCleanTitle(exp.title);
                    return (
                      <button
                        key={exp.id}
                        onClick={() => setSelectedExpId(exp.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-cyan-950/60 border-cyan-500 text-white shadow-md ring-1 ring-cyan-500/30'
                            : 'bg-slate-900/40 border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900/80 hover:border-slate-700'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-[11px] font-mono text-cyan-400/90 font-semibold">
                            {exp.sectionNumber} {exp.sectionTitle}
                          </div>
                          {/* 大字号加粗标题 */}
                          <div className="text-sm sm:text-base font-bold text-white leading-snug">
                            {cleanTitleText}
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isSelected ? 'text-cyan-400 translate-x-1' : 'text-slate-600'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {filteredExperiments.length === 0 && (
              <div className="text-center py-12 text-sm text-slate-400 font-medium">
                未搜索到匹配的物理实验
              </div>
            )}
          </div>
        </aside>

        {/* 右侧：实验详情与 3D 联动工作台 */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col h-[720px]">
          {currentExperiment ? (
            <ExperimentDetailView experiment={currentExperiment} />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-[#0F172A] border border-slate-800 rounded-2xl text-slate-400 text-sm font-medium">
              请从左侧目录中选择一个实验
            </div>
          )}
        </section>
      </main>

      {/* 3D 器材总库独立展示白底弹窗 */}
      {showApparatusMuseum && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full h-[680px] max-h-[92vh] flex flex-col bg-white text-slate-900 rounded-2xl border-2 border-slate-300 shadow-2xl overflow-hidden">
            {/* 顶栏 */}
            <div className="flex items-center justify-between px-6 py-3.5 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2.5">
                <Box className="w-5 h-5 text-blue-600" />
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  初中物理常用器材 3D 仿真模型展厅
                </h3>
                <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                  · 1:1 结构还原，可手动 360° 旋转与刻度放大
                </span>
              </div>
              <button
                onClick={() => setShowApparatusMuseum(false)}
                className="p-2 rounded-xl bg-white border border-slate-300 text-slate-500 hover:text-slate-900 hover:border-slate-500 transition-colors cursor-pointer shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 仪器选择快捷标签条 */}
            <div className="bg-white border-b border-slate-200 px-5 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
              {all3DTypes.map((t) => {
                const info = APPARATUS_METADATA[t];
                const isActive = museumApparatusType === t;
                return (
                  <button
                    key={t}
                    onClick={() => setMuseumApparatusType(t)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-black'
                    }`}
                  >
                    {info.name}
                  </button>
                );
              })}
            </div>

            {/* 3D 核心视窗 */}
            <div className="flex-1 overflow-hidden bg-white">
              <ThreeApparatusViewer
                apparatusType={museumApparatusType}
                onClose={() => setShowApparatusMuseum(false)}
                isModal={false}
              />
            </div>
          </div>
        </div>
      )}

      {/* PhET 3D 物理动力学仿真全屏白底工作台 */}
      {showPhetMuseum && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full h-[760px] max-h-[94vh] flex flex-col bg-white rounded-2xl border-2 border-slate-300 shadow-2xl overflow-hidden">
            <Phet3DSimulations
              initialSimType={currentPhetSim}
              onClose={() => setShowPhetMuseum(false)}
              isModal={false}
            />
          </div>
        </div>
      )}
    </div>
  );
};
