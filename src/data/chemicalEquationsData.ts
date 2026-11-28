// 九年级初中化学核心化学式与方程式数据
// 严格按照用户提供的文本 100% 完全一致录入

export interface ApparatusRole {
  name: string;
  role: string;
}

export interface ChemicalEquationItem {
  id: string;
  semester: '九上' | '九下';
  title: string;
  // 未配平（符号表达式）
  unbalanced: {
    left: string;
    right: string;
    condition?: string;
    subCondition?: string; // 催化剂等第二条件如 MnO₂
    fullText: string;
  };
  // 配平（化学方程式）
  balanced: {
    left: string;
    right: string;
    condition?: string;
    subCondition?: string;
    fullText: string;
  };
  // 实验现象
  phenomenon: string;
  // 实验仪器及作用
  apparatus?: ApparatusRole[];
  // 反应类型提示（化合反应、分解反应、置换反应、复分解反应等）
  category?: string;
}

export const CHEMICAL_EQUATIONS: ChemicalEquationItem[] = [
  // ==========================================
  // 九年级上册
  // ==========================================
  {
    id: '9u-01',
    semester: '九上',
    title: '红磷在空气中燃烧（测定空气中氧气含量）',
    unbalanced: {
      left: 'P + O₂',
      right: 'P₂O₅',
      condition: '点燃',
      fullText: 'P + O₂ → P₂O₅'
    },
    balanced: {
      left: '4P + 5O₂',
      right: '2P₂O₅',
      condition: '点燃',
      fullText: '4P + 5O₂ = 2P₂O₅'
    },
    phenomenon: '产生大量白烟，放热；冷却后打开止水夹，烧杯中的水倒吸进入集气瓶，约占瓶内空气体积的1/5。',
    apparatus: [
      { name: '集气瓶', role: '盛空气、作反应容器' },
      { name: '燃烧匙', role: '盛放红磷' },
      { name: '导气管', role: '连接集气瓶与烧杯、导水' },
      { name: '止水夹', role: '控制导气管开关，便于水倒吸' },
      { name: '烧杯', role: '盛水，观察倒吸体积' },
      { name: '酒精灯', role: '点燃红磷' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-02',
    semester: '九上',
    title: '木炭在氧气中燃烧',
    unbalanced: {
      left: 'C + O₂',
      right: 'CO₂',
      condition: '点燃',
      fullText: 'C + O₂ → CO₂'
    },
    balanced: {
      left: 'C + O₂',
      right: 'CO₂',
      condition: '点燃',
      fullText: 'C + O₂ = CO₂'
    },
    phenomenon: '发出白光，放热，生成能使澄清石灰水变浑浊的气体。',
    apparatus: [
      { name: '燃烧匙', role: '盛放木炭' },
      { name: '集气瓶', role: '盛氧气、观察燃烧现象' },
      { name: '酒精灯', role: '引燃木炭' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-03',
    semester: '九上',
    title: '硫在氧气中燃烧',
    unbalanced: {
      left: 'S + O₂',
      right: 'SO₂',
      condition: '点燃',
      fullText: 'S + O₂ → SO₂'
    },
    balanced: {
      left: 'S + O₂',
      right: 'SO₂',
      condition: '点燃',
      fullText: 'S + O₂ = SO₂'
    },
    phenomenon: '空气中淡蓝色火焰，纯氧中蓝紫色火焰，放热，生成有刺激性气味的气体。',
    apparatus: [
      { name: '燃烧匙', role: '盛放硫' },
      { name: '集气瓶', role: '盛氧气、观察燃烧现象' },
      { name: '酒精灯', role: '引燃硫' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-04',
    semester: '九上',
    title: '铁丝在氧气中燃烧',
    unbalanced: {
      left: 'Fe + O₂',
      right: 'Fe₃O₄',
      condition: '点燃',
      fullText: 'Fe + O₂ → Fe₃O₄'
    },
    balanced: {
      left: '3Fe + 2O₂',
      right: 'Fe₃O₄',
      condition: '点燃',
      fullText: '3Fe + 2O₂ = Fe₃O₄'
    },
    phenomenon: '剧烈燃烧，火星四射，放热，生成黑色固体。',
    apparatus: [
      { name: '集气瓶', role: '盛氧气，瓶底留水防止炸裂' },
      { name: '坩埚钳', role: '夹持铁丝' },
      { name: '酒精灯', role: '引燃铁丝' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-05',
    semester: '九上',
    title: '加热高锰酸钾制氧气',
    unbalanced: {
      left: 'KMnO₄',
      right: 'K₂MnO₄ + MnO₂ + O₂',
      condition: '△',
      fullText: 'KMnO₄ → K₂MnO₄ + MnO₂ + O₂'
    },
    balanced: {
      left: '2KMnO₄',
      right: 'K₂MnO₄ + MnO₂ + O₂↑',
      condition: '△',
      fullText: '2KMnO₄ = K₂MnO₄ + MnO₂ + O₂↑'
    },
    phenomenon: '紫黑色固体逐渐减少、变暗，有气泡产生；气体能使带火星木条复燃。',
    apparatus: [
      { name: '大试管', role: '反应容器' },
      { name: '导管', role: '导出氧气' },
      { name: '铁架台', role: '固定试管' },
      { name: '酒精灯', role: '加热' },
      { name: '水槽', role: '排水集气' },
      { name: '集气瓶', role: '收集氧气' },
      { name: '棉花', role: '防止高锰酸钾粉末进入导管' }
    ],
    category: '分解反应'
  },
  {
    id: '9u-06',
    semester: '九上',
    title: '过氧化氢分解制氧气',
    unbalanced: {
      left: 'H₂O₂',
      right: 'H₂O + O₂',
      condition: 'MnO₂',
      fullText: 'H₂O₂ → H₂O + O₂'
    },
    balanced: {
      left: '2H₂O₂',
      right: '2H₂O + O₂↑',
      condition: 'MnO₂',
      fullText: '2H₂O₂ = 2H₂O + O₂↑'
    },
    phenomenon: '产生大量气泡，能使带火星木条复燃。',
    apparatus: [
      { name: '锥形瓶', role: '反应容器' },
      { name: '长颈漏斗', role: '加入过氧化氢溶液' },
      { name: '导管', role: '导出氧气' },
      { name: '集气瓶', role: '收集氧气' },
      { name: '水槽', role: '排水集气' }
    ],
    category: '分解反应'
  },
  {
    id: '9u-07',
    semester: '九上',
    title: '加热氯酸钾制氧气',
    unbalanced: {
      left: 'KClO₃',
      right: 'KCl + O₂',
      condition: 'MnO₂',
      subCondition: '△',
      fullText: 'KClO₃ → KCl + O₂'
    },
    balanced: {
      left: '2KClO₃',
      right: '2KCl + 3O₂↑',
      condition: 'MnO₂',
      subCondition: '△',
      fullText: '2KClO₃ = 2KCl + 3O₂↑'
    },
    phenomenon: '产生能使带火星木条复燃的气体。',
    category: '分解反应'
  },
  {
    id: '9u-08',
    semester: '九上',
    title: '电解水',
    unbalanced: {
      left: 'H₂O',
      right: 'H₂ + O₂',
      condition: '通电',
      fullText: 'H₂O → H₂ + O₂'
    },
    balanced: {
      left: '2H₂O',
      right: '2H₂↑ + O₂↑',
      condition: '通电',
      fullText: '2H₂O = 2H₂↑ + O₂↑'
    },
    phenomenon: '两极产生气泡，正极气体使带火星木条复燃，负极气体能燃烧；正负极体积比约1∶2。',
    apparatus: [
      { name: '水电解器', role: '电解水并收集氢气、氧气' },
      { name: '直流电源', role: '提供直流电' },
      { name: '试管', role: '收集生成的气体' }
    ],
    category: '分解反应'
  },
  {
    id: '9u-09',
    semester: '九上',
    title: '氢气在空气中燃烧',
    unbalanced: {
      left: 'H₂ + O₂',
      right: 'H₂O',
      condition: '点燃',
      fullText: 'H₂ + O₂ → H₂O'
    },
    balanced: {
      left: '2H₂ + O₂',
      right: '2H₂O',
      condition: '点燃',
      fullText: '2H₂ + O₂ = 2H₂O'
    },
    phenomenon: '淡蓝色火焰，放热，干冷烧杯内壁出现水雾。',
    apparatus: [
      { name: '氢气发生装置', role: '制取并提供氢气' },
      { name: '尖嘴玻璃管', role: '形成可燃气体火焰' },
      { name: '干冷烧杯', role: '检验生成的水' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-10',
    semester: '九上',
    title: '铁与硫酸铜溶液反应',
    unbalanced: {
      left: 'Fe + CuSO₄',
      right: 'FeSO₄ + Cu',
      fullText: 'Fe + CuSO₄ → FeSO₄ + Cu'
    },
    balanced: {
      left: 'Fe + CuSO₄',
      right: 'FeSO₄ + Cu',
      fullText: 'Fe + CuSO₄ = FeSO₄ + Cu'
    },
    phenomenon: '铁钉表面覆盖一层红色固体，溶液由蓝色逐渐变为浅绿色。',
    category: '置换反应'
  },
  {
    id: '9u-11',
    semester: '九上',
    title: '木炭还原氧化铜',
    unbalanced: {
      left: 'C + CuO',
      right: 'Cu + CO₂',
      condition: '高温',
      fullText: 'C + CuO → Cu + CO₂'
    },
    balanced: {
      left: 'C + 2CuO',
      right: '2Cu + CO₂↑',
      condition: '高温',
      fullText: 'C + 2CuO = 2Cu + CO₂↑'
    },
    phenomenon: '黑色固体变红，生成能使澄清石灰水变浑浊的气体。',
    apparatus: [
      { name: '硬质试管', role: '反应容器' },
      { name: '导管', role: '导出生成气体' },
      { name: '铁架台', role: '固定试管' },
      { name: '酒精灯（或酒精喷灯）', role: '加热' },
      { name: '试管/烧杯', role: '盛澄清石灰水，检验二氧化碳' }
    ],
    category: '置换反应 / 氧化还原'
  },
  {
    id: '9u-12',
    semester: '九上',
    title: '二氧化碳与水反应',
    unbalanced: {
      left: 'CO₂ + H₂O',
      right: 'H₂CO₃',
      fullText: 'CO₂ + H₂O → H₂CO₃'
    },
    balanced: {
      left: 'CO₂ + H₂O',
      right: 'H₂CO₃',
      fullText: 'CO₂ + H₂O = H₂CO₃'
    },
    phenomenon: '紫色石蕊试液（或喷水后的紫色石蕊纸花）变红。',
    apparatus: [
      { name: '集气瓶', role: '盛二氧化碳' },
      { name: '石蕊纸花', role: '检验生成的碳酸显酸性' },
      { name: '喷壶', role: '向纸花喷水' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-13',
    semester: '九上',
    title: '碳酸不稳定分解',
    unbalanced: {
      left: 'H₂CO₃',
      right: 'H₂O + CO₂',
      fullText: 'H₂CO₃ → H₂O + CO₂'
    },
    balanced: {
      left: 'H₂CO₃',
      right: 'H₂O + CO₂↑',
      fullText: 'H₂CO₃ = H₂O + CO₂↑'
    },
    phenomenon: '红色石蕊试液加热后恢复紫色，并产生气泡。',
    apparatus: [
      { name: '试管', role: '盛装碳酸溶液' },
      { name: '酒精灯', role: '加热' },
      { name: '试管夹', role: '夹持试管' }
    ],
    category: '分解反应'
  },
  {
    id: '9u-14',
    semester: '九上',
    title: '二氧化碳通入澄清石灰水',
    unbalanced: {
      left: 'CO₂ + Ca(OH)₂',
      right: 'CaCO₃ + H₂O',
      fullText: 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O'
    },
    balanced: {
      left: 'CO₂ + Ca(OH)₂',
      right: 'CaCO₃↓ + H₂O',
      fullText: 'CO₂ + Ca(OH)₂ = CaCO₃↓ + H₂O'
    },
    phenomenon: '澄清石灰水变浑浊，生成白色沉淀。',
    apparatus: [
      { name: '试管（或烧杯）', role: '盛澄清石灰水' },
      { name: '导管', role: '将二氧化碳通入石灰水' }
    ],
    category: '酸碱盐非金属氧化物反应'
  },
  {
    id: '9u-15',
    semester: '九上',
    title: '一氧化碳还原氧化铜',
    unbalanced: {
      left: 'CO + CuO',
      right: 'Cu + CO₂',
      condition: '△',
      fullText: 'CO + CuO → Cu + CO₂'
    },
    balanced: {
      left: 'CO + CuO',
      right: 'Cu + CO₂',
      condition: '△',
      fullText: 'CO + CuO = Cu + CO₂'
    },
    phenomenon: '黑色固体变红，生成能使澄清石灰水变浑浊的气体。',
    apparatus: [
      { name: '硬质玻璃管', role: '反应容器' },
      { name: '铁架台', role: '固定玻璃管' },
      { name: '酒精灯', role: '加热' },
      { name: '试管/烧杯', role: '盛澄清石灰水，检验二氧化碳' },
      { name: '尾气处理装置', role: '处理有毒的一氧化碳尾气' }
    ],
    category: '还原反应'
  },
  {
    id: '9u-16',
    semester: '九上',
    title: '高温煅烧石灰石',
    unbalanced: {
      left: 'CaCO₃',
      right: 'CaO + CO₂',
      condition: '高温',
      fullText: 'CaCO₃ → CaO + CO₂'
    },
    balanced: {
      left: 'CaCO₃',
      right: 'CaO + CO₂↑',
      condition: '高温',
      fullText: 'CaCO₃ = CaO + CO₂↑'
    },
    phenomenon: '高温煅烧时有气体产生，气体能使澄清石灰水变浑浊，剩余白色固体。',
    category: '分解反应'
  },
  {
    id: '9u-17',
    semester: '九上',
    title: '生石灰与水反应',
    unbalanced: {
      left: 'CaO + H₂O',
      right: 'Ca(OH)₂',
      fullText: 'CaO + H₂O → Ca(OH)₂'
    },
    balanced: {
      left: 'CaO + H₂O',
      right: 'Ca(OH)₂',
      fullText: 'CaO + H₂O = Ca(OH)₂'
    },
    phenomenon: '块状固体变为粉末，放出大量热。',
    category: '化合反应'
  },
  {
    id: '9u-18',
    semester: '九上',
    title: '石灰石与稀盐酸反应制二氧化碳',
    unbalanced: {
      left: 'CaCO₃ + HCl',
      right: 'CaCl₂ + H₂O + CO₂',
      fullText: 'CaCO₃ + HCl → CaCl₂ + H₂O + CO₂'
    },
    balanced: {
      left: 'CaCO₃ + 2HCl',
      right: 'CaCl₂ + H₂O + CO₂↑',
      fullText: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑'
    },
    phenomenon: '固体逐渐溶解，产生大量气泡，生成能使澄清石灰水变浑浊的气体。',
    apparatus: [
      { name: '锥形瓶', role: '反应容器' },
      { name: '长颈漏斗', role: '加入稀盐酸并形成液封' },
      { name: '导管', role: '导出二氧化碳' },
      { name: '集气瓶', role: '向上排空气法收集二氧化碳' }
    ],
    category: '实验室制取气体'
  },
  {
    id: '9u-19',
    semester: '九上',
    title: '甲烷在空气中燃烧',
    unbalanced: {
      left: 'CH₄ + O₂',
      right: 'CO₂ + H₂O',
      condition: '点燃',
      fullText: 'CH₄ + O₂ → CO₂ + H₂O'
    },
    balanced: {
      left: 'CH₄ + 2O₂',
      right: 'CO₂ + 2H₂O',
      condition: '点燃',
      fullText: 'CH₄ + 2O₂ = CO₂ + 2H₂O'
    },
    phenomenon: '蓝色火焰，放热，干冷烧杯内壁出现水雾，生成能使澄清石灰水变浑浊的气体。',
    category: '氧化反应'
  },
  {
    id: '9u-20',
    semester: '九上',
    title: '酒精在空气中燃烧',
    unbalanced: {
      left: 'C₂H₅OH + O₂',
      right: 'CO₂ + H₂O',
      condition: '点燃',
      fullText: 'C₂H₅OH + O₂ → CO₂ + H₂O'
    },
    balanced: {
      left: 'C₂H₅OH + 3O₂',
      right: '2CO₂ + 3H₂O',
      condition: '点燃',
      fullText: 'C₂H₅OH + 3O₂ = 2CO₂ + 3H₂O'
    },
    phenomenon: '淡蓝色火焰，放热，生成能使澄清石灰水变浑浊的气体。',
    category: '氧化反应'
  },
  {
    id: '9u-21',
    semester: '九上',
    title: '白磷燃烧探究燃烧条件',
    unbalanced: {
      left: 'P + O₂',
      right: 'P₂O₅',
      condition: '点燃',
      fullText: 'P + O₂ → P₂O₅'
    },
    balanced: {
      left: '4P + 5O₂',
      right: '2P₂O₅',
      condition: '点燃',
      fullText: '4P + 5O₂ = 2P₂O₅'
    },
    phenomenon: '铜片上的白磷剧烈燃烧，放热，产生大量白烟；水中白磷与铜片上红磷不燃烧。',
    apparatus: [
      { name: '薄铜片', role: '承载白磷、导热' },
      { name: '烧杯（热水）', role: '提供热量，并使水中白磷隔绝氧气' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-22',
    semester: '九上',
    title: '镁条燃烧',
    unbalanced: {
      left: 'Mg + O₂',
      right: 'MgO',
      condition: '点燃',
      fullText: 'Mg + O₂ → MgO'
    },
    balanced: {
      left: '2Mg + O₂',
      right: '2MgO',
      condition: '点燃',
      fullText: '2Mg + O₂ = 2MgO'
    },
    phenomenon: '剧烈燃烧，发出耀眼白光，放热，生成白色固体。',
    apparatus: [
      { name: '坩埚钳', role: '夹持镁条' },
      { name: '酒精灯', role: '引燃镁条' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-23',
    semester: '九上',
    title: '铝在氧气中燃烧',
    unbalanced: {
      left: 'Al + O₂',
      right: 'Al₂O₃',
      condition: '点燃',
      fullText: 'Al + O₂ → Al₂O₃'
    },
    balanced: {
      left: '4Al + 3O₂',
      right: '2Al₂O₃',
      condition: '点燃',
      fullText: '4Al + 3O₂ = 2Al₂O₃'
    },
    phenomenon: '剧烈燃烧，发出耀眼白光，放热，生成白色固体。',
    category: '化合反应'
  },
  {
    id: '9u-24',
    semester: '九上',
    title: '铜片在空气中加热',
    unbalanced: {
      left: 'Cu + O₂',
      right: 'CuO',
      condition: '△',
      fullText: 'Cu + O₂ → CuO'
    },
    balanced: {
      left: '2Cu + O₂',
      right: '2CuO',
      condition: '△',
      fullText: '2Cu + O₂ = 2CuO'
    },
    phenomenon: '红色铜表面逐渐变黑，生成黑色氧化铜（CuO）。',
    apparatus: [
      { name: '坩埚钳（或试管、试管夹）', role: '夹持铜片或试管' },
      { name: '酒精灯', role: '加热' }
    ],
    category: '化合反应'
  },
  {
    id: '9u-25',
    semester: '九上',
    title: '汞在空气中加热',
    unbalanced: {
      left: 'Hg + O₂',
      right: 'HgO',
      condition: '△',
      fullText: 'Hg + O₂ → HgO'
    },
    balanced: {
      left: '2Hg + O₂',
      right: '2HgO',
      condition: '△',
      fullText: '2Hg + O₂ = 2HgO'
    },
    phenomenon: '银白色液态汞表面逐渐生成红色固体。',
    category: '化合反应'
  },
  {
    id: '9u-26',
    semester: '九上',
    title: '氧化汞受热分解',
    unbalanced: {
      left: 'HgO',
      right: 'Hg + O₂',
      condition: '△',
      fullText: 'HgO → Hg + O₂'
    },
    balanced: {
      left: '2HgO',
      right: '2Hg + O₂↑',
      condition: '△',
      fullText: '2HgO = 2Hg + O₂↑'
    },
    phenomenon: '红色固体逐渐变为银白色液态汞，同时放出气体；气体能使带火星木条复燃。',
    category: '分解反应'
  },
  {
    id: '9u-27',
    semester: '九上',
    title: '木炭不充分燃烧',
    unbalanced: {
      left: 'C + O₂',
      right: 'CO',
      condition: '点燃',
      fullText: 'C + O₂ → CO'
    },
    balanced: {
      left: '2C + O₂',
      right: '2CO',
      condition: '点燃',
      fullText: '2C + O₂ = 2CO'
    },
    phenomenon: '氧气不足时碳不充分燃烧，放热，生成无色有毒的CO；通常无明显白烟。',
    category: '化合反应'
  },
  {
    id: '9u-28',
    semester: '九上',
    title: '一氧化碳燃烧',
    unbalanced: {
      left: 'CO + O₂',
      right: 'CO₂',
      condition: '点燃',
      fullText: 'CO + O₂ → CO₂'
    },
    balanced: {
      left: '2CO + O₂',
      right: '2CO₂',
      condition: '点燃',
      fullText: '2CO + O₂ = 2CO₂'
    },
    phenomenon: '产生蓝色火焰，放热，生成能使澄清石灰水变浑浊的气体。',
    category: '化合反应'
  },
  {
    id: '9u-29',
    semester: '九上',
    title: '碳与二氧化碳高温反应',
    unbalanced: {
      left: 'C + CO₂',
      right: 'CO',
      condition: '高温',
      fullText: 'C + CO₂ → CO'
    },
    balanced: {
      left: 'C + CO₂',
      right: '2CO',
      condition: '高温',
      fullText: 'C + CO₂ = 2CO'
    },
    phenomenon: '高温下碳粉逐渐减少，生成无色有毒可燃气体CO；外观现象不明显，点燃CO呈蓝色火焰。',
    apparatus: [
      { name: '硬质试管', role: '反应容器' },
      { name: '导管', role: '导出生成气体' },
      { name: '铁架台', role: '固定试管' },
      { name: '酒精喷灯', role: '提供高温' },
      { name: '试管/烧杯', role: '盛澄清石灰水，检验二氧化碳' }
    ],
    category: '化合反应 / 吸热反应'
  },
  {
    id: '9u-30',
    semester: '九上',
    title: '氢气还原氧化铜',
    unbalanced: {
      left: 'H₂ + CuO',
      right: 'Cu + H₂O',
      condition: '△',
      fullText: 'H₂ + CuO → Cu + H₂O'
    },
    balanced: {
      left: 'H₂ + CuO',
      right: 'Cu + H₂O',
      condition: '△',
      fullText: 'H₂ + CuO = Cu + H₂O'
    },
    phenomenon: '黑色氧化铜（CuO）逐渐变红，试管口出现水雾或水珠。',
    apparatus: [
      { name: '硬质试管', role: '反应容器' },
      { name: '铁架台', role: '固定试管' },
      { name: '酒精灯', role: '加热' },
      { name: '导管', role: '通入氢气、导出气体' },
      { name: '氢气发生装置', role: '制取并提供氢气' }
    ],
    category: '置换反应 / 还原反应'
  },
  {
    id: '9u-31',
    semester: '九上',
    title: '一氧化碳还原氧化铁',
    unbalanced: {
      left: 'CO + Fe₂O₃',
      right: 'Fe + CO₂',
      condition: '高温',
      fullText: 'CO + Fe₂O₃ → Fe + CO₂'
    },
    balanced: {
      left: '3CO + Fe₂O₃',
      right: '2Fe + 3CO₂',
      condition: '高温',
      fullText: '3CO + Fe₂O₃ = 2Fe + 3CO₂'
    },
    phenomenon: '红棕色固体逐渐变黑，生成能使澄清石灰水变浑浊的气体。',
    apparatus: [
      { name: '硬质玻璃管', role: '反应容器' },
      { name: '铁架台', role: '固定玻璃管' },
      { name: '酒精喷灯', role: '提供高温' },
      { name: '试管/烧杯', role: '盛澄清石灰水，检验二氧化碳' },
      { name: '尾气处理装置', role: '处理有毒的一氧化碳尾气' }
    ],
    category: '还原反应'
  },

  // ==========================================
  // 九年级下册
  // ==========================================
  {
    id: '9d-01',
    semester: '九下',
    title: '镁与稀盐酸反应',
    unbalanced: {
      left: 'Mg + HCl',
      right: 'MgCl₂ + H₂',
      fullText: 'Mg + HCl → MgCl₂ + H₂'
    },
    balanced: {
      left: 'Mg + 2HCl',
      right: 'MgCl₂ + H₂↑',
      fullText: 'Mg + 2HCl = MgCl₂ + H₂↑'
    },
    phenomenon: '剧烈反应，产生大量气泡，镁逐渐溶解。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀盐酸' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-02',
    semester: '九下',
    title: '锌与稀盐酸反应',
    unbalanced: {
      left: 'Zn + HCl',
      right: 'ZnCl₂ + H₂',
      fullText: 'Zn + HCl → ZnCl₂ + H₂'
    },
    balanced: {
      left: 'Zn + 2HCl',
      right: 'ZnCl₂ + H₂↑',
      fullText: 'Zn + 2HCl = ZnCl₂ + H₂↑'
    },
    phenomenon: '产生大量气泡，锌粒逐渐溶解。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀盐酸' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-03',
    semester: '九下',
    title: '铁与稀盐酸反应',
    unbalanced: {
      left: 'Fe + HCl',
      right: 'FeCl₂ + H₂',
      fullText: 'Fe + HCl → FeCl₂ + H₂'
    },
    balanced: {
      left: 'Fe + 2HCl',
      right: 'FeCl₂ + H₂↑',
      fullText: 'Fe + 2HCl = FeCl₂ + H₂↑'
    },
    phenomenon: '铁钉表面产生气泡，溶液由无色逐渐变为浅绿色，铁钉逐渐溶解。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀盐酸' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-04',
    semester: '九下',
    title: '锌与稀硫酸反应',
    unbalanced: {
      left: 'Zn + H₂SO₄',
      right: 'ZnSO₄ + H₂',
      fullText: 'Zn + H₂SO₄ → ZnSO₄ + H₂'
    },
    balanced: {
      left: 'Zn + H₂SO₄',
      right: 'ZnSO₄ + H₂↑',
      fullText: 'Zn + H₂SO₄ = ZnSO₄ + H₂↑'
    },
    phenomenon: '锌粒表面产生大量气泡，锌粒逐渐溶解，放热。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀硫酸' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-05',
    semester: '九下',
    title: '铁与稀硫酸反应',
    unbalanced: {
      left: 'Fe + H₂SO₄',
      right: 'FeSO₄ + H₂',
      fullText: 'Fe + H₂SO₄ → FeSO₄ + H₂'
    },
    balanced: {
      left: 'Fe + H₂SO₄',
      right: 'FeSO₄ + H₂↑',
      fullText: 'Fe + H₂SO₄ = FeSO₄ + H₂↑'
    },
    phenomenon: '铁逐渐溶解，溶液变浅绿色，有气泡产生。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀硫酸' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-06',
    semester: '九下',
    title: '铝与稀硫酸反应',
    unbalanced: {
      left: 'Al + H₂SO₄',
      right: 'Al₂(SO₄)₃ + H₂',
      fullText: 'Al + H₂SO₄ → Al₂(SO₄)₃ + H₂'
    },
    balanced: {
      left: '2Al + 3H₂SO₄',
      right: 'Al₂(SO₄)₃ + 3H₂↑',
      fullText: '2Al + 3H₂SO₄ = Al₂(SO₄)₃ + 3H₂↑'
    },
    phenomenon: '铝表面产生大量气泡，铝逐渐溶解。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀硫酸' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-07',
    semester: '九下',
    title: '铝与硫酸铜溶液反应',
    unbalanced: {
      left: 'Al + CuSO₄',
      right: 'Al₂(SO₄)₃ + Cu',
      fullText: 'Al + CuSO₄ → Al₂(SO₄)₃ + Cu'
    },
    balanced: {
      left: '2Al + 3CuSO₄',
      right: 'Al₂(SO₄)₃ + 3Cu',
      fullText: '2Al + 3CuSO₄ = Al₂(SO₄)₃ + 3Cu'
    },
    phenomenon: '铝片表面析出红色固体，溶液蓝色逐渐变浅至无色。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加硫酸铜溶液' },
      { name: '砂纸', role: '打磨铝丝，除去表面氧化膜' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-08',
    semester: '九下',
    title: '铜与硝酸银溶液反应',
    unbalanced: {
      left: 'Cu + AgNO₃',
      right: 'Cu(NO₃)₂ + Ag',
      fullText: 'Cu + AgNO₃ → Cu(NO₃)₂ + Ag'
    },
    balanced: {
      left: 'Cu + 2AgNO₃',
      right: 'Cu(NO₃)₂ + 2Ag',
      fullText: 'Cu + 2AgNO₃ = Cu(NO₃)₂ + 2Ag'
    },
    phenomenon: '铜丝表面覆盖一层银白色固体，溶液由无色逐渐变为蓝色。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加硝酸银溶液' }
    ],
    category: '置换反应'
  },
  {
    id: '9d-09',
    semester: '九下',
    title: '一氧化碳还原氧化铁',
    unbalanced: {
      left: 'CO + Fe₂O₃',
      right: 'Fe + CO₂',
      condition: '高温',
      fullText: 'CO + Fe₂O₃ → Fe + CO₂'
    },
    balanced: {
      left: '3CO + Fe₂O₃',
      right: '2Fe + 3CO₂',
      condition: '高温',
      fullText: '3CO + Fe₂O₃ = 2Fe + 3CO₂'
    },
    phenomenon: '红棕色固体逐渐变银白色或黑色，生成能使澄清石灰水变浑浊的气体。',
    apparatus: [
      { name: '硬质玻璃管', role: '反应容器' },
      { name: '铁架台', role: '固定玻璃管' },
      { name: '酒精喷灯', role: '提供高温' },
      { name: '导管', role: '导出生成气体' },
      { name: '试管', role: '盛澄清石灰水，检验CO₂' },
      { name: '尾气处理装置', role: '处理未反应的CO' }
    ],
    category: '工业炼铁原理'
  },
  {
    id: '9d-10',
    semester: '九下',
    title: '盐酸与氢氧化钠中和反应',
    unbalanced: {
      left: 'HCl + NaOH',
      right: 'NaCl + H₂O',
      fullText: 'HCl + NaOH → NaCl + H₂O'
    },
    balanced: {
      left: 'HCl + NaOH',
      right: 'NaCl + H₂O',
      fullText: 'HCl + NaOH = NaCl + H₂O'
    },
    phenomenon: '无明显现象；滴加酚酞的NaOH溶液由红色恰好变为无色，证明反应发生。',
    apparatus: [
      { name: '烧杯', role: '反应容器' },
      { name: '胶头滴管', role: '逐滴加入稀盐酸' },
      { name: '玻璃棒', role: '搅拌，使反应充分、指示剂变色均匀' }
    ],
    category: '中和反应'
  },
  {
    id: '9d-11',
    semester: '九下',
    title: '硫酸与氢氧化钠中和反应',
    unbalanced: {
      left: 'H₂SO₄ + NaOH',
      right: 'Na₂SO₄ + H₂O',
      fullText: 'H₂SO₄ + NaOH → Na₂SO₄ + H₂O'
    },
    balanced: {
      left: 'H₂SO₄ + 2NaOH',
      right: 'Na₂SO₄ + 2H₂O',
      fullText: 'H₂SO₄ + 2NaOH = Na₂SO₄ + 2H₂O'
    },
    phenomenon: '无明显现象；借助指示剂或温度变化（放热）判断反应发生。',
    apparatus: [
      { name: '烧杯', role: '反应容器' },
      { name: '胶头滴管', role: '逐滴加入稀硫酸' },
      { name: '玻璃棒', role: '搅拌，使反应充分' }
    ],
    category: '中和反应'
  },
  {
    id: '9d-12',
    semester: '九下',
    title: '稀盐酸除铁锈',
    unbalanced: {
      left: 'Fe₂O₃ + HCl',
      right: 'FeCl₃ + H₂O',
      fullText: 'Fe₂O₃ + HCl → FeCl₃ + H₂O'
    },
    balanced: {
      left: 'Fe₂O₃ + 6HCl',
      right: '2FeCl₃ + 3H₂O',
      fullText: 'Fe₂O₃ + 6HCl = 2FeCl₃ + 3H₂O'
    },
    phenomenon: '铁锈逐渐消失，溶液变黄色。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀盐酸' }
    ],
    category: '金属氧化物与酸反应'
  },
  {
    id: '9d-13',
    semester: '九下',
    title: '稀盐酸与氧化铜反应',
    unbalanced: {
      left: 'CuO + HCl',
      right: 'CuCl₂ + H₂O',
      fullText: 'CuO + HCl → CuCl₂ + H₂O'
    },
    balanced: {
      left: 'CuO + 2HCl',
      right: 'CuCl₂ + H₂O',
      fullText: 'CuO + 2HCl = CuCl₂ + H₂O'
    },
    phenomenon: '黑色固体逐渐溶解，溶液变蓝色。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀盐酸' }
    ],
    category: '金属氧化物与酸反应'
  },
  {
    id: '9d-14',
    semester: '九下',
    title: '氢氧化钠与硫酸铜溶液反应',
    unbalanced: {
      left: 'NaOH + CuSO₄',
      right: 'Na₂SO₄ + Cu(OH)₂',
      fullText: 'NaOH + CuSO₄ → Na₂SO₄ + Cu(OH)₂'
    },
    balanced: {
      left: '2NaOH + CuSO₄',
      right: 'Na₂SO₄ + Cu(OH)₂↓',
      fullText: '2NaOH + CuSO₄ = Na₂SO₄ + Cu(OH)₂↓'
    },
    phenomenon: '产生蓝色絮状沉淀。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '分别滴加两种溶液' }
    ],
    category: '复分解反应'
  },
  {
    id: '9d-15',
    semester: '九下',
    title: '氢氧化钠与氯化铁溶液反应',
    unbalanced: {
      left: 'NaOH + FeCl₃',
      right: 'NaCl + Fe(OH)₃',
      fullText: 'NaOH + FeCl₃ → NaCl + Fe(OH)₃'
    },
    balanced: {
      left: '3NaOH + FeCl₃',
      right: '3NaCl + Fe(OH)₃↓',
      fullText: '3NaOH + FeCl₃ = 3NaCl + Fe(OH)₃↓'
    },
    phenomenon: '产生红褐色沉淀。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '分别滴加两种溶液' }
    ],
    category: '复分解反应'
  },
  {
    id: '9d-16',
    semester: '九下',
    title: '盐酸与碳酸钠反应',
    unbalanced: {
      left: 'HCl + Na₂CO₃',
      right: 'NaCl + H₂O + CO₂',
      fullText: 'HCl + Na₂CO₃ → NaCl + H₂O + CO₂'
    },
    balanced: {
      left: '2HCl + Na₂CO₃',
      right: '2NaCl + H₂O + CO₂↑',
      fullText: '2HCl + Na₂CO₃ = 2NaCl + H₂O + CO₂↑'
    },
    phenomenon: '固体或溶液中产生大量气泡，生成的气体能使澄清石灰水变浑浊。',
    apparatus: [
      { name: '试管（反应）', role: '反应容器' },
      { name: '导管', role: '导出生成的CO₂' },
      { name: '试管（检验）', role: '盛澄清石灰水，检验CO₂' }
    ],
    category: '盐与酸反应'
  },
  {
    id: '9d-17',
    semester: '九下',
    title: '碳酸氢钠受热分解',
    unbalanced: {
      left: 'NaHCO₃',
      right: 'Na₂CO₃ + H₂O + CO₂',
      condition: '△',
      fullText: 'NaHCO₃ → Na₂CO₃ + H₂O + CO₂'
    },
    balanced: {
      left: '2NaHCO₃',
      right: 'Na₂CO₃ + H₂O + CO₂↑',
      condition: '△',
      fullText: '2NaHCO₃ = Na₂CO₃ + H₂O + CO₂↑'
    },
    phenomenon: '产生能使澄清石灰水变浑浊的气体，试管口有水珠。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '酒精灯', role: '加热' },
      { name: '试管夹', role: '夹持试管' },
      { name: '导管', role: '导出生成的CO₂' }
    ],
    category: '分解反应'
  },
  {
    id: '9d-18',
    semester: '九下',
    title: '氯化钡与稀硫酸反应',
    unbalanced: {
      left: 'BaCl₂ + H₂SO₄',
      right: 'BaSO₄ + HCl',
      fullText: 'BaCl₂ + H₂SO₄ → BaSO₄ + HCl'
    },
    balanced: {
      left: 'BaCl₂ + H₂SO₄',
      right: 'BaSO₄↓ + 2HCl',
      fullText: 'BaCl₂ + H₂SO₄ = BaSO₄↓ + 2HCl'
    },
    phenomenon: '产生不溶于稀硝酸的白色沉淀。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀硫酸' }
    ],
    category: '复分解反应（硫酸根离子检验）'
  },
  {
    id: '9d-19',
    semester: '九下',
    title: '硝酸银与稀盐酸反应',
    unbalanced: {
      left: 'AgNO₃ + HCl',
      right: 'AgCl + HNO₃',
      fullText: 'AgNO₃ + HCl → AgCl + HNO₃'
    },
    balanced: {
      left: 'AgNO₃ + HCl',
      right: 'AgCl↓ + HNO₃',
      fullText: 'AgNO₃ + HCl = AgCl↓ + HNO₃'
    },
    phenomenon: '产生白色沉淀，该沉淀不溶于稀硝酸。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '滴加稀盐酸' }
    ],
    category: '复分解反应（氯离子检验）'
  },
  {
    id: '9d-20',
    semester: '九下',
    title: '碳酸钠与氯化钙反应',
    unbalanced: {
      left: 'Na₂CO₃ + CaCl₂',
      right: 'CaCO₃ + NaCl',
      fullText: 'Na₂CO₃ + CaCl₂ → CaCO₃ + NaCl'
    },
    balanced: {
      left: 'Na₂CO₃ + CaCl₂',
      right: 'CaCO₃↓ + 2NaCl',
      fullText: 'Na₂CO₃ + CaCl₂ = CaCO₃↓ + 2NaCl'
    },
    phenomenon: '溶液中迅速产生白色沉淀。',
    apparatus: [
      { name: '试管', role: '反应容器' },
      { name: '胶头滴管', role: '分别滴加两种溶液' }
    ],
    category: '复分解反应'
  },
  {
    id: '9d-21',
    semester: '九下',
    title: '木炭还原氧化铁',
    unbalanced: {
      left: 'C + Fe₂O₃',
      right: 'Fe + CO₂',
      condition: '高温',
      fullText: 'C + Fe₂O₃ → Fe + CO₂'
    },
    balanced: {
      left: '3C + 2Fe₂O₃',
      right: '4Fe + 3CO₂↑',
      condition: '高温',
      fullText: '3C + 2Fe₂O₃ = 4Fe + 3CO₂↑'
    },
    phenomenon: '红棕色粉末逐渐变黑，生成能使澄清石灰水变浑浊的气体。',
    category: '置换反应 / 氧化还原'
  },
  {
    id: '9d-22',
    semester: '九下',
    title: '氢气还原氧化铁',
    unbalanced: {
      left: 'H₂ + Fe₂O₃',
      right: 'Fe + H₂O',
      condition: '高温',
      fullText: 'H₂ + Fe₂O₃ → Fe + H₂O'
    },
    balanced: {
      left: '3H₂ + Fe₂O₃',
      right: '2Fe + 3H₂O',
      condition: '高温',
      fullText: '3H₂ + Fe₂O₃ = 2Fe + 3H₂O'
    },
    phenomenon: '红棕色氧化铁（Fe₂O₃）逐渐变黑，生成水，可见水雾。',
    category: '置换反应 / 还原反应'
  },
  {
    id: '9d-23',
    semester: '九下',
    title: '镁与稀硫酸反应',
    unbalanced: {
      left: 'Mg + H₂SO₄',
      right: 'MgSO₄ + H₂',
      fullText: 'Mg + H₂SO₄ → MgSO₄ + H₂'
    },
    balanced: {
      left: 'Mg + H₂SO₄',
      right: 'MgSO₄ + H₂↑',
      fullText: 'Mg + H₂SO₄ = MgSO₄ + H₂↑'
    },
    phenomenon: '镁条表面产生大量气泡，镁条逐渐溶解，放热。',
    category: '置换反应'
  },
  {
    id: '9d-24',
    semester: '九下',
    title: '铝与稀盐酸反应',
    unbalanced: {
      left: 'Al + HCl',
      right: 'AlCl₃ + H₂',
      fullText: 'Al + HCl → AlCl₃ + H₂'
    },
    balanced: {
      left: '2Al + 6HCl',
      right: '2AlCl₃ + 3H₂↑',
      fullText: '2Al + 6HCl = 2AlCl₃ + 3H₂↑'
    },
    phenomenon: '铝表面产生气泡，反应初期可能较慢（因氧化膜），随后加快，铝逐渐溶解。',
    category: '置换反应'
  },
  {
    id: '9d-25',
    semester: '九下',
    title: '稀盐酸与氢氧化钙反应',
    unbalanced: {
      left: 'HCl + Ca(OH)₂',
      right: 'CaCl₂ + H₂O',
      fullText: 'HCl + Ca(OH)₂ → CaCl₂ + H₂O'
    },
    balanced: {
      left: '2HCl + Ca(OH)₂',
      right: 'CaCl₂ + 2H₂O',
      fullText: '2HCl + Ca(OH)₂ = CaCl₂ + 2H₂O'
    },
    phenomenon: '无明显现象；若石灰水与盐酸反应，溶液仍澄清，但碱性消失。',
    category: '中和反应'
  },
  {
    id: '9d-26',
    semester: '九下',
    title: '稀硫酸与碳酸钠反应',
    unbalanced: {
      left: 'H₂SO₄ + Na₂CO₃',
      right: 'Na₂SO₄ + H₂O + CO₂',
      fullText: 'H₂SO₄ + Na₂CO₃ → Na₂SO₄ + H₂O + CO₂'
    },
    balanced: {
      left: 'H₂SO₄ + Na₂CO₃',
      right: 'Na₂SO₄ + H₂O + CO₂↑',
      fullText: 'H₂SO₄ + Na₂CO₃ = Na₂SO₄ + H₂O + CO₂↑'
    },
    phenomenon: '产生大量气泡，气体能使澄清石灰水变浑浊。',
    category: '盐与酸反应'
  },
  {
    id: '9d-27',
    semester: '九下',
    title: '氯化钡与硫酸钠反应',
    unbalanced: {
      left: 'BaCl₂ + Na₂SO₄',
      right: 'BaSO₄ + NaCl',
      fullText: 'BaCl₂ + Na₂SO₄ → BaSO₄ + NaCl'
    },
    balanced: {
      left: 'BaCl₂ + Na₂SO₄',
      right: 'BaSO₄↓ + 2NaCl',
      fullText: 'BaCl₂ + Na₂SO₄ = BaSO₄↓ + 2NaCl'
    },
    phenomenon: '溶液中迅速产生不溶于稀硝酸的白色沉淀。',
    category: '复分解反应'
  },
  {
    id: '9d-28',
    semester: '九下',
    title: '碳酸氢铵受热分解',
    unbalanced: {
      left: 'NH₄HCO₃',
      right: 'NH₃ + H₂O + CO₂',
      condition: '△',
      fullText: 'NH₄HCO₃ → NH₃ + H₂O + CO₂'
    },
    balanced: {
      left: 'NH₄HCO₃',
      right: 'NH₃↑ + H₂O + CO₂↑',
      condition: '△',
      fullText: 'NH₄HCO₃ = NH₃↑ + H₂O + CO₂↑'
    },
    phenomenon: '固体受热分解，产生有刺激性气味的气体（NH₃），同时有水珠和使石灰水变浑浊的气体生成。',
    category: '分解反应'
  }
];
