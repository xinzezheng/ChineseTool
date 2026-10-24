import React, { useRef, useEffect, useState, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PhetSimType } from '../../types/physics';
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  RotateCw,
  Sparkles,
  Layers,
  Sliders,
  Info,
  CheckCircle2,
  X,
  Gauge
} from 'lucide-react';

interface Phet3DSimulationsProps {
  initialSimType?: PhetSimType;
  onClose?: () => void;
  isModal?: boolean;
}

export interface PhetSimMetadata {
  id: PhetSimType;
  name: string;
  pepChapter: string;
  coreLaw: string;
  description: string;
}

export const PHET_SIM_CATALOG: Record<PhetSimType, PhetSimMetadata> = {
  optics_convex_lens: {
    id: 'optics_convex_lens',
    name: '凸透镜成像规律与光路追踪',
    pepChapter: '八年级上册 第五章 第3节',
    coreLaw: '1/u + 1/v = 1/f （透镜成像公式与三条特殊光线）',
    description: '拖动物距查看倒立实像/正立虚像、三条物理主光线折射光路及照相机/投影仪/放大镜实际应用。',
  },
  circuit_ohm_law: {
    id: 'circuit_ohm_law',
    name: '欧姆定律与滑动变阻器电路',
    pepChapter: '九年级上册 第十七章 第1~2节',
    coreLaw: 'I = U / R （导体中的电流与电压成正比，与电阻成反比）',
    description: '推拉滑动变阻器滑片，观察电路电流、灯泡发光亮度、双电表指针实时偏转及电功率变化。',
  },
  mechanics_lever: {
    id: 'mechanics_lever',
    name: '杠杆平衡条件（PhET 平衡力矩）',
    pepChapter: '八年级下册 第十二章 第1节',
    coreLaw: 'F₁L₁ = F₂L₂ （动力 × 动力臂 = 阻力 × 阻力臂）',
    description: '在杠杆两侧刻槽悬挂不同数量槽码，横梁根据合力矩产生平滑物理倾斜与平衡阻尼。',
  },
  hooke_spring: {
    id: 'hooke_spring',
    name: '弹簧测力计与胡克定律',
    pepChapter: '八年级下册 第七章 第2节',
    coreLaw: 'F = k·Δx （在弹性限度内，弹簧伸长量与受到的拉力成正比）',
    description: '悬挂不同规格砝码，弹簧真实受力拉伸并产生物理阻尼谐振，指针直接指示牛顿分度值。',
  },
  incline_galileo: {
    id: 'incline_galileo',
    name: '牛顿第一定律与斜面阻力',
    pepChapter: '八年级下册 第八章 第1节',
    coreLaw: '牛顿第一定律（伽利略理想斜面实验推论）',
    description: '同一高度释放小车，对比毛巾、棉布、木板三种接触面的滑行距离，推论绝对光滑时的惯性运动。',
  },
  fluid_pressure: {
    id: 'fluid_pressure',
    name: 'U形管液体压强计',
    pepChapter: '八年级下册 第九章 第2节',
    coreLaw: 'p = ρgh （液体压强随深度与液体密度增大而增大）',
    description: '深入水槽调节金属探头深度与转角，U形管红墨水液面高度差实时精确联动。',
  },
  magnet_induction: {
    id: 'magnet_induction',
    name: '磁场小磁针阵列与电磁感应',
    pepChapter: '九年级下册 第二十章 第1~5节',
    coreLaw: '安培定则与法拉第电磁感应定律',
    description: '拖动永磁体，周围 16 个小磁针罗盘沿磁感线矢量动态转向；磁体穿过线圈时感应电流发光。',
  },
  thermal_boiling: {
    id: 'thermal_boiling',
    name: '水沸腾与温度变化水浴加热',
    pepChapter: '八年级上册 第三章 第3节',
    coreLaw: '沸腾条件与沸点（持续吸热，温度保持 100℃ 不变）',
    description: '点燃酒精灯水浴加热，温度计红柱升温，达到沸点时剧烈产生气泡与上升水蒸气。',
  },
};

