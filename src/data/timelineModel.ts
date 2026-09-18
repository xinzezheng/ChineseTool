import { HISTORY_EVENTS, HistoryEvent } from './historyEvents';
import { INTERNATIONAL_EVENTS, InternationalEvent } from './internationalEvents';

export interface UnifiedTimelineEvent {
  id: number;
  region: 'domestic' | 'international';
  date: string; // 完整给定的时间
  title: string; // 完整事件名称
  yearSortKey: number; // 排序数值
  yearDisplay: string; // 坐标轴下方第一行：年份
  specificDate?: string; // 坐标轴下方第二行：具体日期
  spanYears: number; // 跨度年数，用于金字塔排序（跨度广的在最底下）
  durationNote?: string; // 超长时间备注
  era?: string;
  eraColor?: string;
}

// 国内事件的精细解析与跨度计算
function parseDomesticEvent(ev: HistoryEvent): UnifiedTimelineEvent {
  const dateStr = ev.date;
  let yearDisplay = `${ev.yearNumber}年`;
  let specificDate: string | undefined = undefined;
  let spanYears = 0.1;
  let durationNote = ev.durationNote;

  // 特殊世纪匹配：如 19世纪60年代—90年代中期
  if (dateStr.includes('世纪')) {
    yearDisplay = '19世纪';
    specificDate = dateStr.replace('19世纪', '').trim();
    spanYears = 35;
    durationNote = '长时跨度：洋务运动历时约35年';
  } else {
    // 处理标准 "XXXX年..." 格式
    const matchYear = dateStr.match(/^(\d{4})年(.*)$/);
    if (matchYear) {
      yearDisplay = `${matchYear[1]}年`;
      const remainder = matchYear[2].trim();
      if (remainder) {
        specificDate = remainder;
      }
    }

    // 计算跨度
    const yearMatches = dateStr.match(/\d{4}/g);
    if (yearMatches && yearMatches.length >= 2) {
      const startY = parseInt(yearMatches[0], 10);
      const endY = parseInt(yearMatches[yearMatches.length - 1], 10);
      if (endY > startY) {
        spanYears = endY - startY;
        if (spanYears >= 3 && !durationNote) {
          durationNote = `长时跨度：历时约${spanYears}年（至${endY}年）`;
        }
      }
    } else if (dateStr.includes('—') || dateStr.includes('至')) {
      // 同年内的跨月/跨日
      spanYears = 0.5;
    }
  }

  return {
    id: ev.id,
    region: 'domestic',
    date: ev.date,
    title: ev.title,
    yearSortKey: ev.yearNumber,
    yearDisplay,
    specificDate,
    spanYears,
    durationNote,
    era: ev.era,
    eraColor: ev.eraColor,
  };
}

// 统一的国内事件列表
export const UNIFIED_DOMESTIC_EVENTS: UnifiedTimelineEvent[] = HISTORY_EVENTS.map(parseDomesticEvent);

// 统一的国外事件列表
export const UNIFIED_INTERNATIONAL_EVENTS: UnifiedTimelineEvent[] = INTERNATIONAL_EVENTS.map((ev) => ({
  id: ev.id,
  region: 'international',
  date: ev.date,
  title: ev.title,
  yearSortKey: ev.yearSortKey,
  yearDisplay: ev.yearDisplay,
  specificDate: ev.specificDate,
  spanYears: ev.spanYears,
  durationNote: ev.durationNote,
  era: '世界历史',
  eraColor: '#3A506B',
}));

// 时间轴单列分组：按坐标轴刻度汇聚
export interface TimelineColumnGroup {
  key: string;
  yearSortKey: number;
  yearDisplay: string; // 坐标轴下方第一行
  specificDate?: string; // 坐标轴下方第二行
  events: UnifiedTimelineEvent[]; // 内部金字塔排序好的事件（跨度最大的在最底下）
}

// 构建金字塔排列的分组函数
export function buildTimelineGroups(events: UnifiedTimelineEvent[]): TimelineColumnGroup[] {
  // 按 yearDisplay + 主要年份汇聚
  const map = new Map<string, UnifiedTimelineEvent[]>();
  
  events.forEach((ev) => {
    // 同一 yearDisplay 聚集在同一个坐标轴柱上
    const groupKey = `${ev.yearDisplay}-${Math.floor(ev.yearSortKey)}`;
    const list = map.get(groupKey) || [];
    list.push(ev);
    map.set(groupKey, list);
  });

  const groups: TimelineColumnGroup[] = [];

  map.forEach((evs) => {
    if (evs.length === 0) return;

    // 金字塔排布策略：
    // 跨度时间广的显示在最底下（最靠近坐标轴）
    // 跨度时间窄的显示在上面
    // 在 flex-col-reverse 的 DOM 排列中：
    // 数组索引 0 为最底部卡片，数组最后元素为最顶部卡片。
    // 因此这里按 spanYears 降序排序（spanYears 最大的在 index 0）！
    evs.sort((a, b) => {
      if (b.spanYears !== a.spanYears) {
        return b.spanYears - a.spanYears; // 降序：跨度广在最前（即最底端）
      }
      return a.yearSortKey - b.yearSortKey;
    });

    const primary = evs[0];
    // 下方第二行如果同一列有具体日期，若事件只有1个直接展示其日期；若有多个且不一致，做聚合展示
    let colSpecificDate: string | undefined = undefined;
    if (evs.length === 1) {
      colSpecificDate = primary.specificDate;
    } else {
      const dates = evs.map((e) => e.specificDate).filter(Boolean);
      if (dates.length > 0) {
        colSpecificDate = dates[0];
      }
    }

    groups.push({
      key: `col-${primary.yearDisplay}-${primary.id}`,
      yearSortKey: primary.yearSortKey,
      yearDisplay: primary.yearDisplay,
      specificDate: colSpecificDate,
      events: evs,
    });
  });

  // 按时间先后顺序排布整条横向卷轴
  groups.sort((a, b) => a.yearSortKey - b.yearSortKey);

  return groups;
}
