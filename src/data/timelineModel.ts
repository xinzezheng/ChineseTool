import { HISTORY_EVENTS, HistoryEvent } from './historyEvents';
import { INTERNATIONAL_EVENTS, InternationalEvent } from './internationalEvents';
import { getEventDetails } from './eventDetails';

export interface EventDetailInfo {
  time?: string; // 时间
  location?: string; // 地点
  figures?: string; // 人物
  event?: string; // 事件
  background?: string; // 背景
  cause?: string; // 原因
  process?: string; // 经过
  result?: string; // 结果
  impact?: string; // 影响
  nature?: string; // 性质
  status?: string; // 地位
  action?: string; // 作用
  insight?: string; // 认识 / 启示
}

export interface UnifiedTimelineEvent {
  id: number;
  region: 'domestic' | 'international';
  date: string; // 完整给定的时间
  title: string; // 完整事件名称
  yearSortKey: number; // 排序数值
  yearDisplay: string; // 坐标轴下方第一行：年份
  specificDate?: string; // 坐标轴下方第二行：具体日期
  spanYears: number; // 跨度年数
  durationNote?: string; // 超长时间备注
  era?: string;
  eraColor?: string;
  startDateStr?: string; // 方格形式的起始时间
  endDateStr?: string; // 方格形式的结束时间
  startYearNumber: number; // 起始年份数值
  endYearNumber: number; // 结束年份数值
  boxWidth: number; // 根据时间跨度计算出的动态方框像素宽度
  isLongSpan: boolean; // 是否属于有一定时间跨度的事件
  isOverCentury: boolean; // 是否跨度超过一个世纪（> 100年）
  showStartEndBracket: boolean; // 是否展示起止方格（不超过一个世纪且有起止跨度）
  isMacroSpan: boolean; // 宏观大事件（国内>=10年，国外>=50年，放置在上层宏观大事件层，配备垂直虚线延伸）
  details?: EventDetailInfo; // 核心考点关键信息
  aliases?: string[]; // 考点同义词/关联检索词
}

// 根据时间跨度与起止文本长度计算方框的动态延伸宽度，确保起止方框完整容纳
export function calculateBoxWidth(
  spanYears: number,
  isOverCentury: boolean = false,
  startDateStr?: string,
  endDateStr?: string
): number {
  // 根据起止日期字符串长度动态计算安全基底宽度，防止“19世纪90年代中期”或“约公元前1500年”等长文本溢出
  const maxTextLen = Math.max(startDateStr?.length || 0, endDateStr?.length || 0);
  let baseMin = 280;
  if (maxTextLen >= 10) {
    baseMin = 340; // 较长文本（如“19世纪90年代中期”）给予充裕宽度
  } else if (maxTextLen >= 7) {
    baseMin = 310;
  } else {
    baseMin = 280;
  }

  if (isOverCentury) {
    return Math.max(baseMin, 300); // 跨度超过设定阈值（国内>5年，国外>30年），保持规整卡片宽度
  }
  if (spanYears <= 1) {
    return Math.max(baseMin, 280); // 标准单点/单年事件
  } else if (spanYears <= 3) {
    return Math.max(baseMin, 330); // 2-3年跨度
  } else if (spanYears <= 5) {
    return Math.max(baseMin, 380); // 4-5年跨度
  } else if (spanYears <= 10) {
    return Math.max(baseMin, 460); // 6-10年跨度
  } else if (spanYears <= 15) {
    return Math.max(baseMin, 530); // 11-15年跨度
  } else if (spanYears <= 25) {
    return Math.max(baseMin, 600); // 16-25年跨度
  } else if (spanYears <= 30) {
    return Math.max(baseMin, 660); // 26-30年跨度
  } else {
    return Math.max(baseMin, 300);
  }
}

