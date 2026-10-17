// 中国初中化学（统编版/人教版九年级全册）完整化学方程式数据库与纠错证明库

export interface JuniorHighEquation {
  id: string;
  name: string; // 反应名称，如 "红磷在空气中燃烧"
  chapter: string; // 归属单元，如 "我们周围的空气"
  rawEquation: string; // 规范化学方程式，带条件与箭头
  simplifiedEquation: string; // 去除条件与空格的标准方程式，如 "4P+5O2=2P2O5"
  reactants: string[]; // 反应物化学式列表
  products: string[]; // 生成物化学式列表
  condition: string; // 反应条件，如 "点燃", "加热", "高温", "通电", "MnO2催化"
  reactionType: '化合反应' | '分解反应' | '置换反应' | '复分解反应' | '氧化还原反应 / 其他';
  phenomenon: string; // 实验现象，如 "剧烈燃烧，发出白光，生成大量白烟，放出大量热"
  leftFormulaMass: number; // 反应物总式量 (质量守恒验证)
  rightFormulaMass: number; // 生成物总式量 (质量守恒验证)
  massRatioDetails: string; // 各物质质量比，如 "m(P) : m(O2) : m(P2O5) = 124 : 160 : 284 = 31 : 40 : 71"
  examPoints: string; // 初中考试重点与考查注意点
}

export interface EquationErrorProof {
  wrongPattern: RegExp | string;
  correctId?: string;
  errorReason: string; // 错误原因分类
  proofDetails: string; // 具有说服力的事实证明与科学依据
}

// 初中全部常见错误方程式及其科学反驳证据库
export const COMMON_EQUATION_ERRORS: EquationErrorProof[] = [
  {
    wrongPattern: /Fe\s*\+\s*O2.*?(?:FeO|Fe2O3)/i,
    correctId: 'fe_o2',
    errorReason: '产物错误，违反客观化学实验事实',
    proofDetails: '铁丝在纯氧中剧烈燃烧，火星四射，生成的是具有磁性的黑色固体四氧化三铁（Fe₃O₄），其中Fe呈+2和+3混合价态。在纯氧燃烧条件下绝不可能生成氧化亚铁（FeO）或红棕色的三氧化二铁（Fe₂O₃）。'
  },
  {
    wrongPattern: /Fe\s*\+\s*(?:2)?HCl.*?(?:FeCl3)/i,
    correctId: 'fe_hcl',
    errorReason: '产物价态错误，违反金属与酸置换规律',
    proofDetails: '铁与非氧化性酸（稀盐酸、稀硫酸）发生置换反应时，只能将铁氧化为+2价的亚铁离子（Fe²⁺），溶液呈浅绿色，生成氯化亚铁（FeCl₂）和氢气，而不能生成+3价的三氯化铁（FeCl₃）。FeCl₃需用强氧化剂（如氯气 Cl₂ 直接点燃）才能制得。'
  },
  {
    wrongPattern: /Fe\s*\+\s*H2SO4.*?(?:Fe2\(SO4\)3)/i,
    correctId: 'fe_h2so4',
    errorReason: '产物价态错误，生成的是硫酸亚铁 FeSO4',
    proofDetails: '铁与稀硫酸发生置换反应生成硫酸亚铁（FeSO₄）和氢气，铁显+2价，溶液呈浅绿色。Fe₂(SO₄)₃ 是硫酸铁（+3价），铁不能直接与稀硫酸反应生成硫酸铁。'
  },
  {
    wrongPattern: /Cu\s*\+\s*(?:2)?HCl/i,
    errorReason: '违反金属活动性顺序表，反应不能发生',
    proofDetails: '在初中化学金属活动性顺序表（K Ca Na Mg Al Zn Fe Sn Pb (H) Cu Hg Ag Pt Au）中，铜（Cu）排在氢（H）后面，铜的金属活动性弱于氢，不能置换出酸中的氢，因此铜与稀盐酸、稀硫酸在常温下根本不发生化学反应！'
  },
  {
    wrongPattern: /Cu\s*\+\s*H2SO4.*?(?:CuSO4\s*\+\s*H2)/i,
    errorReason: '铜排在氢后，不能置换出氢气',
    proofDetails: '铜排在氢后，铜不能与稀硫酸反应生成氢气。工业或实验室若制硫酸铜需用浓硫酸加热并生成刺激性SO₂气体，初中阶段不学铜与稀硫酸制氢。'
  },
  {
    wrongPattern: /Al\s*\+\s*O2.*?(?:AlO|Al2O)/i,
    correctId: 'al_o2',
    errorReason: '化学式书写错误，化合价不守恒',
    proofDetails: '铝元素在化合物中通常显+3价（Al³⁺），氧元素通常显-2价（O²⁻）。根据化合物中正负化合价代数和为0的原则，氧化铝的化学式必须是 Al₂O₃，而非 AlO 或 Al₂O。'
  },
  {
    wrongPattern: /H2\s*\+\s*O2\s*={1,3}\s*H2O(?!\d)/i,
    correctId: 'h2_o2',
    errorReason: '化学方程式未配平，违反质量守恒定律',
    proofDetails: '反应物左侧有2个氧原子（O₂），而生成物右侧仅有1个氧原子（H₂O）。反应前总相对分子质量为 2×1×2 + 16×2 = 36，反应后总相对分子质量仅为 1×2 + 16 = 18。质量减少了18，严重违背质量守恒定律！正确配平系数为：2H₂ + O₂ === 2H₂O。'
  },
  {
    wrongPattern: /H2O\s*={1,3}\s*H2\s*\+\s*O2/i,
    correctId: 'h2o_electrolysis',
    errorReason: '未配平且未注明反应条件',
    proofDetails: '左边水分子中只有1个氧原子，右边氧气分子有2个氧原子，原子数目不守恒；且水常温下极稳定，必须在通电（直流电）条件下才能分解。标准配平方程式为：2H₂O ===(通电)=== 2H₂↑ + O₂↑。'
  },
  {
    wrongPattern: /Mg\s*\+\s*O2\s*={1,3}\s*MgO(?!\d)/i,
    correctId: 'mg_o2',
    errorReason: '氧原子未配平，质量不守恒',
    proofDetails: '左侧氧气含有2个氧原子，右侧氧化镁只有1个氧原子。左侧式量 24 + 32 = 56，右侧仅 24 + 16 = 40。正确配平为：2Mg + O₂ ===(点燃)=== 2MgO。'
  },
  {
    wrongPattern: /P\s*\+\s*O2\s*={1,3}\s*P2O5/i,
    correctId: 'p_o2',
    errorReason: '磷和氧原子均未配平',
    proofDetails: '反应物左侧磷原子为1、氧原子为2，生成物五氧化二磷中磷为2、氧为5，左右原子严重不守恒。正确最小公倍数配平为：4P + 5O₂ ===(点燃)=== 2P₂O₅。'
  },
  {
    wrongPattern: /C\s*\+\s*O2\s*={1,3}\s*CO(?!\d)/i,
    correctId: 'c_o2_incomplete',
    errorReason: '碳原子与氧原子未配平',
    proofDetails: '碳不充分燃烧生成一氧化碳时，左边1个C、2个O，右边只有1个C、1个O，缺1个O原子。正确配平为：2C + O₂ ===(点燃)=== 2CO。'
  },
  {
    wrongPattern: /Na\s*\+\s*Cl2\s*={1,3}\s*NaCl(?!\d)/i,
    correctId: 'na_cl2',
    errorReason: '氯原子未配平',
    proofDetails: '氯气是双原子分子 Cl₂，生成物氯化钠 NaCl 中只有1个氯原子，左侧式量 23 + 71 = 94，右侧仅 58.5。正确配平为：2Na + Cl₂ ===(点燃)=== 2NaCl。'
  },
  {
    wrongPattern: /KMnO4\s*={1,3}\s*K2MnO4\s*\+\s*MnO2\s*\+\s*O2/i,
    correctId: 'kmno4_heat',
    errorReason: '高锰酸钾分解未配平，钾与锰原子不守恒',
    proofDetails: '生成物锰酸钾含2个K，而反应物左侧高锰酸钾仅有1个K。正确配平应在 KMnO₄ 前配系数 2：2KMnO₄ ===(△)=== K₂MnO₄ + MnO₂ + O₂↑。'
  },
  {
    wrongPattern: /KClO3\s*={1,3}\s*KCl\s*\+\s*O2/i,
    correctId: 'kclo3_heat',
    errorReason: '氧原子未配平，催化剂未注明',
    proofDetails: '氯酸钾中氧原子数为3，右侧氧气中氧原子数为2，最小公倍数为6。且需二氧化锰（MnO₂）催化并加热。正确配平为：2KClO₃ ===(MnO₂, △)=== 2KCl + 3O₂↑。'
  },
  {
    wrongPattern: /CaCO3\s*\+\s*HCl\s*={1,3}\s*CaCl2/i,
    correctId: 'caco3_hcl',
    errorReason: '氯和氢原子未配平，生成物书写不完整',
    proofDetails: '氯化钙中含2个Cl，盐酸需配系数2；且碳酸不稳定立即分解生成水和二氧化碳气体。标准方程式为：CaCO₃ + 2HCl === CaCl₂ + H₂O + CO₂↑。'
  },
  {
    wrongPattern: /NaOH\s*\+\s*CO2\s*={1,3}\s*Na2CO3/i,
    correctId: 'naoh_co2',
    errorReason: '钠原子未配平，漏写生成物水',
    proofDetails: '碳酸钠含2个Na，需2分子NaOH反应，且反应生成碳酸钠和水（H₂O）。正确方程式为：2NaOH + CO₂ === Na₂CO₃ + H₂O。'
  },
  {
    wrongPattern: /Fe2O3\s*\+\s*CO\s*={1,3}\s*Fe\s*\+\s*CO2/i,
    correctId: 'fe2o3_co',
    errorReason: '高炉炼铁方程式未配平',
    proofDetails: '氧化铁中含3个氧原子，需要3分子CO夺取氧生成3分子CO₂，同时还原出2个铁原子。正确配平为：Fe₂O₃ + 3CO ===(高温)=== 2Fe + 3CO₂。'
  }
];

