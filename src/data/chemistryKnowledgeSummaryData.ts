export type ChemistrySemester = 'up' | 'down';

export type ChemistryKnowledgeCategoryType = 'major' | 'text' | 'table' | 'diagram';

export interface ChemistryLesson {
  id: number;
  semester: ChemistrySemester;
  lessonNum: string;
  title: string;
  unit: string;
  page?: number;
}

export interface ChemistryKnowledgeTable {
  headers: string[];
  rows: string[][];
  highlightColumns?: number[];
  note?: string;
}

export interface ChemistryKnowledgeDiagram {
  type: 'mermaid';
  title: string;
  code: string;
}

export interface ChemistryKnowledgeItem {
  id: string;
  semester: ChemistrySemester;
  lessonId: number;
  title: string;
  type: ChemistryKnowledgeCategoryType;
  colorTheme: 'purple' | 'blue' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'red';
  text?: string;
  tableData?: ChemistryKnowledgeTable;
  codeDiagram?: ChemistryKnowledgeDiagram;
}

// 人教版九年级化学上册完整教材目录（绪论 + 第一至第七单元）
export const CHEMISTRY_UP_LESSONS: ChemistryLesson[] = [
  { id: 1, semester: 'up', unit: '绪论', lessonNum: '绪论', title: '化学使世界变得更加绚丽多彩', page: 1 },

  { id: 2, semester: 'up', unit: '第一单元 走进化学世界', lessonNum: '课题1', title: '物质的变化和性质', page: 8 },
  { id: 3, semester: 'up', unit: '第一单元 走进化学世界', lessonNum: '课题2', title: '化学实验与科学探究', page: 14 },
  { id: 4, semester: 'up', unit: '第一单元 走进化学世界', lessonNum: '整理与提升', title: '第一单元 整理与提升', page: 26 },
  { id: 5, semester: 'up', unit: '第一单元 走进化学世界', lessonNum: '复习与提高', title: '第一单元 复习与提高', page: 27 },

  { id: 6, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '课题1', title: '我们周围的空气', page: 30 },
  { id: 7, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '课题2', title: '氧气', page: 38 },
  { id: 8, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '课题3', title: '制取氧气', page: 43 },
  { id: 9, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '整理与提升', title: '第二单元 整理与提升', page: 50 },
  { id: 10, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '复习与提高', title: '第二单元 复习与提高', page: 50 },
  { id: 11, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '实验活动1', title: '氧气的实验室制取与性质', page: 52 },
  { id: 12, semester: 'up', unit: '第二单元 空气和氧气', lessonNum: '跨学科实践1', title: '微型空气质量“检测站”的组装与使用', page: 54 },

  { id: 13, semester: 'up', unit: '第三单元 物质构成的奥秘', lessonNum: '课题1', title: '分子和原子', page: 56 },
  { id: 14, semester: 'up', unit: '第三单元 物质构成的奥秘', lessonNum: '课题2', title: '原子结构', page: 65 },
  { id: 15, semester: 'up', unit: '第三单元 物质构成的奥秘', lessonNum: '课题3', title: '元素', page: 72 },
  { id: 16, semester: 'up', unit: '第三单元 物质构成的奥秘', lessonNum: '整理与提升', title: '第三单元 整理与提升', page: 78 },
  { id: 17, semester: 'up', unit: '第三单元 物质构成的奥秘', lessonNum: '复习与提高', title: '第三单元 复习与提高', page: 79 },
  { id: 18, semester: 'up', unit: '第三单元 物质构成的奥秘', lessonNum: '跨学科实践2', title: '制作模型并展示科学家探索物质组成与结构的历程', page: 80 },

  { id: 19, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '课题1', title: '水资源及其利用', page: 82 },
  { id: 20, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '课题2', title: '水的组成', page: 91 },
  { id: 21, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '课题3', title: '物质组成的表示', page: 96 },
  { id: 22, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '整理与提升', title: '第四单元 整理与提升', page: 104 },
  { id: 23, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '复习与提高', title: '第四单元 复习与提高', page: 105 },
  { id: 24, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '实验活动2', title: '水的组成及变化的探究', page: 107 },
  { id: 25, semester: 'up', unit: '第四单元 自然界的水', lessonNum: '跨学科实践3', title: '水质检测及自制净水器', page: 108 },

  { id: 26, semester: 'up', unit: '第五单元 化学反应的定量关系', lessonNum: '课题1', title: '质量守恒定律', page: 110 },
  { id: 27, semester: 'up', unit: '第五单元 化学反应的定量关系', lessonNum: '课题2', title: '化学方程式', page: 117 },
  { id: 28, semester: 'up', unit: '第五单元 化学反应的定量关系', lessonNum: '整理与提升', title: '第五单元 整理与提升', page: 123 },
  { id: 29, semester: 'up', unit: '第五单元 化学反应的定量关系', lessonNum: '复习与提高', title: '第五单元 复习与提高', page: 124 },
  { id: 30, semester: 'up', unit: '第五单元 化学反应的定量关系', lessonNum: '跨学科实践4', title: '基于特定需求设计和制作简易供氧器', page: 126 },

  { id: 31, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '课题1', title: '碳单质的多样性', page: 128 },
  { id: 32, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '课题2', title: '碳的氧化物', page: 136 },
  { id: 33, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '课题3', title: '二氧化碳的实验室制取', page: 145 },
  { id: 34, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '整理与提升', title: '第六单元 整理与提升', page: 151 },
  { id: 35, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '复习与提高', title: '第六单元 复习与提高', page: 152 },
  { id: 36, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '实验活动3', title: '二氧化碳的实验室制取与性质', page: 154 },
  { id: 37, semester: 'up', unit: '第六单元 碳和碳的氧化物', lessonNum: '跨学科实践5', title: '基于碳中和理念设计低碳行动方案', page: 156 },

  { id: 38, semester: 'up', unit: '第七单元 能源的合理利用与开发', lessonNum: '课题1', title: '燃料的燃烧', page: 158 },
  { id: 39, semester: 'up', unit: '第七单元 能源的合理利用与开发', lessonNum: '课题2', title: '化石能源的合理利用', page: 169 },
  { id: 40, semester: 'up', unit: '第七单元 能源的合理利用与开发', lessonNum: '整理与提升', title: '第七单元 整理与提升', page: 178 },
  { id: 41, semester: 'up', unit: '第七单元 能源的合理利用与开发', lessonNum: '复习与提高', title: '第七单元 复习与提高', page: 179 },
  { id: 42, semester: 'up', unit: '第七单元 能源的合理利用与开发', lessonNum: '实验活动4', title: '燃烧条件的探究', page: 181 },
  { id: 43, semester: 'up', unit: '第七单元 能源的合理利用与开发', lessonNum: '跨学科实践6', title: '调查家用燃料的变迁与合理使用', page: 182 },
];

