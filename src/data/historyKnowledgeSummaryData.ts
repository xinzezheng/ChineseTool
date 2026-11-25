export type KnowledgeCategoryType = 'text' | 'table' | 'formula' | 'major';
export type HistorySemester = 'up' | 'down';

export interface HistoryLesson {
  id: number; // 1 to 22
  lessonNum: string; // '第1课'
  title: string;
  timeRange: string;
  unit?: string;
}

// 九年级上册（初三上）1~22课目录
export const WORLD_HISTORY_UP_LESSONS: HistoryLesson[] = [
  { id: 1, lessonNum: '第1课', title: '从原始社会到奴隶社会', timeRange: '约300万年前—约公元前5世纪' },
  { id: 2, lessonNum: '第2课', title: '古代两河流域', timeRange: '约公元前3500年—公元前539年' },
  { id: 3, lessonNum: '第3课', title: '古代埃及', timeRange: '约公元前3500年—公元前30年' },
  { id: 4, lessonNum: '第4课', title: '古代印度', timeRange: '约公元前2500年—公元前6世纪' },
  { id: 5, lessonNum: '第5课', title: '古代希腊', timeRange: '约公元前8世纪—公元前146年' },
  { id: 6, lessonNum: '第6课', title: '古代罗马', timeRange: '约公元前8世纪—公元476年' },
  { id: 7, lessonNum: '第7课', title: '法兰克王国和西欧封建制度', timeRange: '5世纪—9世纪' },
  { id: 8, lessonNum: '第8课', title: '西欧的城市和大学', timeRange: '10世纪—13世纪' },
  { id: 9, lessonNum: '第9课', title: '拜占庭帝国', timeRange: '395年—1453年' },
  { id: 10, lessonNum: '第10课', title: '封建时代的日本', timeRange: '7世纪—19世纪中叶' },
  { id: 11, lessonNum: '第11课', title: '阿拉伯帝国', timeRange: '7世纪—13世纪' },
  { id: 12, lessonNum: '第12课', title: '中古时期的非洲和美洲', timeRange: '5世纪—15世纪' },
  { id: 13, lessonNum: '第13课', title: '西欧经济社会发展与文艺复兴运动', timeRange: '14世纪—17世纪初' },
  { id: 14, lessonNum: '第14课', title: '探寻新航路', timeRange: '15世纪末—16世纪初' },
  { id: 15, lessonNum: '第15课', title: '早期殖民掠夺', timeRange: '16世纪—18世纪' },
  { id: 16, lessonNum: '第16课', title: '英国资产阶级革命', timeRange: '1640年—1688年' },
  { id: 17, lessonNum: '第17课', title: '美国的独立', timeRange: '1775年—1783年' },
  { id: 18, lessonNum: '第18课', title: '法国大革命和拿破仑帝国', timeRange: '1789年—1815年' },
  { id: 19, lessonNum: '第19课', title: '第一次工业革命', timeRange: '18世纪60年代—19世纪中期' },
  { id: 20, lessonNum: '第20课', title: '马克思主义的诞生', timeRange: '1848年' },
  { id: 21, lessonNum: '第21课', title: '第一国际和巴黎公社', timeRange: '1864年—1871年' },
  { id: 22, lessonNum: '第22课', title: '活动课 唱响《国际歌》', timeRange: '1871年' },
];

// 九年级下册（初三下）1~22课目录
export const WORLD_HISTORY_DOWN_LESSONS: HistoryLesson[] = [
  { id: 1, lessonNum: '第1课', title: '殖民地人民的反抗斗争', timeRange: '18世纪末—19世纪中期', unit: '第一单元 殖民地人民的反抗与资本主义制度的扩展' },
  { id: 2, lessonNum: '第2课', title: '俄国的改革', timeRange: '17世纪末—1861年', unit: '第一单元 殖民地人民的反抗与资本主义制度的扩展' },
  { id: 3, lessonNum: '第3课', title: '美国内战', timeRange: '1861年—1865年', unit: '第一单元 殖民地人民的反抗与资本主义制度的扩展' },
  { id: 4, lessonNum: '第4课', title: '日本明治维新', timeRange: '1868年—19世纪末', unit: '第一单元 殖民地人民的反抗与资本主义制度的扩展' },
  { id: 5, lessonNum: '第5课', title: '第二次工业革命', timeRange: '19世纪六七十年代—20世纪初', unit: '第二单元 第二次工业革命和近代科学文化' },
  { id: 6, lessonNum: '第6课', title: '工业化国家的社会变化', timeRange: '19世纪—20世纪初', unit: '第二单元 第二次工业革命和近代科学文化' },
  { id: 7, lessonNum: '第7课', title: '近代科学与文化', timeRange: '16世纪—19世纪后期', unit: '第二单元 第二次工业革命和近代科学文化' },
  { id: 8, lessonNum: '第8课', title: '第一次世界大战', timeRange: '1914年—1918年', unit: '第三单元 第一次世界大战和战后初期的世界' },
  { id: 9, lessonNum: '第9课', title: '一战后国际关系', timeRange: '1919年—1922年', unit: '第三单元 第一次世界大战和战后初期的世界' },
  { id: 10, lessonNum: '第10课', title: '列宁与十月革命', timeRange: '1917年', unit: '第三单元 第一次世界大战和战后初期的世界' },
  { id: 11, lessonNum: '第11课', title: '苏联的社会主义建设', timeRange: '1921年—1937年', unit: '第三单元 第一次世界大战和战后初期的世界' },
  { id: 12, lessonNum: '第12课', title: '亚非拉民族民主运动的高涨', timeRange: '一战后—20世纪30年代', unit: '第三单元 第一次世界大战和战后初期的世界' },
  { id: 13, lessonNum: '第13课', title: '资本主义经济大危机', timeRange: '1929年—1933年', unit: '第四单元 资本主义经济大危机和第二次世界大战' },
  { id: 14, lessonNum: '第14课', title: '法西斯国家的侵略扩张', timeRange: '20世纪20—30年代', unit: '第四单元 资本主义经济大危机和第二次世界大战' },
  { id: 15, lessonNum: '第15课', title: '第二次世界大战', timeRange: '1939年—1945年', unit: '第四单元 资本主义经济大危机和第二次世界大战' },
  { id: 16, lessonNum: '第16课', title: '冷战的发生与两极格局的形成', timeRange: '1947年—1955年', unit: '第五单元 第二次世界大战后的世界变化' },
  { id: 17, lessonNum: '第17课', title: '二战后资本主义国家的变化', timeRange: '二战后—20世纪90年代', unit: '第五单元 第二次世界大战后的世界变化' },
  { id: 18, lessonNum: '第18课', title: '社会主义的曲折发展与奋起', timeRange: '二战后—1991年', unit: '第五单元 第二次世界大战后的世界变化' },
  { id: 19, lessonNum: '第19课', title: '亚非拉国家的成长', timeRange: '1947年—1999年', unit: '第五单元 第二次世界大战后的世界变化' },
  { id: 20, lessonNum: '第20课', title: '当代世界发展的基本特点', timeRange: '冷战结束后至今', unit: '第六单元 当代世界的主要发展趋势' },
  { id: 21, lessonNum: '第21课', title: '和平发展合作共赢的历史潮流', timeRange: '当代', unit: '第六单元 当代世界的主要发展趋势' },
  { id: 22, lessonNum: '第22课', title: '不断发展的现代社会', timeRange: '20世纪末至今', unit: '第六单元 当代世界的主要发展趋势' },
];

