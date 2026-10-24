import * as THREE from 'three';
import { Apparatus3DType } from '../../types/physics';

export interface ApparatusMetadata {
  id: Apparatus3DType;
  name: string;
  category: string;
  specs: string;
  usageTips: string[];
  parts: { name: string; desc: string }[];
}

export interface Apparatus3DInstance {
  group: THREE.Group;
  update?: (time: number, delta: number) => void;
}

export const APPARATUS_METADATA: Record<Apparatus3DType, ApparatusMetadata> = {
  ruler: {
    id: 'ruler',
    name: '毫米刻度尺',
    category: '长度测量',
    specs: '量程 0~20 cm，分度值 1 mm (0.1 cm)',
    usageTips: [
      '认清零刻度线、量程和分度值',
      '刻度尺紧贴被测物且与被测边平行，不能歪斜',
      '视线必须正对刻度线，不能斜视',
      '必须估读到分度值的下一位，并写明单位',
    ],
    parts: [
      { name: '零刻度线', desc: '测量的起始线，磨损时可从其他整刻度算起' },
      { name: '毫米分度线', desc: '相邻两小格代表 1 mm，决定测量精确度' },
      { name: '厘米主刻度', desc: '每隔 10 mm 标注的长刻度线与数字' },
      { name: '斜切读数面', desc: '边缘倾斜使刻度紧贴物体表面，消除视差' },
    ],
  },
  stopwatch: {
    id: 'stopwatch',
    name: '机械秒表',
    category: '时间测量',
    specs: '大表盘量程 60 s（分度值 0.1 s），小表盘 15 min（分度值 0.5 min）',
    usageTips: [
      '表把按钮控制：一按启动、二按停止、三按归零',
      '先读小盘分针，注意是否过半格；再读大盘秒针',
      '机械秒表读数不需要估读',
      '计时起止要迅速，减小人为反应误差',
    ],
    parts: [
      { name: '表把按钮', desc: '启动、暂停与归零的核心控制按钮' },
      { name: '小表盘(分针)', desc: '15 分钟量程，每大格 1 分钟，每半格 30 秒' },
      { name: '大表盘(秒针)', desc: '30/60 秒量程，细分刻度精确到 0.1 秒' },
      { name: '金属外壳', desc: '抗震不锈钢镀铬保护壳与挂环' },
    ],
  },
  thermometer: {
    id: 'thermometer',
    name: '实验室液体温度计',
    category: '热学测量',
    specs: '量程 -20 ℃ ~ 110 ℃，分度值 1 ℃',
    usageTips: [
      '玻璃泡全部浸入被测液体，不碰容器底与容器壁',
      '示数稳定后再读数，读数时玻璃泡留在液体中',
      '视线与温度计内液柱的弯月面相平',
      '不能测量超过其最高量程的液体',
    ],
    parts: [
      { name: '感温玻璃泡', desc: '盛装测温红液，受热迅速膨胀' },
      { name: '毛细内管', desc: '截面极细的均匀玻璃管，灵敏显现液面高度' },
      { name: '白色刻度背板', desc: '清晰标示摄氏度 (℃) 刻度与基准线' },
      { name: '顶部玻璃挂环', desc: '用于悬挂或手持，避免手温影响读数' },
    ],
  },
  alcohol_burner: {
    id: 'alcohol_burner',
    name: '酒精灯水浴加热装置',
    category: '热学实验',
    specs: '容量 150 mL，水浴均匀导热',
    usageTips: [
      '禁止用燃着的酒精灯对火，熄灭时用灯帽盖灭',
      '必须使用外焰加热，温度最高',
      '烧杯底必须垫石棉网，防止受热不均炸裂',
      '水浴加热使试管内物质受热均匀且升温平缓',
    ],
    parts: [
      { name: '酒精灯本体', desc: '耐热玻璃瓶、瓷灯芯管与多股棉线灯芯' },
      { name: '外焰与内焰', desc: '火焰外焰温度最高，呈现明亮黄橙色' },
      { name: '三脚架与石棉网', desc: '稳固承托烧杯，使火焰热量均匀扩散' },
      { name: '水浴烧杯与试管', desc: '盛水作为均温介质，内插测温试管' },
    ],
  },
  plane_mirror: {
    id: 'plane_mirror',
    name: '平面镜光的反射仪',
    category: '光学实验',
    specs: '高反光镀银镜面，带量角器折光板',
    usageTips: [
      '纸板必须与平面镜垂直竖立，否则看不到反射光',
      '将纸板半边向前或向后折转，用于验证“三线共面”',
      '多次改变入射角并测量反射角，证明反射角等于入射角',
      '激光笔不能直对人眼',
    ],
    parts: [
      { name: '平面反射镜', desc: '光学平整反射面，形成镜面反射' },
      { name: '可折转白纸板', desc: '漫反射显示光路，中间印有法线与刻度' },
      { name: '红色半导体激光笔', desc: '发射准直激光束作为入射光源' },
      { name: '垂直支撑座', desc: '固定镜面与纸板保持 90 度垂直' },
    ],
  },
  convex_lens: {
    id: 'convex_lens',
    name: '凸透镜光具座',
    category: '光学实验',
    specs: '导轨长 100 cm，凸透镜焦距 f = 10 cm',
    usageTips: [
      '调节烛焰、凸透镜、光屏三者中心在同一高度',
      '物距 u > 2f 成倒立缩小实像，应用于照相机',
      '物距 2f > u > f 成倒立放大实像，应用于投影仪',
      '物距 u < f 成正立放大虚像，透过透镜观察放大镜',
    ],
    parts: [
      { name: '刻度主导轨', desc: '标有 0~1000 mm 毫米刻度，测量物距像距' },
      { name: '标准凸透镜', desc: '对光线具有会聚作用，两面中间厚边缘薄' },
      { name: '点燃蜡烛', desc: '发光光源，作为被成像的物体' },
      { name: '磨砂承接光屏', desc: '白色漫反射平面，承接清晰倒立实像' },
    ],
  },
  balance: {
    id: 'balance',
    name: '托盘天平与砝码',
    category: '质量测量',
    specs: '感量 0.1 g，最大称量 200 g',
    usageTips: [
      '水平放置，游码拨至标尺左端零刻度线',
      '调节横梁两端平衡螺母，使指针指在分度盘中央',
      '左盘放物体，右盘用镊子按先大后小放砝码',
      '潮湿或有腐蚀性物品必须用玻璃器皿承装',
    ],
    parts: [
      { name: '等臂横梁与托盘', desc: '左右对称金属承重盘，由玛瑙刀口支撑' },
      { name: '中央指针分度盘', desc: '指示横梁左右平衡状态' },
      { name: '感量标尺与游码', desc: '相当于微小砝码，精确读出 0.1 g 示数' },
      { name: '平衡调节螺母', desc: '两端螺母调节天平空载时的水平平衡' },
    ],
  },
  spring_dynamometer: {
    id: 'spring_dynamometer',
    name: '弹簧测力计',
    category: '力学测量',
    specs: '量程 0~5 N，分度值 0.2 N',
    usageTips: [
      '认清量程与分度值，指针必须对齐零刻度线',
      '轻拉挂钩几次，防止弹簧与外壳摩擦卡阻',
      '施力方向必须与弹簧中心轴线一致',
      '视线必须正对指针刻度读数',
    ],
    parts: [
      { name: '螺旋测力弹簧', desc: '弹性限度内，伸长量与受到的拉力成正比' },
      { name: '刻度面板', desc: '印有牛顿 (N) 刻度线与示数' },
      { name: '红色指示指针', desc: '指示受力大小' },
      { name: '拉环与吊钩', desc: '手持提环与连接被测物体的钢钩' },
    ],
  },
  incline_cart: {
    id: 'incline_cart',
    name: '斜面小车与测速装置',
    category: '机械运动与牛顿第一定律',
    specs: '木质斜面轨道长 1.0 m，带金属挡板与四轮小车',
    usageTips: [
      '斜面倾角要小，让小车下滑时间长一些，便于计时',
      '小车必须从同一高度由静止开始释放',
      '金属挡板用于发声确认到达时刻',
      '用 v = s/t 分段计算小车平均速度',
    ],
    parts: [
      { name: '低坡度滑轨', desc: '平整光滑木轨，表面标注刻度' },
      { name: '四轮动力小车', desc: '低阻轴承小车，沿直线滑行' },
      { name: '金属挡板', desc: '撞击发声，准确判定计时终止瞬间' },
      { name: '坡度垫块', desc: '垫高斜面顶端，控制斜面坡度' },
    ],
  },
  u_tube_manometer: {
    id: 'u_tube_manometer',
    name: 'U形管微小压强计',
    category: '液体压强',
    specs: 'U形管垂直高度 30 cm，分度值 2 mm',
    usageTips: [
      '实验前检查气密性：轻压探头，液面应有明显高度差且不回落',
      '同种液体在同一深度，各方向压强相等',
      '液体压强随深度增加而增大',
      '同一深度，液体密度越大，压强越大',
    ],
    parts: [
      { name: 'U形玻璃管', desc: '装红墨水，两侧液面高度差反映压强大小' },
      { name: '金属感压探头', desc: '蒙有弹性极薄橡皮膜，伸入液体感应压强' },
      { name: '传压软管', desc: '将探头气压无损传递给U形管' },
      { name: '大容量烧杯', desc: '盛装水、浓盐水等待测液体' },
    ],
  },
  lever: {
    id: 'lever',
    name: '等分刻度杠杆支架',
    category: '简单机械',
    specs: '杠杆总长 50 cm，等分格 5 cm，带调平螺母',
    usageTips: [
      '实验前调节两端平衡螺母，使杠杆在水平位置平衡',
      '水平平衡可以直接从杠杆刻度上读取力臂长短',
      '挂上钩码后，绝对不能再去转动平衡螺母',
      '多次改变力和力臂，验证 F₁L₁ = F₂L₂ 规律',
    ],
    parts: [
      { name: '等分刻度硬铝杠杆', desc: '两侧均匀划有等分小格，便于测量力臂' },
      { name: '中心转轴支架', desc: '稳固铸铁底座与低阻力中心支点' },
      { name: '平衡调节螺母', desc: '位于两端，调节消除杠杆自重偏差' },
      { name: '标准金属槽码', desc: '挂在杠杆两侧作为动力与阻力' },
    ],
  },
  pulley_system: {
    id: 'pulley_system',
    name: '定滑轮与动滑轮组',
    category: '功与机械效率',
    specs: '滑轮外径 5 cm，轻质尼龙绳传动',
    usageTips: [
      '定滑轮不省力但改变拉力方向 (F = G)',
      '动滑轮省一半力但费一倍距离 (F = G/2)',
      '测力计必须匀速竖直向上拉动',
      '提升较重物体时滑轮组机械效率增加',
    ],
    parts: [
      { name: '定滑轮', desc: '轴固定不动，只改变施力方向' },
      { name: '动滑轮', desc: '轴随重物一同上下运动，省力一半' },
      { name: '传动细绳', desc: '穿绕于定滑轮与动滑轮之间' },
      { name: '悬挂钩码', desc: '作为提升的被测重物' },
    ],
  },
  sliding_rheostat: {
    id: 'sliding_rheostat',
    name: '滑动变阻器',
    category: '电学实验',
    specs: '标称 20 Ω, 1.5 A，接线柱一上一下',
    usageTips: [
      '接线柱必须遵循“一上一下”的连接原则',
      '开关闭合前，滑片必须置于阻值最大处',
      '通过电流严禁超过允许的最大电流',
      '移动滑片改变接入电阻丝长度从而改变电阻',
    ],
    parts: [
      { name: '绝缘陶瓷筒', desc: '耐热高强度绝缘圆筒骨架' },
      { name: '镍铬合金电阻丝', desc: '密绕于瓷筒上，表面涂绝缘漆' },
      { name: '金属导电滑杆', desc: '粗金属杆，低电阻连通滑片' },
      { name: '导电滑片触头', desc: '紧贴刮漆电阻丝滑动，改变电阻' },
    ],
  },
  ammeter_voltmeter: {
    id: 'ammeter_voltmeter',
    name: '直流电表（电流表/电压表）',
    category: '电学测量',
    specs: '电流表 0~0.6A/3A；电压表 0~3V/15V',
    usageTips: [
      '电流表必须串联，电压表必须并联',
      '电流必须从红(+)接线柱进，从黑(-)接线柱出',
      '不知道范围时先用最大量程进行试触',
      '严禁将电流表直接不经用电器连在电源两极',
    ],
    parts: [
      { name: '红黑接线柱', desc: '黑色负极公共端，红色正极量程端' },
      { name: '双量程刻度盘', desc: '印有两组精确刻度与大写单位符号' },
      { name: '动圈偏转铝针', desc: '高灵敏磁电系偏转指针' },
      { name: '调零旋钮', desc: '表盘中央一字槽，用于测前校零' },
    ],
  },
  solenoid_magnet: {
    id: 'solenoid_magnet',
    name: '通电螺线管与磁针',
    category: '电与磁',
    specs: '漆包铜线 200 匝，配可动小磁针与铁芯',
    usageTips: [
      '小磁针静止时 N 极指向即为该点磁场方向',
      '通电螺线管外部磁场分布与条形磁体相似',
      '右手握住螺线管，四指弯向电流方向，大拇指所指即为 N 极',
      '通电时间不宜过长，避免线圈过热',
    ],
    parts: [
      { name: '多匝铜漆包线圈', desc: '通电后产生磁场的圆柱螺旋导线' },
      { name: '导磁软铁芯', desc: '插入铁芯后磁场显著增强' },
      { name: '自由转动小磁针', desc: '红端 N 极，蓝端 S 极，指示磁场方向' },
      { name: '接线端子与底板', desc: '连接电源的接线螺柱' },
    ],
  },
  horseshoe_magnet: {
    id: 'horseshoe_magnet',
    name: '蹄形磁体与导体棒',
    category: '电磁感应',
    specs: '红蓝两极蹄形强磁体，纯铜轻质导体棒',
    usageTips: [
      '闭合电路部分导体切割磁感线才产生感应电流',
      '感应电流方向与运动方向、磁场方向有关',
      '导体顺着磁感线方向平行运动时不产生电流',
      '红色端为 N 极，蓝色端为 S 极',
    ],
    parts: [
      { name: '蹄形强磁体', desc: 'U 形永磁铁，两极间产生均匀磁场' },
      { name: '纯铜导体棒', desc: '轻质低电阻实心导体棒' },
      { name: '导轨与悬线', desc: '支撑导体棒并连入检测电流计' },
    ],
  },
  general: {
    id: 'general',
    name: '通用物理实验器材',
    category: '实验装置',
    specs: '初中物理教材标准仪器',
    usageTips: [
      '按教材规范安装与调试器材',
      '轻拿轻放玻璃与机械部件',
      '实验完毕整齐归位',
    ],
    parts: [
      { name: '主体结构', desc: '物理测量与实验核心部件' },
      { name: '调节旋钮', desc: '微调实验条件' },
    ],
  },
};