// 格式化年份显示：负数和前缀一律规范为“公元前”，正数正常显示
export function formatYearDisplay(yearNumber: number, fallbackStr?: string): string {
  if (fallbackStr) {
    let str = fallbackStr;
    if (str.startsWith('约前')) str = str.replace('约前', '约公元前');
    else if (str.startsWith('前')) str = str.replace('前', '公元前');
    return str;
  }
  if (yearNumber < 0) {
    return `公元前${Math.abs(yearNumber)}年`;
  }
  return `${yearNumber}年`;
}

// 解析日期字符串中的起止时间，精准提取开始与结束日期
export function parseStartEndDates(dateStr: string): { startStr?: string; endStr?: string; span: number } {
  let startStr: string | undefined = undefined;
  let endStr: string | undefined = undefined;
  let span = 0.1;

  // 特殊世纪匹配：如 19世纪60年代—90年代中期、14世纪中叶—17世纪初、18世纪60年代—19世纪中期
  if (dateStr.includes('世纪')) {
    const parts = dateStr.split(/[—至\-]/).map((s) => s.trim());
    if (parts.length >= 2) {
      startStr = parts[0];
      endStr = parts[1];

      // 补全前缀：例如 "19世纪60年代" 和 "90年代中期" -> 补全为 "19世纪90年代中期"
      if (!endStr.includes('世纪') && startStr.includes('世纪')) {
        const centuryPrefix = startStr.match(/^\d+世纪/)?.[0] || '';
        if (centuryPrefix) {
          endStr = `${centuryPrefix}${endStr}`;
        }
      }

      // 计算世纪与年代跨度
      const c1Match = startStr.match(/(\d+)世纪/);
      const c2Match = endStr.match(/(\d+)世纪/);
      if (c1Match && c2Match) {
        const c1 = parseInt(c1Match[1], 10);
        const c2 = parseInt(c2Match[1], 10);
        span = (c2 - c1) * 100;
        if (span === 0) {
          const d1 = startStr.match(/(\d+)年代/);
          const d2 = endStr.match(/(\d+)年代/);
          if (d1 && d2) {
            span = Math.max(1, parseInt(d2[1], 10) - parseInt(d1[1], 10));
          } else {
            span = 10;
          }
        }
      } else if (c1Match && !c2Match) {
        const d1 = startStr.match(/(\d+)年代/);
        const d2 = endStr.match(/(\d+)年代/);
        if (d1 && d2) {
          span = Math.max(1, parseInt(d2[1], 10) - parseInt(d1[1], 10));
        } else {
          span = 35;
        }
      }
    }
    return { startStr, endStr, span };
  }

  // 处理包含破折号、至或减号的标准时间段
  if (dateStr.includes('—') || dateStr.includes('至') || dateStr.includes('-')) {
    const parts = dateStr.split(/[—至\-]/).map((s) => s.trim());
    if (parts.length >= 2) {
      startStr = parts[0];
      endStr = parts[1];

      // 如果 startStr 为纯4位数字而 endStr 包含“年”，补上“年”
      if (/^\d{4}$/.test(startStr) && endStr.includes('年')) {
        startStr = `${startStr}年`;
      }
      if (/^\d{4}$/.test(endStr)) {
        endStr = `${endStr}年`;
      }

      // 提取纯数字年份比对跨度
      const num1Match = startStr.match(/(\d{3,4})/);
      const num2Match = endStr.match(/(\d{3,4})/);
      if (num1Match && num2Match) {
        const y1 = parseInt(num1Match[1], 10);
        const y2 = parseInt(num2Match[1], 10);
        if (y2 >= y1) {
          span = Math.max(0.5, y2 - y1);
        } else if (startStr.includes('前') && endStr.includes('前')) {
          span = Math.abs(y1 - y2);
        }
      }
    }
  }

  return { startStr, endStr, span };
}