export const WORLD_HISTORY_LESSONS = WORLD_HISTORY_UP_LESSONS;

export function getLessonsBySemester(semester: HistorySemester): HistoryLesson[] {
  return semester === 'down' ? WORLD_HISTORY_DOWN_LESSONS : WORLD_HISTORY_UP_LESSONS;
}

export interface HistoryTableData {
  headers: string[];
  rows: string[][];
  highlightColumns?: number[];
  note?: string;
}

export interface CodeDiagramData {
  code: string;
  type: 'mermaid' | 'flowchart' | 'mindmap' | 'ascii' | 'chart';
  title?: string;
}

export interface HistoryKnowledgeItem {
  id: string;
  semester: HistorySemester; // 'up' = 初三上, 'down' = 初三下
  lessonId: number; // 关联 1-22 课
  title: string;
  type: KnowledgeCategoryType; // 'text' (文字) | 'table' (表格) | 'formula' (公式/图表) | 'major' (大分类)
  colorTheme: 'red' | 'blue' | 'emerald' | 'amber' | 'purple' | 'rose' | 'cyan';
  tableData?: HistoryTableData;
  text?: string;
  codeDiagram?: CodeDiagramData;
}

export const INITIAL_KNOWLEDGE_SUMMARY_DATA: HistoryKnowledgeItem[] = [
  // =====================================================================
  // 初三上（九年级上册）
  // =====================================================================
  // =================== 第1课 从原始社会到奴隶社会 ===================
  {
    id: 'lesson-1-civilization-text',
    semester: 'up',
    lessonId: 1,
    title: '人类文明多样性与中华文明特征',
    type: 'text',
    colorTheme: 'blue',
    text: '中华文明具有多元一体的特点，人类文明具有多元性的特点'
  },
  {
    id: 'lesson-1-civilization-table',
    semester: 'up',
    lessonId: 1,
    title: '人类早期大河文明代表性成就对比表',
    type: 'major',
    colorTheme: 'blue',
    tableData: {
      headers: ['文明名称', '诞生时间', '地理环境', '代表性成就'],
      rows: [
        [
          '古代两河流域文明',
          '约公元前3500年',
          '幼发拉底河、底格里斯河',
          '① 出现农业与畜牧业 ② 出现奴隶制国家 ③ 出现较为完备的成文法典 ④ 楔形文字 ⑤ 60进制'
        ],
        [
          '古代埃及文明',
          '约公元前3500年',
          '尼罗河',
          '① 象形文字 ② 金字塔 ③ 木乃伊'
        ],
        [
          '古代印度文明',
          '约公元前25世纪',
          '印度河、恒河',
          '① 佛教 ② 阿拉伯数字'
        ],
        [
          '中国（古代中国文明）',
          '距今5000年前',
          '长江、黄河',
          '① 青铜器 ② 甲骨文'
        ]
      ]
    }
  },

  // =================== 第2课 古代两河流域（含法典类大分类表格） ===================
  {
    id: 'major-laws-and-codes-table',
    semester: 'up',
    lessonId: 2,
    title: '世界历史重要法律与法典大分类汇总表',
    type: 'major',
    colorTheme: 'purple',
    tableData: {
      headers: ['法律/法典', '国家/政权', '时间', '作用或原因'],
      highlightColumns: [0],
      rows: [
        ['《汉谟拉比法典》', '古巴比伦王国', '约公元前18世纪', '维护奴隶主利益，是已知最早较完整成文法典'],
        ['《十二铜表法》', '罗马共和国', '约公元前450年', '使定罪量刑有文字依据，遏制贵族曲解法律'],
        ['《罗马民法大全》', '拜占庭帝国', '6世纪', '奠定欧洲民法基础，仍承认奴隶制'],
        ['《大宪章》', '英国', '1215年', '确立“王权有限”“王在法下”原则'],
        ['《权利请愿书》', '英国', '1628年', '限制国王随意征税和随意逮捕人'],
        ['《权利法案》', '英国', '1689年', '限制王权，确立议会高于王权，形成君主立宪制'],
        ['《王位继承法》', '英国', '1701年', '规定王位继承，进一步限制王权'],
        ['《独立宣言》', '美国', '1776年', '宣告美国诞生，体现资产阶级政治要求'],
        ['1787年美国宪法', '美国', '1787年', '确立三权分立联邦共和制，是第一部资产阶级成文宪法'],
        ['《人权宣言》', '法国', '1789年', '否定封建专制和等级制度，保护私有财产'],
        ['《拿破仑法典》', '法国', '1804年', '巩固资产阶级统治，确立资本主义立法规范'],
        ['《共产党宣言》', '德国/国际', '1848年', '标志马克思主义诞生，指导工人运动']
      ]
    }
  },

  // =================== 第4课 古代印度 ===================
  {
    id: 'lesson-4-buddhism',
    semester: 'up',
    lessonId: 4,
    title: '佛教产生的原因',
    type: 'text',
    colorTheme: 'amber',
    text: `佛教产生的原因：\n① 当时古印度战乱，民众有精神需求。\n② 婆罗门贵族垄断权力，刹帝利、吠舍反对。\n③ 释迦牟尼创立佛教基础思想。`
  },

  // =================== 第5课 古代希腊 ===================
  {
    id: 'lesson-5-democracy-text',
    semester: 'up',
    lessonId: 5,
    title: '雅典民主特点与政体演进',
    type: 'text',
    colorTheme: 'purple',
    text: `雅典民主特点：\n* 直接民主，抽签轮番而治：没文化也可决策。\n* 少数人的民主：仅指成年男性公民，占总人口小部分。\n* 过于泛滥的民主。\n\n贵族 → 独裁（君主）\n└─ 都为奴隶制`
  },
  {
    id: 'lesson-5-culture-table',
    semester: 'up',
    lessonId: 5,
    title: '古代希腊代表性文化成就表',
    type: 'table',
    colorTheme: 'purple',
    tableData: {
      headers: ['作品名称', '作者', '领域'],
      rows: [
        ['《荷马史诗》', '荷马', '文学'],
        ['《历史》', '希罗多德', '历史'],
        ['《掷铁饼者》', '（文中未提及）', '艺术'],
        ['哲学思想', '苏格拉底、柏拉图、亚里士多德', '哲学'],
        ['《几何原本》', '欧几里得', '科学'],
        ['浮力定律、杠杆原理', '阿基米德', '科学']
      ]
    }
  },

  // =================== 第6课 古代罗马 ===================
  {
    id: 'lesson-6-rome',
    semester: 'up',
    lessonId: 6,
    title: '罗马帝国君主专制标志',
    type: 'text',
    colorTheme: 'rose',
    text: '罗马帝国变为君主专制的标志：屋大维创立元首制。'
  },

  // =================== 第7课 法兰克王国和西欧封建制度 ===================
  {
    id: 'lesson-7-feudalism-text',
    semester: 'up',
    lessonId: 7,
    title: '西欧封建社会核心结构与关系纽带',
    type: 'text',
    colorTheme: 'emerald',
    text: `封君封臣（贵族） + 庄园农奴（下层）（经济） = 西欧封建社会\n\n封君与封臣（契约关系）\n领主与农奴（剥削关系）`
  },
  {
    id: 'lesson-7-church-king-diagram',
    semester: 'up',
    lessonId: 7,
    title: '教权与王权的关系',
    type: 'formula',
    colorTheme: 'amber',
    codeDiagram: {
      type: 'mermaid',
      title: '教权与王权的关系',
      code: `flowchart TD
    A["克洛维（王权）<br/>需要统一思想加强统治"] <--> B["基督教（教权）<br/>需要权力支持以扩大宗教影响"]
    classDef node fill:#fff,color:red,stroke:#f00
    class A,B node`
    }
  },
  {
    id: 'lesson-7-manor-table',
    semester: 'up',
    lessonId: 7,
    title: '西欧庄园、西欧城市与日本庄园对比表',
    type: 'major',
    colorTheme: 'emerald',
    tableData: {
      headers: ['类型', '赋税特点', '经济行业', '政治制度', '关系纽带', '经济特点'],
      rows: [
        [
          '西欧庄园',
          '农奴需交税给领主',
          '庄园（农业）',
          '封君封臣制度',
          '契约关系',
          '自给自足'
        ],
        [
          '西欧城市',
          '市民无需交税',
          '商业、手工业',
          '城市自治',
          '金钱关系',
          '工商业繁荣'
        ],
        [
          '日本庄园',
          '不向国家交税',
          '庄园（农业）',
          '封建制度',
          '血缘关系',
          '不输不入'
        ]
      ]
    }
  },

  // =================== 第8课 西欧的城市和大学 ===================
  {
    id: 'lesson-8-city-university',
    semester: 'up',
    lessonId: 8,
    title: '城市自治与大学兴起演变',
    type: 'formula',
    colorTheme: 'blue',
    codeDiagram: {
      type: 'mermaid',
      title: '城市自治与大学兴起流程图',
      code: `flowchart LR
    A["农奴进城"] --> B["市民通过金钱与斗争"]
    B --> C["获得城市自治"]
    C --> D["工商业更加繁荣"]
    E["工商人与手工业者"] --> B
    D --> F["市民阶层形成"]
    D --> G["需要人才"]
    F --> G
    G --> H["大学兴起"]
    classDef node fill:#fff,color:red,stroke:#f00
    class A,B,C,D,E,F,G,H node`
    }
  },

  // =================== 第9课 拜占庭帝国 ===================
  {
    id: 'lesson-9-byzantine',
    semester: 'up',
    lessonId: 9,
    title: '拜占庭帝国与罗马民法大全',
    type: 'text',
    colorTheme: 'purple',
    text: `395年罗马帝国分裂为东西罗马帝国。东罗马开国帝王查士丁尼\n\n1453年拜占庭帝国被奥斯曼帝国灭亡，是欧洲结束中世纪的标志\n\n法学汇纂，法理概要，新法典，查士丁尼法典，统称为罗马民法大全。仍然承认奴隶制，奠定了欧洲民法基础`
  },

  // =================== 第10课 封建时代的日本 ===================
  {
    id: 'lesson-10-japan',
    semester: 'up',
    lessonId: 10,
    title: '日本大化改新',
    type: 'text',
    colorTheme: 'red',
    text: `646年，日本大化改新，使日本从奴隶社会转变为封建社会。\n\n大化改新原因：\n一，内部矛盾尖锐，社会动荡。\n二，外部唐朝中国先进制度不断影响日本，推动日本改革。`
  },

  // =================== 第12课 中古时期的非洲和美洲 ===================
  {
    id: 'lesson-12-africa',
    semester: 'up',
    lessonId: 12,
    title: '中古时期非洲国家特点',
    type: 'table',
    colorTheme: 'amber',
    tableData: {
      headers: ['国家', '特点'],
      rows: [
        ['加纳', '黄金物产丰饶，商贸安全'],
        ['马里', '国家安定，秩序良好'],
        ['桑海', '积极对外扩张，实行中央集权，向他国派发学生学习文化']
      ],
      note: '备注：顺序：加纳、马里、桑海'
    }
  },

  // =================== 第13课 西欧经济社会发展与文艺复兴运动 ===================
  {
    id: 'lesson-13-renaissance-text',
    semester: 'up',
    lessonId: 13,
    title: '手工工场与文艺复兴运动时空扩展',
    type: 'text',
    colorTheme: 'emerald',
    text: `生产规模扩大，形成分工，形成手工工厂，转变为工厂制度\n\n文艺复兴运动开始，意大利14世纪。文艺复兴运动扩展西欧15~16世纪。文艺复兴运动扩展将教会思想转变为封建理论，将复兴转变为扩展，将个人转变为社会`
  },
  {
    id: 'lesson-13-farm-diagram',
    semester: 'up',
    lessonId: 13,
    title: '租地农场与新兴资产阶级生产关系图',
    type: 'formula',
    colorTheme: 'blue',
    codeDiagram: {
      type: 'mermaid',
      title: '租地农场与新兴资产阶级生产关系图',
      code: `flowchart LR
    A["土地所有者：领主"]
    B["租地农场主：富裕农民"]
    C["雇佣工人<br/>（少地或无地农民，没有依附人身自由）"]

    B --> C
    subgraph 大括号
    direction TB
    A
    B
    C
    end
    subgraph 新生产关系
    end
    大括号 --> 新生产关系
    新生产关系 --> D["新兴资产阶级开始形成"]

    classDef red fill:#fff,color:red,stroke:#f00
    classDef blue fill:#fff,color:blue,stroke:#00f
    class A,B,C red
    class D blue`
    }
  },
  {
    id: 'lesson-13-asceticism-diagram',
    semester: 'up',
    lessonId: 13,
    title: '文艺复兴运动打击禁欲',
    type: 'formula',
    colorTheme: 'rose',
    codeDiagram: {
      type: 'mermaid',
      title: '禁欲主义与文艺复兴运动斗争图',
      code: `flowchart TD
    A["禁欲"]
    B["文艺复兴运动"]
    A -->|不利于资产阶级发展| B
    B -->|打击| A
    classDef node fill:#fff,color:red,stroke:#f00
    class A,B node`
    }
  },

  // =================== 第14课 探寻新航路 ===================
  {
    id: 'lesson-14-navigation',
    semester: 'up',
    lessonId: 14,
    title: '探寻新航路人物与到达位置',
    type: 'table',
    colorTheme: 'cyan',
    tableData: {
      headers: ['人物', '到达位置'],
      rows: [
        ['迪亚士', '非洲好望角'],
        ['哥伦布', '美洲（误以为是印度）'],
        ['达·伽马', '印度'],
        ['麦哲伦', '环球航行']
      ]
    }
  },

  // =================== 第15课 早期殖民掠夺 ===================
  {
    id: 'lesson-15-colony',
    semester: 'up',
    lessonId: 15,
    title: '早期殖民掠夺核心目的',
    type: 'text',
    colorTheme: 'amber',
    text: '早期殖民掠夺核心目的：获得原始资本。时间16世纪至18世纪中期（工业革命前）。'
  },

  // =================== 第16课 英国资产阶级革命 ===================
  {
    id: 'lesson-16-british-text',
    semester: 'up',
    lessonId: 16,
    title: '英国革命特点与君主立宪制',
    type: 'text',
    colorTheme: 'red',
    text: `注意：只能说英国，为较早爆发资产阶级革命的国家。第一个爆发资产阶级革命的国家为：荷兰\n\n英国内战特点：长期性，曲折性，妥协性，不彻底（仍有国王）\n\n光荣革命：\n性质：没有流血的革命\n结果：议会（民主）确立威廉与玛丽两个人同时为王（仍有国王）\n\n1689年，英国议会通过《权利法案》之后，议会通过法律不断削弱王权，逐渐形成君主立宪制：国王受法律控制（统而不治）`
  },
  {
    id: 'lesson-16-parliament-diagram',
    semester: 'up',
    lessonId: 16,
    title: '王权与议会矛盾爆发革命',
    type: 'formula',
    colorTheme: 'purple',
    codeDiagram: {
      type: 'mermaid',
      title: '王权与议会矛盾爆发革命',
      code: `flowchart LR
    A["王权<br/>（封建势力，阻碍资本主义发展）"] <-->|矛盾| B["议会<br/>（资产阶级、新贵族）"]
    subgraph 矛盾双方
        A
        B
    end
    矛盾双方 --> C["革命爆发"]
    classDef node fill:#fff,color:red,stroke:#333
    class A,B,C node`
    }
  },
  {
    id: 'lesson-16-revolution-table',
    semester: 'up',
    lessonId: 16,
    title: '早期三大资产阶级革命对比表',
    type: 'major',
    colorTheme: 'red',
    tableData: {
      headers: ['资产阶级革命', '革命开始的时间', '颁布的文件', '建立的政治制度'],
      rows: [
        [
          '英国资产阶级革命',
          '1640年',
          '《权利法案》',
          '君主立宪制'
        ],
        [
          '美国独立战争',
          '1775年',
          '《独立宣言》（不包括1787年美国宪法：该宪法是独立战争结束后，各州制定自己的宪法导致制度混乱，经过争论与妥协才最终制定出来的）',
          '联邦制共和国'
        ],
        [
          '法国大革命',
          '1789年',
          '《人权宣言》、法国1791年宪法',
          '共和制'
        ]
      ]
    }
  },

  // =================== 第17课 美国的独立 ===================
  {
    id: 'lesson-17-independence-text',
    semester: 'up',
    lessonId: 17,
    title: '《独立宣言》与1787年宪法',
    type: 'text',
    colorTheme: 'blue',
    text: `1776年7月4日，会议通过《独立宣言》，建立美国。局限性：没有废除奴隶制，没有给予广大黑人与印第安人基本权利。\n\n1787年制定美国宪法规定美国是一个联邦制共和国。依据分权与制衡原则（三权分立），总统拥有行政权，国会拥有立法权，最高法院拥有司法权。\n\n美国1787年宪法是世界上第一部资产阶级成文宪法。局限性：允许奴隶制存在不承认妇女，黑人和印第安人的基本权利。`
  },
  {
    id: 'lesson-17-tea-war-diagram',
    semester: 'up',
    lessonId: 17,
    title: '英国与北美矛盾及导火索流程图',
    type: 'formula',
    colorTheme: 'amber',
    codeDiagram: {
      type: 'mermaid',
      title: '英国与北美矛盾及导火索流程图',
      code: `flowchart LR
    A["英国（有议员）"] <-->|矛盾| B["北美（无议员，无投票权）"]
    A -->|统治| B
    B -->|认为不公平| C["倾茶"]
    C -->|导火索（莱克星顿的枪声）| D["独立战争"]
    classDef node fill:#fff,color:red,stroke:#333
    class A,B,C,D node`
    }
  },
  {
    id: 'lesson-17-separation-powers-diagram',
    semester: 'up',
    lessonId: 17,
    title: '三权分立制约平衡三角图',
    type: 'formula',
    colorTheme: 'cyan',
    codeDiagram: {
      type: 'mermaid',
      title: '三权分立制约平衡三角图',
      code: `flowchart TD
    President["总统（行政）"]
    Congress["国会（立法）"]
    Court["最高法院（司法）"]

    Congress -->|"国会三分之二多数可否决总统提案，国会可弹劾总统"| President
    President -->|"可否决国会通过的法律"| Congress

    President -->|"总统任命联邦法官"| Court
    Court -->|"最高法院可宣布总统违宪"| President

    Congress -->|"总统任命的法官必须经参议院确认"| Court
    Court -->|"最高法院可宣布法律不合宪法"| Congress`
    }
  },

  // =================== 第18课 法国大革命和拿破仑帝国 ===================
  {
    id: 'lesson-18-french-revolution',
    semester: 'up',
    lessonId: 18,
    title: '法国大革命与拿破仑帝国',
    type: 'text',
    colorTheme: 'purple',
    text: `法国旧制度：三级制度（1：教士，2：贵族，3：资产阶级，农民，市民）\n\n法国大革命时间1789年至1794年\n\n7月14日，巴黎民众攻占巴士底狱，法国大革命爆发标志。最终通过《人权宣言》\n\n1791年，法国议会制定宪法，废除了旧制度（封建制度/三级制度）。局限性：没有完全贯彻《人权宣言》中人人平等的基本原则，公民权利依然不平等。\n\n拿破仑帝国国家性质：资产阶级军事帝国（不是封建帝国，理由：1.颁布拿破仑法典，规定公民一律平等。2.维护资产阶级利益。3.没有等级制度）。\n\n拿破仑对外战争影响：沉重打击欧洲封建势力，传播法国大革命思想，当地人民遭到压榨与掠夺。`
  },

  // =================== 第19课 第一次工业革命 ===================
  {
    id: 'lesson-19-industrial-revolution',
    semester: 'up',
    lessonId: 19,
    title: '第一次工业革命',
    type: 'text',
    colorTheme: 'emerald',
    text: `第一次工业革命时间：18世纪中期至19世纪中期\n\n工业革命开始标志：珍妮纺纱机的发明，工业革命标志：瓦特蒸汽机的改进\n\n工业革命特点：\n1. 技术发明来源于工匠的实践经验。\n2. 英国率先开始。\n3. 主要在轻工业部门\n\n第一次工业革命原因：\n生产力有限，推动提高生产效率。\n\n第一次工业革命结果：\n1. 手工工场被工厂制度替代\n\n19世纪中期，英国首个完成工业革命，成为第一个工业国家。\n影响：\n1. 改变世界格局（农业文明到工业文明）。\n2. 改变社会结构，分化为：工业资产阶级与工业无产阶级。`
  },

  // =====================================================================
  // 初三下（九年级下册）
  // =====================================================================
  // =================== 第1课 殖民地人民的反抗斗争 ===================
  {
    id: 'down-lesson-1-latin-america',
    semester: 'down',
    lessonId: 1,
    title: '拉丁美洲独立运动',
    type: 'text',
    colorTheme: 'red',
    text: `拉丁美洲独立运动\n\n根本原因：西班牙与葡萄牙残酷的殖民统治和经济掠夺\n\n最早独立的原因：\n1. 最早被殖民\n2. 最早受思想影响（启蒙思想／美法资产阶级革命）`
  },

  // =================== 第2课 俄国的改革 ===================
  {
    id: 'down-lesson-2-russia-reform-text',
    semester: 'down',
    lessonId: 2,
    title: '彼得一世改革与亚历山大二世废除农奴制',
    type: 'text',
    colorTheme: 'blue',
    text: `资本主义发展条件：\n1. 原始资本、原料\n2. 市场、自由劳动力\n\n彼得一世改革：性质：自上而下的封建改革（仍保留农奴制）\n\n亚历山大二世废除农奴制\n\n性质：自上而下的资产阶级改革\n\n根本原因：由于农奴制的存在，自由劳动力缺乏，严重阻碍了俄国资本主义的进一步发展\n\n直接原因：克里木战争失败，暴露俄国军事和经济落后，引发国内政治危机\n积极影响：\n① 1861年农奴制改革是俄国历史发展的一个重要转折点。\n② 改革废除了农奴制。\n③ 推动俄国走上了发展资本主义的道路。\n\n局限性：改革没有触动沙皇专制制度，农奴制的残余依然存在，影响着俄国经济与社会的发展。\n\n农奴制的"残余"：被剥削完才获得人身自由 → 仍做农奴\n\n彼得一世改革和亚历山大二世改革，巩固沙皇专制统治。`
  },
  {
    id: 'down-lesson-2-russia-compare-table',
    semester: 'down',
    lessonId: 2,
    title: '彼得一世改革与亚历山大二世改革对比表',
    type: 'table',
    colorTheme: 'blue',
    tableData: {
      headers: ['对比', '彼得一世改革（1689）', '亚历山大二世改革（1861年）'],
      highlightColumns: [0],
      rows: [
        [
          '背景',
          '农奴制的存在使俄国工商业的发展极其缓慢。',
          '农奴制严重阻碍俄国资本主义的发展。'
        ],
        [
          '内容',
          '1. 政治：建立中央集权，加强沙皇专制权力\n2. 经济：鼓励兴办手工工场，准许购买农奴\n3. 军事：创建新式常备军、按功劳和才能提拔人才\n4. 教育：派遣留学生，创办报纸，兴办新式学校，创立科学院',
          '① 农奴获得人身自由，可以改变身份，自由转换职业；\n② 农奴在获得解放的同时，可以出钱赎买一份土地。'
        ],
        [
          '性质',
          '自上而下的封建改革',
          '自上而下的资产阶级改革'
        ],
        [
          '影响',
          '开启了俄罗斯的近代化历程；但仍保留农奴制。',
          '使俄国走上资本主义的道路，但仍保留农奴制。'
        ],
        [
          '共同点',
          '① 都是沙皇自上而下推行的改革；\n② 目的都巩固沙皇专制统治；\n③ 都推动俄国近代化，促进俄国经济、军事发展。',
          '__SPAN_LEFT__'
        ]
      ]
    }
  },

  // =================== 第3课 美国内战 ===================
  {
    id: 'down-lesson-3-us-civil-war',
    semester: 'down',
    lessonId: 3,
    title: '美国内战',
    type: 'text',
    colorTheme: 'purple',
    text: `根本原因：南方的奴隶制阻碍了北方的资本主义经济发展。\n\n性质：美国内战实质上是美国第二次资产阶级革命。\n\n影响：\n① 美国维护了国家统一；\n② 废除了奴隶制，进一步清除了资本主义发展的障碍，为以后经济的迅速发展创造了条件。\n但黑人依然长期遭到歧视。\n\n《宅地法》和《解放黑人奴隶宣言》调动了农民和黑人奴隶的积极性`
  },

  // =================== 第4课 日本明治维新 ===================
  {
    id: 'down-lesson-4-japan-timeline-diagram',
    semester: 'down',
    lessonId: 4,
    title: '日本古代至幕府时期演进图',
    type: 'formula',
    colorTheme: 'amber',
    codeDiagram: {
      type: 'mermaid',
      title: '日本大化改新至德川幕府演进流程图',
      code: `flowchart LR
    A["646年<br/>大化改新"] --> B["12世纪晚期<br/>镰仓幕府"]
    B --> C["19世纪中期<br/>德川幕府（闭关锁国）"]
    classDef node fill:#fff,color:red,stroke:#333
    class A,B,C node`
    }
  },
  {
    id: 'down-lesson-4-meiji-text',
    semester: 'down',
    lessonId: 4,
    title: '倒幕运动与明治维新主要措施',
    type: 'text',
    colorTheme: 'amber',
    text: `性质：倒幕运动是一场武装推翻封建幕府统治的资产阶级革命。\n\n结果：推翻德川幕府统治，政权交还天皇。\n\n明治维新的主要措施\n政治上：废藩置县，加强中央集权。\n军事上：实行征兵制，建立新式军队。\n经济上：以"殖产兴业"为口号，大力发展资本主义经济。\n社会生活上：提倡"文明开化"，改造日本的教育、文化和生活方式。\n\n废藩置县：地方权力收归中央，加强中央集权\n\n殖产兴业：政府带头搞近代工业，扶植资本主义经济发展（国家先建立国企作为示范，再转让给私企）\n\n文明开化：学习西方的教育、文化和生活方式，改造旧习俗`
  },

  // =================== 第5课 第二次工业革命 ===================
  {
    id: 'down-lesson-5-second-industrial-text',
    semester: 'down',
    lessonId: 5,
    title: '第二次工业革命背景、影响与特点对比',
    type: 'text',
    colorTheme: 'emerald',
    text: `政治前提：资本主义制度在世界范围内确立起来。\n\n①积极：主要资本主义国家发展成为工业强国，部分国家出现垄断组织，自由资本主义向垄断资本主义即帝国主义过渡。\n\n②消极：帝国主义国家对外扩张，对世界产生深远影响。\n\n垄断组织：一种生产关系。\n\n第二次工业革命特点：\n① 科学与技术紧密结合\n② 多个国家同时开始，美德引领\n③ 主要是重工业\n\n与第一次工业革命特点区别：\n① 技术发展未结合（一），结合（二）\n② 英国率先开始\n③ 主要在轻工业`
  },
  {
    id: 'down-lesson-5-industrial-compare-table',
    semester: 'down',
    lessonId: 5,
    title: '第一次工业革命与第二次工业革命对比表',
    type: 'table',
    colorTheme: 'emerald',
    tableData: {
      headers: ['项目', '标志', '产业', '基础', '时代'],
      highlightColumns: [0],
      rows: [
        [
          '第一次工业革命',
          '蒸汽机的改进及应用',
          '纺织业、采煤业为代表',
          '生产经验的积累',
          '蒸汽时代'
        ],
        [
          '第二次工业革命',
          '电力的广泛应用；内燃机的发明和应用',
          '电力、石油、汽车、化工、钢铁等重工业为代表',
          '科学研究与技术革新紧密结合',
          '电气时代'
        ]
      ]
    }
  },

  // =================== 第6课 工业化国家的社会变化 ===================
  {
    id: 'down-lesson-6-social-changes',
    semester: 'down',
    lessonId: 6,
    title: '两次工业革命的影响（社会生活与科学文化）',
    type: 'table',
    colorTheme: 'cyan',
    tableData: {
      headers: ['社会生活', '科学文化'],
      rows: [
        [
          '改善：收入、生活水平提高；城市规模扩大，规划完善，设施完备。\n消极：环境污染；贫富分化加剧。',
          '大众教育发展\n科技文化发展'
        ]
      ]
    }
  },

  // =================== 第7课 近代科学与文化 ===================
  {
    id: 'down-lesson-7-science-culture-table',
    semester: 'down',
    lessonId: 7,
    title: '近代科学与文化成就汇总表',
    type: 'table',
    colorTheme: 'purple',
    tableData: {
      headers: ['背景', '领域', '人物', '时间 + 成就'],
      highlightColumns: [2],
      rows: [
        [
          '文艺复兴运动冲击了封建神学的精神束缚，解放了人们的思想。（九上P73）',
          '自然科学',
          '哥白尼（波兰）',
          '1543年，出版《天体运行论》，提出太阳中心说，否定教会地心论，开启近代科学革命'
        ],
        [
          '近代科学革命的开启（九下P33）；早期殖民掠夺，资本主义经济的发展，英国逐步成为"日不落帝国"（九上P82-84）',
          '自然科学',
          '牛顿（英国）',
          '1687年，出版《自然哲学的数学原理》，提出万有引力定律、光学分析、微积分学，奠定近代科学基础，使物理学成为一门独立学科'
        ],
        [
          '工业革命开展，资本主义国家经济的快速发展，新式交通工具的发明。（九上P109-110，九下P24）',
          '自然科学',
          '达尔文（英国）',
          '1859年，出版《物种起源》，提出生物进化论观点，生物学领域掀起一场伟大革命'
        ],
        [
          '19世纪末，科学家发现有一种铀盐能放射出射线（九下P37）；第二次工业革命带动了电学、光学、化学实验仪器的发展',
          '自然科学',
          '玛丽·居里（居里夫人，波兰裔法国人）',
          '1898年发现钋、镭；1910年提炼出金属态纯镭；世界第一位两度获得诺贝尔奖的人'
        ],
        [
          '19世纪法国资本主义发展，社会矛盾凸显。（九上20课、21课）',
          '文学',
          '巴尔扎克（法国）',
          '19世纪，创作小说集《人间喜剧》，再现法国资本主义发展后的社会图景，揭露金钱社会的罪恶'
        ],
        [
          '俄国农奴制改革前后社会矛盾尖锐，沙皇专制专(制)压迫深重（九下P12-13）',
          '文学',
          '列夫·托尔斯泰（俄国）',
          '19世纪中后期，代表作《战争与和平》《安娜·卡列尼娜》《复活》，列宁称他为"俄国革命的镜子"'
        ],
        [
          '启蒙思想传播，追求自由平等的时代思潮影响音乐创作；法国大革命和拿破仑帝国的建立',
          '艺术',
          '贝多芬（德意志）',
          '19世纪初，代表作《英雄交响曲》，表达对自由、平等、博爱的渴望，失聪后依旧坚持作曲'
        ],
        [
          '19世纪后期工业化时代，艺术思想多元化发展',
          '艺术',
          '梵高（荷兰）',
          '19世纪后期，代表作《向日葵》《夜间的咖啡馆》，画作色彩鲜亮明快，线条独特'
        ]
      ]
    }
  },

  // =================== 第8课 第一次世界大战 ===================
  {
    id: 'down-lesson-8-ww1-conflict-diagram',
    semester: 'down',
    lessonId: 8,
    title: '一战前帝国主义国家矛盾示意图',
    type: 'formula',
    colorTheme: 'rose',
    codeDiagram: {
      type: 'mermaid',
      title: '后起帝国主义与先起帝国主义矛盾图',
      code: `flowchart LR
    A["德、意<br/>后起帝国主义"] <-->|矛盾| B["英法俄<br/>先起帝国主义"]
    classDef node fill:#fff,color:red,stroke:#333
    class A,B node`
    }
  },
  {
    id: 'down-lesson-8-ww1-text',
    semester: 'down',
    lessonId: 8,
    title: '第一次世界大战核心考点',
    type: 'text',
    colorTheme: 'rose',
    text: `一战爆发的根本原因：帝国主义国家之间政治经济发展不平衡。\n\n一战三条战线：\n- 西线（主线）：英法 ↔ 德\n- 东线：德奥 ↔ 俄\n- 南线：奥 ↔ 俄、塞尔维亚\n\n凡尔登战役：\n- 时间：1916年\n- 交战双方：德、法\n- 称号："绞肉机""地狱""屠场"\n- 地位：一战的重要转折点\n\n- 毒气弹 → 近代化学工业\n- 坦克 → 内燃机\n- 第二次工业革命影响 → 为一战提供武器研发的工业基础\n\n特点：规模空前\n\n性质：帝国主义战争（非正义）\n\n影响：\n① 给人类带来巨大灾难\n② 削弱了帝国主义和殖民主义力量，动摇了欧洲的优势地位，进一步促进了殖民地半殖民地国家的民族觉醒`
  },

  // =================== 第9课 一战后国际关系 ===================
  {
    id: 'down-lesson-9-versailles-washington-text',
    semester: 'down',
    lessonId: 9,
    title: '凡尔赛体系、国际联盟与华盛顿体系',
    type: 'text',
    colorTheme: 'amber',
    text: `巴黎和会\n实质：大国分赃\n\n《凡尔赛条约》角度：\n① 领土\n② 军事\n③ 领土\n④ 赔款\n⑤ 殖民地\n\n凡尔赛体系\n① 战胜国分别与其他战败国签订了一系列和约，这些和约与《凡尔赛条约》一起构成了凡尔赛体系。\n② 确立了帝国主义在欧洲、西亚、非洲统治的新秩序。\n\n国际联盟的"全体一致"原则有什么局限性？\n只要有一个国家不通过就决议不成功\n\n华盛顿体系：\n四国条约\n九国公约\n五国海军条约\n中国解决山东悬案条约`
  },
  {
    id: 'down-lesson-9-conferences-table',
    semester: 'down',
    lessonId: 9,
    title: '课堂小结：巴黎和会与华盛顿会议对比表',
    type: 'table',
    colorTheme: 'amber',
    tableData: {
      headers: ['分类', '比较项', '巴黎和会', '华盛顿会议'],
      highlightColumns: [0, 1],
      rows: [
        ['不同点', '议题', '讨论对德和约', '讨论中国问题'],
        ['不同点', '主导国', '英、法、美', '美'],
        ['不同点', '条约', '《凡尔赛条约》等', '《九国公约》 四国、五国'],
        ['不同点', '作用', '调整了列强在欧洲、西亚、非洲的关系', '调整了列强在亚太地区的关系'],
        ['相同点', '性质', '帝国主义重新瓜分世界的分赃会议', '__SPAN_LEFT__'],
        ['相同点', '影响', '① 构成一战后的国际格局：凡尔赛——华盛顿体系\n② 暂时缓和了帝国主义之间矛盾，又埋下了新的祸根。\n③ 都涉及中国问题，侵犯了中国的主权。', '__SPAN_LEFT__']
      ]
    }
  },

  // =================== 第10课 列宁与十月革命 ===================
  {
    id: 'down-lesson-10-october-diagram',
    semester: 'down',
    lessonId: 10,
    title: '俄国十月革命爆发过程示意图',
    type: 'formula',
    colorTheme: 'red',
    codeDiagram: {
      type: 'mermaid',
      title: '俄国十月革命爆发流程示意图',
      code: `flowchart LR
    A["临时政府的反革命行动"] --> B["工农代表政权交给资产阶级临时政府"]
    B --> C["列宁分析形势"]
    C --> D["爆发革命"]
    classDef node fill:#fff,color:red,stroke:#333
    class A,B,C,D node`
    }
  },
  {
    id: 'down-lesson-10-october-text',
    semester: 'down',
    lessonId: 10,
    title: '二月革命、十月革命与苏维埃政权的建立',
    type: 'text',
    colorTheme: 'red',
    text: `背景：沙皇专制统治腐朽，俄国国内社会矛盾长期尖锐\n\n性质：资产阶级民主革命\n\n定为资产阶级性质原因：推翻了沙皇封建专制\n\n直接原因：一战进一步激化俄国国内矛盾\n\n10月革命性质：社会主义革命\n\n（理论→现实）性质：\n\n地位：世界现代史的开端\n\n影响：\n①推动了国际无产阶级革命运动\n②鼓舞了殖民地半殖民地人民的解放斗争\n\n性质对比：\n二月革命性质：资产阶级民主革命\n十月革命性质：无产阶级社会主义革命\n\n苏维埃政权的建立\n1. 政权诞生：全俄工兵代表苏维埃第二次代表大会（1917.11.7 斯莫尔尼宫）\n2. 内容：全部政权一律转归当地工兵代表苏维埃；通过《和平法令》、《土地法令》\n3. 巩固措施：建立新政权，组建红军；建立社会主义公有制；废除一切不平等条约，退出一战；三年的国内战争\n4. 意义：人类历史上第一个社会主义国家；推动无产阶级革命运动；鼓舞殖民地半殖民地民族解放斗争。给中国革命送来马克思主义列宁主义。`
  }
];
