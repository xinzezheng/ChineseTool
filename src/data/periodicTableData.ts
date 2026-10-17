export type ElementCategory = 'nonmetal' | 'metal' | 'transition' | 'noble';

export interface ChemicalElement {
  number: number; // 原子序数 1-118
  symbol: string; // 元素符号
  name: string; // 中文名称
  pinyin: string; // 拼音
  englishName: string;
  period: number; // 周期 1-7
  group: number; // 族 1-18 (或 0 表示镧系/锕系)
  groupName: string; // 'ⅠA', 'ⅡA', '0族' 等
  atomicMass: number | string; // 相对原子质量
  electronConfig: string; // 价层电子排布 (如 1s¹, 2s²2p³)
  category: ElementCategory; // 类别（非金属/金属/过渡/稀有气体）
  isRadioactive?: boolean; // 放射性元素（标红）
  isSynthetic?: boolean; // 人造元素（带*）
  series?: 'lanthanide' | 'actinide'; // 镧系或锕系

  // 科学实验与学科详尽数据
  commonValences?: string; // 常见化合价
  stateAtRoomTemp?: string; // 常温状态（气态、固态、液态）
  density?: string; // 密度
  meltingPoint?: string; // 熔点
  boilingPoint?: string; // 沸点
  coreExperiments?: {
    title: string;
    description: string;
    phenomenon: string;
    equation?: string;
  }[];
  applications?: string[]; // 常见用途
  discoveryStory?: string; // 发现故事/背景
}

