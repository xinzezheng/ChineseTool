// 道法选择题 · 知识点清单（原样复习版）
//
// 来源：用户提供的 2026 秋 九年级上册道法重点知识（「选择题」部分）。
// 本文件不再把内容拆成题干/选项/解析，而是按用户给的原文逐条保存，
// 页面直接把答案（冒号后的内容）显示出来，供复习背诵使用。

export interface DaofaReviewLine {
  /** 原文行首符号，原样保留：'-' 或 '*'（没有符号则为空） */
  marker?: '-' | '*';
  text: string;
}

export interface DaofaReviewGroup {
  id: string;
  /** 独立成行的小标题（如「社会主义民主政治：」「创新」） */
  title?: string;
  /** 该组条目，逐条原样保留 */
  lines: DaofaReviewLine[];
  /** 独立成行的说明文字（如「关系：理论指导实践，实践印证理论。」） */
  note?: string;
  /** 组尾括注（如「（三个第一，三个战略，四新）」） */
  tail?: string;
  /** 顶部导航里用的短标签 */
  topic: string;
}

export const DAOFA_CHOICE_GROUPS: DaofaReviewGroup[] = [
  {
    id: 'dfc-1',
    topic: '习近平新时代中国特色社会主义思想',
    lines: [
      { marker: '-', text: '习近平新时代中国特色社会主义思想的主要内容：“十个明确”“十四个坚持”“十三个方面成就”（不包括“六个必须坚持”）。' },
      { marker: '-', text: '世界观、方法论：“六个必须坚持”。' },
    ],
  },
  {
    id: 'dfc-2',
    topic: '理论与实践',
    lines: [],
    note: '关系：理论指导实践，实践印证理论。',
  },
  {
    id: 'dfc-3',
    topic: '创新型国家',
    lines: [],
    note: '我国已经进入创新型国家行列 ≠ 领先世界、科技创新强国。',
  },
  {
    id: 'dfc-4',
    topic: '社会主义民主政治',
    title: '社会主义民主政治：',
    lines: [
      { marker: '*', text: '本质特征： 人民当家作主' },
      { marker: '*', text: '本质属性： 全过程人民民主' },
    ],
  },
  {
    id: 'dfc-5',
    topic: '民主形式',
    lines: [
      { marker: '-', text: '民主选举：投票、选举' },
      { marker: '-', text: '民主协商：商量、座谈' },
      { marker: '-', text: '民主决策：听证会、重大事项公示' },
      { marker: '-', text: '民主管理：村/居委会' },
      { marker: '-', text: '民主监督：批评、举报、政务公开、评议政府' },
    ],
  },
  {
    id: 'dfc-6',
    topic: '两步走战略',
    lines: [
      { marker: '-', text: '2035年：基本实现社会主义现代化（达到中等发达国家水平、进入创新型国家前列）。' },
      { marker: '-', text: '本世纪中叶：建成富强民主文明和谐美丽的社会主义现代化强国。' },
    ],
  },
  {
    id: 'dfc-7',
    topic: '领导核心与先锋模范',
    lines: [
      { marker: '-', text: '领导核心：中国共产党' },
      { marker: '-', text: '先锋模范：党员' },
    ],
  },
  {
    id: 'dfc-8',
    topic: '新发展理念 · 创新',
    title: '创新',
    lines: [
      { marker: '-', text: '地位：引领发展的第一动力' },
      { marker: '-', text: '问题：发展动力' },
      { marker: '-', text: '补充：为创新驱动发展战略提供动力' },
    ],
  },
  {
    id: 'dfc-9',
    topic: '新发展理念 · 协调',
    title: '协调',
    lines: [
      { marker: '-', text: '地位：持续健康发展的内在要求' },
      { marker: '-', text: '问题：发展不平衡' },
    ],
  },
  {
    id: 'dfc-10',
    topic: '新发展理念 · 绿色',
    title: '绿色',
    lines: [
      { marker: '-', text: '地位：永续发展的必要条件和人民对美好生活追求的重要体现' },
      { marker: '-', text: '问题：人与自然和谐共生' },
    ],
  },
  {
    id: 'dfc-11',
    topic: '新发展理念 · 开放',
    title: '开放',
    lines: [
      { marker: '-', text: '地位：国家繁荣发展的必由之路' },
      { marker: '-', text: '问题：发展内外联动' },
    ],
  },
  {
    id: 'dfc-12',
    topic: '新发展理念 · 共享',
    title: '共享',
    lines: [
      { marker: '-', text: '地位：中国特色社会主义的本质要求' },
      { marker: '-', text: '问题：社会公平正义' },
    ],
  },
  {
    id: 'dfc-13',
    topic: '高质量发展',
    lines: [
      { marker: '-', text: '发展新质生产力。' },
      { marker: '-', text: '坚持科技是第一生产力、人才是第一资源。' },
      { marker: '-', text: '深入实施科教兴国战略、人才强国战略、创新驱动发展战略。' },
      { marker: '-', text: '开辟发展新领域新赛道，不断塑造发展新动能新优势。' },
    ],
    tail: '（三个第一，三个战略，四新）',
  },
];