// 国内事件的精细解析与跨度计算
function parseDomesticEvent(ev: HistoryEvent): UnifiedTimelineEvent {
  const dateStr = ev.date;
  let yearDisplay = `${ev.yearNumber}年`;
  let specificDate: string | undefined = undefined;
  let spanYears = 0.1;
  let durationNote = ev.durationNote;
  let startDateStr: string | undefined = undefined;
  let endDateStr: string | undefined = undefined;

  // 特殊世纪匹配：如 19世纪60年代—90年代中期
  if (dateStr.includes('世纪')) {
    yearDisplay = '19世纪';
    specificDate = dateStr.replace('19世纪', '').trim();
    spanYears = 35;
    startDateStr = '19世纪60年代';
    endDateStr = '19世纪90年代中期';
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

    // 计算跨度与起止方格
    const parsed = parseStartEndDates(dateStr);
    if (parsed.startStr && parsed.endStr) {
      startDateStr = parsed.startStr;
      endDateStr = parsed.endStr;
      if (parsed.span > 0.1) {
        spanYears = parsed.span;
      }
    } else {
      const yearMatches = dateStr.match(/\d{4}/g);
      if (yearMatches && yearMatches.length >= 2) {
        const startY = parseInt(yearMatches[0], 10);
        const endY = parseInt(yearMatches[yearMatches.length - 1], 10);
        if (endY > startY) {
          spanYears = endY - startY;
          startDateStr = `${startY}年`;
          endDateStr = `${endY}年`;
        }
      }
    }
  }

  // 计算起始和结束年份数值
  let startYearNumber = ev.yearNumber;
  let endYearNumber = ev.yearNumber;
  if (startDateStr) {
    const m = startDateStr.match(/(\d{4})/);
    if (m) startYearNumber = parseInt(m[1], 10);
  }
  if (endDateStr) {
    const m = endDateStr.match(/(\d{4})/);
    if (m) {
      endYearNumber = parseInt(m[1], 10);
    } else {
      endYearNumber = startYearNumber + Math.round(spanYears);
    }
  } else if (spanYears > 0.5) {
    endYearNumber = startYearNumber + Math.round(spanYears);
  }

  // 国内跨度规则（用户指定）：
  // 1. 如果跨度时间超过5年（spanYears > 5）：按小事件进行显示（排在起始列，显示起止方格与跨度备注，宽度紧凑）
  // 2. 如果小于等于5年（spanYears <= 5）：正常按照跨度时间的长短进行显示（动态宽度延伸）
  const isOverCentury = spanYears > 5;
  const isMacroSpan = false; // 国内历史不分拆到宏观悬空层，全部在对应年份节点统一规整展示
  const showStartEndBracket = Boolean(startDateStr && endDateStr) || spanYears >= 1 || isOverCentury;

  // 保证超过5年的小事件也有清晰的起止日期展示
  if (isOverCentury) {
    if (!startDateStr) {
      startDateStr = `${startYearNumber}年`;
    }
    if (!endDateStr && endYearNumber) {
      endDateStr = `${endYearNumber}年`;
    }
  }

  const boxWidth = calculateBoxWidth(spanYears, isOverCentury, startDateStr, endDateStr);

  // 匹配权威关键信息详情
  const details = getEventDetails(ev.title, 'domestic');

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
    startDateStr,
    endDateStr,
    startYearNumber,
    endYearNumber,
    boxWidth,
    isLongSpan: showStartEndBracket,
    isOverCentury,
    showStartEndBracket,
    isMacroSpan,
    details,
    aliases: ev.aliases,
  };
}

// 统一的国内事件列表
export const UNIFIED_DOMESTIC_EVENTS: UnifiedTimelineEvent[] = HISTORY_EVENTS.map(parseDomesticEvent);