export const PERIODIC_ELEMENTS: ChemicalElement[] = [
  // ================= 周期 1 =================
  {
    number: 1,
    symbol: 'H',
    name: '氢',
    pinyin: 'qīng',
    englishName: 'Hydrogen',
    period: 1,
    group: 1,
    groupName: 'ⅠA',
    atomicMass: 1.008,
    electronConfig: '1s¹',
    category: 'nonmetal',
    commonValences: '+1, 0, -1',
    stateAtRoomTemp: '气态 (无色无味密度最小的气体)',
    density: '0.0899 g/L',
    meltingPoint: '-259.16 ℃',
    boilingPoint: '-252.87 ℃',
    coreExperiments: [
      {
        title: '氢气验纯实验',
        description: '用向下排空气法收集一小试管氢气，用拇指堵住管口靠近酒精灯火焰，移开拇指点火。',
        phenomenon: '若听到尖锐的爆鸣声说明氢气不纯；若听到轻微的“噗”声，表明氢气已纯净，方可安全点燃。'
      },
      {
        title: '氢气在空气中燃烧',
        description: '纯净氢气在空气中经尖嘴导管点燃。',
        phenomenon: '产生淡蓝色火焰，放出大量热，罩在火焰上方的干燥小烧杯内壁有水雾凝结。',
        equation: '2H₂ + O₂ ===(点燃)=== 2H₂O'
      },
      {
        title: '氢气还原氧化铜 (CuO)',
        description: '通入纯净氢气排净空气后加热黑色的氧化铜粉末。',
        phenomenon: '黑色粉末逐渐变为光亮的紫红色（单质铜），试管口内壁有水滴附着。实验遵循“早出晚归，迟到早退”。',
        equation: 'H₂ + CuO ===(△)=== Cu + H₂O'
      }
    ],
    applications: ['高能清洁燃料（产物唯有水，无污染）', '工业冶炼金属及还原剂', '合成氨工业原料', '充灌探空气球'],
    discoveryStory: '1766年由英国科学家卡文迪许制得并确认；拉瓦锡命名为Hydrogen（成水之源）。'
  },
  {
    number: 2,
    symbol: 'He',
    name: '氦',
    pinyin: 'hài',
    englishName: 'Helium',
    period: 1,
    group: 18,
    groupName: '0族',
    atomicMass: 4.003,
    electronConfig: '1s²',
    category: 'noble',
    commonValences: '0',
    stateAtRoomTemp: '气态 (单原子稀有气体，化学性质极稳定)',
    density: '0.1786 g/L',
    meltingPoint: '-272.2 ℃ (需加压)',
    boilingPoint: '-268.93 ℃',
    coreExperiments: [
      {
        title: '稀有气体通电发光实验',
        description: '在低压放电管中充入稀有气体氦气并通高压电。',
        phenomenon: '氦气放电管发出粉红至黄色的特殊辉光，常用作霓虹灯和激光光源。'
      }
    ],
    applications: ['飞艇与气球安全充气（不燃烧、安全性远优于氢气）', '超导磁体超低温冷冻剂', '潜水员深海呼吸混合气'],
    discoveryStory: '1868年日全食时科学家通过太阳光谱首次发现，故名“太阳元素”。'
  },

  // ================= 周期 2 =================
  {
    number: 3,
    symbol: 'Li',
    name: '锂',
    pinyin: 'lǐ',
    englishName: 'Lithium',
    period: 2,
    group: 1,
    groupName: 'ⅠA',
    atomicMass: 6.941,
    electronConfig: '2s¹',
    category: 'metal',
    commonValences: '+1',
    stateAtRoomTemp: '固态 (密度最小的金属，银白色)',
    density: '0.534 g/cm³',
    meltingPoint: '180.54 ℃',
    boilingPoint: '1342 ℃',
    coreExperiments: [
      {
        title: '锂的焰色试验',
        description: '用洁净铂丝蘸取锂盐溶液在无色酒精灯火焰上灼烧。',
        phenomenon: '火焰呈现鲜艳夺目的紫红色。'
      }
    ],
    applications: ['锂离子电池核心材料（电动汽车、智能手机关键命脉）', '特种轻质合金', '精神类医药治疗'],
    discoveryStory: '1817年由瑞典化学家阿尔夫韦德森在透锂长石中发现。'
  },
  {
    number: 4,
    symbol: 'Be',
    name: '铍',
    pinyin: 'pí',
    englishName: 'Beryllium',
    period: 2,
    group: 2,
    groupName: 'ⅡA',
    atomicMass: 9.012,
    electronConfig: '2s²',
    category: 'metal',
    commonValences: '+2',
    stateAtRoomTemp: '固态 (钢灰色轻质金属，有毒)',
    density: '1.85 g/cm³',
    meltingPoint: '1287 ℃',
    boilingPoint: '2471 ℃',
    applications: ['X射线管透射窗口（高穿透性）', '铍铜高弹性合金', '航天反射镜（韦伯太空望远镜主镜）'],
    discoveryStory: '1798年由法国化学家沃克兰在绿柱石中发现。'
  },
  {
    number: 5,
    symbol: 'B',
    name: '硼',
    pinyin: 'péng',
    englishName: 'Boron',
    period: 2,
    group: 13,
    groupName: 'ⅢA',
    atomicMass: 10.81,
    electronConfig: '2s²2p¹',
    category: 'nonmetal',
    commonValences: '+3',
    stateAtRoomTemp: '固态 (棕褐色晶体或粉末，半导体)',
    density: '2.34 g/cm³',
    meltingPoint: '2076 ℃',
    boilingPoint: '3927 ℃',
    applications: ['耐热硼硅酸盐玻璃（实验室烧杯、试管）', '核反应堆控制棒（吸收中子）', '植物必需微量肥料'],
    discoveryStory: '1808年由戴维、盖-吕萨克和泰纳各自独立发现。'
  },
  {
    number: 6,
    symbol: 'C',
    name: '碳',
    pinyin: 'tàn',
    englishName: 'Carbon',
    period: 2,
    group: 14,
    groupName: 'ⅣA',
    atomicMass: 12.01,
    electronConfig: '2s²2p²',
    category: 'nonmetal',
    commonValences: '-4, +2, +4',
    stateAtRoomTemp: '固态 (同素异形体：金刚石、石墨、C60、石墨烯)',
    density: '2.26 g/cm³ (石墨) / 3.51 g/cm³ (金刚石)',
    meltingPoint: '3550 ℃ (升华)',
    boilingPoint: '4827 ℃',
    coreExperiments: [
      {
        title: '木炭在氧气中剧烈燃烧',
        description: '将红热的木炭伸入盛有纯氧的集气瓶中。',
        phenomenon: '发出耀眼的白光，放出大量热；倒入澄清石灰水振荡后石灰水变浑浊。',
        equation: 'C + O₂ ===(点燃)=== CO₂'
      },
      {
        title: '木炭还原氧化铜',
        description: '将粉末状木炭与氧化铜混匀装入试管中强热。',
        phenomenon: '黑色混合粉末逐渐变为光泽红亮的铜，导气管导入澄清石灰水变浑浊。',
        equation: 'C + 2CuO ===(高温)=== 2Cu + CO₂↑'
      },
      {
        title: '活性炭的强吸附性实验',
        description: '向盛有红墨水稀释液的锥形瓶中加入适量活性炭并充分振荡。',
        phenomenon: '红色液体逐渐褪去变成无色透明液体，说明活性炭具有多孔结构能吸附色素和异味。'
      }
    ],
    applications: ['有机生命核心骨架', '铅笔芯及电极（石墨）', '切割玻璃与钻头（金刚石）', '活性炭净水脱色与防毒面具'],
    discoveryStory: '远古时代人类便已知晓木炭；拉瓦锡于1789年正式将其列入化学元素表。'
  },
  {
    number: 7,
    symbol: 'N',
    name: '氮',
    pinyin: 'dàn',
    englishName: 'Nitrogen',
    period: 2,
    group: 15,
    groupName: 'ⅤA',
    atomicMass: 14.01,
    electronConfig: '2s²2p³',
    category: 'nonmetal',
    commonValences: '-3, +1, +2, +3, +4, +5',
    stateAtRoomTemp: '气态 (空气中体积分数约 78%)',
    density: '1.2506 g/L',
    meltingPoint: '-210.00 ℃',
    boilingPoint: '-195.79 ℃',
    coreExperiments: [
      {
        title: '测定空气中氧气含量的红磷燃烧实验',
        description: '利用红磷燃烧消耗密闭集气瓶中氧气，剩余主要气体为化学性质稳定的氮气。',
        phenomenon: '红磷燃烧产生大量白烟，冷却打开止水夹水倒流约1/5体积，剩余4/5主要是氮气，证明氮气不溶于水且不支持燃烧。'
      }
    ],
    applications: ['食品保鲜充氮包装（化学惰性）', '化肥工业（尿素、硝酸铵合成）', '液氮超低温冷冻麻醉与外科冷冻'],
    discoveryStory: '1772年由苏格兰医生丹尼尔·卢瑟福发现。'
  },
  {
    number: 8,
    symbol: 'O',
    name: '氧',
    pinyin: 'yǎng',
    englishName: 'Oxygen',
    period: 2,
    group: 16,
    groupName: 'ⅥA',
    atomicMass: 16.00,
    electronConfig: '2s²2p⁴',
    category: 'nonmetal',
    commonValences: '-2, -1',
    stateAtRoomTemp: '气态 (无色无味，空气中占 21%，支持呼吸与燃烧)',
    density: '1.429 g/L',
    meltingPoint: '-218.79 ℃',
    boilingPoint: '-182.96 ℃',
    coreExperiments: [
      {
        title: '氧气的检验（带火星木条复燃）',
        description: '将带火星的木条伸入盛有待测气体的集气瓶中。',
        phenomenon: '带火星的木条立即猛烈复燃，说明瓶内气体为氧气。'
      },
      {
        title: '铁丝在氧气中燃烧',
        description: '将细铁丝绕成螺旋状，系一根火柴引燃后伸入盛有纯氧的集气瓶中（瓶底预留少量水或细沙）。',
        phenomenon: '剧烈燃烧，火星四射，放出大量热，生成黑色固体（四氧化三铁）。',
        equation: '3Fe + 2O₂ ===(点燃)=== Fe₃O₄'
      },
      {
        title: '实验室制取氧气 (高锰酸钾受热分解)',
        description: '试管内放高锰酸钾，管口塞一团棉花，酒精灯加热，排水法或向上排空气法收集。',
        phenomenon: '产生大量能使带火星木条复燃的气体，试管内暗紫色粉末变成黑色粉末。',
        equation: '2KMnO₄ ===(△)=== K₂MnO₄ + MnO₂ + O₂↑'
      },
      {
        title: '双氧水与二氧化锰催化制氧',
        description: '向过氧化氢溶液中加入少量二氧化锰粉末。',
        phenomenon: '常温下剧烈产生大量气泡，伸入带火星木条复燃，二氧化锰在此为催化剂。',
        equation: '2H₂O₂ ===(MnO₂)=== 2H₂O + O₂↑'
      }
    ],
    applications: ['动植物呼吸维持生命', '医疗急救吸氧', '氧炔焰高温焊接切割金属', '炼钢与航天火箭助燃剂'],
    discoveryStory: '1774年英国科学家普利斯特里加热氧化汞制得，拉瓦锡建立氧化燃烧理论。'
  },
  {
    number: 9,
    symbol: 'F',
    name: '氟',
    pinyin: 'fú',
    englishName: 'Fluorine',
    period: 2,
    group: 17,
    groupName: 'ⅦA',
    atomicMass: 19.00,
    electronConfig: '2s²2p⁵',
    category: 'nonmetal',
    commonValences: '-1',
    stateAtRoomTemp: '气态 (浅黄绿色剧毒气体，电负性最强的元素)',
    density: '1.696 g/L',
    meltingPoint: '-219.67 ℃',
    boilingPoint: '-188.11 ℃',
    applications: ['含氟牙膏防蛀牙（氟化钠）', '特氟龙不粘锅涂层（聚四氟乙烯）', '半导体刻蚀气体与制冷剂'],
    discoveryStory: '1886年由法国化学家莫瓦桑经由电解无水氟化氢首次制得单质，获诺贝尔化学奖。'
  },
  {
    number: 10,
    symbol: 'Ne',
    name: '氖',
    pinyin: 'nǎi',
    englishName: 'Neon',
    period: 2,
    group: 18,
    groupName: '0族',
    atomicMass: 20.18,
    electronConfig: '2s²2p⁶',
    category: 'noble',
    commonValences: '0',
    stateAtRoomTemp: '气态 (无色稀有气体)',
    density: '0.9002 g/L',
    meltingPoint: '-248.59 ℃',
    boilingPoint: '-246.05 ℃',
    applications: ['红橙色霓虹灯标牌与机场跑道穿透灯', '高压放电指示器', '氦氖激光器'],
    discoveryStory: '1898年由英国化学家拉姆齐和特拉弗斯在分馏液态空气时发现。'
  },

  // ================= 周期 3 =================
  {
    number: 11,
    symbol: 'Na',
    name: '钠',
    pinyin: 'nà',
    englishName: 'Sodium',
    period: 3,
    group: 1,
    groupName: 'ⅠA',
    atomicMass: 22.99,
    electronConfig: '3s¹',
    category: 'metal',
    commonValences: '+1',
    stateAtRoomTemp: '固态 (质软可用小刀切割的银白色活泼金属，保存在煤油中)',
    density: '0.968 g/cm³',
    meltingPoint: '97.79 ℃',
    boilingPoint: '883 ℃',
    coreExperiments: [
      {
        title: '金属钠与水反应实验 (浮、熔、游、响、红)',
        description: '切取绿豆大小的金属钠投入盛有滴加酚酞溶液的水的烧杯中。',
        phenomenon: '①浮：钠密度比水小；②熔：反应放热使钠熔成银白小球；③游：产生气体推动小球游动；④响：嘶嘶作响；⑤红：生成强碱氢氧化钠使酚酞溶液变鲜红。',
        equation: '2Na + 2H₂O === 2NaOH + H₂↑'
      },
      {
        title: '钠的焰色试验',
        description: '在无色火焰上灼烧钠盐。',
        phenomenon: '火焰呈现明亮耀眼的黄色。'
      }
    ],
    applications: ['食盐核心成分 (NaCl)', '高压钠灯（穿透黄光，用于道路照明）', '钠钾合金用作快中子反应堆导热导电冷却剂'],
    discoveryStory: '1807年英国化学家戴维通过电解熔融氢氧化钠制得金属钠。'
  },
  {
    number: 12,
    symbol: 'Mg',
    name: '镁',
    pinyin: 'měi',
    englishName: 'Magnesium',
    period: 3,
    group: 2,
    groupName: 'ⅡA',
    atomicMass: 24.31,
    electronConfig: '3s²',
    category: 'metal',
    commonValences: '+2',
    stateAtRoomTemp: '固态 (银白色轻金属)',
    density: '1.738 g/cm³',
    meltingPoint: '650 ℃',
    boilingPoint: '1090 ℃',
    coreExperiments: [
      {
        title: '镁条在空气中燃烧',
        description: '用坩埚钳夹持砂纸打磨光亮的镁条，在酒精灯上引燃后置于石棉网止。',
        phenomenon: '剧烈燃烧，发出耀眼的白光，放出大量热，生成白色粉末固体（氧化镁）。',
        equation: '2Mg + O₂ ===(点燃)=== 2MgO'
      },
      {
        title: '镁与稀盐酸反应',
        description: '将镁条投入盛有稀盐酸的试管中。',
        phenomenon: '反应极为剧烈，迅速产生大量无色气泡（氢气），手摸试管外壁明显发烫。',
        equation: 'Mg + 2HCl === MgCl₂ + H₂↑'
      }
    ],
    applications: ['照明弹、信号弹与节日烟花', '铝镁轻质高强合金（航空航天、笔记本外壳）', '医药抗酸剂（氢氧化镁胃药）'],
    discoveryStory: '1808年由戴维电解汞齐制得。'
  },
  {
    number: 13,
    symbol: 'Al',
    name: '铝',
    pinyin: 'lǚ',
    englishName: 'Aluminium',
    period: 3,
    group: 13,
    groupName: 'ⅢA',
    atomicMass: 26.98,
    electronConfig: '3s²3p¹',
    category: 'metal',
    commonValences: '+3',
    stateAtRoomTemp: '固态 (地壳中含量最高的金属元素，银白色)',
    density: '2.70 g/cm³',
    meltingPoint: '660.32 ℃',
    boilingPoint: '2519 ℃',
    coreExperiments: [
      {
        title: '铝表面致密氧化膜的保护作用',
        description: '铝在空气中常温即可被氧化形成一层致密的氧化铝薄膜。',
        phenomenon: '阻止内部金属进一步被氧化腐蚀，使得铝制品具有优良的抗腐蚀能力。'
      },
      {
        title: '铝热反应',
        description: '铝粉与氧化铁粉末（铝热剂）混合后用镁条引燃。',
        phenomenon: '发生极其剧烈的放热反应，火星喷发，生成熔融状态的铁水，用于无缝焊接铁轨。',
        equation: '2Al + Fe₂O₃ ===(高温)=== 2Fe + Al₂O₃'
      }
    ],
    applications: ['门窗建材与飞机车体结构材料', '食品包装铝箔纸', '高压输电导线（重量轻导电佳）', '烹饪器皿'],
    discoveryStory: '1825年由丹麦物理学家厄斯特制得不纯的金属铝。'
  },
  {
    number: 14,
    symbol: 'Si',
    name: '硅',
    pinyin: 'guī',
    englishName: 'Silicon',
    period: 3,
    group: 14,
    groupName: 'ⅣA',
    atomicMass: 28.09,
    electronConfig: '3s²3p²',
    category: 'nonmetal',
    commonValences: '+4, -4',
    stateAtRoomTemp: '固态 (地壳含量第二丰富元素，灰黑色带金属光泽)',
    density: '2.329 g/cm³',
    meltingPoint: '1414 ℃',
    boilingPoint: '3265 ℃',
    applications: ['半导体芯片晶圆与集成电路底座（信息时代基石）', '太阳能光伏电池板', '硅橡胶与有机硅防水材料', '二氧化硅光纤通信'],
    discoveryStory: '1824年由瑞典化学家贝采利乌斯发现。'
  },
  {
    number: 15,
    symbol: 'P',
    name: '磷',
    pinyin: 'lín',
    englishName: 'Phosphorus',
    period: 3,
    group: 15,
    groupName: 'ⅤA',
    atomicMass: 30.97,
    electronConfig: '3s²3p³',
    category: 'nonmetal',
    commonValences: '-3, +3, +5',
    stateAtRoomTemp: '固态 (同素异形体：剧毒易燃的白磷、暗红安全的红磷)',
    density: '1.82 g/cm³ (白磷) / 2.34 g/cm³ (红磷)',
    meltingPoint: '44.15 ℃ (白磷着火点仅 40℃)',
    boilingPoint: '280.5 ℃',
    coreExperiments: [
      {
        title: '红磷在空气中燃烧',
        description: '点燃红磷伸入集气瓶。',
        phenomenon: '发出黄白色火焰，放出大量热，产生大量的浓厚白烟（五氧化二磷固体小颗粒）。',
        equation: '4P + 5O₂ ===(点燃)=== 2P₂O₅'
      },
      {
        title: '燃烧条件对比实验 (白磷与红磷)',
        description: '铜片上放白磷和红磷，热水中的水底也放一小块白磷。',
        phenomenon: '铜片上的白磷燃烧而红磷不燃烧（温度达不到着火点），水下的白磷不燃烧（缺氧气），通入氧气后水下白磷也能燃烧。'
      }
    ],
    applications: ['火柴盒侧面红磷摩擦面', '磷肥工业（过磷酸钙）', '军事烟幕弹（白磷）'],
    discoveryStory: '1669年德国炼金术士布兰德在提炼尿液时偶然制得会发光的白磷。'
  },
  {
    number: 16,
    symbol: 'S',
    name: '硫',
    pinyin: 'liú',
    englishName: 'Sulfur',
    period: 3,
    group: 16,
    groupName: 'ⅥA',
    atomicMass: 32.06,
    electronConfig: '3s²3p⁴',
    category: 'nonmetal',
    commonValences: '-2, +4, +6',
    stateAtRoomTemp: '固态 (黄色脆性晶体或粉末，俗称硫磺)',
    density: '2.07 g/cm³',
    meltingPoint: '115.21 ℃',
    boilingPoint: '444.6 ℃',
    coreExperiments: [
      {
        title: '硫粉在空气和纯氧中燃烧对比',
        description: '燃烧匙盛少量硫粉，在酒精灯上点燃后伸入集气瓶。',
        phenomenon: '空气中燃烧发出微弱的淡蓝色火焰；在纯氧中剧烈燃烧发出明亮的蓝紫色火焰，放出热量，并生成有刺激性气味的气体（二氧化硫）。',
        equation: 'S + O₂ ===(点燃)=== SO₂'
      }
    ],
    applications: ['制造硫酸工业核心原料', '中国古代黑火药（一硫二硝三木炭）', '橡胶硫化工艺提升弹性耐磨度', '杀菌止痒硫磺皂'],
    discoveryStory: '人类自古认识硫磺，中国汉代已有火药炼制记载。'
  },
  {
    number: 17,
    symbol: 'Cl',
    name: '氯',
    pinyin: 'lǜ',
    englishName: 'Chlorine',
    period: 3,
    group: 17,
    groupName: 'ⅦA',
    atomicMass: 35.45,
    electronConfig: '3s²3p⁵',
    category: 'nonmetal',
    commonValences: '-1, +1, +3, +5, +7',
    stateAtRoomTemp: '气态 (黄绿色具有强烈刺激性气味的剧毒气体)',
    density: '3.214 g/L',
    meltingPoint: '-101.5 ℃',
    boilingPoint: '-34.04 ℃',
    coreExperiments: [
      {
        title: '氢气在氯气中安静燃烧',
        description: '点燃纯净氢气伸入盛有氯气的集气瓶中。',
        phenomenon: '安静燃烧产生苍白色火焰，集气瓶口有白雾产生（氯化氢气体溶于空气水蒸气），证明燃烧不一定需要氧气。',
        equation: 'H₂ + Cl₂ ===(点燃)=== 2HCl'
      },
      {
        title: '氯水漂白性实验',
        description: '氯气溶于水生成盐酸和次氯酸(HClO)，将干燥红布条放入新制氯水中。',
        phenomenon: '次氯酸具有强氧化性，红布条颜色很快褪去。'
      }
    ],
    applications: ['自来水加氯消毒杀菌', '制造塑料聚氯乙烯(PVC)', '漂白粉制备', '农药与制药工业中间体'],
    discoveryStory: '1774年由瑞典化学家舍勒在软锰矿与盐酸反应中制得。'
  },
  {
    number: 18,
    symbol: 'Ar',
    name: '氩',
    pinyin: 'yà',
    englishName: 'Argon',
    period: 3,
    group: 18,
    groupName: '0族',
    atomicMass: 39.95,
    electronConfig: '3s²3p⁶',
    category: 'noble',
    commonValences: '0',
    stateAtRoomTemp: '气态 (空气中含量最多的稀有气体，占约 0.93%)',
    density: '1.784 g/L',
    meltingPoint: '-189.34 ℃',
    boilingPoint: '-185.85 ℃',
    applications: ['钨丝灯泡惰性保护气', '氩弧焊保护防止高温金属氧化', '双层中空玻璃隔热充填气体'],
    discoveryStory: '1894年由瑞利勋爵和拉姆齐从空气中分离发现。'
  },

  // ================= 周期 4 =================
  {
    number: 19,
    symbol: 'K',
    name: '钾',
    pinyin: 'jiǎ',
    englishName: 'Potassium',
    period: 4,
    group: 1,
    groupName: 'ⅠA',
    atomicMass: 39.10,
    electronConfig: '4s¹',
    category: 'metal',
    commonValences: '+1',
    stateAtRoomTemp: '固态 (银白极活泼碱金属，极易与水爆炸性反应)',
    density: '0.862 g/cm³',
    meltingPoint: '63.38 ℃',
    boilingPoint: '759 ℃',
    coreExperiments: [
      {
        title: '钾的焰色试验',
        description: '铂丝蘸取钾盐在无色火焰上灼烧，透过蓝色钴玻璃观察。',
        phenomenon: '透过蓝色钴玻璃（滤去杂质钠的黄光）观察到火焰呈现明亮的紫色。'
      }
    ],
    applications: ['农用钾肥（促进植物茎秆粗壮抗倒伏）', '超氧化钾用于潜艇防毒面具氧气再生源'],
    discoveryStory: '1807年由戴维电解草木灰制得。'
  },
  {
    number: 20,
    symbol: 'Ca',
    name: '钙',
    pinyin: 'gài',
    englishName: 'Calcium',
    period: 4,
    group: 2,
    groupName: 'ⅡA',
    atomicMass: 40.08,
    electronConfig: '4s²',
    category: 'metal',
    commonValences: '+2',
    stateAtRoomTemp: '固态 (银白色微硬金属)',
    density: '1.54 g/cm³',
    meltingPoint: '842 ℃',
    boilingPoint: '1484 ℃',
    coreExperiments: [
      {
        title: '生石灰熟化实验（放热反应）',
        description: '向盛有生石灰(CaO)的烧杯中加入水。',
        phenomenon: '剧烈放热，水沸腾冒出白汽，块状石灰膨胀碎裂变成白色的熟石灰[Ca(OH)₂]粉末或糊状。',
        equation: 'CaO + H₂O === Ca(OH)₂'
      },
      {
        title: '二氧化碳通入澄清石灰水',
        description: '将二氧化碳气体通入澄清石灰水溶液中。',
        phenomenon: '澄清溶液迅速变浑浊，生成不溶于水的碳酸钙白色沉淀，继续通入二氧化碳则浑浊变澄清。',
        equation: 'Ca(OH)₂ + CO₂ === CaCO₃↓ + H₂O'
      }
    ],
    applications: ['人体骨骼牙齿构建必需元素', '石灰石建筑与水泥工业', '石膏定型与豆腐点卤'],
    discoveryStory: '1808年戴维电解石灰与氧化汞的混合物制得钙汞齐。'
  },
  {
    number: 21,
    symbol: 'Sc',
    name: '钪',
    pinyin: 'kàng',
    englishName: 'Scandium',
    period: 4,
    group: 3,
    groupName: 'ⅢB',
    atomicMass: 44.96,
    electronConfig: '3d¹4s²',
    category: 'transition',
    commonValences: '+3',
    stateAtRoomTemp: '固态 (银白色软金属)',
    applications: ['钪铝轻质合金（军用战斗机蒙皮）', '特种金属卤化物高亮照明灯'],
    discoveryStory: '1879年由尼尔森在黑稀金矿中发现。'
  },
  {
    number: 22,
    symbol: 'Ti',
    name: '钛',
    pinyin: 'tài',
    englishName: 'Titanium',
    period: 4,
    group: 4,
    groupName: 'ⅣB',
    atomicMass: 47.87,
    electronConfig: '3d²4s²',
    category: 'transition',
    commonValences: '+4, +3',
    stateAtRoomTemp: '固态 (具有未来金属之称，比强度高耐海水腐蚀)',
    applications: ['人造骨骼与牙科植入体（绝佳生物亲和性）', '航天发动机叶片与潜艇耐压壳体', '钛白粉（TiO₂超白高级涂料）'],
    discoveryStory: '1791年由英国矿物学家格雷戈尔在磁铁矿砂中发现。'
  },
  {
    number: 23,
    symbol: 'V',
    name: '钒',
    pinyin: 'fán',
    englishName: 'Vanadium',
    period: 4,
    group: 5,
    groupName: 'ⅤB',
    atomicMass: 50.94,
    electronConfig: '3d³4s²',
    category: 'transition',
    commonValences: '+2, +3, +4, +5',
    stateAtRoomTemp: '固态 (高熔点耐磨金属)',
    applications: ['钒钢弹簧与高强度工具钢（被称作“工业味精”）', '全钒液流储能电池', '硫酸工业V₂O₅催化剂'],
    discoveryStory: '1801年墨西哥矿物学家德尔里奥发现。'
  },
  {
    number: 24,
    symbol: 'Cr',
    name: '铬',
    pinyin: 'gè',
    englishName: 'Chromium',
    period: 4,
    group: 6,
    groupName: 'ⅥB',
    atomicMass: 52.00,
    electronConfig: '3d⁵4s¹',
    category: 'transition',
    commonValences: '+2, +3, +6',
    stateAtRoomTemp: '固态 (莫氏硬度最高的金属，耐磨光亮)',
    applications: ['不锈钢核心合金成分 (含Cr≥12%)', '汽车零部件耐磨电镀铬层', '绿色铬盐染料颜料'],
    discoveryStory: '1797年法国沃克兰在红铅矿中发现。'
  },
  {
    number: 25,
    symbol: 'Mn',
    name: '锰',
    pinyin: 'měng',
    englishName: 'Manganese',
    period: 4,
    group: 7,
    groupName: 'ⅦB',
    atomicMass: 54.94,
    electronConfig: '3d⁵4s²',
    category: 'transition',
    commonValences: '+2, +4, +7',
    stateAtRoomTemp: '固态 (硬脆灰白色金属)',
    coreExperiments: [
      {
        title: '高锰酸钾在实验室中的典型应用',
        description: '暗紫色晶体，具有极强氧化性，溶于水为紫红色溶液。',
        phenomenon: '受热分解放出氧气；酸性高锰酸钾溶液可被还原性物质（如SO₂、双氧水）漂白褪色。'
      }
    ],
    applications: ['锰钢耐磨轨道与挖掘机铲斗', '干电池正极材料（二氧化锰）', '高锰酸钾医疗消毒水'],
    discoveryStory: '1774年瑞典甘恩用木炭还原软锰矿得到金属锰。'
  },
  {
    number: 26,
    symbol: 'Fe',
    name: '铁',
    pinyin: 'tiě',
    englishName: 'Iron',
    period: 4,
    group: 8,
    groupName: 'Ⅷ',
    atomicMass: 55.85,
    electronConfig: '3d⁶4s²',
    category: 'transition',
    commonValences: '+2 (浅绿色), +3 (黄色)',
    stateAtRoomTemp: '固态 (人类开采与应用最广的金属，具有铁磁性)',
    density: '7.874 g/cm³',
    meltingPoint: '1538 ℃',
    boilingPoint: '2862 ℃',
    coreExperiments: [
      {
        title: '铁与稀盐酸/稀硫酸反应',
        description: '将洁净铁钉投入稀盐酸中。',
        phenomenon: '铁表面有气泡缓慢产生，溶液由无色逐渐变为浅绿色（Fe²⁺亚铁离子溶液特征）。',
        equation: 'Fe + 2HCl === FeCl₂ + H₂↑'
      },
      {
        title: '铁置换硫酸铜 (曾青得铁则化为铜)',
        description: '将打磨光亮的铁钉浸入蓝色硫酸铜溶液中。',
        phenomenon: '铁钉表面迅速覆盖一层致密红色的铜单质，溶液颜色由蓝色逐渐变为浅绿色。',
        equation: 'Fe + CuSO₄ === FeSO₄ + Cu'
      },
      {
        title: '铁生锈条件的探究实验',
        description: '对比干燥空气、无氧水、水与氧气共同存在的试管。',
        phenomenon: '铁只有在同时与水和氧气接触时才会发生电化学腐蚀而生锈生成红褐色铁锈(Fe₂O₃·xH₂O)。'
      }
    ],
    applications: ['现代工业骨架（钢筋、船舶、桥梁、机械）', '人体血液血红蛋白运氧核心', '磁体制造'],
    discoveryStory: '人类早在公元前两千年已进入铁器时代，中国在春秋时期掌握冶铁技术。'
  },
  {
    number: 27,
    symbol: 'Co',
    name: '钴',
    pinyin: 'gǔ',
    englishName: 'Cobalt',
    period: 4,
    group: 9,
    groupName: 'Ⅷ',
    atomicMass: 58.93,
    electronConfig: '3d⁷4s²',
    category: 'transition',
    commonValences: '+2, +3',
    applications: ['锂离子三元电池正极材料', '钴蓝陶瓷颜料', '超耐热航空合金', '钴-60放射源'],
    discoveryStory: '1735年由瑞典化学家布兰特发现。'
  },
  {
    number: 28,
    symbol: 'Ni',
    name: '镍',
    pinyin: 'niè',
    englishName: 'Nickel',
    period: 4,
    group: 10,
    groupName: 'Ⅷ',
    atomicMass: 58.69,
    electronConfig: '3d⁸4s²',
    category: 'transition',
    commonValences: '+2',
    applications: ['不锈钢关键防锈合金成分', '镍氢/镍镉充电电池', '硬币制造材料', '有机加氢催化剂'],
    discoveryStory: '1751年瑞典矿物学家克朗斯泰特从红镍矿中分离出镍。'
  },
  {
    number: 29,
    symbol: 'Cu',
    name: '铜',
    pinyin: 'tóng',
    englishName: 'Copper',
    period: 4,
    group: 11,
    groupName: 'ⅠB',
    atomicMass: 63.55,
    electronConfig: '3d¹⁰4s¹',
    category: 'transition',
    commonValences: '+1, +2 (水溶液呈蓝色)',
    stateAtRoomTemp: '固态 (紫红色、极佳导电导热性金属)',
    density: '8.96 g/cm³',
    meltingPoint: '1084.62 ℃',
    boilingPoint: '2562 ℃',
    coreExperiments: [
      {
        title: '铜在空气中灼烧',
        description: '将红色光亮的铜丝在酒精灯外焰上灼烧。',
        phenomenon: '红色铜丝表面逐渐覆盖一层黑色固体（氧化铜）。',
        equation: '2Cu + O₂ ===(△)=== 2CuO'
      },
      {
        title: '铜绿受热分解',
        description: '加热碱式碳酸铜[Cu₂(OH)₂CO₃]绿色粉末。',
        phenomenon: '绿色粉末逐渐变黑，试管壁有水珠生成，澄清石灰水变浑浊。',
        equation: 'Cu₂(OH)₂CO₃ ===(△)=== 2CuO + H₂O + CO₂↑'
      }
    ],
    applications: ['电线电缆与电机绕组', '青铜、黄铜经典合金', '集成电路散热底座'],
    discoveryStory: '人类最早使用的金属之一，青铜器时代铸就璀璨文明。'
  },
  {
    number: 30,
    symbol: 'Zn',
    name: '锌',
    pinyin: 'xīn',
    englishName: 'Zinc',
    period: 4,
    group: 12,
    groupName: 'ⅡB',
    atomicMass: 65.38,
    electronConfig: '3d¹⁰4s²',
    category: 'transition',
    commonValences: '+2',
    stateAtRoomTemp: '固态 (银白色微带蓝光的金属)',
    coreExperiments: [
      {
        title: '实验室制取氢气 (锌与稀硫酸)',
        description: '将锌粒投入盛有稀硫酸的启普发生器或广口瓶中。',
        phenomenon: '锌粒表面持续平稳产生大量无色气泡，反应速率适中，是实验室制取氢气的最理想反应。',
        equation: 'Zn + H₂SO₄ === ZnSO₄ + H₂↑'
      }
    ],
    applications: ['镀锌钢板防腐防生锈（白铁皮）', '干电池锌外壳负极', '黄铜合金（铜锌）', '人体微量元素智力发育'],
    discoveryStory: '明代宋应星《天工开物》详细记载了我国古代升华炼锌技术。'
  },
  {
    number: 31,
    symbol: 'Ga',
    name: '镓',
    pinyin: 'jiā',
    englishName: 'Gallium',
    period: 4,
    group: 13,
    groupName: 'ⅢA',
    atomicMass: 69.72,
    electronConfig: '3d¹⁰4s²4p¹',
    category: 'metal',
    commonValences: '+3',
    meltingPoint: '29.76 ℃ (放在手心里便能融化)',
    applications: ['半导体氮化镓(GaN)超快充电头与5G基站', '砷化镓(GaAs)激光二极管', '无毒体温计液态金属'],
    discoveryStory: '1875年由法国化学家布瓦博德朗发现，完美验证了门捷列夫预言的“类铝”。'
  },
  {
    number: 32,
    symbol: 'Ge',
    name: '锗',
    pinyin: 'zhě',
    englishName: 'Germanium',
    period: 4,
    group: 14,
    groupName: 'ⅣA',
    atomicMass: 72.63,
    electronConfig: '3d¹⁰4s²4p²',
    category: 'metal',
    applications: ['晶体管与早期半导体先驱', '红外热成像仪光学透镜', '光导纤维掺杂剂'],
    discoveryStory: '1886年德国化学家温克勒尔发现，证实了门捷列夫预言的“类硅”。'
  },
  {
    number: 33,
    symbol: 'As',
    name: '砷',
    pinyin: 'shēn',
    englishName: 'Arsenic',
    period: 4,
    group: 15,
    groupName: 'ⅤA',
    atomicMass: 74.92,
    electronConfig: '3d¹⁰4s²4p³',
    category: 'nonmetal',
    applications: ['砷化镓半导体器件', '古代砒霜成分（As₂O₃三氧化二砷）', '现代白血病靶向中西医药研究'],
    discoveryStory: '古代炼丹术士已知雌黄、雄黄；1250年由阿尔伯特·马格努斯制得单质。'
  },
  {
    number: 34,
    symbol: 'Se',
    name: '硒',
    pinyin: 'xī',
    englishName: 'Selenium',
    period: 4,
    group: 16,
    groupName: 'ⅥA',
    atomicMass: 78.96,
    electronConfig: '3d¹⁰4s²4p⁴',
    category: 'nonmetal',
    applications: ['抗癌防衰老保健元素', '静电复印感光鼓', '红色玻璃与陶瓷颜料'],
    discoveryStory: '1817年由贝采利乌斯发现，以希腊月神塞勒涅命名。'
  },
  {
    number: 35,
    symbol: 'Br',
    name: '溴',
    pinyin: 'xiù',
    englishName: 'Bromine',
    period: 4,
    group: 17,
    groupName: 'ⅦA',
    atomicMass: 79.90,
    electronConfig: '3d¹⁰4s²4p⁵',
    category: 'nonmetal',
    stateAtRoomTemp: '液态 (常温下唯一的非金属液态单质，深红棕色易挥发且具强烈恶臭刺鼻)',
    applications: ['感光胶片溴化银(AgBr)', '阻燃剂材料', '染料及医药制备'],
    discoveryStory: '1826年由法国年轻化学家巴拉尔从盐湖苦卤中提取发现。'
  },
  {
    number: 36,
    symbol: 'Kr',
    name: '氪',
    pinyin: 'kè',
    englishName: 'Krypton',
    period: 4,
    group: 18,
    groupName: '0族',
    atomicMass: 83.80,
    electronConfig: '3d¹⁰4s²4p⁶',
    category: 'noble',
    applications: ['机场跑道绿色强穿透闪光灯', '白炽灯长寿命充填气', '准分子激光'],
    discoveryStory: '1898年由拉姆齐和特拉弗斯在液态空气残渣中发现。'
  },

  // ================= 周期 5 核心高频元素 =================
  {
    number: 37,
    symbol: 'Rb',
    name: '铷',
    pinyin: 'rú',
    englishName: 'Rubidium',
    period: 5,
    group: 1,
    groupName: 'ⅠA',
    atomicMass: 85.47,
    electronConfig: '5s¹',
    category: 'metal',
    applications: ['原子钟高精度计时器', '特种光电倍增管'],
    discoveryStory: '1861年本生和基尔霍夫利用光谱分析法发现。'
  },
  {
    number: 38,
    symbol: 'Sr',
    name: '锶',
    pinyin: 'sī',
    englishName: 'Strontium',
    period: 5,
    group: 2,
    groupName: 'ⅡA',
    atomicMass: 87.62,
    electronConfig: '5s²',
    category: 'metal',
    applications: ['节日烟花绚烂洋红色发色剂', '抗过敏牙膏（氯化锶）'],
    discoveryStory: '1790年苏格兰科学家在锶矿中发现。'
  },
  {
    number: 47,
    symbol: 'Ag',
    name: '银',
    pinyin: 'yín',
    englishName: 'Silver',
    period: 5,
    group: 11,
    groupName: 'ⅠB',
    atomicMass: 107.9,
    electronConfig: '4d¹⁰5s¹',
    category: 'transition',
    commonValences: '+1',
    stateAtRoomTemp: '固态 (所有金属中导电性、导热性和反光率冠军)',
    coreExperiments: [
      {
        title: '银镜反应实验',
        description: '在洁净试管中将含有还原糖（如葡萄糖）或乙醛与银氨溶液混合水浴温热。',
        phenomenon: '试管内壁逐渐析出一层如镜子般明亮光洁的金属银镜。'
      }
    ],
    applications: ['首饰与传统货币', '太阳能电池正面导电银浆', '医用银离子抗菌敷料', '优质反光反射镜面'],
    discoveryStory: '人类自古认识和冶炼银器，商周时期有精湛银器工艺。'
  },
  {
    number: 50,
    symbol: 'Sn',
    name: '锡',
    pinyin: 'xī',
    englishName: 'Tin',
    period: 5,
    group: 14,
    groupName: 'ⅣA',
    atomicMass: 118.7,
    electronConfig: '4d¹⁰5s²5p²',
    category: 'metal',
    applications: ['食品马口铁防锈镀层', '电子电路无铅焊锡丝', '青铜重要合金成分'],
    discoveryStory: '古代青铜器重要原料，周代已广泛使用。'
  },
  {
    number: 53,
    symbol: 'I',
    name: '碘',
    pinyin: 'diǎn',
    englishName: 'Iodine',
    period: 5,
    group: 17,
    groupName: 'ⅦA',
    atomicMass: 126.9,
    electronConfig: '4d¹⁰5s²5p⁵',
    category: 'nonmetal',
    commonValences: '-1, +5, +7',
    stateAtRoomTemp: '固态 (紫黑色带有金属光泽的片状晶体，易升华)',
    coreExperiments: [
      {
        title: '碘的升华与凝华实验',
        description: '在烧杯底部加入少量碘晶体，上方加盖盛有冷水的烧瓶并微热。',
        phenomenon: '碘晶体不经过液态直接升华为美丽的紫色碘蒸气，并在冷水烧瓶底部重新凝华成紫黑色晶体。'
      },
      {
        title: '淀粉遇碘变蓝实验',
        description: '将碘水滴在土豆片或米饭上。',
        phenomenon: '原本白色的淀粉迅速变成深蓝色，常用此专属反应互检淀粉与碘单质。'
      }
    ],
    applications: ['加碘食盐防止地方性甲状腺肿（碘酸钾KIO₃）', '碘伏消毒杀菌剂', '人工降雨碘化银'],
    discoveryStory: '1811年法国药剂师贝尔纳·库尔图瓦从海藻灰中提取发现。'
  },
  {
    number: 54,
    symbol: 'Xe',
    name: '氙',
    pinyin: 'xiān',
    englishName: 'Xenon',
    period: 5,
    group: 18,
    groupName: '0族',
    atomicMass: 131.3,
    electronConfig: '4d¹⁰5s²5p⁶',
    category: 'noble',
    applications: ['高亮汽车氙气大灯', '航天离子电推发动机工质燃料', '医学麻醉'],
    discoveryStory: '1898年由拉姆齐和特拉弗斯在分馏液氧时发现。'
  },

  // ================= 周期 6 核心高频元素 =================
  {
    number: 56,
    symbol: 'Ba',
    name: '钡',
    pinyin: 'bèi',
    englishName: 'Barium',
    period: 6,
    group: 2,
    groupName: 'ⅡA',
    atomicMass: 137.3,
    electronConfig: '6s²',
    category: 'metal',
    commonValences: '+2',
    coreExperiments: [
      {
        title: '硫酸根离子的检验 (硫酸钡沉淀)',
        description: '向待测溶液中滴加氯化钡溶液和稀硝酸。',
        phenomenon: '生成不溶于稀硝酸的白色硫酸钡沉淀，说明含有硫酸根离子。',
        equation: 'Ba²⁺ + SO₄²⁻ === BaSO₄↓'
      }
    ],
    applications: ['医院消化道造影检查“钡餐”（硫酸钡不溶于酸无毒）', '钻井泥浆加重剂', '绿色烟花发色剂'],
    discoveryStory: '1808年由戴维电解重晶石发现。'
  },
  {
    number: 74,
    symbol: 'W',
    name: '钨',
    pinyin: 'wū',
    englishName: 'Tungsten',
    period: 6,
    group: 6,
    groupName: 'ⅥB',
    atomicMass: 183.8,
    electronConfig: '4f¹⁴5d⁴6s²',
    category: 'transition',
    meltingPoint: '3422 ℃ (所有金属熔点之冠)',
    applications: ['白炽灯钨丝', '超硬碳化钨钻头与穿甲弹弹芯', '中国优势战略储备金属'],
    discoveryStory: '1783年西班牙埃尔于亚尔兄弟从黑钨矿中还原提取。'
  },
  {
    number: 78,
    symbol: 'Pt',
    name: '铂',
    pinyin: 'bó',
    englishName: 'Platinum',
    period: 6,
    group: 10,
    groupName: 'Ⅷ',
    atomicMass: 195.1,
    electronConfig: '4f¹⁴5d⁹6s¹',
    category: 'transition',
    applications: ['白金高档珠宝', '汽车尾气三元催化净化器', '燃料电池高端催化剂'],
    discoveryStory: '前哥伦布时期南美原住民已知；1748年乌略亚带回欧洲系统研究。'
  },
  {
    number: 79,
    symbol: 'Au',
    name: '金',
    pinyin: 'jīn',
    englishName: 'Gold',
    period: 6,
    group: 11,
    groupName: 'ⅠB',
    atomicMass: 197.0,
    electronConfig: '4f¹⁴5d¹⁰6s¹',
    category: 'transition',
    commonValences: '+1, +3, 0',
    stateAtRoomTemp: '固态 (金黄色高延展性贵金属，化学性质极其惰性，“真金不怕火炼”)',
    coreExperiments: [
      {
        title: '王水溶解黄金实验',
        description: '将浓盐酸与浓硝酸按体积比 3:1 混合配制成王水。',
        phenomenon: '即使是极不活泼的黄金也能被王水迅速氧化溶解成四氯合金酸。'
      }
    ],
    applications: ['国际货币储备与贵重首饰', '高端芯片引线键合与连接器镀层（抗氧化耐腐蚀）', '航天隔热反光金膜'],
    discoveryStory: '人类最早认识的单质金属之一，贯穿人类文明财富史。'
  },
  {
    number: 80,
    symbol: 'Hg',
    name: '汞',
    pinyin: 'gǒng',
    englishName: 'Mercury',
    period: 6,
    group: 12,
    groupName: 'ⅡB',
    atomicMass: 200.6,
    electronConfig: '4f¹⁴5d¹⁰6s²',
    category: 'transition',
    stateAtRoomTemp: '液态 (常温下唯一的液态金属，俗称水银，银白重质有剧毒)',
    meltingPoint: '-38.83 ℃',
    boilingPoint: '356.73 ℃',
    coreExperiments: [
      {
        title: '水银温度计碎裂处理实验 (硫磺粉固汞)',
        description: '水银易挥发产生有毒汞蒸气，洒落后需立即洒上硫磺粉。',
        phenomenon: '常温下汞与硫粉自发反应生成无毒稳定的黑色硫化汞(HgS)固体，便于安全扫除处理。',
        equation: 'Hg + S === HgS'
      }
    ],
    applications: ['传统水银温度计与气压计', '日光灯管荧光蒸气', '补牙银汞合金'],
    discoveryStory: '秦始皇陵地宫传说“以水银为百川江河”，古代炼丹术“丹砂化水银”。'
  },
  {
    number: 82,
    symbol: 'Pb',
    name: '铅',
    pinyin: 'qiān',
    englishName: 'Lead',
    period: 6,
    group: 14,
    groupName: 'ⅣA',
    atomicMass: 207.2,
    electronConfig: '4f¹⁴5d¹⁰6s²6p²',
    category: 'metal',
    applications: ['汽车铅酸蓄电池', '医院防辐射铅门铅衣（阻挡X射线与伽马射线）', '特种焊料'],
    discoveryStory: '古代罗马已广泛用于城市引水管道和餐具。'
  },
  {
    number: 86,
    symbol: 'Rn',
    name: '氡',
    pinyin: 'dōng',
    englishName: 'Radon',
    period: 6,
    group: 18,
    groupName: '0族',
    atomicMass: 222,
    electronConfig: '4f¹⁴5d¹⁰6s²6p⁶',
    category: 'noble',
    isRadioactive: true,
    applications: ['地下地质勘探与地震前兆监测', '室内花岗岩石材放射性安全监测指标'],
    discoveryStory: '1900年由德国物理学家多恩发现。'
  },

  // ================= 周期 7 核心代表元素 =================
  {
    number: 88,
    symbol: 'Ra',
    name: '镭',
    pinyin: 'léi',
    englishName: 'Radium',
    period: 7,
    group: 2,
    groupName: 'ⅡA',
    atomicMass: 226,
    electronConfig: '7s²',
    category: 'metal',
    isRadioactive: true,
    applications: ['早期肿瘤放射治疗', '开启现代原子能与放射性物理学先河'],
    discoveryStory: '1898年居里夫妇在沥青铀矿中历经千辛万苦提炼发现，两次获诺贝尔奖。'
  },
  {
    number: 92,
    symbol: 'U',
    name: '铀',
    pinyin: 'yóu',
    englishName: 'Uranium',
    period: 7,
    group: 0,
    groupName: '锕系',
    series: 'actinide',
    atomicMass: 238.0,
    electronConfig: '5f³6d¹7s²',
    category: 'transition',
    isRadioactive: true,
    applications: ['核电站核裂变反应堆核心燃料（铀-235）', '战略核武器核心装药'],
    discoveryStory: '1789年由克拉普罗特发现，以天王星(Uranus)命名。'
  },
  {
    number: 94,
    symbol: 'Pu',
    name: '钚',
    pinyin: 'bù',
    englishName: 'Plutonium',
    period: 7,
    group: 0,
    groupName: '锕系',
    series: 'actinide',
    atomicMass: 244,
    electronConfig: '5f⁶7s²',
    category: 'transition',
    isRadioactive: true,
    isSynthetic: true,
    applications: ['深空探测器同位素温差电池（旅行者号核电池）', '核武器裂变装料'],
    discoveryStory: '1940年西博格等人在伯克利回旋加速器上人工合成。'
  },
  {
    number: 118,
    symbol: 'Og',
    name: '气奥',
    pinyin: 'ào',
    englishName: 'Oganesson',
    period: 7,
    group: 18,
    groupName: '0族',
    atomicMass: 294,
    electronConfig: '5f¹⁴6d¹⁰7s²7p⁶',
    category: 'noble',
    isRadioactive: true,
    isSynthetic: true,
    applications: ['目前元素周期表原子序数最大的元素，用于探索超重元素稳定岛假说'],
    discoveryStory: '2002年由俄罗斯杜布纳与美国劳伦斯利弗莫尔联合团队合成，以物理学家奥加涅相命名。'
  }
];

