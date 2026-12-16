import type { ToolType } from '../components/ToolboxHome';

const loaderMap: Partial<Record<ToolType, () => Promise<unknown>>> = {
  'wenyan': () => import('../components/WenyanTool'),
  'gushi': () => import('../components/AncientPoetryTool'),
  'mingzhu': () => import('../components/ClassicLiteratureTool'),
  'english': () => import('../components/InstantTranslator'),
  'english-reading-vocab': () => import('../components/EnglishReadingVocabTool'),
  'timeline': () => import('../components/HistoryTimeline'),
  'history-territory': () => import('../components/HistoricalTerritoryTool'),
  'history-system': () => import('../components/HistoricalSystemTool'),
  'history-context': () => import('../components/HistoryContextTimeline'),
  'history-template': () => import('../components/HistoryTemplateTool'),
  'chemistry-mass': () => import('../components/ChemicalMassCalculator'),
  'periodic-table': () => import('../components/PeriodicTableTool'),
  'chemical-formula': () => import('../components/ChemicalFormulaTool'),
  'chemistry-summary': () => import('../components/ChemistryKnowledgeSummary'),
  'dictation-sheet': () => import('../components/DictationCenter'),
  'pomodoro': () => import('../components/PomodoroTimer'),
  // 历史知识点汇总：从 App 的静态导入改为懒加载后，同样纳入悬停预加载，
  // 用户鼠标扫过卡片时就开始取 chunk，点进去时通常已就绪。
  'history-summary': () => import('../components/HistoryKnowledgeSummary'),
  'daofa-choice': () => import('../components/DaofaChoiceTool'),
  'daofa-essay': () => import('../components/DaofaEssayTool'),
  'daofa-outline': () => import('../components/DaofaOutlineTool'),
};

const preloadedTools = new Set<ToolType>();

export function preloadTool(tool: ToolType): void {
  if (preloadedTools.has(tool)) return;
  const loader = loaderMap[tool];
  if (!loader) return;
  preloadedTools.add(tool);
  loader().catch(() => {
    preloadedTools.delete(tool);
  });
}