// 国际事件精细解析
function parseInternationalEvent(ev: InternationalEvent): UnifiedTimelineEvent {
  let spanYears = ev.spanYears || 0.1;
  let durationNote = ev.durationNote;
  let startDateStr: string | undefined = undefined;
  let endDateStr: string | undefined = undefined;

  const parsed = parseStartEndDates(ev.date);
  if (parsed.startStr && parsed.endStr) {
    startDateStr = parsed.startStr;
    endDateStr = parsed.endStr;
    if (parsed.span > 0.1) {
      spanYears = Math.max(spanYears, parsed.span);
    }
  }

  let startYearNumber = ev.yearSortKey;
  let endYearNumber = ev.yearSortKey;
  if (startDateStr) {
    const m = startDateStr.match(/(\d{3,4})/);
    if (m) {
      let y = parseInt(m[1], 10);
      if (startDateStr.includes('前')) y = -y;
      startYearNumber = y;
    }
  }
  if (endDateStr) {
    const m = endDateStr.match(/(\d{3,4})/);
    if (m) {
      let y = parseInt(m[1], 10);
      if (endDateStr.includes('前')) y = -y;
      endYearNumber = y;
    } else {
      endYearNumber = startYearNumber + Math.round(spanYears);
    }
  } else if (spanYears > 0.5) {
    endYearNumber = startYearNumber + Math.round(spanYears);
  }

  // 国际跨度规则：
  // 1. 如果跨度超过30年，列为小事件（排在起始年份列，不横跨超长多列），显示起止日期与时间跨度
  // 2. 如果小于等于30年，按照正常时间跨度长短显示
  const isOverCentury = spanYears > 30;
  const isMacroSpan = false; // 保证世界历史时间轴所有事件卡片直接悬挂在时间节点下方，清晰可见
  const showStartEndBracket = Boolean(startDateStr && endDateStr) || spanYears >= 1 || isOverCentury;

  // 格式化年份：公元前规范显示“公元前...”，之后的正常显示
  const formattedYearDisplay = formatYearDisplay(ev.yearSortKey, ev.yearDisplay);

  if (isOverCentury) {
    if (!startDateStr) {
      startDateStr = formattedYearDisplay;
    }
    if (!endDateStr && endYearNumber) {
      endDateStr = formatYearDisplay(endYearNumber);
    }
  }

  const boxWidth = calculateBoxWidth(spanYears, isOverCentury, startDateStr, endDateStr);

  // 匹配权威关键信息详情
  const details = getEventDetails(ev.title, 'international');

  return {
    id: ev.id,
    region: 'international',
    date: ev.date,
    title: ev.title,
    yearSortKey: ev.yearSortKey,
    yearDisplay: formattedYearDisplay,
    specificDate: ev.specificDate,
    spanYears,
    durationNote,
    era: '世界历史',
    eraColor: '#3A506B',
    startDateStr,
    endDateStr,
    startYearNumber,
    endYearNumber,
    boxWidth,
    isLongSpan: showStartEndBracket,
    isOverCentury,
    showStartEndBracket,
    isMacroSpan,
    details,
  };
}

// 统一的国外事件列表
export const UNIFIED_INTERNATIONAL_EVENTS: UnifiedTimelineEvent[] = INTERNATIONAL_EVENTS.map(parseInternationalEvent);

// 时间轴单列分组：按坐标轴刻度汇聚
export interface TimelineColumnGroup {
  key: string;
  yearSortKey: number;
  yearDisplay: string; // 坐标轴下方第一行
  specificDate?: string; // 坐标轴下方第二行
  columnWidth: number; // 动态列宽
  events: UnifiedTimelineEvent[]; // 内部常规/短跨度事件列表
  isEndMarker?: boolean; // 是否是宏观长跨度事件的结束刻度节点
}

// 跨越时间长跨度事件多层分轨条目
export interface MacroSpanTrackItem {
  event: UnifiedTimelineEvent;
  trackLevel: number; // 0: 第一层, 1: 第二层, 2: 第三层...
  startGroupIndex: number; // 起始年份所在的列索引
  endGroupIndex: number; // 终止年份所在的列索引
}