// 补齐 1~118 完整标准矩阵数据用于大周期表排布
export const FULL_PERIODIC_TABLE_118: ChemicalElement[] = (() => {
  const map = new Map<number, ChemicalElement>();
  PERIODIC_ELEMENTS.forEach(el => map.set(el.number, el));

  // 1-118 标准名称、符号与原子量数据
  const standardElements: { n: number; s: string; name: string; py: string; en: string; p: number; g: number; mass: number | string; cfg: string; cat: ElementCategory; rad?: boolean; syn?: boolean; ser?: 'lanthanide' | 'actinide' }[] = [
    { n: 1, s: 'H', name: '氢', py: 'qīng', en: 'Hydrogen', p: 1, g: 1, mass: 1.008, cfg: '1s¹', cat: 'nonmetal' },
    { n: 2, s: 'He', name: '氦', py: 'hài', en: 'Helium', p: 1, g: 18, mass: 4.003, cfg: '1s²', cat: 'noble' },
    { n: 3, s: 'Li', name: '锂', py: 'lǐ', en: 'Lithium', p: 2, g: 1, mass: 6.941, cfg: '2s¹', cat: 'metal' },
    { n: 4, s: 'Be', name: '铍', py: 'pí', en: 'Beryllium', p: 2, g: 2, mass: 9.012, cfg: '2s²', cat: 'metal' },
    { n: 5, s: 'B', name: '硼', py: 'péng', en: 'Boron', p: 2, g: 13, mass: 10.81, cfg: '2s²2p¹', cat: 'nonmetal' },
    { n: 6, s: 'C', name: '碳', py: 'tàn', en: 'Carbon', p: 2, g: 14, mass: 12.01, cfg: '2s²2p²', cat: 'nonmetal' },
    { n: 7, s: 'N', name: '氮', py: 'dàn', en: 'Nitrogen', p: 2, g: 15, mass: 14.01, cfg: '2s²2p³', cat: 'nonmetal' },
    { n: 8, s: 'O', name: '氧', py: 'yǎng', en: 'Oxygen', p: 2, g: 16, mass: 16.00, cfg: '2s²2p⁴', cat: 'nonmetal' },
    { n: 9, s: 'F', name: '氟', py: 'fú', en: 'Fluorine', p: 2, g: 17, mass: 19.00, cfg: '2s²2p⁵', cat: 'nonmetal' },
    { n: 10, s: 'Ne', name: '氖', py: 'nǎi', en: 'Neon', p: 2, g: 18, mass: 20.18, cfg: '2s²2p⁶', cat: 'noble' },
    { n: 11, s: 'Na', name: '钠', py: 'nà', en: 'Sodium', p: 3, g: 1, mass: 22.99, cfg: '3s¹', cat: 'metal' },
    { n: 12, s: 'Mg', name: '镁', py: 'měi', en: 'Magnesium', p: 3, g: 2, mass: 24.31, cfg: '3s²', cat: 'metal' },
    { n: 13, s: 'Al', name: '铝', py: 'lǚ', en: 'Aluminium', p: 3, g: 13, mass: 26.98, cfg: '3s²3p¹', cat: 'metal' },
    { n: 14, s: 'Si', name: '硅', py: 'guī', en: 'Silicon', p: 3, g: 14, mass: 28.09, cfg: '3s²3p²', cat: 'nonmetal' },
    { n: 15, s: 'P', name: '磷', py: 'lín', en: 'Phosphorus', p: 3, g: 15, mass: 30.97, cfg: '3s²3p³', cat: 'nonmetal' },
    { n: 16, s: 'S', name: '硫', py: 'liú', en: 'Sulfur', p: 3, g: 16, mass: 32.06, cfg: '3s²3p⁴', cat: 'nonmetal' },
    { n: 17, s: 'Cl', name: '氯', py: 'lǜ', en: 'Chlorine', p: 3, g: 17, mass: 35.45, cfg: '3s²3p⁵', cat: 'nonmetal' },
    { n: 18, s: 'Ar', name: '氩', py: 'yà', en: 'Argon', p: 3, g: 18, mass: 39.95, cfg: '3s²3p⁶', cat: 'noble' },
    { n: 19, s: 'K', name: '钾', py: 'jiǎ', en: 'Potassium', p: 4, g: 1, mass: 39.10, cfg: '4s¹', cat: 'metal' },
    { n: 20, s: 'Ca', name: '钙', py: 'gài', en: 'Calcium', p: 4, g: 2, mass: 40.08, cfg: '4s²', cat: 'metal' },
    { n: 21, s: 'Sc', name: '钪', py: 'kàng', en: 'Scandium', p: 4, g: 3, mass: 44.96, cfg: '3d¹4s²', cat: 'transition' },
    { n: 22, s: 'Ti', name: '钛', py: 'tài', en: 'Titanium', p: 4, g: 4, mass: 47.87, cfg: '3d²4s²', cat: 'transition' },
    { n: 23, s: 'V', name: '钒', py: 'fán', en: 'Vanadium', p: 4, g: 5, mass: 50.94, cfg: '3d³4s²', cat: 'transition' },
    { n: 24, s: 'Cr', name: '铬', py: 'gè', en: 'Chromium', p: 4, g: 6, mass: 52.00, cfg: '3d⁵4s¹', cat: 'transition' },
    { n: 25, s: 'Mn', name: '锰', py: 'měng', en: 'Manganese', p: 4, g: 7, mass: 54.94, cfg: '3d⁵4s²', cat: 'transition' },
    { n: 26, s: 'Fe', name: '铁', py: 'tiě', en: 'Iron', p: 4, g: 8, mass: 55.85, cfg: '3d⁶4s²', cat: 'transition' },
    { n: 27, s: 'Co', name: '钴', py: 'gǔ', en: 'Cobalt', p: 4, g: 9, mass: 58.93, cfg: '3d⁷4s²', cat: 'transition' },
    { n: 28, s: 'Ni', name: '镍', py: 'niè', en: 'Nickel', p: 4, g: 10, mass: 58.69, cfg: '3d⁸4s²', cat: 'transition' },
    { n: 29, s: 'Cu', name: '铜', py: 'tóng', en: 'Copper', p: 4, g: 11, mass: 63.55, cfg: '3d¹⁰4s¹', cat: 'transition' },
    { n: 30, s: 'Zn', name: '锌', py: 'xīn', en: 'Zinc', p: 4, g: 12, mass: 65.38, cfg: '3d¹⁰4s²', cat: 'transition' },
    { n: 31, s: 'Ga', name: '镓', py: 'jiā', en: 'Gallium', p: 4, g: 13, mass: 69.72, cfg: '4s²4p¹', cat: 'metal' },
    { n: 32, s: 'Ge', name: '锗', py: 'zhě', en: 'Germanium', p: 4, g: 14, mass: 72.63, cfg: '4s²4p²', cat: 'metal' },
    { n: 33, s: 'As', name: '砷', py: 'shēn', en: 'Arsenic', p: 4, g: 15, mass: 74.92, cfg: '4s²4p³', cat: 'nonmetal' },
    { n: 34, s: 'Se', name: '硒', py: 'xī', en: 'Selenium', p: 4, g: 16, mass: 78.96, cfg: '4s²4p⁴', cat: 'nonmetal' },
    { n: 35, s: 'Br', name: '溴', py: 'xiù', en: 'Bromine', p: 4, g: 17, mass: 79.90, cfg: '4s²4p⁵', cat: 'nonmetal' },
    { n: 36, s: 'Kr', name: '氪', py: 'kè', en: 'Krypton', p: 4, g: 18, mass: 83.80, cfg: '4s²4p⁶', cat: 'noble' },
    { n: 37, s: 'Rb', name: '铷', py: 'rú', en: 'Rubidium', p: 5, g: 1, mass: 85.47, cfg: '5s¹', cat: 'metal' },
    { n: 38, s: 'Sr', name: '锶', py: 'sī', en: 'Strontium', p: 5, g: 2, mass: 87.62, cfg: '5s²', cat: 'metal' },
    { n: 39, s: 'Y', name: '钇', py: 'yǐ', en: 'Yttrium', p: 5, g: 3, mass: 88.91, cfg: '4d¹5s²', cat: 'transition' },
    { n: 40, s: 'Zr', name: '锆', py: 'gào', en: 'Zirconium', p: 5, g: 4, mass: 91.22, cfg: '4d²5s²', cat: 'transition' },
    { n: 41, s: 'Nb', name: '铌', py: 'ní', en: 'Niobium', p: 5, g: 5, mass: 92.91, cfg: '4d⁴5s¹', cat: 'transition' },
    { n: 42, s: 'Mo', name: '钼', py: 'mù', en: 'Molybdenum', p: 5, g: 6, mass: 95.96, cfg: '4d⁵5s¹', cat: 'transition' },
    { n: 43, s: 'Tc', name: '锝', py: 'dé', en: 'Technetium', p: 5, g: 7, mass: '[98]', cfg: '4d⁵5s²', cat: 'transition', rad: true, syn: true },
    { n: 44, s: 'Ru', name: '钌', py: 'liǎo', en: 'Ruthenium', p: 5, g: 8, mass: 101.1, cfg: '4d⁷5s¹', cat: 'transition' },
    { n: 45, s: 'Rh', name: '铑', py: 'lǎo', en: 'Rhodium', p: 5, g: 9, mass: 102.9, cfg: '4d⁸5s¹', cat: 'transition' },
    { n: 46, s: 'Pd', name: '钯', py: 'bǎ', en: 'Palladium', p: 5, g: 10, mass: 106.4, cfg: '4d¹⁰', cat: 'transition' },
    { n: 47, s: 'Ag', name: '银', py: 'yín', en: 'Silver', p: 5, g: 11, mass: 107.9, cfg: '4d¹⁰5s¹', cat: 'transition' },
    { n: 48, s: 'Cd', name: '镉', py: 'gé', en: 'Cadmium', p: 5, g: 12, mass: 112.4, cfg: '4d¹⁰5s²', cat: 'transition' },
    { n: 49, s: 'In', name: '铟', py: 'yīn', en: 'Indium', p: 5, g: 13, mass: 114.8, cfg: '5s²5p¹', cat: 'metal' },
    { n: 50, s: 'Sn', name: '锡', py: 'xī', en: 'Tin', p: 5, g: 14, mass: 118.7, cfg: '5s²5p²', cat: 'metal' },
    { n: 51, s: 'Sb', name: '锑', py: 'tī', en: 'Antimony', p: 5, g: 15, mass: 121.8, cfg: '5s²5p³', cat: 'metal' },
    { n: 52, s: 'Te', name: '碲', py: 'dì', en: 'Tellurium', p: 5, g: 16, mass: 127.6, cfg: '5s²5p⁴', cat: 'nonmetal' },
    { n: 53, s: 'I', name: '碘', py: 'diǎn', en: 'Iodine', p: 5, g: 17, mass: 126.9, cfg: '5s²5p⁵', cat: 'nonmetal' },
    { n: 54, s: 'Xe', name: '氙', py: 'xiān', en: 'Xenon', p: 5, g: 18, mass: 131.3, cfg: '5s²5p⁶', cat: 'noble' },
    { n: 55, s: 'Cs', name: '铯', py: 'sè', en: 'Caesium', p: 6, g: 1, mass: 132.9, cfg: '6s¹', cat: 'metal' },
    { n: 56, s: 'Ba', name: '钡', py: 'bèi', en: 'Barium', p: 6, g: 2, mass: 137.3, cfg: '6s²', cat: 'metal' },
    // 镧系
    { n: 57, s: 'La', name: '镧', py: 'lán', en: 'Lanthanum', p: 6, g: 3, mass: 138.9, cfg: '5d¹6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 58, s: 'Ce', name: '铈', py: 'shì', en: 'Cerium', p: 6, g: 3, mass: 140.1, cfg: '4f¹5d¹6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 59, s: 'Pr', name: '镨', py: 'pǔ', en: 'Praseodymium', p: 6, g: 3, mass: 140.9, cfg: '4f³6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 60, s: 'Nd', name: '钕', py: 'nǚ', en: 'Neodymium', p: 6, g: 3, mass: 144.2, cfg: '4f⁴6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 61, s: 'Pm', name: '钷', py: 'pǒ', en: 'Promethium', p: 6, g: 3, mass: '[145]', cfg: '4f⁵6s²', cat: 'transition', rad: true, syn: true, ser: 'lanthanide' },
    { n: 62, s: 'Sm', name: '钐', py: 'shān', en: 'Samarium', p: 6, g: 3, mass: 150.4, cfg: '4f⁶6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 63, s: 'Eu', name: '铕', py: 'yǒu', en: 'Europium', p: 6, g: 3, mass: 152.0, cfg: '4f⁷6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 64, s: 'Gd', name: '钆', py: 'gá', en: 'Gadolinium', p: 6, g: 3, mass: 157.3, cfg: '4f⁷5d¹6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 65, s: 'Tb', name: '铽', py: 'tè', en: 'Terbium', p: 6, g: 3, mass: 158.9, cfg: '4f⁹6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 66, s: 'Dy', name: '镝', py: 'dī', en: 'Dysprosium', p: 6, g: 3, mass: 162.5, cfg: '4f¹⁰6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 67, s: 'Ho', name: '钬', py: 'huǒ', en: 'Holmium', p: 6, g: 3, mass: 164.9, cfg: '4f¹¹6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 68, s: 'Er', name: '铒', py: 'ěr', en: 'Erbium', p: 6, g: 3, mass: 167.3, cfg: '4f¹²6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 69, s: 'Tm', name: '铥', py: 'diū', en: 'Thulium', p: 6, g: 3, mass: 168.9, cfg: '4f¹³6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 70, s: 'Yb', name: '镱', py: 'yì', en: 'Ytterbium', p: 6, g: 3, mass: 173.1, cfg: '4f¹⁴6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 71, s: 'Lu', name: '镥', py: 'lǔ', en: 'Lutetium', p: 6, g: 3, mass: 175.0, cfg: '4f¹⁴5d¹6s²', cat: 'transition', ser: 'lanthanide' },
    { n: 72, s: 'Hf', name: '铪', py: 'hā', en: 'Hafnium', p: 6, g: 4, mass: 178.5, cfg: '5d²6s²', cat: 'transition' },
    { n: 73, s: 'Ta', name: '钽', py: 'tǎn', en: 'Tantalum', p: 6, g: 5, mass: 180.9, cfg: '5d³6s²', cat: 'transition' },
    { n: 74, s: 'W', name: '钨', py: 'wū', en: 'Tungsten', p: 6, g: 6, mass: 183.8, cfg: '5d⁴6s²', cat: 'transition' },
    { n: 75, s: 'Re', name: '铼', py: 'lái', en: 'Rhenium', p: 6, g: 7, mass: 186.2, cfg: '5d⁵6s²', cat: 'transition' },
    { n: 76, s: 'Os', name: '锇', py: 'é', en: 'Osmium', p: 6, g: 8, mass: 190.2, cfg: '5d⁶6s²', cat: 'transition' },
    { n: 77, s: 'Ir', name: '铱', py: 'yī', en: 'Iridium', p: 6, g: 9, mass: 192.2, cfg: '5d⁷6s²', cat: 'transition' },
    { n: 78, s: 'Pt', name: '铂', py: 'bó', en: 'Platinum', p: 6, g: 10, mass: 195.1, cfg: '5d⁹6s¹', cat: 'transition' },
    { n: 79, s: 'Au', name: '金', py: 'jīn', en: 'Gold', p: 6, g: 11, mass: 197.0, cfg: '5d¹⁰6s¹', cat: 'transition' },
    { n: 80, s: 'Hg', name: '汞', py: 'gǒng', en: 'Mercury', p: 6, g: 12, mass: 200.6, cfg: '5d¹⁰6s²', cat: 'transition' },
    { n: 81, s: 'Tl', name: '铊', py: 'tā', en: 'Thallium', p: 6, g: 13, mass: 204.4, cfg: '6s²6p¹', cat: 'metal' },
    { n: 82, s: 'Pb', name: '铅', py: 'qiān', en: 'Lead', p: 6, g: 14, mass: 207.2, cfg: '6s²6p²', cat: 'metal' },
    { n: 83, s: 'Bi', name: '铋', py: 'bì', en: 'Bismuth', p: 6, g: 15, mass: 209.0, cfg: '6s²6p³', cat: 'metal' },
    { n: 84, s: 'Po', name: '钋', py: 'pō', en: 'Polonium', p: 6, g: 16, mass: '[209]', cfg: '6s²6p⁴', cat: 'metal', rad: true },
    { n: 85, s: 'At', name: '砹', py: 'ài', en: 'Astatine', p: 6, g: 17, mass: '[210]', cfg: '6s²6p⁵', cat: 'nonmetal', rad: true },
    { n: 86, s: 'Rn', name: '氡', py: 'dōng', en: 'Radon', p: 6, g: 18, mass: '[222]', cfg: '6s²6p⁶', cat: 'noble', rad: true },
    { n: 87, s: 'Fr', name: '钫', py: 'fāng', en: 'Francium', p: 7, g: 1, mass: '[223]', cfg: '7s¹', cat: 'metal', rad: true },
    { n: 88, s: 'Ra', name: '镭', py: 'léi', en: 'Radium', p: 7, g: 2, mass: '[226]', cfg: '7s²', cat: 'metal', rad: true },
    // 锕系
    { n: 89, s: 'Ac', name: '锕', py: 'ā', en: 'Actinium', p: 7, g: 3, mass: '[227]', cfg: '6d¹7s²', cat: 'transition', rad: true, ser: 'actinide' },
    { n: 90, s: 'Th', name: '钍', py: 'tǔ', en: 'Thorium', p: 7, g: 3, mass: 232.0, cfg: '6d²7s²', cat: 'transition', rad: true, ser: 'actinide' },
    { n: 91, s: 'Pa', name: '镤', py: 'pú', en: 'Protactinium', p: 7, g: 3, mass: 231.0, cfg: '5f²6d¹7s²', cat: 'transition', rad: true, ser: 'actinide' },
    { n: 92, s: 'U', name: '铀', py: 'yóu', en: 'Uranium', p: 7, g: 3, mass: 238.0, cfg: '5f³6d¹7s²', cat: 'transition', rad: true, ser: 'actinide' },
    { n: 93, s: 'Np', name: '镎', py: 'ná', en: 'Neptunium', p: 7, g: 3, mass: '[237]', cfg: '5f⁴6d¹7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 94, s: 'Pu', name: '钚', py: 'bù', en: 'Plutonium', p: 7, g: 3, mass: '[244]', cfg: '5f⁶7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 95, s: 'Am', name: '镅', py: 'méi', en: 'Americium', p: 7, g: 3, mass: '[243]', cfg: '5f⁷7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 96, s: 'Cm', name: '锔', py: 'jú', en: 'Curium', p: 7, g: 3, mass: '[247]', cfg: '5f⁷6d¹7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 97, s: 'Bk', name: '锫', py: 'péi', en: 'Berkelium', p: 7, g: 3, mass: '[247]', cfg: '5f⁹7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 98, s: 'Cf', name: '锎', py: 'kāi', en: 'Californium', p: 7, g: 3, mass: '[251]', cfg: '5f¹⁰7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 99, s: 'Es', name: '锿', py: 'āi', en: 'Einsteinium', p: 7, g: 3, mass: '[252]', cfg: '5f¹¹7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 100, s: 'Fm', name: '镄', py: 'fèi', en: 'Fermium', p: 7, g: 3, mass: '[257]', cfg: '5f¹²7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 101, s: 'Md', name: '钔', py: 'mén', en: 'Mendelevium', p: 7, g: 3, mass: '[258]', cfg: '5f¹³7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 102, s: 'No', name: '锘', py: 'nuò', en: 'Nobelium', p: 7, g: 3, mass: '[259]', cfg: '5f¹⁴7s²', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    { n: 103, s: 'Lr', name: '铹', py: 'láo', en: 'Lawrencium', p: 7, g: 3, mass: '[262]', cfg: '5f¹⁴7s²7p¹', cat: 'transition', rad: true, syn: true, ser: 'actinide' },
    // 7周期超重元素
    { n: 104, s: 'Rf', name: '𬬻', py: 'lú', en: 'Rutherfordium', p: 7, g: 4, mass: '[265]', cfg: '6d²7s²', cat: 'transition', rad: true, syn: true },
    { n: 105, s: 'Db', name: '𬭊', py: 'dù', en: 'Dubnium', p: 7, g: 5, mass: '[268]', cfg: '6d³7s²', cat: 'transition', rad: true, syn: true },
    { n: 106, s: 'Sg', name: '𬭳', py: 'xǐ', en: 'Seaborgium', p: 7, g: 6, mass: '[271]', cfg: '6d⁴7s²', cat: 'transition', rad: true, syn: true },
    { n: 107, s: 'Bh', name: '𬭛', py: 'bō', en: 'Bohrium', p: 7, g: 7, mass: '[270]', cfg: '6d⁵7s²', cat: 'transition', rad: true, syn: true },
    { n: 108, s: 'Hs', name: '𬭶', py: 'hēi', en: 'Hassium', p: 7, g: 8, mass: '[277]', cfg: '6d⁶7s²', cat: 'transition', rad: true, syn: true },
    { n: 109, s: 'Mt', name: '鿏', py: 'mài', en: 'Meitnerium', p: 7, g: 9, mass: '[276]', cfg: '6d⁷7s²', cat: 'transition', rad: true, syn: true },
    { n: 110, s: 'Ds', name: '𫟼', py: 'dá', en: 'Darmstadtium', p: 7, g: 10, mass: '[281]', cfg: '6d⁹7s¹', cat: 'transition', rad: true, syn: true },
    { n: 111, s: 'Rg', name: '𬬭', py: 'lún', en: 'Roentgenium', p: 7, g: 11, mass: '[280]', cfg: '6d¹⁰7s¹', cat: 'transition', rad: true, syn: true },
    { n: 112, s: 'Cn', name: '鎶', py: 'gē', en: 'Copernicium', p: 7, g: 12, mass: '[285]', cfg: '6d¹⁰7s²', cat: 'transition', rad: true, syn: true },
    { n: 113, s: 'Nh', name: '鉨', py: 'nǐ', en: 'Nihonium', p: 7, g: 13, mass: '[284]', cfg: '7s²7p¹', cat: 'metal', rad: true, syn: true },
    { n: 114, s: 'Fl', name: '𫓧', py: 'fū', en: 'Flerovium', p: 7, g: 14, mass: '[289]', cfg: '7s²7p²', cat: 'metal', rad: true, syn: true },
    { n: 115, s: 'Mc', name: '镆', py: 'mò', en: 'Moscovium', p: 7, g: 15, mass: '[288]', cfg: '7s²7p³', cat: 'metal', rad: true, syn: true },
    { n: 116, s: 'Lv', name: '𫟷', py: 'lì', en: 'Livermorium', p: 7, g: 16, mass: '[293]', cfg: '7s²7p⁴', cat: 'metal', rad: true, syn: true },
    { n: 117, s: 'Ts', name: '鿬', py: 'tián', en: 'Tennessine', p: 7, g: 17, mass: '[294]', cfg: '7s²7p⁵', cat: 'nonmetal', rad: true, syn: true },
    { n: 118, s: 'Og', name: '气奥', py: 'ào', en: 'Oganesson', p: 7, g: 18, mass: '[294]', cfg: '7s²7p⁶', cat: 'noble', rad: true, syn: true }
  ];

  return standardElements.map(se => {
    const detailed = map.get(se.n);
    if (detailed) {
      return detailed;
    }

    const groupNames: Record<number, string> = {
      1: 'ⅠA', 2: 'ⅡA', 3: 'ⅢB', 4: 'ⅣB', 5: 'ⅤB', 6: 'ⅥB', 7: 'ⅦB',
      8: 'Ⅷ', 9: 'Ⅷ', 10: 'Ⅷ', 11: 'ⅠB', 12: 'ⅡB', 13: 'ⅢA', 14: 'ⅣA',
      15: 'ⅤA', 16: 'ⅥA', 17: 'ⅦA', 18: '0族'
    };

    return {
      number: se.n,
      symbol: se.s,
      name: se.name,
      pinyin: se.py,
      englishName: se.en,
      period: se.p,
      group: se.g,
      groupName: se.ser ? (se.ser === 'lanthanide' ? '镧系' : '锕系') : groupNames[se.g] || '',
      atomicMass: se.mass,
      electronConfig: se.cfg,
      category: se.cat,
      isRadioactive: se.rad || false,
      isSynthetic: se.syn || false,
      series: se.ser,
      applications: [`原子序数 ${se.n} 的化学元素，用于科研、材料科学及现代物理研究。`]
    };
  });
})();
