export type KnowledgeCategoryType = 'text' | 'table' | 'formula' | 'major';

export interface HistoryLesson {
  id: number; // 1 to 22
  lessonNum: string; // '第1课'
  title: string;
  timeRange: string;
}

export const WORLD_HISTORY_LESSONS: HistoryLesson[] = [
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
  lessonId: number; // 关联 1-22 课
  title: string;
  type: KnowledgeCategoryType; // 'text' (文字) | 'table' (表格) | 'formula' (公式/图表)
  colorTheme: 'red' | 'blue' | 'emerald' | 'amber' | 'purple' | 'rose' | 'cyan';
  tableData?: HistoryTableData;
  text?: string; // 完整文本，直接一大条放在上面
  codeDiagram?: CodeDiagramData; // 速记公式/图表代码（平滑曲线可视化）
  images?: string[];
}

export const INITIAL_KNOWLEDGE_SUMMARY_DATA: HistoryKnowledgeItem[] = [
  // =================== 第1课 从原始社会到奴隶社会 ===================
  {
    id: 'lesson-1-civilization-text',
    lessonId: 1,
    title: '人类文明多样性与中华文明特征',
    type: 'text',
    colorTheme: 'blue',
    text: '中华文明具有多元一体的特点，人类文明具有多元性的特点'
  },
  {
    id: 'lesson-1-civilization-table',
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
    lessonId: 4,
    title: '佛教产生的原因',
    type: 'text',
    colorTheme: 'amber',
    text: `佛教产生的原因：\n① 当时古印度战乱，民众有精神需求。\n② 婆罗门贵族垄断权力，刹帝利、吠舍反对。\n③ 释迦牟尼创立佛教基础思想。`
  },

  // =================== 第5课 古代希腊 ===================
  {
    id: 'lesson-5-democracy-text',
    lessonId: 5,
    title: '雅典民主特点与政体演进',
    type: 'text',
    colorTheme: 'purple',
    text: `雅典民主特点：\n* 直接民主，抽签轮番而治：没文化也可决策。\n* 少数人的民主：仅指成年男性公民，占总人口小部分。\n* 过于泛滥的民主。\n\n贵族 → 独裁（君主）\n└─ 都为奴隶制`
  },
  {
    id: 'lesson-5-culture-table',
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
    lessonId: 6,
    title: '罗马帝国君主专制标志',
    type: 'text',
    colorTheme: 'rose',
    text: '罗马帝国变为君主专制的标志：屋大维创立元首制。'
  },

  // =================== 第7课 法兰克王国和西欧封建制度 ===================
  {
    id: 'lesson-7-feudalism-text',
    lessonId: 7,
    title: '西欧封建社会核心结构与关系纽带',
    type: 'text',
    colorTheme: 'emerald',
    text: `封君封臣（贵族） + 庄园农奴（下层）（经济） = 西欧封建社会\n\n封君与封臣（契约关系）\n领主与农奴（剥削关系）`
  },
  {
    id: 'lesson-7-church-king-diagram',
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
    lessonId: 9,
    title: '拜占庭帝国与罗马民法大全',
    type: 'text',
    colorTheme: 'purple',
    text: `395年罗马帝国分裂为东西罗马帝国。东罗马开国帝王查士丁尼\n\n1453年拜占庭帝国被奥斯曼帝国灭亡，是欧洲结束中世纪的标志\n\n法学汇纂，法理概要，新法典，查士丁尼法典，统称为罗马民法大全。仍然承认奴隶制，奠定了欧洲民法基础`
  },

  // =================== 第10课 封建时代的日本 ===================
  {
    id: 'lesson-10-japan',
    lessonId: 10,
    title: '日本大化改新',
    type: 'text',
    colorTheme: 'red',
    text: `646年，日本大化改新，使日本从奴隶社会转变为封建社会。\n\n大化改新原因：\n一，内部矛盾尖锐，社会动荡。\n二，外部唐朝中国先进制度不断影响日本，推动日本改革。`
  },

  // =================== 第12课 中古时期的非洲和美洲 ===================
  {
    id: 'lesson-12-africa',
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
    lessonId: 13,
    title: '手工工场与文艺复兴运动时空扩展',
    type: 'text',
    colorTheme: 'emerald',
    text: `生产规模扩大，形成分工，形成手工工厂，转变为工厂制度\n\n文艺复兴运动开始，意大利14世纪。文艺复兴运动扩展西欧15~16世纪。文艺复兴运动扩展将教会思想转变为封建理论，将复兴转变为扩展，将个人转变为社会`
  },
  {
    id: 'lesson-13-farm-diagram',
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
    lessonId: 15,
    title: '早期殖民掠夺核心目的',
    type: 'text',
    colorTheme: 'amber',
    text: '早期殖民掠夺核心目的：获得原始资本。时间16世纪至18世纪中期（工业革命前）。'
  },

  // =================== 第16课 英国资产阶级革命 ===================
  {
    id: 'lesson-16-british-text',
    lessonId: 16,
    title: '英国革命特点与君主立宪制',
    type: 'text',
    colorTheme: 'red',
    text: `注意：只能说英国，为较早爆发资产阶级革命的国家。第一个爆发资产阶级革命的国家为：荷兰\n\n英国内战特点：长期性，曲折性，妥协性，不彻底（仍有国王）\n\n光荣革命：\n性质：没有流血的革命\n结果：议会（民主）确立威廉与玛丽两个人同时为王（仍有国王）\n\n1689年，英国议会通过《权利法案》之后，议会通过法律不断削弱王权，逐渐形成君主立宪制：国王受法律控制（统而不治）`
  },
  {
    id: 'lesson-16-parliament-diagram',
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
    lessonId: 17,
    title: '《独立宣言》与1787年宪法',
    type: 'text',
    colorTheme: 'blue',
    text: `1776年7月4日，会议通过《独立宣言》，建立美国。局限性：没有废除奴隶制，没有给予广大黑人与印第安人基本权利。\n\n1787年制定美国宪法规定美国是一个联邦制共和国。依据分权与制衡原则（三权分立），总统拥有行政权，国会拥有立法权，最高法院拥有司法权。\n\n美国1787年宪法是世界上第一部资产阶级成文宪法。局限性：允许奴隶制存在不承认妇女，黑人和印第安人的基本权利。`
  },
  {
    id: 'lesson-17-tea-war-diagram',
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
    lessonId: 18,
    title: '法国大革命与拿破仑帝国',
    type: 'text',
    colorTheme: 'purple',
    text: `法国旧制度：三级制度（1：教士，2：贵族，3：资产阶级，农民，市民）\n\n法国大革命时间1789年至1794年\n\n7月14日，巴黎民众攻占巴士底狱，法国大革命爆发标志。最终通过《人权宣言》\n\n1791年，法国议会制定宪法，废除了旧制度（封建制度/三级制度）。局限性：没有完全贯彻《人权宣言》中人人平等的基本原则，公民权利依然不平等。\n\n拿破仑帝国国家性质：资产阶级军事帝国（不是封建帝国，理由：1.颁布拿破仑法典，规定公民一律平等。2.维护资产阶级利益。3.没有等级制度）。\n\n拿破仑对外战争影响：沉重打击欧洲封建势力，传播法国大革命思想，当地人民遭到压榨与掠夺。`
  },

  // =================== 第19课 第一次工业革命 ===================
  {
    id: 'lesson-19-industrial-revolution',
    lessonId: 19,
    title: '第一次工业革命',
    type: 'text',
    colorTheme: 'emerald',
    text: `第一次工业革命时间：18世纪中期至19世纪中期\n\n工业革命开始标志：珍妮纺纱机的发明，工业革命标志：瓦特蒸汽机的改进\n\n工业革命特点：\n1. 技术发明来源于工匠的实践经验。\n2. 英国率先开始。\n3. 主要在轻工业部门\n\n第一次工业革命原因：\n生产力有限，推动提高生产效率。\n\n第一次工业革命结果：\n1. 手工工场被工厂制度替代\n\n19世纪中期，英国首个完成工业革命，成为第一个工业国家。\n影响：\n1. 改变世界格局（农业文明到工业文明）。\n2. 改变社会结构，分化为：工业资产阶级与工业无产阶级。`
  }
];
