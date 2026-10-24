import { FullPepExperiment, VolumeInfo } from '../types/physics';

export const PEP_VOLUMES: VolumeInfo[] = [
  {
    id: 'grade8-vol1',
    name: '八年级上册',
    grade: '初二',
    term: '第一学期',
    description: '机械运动、声现象、物态变化、光现象、透镜及其应用、质量与密度',
    chaptersCount: 6,
  },
  {
    id: 'grade8-vol2',
    name: '八年级下册',
    grade: '初二',
    term: '第二学期',
    description: '力、运动和力、压强、浮力、功和机械能、简单机械',
    chaptersCount: 6,
  },
  {
    id: 'grade9-vol1',
    name: '九年级上册',
    grade: '初三',
    term: '第一学期',
    description: '内能、内能的利用、电流和电路、电压和电阻、欧姆定律',
    chaptersCount: 5,
  },
  {
    id: 'grade9-vol2',
    name: '九年级下册',
    grade: '初三',
    term: '第二学期',
    description: '电功率、生活用电、电与磁、信息的传递、能源与可持续发展',
    chaptersCount: 5,
  },
];

export const ALL_PEP_EXPERIMENTS: FullPepExperiment[] = [
  {
    "id": "exp-001",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 1,
    "chapterTitle": "机械运动",
    "sectionNumber": "第1节",
    "sectionTitle": "长度和时间的测量",
    "title": "用刻度尺测量长度",
    "categoryTag": "实验",
    "purpose": "练习正确使用刻度尺测长度，理解测量结果由数值和单位组成。",
    "principle": "待测长度与刻度尺标准长度比较。",
    "procedures": "观察零刻度线、量程、分度值；零刻度线对准物体一端，刻度边紧靠被测边并平行；视线正对刻度线读数；记录数值和单位；测作业本、课本长宽厚。",
    "precautions": "刻度尺不能歪斜；视线不能斜视；必须写单位；注意量程和分度值。",
    "apparatus": [
      "刻度尺",
      "作业本",
      "课本",
      "铅笔等。"
    ],
    "apparatus3DTypes": [
      "ruler"
    ]
  },
  {
    "id": "exp-002",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 1,
    "chapterTitle": "机械运动",
    "sectionNumber": "第1节",
    "sectionTitle": "长度和时间的测量",
    "title": "用秒表测量时间",
    "categoryTag": "实验",
    "purpose": "练习秒表使用，测量脉搏跳动10次时间、正常行走一步时间。",
    "principle": "时间的基本单位是秒，秒表计时。",
    "procedures": "按动按钮观察指针/数字变化；测脉搏10次所用时间；测正常行走一步所用时间。",
    "precautions": "先熟悉启动、停止、归零按钮；计时起止要准确；记录单位。",
    "apparatus": [
      "机械秒表或电子秒表。"
    ],
    "apparatus3DTypes": [
      "stopwatch"
    ]
  },
  {
    "id": "exp-003",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 1,
    "chapterTitle": "机械运动",
    "sectionNumber": "第4节",
    "sectionTitle": "速度的测量",
    "title": "测量小车运动的速度",
    "categoryTag": "实验",
    "purpose": "测量小车沿斜面下滑的平均速度，理解 v = s / t v=s/t。",
    "principle": "用刻度尺测路程，用秒表测时间，算平均速度。",
    "procedures": "搭小坡度斜面；测全程路程 s 1 s 1 ​ 和时间 t 1 t 1 ​ ，算 v 1 v 1 ​ ；把金属片移至中部，测上半段 s 2 s 2 ​ 、 t 2 t 2 ​ ，算 v 2 v 2 ​ 。",
    "precautions": "坡度要小；小车从同一位置由静止释放；金属片位置准确；时间测量尽量减小误差。",
    "apparatus": [
      "长木板",
      "木块",
      "小车",
      "金属片",
      "刻度尺",
      "秒表。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "stopwatch",
      "incline_cart"
    ]
  },
  {
    "id": "exp-004",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 1,
    "chapterTitle": "机械运动",
    "sectionNumber": "第4节",
    "sectionTitle": "速度的测量",
    "title": "用传感器测量物体运动的速度",
    "categoryTag": "拓展实验",
    "purpose": "用超声波传感器和计算机即时测量小车在不同位置的速度。",
    "principle": "传感器测不同时刻小车与它的距离，计算机算速度。",
    "procedures": "固定传感器；让小车在斜面运动；采集距离—时间数据；观察速度变化。",
    "precautions": "传感器位置合适；实验前校准；按设备说明操作。",
    "apparatus": [
      "斜面",
      "可移动小车",
      "超声波传感器",
      "计算机及采集软件。"
    ],
    "apparatus3DTypes": [
      "incline_cart"
    ]
  },
  {
    "id": "exp-005",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第1节",
    "sectionTitle": "声音的产生与传播",
    "title": "拨动橡皮筋、摸喉头观察发声",
    "categoryTag": "想想做做",
    "purpose": "归纳声音由物体振动产生。",
    "principle": "发声体在振动。",
    "procedures": "拨动橡皮筋听声并观察振动；说话时摸颈前喉头。",
    "precautions": "观察振动与发声同时发生；避免过度用力。",
    "apparatus": [
      "绷紧的橡皮筋",
      "桌子等。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-006",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第1节",
    "sectionTitle": "声音的产生与传播",
    "title": "研究声音的传播",
    "categoryTag": "演示：真空罩中的闹钟",
    "purpose": "说明声音传播需要介质，真空不能传声。",
    "principle": "空气传声；抽气后声音减弱，进气后增强。",
    "procedures": "响铃闹钟放入玻璃罩；逐渐抽气听声音变化；再让空气进入听变化。",
    "precautions": "密封良好；抽气机按规范操作；结论由“逐渐抽气”推理得出。",
    "apparatus": [
      "玻璃罩",
      "闹钟",
      "抽气机。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-007",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第1节",
    "sectionTitle": "声音的产生与传播",
    "title": "桌子传声",
    "categoryTag": "想想做做",
    "purpose": "说明固体可以传声。",
    "principle": "固体是传声介质。",
    "procedures": "耳朵贴桌面，另一同学轻刮桌子，比较贴桌与不贴桌听到的声音。",
    "precautions": "轻刮避免干扰；保持安静。",
    "apparatus": [
      "桌子。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-008",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第2节",
    "sectionTitle": "声音的特性",
    "title": "钢尺振动与音调",
    "categoryTag": "想想做做",
    "purpose": "探究音调与振动快慢（频率）的关系。",
    "principle": "钢尺伸出越短，振动越快，音调越高。",
    "procedures": "钢尺紧按桌面，改变伸出长度并拨动；听音调、观察振动快慢。",
    "precautions": "每次拨动幅度相近；注意听音调变化。",
    "apparatus": [
      "钢尺",
      "桌面。"
    ],
    "apparatus3DTypes": [
      "ruler"
    ]
  },
  {
    "id": "exp-009",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第2节",
    "sectionTitle": "声音的特性",
    "title": "观察声音的波形",
    "categoryTag": "演示",
    "purpose": "观察不同频率声音的波形疏密，理解频率决定音调。",
    "principle": "高音调波形密集，低音调波形稀疏。",
    "procedures": "把音叉声音输入显示设备；换不同频率音叉；比较波形。",
    "precautions": "避免环境噪声干扰；设备量程合适。",
    "apparatus": [
      "音叉",
      "示波器/计算机/手机声学软件",
      "麦克风。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-010",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第2节",
    "sectionTitle": "声音的特性",
    "title": "决定响度的因素",
    "categoryTag": "演示：音叉弹乒乓球",
    "purpose": "探究响度与振幅、距离的关系。",
    "principle": "振幅越大响度越大；离声源越远听到越弱。",
    "procedures": "轻敲/重敲音叉，使乒乓球被弹开，比较弹开幅度和响度。",
    "precautions": "乒乓球悬线长度合适；敲击力度变化明显但安全。",
    "apparatus": [
      "音叉",
      "橡皮锤",
      "细线",
      "乒乓球",
      "铁架台。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-011",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第2节",
    "sectionTitle": "声音的特性",
    "title": "比较不同乐器发出声音的波形",
    "categoryTag": "演示",
    "purpose": "说明音色与发声体材料、结构有关。",
    "principle": "音调相同但波形形状不同，音色不同。",
    "procedures": "播放三种声音，比较波形异同。",
    "precautions": "保持音调相同；注意区分频率与波形形状。",
    "apparatus": [
      "音叉",
      "钢琴",
      "长笛发出的C调1声音及波形显示设备。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-012",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第3节",
    "sectionTitle": "声的利用",
    "title": "声音能否传递能量",
    "categoryTag": "演示：扬声器对烛焰",
    "purpose": "说明声波能传递能量。",
    "principle": "扬声器振动使烛焰颤动。",
    "procedures": "扬声器对准烛焰播放音乐，观察烛焰。",
    "precautions": "蜡烛火焰小且稳定；扬声器不要过近以免危险。",
    "apparatus": [
      "扬声器",
      "音源",
      "蜡烛。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-013",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第4节",
    "sectionTitle": "噪声的危害和控制",
    "title": "观察噪声的波形",
    "categoryTag": "演示",
    "purpose": "从物理角度认识噪声是发声体无规则振动产生的。",
    "principle": "噪声波形杂乱无规则。",
    "procedures": "刮玻璃产生噪声，观察波形并与音叉波形比较。",
    "precautions": "声音刺耳，控制时间；设备采集正常。",
    "apparatus": [
      "泡沫塑料",
      "玻璃",
      "示波器/声学软件。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-014",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 2,
    "chapterTitle": "声现象",
    "sectionNumber": "第5节",
    "sectionTitle": "跨学科实践",
    "title": "制作隔音房间模型",
    "categoryTag": "跨学科实践",
    "purpose": "测试不同材料/结构的隔音性能，提出隔音方案。",
    "principle": "从防止噪声产生、阻断传播、防止入耳角度控制噪声。",
    "procedures": "先测未隔音时铃声强弱；在盒内相应区域安装材料；再测隔音后铃声强弱；比较评价。",
    "precautions": "测试位置一致；材料安全环保；控制厚度和空间占用；公平比较。",
    "apparatus": [
      "包装盒/鞋盒",
      "闹钟",
      "隔音材料",
      "手机或声级测量软件等。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-015",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第1节",
    "sectionTitle": "温度",
    "title": "自制温度计",
    "categoryTag": "想想做做",
    "purpose": "理解液体热胀冷缩测温原理。",
    "principle": "小瓶内液体受热膨胀，细管水柱上升。",
    "procedures": "小瓶装满带色水，插细管塞紧；放入热水观察水柱；放入冷水观察。",
    "precautions": "塞紧不漏水；细管竖直；热水防烫。",
    "apparatus": [
      "小瓶",
      "带孔橡皮塞",
      "透明细管",
      "带颜色水",
      "热水",
      "冷水。"
    ],
    "apparatus3DTypes": [
      "thermometer"
    ]
  },
  {
    "id": "exp-016",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第1节",
    "sectionTitle": "温度",
    "title": "用温度计测量水的温度",
    "categoryTag": "实验",
    "purpose": "练习实验室温度计测液体温度。",
    "principle": "温度计玻璃泡与被测液体充分接触，示数稳定后读数。",
    "procedures": "观察量程和分度值；玻璃泡全部浸入液体，不碰容器底壁；稳定后视线与液面相平读数；记录。",
    "precautions": "不能超量程；读数时玻璃泡留在液体中；防烫。",
    "apparatus": [
      "实验室温度计",
      "烧杯",
      "冷水",
      "温水",
      "热水。"
    ],
    "apparatus3DTypes": [
      "thermometer",
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-017",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第1节",
    "sectionTitle": "温度",
    "title": "测量冰箱冷藏室和冷冻室温度",
    "categoryTag": "想想做做",
    "purpose": "了解不同食物适宜保存温度。",
    "principle": "用温度计测量不同位置温度。",
    "procedures": "选择温度计；分别测冷藏室、冷冻室不同位置温度；记录分析。",
    "precautions": "温度计量程合适；冷冻室取放迅速；注意低温防冻。",
    "apparatus": [
      "合适量程温度计",
      "冰箱。"
    ],
    "apparatus3DTypes": [
      "thermometer"
    ]
  },
  {
    "id": "exp-018",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第2节",
    "sectionTitle": "熔化和凝固",
    "title": "研究固体熔化时温度的变化规律",
    "categoryTag": "演示",
    "purpose": "探究海波和石蜡熔化时温度变化规律，区分晶体和非晶体。",
    "principle": "海波有固定熔点，石蜡无固定熔点。",
    "procedures": "水浴加热；每隔1 min记录温度；绘制温度—时间图像；比较海波和石蜡。",
    "precautions": "注意避免烫伤；温度计玻璃泡不碰试管底壁；水浴加热使受热均匀；记录间隔不宜过长。",
    "apparatus": [
      "试管",
      "温度计",
      "烧杯",
      "水",
      "酒精灯",
      "铁架台",
      "海波",
      "石蜡",
      "钟表。"
    ],
    "apparatus3DTypes": [
      "stopwatch",
      "thermometer",
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-019",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第2节",
    "sectionTitle": "熔化和凝固",
    "title": "绘制熔化图像",
    "categoryTag": "想想做做",
    "purpose": "用图像直观总结熔化规律。",
    "principle": "以时间为横轴、温度为纵轴描点连线。",
    "procedures": "描点；平滑连线；分析平台段。",
    "precautions": "坐标标度合理；连线平滑；区分晶体和非晶体图像。",
    "apparatus": [
      "实验数据",
      "坐标纸。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-020",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第3节",
    "sectionTitle": "汽化和液化",
    "title": "探究水在沸腾前后温度变化的特点",
    "categoryTag": "实验",
    "purpose": "探究水沸腾前后温度变化及沸腾条件。",
    "principle": "沸腾前温度升高，沸腾时温度保持不变，继续吸热。",
    "procedures": "加热水；水温接近90℃开始每隔0.5 min记录；沸腾后继续4~5 min；绘制温度—时间图像。",
    "precautions": "注意避免烫伤；温度计正确使用；读数和计时准确；结论要基于数据。",
    "apparatus": [
      "铁架台",
      "烧杯",
      "水",
      "实验室温度计",
      "酒精灯/电磁炉",
      "石棉网",
      "钟表。"
    ],
    "apparatus3DTypes": [
      "stopwatch",
      "thermometer",
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-021",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第3节",
    "sectionTitle": "汽化和液化",
    "title": "纸锅烧水",
    "categoryTag": "想想做做",
    "purpose": "说明水沸腾时吸热但温度不变，纸锅温度不易达到着火点。",
    "principle": "水沸腾吸热，纸锅温度接近水的沸点。",
    "procedures": "纸锅装水加热，注意火苗不烧水面以上纸；观察水沸腾而纸锅不燃。",
    "precautions": "火苗不要烧到水面以上纸边；注意防火防烫。",
    "apparatus": [
      "厚纸做的小纸锅",
      "水",
      "热源",
      "铁架台。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-022",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第3节",
    "sectionTitle": "汽化和液化",
    "title": "酒精蒸发吸热",
    "categoryTag": "想想做做",
    "purpose": "说明蒸发吸热有致冷作用，蒸发快慢与空气流动有关。",
    "principle": "酒精蒸发吸热使温度计示数下降；扇风加快蒸发。",
    "procedures": "酒精涂手背感受；酒精涂温度计玻璃泡并扇风观察示数；不涂酒精扇风对照。",
    "precautions": "酒精易燃，远离火源；不要入口；通风。",
    "apparatus": [
      "酒精",
      "温度计",
      "扇子。"
    ],
    "apparatus3DTypes": [
      "thermometer"
    ]
  },
  {
    "id": "exp-023",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 3,
    "chapterTitle": "物态变化",
    "sectionNumber": "第5节",
    "sectionTitle": "跨学科实践",
    "title": "探索厨房中的物态变化问题",
    "categoryTag": "跨学科实践",
    "purpose": "观察厨房中沸腾、蒸发、液化、熔化等物态变化，提出改进建议。",
    "principle": "物态变化伴随吸热/放热，影响烹饪效率和安全。",
    "procedures": "观察煮饺子、烧水、揭开锅盖“白雾”等现象；记录物态变化；分析大火/小火影响；提出并检验建议。",
    "precautions": "必须有成年人在场；防烫伤；正确使用厨具；注意安全。",
    "apparatus": [
      "厨房锅具",
      "水",
      "食用油",
      "饺子等食材",
      "温度计（可选）",
      "记录表。"
    ],
    "apparatus3DTypes": [
      "thermometer"
    ]
  },
  {
    "id": "exp-024",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第1节",
    "sectionTitle": "光的直线传播",
    "title": "光在水和玻璃中的传播",
    "categoryTag": "演示",
    "purpose": "说明光在同种均匀介质中沿直线传播。",
    "principle": "水中、玻璃中光路为直线。",
    "procedures": "水中滴牛奶搅匀，激光射入观察径迹；激光射入玻璃砖观察径迹。",
    "precautions": "激光不能直射眼睛；水中加少量牛奶显示光路。",
    "apparatus": [
      "玻璃水槽",
      "水",
      "少量牛奶",
      "激光笔",
      "玻璃砖。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-025",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第1节",
    "sectionTitle": "光的直线传播",
    "title": "小孔成像",
    "categoryTag": "想想做做",
    "purpose": "用光沿直线传播解释小孔成像，观察像的特点。",
    "principle": "烛焰不同点发出的光经小孔沿直线传播到薄膜，成倒立像。",
    "procedures": "罐底打小孔，罐口蒙膜；小孔对着烛焰；观察薄膜上的像；改变距离观察像的变化。",
    "precautions": "环境较暗；小孔不宜过大；注意防火。",
    "apparatus": [
      "空罐",
      "半透明塑料膜",
      "橡皮筋",
      "小孔",
      "蜡烛。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-026",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第2节",
    "sectionTitle": "光的反射",
    "title": "探究光的反射定律",
    "categoryTag": "实验",
    "purpose": "探究反射光线、入射光线、法线关系和反射角与入射角关系。",
    "principle": "三线共面、分居法线两侧、反射角等于入射角。",
    "procedures": "纸板竖直立在平面镜上；激光沿不同角度入射，记录光路；量 ∠ i ∠i、 ∠ r ∠r；把纸板NOF向前/后折，观察反射光是否可见。",
    "precautions": "纸板与镜面垂直；激光不射眼；多次测量找普遍规律；折转纸板验证共面。",
    "apparatus": [
      "平面镜",
      "可折转白色纸板",
      "激光笔",
      "量角器",
      "笔。"
    ],
    "apparatus3DTypes": [
      "plane_mirror"
    ]
  },
  {
    "id": "exp-027",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第3节",
    "sectionTitle": "平面镜成像",
    "title": "探究平面镜成像的特点",
    "categoryTag": "实验",
    "purpose": "探究像与物的大小、距离、虚实和对称关系。",
    "principle": "平面镜成虚像，像与物大小相等、到镜面距离相等、连线与镜面垂直。",
    "procedures": "玻璃板竖立纸上；点燃蜡烛放前面；移动未点燃蜡烛与像重合，记录位置；测物距和像距；换不同长度蜡烛；用光屏承接像。",
    "precautions": "玻璃板竖直；环境较暗；用未点燃蜡烛确定像位置；注意防火；光屏承接不到说明虚像。",
    "apparatus": [
      "玻璃板",
      "两支相同/不同蜡烛",
      "白纸",
      "刻度尺",
      "火柴",
      "光屏。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "plane_mirror",
      "convex_lens"
    ]
  },
  {
    "id": "exp-028",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第3节",
    "sectionTitle": "平面镜成像",
    "title": "用光屏承接平面镜成的像",
    "categoryTag": "想想做做",
    "purpose": "验证平面镜所成像是虚像。",
    "principle": "虚像不能呈现在光屏上。",
    "procedures": "在玻璃板后放光屏，观察光屏上能否承接到像。",
    "precautions": "光屏位置在像处；观察仔细。",
    "apparatus": [
      "玻璃板",
      "蜡烛",
      "光屏。"
    ],
    "apparatus3DTypes": [
      "plane_mirror",
      "convex_lens"
    ]
  },
  {
    "id": "exp-029",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第4节",
    "sectionTitle": "光的折射",
    "title": "研究光的折射现象",
    "categoryTag": "演示",
    "purpose": "观察光从空气斜射入水中的偏折，认识折射角和光路可逆。",
    "principle": "空气斜射入水，折射光线向法线偏折，折射角小于入射角；垂直入射方向不变。",
    "procedures": "激光斜射入水，观察空气和水中径迹；改变入射角多次；观察垂直入射情况。",
    "precautions": "激光不射眼；加少量牛奶/烟雾显示光路；注意法线。",
    "apparatus": [
      "玻璃水槽",
      "水",
      "激光笔",
      "量角器（可选）。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-030",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第5节",
    "sectionTitle": "光的色散",
    "title": "观察光的色散",
    "categoryTag": "演示：三棱镜",
    "purpose": "说明白光是复色光。",
    "principle": "不同色光经三棱镜折射偏折程度不同，分解为红橙黄绿蓝靛紫。",
    "procedures": "太阳光照射三棱镜，白屏承接彩色光带；观察颜色顺序。",
    "precautions": "避免强光直射眼睛；白屏位置合适。",
    "apparatus": [
      "三棱镜",
      "太阳光/白光源",
      "白屏。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-031",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 4,
    "chapterTitle": "光现象",
    "sectionNumber": "第5节",
    "sectionTitle": "光的色散",
    "title": "水盘平面镜色散实验",
    "categoryTag": "想想做做",
    "purpose": "无三棱镜时观察色散。",
    "principle": "光经水、平面镜反射折射后色散。",
    "procedures": "盘盛水，平面镜斜放浸入水中；阳光照水下镜面反射到白墙/白纸；观察彩色光带。",
    "precautions": "镜子固定；阳光不要直射眼。",
    "apparatus": [
      "深盘",
      "水",
      "平面镜",
      "白墙/白纸",
      "阳光。"
    ],
    "apparatus3DTypes": [
      "plane_mirror"
    ]
  },
  {
    "id": "exp-032",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 5,
    "chapterTitle": "透镜及其应用",
    "sectionNumber": "第1节",
    "sectionTitle": "透镜",
    "title": "两种透镜对光的作用",
    "categoryTag": "演示",
    "purpose": "说明凸透镜会聚光、凹透镜发散光。",
    "principle": "平行主光轴的光经凸透镜会聚于焦点，经凹透镜发散。",
    "procedures": "平行光分别射向凸透镜和凹透镜，观察偏折方向。",
    "precautions": "激光不射眼；透镜正对平行光。",
    "apparatus": [
      "凸透镜",
      "凹透镜",
      "平行光源/激光束",
      "光屏。"
    ],
    "apparatus3DTypes": [
      "convex_lens"
    ]
  },
  {
    "id": "exp-033",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 5,
    "chapterTitle": "透镜及其应用",
    "sectionNumber": "第1节",
    "sectionTitle": "透镜",
    "title": "利用阳光测量凸透镜焦距",
    "categoryTag": "想想做做",
    "purpose": "用平行光会聚法测凸透镜焦距。",
    "principle": "太阳光近似平行光，会聚成最亮最小光斑处为焦点。",
    "procedures": "凸透镜正对阳光，白纸在另一侧移动找到最小最亮光斑；测光斑到透镜距离。",
    "precautions": "不要长时间直视太阳；纸不要长时间烤焦；注意防火。",
    "apparatus": [
      "凸透镜",
      "白纸/光屏",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "convex_lens"
    ]
  },
  {
    "id": "exp-034",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 5,
    "chapterTitle": "透镜及其应用",
    "sectionNumber": "第2节",
    "sectionTitle": "生活中的透镜",
    "title": "制作模型照相机",
    "categoryTag": "想想做做",
    "purpose": "模拟照相机成像，观察倒立缩小实像。",
    "principle": "凸透镜成倒立缩小实像。",
    "procedures": "一筒装凸透镜，另一筒蒙薄膜；套合；对着明亮室外，前后滑动找清晰像；观察像的正倒。",
    "precautions": "环境较暗；透镜和薄膜平行；不要直视强光。",
    "apparatus": [
      "两个粗细相差小的纸筒",
      "凸透镜（焦距5~10 cm）",
      "半透明薄膜。"
    ],
    "apparatus3DTypes": [
      "convex_lens"
    ]
  },
  {
    "id": "exp-035",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 5,
    "chapterTitle": "透镜及其应用",
    "sectionNumber": "第2节",
    "sectionTitle": "生活中的透镜",
    "title": "观察投影仪成像",
    "categoryTag": "演示",
    "purpose": "观察投影仪成放大倒立实像。",
    "principle": "物距在f与2f之间，凸透镜成放大倒立实像。",
    "procedures": "取下平面镜，投影片放载物台，调节镜头，在天花板得到清晰像；观察大小正倒。",
    "precautions": "防止强光刺眼；按教师指导操作。",
    "apparatus": [
      "投影仪",
      "投影片",
      "天花板/屏幕。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-036",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 5,
    "chapterTitle": "透镜及其应用",
    "sectionNumber": "第3节",
    "sectionTitle": "凸透镜成像的规律",
    "title": "探究凸透镜成像的规律",
    "categoryTag": "实验",
    "purpose": "探究物距与像的虚实、大小、正倒、像距关系。",
    "principle": "u > 2 f u>2f 倒立缩小实像； u = 2 f u=2f 倒立等大实像； f < u < 2 f f<u<2f 倒立放大实像； u < f u<f 正立放大虚像。",
    "procedures": "调烛焰/发光体、透镜、光屏中心大致同高；物体从远处移近；移动光屏找清晰像；记录物距、像距、像性质；光屏承接不到时从光屏一侧观察虚像。",
    "precautions": "三者中心同高；每次找最清晰像；记录焦距；物距像距测量准确。",
    "apparatus": [
      "光具座",
      "凸透镜",
      "发光物体/LED",
      "光屏",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "convex_lens"
    ]
  },
  {
    "id": "exp-037",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 5,
    "chapterTitle": "透镜及其应用",
    "sectionNumber": "第5节",
    "sectionTitle": "跨学科实践",
    "title": "制作望远镜",
    "categoryTag": "跨学科实践",
    "purpose": "用两组凸透镜制作望远镜，观察远处物体。",
    "principle": "物镜成实像，目镜起放大镜作用；放大倍率约为物镜焦距/目镜焦距。",
    "procedures": "测焦距和直径；设计两段可套合镜筒；固定物镜和目镜；观察远处物体，调节镜筒长度至清晰。",
    "precautions": "放大倍率不宜过大；镜筒长度留调节空间；物镜直径大于目镜；不要直视太阳。",
    "apparatus": [
      "焦距较长直径较大的凸透镜作物镜",
      "焦距较短直径较小的凸透镜作目镜",
      "纸筒/瓦楞纸板",
      "胶带等。"
    ],
    "apparatus3DTypes": [
      "plane_mirror",
      "convex_lens"
    ]
  },
  {
    "id": "exp-038",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 6,
    "chapterTitle": "质量与密度",
    "sectionNumber": "第1节",
    "sectionTitle": "质量",
    "title": "用托盘天平测量物体的质量",
    "categoryTag": "实验",
    "purpose": "练习托盘天平测质量。",
    "principle": "等臂天平平衡时，左盘物体质量等于右盘砝码总质量加游码示数。",
    "procedures": "天平放水平桌面；游码归零；调平衡螺母使指针指分度盘中线；左物右码；加减砝码并移游码至平衡；读数。",
    "precautions": "被测质量不超过称量；用镊子取砝码；潮湿物体和化学药品不能直接放盘；不能用手接触砝码。",
    "apparatus": [
      "托盘天平",
      "砝码",
      "镊子",
      "被测物体（橡皮",
      "铅笔等）。"
    ],
    "apparatus3DTypes": [
      "balance"
    ]
  },
  {
    "id": "exp-039",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 6,
    "chapterTitle": "质量与密度",
    "sectionNumber": "第2节",
    "sectionTitle": "密度",
    "title": "探究物质的质量与体积的关系",
    "categoryTag": "实验",
    "purpose": "探究同种物质质量与体积关系，引入密度。",
    "principle": "同种物质质量与体积之比不变；不同物质比值一般不同。",
    "procedures": "测各物体质量和体积；填表；以V为横轴、m为纵轴描点连线；分析图像。",
    "precautions": "同一物质多组数据；体积测量准确；图像标度合理；结论基于数据。",
    "apparatus": [
      "天平",
      "砝码",
      "大小不同的规则铝块（或铁块/木块）",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "balance"
    ]
  },
  {
    "id": "exp-040",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 6,
    "chapterTitle": "质量与密度",
    "sectionNumber": "第3节",
    "sectionTitle": "测量液体和固体的密度",
    "title": "测量盐水的密度",
    "categoryTag": "实验",
    "purpose": "用天平和量筒测液体密度。",
    "principle": "ρ = m / V ρ=m/V。",
    "procedures": "测杯和盐水总质量 m 1 m 1 ​ ；倒部分盐水入量筒测体积V；测杯和剩余盐水质量 m 2 m 2 ​ ；算量筒中盐水质量 m = m 1 − m 2 m=m 1 ​ −m 2 ​ ；算密度。",
    "precautions": "量筒读数视线与液面相平；倒盐水不洒；先测总质量再倒出可减小误差。",
    "apparatus": [
      "天平",
      "砝码",
      "量筒",
      "烧杯",
      "盐水。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner",
      "balance"
    ]
  },
  {
    "id": "exp-041",
    "volume": "grade8-vol1",
    "volumeName": "八年级上册",
    "chapterNumber": 6,
    "chapterTitle": "质量与密度",
    "sectionNumber": "第3节",
    "sectionTitle": "测量液体和固体的密度",
    "title": "测量小石块的密度",
    "categoryTag": "实验",
    "purpose": "用天平和量筒测不规则固体密度。",
    "principle": "排水法测体积， ρ = m / V ρ=m/V。",
    "procedures": "测小石块质量m；量筒装适量水读 V 1 V 1 ​ ；石块浸没水中读 V 2 V 2 ​ ；体积 V = V 2 − V 1 V=V 2 ​ −V 1 ​ ；算密度。",
    "precautions": "石块要浸没；不吸水；轻放防溅水；量筒读数视线相平。",
    "apparatus": [
      "天平",
      "砝码",
      "量筒",
      "水",
      "小石块",
      "细线。"
    ],
    "apparatus3DTypes": [
      "balance"
    ]
  },
  {
    "id": "exp-042",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 7,
    "chapterTitle": "力",
    "sectionNumber": "第1节",
    "sectionTitle": "力",
    "title": "观察磁体对小铁球的作用",
    "categoryTag": "演示",
    "purpose": "说明力可以改变物体运动状态。",
    "principle": "磁体对小铁球施力，小球速度/方向改变。",
    "procedures": "磁体靠近静止小铁球；小球从斜面滚下，磁体放正前方/侧旁，观察运动变化。",
    "precautions": "控制小球起点；磁体放置安全。",
    "apparatus": [
      "小铁球",
      "斜面",
      "条形磁体",
      "水平桌面。"
    ],
    "apparatus3DTypes": [
      "incline_cart",
      "solenoid_magnet"
    ]
  },
  {
    "id": "exp-043",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 7,
    "chapterTitle": "力",
    "sectionNumber": "第1节",
    "sectionTitle": "力",
    "title": "推门感受力的作用点",
    "categoryTag": "想想做做",
    "purpose": "说明力的作用点影响力的作用效果。",
    "principle": "同样大小力，作用点离门轴越远越容易关门。",
    "procedures": "在A、B、C处用同样大小力推门，感受难易。",
    "precautions": "轻推；注意门后安全。",
    "apparatus": [
      "门。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-044",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 7,
    "chapterTitle": "力",
    "sectionNumber": "第1节",
    "sectionTitle": "力",
    "title": "磁体小车相互作用、穿旱冰鞋推墙",
    "categoryTag": "想想做做",
    "purpose": "说明物体间力的作用是相互的。",
    "principle": "甲对乙施力同时乙对甲施力。",
    "procedures": "两小车放磁体，松手观察同时反向运动；穿旱冰鞋推墙观察人后退。",
    "precautions": "场地安全；防止滑倒。",
    "apparatus": [
      "两辆小车",
      "两个磁体",
      "旱冰鞋",
      "墙。"
    ],
    "apparatus3DTypes": [
      "incline_cart"
    ]
  },
  {
    "id": "exp-045",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 7,
    "chapterTitle": "力",
    "sectionNumber": "第2节",
    "sectionTitle": "弹力",
    "title": "练习使用弹簧测力计",
    "categoryTag": "实验",
    "purpose": "练习弹簧测力计测力，理解弹力。",
    "principle": "弹性限度内弹簧伸长与拉力有关，测力计示数表示拉力。",
    "procedures": "观察量程和分度值；检查指针是否指零；拉挂钩感受1N、3N、5N；测文具袋重力；水平拖动测拉力。",
    "precautions": "不能超量程；测前调零；拉力方向沿轴线；避免弹簧摩擦。",
    "apparatus": [
      "弹簧测力计",
      "文具袋等。"
    ],
    "apparatus3DTypes": [
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-046",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 7,
    "chapterTitle": "力",
    "sectionNumber": "第3节",
    "sectionTitle": "重力",
    "title": "探究重力的大小跟质量的关系",
    "categoryTag": "实验",
    "purpose": "探究 G G 与 m m 的关系。",
    "principle": "G = m g G=mg，重力与质量成正比。",
    "procedures": "测不同数量钩码重力；记录m、G；以m为横轴、G为纵轴描点连线；分析图像。",
    "precautions": "弹簧测力计竖直调零；读数时钩码静止；g取9.8或10 N/kg按题目要求。",
    "apparatus": [
      "弹簧测力计",
      "已知质量钩码若干",
      "天平（或已知质量）。"
    ],
    "apparatus3DTypes": [
      "balance",
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-047",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 8,
    "chapterTitle": "运动和力",
    "sectionNumber": "第1节",
    "sectionTitle": "牛顿第一定律",
    "title": "阻力对物体运动的影响",
    "categoryTag": "演示",
    "purpose": "探究阻力大小对小车滑行距离影响，推理牛顿第一定律。",
    "principle": "阻力越小，小车滑行越远；若阻力为零，将匀速直线运动。",
    "procedures": "棉布铺木板，小车从斜面顶端由静止滑下，测滑行距离；去掉棉布重复；比较。",
    "precautions": "小车从同一高度由静止释放；同一斜面；合理推理不能直接验证不受力。",
    "apparatus": [
      "斜面",
      "小车",
      "水平木板",
      "棉布",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "incline_cart"
    ]
  },
  {
    "id": "exp-048",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 8,
    "chapterTitle": "运动和力",
    "sectionNumber": "第1节",
    "sectionTitle": "牛顿第一定律",
    "title": "金属片弹出小球惯性",
    "categoryTag": "想想议议/活动",
    "purpose": "说明小球由于惯性保持静止。",
    "principle": "金属片被弹出，小球不随金属片飞出。",
    "procedures": "拨动簧片把金属片弹出，观察小球。",
    "precautions": "操作安全；避免小球飞出伤人。",
    "apparatus": [
      "弹簧片",
      "小球",
      "支座",
      "金属片。"
    ],
    "apparatus3DTypes": [
      "incline_cart"
    ]
  },
  {
    "id": "exp-049",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 8,
    "chapterTitle": "运动和力",
    "sectionNumber": "第2节",
    "sectionTitle": "二力平衡",
    "title": "探究二力平衡的条件",
    "categoryTag": "实验",
    "purpose": "探究二力平衡条件。",
    "principle": "作用在同一物体上的两个力，大小相等、方向相反、同一直线上时平衡。",
    "procedures": "两盘钩码质量不等观察运动；相等观察平衡；保持相等把小车扭转角度后释放，观察是否平衡。",
    "precautions": "桌面尽量光滑；细线平行桌面；小车扭转后观察状态变化。",
    "apparatus": [
      "小车",
      "光滑水平桌面",
      "两端带滑轮支架",
      "托盘",
      "钩码",
      "细线。"
    ],
    "apparatus3DTypes": [
      "incline_cart",
      "pulley_system"
    ]
  },
  {
    "id": "exp-050",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 8,
    "chapterTitle": "运动和力",
    "sectionNumber": "第3节",
    "sectionTitle": "摩擦力",
    "title": "探究滑动摩擦力大小与哪些因素有关",
    "categoryTag": "实验",
    "purpose": "探究压力、接触面粗糙程度对滑动摩擦力影响。",
    "principle": "压力越大、接触面越粗糙，滑动摩擦力越大。",
    "procedures": "弹簧测力计水平匀速拉木块，读拉力即摩擦力；木块上加不同钩码改变压力；换粗糙木板保持压力不变重复。",
    "precautions": "必须匀速直线拉动；测力计水平调零；控制变量；多次测量。",
    "apparatus": [
      "弹簧测力计",
      "木块",
      "长木板",
      "钩码",
      "粗糙程度不同木板。"
    ],
    "apparatus3DTypes": [
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-051",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 8,
    "chapterTitle": "运动和力",
    "sectionNumber": "第4节",
    "sectionTitle": "同一直线上二力的合成",
    "title": "研究同一直线上二力的合成",
    "categoryTag": "演示",
    "purpose": "探究同一直线上二力合成规则。",
    "principle": "同向合力等于二力之和，方向相同；反向合力等于二力之差，方向与较大力相同。",
    "procedures": "两测力计同向拉圆环至O点，记录 F 1 , F 2 F 1 ​ ,F 2 ​ ；用一个测力计拉到O点记 F 合 F 合 ​ ；反向重复；比较。",
    "precautions": "两次拉到同一位置；力尽量在同一直线；读数准确。",
    "apparatus": [
      "橡皮筋",
      "两个弹簧测力计",
      "细绳",
      "小圆环",
      "刻度/标记。"
    ],
    "apparatus3DTypes": [
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-052",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第1节",
    "sectionTitle": "压强",
    "title": "压力和受力面积对海绵形变的影响",
    "categoryTag": "演示",
    "purpose": "探究压力作用效果与压力、受力面积关系。",
    "principle": "压力越大、受力面积越小，压强越大，形变越明显。",
    "procedures": "甲桌腿压海绵；乙加钩码；丙桌面朝下加钩码；比较海绵形变。",
    "precautions": "控制变量；海绵同一；钩码放置稳。",
    "apparatus": [
      "小桌",
      "海绵",
      "钩码。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-053",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第2节",
    "sectionTitle": "液体的压强",
    "title": "探究液体压强与哪些因素有关",
    "categoryTag": "实验",
    "purpose": "探究液体内部压强与方向、深度、液体密度关系。",
    "principle": "同深度各方向压强相等；深度越大压强越大；深度相同密度越大压强越大。",
    "procedures": "探头放水中，改变方向观察高度差；增大深度观察；换不同密度液体同深度观察。",
    "precautions": "探头橡皮膜完好；同一深度比较；读数稳定；控制变量。",
    "apparatus": [
      "U形管压强计",
      "烧杯",
      "水",
      "酒精",
      "盐水",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "alcohol_burner",
      "u_tube_manometer"
    ]
  },
  {
    "id": "exp-054",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第3节",
    "sectionTitle": "大气压强",
    "title": "大气压的测量",
    "categoryTag": "演示：托里拆利实验录像",
    "purpose": "测定大气压数值，理解标准大气压。",
    "principle": "大气压支持管内水银柱， p 0 = ρ g h p 0 ​ =ρgh。",
    "procedures": "玻璃管灌满水银，堵口倒插水银槽；放开手指，水银面下降到一定高度；测管内外水银面高度差；倾斜管观察高度差不变。",
    "precautions": "水银有毒，教材以录像演示；不能实际让学生操作；注意安全。",
    "apparatus": [
      "长约1 m一端封闭玻璃管",
      "水银",
      "水银槽",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler"
    ]
  },
  {
    "id": "exp-055",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第3节",
    "sectionTitle": "大气压强",
    "title": "自制气压计并观察高度变化",
    "categoryTag": "想想做做",
    "purpose": "说明大气压随高度增加而减小。",
    "principle": "瓶外气压减小，细管水柱升高。",
    "procedures": "瓶内装水，插细管，吹气使水柱升到瓶口以上；标注刻度；放电梯中从低层到高层观察水柱。",
    "precautions": "密封良好；细管竖直；电梯实验注意安全。",
    "apparatus": [
      "玻璃瓶",
      "带色水",
      "透明细塑料管",
      "橡皮塞",
      "刻度。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-056",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第3节",
    "sectionTitle": "大气压强",
    "title": "大气压压扁铁桶",
    "categoryTag": "演示性活动",
    "purpose": "显示大气压存在且很大。",
    "principle": "桶内水蒸气冷凝，内部气压减小，外界大气压压扁铁桶。",
    "procedures": "桶内少量水加热沸腾，堵住桶口，浇冷水，观察铁桶被压扁。",
    "precautions": "防烫伤；由教师演示；注意安全。",
    "apparatus": [
      "铁桶",
      "水",
      "热源",
      "冷水。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-057",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第4节",
    "sectionTitle": "跨学科实践",
    "title": "制作简易活塞式抽水机",
    "categoryTag": "跨学科实践",
    "purpose": "理解大气压抽水原理和阀门作用。",
    "principle": "活塞上提，内部气压减小，大气压压水推开阀门进入圆筒；压下活塞水冲开另一阀门上升。",
    "procedures": "瓶底作活塞，瓶侧装出水管，瓶口作进水口；活塞打孔装阀门；组装后上下拉活塞抽水。",
    "precautions": "密封性关键；阀门方向正确；注意剪刀等工具安全。",
    "apparatus": [
      "空洗涤液瓶",
      "筷子",
      "塑料片",
      "玻璃球",
      "橡皮膏",
      "塑料管等。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-058",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第5节",
    "sectionTitle": "流体压强与流速的关系",
    "title": "两张纸中间吹气",
    "categoryTag": "想想做做",
    "purpose": "说明流速越大压强越小。",
    "principle": "中间空气流速大压强小，纸向中间靠拢。",
    "procedures": "手握两纸自然下垂，向中间吹气，观察纸运动。",
    "precautions": "吹气方向在两纸中间；观察明显。",
    "apparatus": [
      "两张纸。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-059",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 9,
    "chapterTitle": "压强",
    "sectionNumber": "第5节",
    "sectionTitle": "流体压强与流速的关系",
    "title": "用传感器研究气体流速与压强的关系",
    "categoryTag": "拓展实验",
    "purpose": "定量/直观显示流速大处压强小。",
    "principle": "三节不同直径塑料管串联，细管流速大压强小。",
    "procedures": "连接管路和传感器；抽气；读取三个位置压强；比较。",
    "precautions": "传感器校准；管路密封；按设备说明。",
    "apparatus": [
      "三节直径不同塑料管",
      "抽气机",
      "气体压强传感器",
      "计算机。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-060",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 10,
    "chapterTitle": "浮力",
    "sectionNumber": "第1节",
    "sectionTitle": "浮力",
    "title": "测量浸没在水中的铝块所受的浮力",
    "categoryTag": "演示",
    "purpose": "说明浸没液体中的物体受浮力，且与深度无关。",
    "principle": "称重法 F 浮 = G − F 拉 F 浮 ​ =G−F 拉 ​ 。",
    "procedures": "测铝块重力；浸没水中读拉力；改变浸没深度再读；计算浮力。",
    "precautions": "铝块不碰容器；读数静止；浸没深度改变但排开体积不变。",
    "apparatus": [
      "弹簧测力计",
      "铝块",
      "烧杯",
      "水",
      "细线。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner",
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-061",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 10,
    "chapterTitle": "浮力",
    "sectionNumber": "第1节",
    "sectionTitle": "浮力",
    "title": "探究浮力的大小与哪些因素有关",
    "categoryTag": "实验",
    "purpose": "探究浮力与浸在液体中体积、液体密度关系。",
    "principle": "浸在液体中体积越大、液体密度越大，浮力越大。",
    "procedures": "逐渐增大物体浸入水中的体积，测浮力；同一物体浸没不同液体，测浮力。",
    "precautions": "控制变量；物体不碰容器；读数稳定；液体密度不同。",
    "apparatus": [
      "弹簧测力计",
      "物体",
      "烧杯",
      "水",
      "盐水/酒精",
      "细线。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner",
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-062",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 10,
    "chapterTitle": "浮力",
    "sectionNumber": "第2节",
    "sectionTitle": "阿基米德原理",
    "title": "探究浮力的大小与排开液体所受重力的关系",
    "categoryTag": "实验",
    "purpose": "验证阿基米德原理 F 浮 = G 排 F 浮 ​ =G 排 ​ 。",
    "principle": "浮力等于物体排开液体所受重力。",
    "procedures": "测空桶重力；测物体在空气中和浸在水中时拉力，算浮力；用小桶收集排开水；测桶和水总重力，算排开水重力；比较。",
    "precautions": "溢水杯装满水；收集全部排开水；读数准确；先测空桶。",
    "apparatus": [
      "弹簧测力计",
      "溢水杯",
      "小桶",
      "物体",
      "水",
      "细线。"
    ],
    "apparatus3DTypes": [
      "spring_dynamometer"
    ]
  },
  {
    "id": "exp-063",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 10,
    "chapterTitle": "浮力",
    "sectionNumber": "第3节",
    "sectionTitle": "物体的浮沉条件及应用",
    "title": "观察鸡蛋在水和盐水中的位置",
    "categoryTag": "想想做做",
    "purpose": "观察浮沉与液体密度关系。",
    "principle": "盐水密度大，鸡蛋可能悬浮/漂浮；清水密度小，鸡蛋下沉。",
    "procedures": "鸡蛋分别浸没水和盐水中，观察位置。",
    "precautions": "鸡蛋轻放；盐水浓度合适；容器足够大。",
    "apparatus": [
      "新鲜鸡蛋",
      "清水",
      "盐水",
      "两个容器。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-064",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 10,
    "chapterTitle": "浮力",
    "sectionNumber": "第3节",
    "sectionTitle": "物体的浮沉条件及应用",
    "title": "橡皮泥小船承载重物",
    "categoryTag": "想想做做",
    "purpose": "说明增大排开液体体积可增大浮力。",
    "principle": "橡皮泥捏成瓢状，排开水体积增大，浮力增大。",
    "procedures": "橡皮泥团放水中下沉；捏成船形放水面，加小重物观察承载。",
    "precautions": "船形尽量增大排水体积；重物轻放。",
    "apparatus": [
      "橡皮泥",
      "水槽",
      "水",
      "重物。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-065",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 10,
    "chapterTitle": "浮力",
    "sectionNumber": "第4节",
    "sectionTitle": "跨学科实践",
    "title": "制作微型密度计",
    "categoryTag": "跨学科实践",
    "purpose": "制作能放入小瓶酒精中的密度计，判断酒精密度是否合格。",
    "principle": "密度计漂浮时浮力等于重力，浸入体积随液体密度变化；标度杆直径影响液面位置变化。",
    "procedures": "设计质量约1 g、标度杆直径约3 mm；制作标度杆、浮子、配重；在水中调配重；放入标准酒精标记液面；贴4 mm彩色胶布；测量不同酒精。",
    "precautions": "密度计竖直漂浮；配重适当；标度杆直径合适；测量时避免酒精溢出。",
    "apparatus": [
      "细塑料管/棉签杆",
      "泡沫塑料球/浮子",
      "铜丝配重",
      "蜡",
      "标准酒精",
      "小瓶",
      "胶布",
      "刻度工具。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-066",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 11,
    "chapterTitle": "功和机械能",
    "sectionNumber": "第3节",
    "sectionTitle": "动能和势能",
    "title": "研究物体的动能跟哪些因素有关",
    "categoryTag": "演示",
    "purpose": "探究动能与速度、质量关系。",
    "principle": "质量相同速度越大动能越大；速度相同质量越大动能越大。",
    "procedures": "同一钢球从不同高度滚下撞木块，比较木块被撞距离；不同质量钢球从同一高度滚下，比较距离。",
    "precautions": "同一水平面；木块位置一致；钢球从静止释放；控制变量。",
    "apparatus": [
      "斜面",
      "钢球（不同质量）",
      "木块",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "incline_cart"
    ]
  },
  {
    "id": "exp-067",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 11,
    "chapterTitle": "功和机械能",
    "sectionNumber": "第4节",
    "sectionTitle": "机械能及其转化",
    "title": "观察滚摆运动、小球摆动",
    "categoryTag": "想想做做",
    "purpose": "分析动能和势能相互转化。",
    "principle": "下降重力势能转化为动能，上升动能转化为重力势能。",
    "procedures": "滚摆上下运动观察速度/高度变化；小球从A到B到C摆动分析能量转化。",
    "precautions": "装置牢固；忽略空气阻力时机械能守恒；观察速度与高度对应。",
    "apparatus": [
      "滚摆",
      "小球",
      "细线",
      "铁架台。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-068",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 12,
    "chapterTitle": "简单机械",
    "sectionNumber": "第1节",
    "sectionTitle": "杠杆",
    "title": "探究杠杆的平衡条件",
    "categoryTag": "实验",
    "purpose": "探究杠杆平衡时动力、动力臂、阻力、阻力臂关系。",
    "principle": "F 1 l 1 = F 2 l 2 F 1 ​ l 1 ​ =F 2 ​ l 2 ​ 。",
    "procedures": "调杠杆水平平衡；两侧挂钩码，移动位置使杠杆水平平衡；记录 F 1 , l 1 , F 2 , l 2 F 1 ​ ,l 1 ​ ,F 2 ​ ,l 2 ​ ；改变钩码数量和位置多次实验。",
    "precautions": "杠杆水平平衡便于测力臂；力臂是支点到力作用线距离；多次实验找普遍规律。",
    "apparatus": [
      "杠杆",
      "支架",
      "钩码",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "lever"
    ]
  },
  {
    "id": "exp-069",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 12,
    "chapterTitle": "简单机械",
    "sectionNumber": "第2节",
    "sectionTitle": "跨学科实践",
    "title": "制作简易杆秤",
    "categoryTag": "跨学科实践",
    "purpose": "应用杠杆平衡条件制作杆秤。",
    "principle": "秤砣位置改变力臂，平衡时读数表示质量。",
    "procedures": "筷子刻槽A挂秤盘、B系提纽；挂秤砣调平衡标定盘星O；放100 g砝码标C；在O到C间均匀画刻度；称量物体并与天平比较。",
    "precautions": "提纽和秤盘位置合理；刻度均匀；秤砣质量影响量程；称量时秤杆水平平衡。",
    "apparatus": [
      "木制筷子",
      "小盆",
      "钩码/秤砣",
      "砝码",
      "细线",
      "刻度尺",
      "记号笔。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "balance",
      "lever"
    ]
  },
  {
    "id": "exp-070",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 12,
    "chapterTitle": "简单机械",
    "sectionNumber": "第3节",
    "sectionTitle": "滑轮",
    "title": "研究定滑轮和动滑轮的特点",
    "categoryTag": "实验",
    "purpose": "探究定滑轮、动滑轮是否省力/省距离/改变方向。",
    "principle": "定滑轮不省力但改变方向；动滑轮省力但费距离，不改变方向。",
    "procedures": "分别安装定滑轮和动滑轮；测拉力大小、方向、绳端移动距离和钩码上升距离；比较。",
    "precautions": "细线竖直；测力计匀速拉动；考虑滑轮自重和摩擦；记录方向。",
    "apparatus": [
      "定滑轮",
      "动滑轮",
      "弹簧测力计",
      "钩码",
      "细线",
      "铁架台",
      "刻度尺。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "alcohol_burner",
      "spring_dynamometer",
      "pulley_system"
    ]
  },
  {
    "id": "exp-071",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 12,
    "chapterTitle": "简单机械",
    "sectionNumber": "第4节",
    "sectionTitle": "机械效率",
    "title": "研究使用动滑轮是否省功",
    "categoryTag": "演示",
    "purpose": "说明使用机械不能省功，区分有用功、额外功、总功。",
    "principle": "W 总 = W 有 用 + W 额 外 W 总 ​ =W 有 ​ 用+W 额 ​ 外。",
    "procedures": "直接提升钩码测功；用动滑轮提升同样钩码同样高度测拉力功；比较。",
    "precautions": "缓慢匀速提升；测准高度和拉力；考虑动滑轮重和摩擦。",
    "apparatus": [
      "弹簧测力计",
      "动滑轮",
      "钩码",
      "刻度尺",
      "细线",
      "铁架台。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "alcohol_burner",
      "spring_dynamometer",
      "pulley_system"
    ]
  },
  {
    "id": "exp-072",
    "volume": "grade8-vol2",
    "volumeName": "八年级下册",
    "chapterNumber": 12,
    "chapterTitle": "简单机械",
    "sectionNumber": "第4节",
    "sectionTitle": "机械效率",
    "title": "测量滑轮组的机械效率",
    "categoryTag": "实验",
    "purpose": "测量滑轮组机械效率，分析影响因素。",
    "principle": "η = W 有 用 / W 总 = G h / ( F s ) η=W 有 ​ 用/W 总 ​ =Gh/(Fs)。",
    "procedures": "测钩码重力G；安装滑轮组，记钩码和绳端位置；缓慢拉测力计使钩码升高，读F，测h和s；算有用功、总功、机械效率；改变钩码数量重复。",
    "precautions": "缓慢匀速拉动；竖直拉；测准h和s；多次实验比较。",
    "apparatus": [
      "滑轮组",
      "钩码",
      "弹簧测力计",
      "刻度尺",
      "铁架台",
      "细线。"
    ],
    "apparatus3DTypes": [
      "ruler",
      "alcohol_burner",
      "spring_dynamometer",
      "pulley_system"
    ]
  },
  {
    "id": "exp-073",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 13,
    "chapterTitle": "内能",
    "sectionNumber": "第1节",
    "sectionTitle": "热量 比热容",
    "title": "比较不同物质吸收热量的情况",
    "categoryTag": "演示",
    "purpose": "比较质量相等的水和食用油升高相同温度吸收热量是否相同。",
    "principle": "相同电加热器可认为液体每秒吸热相同；水吸热比食用油多。",
    "procedures": "取质量相等的水和食用油；相同电加热器加热；使升高相同温度；比较加热时间。",
    "precautions": "质量相等；加热器相同且浸没；升高温度相同；控制变量。",
    "apparatus": [
      "相同电加热器",
      "烧杯",
      "水",
      "食用油",
      "温度计",
      "天平。"
    ],
    "apparatus3DTypes": [
      "thermometer",
      "alcohol_burner",
      "balance"
    ]
  },
  {
    "id": "exp-074",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 13,
    "chapterTitle": "内能",
    "sectionNumber": "第1节",
    "sectionTitle": "热量 比热容",
    "title": "用传感器比较不同物质的比热容",
    "categoryTag": "拓展实验",
    "purpose": "用温度传感器和计算机比较水和食用油比热容。",
    "principle": "相同加热条件下温度—时间图像斜率不同。",
    "procedures": "试管装质量相同水和油，传感器探头接触良好；开始记录并加热；得温度—时间图像；比较。",
    "precautions": "探头接触良好；质量相同；加热条件相同；设备校准。",
    "apparatus": [
      "铁架台",
      "两支试管",
      "温度传感器",
      "数据采集线",
      "计算机",
      "红外加热器",
      "水",
      "食用油。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-075",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 13,
    "chapterTitle": "内能",
    "sectionNumber": "第2节",
    "sectionTitle": "分子动理论的初步知识",
    "title": "气体的扩散",
    "categoryTag": "演示",
    "purpose": "说明分子不停做无规则运动。",
    "principle": "二氧化碳和空气彼此进入对方，颜色变均匀。",
    "procedures": "二氧化碳瓶在下，空气瓶倒扣，抽去玻璃板，观察颜色变化。",
    "precautions": "装置密封；二氧化碳密度大；观察时间足够。",
    "apparatus": [
      "两个瓶子",
      "红棕色二氧化碳",
      "空气",
      "玻璃板。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-076",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 13,
    "chapterTitle": "内能",
    "sectionNumber": "第2节",
    "sectionTitle": "分子动理论的初步知识",
    "title": "墨水扩散快慢与温度的关系",
    "categoryTag": "演示",
    "purpose": "说明温度越高分子热运动越剧烈。",
    "principle": "热水中墨水扩散快。",
    "procedures": "同时向热水和冷水滴入一滴墨水，观察扩散快慢。",
    "precautions": "水量相同；水温差异明显；同时滴入。",
    "apparatus": [
      "两个烧杯",
      "热水",
      "冷水",
      "滴管",
      "墨水。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-077",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 13,
    "chapterTitle": "内能",
    "sectionNumber": "第2节",
    "sectionTitle": "分子动理论的初步知识",
    "title": "铅柱间的作用力",
    "categoryTag": "演示",
    "purpose": "说明分子间存在引力。",
    "principle": "削平压紧的铅柱结合，可吊重物。",
    "procedures": "铅柱底面削平削净，紧紧压在一起；下吊重物观察是否拉开。",
    "precautions": "接触面平整干净；压紧；注意重物安全。",
    "apparatus": [
      "两个铅柱",
      "重物（20 kg）",
      "刀。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-078",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 13,
    "chapterTitle": "内能",
    "sectionNumber": "第3节",
    "sectionTitle": "内能",
    "title": "做功改变空气的内能",
    "categoryTag": "演示",
    "purpose": "说明做功可以改变物体内能。",
    "principle": "压缩空气内能增加温度升高；气体膨胀对外做功内能减少温度降低。",
    "procedures": "甲：筒内放脱脂棉，迅速压活塞，观察燃烧；乙：烧瓶盛少量水盖紧瓶塞，打气至瓶塞跳起，观察白雾。",
    "precautions": "动作迅速；注意玻璃筒安全；瓶塞不要对着人；防烫。",
    "apparatus": [
      "厚玻璃筒",
      "活塞",
      "脱脂棉",
      "烧瓶",
      "水",
      "瓶塞",
      "打气筒。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-079",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 14,
    "chapterTitle": "内能的利用",
    "sectionNumber": "第1节",
    "sectionTitle": "能量的转化与守恒",
    "title": "能量转化小实验",
    "categoryTag": "想想做做",
    "purpose": "观察机械能、内能、电能、光能、化学能等转化。",
    "principle": "摩擦生热、太阳能加热、太阳能电池驱动电扇、摩擦起电吸引纸片。",
    "procedures": "摩擦双手；黑袋盛水插温度计晒阳光；太阳能电池连小电扇对阳光；塑料笔杆摩擦后靠近碎纸片；讨论能量转化。",
    "precautions": "阳光下注意防晒；电扇安全；摩擦适度。",
    "apparatus": [
      "双手",
      "黑塑料袋",
      "水",
      "温度计",
      "太阳能电池",
      "小电扇",
      "塑料笔杆",
      "头发/毛衣",
      "碎纸片。"
    ],
    "apparatus3DTypes": [
      "thermometer"
    ]
  },
  {
    "id": "exp-080",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 14,
    "chapterTitle": "内能的利用",
    "sectionNumber": "第2节",
    "sectionTitle": "热机",
    "title": "不同形式能量之间的转化",
    "categoryTag": "演示",
    "purpose": "展示燃料化学能→内能→机械能，理解热机原理。",
    "principle": "加热试管水，水蒸气推动塞子冲出，内能转化为机械能。",
    "procedures": "试管装水，塞紧橡胶塞，加热；观察塞子冲出。",
    "precautions": "塞子不要对着人；防烫；试管口不要堵塞过紧。",
    "apparatus": [
      "试管",
      "水",
      "橡胶塞",
      "铁架台",
      "酒精灯。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-081",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 14,
    "chapterTitle": "内能的利用",
    "sectionNumber": "第4节",
    "sectionTitle": "跨学科实践",
    "title": "制作简易热机模型",
    "categoryTag": "跨学科实践",
    "purpose": "制作简易汽轮机/热机模型，理解内能转化为机械能。",
    "principle": "加热水产生蒸汽，蒸汽喷出推动扇叶/叶轮转动。",
    "procedures": "罐内装半罐水，笔尖朝外插入密封；支架固定，笔尖对准扇叶；点燃酒精灯，蒸汽喷出使扇叶转动。",
    "precautions": "注意高温蒸汽和锋利物体；密封但留喷口；酒精灯安全；建议优先做外燃机模型。",
    "apparatus": [
      "空易拉罐",
      "去芯中性笔",
      "小风扇/叶轮",
      "酒精灯",
      "支架",
      "水。"
    ],
    "apparatus3DTypes": [
      "alcohol_burner"
    ]
  },
  {
    "id": "exp-082",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第1节",
    "sectionTitle": "两种电荷",
    "title": "电荷间的相互作用",
    "categoryTag": "演示",
    "purpose": "探究同种/异种电荷相互作用。",
    "principle": "同种电荷排斥，异种电荷吸引。",
    "procedures": "丝绸摩擦两根玻璃棒，靠近观察；毛皮摩擦橡胶棒靠近玻璃棒观察。",
    "precautions": "摩擦充分；避免手接触摩擦部位；环境干燥。",
    "apparatus": [
      "玻璃棒",
      "橡胶棒",
      "丝绸",
      "毛皮",
      "支架。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-083",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第2节",
    "sectionTitle": "电流和电路",
    "title": "连接电路使小灯泡/电动机/蜂鸣器工作",
    "categoryTag": "想想做做",
    "purpose": "认识电路闭合才有电流，开关控制用电器。",
    "principle": "电源、用电器、导线、开关组成闭合电路。",
    "procedures": "分别连接三种电路，使受开关控制；观察工作。",
    "precautions": "不能把电池两端用导线直接连在一起；连接前开关断开。",
    "apparatus": [
      "小灯泡",
      "小电动机",
      "蜂鸣器",
      "开关",
      "两节电池",
      "导线。"
    ],
    "apparatus3DTypes": [
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-084",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第2节",
    "sectionTitle": "电流和电路",
    "title": "用LED判断电流方向",
    "categoryTag": "想想做做",
    "purpose": "利用发光二极管单向导电性判断电流方向。",
    "principle": "电流从LED正极流入负极时发光。",
    "procedures": "将LED接入电路，闭合开关观察是否发光；改变接入方向再观察。",
    "precautions": "LED长脚正极短脚负极；加合适限流电阻/按教材电路；防止电流过大。",
    "apparatus": [
      "发光二极管",
      "电池",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-085",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第2节",
    "sectionTitle": "电流和电路",
    "title": "小灯泡被短路",
    "categoryTag": "演示",
    "purpose": "认识用电器被短路。",
    "principle": "导线直接接在用电器两端，电流绕过用电器。",
    "procedures": "闭合开关两灯发光；用导线接在一个小灯泡两端，观察该灯熄灭另一个仍亮。",
    "precautions": "不能电源短路；操作规范。",
    "apparatus": [
      "两个小灯泡",
      "两节干电池",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-086",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第3节",
    "sectionTitle": "串联电路和并联电路",
    "title": "连接串联电路和并联电路",
    "categoryTag": "实验",
    "purpose": "连接串并联电路，探究开关控制作用。",
    "principle": "串联开关控制所有用电器，位置不影响；并联干路开关控制全部，支路开关控制本支路。",
    "procedures": "按图连接串联电路，改变开关位置观察；连接并联电路，闭合干路开关，依次断开支路开关观察；标电流方向。",
    "precautions": "连接时开关断开；避免短路；导线不交叉。",
    "apparatus": [
      "电源",
      "两个小灯泡",
      "两个开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-087",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第4节",
    "sectionTitle": "电流的测量",
    "title": "用电流表测量电流",
    "categoryTag": "实验",
    "purpose": "练习电流表测电流，认识电流强弱。",
    "principle": "电流表串联，正进负出，选量程。",
    "procedures": "电流表串联在被测电路中；红接线柱流进黑流出；选0~0.6 A或0~3 A；试触；读数；改变电流表位置比较示数。",
    "precautions": "电流表必须串联；不能直接连电源两极；不能超量程；正负接线柱正确；读数后尽快断开。",
    "apparatus": [
      "电流表",
      "小灯泡",
      "电池",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-088",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第5节",
    "sectionTitle": "串、并联电路中电流的规律",
    "title": "探究串联电路中各处电流的关系",
    "categoryTag": "实验",
    "purpose": "探究串联电路电流规律。",
    "principle": "串联电路电流处处相等。",
    "procedures": "在A、B、C三点分别接入电流表测电流；记录；换不同规格灯泡重复。",
    "precautions": "电流表串联；换规格多次实验；读数准确。",
    "apparatus": [
      "电源",
      "两个规格不同小灯泡",
      "电流表",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-089",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 15,
    "chapterTitle": "电流和电路",
    "sectionNumber": "第5节",
    "sectionTitle": "串、并联电路中电流的规律",
    "title": "探究并联电路中干路电流与各支路电流的关系",
    "categoryTag": "实验",
    "purpose": "探究并联电路电流规律。",
    "principle": "干路电流等于各支路电流之和。",
    "procedures": "分别测支路A、B和干路C电流；记录；换不同规格灯泡重复。",
    "precautions": "电流表串联在对应位置；注意量程；多次实验。",
    "apparatus": [
      "电源",
      "两个小灯泡",
      "电流表",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-090",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第1节",
    "sectionTitle": "电压",
    "title": "用电压表测量电压",
    "categoryTag": "实验",
    "purpose": "练习电压表测电压。",
    "principle": "电压表并联，正负接线柱正确，选量程。",
    "procedures": "电压表并联在小灯泡两端，读示数；再并联在电源两端读示数；比较。",
    "precautions": "电压表并联；正进负出；量程合适；不能超量程。",
    "apparatus": [
      "电压表",
      "小灯泡",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-091",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第2节",
    "sectionTitle": "串、并联电路中电压的规律",
    "title": "探究串联电路中用电器两端电压与电源两端电压的关系",
    "categoryTag": "实验",
    "purpose": "探究串联电压规律。",
    "principle": "串联电源电压等于各用电器两端电压之和。",
    "procedures": "测 U A B U AB ​ 、 U B C U BC ​ 、 U A C U AC ​ ；记录；换灯泡重复；分析关系。",
    "precautions": "电压表并联；量程合适；多次实验。",
    "apparatus": [
      "电源",
      "两个不同规格小灯泡",
      "电压表",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-092",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第2节",
    "sectionTitle": "串、并联电路中电压的规律",
    "title": "探究并联电路中各支路用电器两端电压与电源两端电压的关系",
    "categoryTag": "实验",
    "purpose": "探究并联电压规律。",
    "principle": "并联各支路电压相等，等于电源电压。",
    "procedures": "测L1、L2及电源两端电压；记录；换灯泡重复；分析。",
    "precautions": "电压表并联；接线正确；量程合适。",
    "apparatus": [
      "电源",
      "两个小灯泡",
      "电压表",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-093",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第2节",
    "sectionTitle": "串、并联电路中电压的规律",
    "title": "测量串联电池组电压",
    "categoryTag": "想想做做",
    "purpose": "说明串联电池组总电压等于各节电池电压之和。",
    "principle": "电池串联电压相加。",
    "procedures": "分别测每节电池电压；测电池组两端电压；比较。",
    "precautions": "电压表量程；电池极性连接正确。",
    "apparatus": [
      "干电池若干",
      "电压表",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-094",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第3节",
    "sectionTitle": "电阻",
    "title": "用细铁丝/铅笔芯接入电路观察电流和亮度",
    "categoryTag": "想想做做",
    "purpose": "认识导体对电流有阻碍作用，不同导体电阻不同。",
    "principle": "接入不同导体，电流表示数和小灯泡亮度不同。",
    "procedures": "细铁丝接入电路观察；换铅笔芯观察；比较电流和亮度。",
    "precautions": "电流表量程；避免短路；铅笔芯易断。",
    "apparatus": [
      "电池",
      "电流表",
      "小灯泡",
      "开关",
      "细铁丝",
      "铅笔芯",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-095",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第3节",
    "sectionTitle": "电阻",
    "title": "影响导体电阻大小的因素",
    "categoryTag": "演示",
    "purpose": "探究电阻与长度、横截面积、材料关系。",
    "principle": "材料、长度、横截面积影响电阻。",
    "procedures": "横截面积相同长度不同接入，比较电流；长度相同横截面积不同接入，比较电流；比较不同材料。",
    "precautions": "控制变量；接触良好；电流表量程。",
    "apparatus": [
      "镍铬合金丝（不同长度/横截面积）",
      "电流表",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-096",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第4节",
    "sectionTitle": "变阻器",
    "title": "练习使用滑动变阻器",
    "categoryTag": "实验",
    "purpose": "练习滑动变阻器改变电流/电压。",
    "principle": "改变接入电阻丝长度改变电阻。",
    "procedures": "观察结构；串联接入；闭合开关前滑片调最大；移动滑片观察亮度/电流；控制定值电阻两端电压成整数倍变化；换不同定值电阻保持电压不变。",
    "precautions": "串联；闭合前电阻最大；不能超最大电流；接线柱“一上一下”。",
    "apparatus": [
      "滑动变阻器",
      "小灯泡",
      "电流表",
      "电压表",
      "电源",
      "开关",
      "导线",
      "定值电阻。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-097",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 16,
    "chapterTitle": "电压 电阻",
    "sectionNumber": "第5节",
    "sectionTitle": "跨学科实践",
    "title": "制作简易调光台灯",
    "categoryTag": "跨学科实践",
    "purpose": "利用变阻器改变灯泡两端电压，调节亮度。",
    "principle": "串联变阻器改变电路电阻和灯泡电压。",
    "procedures": "设计电路；选择光源和变阻器；制作支架灯罩；连接电路；调节变阻器观察亮度；改进实用性。",
    "precautions": "电源电压与灯泡规格匹配；接线牢固；注意安全。",
    "apparatus": [
      "小灯泡/LED",
      "电源",
      "开关",
      "电位器/滑动变阻器",
      "导线",
      "支架",
      "灯罩材料。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat"
    ]
  },
  {
    "id": "exp-098",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 17,
    "chapterTitle": "欧姆定律",
    "sectionNumber": "第1节",
    "sectionTitle": "电流与电压、电阻的关系",
    "title": "探究电阻一定时电流与电压的关系",
    "categoryTag": "实验",
    "purpose": "探究电阻一定时I与U关系。",
    "principle": "电阻一定，电流与电压成正比。",
    "procedures": "连接电路；改变定值电阻两端电压，测多组U、I；填表；作I-U图像；分析。",
    "precautions": "电阻一定；电压表并联、电流表串联；多次测量；图像描点平滑。",
    "apparatus": [
      "定值电阻",
      "电流表",
      "电压表",
      "滑动变阻器/可变电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-099",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 17,
    "chapterTitle": "欧姆定律",
    "sectionNumber": "第1节",
    "sectionTitle": "电流与电压、电阻的关系",
    "title": "探究电压一定时电流与电阻的关系",
    "categoryTag": "实验",
    "purpose": "探究电压一定时I与R关系。",
    "principle": "电压一定，电流与电阻成反比。",
    "procedures": "更换不同定值电阻；调节滑动变阻器保持电阻两端电压不变；测电流；记录；分析。",
    "precautions": "每次保持电压相同；控制变量；电流表量程。",
    "apparatus": [
      "不同阻值定值电阻",
      "电流表",
      "电压表",
      "滑动变阻器",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-100",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 17,
    "chapterTitle": "欧姆定律",
    "sectionNumber": "第3节",
    "sectionTitle": "电阻的测量",
    "title": "用电流表和电压表测量电阻",
    "categoryTag": "实验：伏安法",
    "purpose": "用伏安法测电阻。",
    "principle": "R = U / I R=U/I。",
    "procedures": "按图连接；滑动变阻器调到最大；改变滑片位置测多组U、I；算R；求平均值。",
    "precautions": "电流表串联、电压表并联；正负接线柱；量程；闭合前滑片最大。",
    "apparatus": [
      "待测电阻",
      "电压表",
      "电流表",
      "滑动变阻器",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-101",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 17,
    "chapterTitle": "欧姆定律",
    "sectionNumber": "第3节",
    "sectionTitle": "电阻的测量",
    "title": "测量小灯泡的电阻",
    "categoryTag": "想想做做",
    "purpose": "测量小灯泡不同电压下电阻，发现灯丝电阻随温度变化。",
    "principle": "灯丝温度变化导致电阻变化。",
    "procedures": "换小灯泡重复伏安法；多测几组；算电阻；比较。",
    "precautions": "灯丝电阻随温度变化，不能简单求平均；电压不超额定。",
    "apparatus": [
      "小灯泡",
      "电压表",
      "电流表",
      "滑动变阻器",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-102",
    "volume": "grade9-vol1",
    "volumeName": "九年级上册",
    "chapterNumber": 17,
    "chapterTitle": "欧姆定律",
    "sectionNumber": "第3节",
    "sectionTitle": "电阻的测量",
    "title": "数字多用表测电阻/电压",
    "categoryTag": "拓展实验",
    "purpose": "学习数字多用表直接测电阻、电压。",
    "principle": "选择功能挡位和量程。",
    "procedures": "观察挡位；阅读说明书；选电阻挡测小灯泡通电前电阻；选直流电压挡测干电池电压。",
    "precautions": "选对挡位和量程；测电阻时断电；表笔接触良好。",
    "apparatus": [
      "数字多用表",
      "小灯泡",
      "干电池。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-103",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 18,
    "chapterTitle": "电功率",
    "sectionNumber": "第2节",
    "sectionTitle": "电功率",
    "title": "小灯泡的电功率随电压变化",
    "categoryTag": "演示",
    "purpose": "说明实际电压变化，电功率变化。",
    "principle": "用滑动变阻器改变小灯泡两端电压，观察亮度；额定电压/额定功率。",
    "procedures": "使灯泡电压等于、低于、略高于2.5 V，观察亮度，比较电功率。",
    "precautions": "不要长时间超额定电压；电流表电压表量程；防烧坏灯泡。",
    "apparatus": [
      "小灯泡（标2.5 V）",
      "滑动变阻器",
      "电压表",
      "电流表",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-104",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 18,
    "chapterTitle": "电功率",
    "sectionNumber": "第2节",
    "sectionTitle": "电功率",
    "title": "小灯泡和LED并联测电功率比较节能",
    "categoryTag": "想想做做",
    "purpose": "测量额定电压相同的小灯泡和LED的电功率，比较发光效率/节能。",
    "principle": "P = U I P=UI；LED更节能。",
    "procedures": "并联在电路中；测各自电压和电流；算电功率；观察亮度比较。",
    "precautions": "LED正负极；限流/规格匹配；量程合适。",
    "apparatus": [
      "额定电压2.5 V小灯泡和LED",
      "电源",
      "电压表",
      "电流表",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter"
    ]
  },
  {
    "id": "exp-105",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 18,
    "chapterTitle": "电功率",
    "sectionNumber": "第3节",
    "sectionTitle": "跨学科实践",
    "title": "为家庭节约用电提建议",
    "categoryTag": "跨学科实践",
    "purpose": "调查家庭用电，提出并评估节电建议。",
    "principle": "用电器功率×时间=电能；待机、温度设定等影响耗电。",
    "procedures": "调查一周用电；记录用电器功率和工作时长；提出建议；实施后比较电能。",
    "precautions": "用电安全；观察配电箱/电能表由成人指导；不随意触摸。",
    "apparatus": [
      "电能表",
      "用电器铭牌/说明书",
      "电力监测仪",
      "记录表。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-106",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 18,
    "chapterTitle": "电功率",
    "sectionNumber": "第4节",
    "sectionTitle": "焦耳定律",
    "title": "电热与电阻的关系",
    "categoryTag": "演示",
    "purpose": "探究电流、时间相同时电热与电阻关系。",
    "principle": "电阻越大产生热量越多。",
    "procedures": "两电阻丝串联，电流相同；通电一定时间，比较U形管液面高度变化。",
    "precautions": "容器密封等量空气；电阻丝阻值不同；通电时间相同；装置气密。",
    "apparatus": [
      "两个密封容器",
      "等量空气",
      "U形管",
      "电阻丝（5 Ω",
      "10 Ω）",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "u_tube_manometer"
    ]
  },
  {
    "id": "exp-107",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 18,
    "chapterTitle": "电功率",
    "sectionNumber": "第4节",
    "sectionTitle": "焦耳定律",
    "title": "电热与电流的关系",
    "categoryTag": "演示",
    "purpose": "探究电阻、时间相同时电热与电流关系。",
    "principle": "电流越大产生热量越多。",
    "procedures": "使通过两容器电阻丝电流不同；通电相同时间；比较U形管液面变化。",
    "precautions": "控制电阻和通电时间相同；装置密封；安全用电。",
    "apparatus": [
      "两个密封容器",
      "相同电阻丝",
      "并联电阻丝",
      "U形管",
      "电源",
      "开关",
      "导线。"
    ],
    "apparatus3DTypes": [
      "u_tube_manometer"
    ]
  },
  {
    "id": "exp-108",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 19,
    "chapterTitle": "生活用电",
    "sectionNumber": "第2节",
    "sectionTitle": "家庭电路的基本组成",
    "title": "金属丝会熔断吗",
    "categoryTag": "演示：保险丝",
    "purpose": "认识保险丝/熔断器保护电路。",
    "principle": "铅锑合金丝电阻大熔点低，电流过大时熔断。",
    "procedures": "A、B间接合金丝，C、D间接铜丝；移动滑片增大电流；观察合金丝熔断而铜丝不熔断。",
    "precautions": "电流不要过大；注意安全；不可用铜丝铁丝代替保险丝。",
    "apparatus": [
      "铅锑合金丝",
      "铜丝",
      "滑动变阻器",
      "电源",
      "导线",
      "接线柱。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat"
    ]
  },
  {
    "id": "exp-109",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 19,
    "chapterTitle": "生活用电",
    "sectionNumber": "第2节",
    "sectionTitle": "家庭电路的基本组成",
    "title": "用测电笔辨别相线和中性线",
    "categoryTag": "活动/演示",
    "purpose": "学习测电笔辨别火线/零线。",
    "principle": "相线使氖管发光，中性线不发光；笔内高阻值电阻限流。",
    "procedures": "手指按住金属笔卡，笔尖接触导线；观察氖管是否发光。",
    "precautions": "手指千万不能碰笔尖；按规范操作；演示电路安全。",
    "apparatus": [
      "测电笔",
      "家庭电路插座/演示电路。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-110",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 19,
    "chapterTitle": "生活用电",
    "sectionNumber": "第3节",
    "sectionTitle": "跨学科实践",
    "title": "为家庭电路做设计",
    "categoryTag": "跨学科实践",
    "purpose": "调查家庭用电需求，设计分支回路和配电器材选型。",
    "principle": "大功率用电器独立回路；分支回路开关/漏电保护；导线横截面积与安全电流。",
    "procedures": "调查用电器功率数量；规划照明、插座、空调等分支回路；选导线和开关；画户型电路示意；评估安全可行性。",
    "precautions": "观察配电箱必须由家长/技术人员指导；切勿触摸；方案需专业人员评估。",
    "apparatus": [
      "用电器铭牌/说明书",
      "记录表",
      "配电箱示意图",
      "导线/断路器参数资料。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-111",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第1节",
    "sectionTitle": "磁现象 磁场",
    "title": "用磁针感知磁场",
    "categoryTag": "演示",
    "purpose": "认识磁场存在和方向。",
    "principle": "小磁针在磁场中静止时N极指向该点磁场方向。",
    "procedures": "在磁体附近放小磁针，观察N极指向；换不同小磁针重复。",
    "precautions": "磁针远离铁器；同一位置指向不变。",
    "apparatus": [
      "条形磁体",
      "小磁针若干。"
    ],
    "apparatus3DTypes": [
      "solenoid_magnet"
    ]
  },
  {
    "id": "exp-112",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第1节",
    "sectionTitle": "磁现象 磁场",
    "title": "研究磁体周围磁场的方向",
    "categoryTag": "演示：小磁针/铁屑",
    "purpose": "用磁感线描述磁场分布。",
    "principle": "磁体外部磁感线从N极出发回到S极。",
    "procedures": "磁体周围放小磁针观察指向；玻璃板撒铁屑轻敲，观察排列；画磁感线。",
    "precautions": "铁屑均匀撒；轻敲；磁体远离敏感物品。",
    "apparatus": [
      "条形磁体",
      "蹄形磁体",
      "小磁针",
      "玻璃板",
      "铁屑。"
    ],
    "apparatus3DTypes": [
      "solenoid_magnet",
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-113",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第2节",
    "sectionTitle": "电生磁",
    "title": "探究通电螺线管外部磁场的方向",
    "categoryTag": "实验",
    "purpose": "探究通电螺线管外部磁场分布和极性跟电流方向关系。",
    "principle": "外部磁场与条形磁体相似；安培定则判断N极。",
    "procedures": "螺线管周围放小磁针，通电观察N极指向；插入铁棒增强磁场；改变电流方向再判断极性；用安培定则验证。",
    "precautions": "通电时间短；电流不要过大；小磁针远离铁器。",
    "apparatus": [
      "螺线管",
      "电源",
      "开关",
      "小磁针",
      "铁棒",
      "导线。"
    ],
    "apparatus3DTypes": [
      "solenoid_magnet"
    ]
  },
  {
    "id": "exp-114",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第3节",
    "sectionTitle": "电磁铁 电磁继电器",
    "title": "制作简易电磁起重机/电磁铁",
    "categoryTag": "想想做做",
    "purpose": "制作电磁铁，探究磁性强弱与电流、匝数关系。",
    "principle": "电流越大、匝数越多，电磁铁磁性越强；通断电控制磁性。",
    "procedures": "导线绕铁钉制电磁铁；串联电源和滑动变阻器；闭合开关吸曲别针；改变电流/匝数比较吸引数量。",
    "precautions": "通电时间短；防止过热；电流不要过大。",
    "apparatus": [
      "长导线",
      "大铁钉",
      "电源",
      "开关",
      "滑动变阻器",
      "曲别针。"
    ],
    "apparatus3DTypes": [
      "sliding_rheostat",
      "solenoid_magnet"
    ]
  },
  {
    "id": "exp-115",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第4节",
    "sectionTitle": "电动机",
    "title": "通电导体棒在磁场中运动",
    "categoryTag": "演示",
    "purpose": "说明磁场对通电导线有力的作用，方向与电流、磁场方向有关。",
    "principle": "通电导体在磁场中受力；电流或磁场反向，受力反向。",
    "procedures": "导体棒放磁场中通电观察运动；对调电源正负极观察；对调磁极观察。",
    "precautions": "通电时间短；防止电源短路；导体棒不要卡住。",
    "apparatus": [
      "蹄形磁体",
      "导体棒",
      "电源",
      "开关",
      "导线",
      "支架。"
    ],
    "apparatus3DTypes": [
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-116",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第4节",
    "sectionTitle": "电动机",
    "title": "通电线圈在磁场中转动",
    "categoryTag": "演示",
    "purpose": "探究通电线圈在磁场中受力转动及换向器作用。",
    "principle": "线圈两边受力方向相反形成转动；越过平衡位置后需换向才能连续转动。",
    "procedures": "线圈静止在不同位置通电，观察转动/返回；分析平衡位置；说明换向器作用。",
    "precautions": "通电时间短；线圈轴灵活；防止短路。",
    "apparatus": [
      "蹄形磁体",
      "线圈",
      "电源",
      "开关",
      "导线",
      "支架。"
    ],
    "apparatus3DTypes": [
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-117",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第5节",
    "sectionTitle": "跨学科实践",
    "title": "制作简易直流电动机",
    "categoryTag": "跨学科实践",
    "purpose": "制作直流电动机模型，理解换向/半周断电使线圈连续转动。",
    "principle": "通电线圈在磁场中受力；刮去一端全部漆皮、另一端半周漆皮实现上半周通电下半周断电。",
    "procedures": "绕矩形线圈，两端作转轴；做支架接电池；放强磁体；刮漆皮；通电并轻推线圈，观察连续转动。",
    "precautions": "刮漆皮位置正确；支架接触良好；磁体远离敏感物；防止短路。",
    "apparatus": [
      "漆包线",
      "强磁体",
      "电池",
      "硬金属丝支架",
      "硬纸板/电池盖",
      "小刀。"
    ],
    "apparatus3DTypes": [
      "plane_mirror",
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-118",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第6节",
    "sectionTitle": "磁生电",
    "title": "探究导体在磁场中运动时产生感应电流的条件",
    "categoryTag": "实验",
    "purpose": "探究感应电流产生条件。",
    "principle": "闭合电路的一部分导体做切割磁感线运动时产生感应电流。",
    "procedures": "导体静止在磁场中观察电流表；沿不同方向运动观察；总结切割磁感线条件。",
    "precautions": "电路闭合；运动方向要切割磁感线；电流表灵敏；动作明显。",
    "apparatus": [
      "蹄形磁体",
      "导体",
      "电流表",
      "导线",
      "开关。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter",
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-119",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 20,
    "chapterTitle": "电与磁",
    "sectionNumber": "第6节",
    "sectionTitle": "磁生电",
    "title": "手摇发电机发电",
    "categoryTag": "演示",
    "purpose": "观察发电机产生交变电流，转速影响亮度，电流方向变化。",
    "principle": "线圈在磁场中转动产生感应电流；电流大小方向周期性变化。",
    "procedures": "观察构造；不同速度摇动观察灯泡亮度；接电流表看指针摆动；接LED观察交替发光。",
    "precautions": "按设备要求摇动；不要过快损坏；电路连接正确。",
    "apparatus": [
      "手摇发电机",
      "小灯泡",
      "电流表",
      "两个极性相反并联的LED。"
    ],
    "apparatus3DTypes": [
      "ammeter_voltmeter",
      "horseshoe_magnet"
    ]
  },
  {
    "id": "exp-120",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 21,
    "chapterTitle": "电磁波及其应用",
    "sectionNumber": "第1节",
    "sectionTitle": "电磁波的海洋",
    "title": "真空罩中的手机能接到电话吗",
    "categoryTag": "演示",
    "purpose": "说明电磁波可以在真空中传播。",
    "principle": "抽掉空气后手机仍能接收电磁波。",
    "procedures": "手机放真空罩，抽空气后拨打电话，观察能否接通。",
    "precautions": "真空罩密封；手机铃声/振动设置；按设备操作。",
    "apparatus": [
      "真空罩",
      "手机",
      "抽气机",
      "呼叫电话。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-121",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 21,
    "chapterTitle": "电磁波及其应用",
    "sectionNumber": "第2节",
    "sectionTitle": "广播、电视和移动通信",
    "title": "电磁波的发射和接收",
    "categoryTag": "拓展实验",
    "purpose": "直观观察电磁波发射接收和频率变化。",
    "principle": "发射器发射不同频率电磁波，接收器接收，计算机显示波形。",
    "procedures": "连接装置；发射器置某波形挡；观察波形；改变频率观察信号变化。",
    "precautions": "按设备说明；天线连接良好；避免干扰。",
    "apparatus": [
      "电磁波发射器",
      "接收器",
      "传感器/采集器",
      "计算机。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-122",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 21,
    "chapterTitle": "电磁波及其应用",
    "sectionNumber": "第3节",
    "sectionTitle": "卫星通信和光纤通信",
    "title": "水流导光",
    "categoryTag": "演示",
    "purpose": "模拟光在光导纤维中传播。",
    "principle": "光随弯曲水流传播，模拟光纤内壁多次反射。",
    "procedures": "瓶侧开小孔盛水，激光水平射向小孔；水流出时观察光随水流照到地面形成光斑。",
    "precautions": "激光不射眼；水流稳定；注意水洒。",
    "apparatus": [
      "塑料瓶",
      "水",
      "小孔",
      "激光笔。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  },
  {
    "id": "exp-123",
    "volume": "grade9-vol2",
    "volumeName": "九年级下册",
    "chapterNumber": 22,
    "chapterTitle": "能源与可持续发展",
    "sectionNumber": "第3节",
    "sectionTitle": "跨学科实践",
    "title": "为节约能源设计方案",
    "categoryTag": "跨学科实践",
    "purpose": "调查家庭能源使用，提出并评估节能方案。",
    "principle": "能源用途、类型、消耗量；保温、提高效率、行为节能等。",
    "procedures": "调查采暖、做饭、热水、制冷、交通等能耗；选取优化对象；提出方案；制作模型或收集证据；评估效果。",
    "precautions": "调查安全；涉及配电箱/车辆由成人指导；方案要有证据和可行性分析。",
    "apparatus": [
      "家庭能源账单/表计",
      "用电器铭牌",
      "记录表",
      "保温材料模型材料等。"
    ],
    "apparatus3DTypes": [
      "general"
    ]
  }
];