// 构建时间轴列分组（包含常规事件及起止年份）
export function buildTimelineGroups(events: UnifiedTimelineEvent[]): TimelineColumnGroup[] {
  // key: yearSortKey
  const map = new Map<number, { yearDisplay: string; yearSortKey: number; specificDate?: string; events: UnifiedTimelineEvent[]; isEndMarker?: boolean }>();
  
  // 1. 汇聚所有事件的起始年份，确保所有事件都直接在时间轴节点上显示卡片，绝不遗漏
  events.forEach((ev) => {
    const key = Math.round(ev.startYearNumber);
    const cur = map.get(key) || {
      yearDisplay: ev.yearDisplay || formatYearDisplay(ev.startYearNumber),
      yearSortKey: ev.startYearNumber,
      specificDate: ev.specificDate,
      events: [],
    };

    cur.events.push(ev);
    if (!cur.specificDate && ev.specificDate) {
      cur.specificDate = ev.specificDate;
    }
    map.set(key, cur);
  });

  const groups: TimelineColumnGroup[] = [];

  map.forEach((item) => {
    // 对常规事件按跨度排序
    item.events.sort((a, b) => {
      if (b.spanYears !== a.spanYears) {
        return b.spanYears - a.spanYears;
      }
      return a.yearSortKey - b.yearSortKey;
    });

    // 计算当前列宽度
    const maxBoxWidth = item.events.length > 0 
      ? Math.max(260, ...item.events.map((e) => e.boxWidth))
      : 200;

    groups.push({
      key: `col-${item.yearSortKey}`,
      yearSortKey: item.yearSortKey,
      yearDisplay: item.yearDisplay,
      specificDate: item.specificDate,
      columnWidth: maxBoxWidth,
      events: item.events,
      isEndMarker: Boolean(item.isEndMarker),
    });
  });

  // 按时间先后顺序排布整条横向卷轴
  groups.sort((a, b) => a.yearSortKey - b.yearSortKey);

  return groups;
}

// 针对跨越时间超过10/50年的事件构建多层分轨（自动避障分层与起止列对齐）
export function buildMacroSpanTracks(events: UnifiedTimelineEvent[], groups: TimelineColumnGroup[]): MacroSpanTrackItem[] {
  const macroEvents = events.filter((e) => e.isMacroSpan);
  if (macroEvents.length === 0 || groups.length === 0) return [];

  // 计算每个宏观事件在 groups 中的起始与终止列索引
  const items: { event: UnifiedTimelineEvent; startGroupIndex: number; endGroupIndex: number }[] = [];

  macroEvents.forEach((ev) => {
    let startIdx = -1;
    let endIdx = -1;

    // 精准匹配起始列与终止列
    for (let i = 0; i < groups.length; i++) {
      if (startIdx === -1 && groups[i].yearSortKey >= ev.startYearNumber) {
        startIdx = i;
      }
      if (groups[i].yearSortKey <= ev.endYearNumber) {
        endIdx = i;
      }
    }

    if (startIdx === -1) startIdx = 0;
    if (endIdx === -1 || endIdx < startIdx) endIdx = Math.min(groups.length - 1, startIdx + 1);

    items.push({
      event: ev,
      startGroupIndex: startIdx,
      endGroupIndex: endIdx,
    });
  });

  // 按起始列升序、跨度范围降序排序
  items.sort((a, b) => {
    if (a.startGroupIndex !== b.startGroupIndex) {
      return a.startGroupIndex - b.startGroupIndex;
    }
    return (b.endGroupIndex - b.startGroupIndex) - (a.endGroupIndex - a.startGroupIndex);
  });

  // 贪心区间染色多轨分层：同一时期内有多件事重叠则向上叠加分层（Track 0, Track 1, Track 2...）
  const trackOccupancyEndIdx: number[] = [];
  const result: MacroSpanTrackItem[] = [];

  items.forEach((item) => {
    let assignedTrack = -1;
    for (let t = 0; t < trackOccupancyEndIdx.length; t++) {
      if (item.startGroupIndex >= trackOccupancyEndIdx[t]) {
        assignedTrack = t;
        trackOccupancyEndIdx[t] = item.endGroupIndex + 1; // 留出间隔避免相撞
        break;
      }
    }

    if (assignedTrack === -1) {
      assignedTrack = trackOccupancyEndIdx.length;
      trackOccupancyEndIdx.push(item.endGroupIndex + 1);
    }

    result.push({
      event: item.event,
      trackLevel: assignedTrack,
      startGroupIndex: item.startGroupIndex,
      endGroupIndex: item.endGroupIndex,
    });
  });

  return result;
}