// 九年级下册目录预留结构（第八至第十一单元，后续可直接补充知识点）
export const CHEMISTRY_DOWN_LESSONS: ChemistryLesson[] = [
  { id: 101, semester: 'down', unit: '第八单元 金属和金属材料', lessonNum: '课题1', title: '金属材料' },
  { id: 102, semester: 'down', unit: '第八单元 金属和金属材料', lessonNum: '课题2', title: '金属的化学性质' },
  { id: 103, semester: 'down', unit: '第八单元 金属和金属材料', lessonNum: '课题3', title: '金属资源的利用和保护' },
  { id: 104, semester: 'down', unit: '第九单元 溶液', lessonNum: '课题1', title: '溶液及其应用' },
  { id: 105, semester: 'down', unit: '第九单元 溶液', lessonNum: '课题2', title: '溶解度' },
  { id: 106, semester: 'down', unit: '第九单元 溶液', lessonNum: '课题3', title: '溶质的质量分数' },
  { id: 107, semester: 'down', unit: '第十单元 常见的酸、碱、盐', lessonNum: '课题1', title: '溶液的酸碱性' },
  { id: 108, semester: 'down', unit: '第十单元 常见的酸、碱、盐', lessonNum: '课题2', title: '常见的酸和碱' },
  { id: 109, semester: 'down', unit: '第十单元 常见的酸、碱、盐', lessonNum: '课题3', title: '常见的盐' },
  { id: 110, semester: 'down', unit: '第十一单元 化学与社会', lessonNum: '课题1', title: '化学与人体健康' },
  { id: 111, semester: 'down', unit: '第十一单元 化学与社会', lessonNum: '课题2', title: '化学与可持续发展' },
];

export function getChemistryLessonsBySemester(semester: ChemistrySemester): ChemistryLesson[] {
  return semester === 'down' ? CHEMISTRY_DOWN_LESSONS : CHEMISTRY_UP_LESSONS;
}