// 初中全部标准化学方程式库（人教版九年级化学上册、下册完整收录共 68 个经典方程式）
export const ALL_JUNIOR_HIGH_EQUATIONS: JuniorHighEquation[] = [
  // ================= 单元 2：我们周围的空气 =================
  {
    id: 'p_o2',
    name: '红磷在空气/氧气中燃烧',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '4P + 5O2 ===(点燃)=== 2P2O5',
    simplifiedEquation: '4P+5O2=2P2O5',
    reactants: ['P', 'O2'],
    products: ['P2O5'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '剧烈燃烧，产生大量白烟，放出大量热，生成白色固体五氧化二磷。常用于测定空气中氧气含量。',
    leftFormulaMass: 4 * 31 + 5 * 32, // 124 + 160 = 284
    rightFormulaMass: 2 * (31 * 2 + 16 * 5), // 2 * 142 = 284
    massRatioDetails: 'm(P) : m(O2) : m(P2O5) = 124 : 160 : 284 = 31 : 40 : 71',
    examPoints: '测定空气中氧气含量实验：红磷必须过量；装置气密性必须良好；冷却到室温后再打开止水夹。白烟是固体小颗粒，不能说成白雾。'
  },
  {
    id: 'c_o2_complete',
    name: '木炭在氧气中充分燃烧',
    chapter: '第二单元 我们周围的空气',
    rawEquation: 'C + O2 ===(点燃)=== CO2',
    simplifiedEquation: 'C+O2=CO2',
    reactants: ['C', 'O2'],
    products: ['CO2'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '发出白光，放出热量，生成能使澄清石灰水变浑浊的无色无味气体。',
    leftFormulaMass: 12 + 32, // 44
    rightFormulaMass: 44,
    massRatioDetails: 'm(C) : m(O2) : m(CO2) = 12 : 32 : 44 = 3 : 8 : 11',
    examPoints: '在空气中红热，在纯氧中剧烈燃烧发出明亮白光。澄清石灰水变浑浊是检验二氧化碳的特征现象。'
  },
  {
    id: 'c_o2_incomplete',
    name: '木炭在氧气中不充分燃烧',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: '2C + O2 ===(点燃)=== 2CO',
    simplifiedEquation: '2C+O2=2CO',
    reactants: ['C', 'O2'],
    products: ['CO'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '氧气不足时燃烧，生成有毒的一氧化碳气体，放热。',
    leftFormulaMass: 2 * 12 + 32, // 56
    rightFormulaMass: 2 * 28, // 56
    massRatioDetails: 'm(C) : m(O2) : m(CO) = 24 : 32 : 56 = 3 : 4 : 7',
    examPoints: '冬天燃煤取暖需保持室内通风良好，防止氧气不足产生一氧化碳导致中毒。'
  },
  {
    id: 's_o2',
    name: '硫在氧气中燃烧',
    chapter: '第二单元 我们周围的空气',
    rawEquation: 'S + O2 ===(点燃)=== SO2',
    simplifiedEquation: 'S+O2=SO2',
    reactants: ['S', 'O2'],
    products: ['SO2'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '在空气中燃烧发出淡蓝色火焰，在纯氧中发出明亮的蓝紫色火焰，放出热量，生成有刺激性气味的气体。',
    leftFormulaMass: 32 + 32, // 64
    rightFormulaMass: 32 + 32, // 64
    massRatioDetails: 'm(S) : m(O2) : m(SO2) = 32 : 32 : 64 = 1 : 1 : 2',
    examPoints: '集气瓶底部需预先铺少量水或氢氧化钠溶液，用于吸收生成的二氧化硫毒气，防止污染空气。'
  },
  {
    id: 'fe_o2',
    name: '铁丝在纯氧中燃烧',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '3Fe + 2O2 ===(点燃)=== Fe3O4',
    simplifiedEquation: '3Fe+2O2=Fe3O4',
    reactants: ['Fe', 'O2'],
    products: ['Fe3O4'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '剧烈燃烧，火星四射，放出大量热，生成黑色具有磁性的固体（四氧化三铁）。',
    leftFormulaMass: 3 * 56 + 2 * 32, // 168 + 64 = 232
    rightFormulaMass: 56 * 3 + 16 * 4, // 232
    massRatioDetails: 'm(Fe) : m(O2) : m(Fe3O4) = 168 : 64 : 232 = 21 : 8 : 29',
    examPoints: '集气瓶底必须预先放少量水或铺一层细沙，防止高温熔化物溅落炸裂集气瓶底。铁丝在空气中不能燃烧，只能红热。'
  },
  {
    id: 'mg_o2',
    name: '镁条在空气/氧气中燃烧',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '2Mg + O2 ===(点燃)=== 2MgO',
    simplifiedEquation: '2Mg+O2=2MgO',
    reactants: ['Mg', 'O2'],
    products: ['MgO'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '剧烈燃烧，发出耀眼的白光，放出大量热，生成白色粉末状固体。',
    leftFormulaMass: 2 * 24 + 32, // 80
    rightFormulaMass: 2 * (24 + 16), // 80
    massRatioDetails: 'm(Mg) : m(O2) : m(MgO) = 48 : 32 : 80 = 3 : 2 : 5',
    examPoints: '耀眼白光可制作照明弹、烟花。做该实验时需夹持在石棉网上方，不能用肉眼直接直视强光。'
  },
  {
    id: 'al_o2',
    name: '铝在氧气中燃烧 / 常温氧化',
    chapter: '第八单元 金属和金属材料',
    rawEquation: '4Al + 3O2 ===(点燃)=== 2Al2O3',
    simplifiedEquation: '4Al+3O2=2Al2O3',
    reactants: ['Al', 'O2'],
    products: ['Al2O3'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '剧烈燃烧，发出耀眼白光，放出大量热，生成致密的白色固体。常温下铝表面能形成一层致密的氧化铝保护膜。',
    leftFormulaMass: 4 * 27 + 3 * 32, // 108 + 96 = 204
    rightFormulaMass: 2 * (27 * 2 + 16 * 3), // 204
    massRatioDetails: 'm(Al) : m(O2) : m(Al2O3) = 108 : 96 : 204 = 9 : 8 : 17',
    examPoints: '铝具有极优良的抗腐蚀性能，原因是常温下能与空气中的氧气反应生成致密的氧化铝薄膜（4Al+3O2=2Al2O3），阻止内部铝进一步被氧化。'
  },
  {
    id: 'h2_o2',
    name: '氢气在空气/氧气中燃烧',
    chapter: '第三单元 物质构成的奥秘与水',
    rawEquation: '2H2 + O2 ===(点燃)=== 2H2O',
    simplifiedEquation: '2H2+O2=2H2O',
    reactants: ['H2', 'O2'],
    products: ['H2O'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '纯净的氢气在空气中安静燃烧，产生淡蓝色火焰，放出大量的热，罩在火焰上方的冷而干燥的烧杯内壁出现水雾。',
    leftFormulaMass: 2 * 2 + 32, // 36
    rightFormulaMass: 2 * 18, // 36
    massRatioDetails: 'm(H2) : m(O2) : m(H2O) = 4 : 32 : 36 = 1 : 8 : 9',
    examPoints: '氢气是理想的清洁高能燃料（发热量高、来源广、产物无污染只有水）。点燃氢气前必须检验纯度，否则可能发生爆炸！'
  },
  {
    id: 'cu_o2',
    name: '铜在空气中加热',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '2Cu + O2 ===(△)=== 2CuO',
    simplifiedEquation: '2Cu+O2=2CuO',
    reactants: ['Cu', 'O2'],
    products: ['CuO'],
    condition: '加热',
    reactionType: '化合反应',
    phenomenon: '红色固体铜粉逐渐变成黑色粉末（氧化铜）。',
    leftFormulaMass: 2 * 64 + 32, // 160
    rightFormulaMass: 2 * (64 + 16), // 160
    massRatioDetails: 'm(Cu) : m(O2) : m(CuO) = 128 : 32 : 160 = 4 : 1 : 5',
    examPoints: '拉瓦锡测定空气成分经典实验及密闭容器测定质量守恒定律常用反应。'
  },
  {
    id: 'h2o2_cat',
    name: '实验室过氧化氢分解制氧气',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '2H2O2 ===(MnO2)=== 2H2O + O2↑',
    simplifiedEquation: '2H2O2=2H2O+O2',
    reactants: ['H2O2'],
    products: ['H2O', 'O2'],
    condition: 'MnO2催化',
    reactionType: '分解反应',
    phenomenon: '加入黑色二氧化锰粉末后，常温下迅速产生大量气泡，液体发烫，带火星木条伸入试管口复燃。',
    leftFormulaMass: 2 * (2 + 32), // 68
    rightFormulaMass: 2 * 18 + 32, // 68
    massRatioDetails: 'm(H2O2) : m(H2O) : m(O2) = 68 : 36 : 32 = 17 : 9 : 8',
    examPoints: '绿色化学工艺制氧；二氧化锰是催化剂，在反应前后质量和化学性质均不改变（催化作用）。固液不加热型发生装置。'
  },
  {
    id: 'kmno4_heat',
    name: '实验室加热高锰酸钾制取氧气',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '2KMnO4 ===(△)=== K2MnO4 + MnO2 + O2↑',
    simplifiedEquation: '2KMnO4=K2MnO4+MnO2+O2',
    reactants: ['KMnO4'],
    products: ['K2MnO4', 'MnO2', 'O2'],
    condition: '加热',
    reactionType: '分解反应',
    phenomenon: '暗紫色固体加热分解，生成墨绿色锰酸钾、黑色二氧化锰固体粉末，并释放出能使带火星木条复燃的气体。',
    leftFormulaMass: 2 * (39 + 55 + 64), // 2 * 158 = 316
    rightFormulaMass: (39 * 2 + 55 + 64) + (55 + 32) + 32, // 197 + 87 + 32 = 316
    massRatioDetails: 'm(KMnO4) : m(K2MnO4) : m(MnO2) : m(O2) = 316 : 197 : 87 : 32',
    examPoints: '试管口略向下倾斜（防冷凝水倒流炸裂试管）；试管口塞一团棉花（防高锰酸钾粉末进入导管）；实验结束先移导管后熄酒精灯（防倒吸）。'
  },
  {
    id: 'kclo3_heat',
    name: '实验室氯酸钾分解制氧气',
    chapter: '第二单元 我们周围的空气',
    rawEquation: '2KClO3 ===(MnO2, △)=== 2KCl + 3O2↑',
    simplifiedEquation: '2KClO3=2KCl+3O2',
    reactants: ['KClO3'],
    products: ['KCl', 'O2'],
    condition: 'MnO2, 加热',
    reactionType: '分解反应',
    phenomenon: '白色粉末与黑色二氧化锰混合加热，迅速熔化并剧烈分解产生无色气体，带火星木条复燃。',
    leftFormulaMass: 2 * (39 + 35.5 + 48), // 2 * 122.5 = 245
    rightFormulaMass: 2 * (39 + 35.5) + 3 * 32, // 149 + 96 = 245
    massRatioDetails: 'm(KClO3) : m(KCl) : m(O2) = 245 : 149 : 96',
    examPoints: 'MnO2作催化剂。如果将氯酸钾换成高锰酸钾无需再加催化剂。'
  },
  {
    id: 'h2o_electrolysis',
    name: '水的电解反应',
    chapter: '第四单元 自然界的水',
    rawEquation: '2H2O ===(通电)=== 2H2↑ + O2↑',
    simplifiedEquation: '2H2O=2H2+O2',
    reactants: ['H2O'],
    products: ['H2', 'O2'],
    condition: '通电',
    reactionType: '分解反应',
    phenomenon: '两极均产生无色气泡。正极气体能使带火星木条复燃（氧气）；负极气体能燃烧发出淡蓝色火焰（氢气）；正负极气体体积比约为 1 : 2，质量比约为 8 : 1。',
    leftFormulaMass: 2 * 18, // 36
    rightFormulaMass: 4 + 32, // 36
    massRatioDetails: 'm(H2O) : m(H2) : m(O2) = 36 : 4 : 32 = 9 : 1 : 8，V(正极O2) : V(负极H2) = 1 : 2 (口诀: 正氧负氢, 氢二氧一)',
    examPoints: '水中常加入少量硫酸钠或氢氧化钠以增强导电性。该实验证明水是由氢元素和氧元素组成的（化学反应前后元素种类不变）。'
  },

  // ================= 单元 6：碳和碳的氧化物 =================
  {
    id: 'co_o2',
    name: '一氧化碳燃烧',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: '2CO + O2 ===(点燃)=== 2CO2',
    simplifiedEquation: '2CO+O2=2CO2',
    reactants: ['CO', 'O2'],
    products: ['CO2'],
    condition: '点燃',
    reactionType: '化合反应',
    phenomenon: '安静燃烧，产生纯净的蓝色火焰，放出热量，生成使澄清石灰水变浑浊的气体。',
    leftFormulaMass: 2 * 28 + 32, // 88
    rightFormulaMass: 2 * 44, // 88
    massRatioDetails: 'm(CO) : m(O2) : m(CO2) = 56 : 32 : 88 = 7 : 4 : 11',
    examPoints: '煤炉上方蓝色火焰即为CO燃烧。CO具有可燃性与还原性，但极易与血液中的血红蛋白结合导致缺氧窒息（煤气中毒）。点燃前需验纯。'
  },
  {
    id: 'c_cuo',
    name: '木炭还原氧化铜',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'C + 2CuO ===(高温)=== 2Cu + CO2↑',
    simplifiedEquation: 'C+2CuO=2Cu+CO2',
    reactants: ['C', 'CuO'],
    products: ['Cu', 'CO2'],
    condition: '高温',
    reactionType: '置换反应',
    phenomenon: '黑色固体粉末逐渐变成光亮的红色金属，生成的气体使澄清石灰水变浑浊。',
    leftFormulaMass: 12 + 2 * (64 + 16), // 12 + 160 = 172
    rightFormulaMass: 2 * 64 + 44, // 128 + 44 = 172
    massRatioDetails: 'm(C) : m(CuO) : m(Cu) : m(CO2) = 12 : 160 : 128 : 44 = 3 : 40 : 32 : 11',
    examPoints: 'C表现还原性，CuO表现氧化性。酒精灯火焰上加网罩以集中热量提高温度。实验完毕先移出盛石灰水导管，再熄灭酒精灯。'
  },
  {
    id: 'c_fe2o3',
    name: '木炭还原氧化铁',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: '3C + 2Fe2O3 ===(高温)=== 4Fe + 3CO2↑',
    simplifiedEquation: '3C+2Fe2O3=4Fe+3CO2',
    reactants: ['C', 'Fe2O3'],
    products: ['Fe', 'CO2'],
    condition: '高温',
    reactionType: '置换反应',
    phenomenon: '红棕色粉末逐渐变为黑色，生成气体使澄清石灰水变浑浊。',
    leftFormulaMass: 3 * 12 + 2 * 160, // 36 + 320 = 356
    rightFormulaMass: 4 * 56 + 3 * 44, // 224 + 132 = 356
    massRatioDetails: 'm(C) : m(Fe2O3) : m(Fe) : m(CO2) = 36 : 320 : 224 : 132 = 9 : 80 : 56 : 33',
    examPoints: '古代冶铁炼铁基本原理之一。'
  },
  {
    id: 'c_co2',
    name: '碳与二氧化碳高温化合',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'C + CO2 ===(高温)=== 2CO',
    simplifiedEquation: 'C+CO2=2CO',
    reactants: ['C', 'CO2'],
    products: ['CO'],
    condition: '高温',
    reactionType: '化合反应',
    phenomenon: '黑色木炭在高温下与二氧化碳反应吸收热量（吸热反应），生成一氧化碳。',
    leftFormulaMass: 12 + 44, // 56
    rightFormulaMass: 2 * 28, // 56
    massRatioDetails: 'm(C) : m(CO2) : m(CO) = 12 : 44 : 56 = 3 : 11 : 14',
    examPoints: '典型的吸热化合反应。高炉炼铁中在炉身提供还原剂 CO。'
  },
  {
    id: 'co2_h2o',
    name: '二氧化碳溶于水并反应',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'CO2 + H2O === H2CO3',
    simplifiedEquation: 'CO2+H2O=H2CO3',
    reactants: ['CO2', 'H2O'],
    products: ['H2CO3'],
    condition: '常温',
    reactionType: '化合反应',
    phenomenon: '二氧化碳通入紫色石蕊试液中，紫色石蕊变红（生成碳酸 H2CO3）。',
    leftFormulaMass: 44 + 18, // 62
    rightFormulaMass: 2 + 12 + 48, // 62
    massRatioDetails: 'm(CO2) : m(H2O) : m(H2CO3) = 44 : 18 : 62 = 22 : 9 : 31',
    examPoints: '说明酸性的是碳酸（H2CO3），二氧化碳本身不能使紫色石蕊变红。'
  },
  {
    id: 'h2co3_decomp',
    name: '碳酸不稳定受热分解',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'H2CO3 === H2O + CO2↑',
    simplifiedEquation: 'H2CO3=H2O+CO2',
    reactants: ['H2CO3'],
    products: ['H2O', 'CO2'],
    condition: '常温/微热',
    reactionType: '分解反应',
    phenomenon: '变红的石蕊试液微热后，红色褪去重新恢复紫色，并有细小气泡逸出。',
    leftFormulaMass: 62,
    rightFormulaMass: 18 + 44, // 62
    massRatioDetails: 'm(H2CO3) : m(H2O) : m(CO2) = 62 : 18 : 44 = 31 : 9 : 22',
    examPoints: '证明碳酸很不稳定，常温或稍微受热即可分解释放二氧化碳。'
  },
  {
    id: 'co2_caoh2',
    name: '二氧化碳使澄清石灰水变浑浊',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'CO2 + Ca(OH)2 === CaCO3↓ + H2O',
    simplifiedEquation: 'CO2+Ca(OH)2=CaCO3+H2O',
    reactants: ['CO2', 'Ca(OH)2'],
    products: ['CaCO3', 'H2O'],
    condition: '常温',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '无色澄清石灰水产生白色沉淀并逐渐变浑浊。',
    leftFormulaMass: 44 + 74, // 118
    rightFormulaMass: 100 + 18, // 118
    massRatioDetails: 'm(CO2) : m(Ca(OH)2) : m(CaCO3) : m(H2O) = 44 : 74 : 100 : 18 = 22 : 37 : 50 : 9',
    examPoints: '实验室检验二氧化碳气体标准方法。盛放石灰水的试剂瓶内壁白膜主要成分是CaCO3，可用稀盐酸清洗。'
  },
  {
    id: 'caco3_hcl',
    name: '实验室制取二氧化碳（大理石与稀盐酸）',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'CaCO3 + 2HCl === CaCl2 + H2O + CO2↑',
    simplifiedEquation: 'CaCO3+2HCl=CaCl2+H2O+CO2',
    reactants: ['CaCO3', 'HCl'],
    products: ['CaCl2', 'H2O', 'CO2'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '白色大理石/石灰石表面产生大量气泡并逐渐溶解，生成能使澄清石灰水变浑浊的气体。',
    leftFormulaMass: 100 + 2 * 36.5, // 173
    rightFormulaMass: (40 + 71) + 18 + 44, // 111 + 18 + 44 = 173
    massRatioDetails: 'm(CaCO3) : m(HCl) : m(CaCl2) : m(CO2) = 100 : 73 : 111 : 44',
    examPoints: '不能用浓盐酸（易挥发导致CO2不纯混有HCl气体）；不能用稀硫酸（生成微溶的CaSO4覆盖在表面阻碍反应进行）；不能用碳酸钠粉末（反应过快无法收集）。'
  },
  {
    id: 'na2co3_hcl',
    name: '碳酸钠与稀盐酸反应',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'Na2CO3 + 2HCl === 2NaCl + H2O + CO2↑',
    simplifiedEquation: 'Na2CO3+2HCl=2NaCl+H2O+CO2',
    reactants: ['Na2CO3', 'HCl'],
    products: ['NaCl', 'H2O', 'CO2'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '白色粉末剧烈产生大量气泡，迅速溶解。泡沫灭火器早期反应原理。',
    leftFormulaMass: (23 * 2 + 12 + 48) + 73, // 106 + 73 = 179
    rightFormulaMass: 2 * 58.5 + 18 + 44, // 117 + 62 = 179
    massRatioDetails: 'm(Na2CO3) : m(HCl) : m(NaCl) : m(CO2) = 106 : 73 : 117 : 44',
    examPoints: '常用于除杂或灭火器原理；检验碳酸根离子（CO3²⁻）：加稀盐酸，产生使澄清石灰水变浑浊的气体。'
  },
  {
    id: 'nahco3_hcl',
    name: '碳酸氢钠与稀盐酸反应（治疗胃酸过多）',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'NaHCO3 + HCl === NaCl + H2O + CO2↑',
    simplifiedEquation: 'NaHCO3+HCl=NaCl+H2O+CO2',
    reactants: ['NaHCO3', 'HCl'],
    products: ['NaCl', 'H2O', 'CO2'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '产生大量无色气泡，白色固体迅速溶解。小苏打中和胃酸原理。',
    leftFormulaMass: 84 + 36.5, // 120.5
    rightFormulaMass: 58.5 + 18 + 44, // 120.5
    massRatioDetails: 'm(NaHCO3) : m(HCl) : m(NaCl) : m(CO2) = 84 : 36.5 : 58.5 : 44',
    examPoints: '小苏打（NaHCO3）是发酵粉主要成分，也是治疗胃酸过多的药物。'
  },
  {
    id: 'caco3_calcine',
    name: '工业高温煅烧石灰石制生石灰',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'CaCO3 ===(高温)=== CaO + CO2↑',
    simplifiedEquation: 'CaCO3=CaO+CO2',
    reactants: ['CaCO3'],
    products: ['CaO', 'CO2'],
    condition: '高温',
    reactionType: '分解反应',
    phenomenon: '石灰石在高温（900℃~1000℃）下分解，释放二氧化碳气体，生成白色的氧化钙固体。',
    leftFormulaMass: 100,
    rightFormulaMass: 56 + 44, // 100
    massRatioDetails: 'm(CaCO3) : m(CaO) : m(CO2) = 100 : 56 : 44 = 25 : 14 : 11',
    examPoints: '工业制取二氧化碳与生石灰（氧化钙 CaO）的标准方法。'
  },
  {
    id: 'cao_h2o',
    name: '生石灰与水反应（熟化放热）',
    chapter: '第七单元 燃料及其利用',
    rawEquation: 'CaO + H2O === Ca(OH)2',
    simplifiedEquation: 'CaO+H2O=Ca(OH)2',
    reactants: ['CaO', 'H2O'],
    products: ['Ca(OH)2'],
    condition: '常温',
    reactionType: '化合反应',
    phenomenon: '放出大量的热（水甚至沸腾），块状固体迅速膨胀碎裂变成白色的粉末状熟石灰。',
    leftFormulaMass: 56 + 18, // 74
    rightFormulaMass: 74,
    massRatioDetails: 'm(CaO) : m(H2O) : m(Ca(OH)2) = 56 : 18 : 74 = 28 : 9 : 37',
    examPoints: '放热反应典型代表（自热火锅自发热包原理）；生石灰可用作食品干燥剂（吸水变质为氢氧化钙）。'
  },
  {
    id: 'co_cuo',
    name: '一氧化碳还原氧化铜',
    chapter: '第六单元 碳和碳的氧化物',
    rawEquation: 'CO + CuO ===(△)=== Cu + CO2',
    simplifiedEquation: 'CO+CuO=Cu+CO2',
    reactants: ['CO', 'CuO'],
    products: ['Cu', 'CO2'],
    condition: '加热',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '黑色粉末逐渐变成光亮的红色固体，产生的气体使澄清石灰水变浑浊。',
    leftFormulaMass: 28 + 80, // 108
    rightFormulaMass: 64 + 44, // 108
    massRatioDetails: 'm(CO) : m(CuO) : m(Cu) : m(CO2) = 28 : 80 : 64 : 44 = 7 : 20 : 16 : 11',
    examPoints: '操作顺序口诀：早出晚归（实验开始先通CO排空气再加热，实验结束先撤酒精灯继续通CO至冷却）；尾气必须用酒精灯点燃或气囊收集，防止有毒CO排入空气。'
  },
  {
    id: 'fe2o3_co',
    name: '工业高炉炼铁（一氧化碳还原氧化铁）',
    chapter: '第八单元 金属和金属材料',
    rawEquation: '3CO + Fe2O3 ===(高温)=== 2Fe + 3CO2',
    simplifiedEquation: '3CO+Fe2O3=2Fe+3CO2',
    reactants: ['CO', 'Fe2O3'],
    products: ['Fe', 'CO2'],
    condition: '高温',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '红棕色粉末逐渐变为黑色（铁粉），生成的气体使澄清石灰水变浑浊。尾气燃烧产生淡蓝色火焰。',
    leftFormulaMass: 3 * 28 + 160, // 84 + 160 = 244
    rightFormulaMass: 2 * 56 + 3 * 44, // 112 + 132 = 244
    massRatioDetails: 'm(CO) : m(Fe2O3) : m(Fe) : m(CO2) = 84 : 160 : 112 : 132 = 21 : 40 : 28 : 33',
    examPoints: '现代高炉炼铁核心化学反应。由于反应物与生成物均为两种化合物，因此不是置换反应！属于氧化还原反应。'
  },
  {
    id: 'fe3o4_co',
    name: '一氧化碳还原四氧化三铁',
    chapter: '第八单元 金属和金属材料',
    rawEquation: '4CO + Fe3O4 ===(高温)=== 3Fe + 4CO2',
    simplifiedEquation: '4CO+Fe3O4=3Fe+4CO2',
    reactants: ['CO', 'Fe3O4'],
    products: ['Fe', 'CO2'],
    condition: '高温',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '黑色固体粉末还原成黑色单质铁，生成使澄清石灰水变浑浊的气体。',
    leftFormulaMass: 4 * 28 + 232, // 112 + 232 = 344
    rightFormulaMass: 3 * 56 + 4 * 44, // 168 + 176 = 344
    massRatioDetails: 'm(CO) : m(Fe3O4) : m(Fe) : m(CO2) = 112 : 232 : 168 : 176 = 14 : 29 : 21 : 22',
    examPoints: '磁铁矿炼铁的主要反应。'
  },

  // ================= 单元 7：燃料及其利用 =================
  {
    id: 'ch4_o2',
    name: '甲烷（天然气/沼气）燃烧',
    chapter: '第七单元 燃料及其利用',
    rawEquation: 'CH4 + 2O2 ===(点燃)=== CO2 + 2H2O',
    simplifiedEquation: 'CH4+2O2=CO2+2H2O',
    reactants: ['CH4', 'O2'],
    products: ['CO2', 'H2O'],
    condition: '点燃',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '产生明亮的蓝色火焰，放出大量的热，干燥烧杯内壁有水雾，向烧杯中倒入澄清石灰水变浑浊。',
    leftFormulaMass: 16 + 2 * 32, // 80
    rightFormulaMass: 44 + 2 * 18, // 80
    massRatioDetails: 'm(CH4) : m(O2) : m(CO2) : m(H2O) = 16 : 64 : 44 : 36 = 4 : 16 : 11 : 9',
    examPoints: '天然气、沼气、可燃冰、瓦斯的主要成分是甲烷（CH4）。最简单的有机物。点燃前必须检验纯度。'
  },
  {
    id: 'c2h5oh_o2',
    name: '乙醇（酒精）充分燃烧',
    chapter: '第七单元 燃料及其利用',
    rawEquation: 'C2H5OH + 3O2 ===(点燃)=== 2CO2 + 3H2O',
    simplifiedEquation: 'C2H5OH+3O2=2CO2+3H2O',
    reactants: ['C2H5OH', 'O2'],
    products: ['CO2', 'H2O'],
    condition: '点燃',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '安静燃烧，产生淡蓝色火焰，放出大量的热。',
    leftFormulaMass: 46 + 3 * 32, // 46 + 96 = 142
    rightFormulaMass: 2 * 44 + 3 * 18, // 88 + 54 = 142
    massRatioDetails: 'm(C2H5OH) : m(O2) : m(CO2) : m(H2O) = 46 : 96 : 88 : 54 = 23 : 48 : 44 : 27',
    examPoints: '酒精属于可再生绿色能源，乙醇汽油能减少有害气体排放。'
  },

  // ================= 单元 8：金属和金属材料 =================
  {
    id: 'zn_h2so4',
    name: '实验室制取氢气（锌与稀硫酸）',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Zn + H2SO4 === ZnSO4 + H2↑',
    simplifiedEquation: 'Zn+H2SO4=ZnSO4+H2',
    reactants: ['Zn', 'H2SO4'],
    products: ['ZnSO4', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '锌粒表面持续平稳产生大量无色气泡，锌粒逐渐溶解，放热。',
    leftFormulaMass: 65 + 98, // 163
    rightFormulaMass: (65 + 32 + 64) + 2, // 161 + 2 = 163
    massRatioDetails: 'm(Zn) : m(H2SO4) : m(ZnSO4) : m(H2) = 65 : 98 : 161 : 2',
    examPoints: '实验室制氢气首选反应：反应速率适中，便于收集；若用盐酸会挥发HCl气体使氢气不纯。'
  },
  {
    id: 'zn_hcl',
    name: '锌与稀盐酸反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Zn + 2HCl === ZnCl2 + H2↑',
    simplifiedEquation: 'Zn+2HCl=ZnCl2+H2',
    reactants: ['Zn', 'HCl'],
    products: ['ZnCl2', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '锌粒表面产生大量气泡，锌粒逐渐减少。',
    leftFormulaMass: 65 + 73, // 138
    rightFormulaMass: (65 + 71) + 2, // 136 + 2 = 138
    massRatioDetails: 'm(Zn) : m(HCl) : m(ZnCl2) : m(H2) = 65 : 73 : 136 : 2',
    examPoints: '金属与酸置换典型反应。'
  },
  {
    id: 'fe_h2so4',
    name: '铁与稀硫酸反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Fe + H2SO4 === FeSO4 + H2↑',
    simplifiedEquation: 'Fe+H2SO4=FeSO4+H2',
    reactants: ['Fe', 'H2SO4'],
    products: ['FeSO4', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '铁片表面缓慢产生细小气泡，溶液逐渐由无色变为浅绿色（Fe²⁺）。',
    leftFormulaMass: 56 + 98, // 154
    rightFormulaMass: (56 + 32 + 64) + 2, // 152 + 2 = 154
    massRatioDetails: 'm(Fe) : m(H2SO4) : m(FeSO4) : m(H2) = 56 : 98 : 152 : 2 = 28 : 49 : 76 : 1',
    examPoints: '铁发生置换反应生成+2价亚铁盐，溶液浅绿色。不可写成 Fe2(SO4)3！'
  },
  {
    id: 'fe_hcl',
    name: '铁与稀盐酸反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Fe + 2HCl === FeCl2 + H2↑',
    simplifiedEquation: 'Fe+2HCl=FeCl2+H2',
    reactants: ['Fe', 'HCl'],
    products: ['FeCl2', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '铁钉表面产生气泡，溶液由无色逐渐变成浅绿色。',
    leftFormulaMass: 56 + 73, // 129
    rightFormulaMass: (56 + 71) + 2, // 127 + 2 = 129
    massRatioDetails: 'm(Fe) : m(HCl) : m(FeCl2) : m(H2) = 56 : 73 : 127 : 2',
    examPoints: '生成物必须是 FeCl2（氯化亚铁），严禁写成 FeCl3。'
  },
  {
    id: 'mg_h2so4',
    name: '镁与稀硫酸剧烈反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Mg + H2SO4 === MgSO4 + H2↑',
    simplifiedEquation: 'Mg+H2SO4=MgSO4+H2',
    reactants: ['Mg', 'H2SO4'],
    products: ['MgSO4', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '镁带剧烈反应，产生大量气泡，迅速溶解，试管壁发烫。',
    leftFormulaMass: 24 + 98, // 122
    rightFormulaMass: (24 + 32 + 64) + 2, // 120 + 2 = 122
    massRatioDetails: 'm(Mg) : m(H2SO4) : m(MgSO4) : m(H2) = 24 : 98 : 120 : 2 = 12 : 49 : 60 : 1',
    examPoints: '镁的活动性极强，反应速度过快不易控制，一般不用来实验室制取气体。'
  },
  {
    id: 'mg_hcl',
    name: '镁与稀盐酸反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Mg + 2HCl === MgCl2 + H2↑',
    simplifiedEquation: 'Mg+2HCl=MgCl2+H2',
    reactants: ['Mg', 'HCl'],
    products: ['MgCl2', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '反应极剧烈，瞬间放出大量气体，放热。',
    leftFormulaMass: 24 + 73, // 97
    rightFormulaMass: (24 + 71) + 2, // 95 + 2 = 97
    massRatioDetails: 'm(Mg) : m(HCl) : m(MgCl2) : m(H2) = 24 : 73 : 95 : 2',
    examPoints: '验证金属活动性强弱的典型对比实验。'
  },
  {
    id: 'al_h2so4',
    name: '铝与稀硫酸反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: '2Al + 3H2SO4 === Al2(SO4)3 + 3H2↑',
    simplifiedEquation: '2Al+3H2SO4=Al2(SO4)3+3H2',
    reactants: ['Al', 'H2SO4'],
    products: ['Al2(SO4)3', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '起初气泡较慢（氧化膜反应），去除氧化膜后剧烈产生气泡并放出热量。',
    leftFormulaMass: 2 * 27 + 3 * 98, // 54 + 294 = 348
    rightFormulaMass: (27 * 2 + 3 * 96) + 3 * 2, // 342 + 6 = 348
    massRatioDetails: 'm(Al) : m(H2SO4) : m(Al2(SO4)3) : m(H2) = 54 : 294 : 342 : 6 = 9 : 49 : 57 : 1',
    examPoints: '做铝与酸反应实验前，必须先用砂纸打磨铝片除去表面的氧化铝保护膜。'
  },
  {
    id: 'al_hcl',
    name: '铝与稀盐酸反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: '2Al + 6HCl === 2AlCl3 + 3H2↑',
    simplifiedEquation: '2Al+6HCl=2AlCl3+3H2',
    reactants: ['Al', 'HCl'],
    products: ['AlCl3', 'H2'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '产生大量气泡，放出大量热。',
    leftFormulaMass: 2 * 27 + 6 * 36.5, // 54 + 219 = 273
    rightFormulaMass: 2 * (27 + 106.5) + 3 * 2, // 267 + 6 = 273
    massRatioDetails: 'm(Al) : m(HCl) : m(AlCl3) : m(H2) = 54 : 219 : 267 : 6 = 18 : 73 : 89 : 2',
    examPoints: '铝显+3价，氯化铝化学式为 AlCl3。'
  },
  {
    id: 'fe_cuso4',
    name: '铁与硫酸铜溶液置换（古代湿法炼铜）',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Fe + CuSO4 === FeSO4 + Cu',
    simplifiedEquation: 'Fe+CuSO4=FeSO4+Cu',
    reactants: ['Fe', 'CuSO4'],
    products: ['FeSO4', 'Cu'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '铁钉表面覆盖一层红色的铜单质，溶液由蓝色（Cu²⁺）逐渐变成浅绿色（Fe²⁺）。',
    leftFormulaMass: 56 + (64 + 32 + 64), // 56 + 160 = 216
    rightFormulaMass: (56 + 32 + 64) + 64, // 152 + 64 = 216
    massRatioDetails: 'm(Fe) : m(CuSO4) : m(FeSO4) : m(Cu) = 56 : 160 : 152 : 64 = 7 : 20 : 19 : 8',
    examPoints: '“曾青得铁则化为铜”是西汉时期我国劳动人民发明的湿法冶金术；常用于验证质量守恒定律（反应在敞口烧杯中天平依然平衡）。'
  },
  {
    id: 'al_cuso4',
    name: '铝与硫酸铜溶液反应',
    chapter: '第八单元 金属和金属材料',
    rawEquation: '2Al + 3CuSO4 === Al2(SO4)3 + 3Cu',
    simplifiedEquation: '2Al+3CuSO4=Al2(SO4)3+3Cu',
    reactants: ['Al', 'CuSO4'],
    products: ['Al2(SO4)3', 'Cu'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '铝丝表面附着红色物质，蓝色溶液逐渐变浅至无色。',
    leftFormulaMass: 54 + 3 * 160, // 534
    rightFormulaMass: 342 + 3 * 64, // 534
    massRatioDetails: 'm(Al) : m(CuSO4) : m(Al2(SO4)3) : m(Cu) = 54 : 480 : 342 : 192 = 9 : 80 : 57 : 32',
    examPoints: '验证金属活动性顺序：Al > Cu。'
  },
  {
    id: 'cu_agno3',
    name: '铜与硝酸银溶液置换',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'Cu + 2AgNO3 === Cu(NO3)2 + 2Ag',
    simplifiedEquation: 'Cu+2AgNO3=Cu(NO3)2+2Ag',
    reactants: ['Cu', 'AgNO3'],
    products: ['Cu(NO3)2', 'Ag'],
    condition: '常温',
    reactionType: '置换反应',
    phenomenon: '光亮紫红色的铜丝表面覆盖一层银白色晶体（白银），无色溶液逐渐变为蓝色。',
    leftFormulaMass: 64 + 2 * (108 + 14 + 48), // 64 + 340 = 404
    rightFormulaMass: (64 + 2 * 62) + 2 * 108, // 188 + 216 = 404
    massRatioDetails: 'm(Cu) : m(AgNO3) : m(Cu(NO3)2) : m(Ag) = 64 : 340 : 188 : 216 = 16 : 85 : 47 : 54',
    examPoints: '证明铜的金属活动性强于银（Cu > Ag）。'
  },
  {
    id: 'h2_cuo',
    name: '氢气还原氧化铜',
    chapter: '第八单元 金属和金属材料',
    rawEquation: 'H2 + CuO ===(△)=== Cu + H2O',
    simplifiedEquation: 'H2+CuO=Cu+H2O',
    reactants: ['H2', 'CuO'],
    products: ['Cu', 'H2O'],
    condition: '加热',
    reactionType: '置换反应',
    phenomenon: '黑色粉末逐渐变成光亮的红色铜，试管口内壁有水珠生成。',
    leftFormulaMass: 2 + 80, // 82
    rightFormulaMass: 64 + 18, // 82
    massRatioDetails: 'm(H2) : m(CuO) : m(Cu) : m(H2O) = 2 : 80 : 64 : 18 = 1 : 40 : 32 : 9',
    examPoints: '操作注意通氢气排尽空气再加热，防止氢气与空气混合加热爆炸；反应完毕继续通氢气直至试管冷却，防止生成的热铜重新被空气氧化。'
  },

  // ================= 单元 10：酸和碱 =================
  {
    id: 'fe2o3_hcl',
    name: '稀盐酸除铁锈（氧化铁与盐酸）',
    chapter: '第十单元 酸和碱',
    rawEquation: 'Fe2O3 + 6HCl === 2FeCl3 + 3H2O',
    simplifiedEquation: 'Fe2O3+6HCl=2FeCl3+3H2O',
    reactants: ['Fe2O3', 'HCl'],
    products: ['FeCl3', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '铁锈（红棕色固体）逐渐溶解消失，溶液由无色逐渐变成黄色（Fe³⁺）。',
    leftFormulaMass: 160 + 6 * 36.5, // 160 + 219 = 379
    rightFormulaMass: 2 * (56 + 106.5) + 3 * 18, // 325 + 54 = 379
    massRatioDetails: 'm(Fe2O3) : m(HCl) : m(FeCl3) : m(H2O) = 160 : 219 : 325 : 54',
    examPoints: '除铁锈时不能将铁制品长时间浸泡在酸中，因为铁锈反应完后，内部的铁单质会继续与酸反应产生氢气而腐蚀铁制品。'
  },
  {
    id: 'fe2o3_h2so4',
    name: '稀硫酸除铁锈（氧化铁与硫酸）',
    chapter: '第十单元 酸和碱',
    rawEquation: 'Fe2O3 + 3H2SO4 === Fe2(SO4)3 + 3H2O',
    simplifiedEquation: 'Fe2O3+3H2SO4=Fe2(SO4)3+3H2O',
    reactants: ['Fe2O3', 'H2SO4'],
    products: ['Fe2(SO4)3', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '红棕色铁锈溶解，溶液由无色逐渐变为黄色。',
    leftFormulaMass: 160 + 3 * 98, // 160 + 294 = 454
    rightFormulaMass: (112 + 288) + 54, // 400 + 54 = 454
    massRatioDetails: 'm(Fe2O3) : m(H2SO4) : m(Fe2(SO4)3) : m(H2O) = 160 : 294 : 400 : 54 = 80 : 147 : 200 : 27',
    examPoints: '工业上广泛用硫酸酸洗除锈。'
  },
  {
    id: 'cuo_h2so4',
    name: '氧化铜与稀硫酸反应',
    chapter: '第十单元 酸和碱',
    rawEquation: 'CuO + H2SO4 === CuSO4 + H2O',
    simplifiedEquation: 'CuO+H2SO4=CuSO4+H2O',
    reactants: ['CuO', 'H2SO4'],
    products: ['CuSO4', 'H2O'],
    condition: '常温/微热',
    reactionType: '复分解反应',
    phenomenon: '黑色粉末逐渐溶解，无色溶液变成明亮的蓝色（Cu²⁺）。',
    leftFormulaMass: 80 + 98, // 178
    rightFormulaMass: 160 + 18, // 178
    massRatioDetails: 'm(CuO) : m(H2SO4) : m(CuSO4) : m(H2O) = 80 : 98 : 160 : 18 = 40 : 49 : 80 : 9',
    examPoints: '酸与金属氧化物发生复分解反应生成盐和水。'
  },
  {
    id: 'cuo_hcl',
    name: '氧化铜与稀盐酸反应',
    chapter: '第十单元 酸和碱',
    rawEquation: 'CuO + 2HCl === CuCl2 + H2O',
    simplifiedEquation: 'CuO+2HCl=CuCl2+H2O',
    reactants: ['CuO', 'HCl'],
    products: ['CuCl2', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '黑色粉末逐渐溶解，溶液呈蓝绿色。',
    leftFormulaMass: 80 + 73, // 153
    rightFormulaMass: 135 + 18, // 153
    massRatioDetails: 'm(CuO) : m(HCl) : m(CuCl2) : m(H2O) = 80 : 73 : 135 : 18',
    examPoints: '金属氧化物基本化学通性。'
  },
  {
    id: 'naoh_hcl',
    name: '氢氧化钠与稀盐酸（酸碱中和反应）',
    chapter: '第十单元 酸和碱',
    rawEquation: 'NaOH + HCl === NaCl + H2O',
    simplifiedEquation: 'NaOH+HCl=NaCl+H2O',
    reactants: ['NaOH', 'HCl'],
    products: ['NaCl', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '反应无明显外观现象，需滴加酚酞试液指示（红色逐渐褪为无色），放热。',
    leftFormulaMass: 40 + 36.5, // 76.5
    rightFormulaMass: 58.5 + 18, // 76.5
    massRatioDetails: 'm(NaOH) : m(HCl) : m(NaCl) : m(H2O) = 40 : 36.5 : 58.5 : 18',
    examPoints: '中和反应本质是酸中的氢离子与碱中的氢氧根离子结合生成水分子：H⁺ + OH⁻ === H₂O。中和反应属于复分解反应。'
  },
  {
    id: 'naoh_h2so4',
    name: '氢氧化钠与稀硫酸反应',
    chapter: '第十单元 酸和碱',
    rawEquation: '2NaOH + H2SO4 === Na2SO4 + 2H2O',
    simplifiedEquation: '2NaOH+H2SO4=Na2SO4+2H2O',
    reactants: ['NaOH', 'H2SO4'],
    products: ['Na2SO4', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '无明显外观现象，放热。',
    leftFormulaMass: 2 * 40 + 98, // 178
    rightFormulaMass: 142 + 2 * 18, // 178
    massRatioDetails: 'm(NaOH) : m(H2SO4) : m(Na2SO4) : m(H2O) = 80 : 98 : 142 : 36 = 40 : 49 : 71 : 18',
    examPoints: '中和反应。'
  },
  {
    id: 'caoh2_hcl',
    name: '氢氧化钙与稀盐酸反应',
    chapter: '第十单元 酸和碱',
    rawEquation: 'Ca(OH)2 + 2HCl === CaCl2 + 2H2O',
    simplifiedEquation: 'Ca(OH)2+2HCl=CaCl2+2H2O',
    reactants: ['Ca(OH)2', 'HCl'],
    products: ['CaCl2', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '悬浊的石灰乳滴加稀盐酸后逐渐变澄清。',
    leftFormulaMass: 74 + 73, // 147
    rightFormulaMass: 111 + 36, // 147
    massRatioDetails: 'm(Ca(OH)2) : m(HCl) : m(CaCl2) : m(H2O) = 74 : 73 : 111 : 36',
    examPoints: '农业上常用于改良酸性土壤（撒熟石灰）。'
  },
  {
    id: 'aloh3_hcl',
    name: '氢氧化铝中和胃酸',
    chapter: '第十单元 酸和碱',
    rawEquation: 'Al(OH)3 + 3HCl === AlCl3 + 3H2O',
    simplifiedEquation: 'Al(OH)3+3HCl=AlCl3+3H2O',
    reactants: ['Al(OH)3', 'HCl'],
    products: ['AlCl3', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '白色沉淀溶解，生成无色溶液。',
    leftFormulaMass: 78 + 3 * 36.5, // 187.5
    rightFormulaMass: 133.5 + 54, // 187.5
    massRatioDetails: 'm(Al(OH)3) : m(HCl) : m(AlCl3) : m(H2O) = 78 : 109.5 : 133.5 : 54',
    examPoints: '含氢氧化铝的抗酸胃药中和过量胃酸化学原理。'
  },
  {
    id: 'mgoh2_hcl',
    name: '氢氧化镁中和胃酸',
    chapter: '第十单元 酸和碱',
    rawEquation: 'Mg(OH)2 + 2HCl === MgCl2 + 2H2O',
    simplifiedEquation: 'Mg(OH)2+2HCl=MgCl2+2H2O',
    reactants: ['Mg(OH)2', 'HCl'],
    products: ['MgCl2', 'H2O'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '白色沉淀逐渐溶解。',
    leftFormulaMass: 58 + 73, // 131
    rightFormulaMass: 95 + 36, // 131
    massRatioDetails: 'm(Mg(OH)2) : m(HCl) : m(MgCl2) : m(H2O) = 58 : 73 : 95 : 36',
    examPoints: '医用胃药（镁乳）中和胃酸。'
  },
  {
    id: 'naoh_co2',
    name: '氢氧化钠吸收二氧化碳（烧碱在空气中变质）',
    chapter: '第十单元 酸和碱',
    rawEquation: '2NaOH + CO2 === Na2CO3 + H2O',
    simplifiedEquation: '2NaOH+CO2=Na2CO3+H2O',
    reactants: ['NaOH', 'CO2'],
    products: ['Na2CO3', 'H2O'],
    condition: '常温',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '无明显外观现象，密闭矿泉水瓶中反应会使塑料瓶迅速变瘪。',
    leftFormulaMass: 80 + 44, // 124
    rightFormulaMass: 106 + 18, // 124
    massRatioDetails: 'm(NaOH) : m(CO2) : m(Na2CO3) : m(H2O) = 80 : 44 : 106 : 18 = 40 : 22 : 53 : 9',
    examPoints: '氢氧化钠必须密封保存：①易吸水潮解；②易与空气中的CO2反应变质生成Na2CO3。检验是否变质加稀盐酸看有无气泡。'
  },
  {
    id: 'naoh_so2',
    name: '氢氧化钠吸收二氧化硫工业尾气',
    chapter: '第十单元 酸和碱',
    rawEquation: '2NaOH + SO2 === Na2SO3 + H2O',
    simplifiedEquation: '2NaOH+SO2=Na2SO3+H2O',
    reactants: ['NaOH', 'SO2'],
    products: ['Na2SO3', 'H2O'],
    condition: '常温',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '吸收有刺激性气味的SO2气体，生成亚硫酸钠。',
    leftFormulaMass: 80 + 64, // 144
    rightFormulaMass: (46 + 32 + 48) + 18, // 126 + 18 = 144
    massRatioDetails: 'm(NaOH) : m(SO2) : m(Na2SO3) : m(H2O) = 80 : 64 : 126 : 18 = 40 : 32 : 63 : 9',
    examPoints: '工业烟气脱硫、实验室硫燃烧后吸收废气防止酸雨。'
  },
  {
    id: 'naoh_so3',
    name: '氢氧化钠吸收三氧化硫',
    chapter: '第十单元 酸和碱',
    rawEquation: '2NaOH + SO3 === Na2SO4 + H2O',
    simplifiedEquation: '2NaOH+SO3=Na2SO4+H2O',
    reactants: ['NaOH', 'SO3'],
    products: ['Na2SO4', 'H2O'],
    condition: '常温',
    reactionType: '氧化还原反应 / 其他',
    phenomenon: '吸收SO3生成硫酸钠和水。',
    leftFormulaMass: 80 + 80, // 160
    rightFormulaMass: 142 + 18, // 160
    massRatioDetails: 'm(NaOH) : m(SO3) : m(Na2SO4) : m(H2O) = 80 : 80 : 142 : 18 = 40 : 40 : 71 : 9',
    examPoints: '非金属氧化物与碱反应通性。'
  },
  {
    id: 'na2co3_caoh2',
    name: '碳酸钠与熟石灰制烧碱（苛化法）',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'Na2CO3 + Ca(OH)2 === CaCO3↓ + 2NaOH',
    simplifiedEquation: 'Na2CO3+Ca(OH)2=CaCO3+2NaOH',
    reactants: ['Na2CO3', 'Ca(OH)2'],
    products: ['CaCO3', 'NaOH'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '澄清石灰水倒入碳酸钠溶液中，立即产生白色沉淀。',
    leftFormulaMass: 106 + 74, // 180
    rightFormulaMass: 100 + 2 * 40, // 180
    massRatioDetails: 'm(Na2CO3) : m(Ca(OH)2) : m(CaCO3) : m(NaOH) = 106 : 74 : 100 : 80 = 53 : 37 : 50 : 40',
    examPoints: '古代及近代工业制备氢氧化钠（烧碱）的重要方法。'
  },
  {
    id: 'cuso4_naoh',
    name: '硫酸铜与氢氧化钠反应',
    chapter: '第十单元 酸和碱',
    rawEquation: 'CuSO4 + 2NaOH === Cu(OH)2↓ + Na2SO4',
    simplifiedEquation: 'CuSO4+2NaOH=Cu(OH)2+Na2SO4',
    reactants: ['CuSO4', 'NaOH'],
    products: ['Cu(OH)2', 'Na2SO4'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '蓝色硫酸铜溶液与无色烧碱反应，立即产生蓝色絮状沉淀（Cu(OH)2）。',
    leftFormulaMass: 160 + 80, // 240
    rightFormulaMass: (64 + 34) + 142, // 98 + 142 = 240
    massRatioDetails: 'm(CuSO4) : m(NaOH) : m(Cu(OH)2) : m(Na2SO4) = 160 : 80 : 98 : 142 = 80 : 40 : 49 : 71',
    examPoints: '验证质量守恒定律经典反应。生成的氢氧化铜受热分解为黑色氧化铜与水。'
  },
  {
    id: 'fecl3_naoh',
    name: '氯化铁与氢氧化钠反应',
    chapter: '第十单元 酸和碱',
    rawEquation: 'FeCl3 + 3NaOH === Fe(OH)3↓ + 3NaCl',
    simplifiedEquation: 'FeCl3+3NaOH=Fe(OH)3+3NaCl',
    reactants: ['FeCl3', 'NaOH'],
    products: ['Fe(OH)3', 'NaCl'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '黄色氯化铁溶液中生成红褐色絮状沉淀（Fe(OH)3）。',
    leftFormulaMass: 162.5 + 120, // 282.5
    rightFormulaMass: (56 + 51) + 3 * 58.5, // 107 + 175.5 = 282.5
    massRatioDetails: 'm(FeCl3) : m(NaOH) : m(Fe(OH)3) : m(NaCl) = 162.5 : 120 : 107 : 175.5',
    examPoints: '红褐色沉淀是三价铁离子（Fe³⁺）的标志特征。'
  },
  {
    id: 'mgcl2_naoh',
    name: '氯化镁与氢氧化钠反应',
    chapter: '第十单元 酸和碱',
    rawEquation: 'MgCl2 + 2NaOH === Mg(OH)2↓ + 2NaCl',
    simplifiedEquation: 'MgCl2+2NaOH=Mg(OH)2+2NaCl',
    reactants: ['MgCl2', 'NaOH'],
    products: ['Mg(OH)2', 'NaCl'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '生成白色沉淀。',
    leftFormulaMass: 95 + 80, // 175
    rightFormulaMass: 58 + 117, // 175
    massRatioDetails: 'm(MgCl2) : m(NaOH) : m(Mg(OH)2) : m(NaCl) = 95 : 80 : 58 : 117',
    examPoints: '海水制镁重要中间步骤。'
  },
  {
    id: 'cuso4_baoh2',
    name: '硫酸铜与氢氧化钡反应（双沉淀）',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'CuSO4 + Ba(OH)2 === BaSO4↓ + Cu(OH)2↓',
    simplifiedEquation: 'CuSO4+Ba(OH)2=BaSO4+Cu(OH)2',
    reactants: ['CuSO4', 'Ba(OH)2'],
    products: ['BaSO4', 'Cu(OH)2'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '蓝色溶液中同时生成白色沉淀（BaSO4）和蓝色沉淀（Cu(OH)2），混合呈现淡蓝色浑浊。溶液导电性降至最低。',
    leftFormulaMass: 160 + (137 + 34), // 160 + 171 = 331
    rightFormulaMass: (137 + 96) + 98, // 233 + 98 = 331
    massRatioDetails: 'm(CuSO4) : m(Ba(OH)2) : m(BaSO4) : m(Cu(OH)2) = 160 : 171 : 233 : 98',
    examPoints: '初中罕见的同时产生两种沉淀的复分解反应。'
  },
  {
    id: 'h2so4_bacl2',
    name: '稀硫酸与氯化钡反应（检验硫酸根）',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'H2SO4 + BaCl2 === BaSO4↓ + 2HCl',
    simplifiedEquation: 'H2SO4+BaCl2=BaSO4+2HCl',
    reactants: ['H2SO4', 'BaCl2'],
    products: ['BaSO4', 'HCl'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '生成不溶于稀硝酸的白色沉淀（硫酸钡）。',
    leftFormulaMass: 98 + (137 + 71), // 98 + 208 = 306
    rightFormulaMass: 233 + 73, // 306
    massRatioDetails: 'm(H2SO4) : m(BaCl2) : m(BaSO4) : m(HCl) = 98 : 208 : 233 : 73',
    examPoints: '硫酸根离子（SO4²⁻）的检验：滴加氯化钡溶液生成白色沉淀，再滴加稀硝酸沉淀不溶解。'
  },
  {
    id: 'na2so4_bacl2',
    name: '硫酸钠与氯化钡反应',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'Na2SO4 + BaCl2 === BaSO4↓ + 2NaCl',
    simplifiedEquation: 'Na2SO4+BaCl2=BaSO4+2NaCl',
    reactants: ['Na2SO4', 'BaCl2'],
    products: ['BaSO4', 'NaCl'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '生成白色沉淀，不溶于稀硝酸。',
    leftFormulaMass: 142 + 208, // 350
    rightFormulaMass: 233 + 117, // 350
    massRatioDetails: 'm(Na2SO4) : m(BaCl2) : m(BaSO4) : m(NaCl) = 142 : 208 : 233 : 117',
    examPoints: '盐与盐发生复分解反应条件：反应物均可溶，生成物有沉淀。'
  },
  {
    id: 'hcl_agno3',
    name: '稀盐酸与硝酸银反应（检验氯离子）',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'HCl + AgNO3 === AgCl↓ + HNO3',
    simplifiedEquation: 'HCl+AgNO3=AgCl+HNO3',
    reactants: ['HCl', 'AgNO3'],
    products: ['AgCl', 'HNO3'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '产生不溶于稀硝酸的白色凝乳状沉淀（氯化银）。',
    leftFormulaMass: 36.5 + 170, // 206.5
    rightFormulaMass: 143.5 + 63, // 206.5
    massRatioDetails: 'm(HCl) : m(AgNO3) : m(AgCl) : m(HNO3) = 36.5 : 170 : 143.5 : 63',
    examPoints: '氯离子（Cl⁻）的检验：加硝酸银溶液产生白色沉淀，再加稀硝酸沉淀不溶解。'
  },
  {
    id: 'nacl_agno3',
    name: '氯化钠与硝酸银反应',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'NaCl + AgNO3 === AgCl↓ + NaNO3',
    simplifiedEquation: 'NaCl+AgNO3=AgCl+NaNO3',
    reactants: ['NaCl', 'AgNO3'],
    products: ['AgCl', 'NaNO3'],
    condition: '常温',
    reactionType: '复分解反应',
    phenomenon: '产生白色沉淀。',
    leftFormulaMass: 58.5 + 170, // 228.5
    rightFormulaMass: 143.5 + 85, // 228.5
    massRatioDetails: 'm(NaCl) : m(AgNO3) : m(AgCl) : m(NaNO3) = 58.5 : 170 : 143.5 : 85',
    examPoints: '鉴别氯离子与除去食盐水中的可溶性杂质。'
  },
  {
    id: 'nh42so4_naoh',
    name: '硫酸铵与氢氧化钠加热反应（铵态氮肥检验）',
    chapter: '第十一单元 盐 化肥',
    rawEquation: '(NH4)2SO4 + 2NaOH ===(△)=== Na2SO4 + 2NH3↑ + 2H2O',
    simplifiedEquation: '(NH4)2SO4+2NaOH=Na2SO4+2NH3+2H2O',
    reactants: ['(NH4)2SO4', 'NaOH'],
    products: ['Na2SO4', 'NH3', 'H2O'],
    condition: '加热',
    reactionType: '复分解反应',
    phenomenon: '产生具有强烈刺激性气味的气体（氨气），能使湿润的红色石蕊试纸变蓝。',
    leftFormulaMass: 132 + 80, // 212
    rightFormulaMass: 142 + 34 + 36, // 212
    massRatioDetails: 'm((NH4)2SO4) : m(NaOH) : m(Na2SO4) : m(NH3) : m(H2O) = 132 : 80 : 142 : 34 : 36 = 66 : 40 : 71 : 17 : 18',
    examPoints: '铵态氮肥（含 NH4⁺）的检验原理：与熟石灰或烧碱研磨/加热，产生刺激性氨气。因此铵态氮肥不能与草木灰、熟石灰等碱性物质混用。'
  },
  {
    id: 'nh4cl_caoh2',
    name: '氯化铵与熟石灰研磨反应',
    chapter: '第十一单元 盐 化肥',
    rawEquation: '2NH4Cl + Ca(OH)2 ===(△)=== CaCl2 + 2NH3↑ + 2H2O',
    simplifiedEquation: '2NH4Cl+Ca(OH)2=CaCl2+2NH3+2H2O',
    reactants: ['NH4Cl', 'Ca(OH)2'],
    products: ['CaCl2', 'NH3', 'H2O'],
    condition: '研磨 / 加热',
    reactionType: '复分解反应',
    phenomenon: '研磨时产生强烈刺激性气味的氨气，湿润红色石蕊试纸变蓝。',
    leftFormulaMass: 2 * 53.5 + 74, // 107 + 74 = 181
    rightFormulaMass: 111 + 34 + 36, // 181
    massRatioDetails: 'm(NH4Cl) : m(Ca(OH)2) : m(CaCl2) : m(NH3) : m(H2O) = 107 : 74 : 111 : 34 : 36',
    examPoints: '铵态氮肥禁忌与碱性肥料混施。'
  },
  {
    id: 'nh4hco3_heat',
    name: '碳酸氢铵（气肥）受热分解',
    chapter: '第十一单元 盐 化肥',
    rawEquation: 'NH4HCO3 ===(△)=== NH3↑ + H2O + CO2↑',
    simplifiedEquation: 'NH4HCO3=NH3+H2O+CO2',
    reactants: ['NH4HCO3'],
    products: ['NH3', 'H2O', 'CO2'],
    condition: '加热',
    reactionType: '分解反应',
    phenomenon: '白色晶体受热逐渐消失，生成刺激性氨气和水珠，产生的混合气体能使石灰水变浑浊、使湿润红石蕊试纸变蓝。',
    leftFormulaMass: 79,
    rightFormulaMass: 17 + 18 + 44, // 79
    massRatioDetails: 'm(NH4HCO3) : m(NH3) : m(H2O) : m(CO2) = 79 : 17 : 18 : 44',
    examPoints: '碳酸氢铵需密封并保存在阴凉干燥处，防热分解损失肥效。分解产生CO2可作为温室大棚“气肥”。'
  }
];

// 归一化用户输入的方程式字符串（去除空格、将各类箭头、等号转换为标准形式）
export function cleanEquationForMatching(input: string): string {
  let s = input.trim().replace(/\s+/g, '');
  // 去除反应条件注释如 ===(点燃)===, ===点燃===, --->, ->
  s = s.replace(/={1,3}\(.*?\)=*|={1,3}.*?={1,3}|={1,3}|-->|->|→/g, '=');
  // 去除气体沉淀箭头
  s = s.replace(/[↑↓]/g, '');
  // 转换下标
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (m) => {
    const map: Record<string, string> = {
      '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
      '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9'
    };
    return map[m] || m;
  });
  return s;
}

// 检验用户输入的方程式并在错误时给出详实证据
export interface VerificationResult {
  isEquation: boolean;
  isCorrect: boolean;
  matchedEquation?: JuniorHighEquation;
  errorMessage?: string;
  errorCategory?: string;
  concreteProof?: string; // 科学事实/质量守恒证明
  suggestedEquation?: JuniorHighEquation;
  atomicDiff?: {
    element: string;
    leftCount: number;
    rightCount: number;
    balanced: boolean;
  }[];
  leftMass?: number;
  rightMass?: number;
}

export function verifyChemicalEquationInput(input: string): VerificationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { isEquation: false, isCorrect: false };
  }

  // 1. 如果用户输入中文名称（例如“电解水”、“红磷燃烧”、“高锰酸钾制氧”等）
  const matchedByName = ALL_JUNIOR_HIGH_EQUATIONS.find((eq) => {
    return (
      eq.name.includes(trimmed) ||
      trimmed.includes(eq.name) ||
      (trimmed.includes('电解水') && eq.id === 'h2o_electrolysis') ||
      (trimmed.includes('水分解') && eq.id === 'h2o_electrolysis') ||
      (trimmed.includes('红磷') && eq.id === 'p_o2') ||
      (trimmed.includes('木炭') && trimmed.includes('燃烧') && eq.id === 'c_o2_complete') ||
      (trimmed.includes('铁丝') && trimmed.includes('燃烧') && eq.id === 'fe_o2') ||
      (trimmed.includes('镁') && trimmed.includes('燃烧') && eq.id === 'mg_o2') ||
      (trimmed.includes('高炉炼铁') && eq.id === 'fe2o3_co') ||
      (trimmed.includes('大理石') && trimmed.includes('盐酸') && eq.id === 'caco3_hcl') ||
      (trimmed.includes('湿法炼铜') && eq.id === 'fe_cuso4') ||
      (trimmed.includes('生石灰') && trimmed.includes('水') && eq.id === 'cao_h2o') ||
      (trimmed.includes('双氧水') && eq.id === 'h2o2_cat') ||
      (trimmed.includes('过氧化氢') && eq.id === 'h2o2_cat') ||
      (trimmed.includes('高锰酸钾') && eq.id === 'kmno4_heat') ||
      (trimmed.includes('氯酸钾') && eq.id === 'kclo3_heat')
    );
  });

  if (matchedByName) {
    return {
      isEquation: true,
      isCorrect: true,
      matchedEquation: matchedByName
    };
  }

  // 2. 判断是否输入的是方程式（含有加号、等号或箭头）
  const hasEqualOrArrow = /[=→]|-->|->/.test(trimmed);
  if (!hasEqualOrArrow) {
    // 可能是单个化学式或反应物部分
    return { isEquation: false, isCorrect: false };
  }

  // 3. 检查已知典型初中错误证据库
  for (const err of COMMON_EQUATION_ERRORS) {
    let matches = false;
    if (typeof err.wrongPattern === 'string') {
      matches = trimmed.includes(err.wrongPattern);
    } else {
      matches = err.wrongPattern.test(trimmed);
    }

    if (matches) {
      const suggested = err.correctId
        ? ALL_JUNIOR_HIGH_EQUATIONS.find((e) => e.id === err.correctId)
        : undefined;

      return {
        isEquation: true,
        isCorrect: false,
        errorMessage: '该化学方程式是错误的！',
        errorCategory: err.errorReason,
        concreteProof: err.proofDetails,
        suggestedEquation: suggested
      };
    }
  }

  // 4. 清理方程式对比数据库中的标准方程式
  const cleaned = cleanEquationForMatching(trimmed);

  // 精确匹配已有方程式
  const exactMatch = ALL_JUNIOR_HIGH_EQUATIONS.find((eq) => {
    return cleanEquationForMatching(eq.simplifiedEquation) === cleaned ||
           cleanEquationForMatching(eq.rawEquation) === cleaned;
  });

  if (exactMatch) {
    return {
      isEquation: true,
      isCorrect: true,
      matchedEquation: exactMatch
    };
  }

  // 5. 深入解析两边原子守恒与质量守恒
  const sides = trimmed.split(/={1,3}|-->|->|→/);
  if (sides.length === 2 && sides[0].trim() && sides[1].trim()) {
    const leftStr = sides[0].trim();
    const rightStr = sides[1].trim();

    const parseSideCounts = (sideStr: string) => {
      const parts = sideStr.split('+');
      const totalCounts: Record<string, number> = {};
      let totalFormulaMass = 0;

      parts.forEach((p) => {
        const cleanP = p.replace(/[↑↓\s]/g, '');
        if (!cleanP) return;

        // 提取前置系数
        const coeffMatch = cleanP.match(/^(\d+)(.*)$/);
        let coeff = 1;
        let formula = cleanP;
        if (coeffMatch && coeffMatch[2] && /^[A-Z(]/.test(coeffMatch[2])) {
          coeff = parseInt(coeffMatch[1], 10);
          formula = coeffMatch[2];
        }

        // 解析分子内部
        const elemRegex = /([A-Z][a-z]*)(\d*)/g;
        // 简化解析（处理常见初中分子式）
        let m;
        while ((m = elemRegex.exec(formula)) !== null) {
          const sym = m[1];
          const cnt = (m[2] ? parseInt(m[2], 10) : 1) * coeff;
          totalCounts[sym] = (totalCounts[sym] || 0) + cnt;
        }
      });

      return { totalCounts, totalFormulaMass };
    };

    const left = parseSideCounts(leftStr);
    const right = parseSideCounts(rightStr);

    const allElements = Array.from(
      new Set([...Object.keys(left.totalCounts), ...Object.keys(right.totalCounts)])
    );

    const diffs: { element: string; leftCount: number; rightCount: number; balanced: boolean }[] = [];
    let isAllBalanced = true;

    allElements.forEach((el) => {
      const l = left.totalCounts[el] || 0;
      const r = right.totalCounts[el] || 0;
      const ok = l === r;
      if (!ok) isAllBalanced = false;
      diffs.push({ element: el, leftCount: l, rightCount: r, balanced: ok });
    });

    if (!isAllBalanced) {
      const unbalanceList = diffs
        .filter((d) => !d.balanced)
        .map((d) => `${d.element}元素：反应前有 ${d.leftCount} 个，反应后有 ${d.rightCount} 个（相差 ${Math.abs(d.leftCount - d.rightCount)} 个）`)
        .join('；');

      // 尝试在初中数据库中模糊匹配反应物
      const possibleMatch = ALL_JUNIOR_HIGH_EQUATIONS.find((eq) => {
        const eqClean = cleanEquationForMatching(eq.simplifiedEquation);
        const lClean = cleanEquationForMatching(leftStr);
        return eqClean.startsWith(lClean) || lClean.split('+').every((part) => eq.reactants.some((r) => part.includes(r)));
      });

      return {
        isEquation: true,
        isCorrect: false,
        errorMessage: '该化学方程式是错误的！',
        errorCategory: '原子数目不守恒，严重违反《质量守恒定律》',
        concreteProof: `根据化学基本定律《质量守恒定律》，化学反应前后原子的种类没有改变，数目没有增减，原子的质量也没有改变。然而您输入的方程式中：${unbalanceList}。反应前与反应后的原子总数不相等，化学计量数未配平或生成物书写有误！`,
        atomicDiff: diffs,
        suggestedEquation: possibleMatch
      };
    }
  }

  // 6. 其它情况：如果原子平衡但不在初中标准数据库中
  return {
    isEquation: true,
    isCorrect: false,
    errorMessage: '该方程式未能在初中化学标准教材数据库中验证！',
    errorCategory: '请核对化学式角标与反应条件',
    concreteProof: '初中化学考试要求方程式必须严格符合客观实验事实并准确配平。若您输入的是高中或拓展反应，请检查产物或参考初中人教版标准方程式库。'
  };
}
