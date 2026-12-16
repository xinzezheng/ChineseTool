// 道法大题 · 主观题知识点（原样复习版）
//
// 来源：用户提供的 2026 秋 九年级上册道法重点知识（「大题」部分）。
// 不拆题干/不设「查看答案」，按原文逐条保存，页面直接显示题目与答案要点。

export interface DaofaEssayLine {
  /** 原文行首符号，原样保留：'-'（没有则为空） */
  marker?: '-';
  text: string;
}

export interface DaofaEssayEntry {
  id: string;
  /** 题目 / 标题，原样（含问号或冒号） */
  question: string;
  /** 答案要点，原文逐条 */
  lines: DaofaEssayLine[];
  /** 顶部导航用短标签 */
  topic: string;
}

export const DAOFA_ESSAY_ENTRIES: DaofaEssayEntry[] = [
  {
    id: 'dfe-1',
    topic: '国家版本馆',
    question: '建设中国国家版本馆有什么重要意义？',
    lines: [
      { marker: '-', text: '有利于传承中华优秀传统文化，坚定文化自信，增强文化认同感。' },
      { marker: '-', text: '推动创造性转化与创新性发展。' },
      { marker: '-', text: '有利于提升文化软实力/国际影响力。' },
      { marker: '-', text: '与世界文明交流互鉴，推动中华文化走向世界。' },
    ],
  },
  {
    id: 'dfe-2',
    topic: '文化大题 万金油',
    question: '文化大题 万金油：',
    lines: [
      { marker: '-', text: '实施中华优秀传统文化传承发展工程。' },
      { marker: '-', text: '推动中华优秀传统文化创造性转化、创新性发展。' },
      { marker: '-', text: '增强全社会文物保护意识，加大文化遗产保护力度。' },
    ],
  },
  {
    id: 'dfe-3',
    topic: '脱贫攻坚',
    question: '脱贫攻坚的意义',
    lines: [
      { marker: '-', text: '完成脱贫攻坚，实现全面小康，站在更高历史起点。' },
      { marker: '-', text: '促进社会公平正义，彰显以人民为中心。' },
      { marker: '-', text: '增强人民获得感、幸福感、安全感。' },
      { marker: '-', text: '为世界提供中国智慧与中国方案。' },
    ],
  },
  {
    id: 'dfe-4',
    topic: '中国式现代化',
    question: '如何正确认识/理解中国式现代化？',
    lines: [
      { marker: '-', text: '是什么（内涵）：中国共产党领导的社会主义现代化，具有五大特征（人口规模巨大、全体人民共同富裕、物质文明和精神文明相协调、人与自然和谐共生、走和平发展道路）。' },
      { marker: '-', text: '为什么（价值）：打破了“现代化=西方化”的迷思，为人类实现现代化提供了全新选择。' },
      { marker: '-', text: '怎么做（本质要求）：坚持党的领导，坚持中国特色社会主义，实现高质量发展，发展全过程人民民主，丰富人民精神世界，实现全体人民共同富裕，促进人与自然和谐共生，推动构建人类命运共同体。' },
    ],
  },
];