export const INITIAL_CHEMISTRY_KNOWLEDGE_DATA: ChemistryKnowledgeItem[] = [
  // ================= 第一单元 课题1 物质的变化和性质（lessonId: 2） =================
  {
    id: 'chem-u1-1-properties',
    semester: 'up',
    lessonId: 2,
    title: '物质的化学性质与物理性质',
    type: 'text',
    colorTheme: 'purple',
    text: `化学性质：可燃性、稳定性、活泼性、腐蚀性、毒性、酸碱性、氧化性、还原性
物理性质：颜色、气味、硬度、熔点、沸点、密度、导电、导热、延展、挥发、溶解`
  },

  // ================= 第一单元 课题2 化学实验与科学探究（lessonId: 3） =================
  {
    id: 'chem-u1-2-experiment-specs',
    semester: 'up',
    lessonId: 3,
    title: '基础化学实验操作与仪器洗涤规范',
    type: 'text',
    colorTheme: 'blue',
    text: `酒精灯中酒精含量：1/4 ～ 2/3（不能少于 1/4，也不宜超过 2/3）
试管加热规范：
1. 试管外壁应该干燥，试管中液体的体积不应超过试管容积的 1/3；
2. 用试管夹夹持试管时，应从试管底部套上、取下；
3. 加热时，应先使试管底部均匀受热，然后用酒精灯的外焰固定加热。
玻璃仪器洗涤标准：洗过的玻璃仪器内壁附着的水既不聚成水滴，也不成股流下时，表明仪器已洗干净。`
  },

  // ================= 第二单元 课题1 我们周围的空气（lessonId: 6） =================
  {
    id: 'chem-u2-1-red-phosphorus-error',
    semester: 'up',
    lessonId: 6,
    title: '红磷燃烧测定空气中氧气含量：实验误差深度分析',
    type: 'major',
    colorTheme: 'amber',
    tableData: {
      headers: ['误差情况', '常见操作原因', '瓶内压强变化与结果影响'],
      rows: [
        [
          '测定结果 < 1/5',
          '① 红磷量不足\n② 未冷却至室温就打开弹簧夹\n③ 装置气密性不好（漏气）',
          '氧气未耗尽 / 瓶内余温气压偏高 / 冷却期外界空气持续倒灌，导致进水偏少'
        ],
        [
          '测定结果 > 1/5',
          '① 燃烧匙伸入瓶内速度过慢\n② 止水夹未夹紧乳胶管',
          '反应放热时瓶内原有空气受热逸出，冷却后瓶内负压更大，进水偏多'
        ]
      ],
      highlightColumns: [0]
    }
  },

  // ================= 第二单元 课题3 制取氧气（lessonId: 8） =================
  {
    id: 'chem-u2-3-mno2-catalyst',
    semester: 'up',
    lessonId: 8,
    title: '二氧化锰（催化剂）的核心特征与作用',
    type: 'text',
    colorTheme: 'cyan',
    text: `核心特征：二氧化锰的质量和化学性质在实验（化学反应）前后均保持不变。
功能定位：二氧化锰只作为催化剂使用，只能加快化学反应速率，不会增加最终生成氧气的质量。`
  },

  // ================= 第四单元 课题3 物质组成的表示（lessonId: 21） =================
  {
    id: 'chem-u4-3-element-mass-fraction',
    semester: 'up',
    lessonId: 21,
    title: '化合物中某元素质量分数的计算公式',
    type: 'text',
    colorTheme: 'purple',
    text: `计算公式：某元素的质量分数 = (某原子的相对原子质量 × 原子个数) ÷ 化合物的相对分子质量 × 100%`
  },

  // ================= 第五单元 课题1 质量守恒定律（lessonId: 26） =================
  {
    id: 'chem-u5-1-na2co3-hcl',
    semester: 'up',
    lessonId: 26,
    title: '质量守恒定律实验：盐酸与碳酸钠反应要点',
    type: 'text',
    colorTheme: 'emerald',
    text: `小气球的作用：缓冲瓶内气压，防止由于气体产生及受热膨胀冲出橡胶塞。
盐酸与碳酸钠反应的现象：产生大量无色气体，白色粉末逐渐减少（溶解）。
天平变化情况：在敞口容器中进行时，由于生成的二氧化碳气体逸散到空气中，托盘天平不平衡，指针向右偏转。`
  },
  {
    id: 'chem-u5-1-reaction-essence-diagram',
    semester: 'up',
    lessonId: 26,
    title: '化学反应的微观实质图解',
    type: 'diagram',
    colorTheme: 'purple',
    text: `化学变化的微观实质：反应物分子分裂成原子，原子重新组合成生成物新分子，大量新分子聚集成新物质。`,
    codeDiagram: {
      type: 'mermaid',
      title: '化学反应微观实质流程图',
      code: `flowchart LR
  M1["分子（反应物）"] -->|"分裂"| A["原子（种类·数目·质量不变）"]
  A -->|"重新组合"| M2["形成新分子（生成物）"]
  M2 -->|"聚集"| S["新物质"]`
    }
  },
  {
    id: 'chem-u5-1-invariant-rules',
    semester: 'up',
    lessonId: 26,
    title: '化学反应前后“不变、变、可能变”规律汇总',
    type: 'major',
    colorTheme: 'purple',
    tableData: {
      headers: ['变化分类', '宏观角度', '微观角度'],
      rows: [
        ['一定不变（6个）', '① 物质总质量\n② 元素种类\n③ 元素质量', '④ 原子种类\n⑤ 原子数目\n⑥ 原子质量'],
        ['一定改变（2个）', '① 物质的种类', '② 分子的种类'],
        ['可能改变', '元素的化合价', '分子的数目']
      ],
      highlightColumns: [0]
    }
  },

  // ================= 第六单元 课题1 碳单质的多样性（lessonId: 31） =================
  {
    id: 'chem-u6-1-redox-table',
    semester: 'up',
    lessonId: 31,
    title: '氧化反应与还原反应概念对照及木炭还原氧化铜示例',
    type: 'table',
    colorTheme: 'rose',
    tableData: {
      headers: ['对应关系 / 物质', '核心概念定义', '实例（2CuO + C —高温→ 2Cu + CO₂↑）中的归属'],
      rows: [
        ['氧化反应', '物质得氧的反应', 'C 发生氧化反应（C → CO₂，得氧）'],
        ['还原反应', '物质失氧的反应', 'CuO 发生还原反应（CuO → Cu，失氧）'],
        ['氧化剂', '为其他物质提供氧（本身失去氧），具有氧化性', 'CuO 是氧化剂（使 C 得氧，本身被还原）'],
        ['还原剂', '夺取其他物质中的氧（本身得到氧），具有还原性', 'C 是还原剂（使 CuO 失氧，本身被氧化）']
      ],
      highlightColumns: [0]
    }
  },

  // ================= 第六单元 课题2 碳的氧化物（lessonId: 32） =================
  {
    id: 'chem-u6-2-co2-co-identify-purify',
    semester: 'up',
    lessonId: 32,
    title: 'CO₂ 与 CO 的鉴别与除杂方法',
    type: 'text',
    colorTheme: 'blue',
    text: `一、鉴别 CO₂ 与 CO 的常用试剂（或方法）：
1. 燃着的木条（CO 可燃并产生蓝色火焰；CO₂ 使燃着木条熄灭）；
2. 澄清石灰水（CO₂ 使澄清石灰水变浑浊；CO 无明显现象）；
3. 紫色石蕊溶液（CO₂ 使紫色石蕊溶液变红；CO 无明显现象）；
4. 灼热的氧化铜（CO 使黑色氧化铜变红；CO₂ 无明显现象）。
二、气体除杂方案：
1. 除去混在 CO₂ 中的 CO：将混合气体通过灼热的氧化铜（CO + CuO —△→ Cu + CO₂）；
2. 除去混在 CO 中的 CO₂：将混合气体通过澄清石灰水（或足量氢氧化钠溶液）吸收，或通过灼热的木炭（CO₂ + C —高温→ 2CO）。`
  },

  // ================= 第六单元 课题3 二氧化碳的实验室制取（lessonId: 33） =================
  {
    id: 'chem-u6-3-co2-prep-rules',
    semester: 'up',
    lessonId: 33,
    title: '实验室制取二氧化碳：药品选择与装置操作要点',
    type: 'major',
    colorTheme: 'emerald',
    text: `药品选择排除原因（正确药品：大理石或石灰石与稀盐酸）：
1. 不选稀硫酸：CaCO₃ + H₂SO₄ = CaSO₄ + H₂O + CO₂↑，反应生成的硫酸钙（CaSO₄）微溶于水，会覆盖在石灰石表面，阻碍石灰石与稀硫酸继续接触，影响反应继续进行；
2. 不选浓盐酸：浓盐酸具有强挥发性，会挥发出氯化氢（HCl）气体混入产物中，导致制得的 CO₂ 气体不纯。
装置操作关键要点：
1. 检查气密性：关闭弹簧夹，向长颈漏斗中倒水至形成液封；继续加水，若长颈漏斗中出现一段稳定的水柱，证明装置气密性良好；
2. 导气管与长颈漏斗位置要求：出气导管只需稍微露出橡胶塞即可；长颈漏斗下端必须伸入液面以下（瓶底附近），形成液封，防止生成的气体从长颈漏斗中逸出；
3. 验满方法：将燃着的小木条放在集气瓶瓶口，若木条熄灭，说明二氧化碳已收集满。`
  },
  {
    id: 'chem-u6-3-funnel-compare-table',
    semester: 'up',
    lessonId: 33,
    title: '制取二氧化碳常见加液仪器对比（长颈漏斗 vs 分液漏斗）',
    type: 'table',
    colorTheme: 'cyan',
    tableData: {
      headers: ['对比仪器', '主要优点与作用', '使用注意事项'],
      rows: [
        ['长颈漏斗', '便于随时添加液体药品', '下端管口必须伸入液面以下形成液封，防止气体逸出'],
        ['分液漏斗', '既能添加液体，又可通过活塞控制液体滴加速率，从而便于控制反应速率', '不需要伸入液面以下形成液封，关闭活塞即可保持气密']
      ],
      highlightColumns: [0]
    }
  }
];
