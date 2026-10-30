// 九年级初中化学核心化学式与方程式数据
// 严格按照用户提供的文本 100% 完全一致录入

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
  // 反应类型提示（化合反应、分解反应、置换反应、复分解反应等）
  category?: string;
}

export const CHEMICAL_EQUATIONS: ChemicalEquationItem[] = [
  // ==========================================
  // 九年级上册（20个）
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
    phenomenon: '产生大量白烟，放热。',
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
    phenomenon: '空气中淡蓝色火焰，纯氧中蓝紫色火焰，生成有刺激性气味的气体。',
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
    phenomenon: '产生能使带火星木条复燃的气体。',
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
    phenomenon: '铁表面覆盖红色物质，溶液由蓝色变为浅绿色。',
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
    phenomenon: '紫色石蕊试液变红。',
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
    phenomenon: '生成能使澄清石灰水变浑浊的气体。',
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

  // ==========================================
  // 九年级下册（20个）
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
    phenomenon: '铁逐渐溶解，溶液变浅绿色，有气泡产生。',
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
    phenomenon: '产生大量气泡，锌粒逐渐溶解。',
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
    phenomenon: '铝表面析出红色固体，溶液蓝色变浅。',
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
    phenomenon: '铜丝表面覆盖银白色物质，溶液由无色逐渐变蓝。',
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
    phenomenon: '无明显现象；酚酞红色逐渐褪去。',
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
    phenomenon: '无明显现象，需借助指示剂或pH判断。',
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
    phenomenon: '产生大量气泡，生成能使澄清石灰水变浑浊的气体。',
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
    phenomenon: '产生不溶于稀硝酸的白色沉淀。',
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
    phenomenon: '产生白色沉淀。',
    category: '复分解反应'
  }
];