export const Phet3DSimulations: React.FC<Phet3DSimulationsProps> = ({
  initialSimType = 'optics_convex_lens',
  onClose,
  isModal = false,
}) => {
  const [currentSim, setCurrentSim] = useState<PhetSimType>(initialSimType);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Three.js 核心引用
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const updateLoopRef = useRef<((time: number, delta: number) => void) | null>(null);

  // ----------------------------------------------------
  // 仿真交互状态
  // ----------------------------------------------------
  // 1. 光学：物距 u (cm), 焦距固定 f = 10cm
  const [objectU, setObjectU] = useState<number>(25); // 初始 u = 25cm (> 2f)

  // 2. 电路：滑阻阻值 Rx (0~20Ω), 开关状态
  const [rheostatR, setRheostatR] = useState<number>(10);
  const [circuitClosed, setCircuitClosed] = useState<boolean>(true);

  // 3. 杠杆：左臂距离 L1 (格) 与槽码数 M1, 右臂距离 L2 (格) 与槽码数 M2
  const [leverLeftL, setLeverLeftL] = useState<number>(2);
  const [leverLeftM, setLeverLeftM] = useState<number>(2);
  const [leverRightL, setLeverRightL] = useState<number>(4);
  const [leverRightM, setLeverRightM] = useState<number>(1);

  // 4. 弹簧：挂载砝码重量 (g)
  const [springMassG, setSpringMassG] = useState<number>(100);

  // 5. 斜面小车：表面粗糙度与释放动画触发
  const [surfaceType, setSurfaceType] = useState<'towel' | 'cloth' | 'wood'>('wood');
  const [cartState, setCartState] = useState<{ running: boolean; progress: number; dist: number }>({
    running: false,
    progress: 0,
    dist: 0,
  });

  // 6. 压强计：深度 h (cm), 液体类型
  const [probeDepth, setProbeDepth] = useState<number>(6);
  const [probeAngle, setProbeAngle] = useState<number>(0);
  const [liquidType, setLiquidType] = useState<'water' | 'brine'>('water');

  // 7. 磁感应：磁铁位置 X, 线圈感应电流
  const [magnetPosX, setMagnetPosX] = useState<number>(0);

  // 8. 热学水沸腾：加热状态，水温
  const [isHeating, setIsHeating] = useState<boolean>(true);
  const [waterTemp, setWaterTemp] = useState<number>(25);

  const meta = PHET_SIM_CATALOG[currentSim];

  // ----------------------------------------------------
  // 3D 渲染主画布与逻辑挂载
  // ----------------------------------------------------
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. 纯白实验室场景
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0xffffff);

    // 2. 专业摄影棚柔光三点照明
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.7);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
    mainLight.position.set(6, 10, 7);
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xbfdbfe, 0.8);
    fillLight.position.set(-6, 5, -5);
    scene.add(fillLight);

    // 3. 地表细密网格
    const grid = new THREE.GridHelper(14, 28, 0x94a3b8, 0xe2e8f0);
    grid.position.y = -1.6;
    scene.add(grid);

    // 4. 固定观察相机 (严禁自动转动)
    const width = container.clientWidth || 700;
    const height = container.clientHeight || 450;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.5, 3.2, 5.8);
    cameraRef.current = camera;

    // 5. 渲染器
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 6. 控制器 (autoRotate: false)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = false; // 用户要求绝对不自主转动视角
    controls.maxDistance = 18;
    controls.minDistance = 2.0;
    controlsRef.current = controls;

    // 7. 动态构建对应 PhET 模拟的 3D 实验组
    const simGroup = new THREE.Group();
    scene.add(simGroup);

    // 材质库
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      transmission: 0.95,
      transparent: true,
      opacity: 0.6,
      roughness: 0.05,
    });

    let currentUpdate: ((time: number, delta: number) => void) | null = null;

    // ==========================================
    // 仿真 1: 凸透镜成像光具座 (PhET Geometric Optics)
    // ==========================================
    if (currentSim === 'optics_convex_lens') {
      camera.position.set(0, 2.2, 7.5);
      controls.target.set(0, 0, 0);

      // 导轨
      const bench = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.18, 0.6), metalMat);
      bench.position.y = -1.0;
      simGroup.add(bench);

      // 导轨毫米刻度线
      const tickMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
      for (let x = -3.8; x <= 3.8; x += 0.2) {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.3), tickMat);
        tick.position.set(x, -0.9, 0);
        simGroup.add(tick);
      }

      // 中央固定凸透镜 (f = 10cm, 对应导轨比例 1.0 unit)
      const lensGroup = new THREE.Group();
      lensGroup.position.set(0, 0, 0);
      const lens = new THREE.Mesh(new THREE.SphereGeometry(1.0, 32, 16), glassMat);
      lens.scale.set(0.18, 1.2, 1.2);
      lensGroup.add(lens);
      const lensRim = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.08, 12, 32), metalMat);
      lensRim.rotation.y = Math.PI / 2;
      lensGroup.add(lensRim);
      const lensPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 12), metalMat);
      lensPost.position.y = -0.55;
      lensGroup.add(lensPost);
      simGroup.add(lensGroup);

      // 焦点 F 与 2F 标杆
      const focalMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
      const doubleFocalMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      [-1.0, 1.0].forEach((fx) => {
        const marker = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.04), focalMat);
        marker.position.set(fx, -0.85, 0.35);
        simGroup.add(marker);
      });
      [-2.0, 2.0].forEach((ffx) => {
        const marker = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.04), doubleFocalMat);
        marker.position.set(ffx, -0.85, 0.35);
        simGroup.add(marker);
      });

      // 蜡烛 (物)
      const candleGroup = new THREE.Group();
      const candleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.8, 16), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
      candleBody.position.y = -0.45;
      candleGroup.add(candleBody);
      const candleFlame = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 12), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
      candleFlame.position.y = 0.12;
      candleGroup.add(candleFlame);
      simGroup.add(candleGroup);

      // 光屏 (像)
      const screenGroup = new THREE.Group();
      const screenBoard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 1.6), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 }));
      screenBoard.position.y = 0;
      screenGroup.add(screenBoard);
      const screenPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 12), metalMat);
      screenPost.position.y = -0.55;
      screenGroup.add(screenPost);

      // 屏上的倒立实像
      const projectedImage = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 12), new THREE.MeshBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.85 }));
      projectedImage.rotation.z = Math.PI; // 倒立
      projectedImage.position.set(0.04, 0, 0);
      screenGroup.add(projectedImage);
      simGroup.add(screenGroup);

      // 三条 3D 特征光线
      const rayLineMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 2 });
      const ray1Geo = new THREE.BufferGeometry();
      const ray2Geo = new THREE.BufferGeometry();
      const ray3Geo = new THREE.BufferGeometry();
      const ray1 = new THREE.Line(ray1Geo, rayLineMat);
      const ray2 = new THREE.Line(ray2Geo, rayLineMat);
      const ray3 = new THREE.Line(ray3Geo, rayLineMat);
      simGroup.add(ray1);
      simGroup.add(ray2);
      simGroup.add(ray3);

      currentUpdate = (time) => {
        // 物距缩放映射: u = 6~45 cm -> 3D X: -0.6 ~ -4.0
        const scaleU = (objectU / 10.0); // 焦距 f = 1.0
        const candleX = -scaleU;
        candleGroup.position.set(candleX, 0, 0);

        // 火焰跳动
        candleFlame.scale.set(1 + Math.sin(time * 12) * 0.08, 1 + Math.cos(time * 15) * 0.1, 1);

        const f = 1.0;
        const tipY = 0.25; // 蜡烛火焰顶点高度

        if (scaleU > f) {
          // 凸透镜成像公式: 1/u + 1/v = 1/f => v = (u*f)/(u-f)
          const scaleV = (scaleU * f) / (scaleU - f);
          const screenX = Math.min(scaleV, 3.8); // 限制在导轨范围内
          screenGroup.position.set(screenX, 0, 0);
          screenGroup.visible = true;

          // 像高 h' = h * (v/u)
          const hRatio = scaleV / scaleU;
          projectedImage.scale.set(hRatio, hRatio, hRatio);
          projectedImage.position.y = -tipY * hRatio;

          // 光线 1: 平行主光轴射向透镜 -> 折射过焦点 (1, 0) -> 到达像点 (scaleV, -tipY*hRatio)
          const pts1 = [
            new THREE.Vector3(candleX, tipY, 0),
            new THREE.Vector3(0, tipY, 0),
            new THREE.Vector3(f, 0, 0),
            new THREE.Vector3(scaleV, -tipY * hRatio, 0),
          ];
          ray1Geo.setFromPoints(pts1);

          // 光线 2: 过光心直射 (0, 0)
          const pts2 = [
            new THREE.Vector3(candleX, tipY, 0),
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(scaleV, -tipY * hRatio, 0),
          ];
          ray2Geo.setFromPoints(pts2);

          // 光线 3: 过物侧焦点 (-f, 0) 射向透镜 -> 折射后平行于主光轴
          const pts3 = [
            new THREE.Vector3(candleX, tipY, 0),
            new THREE.Vector3(-f, 0, 0),
            new THREE.Vector3(0, -tipY * hRatio, 0),
            new THREE.Vector3(scaleV, -tipY * hRatio, 0),
          ];
          ray3Geo.setFromPoints(pts3);
        } else {
          // 物距小于焦距 (u < f): 成正立放大虚像 (放大镜)
          screenGroup.visible = false;
          const pts1 = [
            new THREE.Vector3(candleX, tipY, 0),
            new THREE.Vector3(0, tipY, 0),
            new THREE.Vector3(f, 0, 0),
            new THREE.Vector3(2.5, -tipY * 1.5, 0),
          ];
          ray1Geo.setFromPoints(pts1);
          const pts2 = [
            new THREE.Vector3(candleX, tipY, 0),
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(2.5, -tipY * (2.5 / scaleU), 0),
          ];
          ray2Geo.setFromPoints(pts2);
          ray3Geo.setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 0)]);
        }
      };
    }

    // ==========================================
    // 仿真 2: 欧姆定律与滑动变阻器 (PhET Circuit DC)
    // ==========================================
    else if (currentSim === 'circuit_ohm_law') {
      camera.position.set(0, 3.8, 5.2);
      controls.target.set(0, 0, 0);

      // 电路底板
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(6.6, 0.15, 4.4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
      );
      board.position.y = -0.8;
      simGroup.add(board);

      // 1. 直流干电池组 (3V)
      const batteryGroup = new THREE.Group();
      batteryGroup.position.set(-2.2, -0.4, -1.2);
      [-0.25, 0.25].forEach((z) => {
        const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.2, 20), new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.4 }));
        cell.rotation.z = Math.PI / 2;
        cell.position.z = z;
        batteryGroup.add(cell);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), metalMat);
        cap.rotation.z = Math.PI / 2;
        cap.position.set(0.64, 0, z);
        batteryGroup.add(cap);
      });
      simGroup.add(batteryGroup);

      // 2. 刀闸开关
      const switchGroup = new THREE.Group();
      switchGroup.position.set(2.0, -0.6, -1.2);
      const switchBase = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, 0.5), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      switchGroup.add(switchBase);
      const switchBlade = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.06, 0.06), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8 }));
      switchBlade.position.set(0.25, 0.15, 0);
      switchGroup.add(switchBlade);
      simGroup.add(switchGroup);

      // 3. 滑动变阻器 (带可动滑片)
      const rheostatGroup = new THREE.Group();
      rheostatGroup.position.set(0, -0.4, 0.8);
      const ceramicCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 2.4, 24), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 }));
      ceramicCyl.rotation.z = Math.PI / 2;
      rheostatGroup.add(ceramicCyl);
      // 金属滑杆
      const slideRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 12), metalMat);
      slideRod.rotation.z = Math.PI / 2;
      slideRod.position.y = 0.5;
      rheostatGroup.add(slideRod);
      // 可动滑片触头
      const sliderContact = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.35, 0.22), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 }));
      sliderContact.position.set(0, 0.45, 0);
      rheostatGroup.add(sliderContact);
      simGroup.add(rheostatGroup);

      // 4. 小灯泡与暖光点光源
      const bulbGroup = new THREE.Group();
      bulbGroup.position.set(1.8, -0.4, 0.8);
      const bulbGlass = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 20), glassMat);
      bulbGlass.position.y = 0.35;
      bulbGroup.add(bulbGlass);
      const bulbBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 16), metalMat);
      bulbGroup.add(bulbBase);
      const bulbLight = new THREE.PointLight(0xfef08a, 0, 4);
      bulbLight.position.y = 0.4;
      bulbGroup.add(bulbLight);
      simGroup.add(bulbGroup);

      // 5. 电流表与电压表指针
      const ammeterGroup = new THREE.Group();
      ammeterGroup.position.set(-1.8, -0.4, 0.8);
      const aDial = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.5), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      ammeterGroup.add(aDial);
      const aNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.35, 0.02), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      aNeedle.position.set(0, 0.1, 0.26);
      ammeterGroup.add(aNeedle);
      simGroup.add(ammeterGroup);

      currentUpdate = () => {
        // 开关合上/断开动作
        switchBlade.rotation.z = circuitClosed ? 0 : -0.65;

        // 滑片在变阻器上的 X 位置 (-1.0 ~ 1.0)
        const sliderX = -1.0 + (rheostatR / 20.0) * 2.0;
        sliderContact.position.x = sliderX;

        if (circuitClosed) {
          const totalR = 5.0 + rheostatR; // 灯泡电阻 5Ω + 滑阻
          const currentI = 3.0 / totalR; // 电流 I = U/R
          bulbLight.intensity = Math.pow(currentI / 0.6, 1.8) * 2.5;

          // 电流表指针偏转角 (-0.6 ~ 0.6 rad)
          aNeedle.rotation.z = -0.55 + (currentI / 0.6) * 1.1;
        } else {
          bulbLight.intensity = 0;
          aNeedle.rotation.z = -0.55; // 归零
        }
      };
    }

    // ==========================================
    // 仿真 3: 杠杆平衡条件 (PhET Balancing Act)
    // ==========================================
    else if (currentSim === 'mechanics_lever') {
      camera.position.set(0, 2.0, 6.5);
      controls.target.set(0, 0, 0);

      // 三角形支架与底座
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.15, 1.6), metalMat);
      base.position.y = -1.2;
      simGroup.add(base);

      const fulcrum = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.4, 4), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 }));
      fulcrum.position.y = -0.5;
      simGroup.add(fulcrum);

      // 杠杆横梁 (带等分格刻度槽)
      const leverGroup = new THREE.Group();
      leverGroup.position.set(0, 0.2, 0);

      const beam = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.15, 0.2), woodMat);
      leverGroup.add(beam);

      // 8 个等距刻槽线 (-4, -3, -2, -1, 1, 2, 3, 4)
      const slotMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
      for (let i = -4; i <= 4; i++) {
        if (i === 0) continue;
        const slot = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.22), slotMat);
        slot.position.set(i * 0.7, 0, 0);
        leverGroup.add(slot);
      }

      // 左右两侧悬挂槽码组
      const leftWeightGroup = new THREE.Group();
      const rightWeightGroup = new THREE.Group();
      leverGroup.add(leftWeightGroup);
      leverGroup.add(rightWeightGroup);

      simGroup.add(leverGroup);

      currentUpdate = () => {
        // 重构左侧悬挂槽码
        leftWeightGroup.clear();
        leftWeightGroup.position.set(-leverLeftL * 0.7, 0, 0);
        for (let m = 0; m < leverLeftM; m++) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16), metalMat);
          w.position.y = -0.2 - m * 0.14;
          leftWeightGroup.add(w);
        }

        // 重构右侧悬挂槽码
        rightWeightGroup.clear();
        rightWeightGroup.position.set(leverRightL * 0.7, 0, 0);
        for (let m = 0; m < leverRightM; m++) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16), metalMat);
          w.position.y = -0.2 - m * 0.14;
          rightWeightGroup.add(w);
        }

        // 计算力矩差: tau = F1*L1 - F2*L2
        const torqueLeft = leverLeftL * leverLeftM;
        const torqueRight = leverRightL * leverRightM;
        const deltaTorque = torqueRight - torqueLeft;

        // 杠杆旋转角度 (平衡时为 0)
        const targetAngle = Math.max(-0.25, Math.min(0.25, -deltaTorque * 0.05));
        leverGroup.rotation.z += (targetAngle - leverGroup.rotation.z) * 0.1;
      };
    }

    // ==========================================
    // 仿真 4: 弹簧测力计与胡克定律 (Masses & Springs)
    // ==========================================
    else if (currentSim === 'hooke_spring') {
      camera.position.set(0, 1.2, 5.5);
      controls.target.set(0, 0, 0);

      // 支架横梁与标尺
      const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.5, 16), metalMat);
      standPost.position.set(-1.8, 0.4, 0);
      simGroup.add(standPost);
      const standArm = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 0.1), metalMat);
      standArm.position.set(-0.9, 2.5, 0);
      simGroup.add(standArm);

      // 毫米刻度标尺
      const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.0, 0.04), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      ruler.position.set(1.0, 0.4, 0);
      simGroup.add(ruler);
      // 标尺刻度
      const rLineMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
      for (let y = -1.5; y <= 2.2; y += 0.25) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.02, 0.02), rLineMat);
        line.position.set(0.9, y, 0.03);
        simGroup.add(line);
      }

      // 螺旋弹簧动态组
      const springGroup = new THREE.Group();
      springGroup.position.set(0, 2.4, 0);
      simGroup.add(springGroup);

      // 弹簧下端挂钩与指针
      const hookGroup = new THREE.Group();
      const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 0.03), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      pointer.position.x = 0.4;
      hookGroup.add(pointer);
      const weightMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.45, 16), metalMat);
      weightMesh.position.y = -0.35;
      hookGroup.add(weightMesh);
      springGroup.add(hookGroup);

      currentUpdate = (time) => {
        // 胡克定律伸长量: DeltaX = F/k = (m*g)/k
        const extension = (springMassG / 200.0) * 1.8; // 200g 伸长 1.8 单元
        hookGroup.position.y = -0.5 - extension;

        // 重新构建螺旋弹簧环
        springGroup.children
          .filter((c) => c !== hookGroup)
          .forEach((c) => springGroup.remove(c));

        const numCoils = 14;
        const coilSpacing = (0.5 + extension) / numCoils;
        for (let i = 0; i < numCoils; i++) {
          const coil = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 16), metalMat);
          coil.rotation.x = Math.PI / 2;
          coil.position.y = -i * coilSpacing;
          springGroup.add(coil);
        }
      };
    }

    // ==========================================
    // 仿真 5: 斜面阻力与牛顿第一定律 (Forces & Motion: Ramp)
    // ==========================================
    else if (currentSim === 'incline_galileo') {
      camera.position.set(0, 2.2, 7.0);
      controls.target.set(0, 0, 0);

      // 斜面滑轨
      const rampGeo = new THREE.BoxGeometry(2.8, 0.1, 0.8);
      const ramp = new THREE.Mesh(rampGeo, woodMat);
      ramp.position.set(-2.2, 0.4, 0);
      ramp.rotation.z = -0.45; // 倾角
      simGroup.add(ramp);

      // 水平表面板 (颜色随表面类型变换: 毛巾暗绿、棉布浅灰、木板光滑浅褐)
      const surfaceColors = {
        towel: 0x059669,
        cloth: 0x94a3b8,
        wood: 0xe5c287,
      };
      const floorMat = new THREE.MeshStandardMaterial({ color: surfaceColors[surfaceType], roughness: 0.8 });
      const floor = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.1, 0.8), floorMat);
      floor.position.set(1.8, -0.25, 0);
      simGroup.add(floor);

      // 小车实体
      const cart = new THREE.Group();
      const cartBody = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.45), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
      cart.add(cartBody);
      [-0.2, 0.2].forEach((cx) => {
        [-0.25, 0.25].forEach((cz) => {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16), metalMat);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(cx, -0.1, cz);
          cart.add(wheel);
        });
      });
      simGroup.add(cart);

      currentUpdate = (_, delta) => {
        if (cartState.running) {
          // 阻力系数: 毛巾最大 -> 棉布次之 -> 木板最小
          const mu = surfaceType === 'towel' ? 0.45 : surfaceType === 'cloth' ? 0.22 : 0.09;
          const maxDist = 3.6 / (mu * 3.5);

          setCartState((prev) => {
            if (prev.progress >= 1.0) return { ...prev, running: false };
            const nextProgress = Math.min(1.0, prev.progress + delta * 0.8);
            const currentDist = nextProgress * maxDist;

            // 小车位置变换: 先下斜面再沿水平面滑行
            if (nextProgress < 0.35) {
              const rampP = nextProgress / 0.35;
              cart.position.set(-3.2 + rampP * 2.2, 1.0 - rampP * 1.15, 0);
              cart.rotation.z = -0.45;
            } else {
              const floorP = (nextProgress - 0.35) / 0.65;
              cart.position.set(-1.0 + floorP * currentDist, -0.12, 0);
              cart.rotation.z = 0;
            }

            return { ...prev, progress: nextProgress, dist: currentDist };
          });
        }
      };
    }

    // ==========================================
    // 仿真 6: U形管液体压强计 (Under Pressure)
    // ==========================================
    else if (currentSim === 'fluid_pressure') {
      camera.position.set(0, 1.8, 6.2);
      controls.target.set(0, 0, 0);

      // 透明水槽大烧杯
      const beaker = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 2.6, 24, 1, true), glassMat);
      beaker.position.set(-1.8, 0, 0);
      simGroup.add(beaker);
      // 内部液体
      const liquidColor = liquidType === 'water' ? 0x38bdf8 : 0x0284c7;
      const liquidMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, 2.2, 24), new THREE.MeshStandardMaterial({ color: liquidColor, transparent: true, opacity: 0.55 }));
      liquidMesh.position.set(-1.8, -0.2, 0);
      simGroup.add(liquidMesh);

      // 金属探头与橡皮膜
      const probeGroup = new THREE.Group();
      const probeDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 16), metalMat);
      probeGroup.add(probeDisk);
      const probeRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 12), metalMat);
      probeRod.position.y = 1.2;
      probeGroup.add(probeRod);
      simGroup.add(probeGroup);

      // U形管装置
      const utubeGroup = new THREE.Group();
      utubeGroup.position.set(1.8, 0, 0);
      // U形底座
      const utubeBoard = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.2, 0.15), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      utubeGroup.add(utubeBoard);
      // U形玻璃管左右两侧
      const tubeL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 12), glassMat);
      tubeL.position.set(-0.35, 0, 0.12);
      utubeGroup.add(tubeL);
      const tubeR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 12), glassMat);
      tubeR.position.set(0.35, 0, 0.12);
      utubeGroup.add(tubeR);

      // U形管内部红墨水液柱 (左右液面高度差)
      const redLiquidMat = new THREE.MeshStandardMaterial({ color: 0xdc2626 });
      const leftCol = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.2, 12), redLiquidMat);
      leftCol.position.set(-0.35, -0.2, 0.12);
      utubeGroup.add(leftCol);
      const rightCol = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.2, 12), redLiquidMat);
      rightCol.position.set(0.35, -0.2, 0.12);
      utubeGroup.add(rightCol);

      simGroup.add(utubeGroup);

      currentUpdate = () => {
        // 探头下沉深度 (h = 0~15cm -> Y: 0.6 ~ -1.1)
        const depthY = 0.6 - (probeDepth / 15.0) * 1.7;
        probeGroup.position.set(-1.8, depthY, 0);
        probeGroup.rotation.z = (probeAngle / 180) * Math.PI;

        // 液体压强差 p = rho * g * h
        const rho = liquidType === 'water' ? 1.0 : 1.2;
        const deltaH = (probeDepth / 15.0) * 0.9 * rho;

        leftCol.position.y = -0.2 - deltaH / 2;
        leftCol.scale.y = 1.0 - deltaH * 0.4;

        rightCol.position.y = -0.2 + deltaH / 2;
        rightCol.scale.y = 1.0 + deltaH * 0.4;
      };
    }

    // ==========================================
    // 仿真 7: 磁场小磁针阵列 (Magnet & Compass)
    // ==========================================
    else if (currentSim === 'magnet_induction') {
      camera.position.set(0, 3.8, 5.2);
      controls.target.set(0, 0, 0);

      // 条形永磁体 (红 N 极, 蓝 S 极)
      const magnet = new THREE.Group();
      const nPole = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.35, 0.5), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
      nPole.position.x = 0.5;
      magnet.add(nPole);
      const sPole = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.35, 0.5), new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
      sPole.position.x = -0.5;
      magnet.add(sPole);
      simGroup.add(magnet);

      // 周围 16 个小罗盘磁针阵列 (4 x 4)
      const compassArray: THREE.Group[] = [];
      for (let ix = -3; ix <= 3; ix += 2) {
        for (let iz = -2; iz <= 2; iz += 1.3) {
          if (Math.abs(ix) <= 1 && Math.abs(iz) <= 0.8) continue; // 避开中间磁铁
          const needleGroup = new THREE.Group();
          needleGroup.position.set(ix, 0, iz);

          const arrowN = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
          arrowN.rotation.x = Math.PI / 2;
          arrowN.position.z = 0.15;
          needleGroup.add(arrowN);

          const arrowS = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 8), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
          arrowS.rotation.x = -Math.PI / 2;
          arrowS.position.z = -0.15;
          needleGroup.add(arrowS);

          simGroup.add(needleGroup);
          compassArray.push(needleGroup);
        }
      }

      currentUpdate = () => {
        magnet.position.x = magnetPosX;

        // 根据条形磁偶极子公式计算每个小磁针处的磁场方向并旋转
        compassArray.forEach((c) => {
          const dx = c.position.x - magnetPosX;
          const dz = c.position.z;
          // 磁偶极子简化矢量夹角
          const angle = Math.atan2(dz, dx * 0.5);
          c.rotation.y = -angle;
        });
      };
    }

    // ==========================================
    // 仿真 8: 水沸腾水浴加热 (States of Matter)
    // ==========================================
    else if (currentSim === 'thermal_boiling') {
      camera.position.set(0, 1.8, 6.0);
      controls.target.set(0, 0, 0);

      // 铁架台与石棉网
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.0, 12), metalMat);
      stand.position.set(-1.4, 0.4, 0);
      simGroup.add(stand);

      const gauze = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.04, 1.8), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 }));
      gauze.position.set(0, 0.2, 0);
      simGroup.add(gauze);

      // 水浴烧杯
      const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.5, 24, 1, true), glassMat);
      beaker.position.set(0, 0.98, 0);
      simGroup.add(beaker);

      // 水体
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.95, 24), new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 }));
      water.position.set(0, 0.72, 0);
      simGroup.add(water);

      // 底部酒精灯与火焰
      const burner = new THREE.Mesh(new THREE.SphereGeometry(0.65, 16, 16), new THREE.MeshStandardMaterial({ color: 0xfef08a, transparent: true, opacity: 0.8 }));
      burner.position.set(0, -0.65, 0);
      burner.scale.set(1, 0.7, 1);
      simGroup.add(burner);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.5, 16), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
      flame.position.set(0, -0.15, 0);
      simGroup.add(flame);

      // 液体温度计
      const thermometer = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 12), glassMat);
      thermometer.position.set(0.2, 1.2, 0);
      simGroup.add(thermometer);
      const thermoLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 12), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      thermoLiquid.position.set(0.2, 0.65, 0);
      simGroup.add(thermoLiquid);

      // 沸腾气泡组 (多颗小气泡向上冒出)
      const bubbles: THREE.Mesh[] = [];
      const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 });
      for (let b = 0; b < 10; b++) {
        const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.05 + Math.random() * 0.04, 8, 8), bubbleMat);
        bubble.position.set((Math.random() - 0.5) * 0.6, 0.35 + Math.random() * 0.6, (Math.random() - 0.5) * 0.6);
        simGroup.add(bubble);
        bubbles.push(bubble);
      }

      currentUpdate = (time, delta) => {
        flame.visible = isHeating;
        if (isHeating) {
          flame.scale.set(1 + Math.sin(time * 12) * 0.1, 1 + Math.cos(time * 16) * 0.15, 1);

          // 升温逻辑: 最大达到 100℃ 不变 (沸腾)
          setWaterTemp((prev) => {
            if (prev >= 100) return 100;
            return Math.min(100, prev + delta * 4.5);
          });
        }

        // 温度计红柱根据水温上升
        const tempRatio = (waterTemp - 20) / 80;
        thermoLiquid.scale.y = 0.3 + tempRatio * 1.2;

        // 水沸腾时剧烈产生冒出气泡
        const isBoiling = waterTemp >= 99.5;
        bubbles.forEach((bubble) => {
          bubble.visible = isBoiling;
          if (isBoiling) {
            bubble.position.y += delta * 1.2;
            if (bubble.position.y > 1.2) {
              bubble.position.y = 0.35;
              bubble.position.x = (Math.random() - 0.5) * 0.6;
              bubble.position.z = (Math.random() - 0.5) * 0.6;
            }
          }
        });
      };
    }

    updateLoopRef.current = currentUpdate;

    // 8. 实时时钟循环 (仅驱动实验内部物理动力学，视角静止)
    const clock = new THREE.Clock();
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      if (updateLoopRef.current) {
        updateLoopRef.current(time, delta);
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      controls.dispose();
      renderer.dispose();
      simGroup.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry?.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material?.dispose();
          }
        }
      });
      scene.remove(simGroup);
    };
  }, [currentSim, surfaceType, liquidType, isHeating]);

  // 复位视角
  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(4.5, 3.2, 5.8);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const allSimKeys = Object.keys(PHET_SIM_CATALOG) as PhetSimType[];

  return (
    <div
      className={`relative w-full h-full flex flex-col bg-white text-slate-900 rounded-2xl border-2 border-slate-300 shadow-2xl overflow-hidden select-none ${
        isModal ? 'max-h-[94vh]' : ''
      }`}
    >
      {/* 顶部纯白标题与快捷切换条 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-3 border-b border-slate-200 bg-slate-50 gap-3 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-500/20">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                {meta.name}
              </h3>
              <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full border border-blue-200">
                PhET 3D 动力学仿真
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">
              {meta.pepChapter} · {meta.coreLaw}
            </p>
          </div>
        </div>

        {/* 视角控制按钮 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetCamera}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-black font-bold text-xs transition-colors cursor-pointer shadow-xs"
            title="复位到最佳观察视角"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>视角复位</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-slate-300 hover:border-rose-500 text-slate-500 hover:text-rose-600 transition-colors cursor-pointer shadow-xs ml-1"
              title="关闭仿真"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 8 个经典 PhET 物理实验快捷切换卡条 */}
      <div className="bg-white border-b border-slate-200 px-5 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none z-10">
        {allSimKeys.map((simKey) => {
          const item = PHET_SIM_CATALOG[simKey];
          const isAct = currentSim === simKey;
          return (
            <button
              key={simKey}
              onClick={() => setCurrentSim(simKey)}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer border ${
                isAct
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
              }`}
            >
              {item.name.split('（')[0]}
            </button>
          );
        })}
      </div>

      {/* 3D 仿真渲染主视窗 (纯白高光，固定视角，无晕眩自转) */}
      <div className="flex-1 relative min-h-[380px] w-full bg-white">
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing block" />

        {/* 视窗左下角操作提示 */}
        <div className="absolute bottom-4 left-5 flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white/95 px-3.5 py-1.5 rounded-xl border border-slate-300 shadow-sm pointer-events-none backdrop-blur-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <span>视角稳定停驻 · 内部物理部件平滑运转 · 支持鼠标手动多角度观察</span>
        </div>
      </div>

      {/* 底部交互控制控制台 (随实验类型动态切换) */}
      <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 space-y-3 z-10">
        {/* 1. 光学交互控制 */}
        {currentSim === 'optics_convex_lens' && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-600" />
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  调节蜡烛物距 u (焦距 f = 10 cm)：
                </span>
                <span className="text-sm font-mono font-extrabold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                  u = {objectU} cm
                </span>
              </div>
              <div className="text-xs font-bold text-slate-600">
                {objectU > 20 && '【u > 2f】倒立、缩小实像（照相机原理）'}
                {objectU === 20 && '【u = 2f】倒立、等大实像（测焦距基准）'}
                {objectU < 20 && objectU > 10 && '【2f > u > f】倒立、放大实像（投影仪/幻灯机原理）'}
                {objectU <= 10 && '【u < f】正立、放大虚像（放大镜原理，光屏无法承接）'}
              </div>
            </div>
            <input
              type="range"
              min={6}
              max={40}
              step={1}
              value={objectU}
              onChange={(e) => setObjectU(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
          </div>
        )}

        {/* 2. 电路交互控制 */}
        {currentSim === 'circuit_ohm_law' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCircuitClosed(!circuitClosed)}
                  className={`px-3.5 py-1.5 rounded-xl font-bold text-xs cursor-pointer border transition-colors ${
                    circuitClosed
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-100 text-rose-700 border-rose-300'
                  }`}
                >
                  {circuitClosed ? '刀闸开关：已闭合通电' : '刀闸开关：已断开'}
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">滑动变阻器阻值 Rx：</span>
                  <span className="text-xs font-mono font-extrabold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                    {rheostatR} Ω
                  </span>
                </div>
              </div>

              {/* 实时物理示数 */}
              <div className="flex items-center gap-3 text-xs font-mono font-bold bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                <span>电源 U: 3.0V</span>
                <span className="text-blue-700">
                  电流 I: {circuitClosed ? (3.0 / (5.0 + rheostatR)).toFixed(2) : '0.00'} A
                </span>
                <span className="text-emerald-700">
                  灯泡功率 P: {circuitClosed ? ((Math.pow(3.0 / (5.0 + rheostatR), 2) * 5.0)).toFixed(2) : '0.00'} W
                </span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              step={1}
              value={rheostatR}
              onChange={(e) => setRheostatR(Number(e.target.value))}
              disabled={!circuitClosed}
              className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
          </div>
        )}

        {/* 3. 杠杆交互控制 */}
        {currentSim === 'mechanics_lever' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>左臂动力：{leverLeftM} 个槽码 × {leverLeftL} 格</span>
                <span className="text-blue-700 font-mono">力矩 = {leverLeftM * leverLeftL}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">格数:</span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={leverLeftL}
                  onChange={(e) => setLeverLeftL(Number(e.target.value))}
                  className="flex-1 accent-blue-600 h-1.5 bg-slate-200 rounded"
                />
                <span className="text-xs text-slate-500">数量:</span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={leverLeftM}
                  onChange={(e) => setLeverLeftM(Number(e.target.value))}
                  className="w-20 accent-blue-600 h-1.5 bg-slate-200 rounded"
                />
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>右臂阻力：{leverRightM} 个槽码 × {leverRightL} 格</span>
                <span className="text-emerald-700 font-mono">力矩 = {leverRightM * leverRightL}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">格数:</span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={leverRightL}
                  onChange={(e) => setLeverRightL(Number(e.target.value))}
                  className="flex-1 accent-emerald-600 h-1.5 bg-slate-200 rounded"
                />
                <span className="text-xs text-slate-500">数量:</span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={leverRightM}
                  onChange={(e) => setLeverRightM(Number(e.target.value))}
                  className="w-20 accent-emerald-600 h-1.5 bg-slate-200 rounded"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. 弹簧测力计交互控制 */}
        {currentSim === 'hooke_spring' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-slate-800">选择悬挂砝码规格：</span>
              {[50, 100, 150, 200].map((m) => (
                <button
                  key={m}
                  onClick={() => setSpringMassG(m)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    springMassG === m
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-500'
                  }`}
                >
                  {m} g ({((m / 1000) * 9.8).toFixed(1)} N)
                </button>
              ))}
            </div>

            <div className="text-xs font-mono font-bold text-blue-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              伸长量 Δx = {((springMassG / 200) * 4.5).toFixed(1)} cm · 劲度系数 k = 25 N/m
            </div>
          </div>
        )}

        {/* 5. 斜面阻力交互控制 */}
        {currentSim === 'incline_galileo' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-slate-800">水平面材料：</span>
              {(['towel', 'cloth', 'wood'] as const).map((matKey) => {
                const label = matKey === 'towel' ? '毛巾(阻力大)' : matKey === 'cloth' ? '棉布(阻力中)' : '木板(阻力小)';
                return (
                  <button
                    key={matKey}
                    onClick={() => {
                      setSurfaceType(matKey);
                      setCartState({ running: false, progress: 0, dist: 0 });
                    }}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      surfaceType === matKey
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCartState({ running: true, progress: 0, dist: 0 })}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 cursor-pointer shadow-xs"
              >
                <Play className="w-3.5 h-3.5" />
                <span>从同一高度释放小车</span>
              </button>

              <span className="text-xs font-mono font-bold text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                滑行距离: {cartState.dist.toFixed(2)} m
              </span>
            </div>
          </div>
        )}

        {/* 6. 压强计交互控制 */}
        {currentSim === 'fluid_pressure' && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-slate-800">被测液体：</span>
                <button
                  onClick={() => setLiquidType('water')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer border ${
                    liquidType === 'water' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  清水 (ρ = 1.0 g/cm³)
                </button>
                <button
                  onClick={() => setLiquidType('brine')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer border ${
                    liquidType === 'brine' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  浓盐水 (ρ = 1.2 g/cm³)
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono font-bold text-blue-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                <span>深度 h: {probeDepth} cm</span>
                <span>U形管高度差 Δh: {((probeDepth * (liquidType === 'water' ? 1.0 : 1.2))).toFixed(1)} cm</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-600">浸入深度:</span>
              <input
                type="range"
                min={1}
                max={15}
                value={probeDepth}
                onChange={(e) => setProbeDepth(Number(e.target.value))}
                className="flex-1 accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-bold text-slate-600">探头朝向:</span>
              <input
                type="range"
                min={0}
                max={360}
                step={45}
                value={probeAngle}
                onChange={(e) => setProbeAngle(Number(e.target.value))}
                className="w-32 accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-slate-700">{probeAngle}°</span>
            </div>
          </div>
        )}

        {/* 7. 磁感应交互控制 */}
        {currentSim === 'magnet_induction' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>左右拖动永磁体位置：</span>
              <span className="text-blue-700 font-mono">X = {magnetPosX.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-2.5}
              max={2.5}
              step={0.1}
              value={magnetPosX}
              onChange={(e) => setMagnetPosX(Number(e.target.value))}
              className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>
        )}

        {/* 8. 水沸腾交互控制 */}
        {currentSim === 'thermal_boiling' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setIsHeating(!isHeating)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                isHeating
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : 'bg-slate-200 text-slate-700 border-slate-300'
              }`}
            >
              {isHeating ? '酒精灯正在加热 (外焰)' : '酒精灯已熄灭'}
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-700">温度计示数：</span>
              <span className="text-base font-mono font-extrabold text-rose-600 bg-rose-50 px-3 py-0.5 rounded-lg border border-rose-200">
                {waterTemp.toFixed(1)} ℃
              </span>
              {waterTemp >= 99.5 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-200">
                  水已达到沸点，剧烈沸腾！
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
