import React, { useState } from 'react';
import { FullPepExperiment, Apparatus3DType, PhetSimType } from '../../types/physics';
import { ThreeApparatusViewer } from './ThreeApparatusViewer';
import { Phet3DSimulations, PHET_SIM_CATALOG } from './Phet3DSimulations';
import {
  BookOpen,
  FlaskConical,
  Compass,
  AlertTriangle,
  FileText,
  Sparkles,
  Layers,
  Box,
  Gauge,
  Play
} from 'lucide-react';

interface ExperimentDetailViewProps {
  experiment: FullPepExperiment;
}

// 辅助函数：根据器材文本反查对应的 3D 器材类型
function mapApparatusTo3D(apparatusName: string): Apparatus3DType {
  const t = apparatusName.toLowerCase();
  if (t.includes('刻度尺') || t.includes('尺')) return 'ruler';
  if (t.includes('秒表') || t.includes('停表') || t.includes('钟表')) return 'stopwatch';
  if (t.includes('温度计')) return 'thermometer';
  if (t.includes('酒精灯') || t.includes('烧杯') || t.includes('铁架台') || t.includes('试管')) return 'alcohol_burner';
  if (t.includes('平面镜') || t.includes('纸板') || t.includes('镜')) return 'plane_mirror';
  if (t.includes('凸透镜') || t.includes('凹透镜') || t.includes('光具座') || t.includes('透镜') || t.includes('光屏')) return 'convex_lens';
  if (t.includes('天平') || t.includes('砝码')) return 'balance';
  if (t.includes('弹簧测力计') || t.includes('测力计')) return 'spring_dynamometer';
  if (t.includes('斜面') || t.includes('小车') || t.includes('金属片')) return 'incline_cart';
  if (t.includes('压强计') || t.includes('u形管')) return 'u_tube_manometer';
  if (t.includes('杠杆') || t.includes('杆秤')) return 'lever';
  if (t.includes('滑轮') || t.includes('滑轮组')) return 'pulley_system';
  if (t.includes('变阻器') || t.includes('滑动变阻器')) return 'sliding_rheostat';
  if (t.includes('电流表') || t.includes('电压表') || t.includes('多用表')) return 'ammeter_voltmeter';
  if (t.includes('螺线管') || t.includes('电磁铁') || t.includes('磁针') || t.includes('条形磁体')) return 'solenoid_magnet';
  if (t.includes('蹄形磁体') || t.includes('导体棒') || t.includes('发电机') || t.includes('电动机')) return 'horseshoe_magnet';
  return 'general';
}

// 辅助函数：反查该实验对应的 PhET 3D 动力学仿真实验
function mapExperimentToPhetSim(experiment: FullPepExperiment): PhetSimType | null {
  const text = (
    experiment.title +
    ' ' +
    experiment.purpose +
    ' ' +
    experiment.principle +
    ' ' +
    experiment.apparatus.join(' ')
  ).toLowerCase();

  if (text.includes('凸透镜') || text.includes('透镜成像') || text.includes('光具座')) return 'optics_convex_lens';
  if (text.includes('欧姆定律') || (text.includes('电流') && text.includes('电压') && text.includes('电阻')) || text.includes('变阻器')) return 'circuit_ohm_law';
  if (text.includes('杠杆') || text.includes('平衡条件')) return 'mechanics_lever';
  if (text.includes('弹簧测力计') || text.includes('伸长量') || text.includes('胡克')) return 'hooke_spring';
  if (text.includes('阻力') || text.includes('牛顿第一定律') || text.includes('伽利略') || text.includes('斜面小车')) return 'incline_galileo';
  if (text.includes('液体压强') || text.includes('压强计') || text.includes('u形管')) return 'fluid_pressure';
  if (text.includes('通电螺线管') || text.includes('电磁铁') || text.includes('磁感线') || text.includes('电磁感应') || text.includes('磁针')) return 'magnet_induction';
  if (text.includes('沸腾') || text.includes('晶体熔化') || (text.includes('水浴') && text.includes('温度计'))) return 'thermal_boiling';

  return null;
}

// 清理标题中可能残留的标签词汇
function cleanTitle(title: string): string {
  return title
    .replace(/[（(].*?(想想做做|演示|实验|活动|跨学科|拓展).*?[）)]/g, '')
    .trim();
}