// ==========================================
// 3D 几何建模生成函数 (带内部活动部件动画，视角固定不动)
// ==========================================
export function create3DApparatusModel(type: Apparatus3DType): Apparatus3DInstance {
  const group = new THREE.Group();
  let updateFn: ((time: number, delta: number) => void) | undefined;

  switch (type) {
    case 'ruler': {
      // 毫米刻度尺：木质/塑料质感，金属包边
      const rulerGeo = new THREE.BoxGeometry(6.6, 0.12, 1.2);
      const rulerMat = new THREE.MeshStandardMaterial({
        color: 0xe5c287,
        roughness: 0.5,
        metalness: 0.05,
      });
      const rulerMesh = new THREE.Mesh(rulerGeo, rulerMat);
      group.add(rulerMesh);

      // 金属护边
      const edgeGeo = new THREE.BoxGeometry(6.6, 0.13, 0.06);
      const edgeMat = new THREE.MeshStandardMaterial({
        color: 0xd1d5db,
        roughness: 0.25,
        metalness: 0.85,
      });
      const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
      edgeMesh.position.z = 0.57;
      group.add(edgeMesh);

      // 毫米刻度线
      const lineMat = new THREE.MeshBasicMaterial({ color: 0x1f2937 });
      for (let i = 0; i <= 60; i++) {
        const isCm = i % 10 === 0;
        const isHalfCm = i % 5 === 0;
        const lineLen = isCm ? 0.36 : isHalfCm ? 0.24 : 0.14;
        const lineGeo = new THREE.BoxGeometry(0.02, 0.02, lineLen);
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.position.set(-2.8 + i * 0.093, 0.07, 0.54 - lineLen / 2);
        group.add(line);
      }
      break;
    }

    case 'stopwatch': {
      // 机械秒表：带转动的秒针！
      const caseGeo = new THREE.CylinderGeometry(1.6, 1.6, 0.36, 36);
      const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.9,
        roughness: 0.2,
      });
      const caseMesh = new THREE.Mesh(caseGeo, chromeMat);
      caseMesh.rotation.x = Math.PI / 2;
      group.add(caseMesh);

      const dialGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.05, 36);
      const dialMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
      const dial = new THREE.Mesh(dialGeo, dialMat);
      dial.rotation.x = Math.PI / 2;
      dial.position.z = 0.19;
      group.add(dial);

      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.45, 16), chromeMat);
      crown.position.y = 1.82;
      group.add(crown);

      // 活动秒针
      const handGroup = new THREE.Group();
      handGroup.position.set(0, 0, 0.25);
      const handGeo = new THREE.BoxGeometry(0.035, 1.05, 0.02);
      const redMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      const hand = new THREE.Mesh(handGeo, redMat);
      hand.position.y = 0.45;
      handGroup.add(hand);
      group.add(handGroup);

      // 表盘刻度
      const dotMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.01), dotMat);
        tick.position.set(Math.sin(ang) * 1.18, Math.cos(ang) * 1.18, 0.22);
        tick.rotation.z = -ang;
        group.add(tick);
      }

      // 秒针匀速转动动画（视角不动）
      updateFn = (time: number) => {
        handGroup.rotation.z = -time * 1.2;
      };
      break;
    }

    case 'thermometer': {
      // 液体温度计
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
        transmission: 0.9,
        roughness: 0.1,
      });
      const redLiquidMat = new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        roughness: 0.2,
      });

      // 玻璃泡
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 24), redLiquidMat);
      bulb.position.y = -2.1;
      group.add(bulb);

      // 外玻璃管
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 4.2, 24), glassMat);
      group.add(tube);

      // 内液柱
      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.7, 16), redLiquidMat);
      liquid.position.y = -0.75;
      group.add(liquid);

      // 标尺白背板
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 4.0, 0.03),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 })
      );
      plate.position.set(0, 0, -0.12);
      group.add(plate);

      // 刻度线
      const tickMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
      for (let y = -1.6; y <= 1.6; y += 0.2) {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.02), tickMat);
        tick.position.set(0.14, y, -0.08);
        group.add(tick);
      }
      break;
    }

    case 'alcohol_burner': {
      // 酒精灯装置：带跳动火焰动画！
      const ironMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7, metalness: 0.6 });

      // 三脚架
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.08, 12, 32), ironMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.5;
      group.add(ring);

      for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 12), ironMat);
        leg.position.set(Math.cos(ang) * 1.1, -0.6, Math.sin(ang) * 1.1);
        leg.rotation.z = Math.cos(ang) * 0.15;
        leg.rotation.x = -Math.sin(ang) * 0.15;
        group.add(leg);
      }

      // 石棉网
      const wireMesh = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.04, 2.1), new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.9 }));
      wireMesh.position.y = 0.54;
      group.add(wireMesh);

      // 烧杯
      const beakerMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45,
        transmission: 0.85,
        roughness: 0.1,
      });
      const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 1.4, 24, 1, true), beakerMat);
      beaker.position.y = 1.3;
      group.add(beaker);

      // 水
      const waterMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 });
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.85, 24), waterMat);
      water.position.y = 1.05;
      group.add(water);

      // 底部酒精灯
      const lampGlass = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, transparent: true, opacity: 0.75, roughness: 0.2 })
      );
      lampGlass.position.y = -1.0;
      lampGlass.scale.set(1, 0.72, 1);
      group.add(lampGlass);

      const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 12), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      wick.position.y = -0.42;
      group.add(wick);

      // 活动火焰
      const flameGroup = new THREE.Group();
      flameGroup.position.set(0, -0.22, 0);
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 16), flameMat);
      flame.position.y = 0.25;
      flameGroup.add(flame);
      group.add(flameGroup);

      // 火焰跳动动画（视角不动）
      updateFn = (time: number) => {
        const flicker = Math.sin(time * 12) * 0.08 + Math.cos(time * 19) * 0.05;
        flameGroup.scale.set(1 + flicker, 1 + flicker * 1.5, 1 + flicker);
        flameGroup.rotation.z = Math.sin(time * 8) * 0.06;
      };
      break;
    }

    case 'convex_lens': {
      // 凸透镜光具座
      const railMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.3 });
      const rail = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.2, 0.5), railMat);
      rail.position.y = -1.2;
      group.add(rail);

      // 蜡烛与活动火苗
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.95, 16), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
      candle.position.set(-1.8, -0.62, 0);
      group.add(candle);

      const candleBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.4), railMat);
      candleBase.position.set(-1.8, -1.0, 0);
      group.add(candleBase);

      const candleFlameGroup = new THREE.Group();
      candleFlameGroup.position.set(-1.8, -0.15, 0);
      const candleFlame = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 12), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
      candleFlame.position.y = 0.14;
      candleFlameGroup.add(candleFlame);
      group.add(candleFlameGroup);

      // 凸透镜
      const lensGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        transmission: 0.95,
        transparent: true,
        opacity: 0.65,
        roughness: 0.05,
      });
      const lensGlass = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 16), lensGlassMat);
      lensGlass.scale.set(0.18, 1.2, 1.2);
      group.add(lensGlass);

      const lensFrame = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 12, 32), railMat);
      lensFrame.rotation.y = Math.PI / 2;
      group.add(lensFrame);
      const lensStand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 12), railMat);
      lensStand.position.y = -0.6;
      group.add(lensStand);
      const lensBase = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.2, 0.45), railMat);
      lensBase.position.y = -1.0;
      group.add(lensBase);

      // 磨砂光屏
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.6, 1.4), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }));
      screen.position.set(2.0, 0, 0);
      group.add(screen);
      const screenStand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 12), railMat);
      screenStand.position.set(2.0, -0.6, 0);
      group.add(screenStand);
      const screenBase = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.2, 0.45), railMat);
      screenBase.position.set(2.0, -1.0, 0);
      group.add(screenBase);

      // 烛火微动动画（视角不动）
      updateFn = (time: number) => {
        const f = Math.sin(time * 10) * 0.07;
        candleFlameGroup.scale.set(1 + f, 1 + f * 1.3, 1 + f);
        candleFlameGroup.rotation.z = Math.cos(time * 7) * 0.05;
      };
      break;
    }

    case 'balance': {
      // 托盘天平
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.3 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.85 });

      const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.32, 1.8), baseMat);
      base.position.y = -1.2;
      group.add(base);

      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.8, 16), metalMat);
      column.position.y = -0.3;
      group.add(column);

      // 横梁组（带极其细微的平衡浮动）
      const beamGroup = new THREE.Group();
      beamGroup.position.set(0, 0.6, 0);

      const beam = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 0.12), metalMat);
      beamGroup.add(beam);

      // 指针
      const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.75, 0.02), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      pointer.position.set(0, -0.38, 0.1);
      beamGroup.add(pointer);

      group.add(beamGroup);

      // 分度盘
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 24), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      plate.rotation.x = Math.PI / 2;
      plate.position.set(0, 0.1, 0.15);
      group.add(plate);

      // 托盘
      [-1.6, 1.6].forEach((x) => {
        const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.65, 0.1, 24), metalMat);
        pan.position.set(x, 0.3, 0);
        group.add(pan);
        const panHanger = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), metalMat);
        panHanger.position.set(x, 0.45, 0);
        group.add(panHanger);
      });

      // 天平极其轻微的平衡自然微摆动画
      updateFn = (time: number) => {
        beamGroup.rotation.z = Math.sin(time * 1.5) * 0.015;
      };
      break;
    }

    case 'spring_dynamometer': {
      // 弹簧测力计
      const caseMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
      const springMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.4, 0.28), caseMat);
      group.add(body);

      const ringMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.2 });
      const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.055, 12, 24), ringMat);
      topRing.position.y = 1.95;
      group.add(topRing);

      // 弹簧组
      const numCoils = 14;
      for (let i = 0; i < numCoils; i++) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 16), springMat);
        coil.rotation.x = Math.PI / 2;
        coil.position.y = 0.9 - i * 0.12;
        group.add(coil);
      }

      // 红色指示指针
      const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.04), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      pointer.position.set(0, -0.2, 0.18);
      group.add(pointer);

      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 12, 24, Math.PI * 1.4), ringMat);
      hook.position.set(0, -1.95, 0);
      hook.rotation.z = Math.PI / 2;
      group.add(hook);
      break;
    }

    case 'pulley_system': {
      // 滑轮组：滑轮可平稳自转
      const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.3 });
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 });

      // 定滑轮组
      const topWheelGroup = new THREE.Group();
      topWheelGroup.position.set(0, 1.2, 0);
      const topWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.18, 24), wheelMat);
      topWheel.rotation.x = Math.PI / 2;
      topWheelGroup.add(topWheel);
      group.add(topWheelGroup);

      // 动滑轮组
      const bottomWheelGroup = new THREE.Group();
      bottomWheelGroup.position.set(0, -0.6, 0);
      const bottomWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.18, 24), wheelMat);
      bottomWheel.rotation.x = Math.PI / 2;
      bottomWheelGroup.add(bottomWheel);

      // 动滑轮下方挂钩与重物
      const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.6, 16), metalMat);
      weight.position.set(0, -0.85, 0);
      bottomWheelGroup.add(weight);
      group.add(bottomWheelGroup);

      // 支架固定杆
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.8, 12), metalMat);
      stand.position.set(-1.2, 0.2, 0);
      group.add(stand);

      // 滑轮平缓转动动画（视角不动）
      updateFn = (time: number) => {
        topWheelGroup.rotation.z = time * 0.8;
        bottomWheelGroup.rotation.z = -time * 0.8;
      };
      break;
    }

    case 'solenoid_magnet': {
      // 通电螺线管与小磁针：小磁针自然微摆
      const baseMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, transparent: true, opacity: 0.5 });
      const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.3, metalness: 0.85 });

      const base = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.1, 2.6), baseMat);
      base.position.y = -0.6;
      group.add(base);

      // 铜线圈
      for (let i = 0; i < 22; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 10, 24), copperMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(-1.6 + i * 0.15, 0, 0);
        group.add(ring);
      }

      const ironCore = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 3.4, 16), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.9, roughness: 0.3 }));
      ironCore.rotation.z = Math.PI / 2;
      group.add(ironCore);

      // 小磁针（带微摆）
      const needleLeft = new THREE.Group();
      needleLeft.position.set(-2.0, 0, 0);
      const nL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      nL.rotation.z = -Math.PI / 2;
      nL.position.x = -0.22;
      needleLeft.add(nL);
      const sL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0x2563eb }));
      sL.rotation.z = Math.PI / 2;
      sL.position.x = 0.22;
      needleLeft.add(sL);
      group.add(needleLeft);

      const needleRight = new THREE.Group();
      needleRight.position.set(2.0, 0, 0);
      const nR = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      nR.rotation.z = -Math.PI / 2;
      nR.position.x = 0.22;
      needleRight.add(nR);
      const sR = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0x2563eb }));
      sR.rotation.z = Math.PI / 2;
      sR.position.x = -0.22;
      needleRight.add(sR);
      group.add(needleRight);

      // 磁针微弱磁场扰动微摆动画（视角不动）
      updateFn = (time: number) => {
        needleLeft.rotation.y = Math.sin(time * 2) * 0.06;
        needleRight.rotation.y = -Math.cos(time * 2.2) * 0.06;
      };
      break;
    }

    case 'sliding_rheostat': {
      // 滑动变阻器
      const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.4 });
      const coilMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6, metalness: 0.6 });
      const rodMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 });
      const blackMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });

      [-1.8, 1.8].forEach((x) => {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, 1.0), blackMat);
        stand.position.set(x, 0, 0);
        group.add(stand);
        const term = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.4, 12), new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.7 }));
        term.position.set(x, 0.8, 0.2);
        group.add(term);
      });

      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 3.4, 24), coilMat);
      tube.rotation.z = Math.PI / 2;
      tube.position.y = -0.1;
      group.add(tube);

      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.6, 16), rodMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.y = 0.55;
      group.add(rod);

      const slider = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.6), blackMat);
      slider.position.set(0.2, 0.45, 0);
      group.add(slider);
      break;
    }

    case 'ammeter_voltmeter': {
      // 双量程直流电表
      const caseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
      const dialMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 1.6), caseMat);
      body.rotation.x = -0.3;
      group.add(body);

      const dial = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 0.05), dialMat);
      dial.rotation.x = -0.3;
      dial.position.set(0, 0.2, 0.68);
      group.add(dial);

      // 指针
      const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.8, 0.02), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      pointer.rotation.x = -0.3;
      pointer.position.set(-0.2, 0.25, 0.72);
      pointer.rotation.z = -0.4;
      group.add(pointer);

      const termMatRed = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.7 });
      const termMatBlack = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.7 });

      const term1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.35, 12), termMatBlack);
      term1.position.set(-0.7, -0.65, 0.7);
      term1.rotation.x = 0.5;
      group.add(term1);

      const term2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.35, 12), termMatRed);
      term2.position.set(0, -0.65, 0.7);
      term2.rotation.x = 0.5;
      group.add(term2);

      const term3 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.35, 12), termMatRed);
      term3.position.set(0.7, -0.65, 0.7);
      term3.rotation.x = 0.5;
      group.add(term3);
      break;
    }

    default: {
      // 默认精工物理仪器模型
      const main = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 1.2), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 }));
      group.add(main);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.6, 16), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85 }));
      top.position.y = 0.9;
      group.add(top);
      break;
    }
  }

  return { group, update: updateFn };
}