export const ExperimentDetailView: React.FC<ExperimentDetailViewProps> = ({ experiment }) => {
  // 当前处于 3D 观察的器材类型 (为 null 时不显示 3D 弹窗)
  const [active3DType, setActive3DType] = useState<Apparatus3DType | null>(null);
  // 当前启动的 PhET 3D 动力学仿真
  const [activePhetSim, setActivePhetSim] = useState<PhetSimType | null>(null);

  const displayTitle = cleanTitle(experiment.title);
  const matchedPhetSim = mapExperimentToPhetSim(experiment);
  const phetMeta = matchedPhetSim ? PHET_SIM_CATALOG[matchedPhetSim] : null;

  return (
    <div className="flex-1 flex flex-col gap-5 overflow-y-auto pr-1 text-slate-100">
      {/* 1. 实验顶部概要卡片 */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="px-3 py-1 rounded-lg text-xs font-bold font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/60">
            {experiment.volumeName} · 第 {experiment.chapterNumber} 章 {experiment.chapterTitle}
          </span>
          <span className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800">
            {experiment.sectionNumber} {experiment.sectionTitle}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
          {displayTitle}
        </h2>

        {/* 验证 / 目的 */}
        <div className="flex items-start gap-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
          <span className="font-bold text-sm sm:text-base text-cyan-400 whitespace-nowrap mt-0.5">
            【实验目的】
          </span>
          <span className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed">
            {experiment.purpose}
          </span>
        </div>
      </div>

      {/* 1.5 PhET 3D 动力学仿真模拟专属通道 (若课本实验有对应模型则高亮展现) */}
      {matchedPhetSim && phetMeta && (
        <div className="bg-gradient-to-r from-blue-950/70 via-indigo-950/60 to-slate-900 border-2 border-blue-500/60 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/30 shrink-0">
              <Gauge className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {phetMeta.name}
                </span>
                <span className="text-[11px] font-bold text-blue-300 bg-blue-900/90 px-2.5 py-0.5 rounded-md border border-blue-700/60">
                  PhET 3D 动力学仿真
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                {phetMeta.description}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActivePhetSim(matchedPhetSim)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-blue-600/30 cursor-pointer whitespace-nowrap group shrink-0"
          >
            <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
            <span>启动 3D 仿真模拟</span>
          </button>
        </div>
      )}

      {/* 2. 实验器材清单 (点击任一器材呼出 3D 仿真模型) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-5 h-5 text-cyan-400" />
            <span className="text-base sm:text-lg font-bold text-white">实验器材</span>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              (点击器材标签可呼出 1:1 三维仿真模型查看真实构造)
            </span>
          </div>
          <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-lg border border-cyan-800/50">
            3D 交互器材
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          {experiment.apparatus.map((item, idx) => {
            const mapped3D = mapApparatusTo3D(item);
            const isClickable = mapped3D !== 'general';
            return (
              <button
                key={idx}
                onClick={() => setActive3DType(mapped3D)}
                className={`group px-4 py-2.5 rounded-xl border text-sm font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                  isClickable
                    ? 'bg-slate-900 border-cyan-500/40 hover:border-cyan-400 text-slate-100 hover:text-white hover:bg-cyan-950/50 shadow-sm hover:shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:text-white'
                }`}
                title={`点击查看 ${item} 的 1:1 三维模型与构造细节`}
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform" />
                <span>{item}</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                  3D
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. 实验内容与原理 */}
      {experiment.principle && (
        <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-white border-b border-slate-800 pb-2.5">
            <Compass className="w-5 h-5 text-emerald-400" />
            <span>实验原理与物理规律</span>
          </div>
          <div className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed">
            {experiment.principle}
          </div>
        </div>
      )}

      {/* 4. 实验过程步骤 */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
        <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-white border-b border-slate-800 pb-2.5">
          <FileText className="w-5 h-5 text-cyan-400" />
          <span>实验操作过程</span>
        </div>
        <div className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed bg-slate-950/70 p-5 rounded-xl border border-slate-800/80">
          {experiment.procedures}
        </div>
      </div>

      {/* 5. 注意事项与避坑指南 (高对比度放大加粗红橙色卡片) */}
      <div className="bg-rose-950/20 border-2 border-rose-500/40 rounded-2xl p-5 shadow-xl space-y-3">
        <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-rose-400 border-b border-rose-500/30 pb-2.5">
          <AlertTriangle className="w-5 h-5 text-rose-400" />
          <span>实验注意事项与操作规范</span>
        </div>
        <div className="text-sm sm:text-base font-semibold text-rose-100 leading-relaxed bg-rose-950/40 p-4 rounded-xl border border-rose-900/50">
          {experiment.precautions}
        </div>
      </div>

      {/* ================= 3D 器材全景观摩白底模态弹窗 ================= */}
      {active3DType && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative max-w-4xl w-full h-[640px] max-h-[92vh] flex flex-col bg-white rounded-2xl border-2 border-slate-300 shadow-2xl overflow-hidden">
            <ThreeApparatusViewer
              apparatusType={active3DType}
              onClose={() => setActive3DType(null)}
              isModal={true}
            />
          </div>
        </div>
      )}

      {/* ================= PhET 3D 动力学仿真模拟模态弹窗 ================= */}
      {activePhetSim && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full h-[740px] max-h-[94vh] flex flex-col bg-white rounded-2xl border-2 border-slate-300 shadow-2xl overflow-hidden">
            <Phet3DSimulations
              initialSimType={activePhetSim}
              onClose={() => setActivePhetSim(null)}
              isModal={true}
            />
          </div>
        </div>
      )}
    </div>
  );
};
