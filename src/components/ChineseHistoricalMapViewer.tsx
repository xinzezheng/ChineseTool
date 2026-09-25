import React, { useState, useRef, useEffect } from 'react';
import { HistoricalMapEntry } from '../data/historicalMapsData';
import {
  MapPin,
  Compass,
  ShieldCheck,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  Info,
  Minimize2,
  Maximize2,
} from 'lucide-react';

interface ChineseHistoricalMapViewerProps {
  entry: HistoricalMapEntry;
  zoomLevel?: number;
  isFullScreen?: boolean;
  onExitFullScreen?: () => void;
}

interface ImageChineseBadge {
  id: string;
  cn: string;
  subCn?: string;
  xPct: number; // 0 - 100%
  yPct: number; // 0 - 100%
  type: 'capital' | 'red_box_focus' | 'province' | 'water' | 'scale' | 'frontier';
  note?: string;
}

// 图一（中华人民共和国标准地图）红框圈注文字纯中文规范替换表
// 严格根据用户在图一圈注的红框位置精确定位覆盖
const MODERN_CHINA_RED_BOX_LABELS: ImageChineseBadge[] = [
  // 1. 北方：北京红框 (首都带红星)
  {
    id: 'rb-beijing',
    cn: '北京 ★',
    subCn: '首都 · 政治文化中心',
    xPct: 63.8,
    yPct: 37.0,
    type: 'capital',
    note: '全国政治、文化、国际交往与科技创新中心',
  },
  // 2. 西北：新疆红框
  {
    id: 'rb-xinjiang',
    cn: '新疆',
    subCn: '维吾尔自治区',
    xPct: 24.5,
    yPct: 34.0,
    type: 'red_box_focus',
    note: '祖国西北重要屏障，古丝绸之路枢纽',
  },
  // 3. 西北：乌鲁木齐红框 (Xoang)
  {
    id: 'rb-urumqi',
    cn: '乌鲁木齐',
    xPct: 31.0,
    yPct: 29.5,
    type: 'red_box_focus',
    note: '新疆维吾尔自治区首府，亚欧大陆桥中心城市',
  },
  // 4. 中部西南：四川 · 成都 (Sonhian)
  {
    id: 'rb-chengdu',
    cn: '四川 · 成都',
    xPct: 46.2,
    yPct: 63.8,
    type: 'red_box_focus',
    note: '天府之国，西南特大中心城市',
  },
  // 5. 中部西北：陕西 · 西安 (Gamao)
  {
    id: 'rb-xian',
    cn: '陕西 · 西安',
    xPct: 54.2,
    yPct: 55.5,
    type: 'red_box_focus',
    note: '十三朝古都长安所在地，丝绸之路起点',
  },
  // 6. 中原：河南 · 洛阳/郑州 (Hamen)
  {
    id: 'rb-henan',
    cn: '河南 · 洛阳/郑州',
    xPct: 60.8,
    yPct: 55.5,
    type: 'red_box_focus',
    note: '华夏文明中原腹地，黄河中下游核心',
  },
  // 7. 海域：黄海红框 (Yellow Sea)
  {
    id: 'rb-yellow-sea',
    cn: '黄海',
    xPct: 74.2,
    yPct: 53.0,
    type: 'water',
    note: '连云港与山东半岛以东陆架浅海',
  },
  // 8. 海域：东海红框 (East China Sea)
  {
    id: 'rb-east-sea',
    cn: '东海',
    xPct: 77.2,
    yPct: 65.5,
    type: 'water',
    note: '长江口南侧至台湾海峡北端海域',
  },
  // 9. 海域：南海红框 (South China Sea)
  {
    id: 'rb-south-sea',
    cn: '南海',
    subCn: '中国领海',
    xPct: 65.5,
    yPct: 91.5,
    type: 'water',
    note: '包含东沙、西沙、中沙、南沙群岛神圣海域',
  },
  // 10. 岛屿：海南岛红框 (Hainan Island)
  {
    id: 'rb-hainan',
    cn: '海南岛',
    xPct: 58.5,
    yPct: 92.0,
    type: 'red_box_focus',
    note: '祖国第二大宝岛，自由贸易港核心',
  },
  // 11. 左下角比例尺红框 (600 miles)
  {
    id: 'rb-scale',
    cn: '比例尺：千米 / 公里',
    xPct: 18.0,
    yPct: 96.5,
    type: 'scale',
    note: '国家标准地图测绘比例尺（千米）',
  },
  // 12. 右下角图注红框 (统治中心：北京)
  {
    id: 'rb-capital-note',
    cn: '首都：北京 ★',
    xPct: 76.5,
    yPct: 89.5,
    type: 'capital',
    note: '中华人民共和国中央人民政府所在地',
  },

  // 补充高频行政区标注（全中文覆盖）
  { id: 'add-xizang', cn: '西藏', xPct: 27.0, yPct: 58.5, type: 'province' },
  { id: 'add-neimeng', cn: '内蒙古', xPct: 62.0, yPct: 27.5, type: 'province' },
  { id: 'add-heilongjiang', cn: '黑龙江', xPct: 76.8, yPct: 19.0, type: 'province' },
  { id: 'add-guangdong', cn: '广东', xPct: 63.5, yPct: 80.5, type: 'province' },
  { id: 'add-taiwan', cn: '台湾岛', subCn: '台湾省', xPct: 74.2, yPct: 78.5, type: 'province' },
  { id: 'add-chongqing', cn: '重庆', xPct: 53.5, yPct: 66.5, type: 'province' },
  { id: 'add-bohai', cn: '渤海', xPct: 69.5, yPct: 41.5, type: 'water' },
];

// 各大朝代及帝国特定全中文重点标注（用于覆盖真实地图上的关键节点）
const HISTORICAL_PERIOD_BADGES: Record<string, ImageChineseBadge[]> = {
  // 清朝
  'cn-qing': [
    { id: 'qing-capital', cn: '京师（北京） ★', subCn: '全国政治中心', xPct: 66.0, yPct: 39.5, type: 'capital' },
    { id: 'qing-west', cn: '西跨葱岭', subCn: '巴尔喀什湖', xPct: 22.0, yPct: 46.0, type: 'frontier' },
    { id: 'qing-north', cn: '北接西伯利亚', subCn: '萨彦岭', xPct: 55.0, yPct: 18.0, type: 'frontier' },
    { id: 'qing-east', cn: '东北至外兴安岭', subCn: '库页岛', xPct: 84.0, yPct: 28.0, type: 'frontier' },
    { id: 'qing-south', cn: '南至南海诸岛', subCn: '曾母暗沙', xPct: 66.0, yPct: 88.0, type: 'frontier' },
    { id: 'qing-taiwan', cn: '台湾府', subCn: '隶福建省', xPct: 76.0, yPct: 78.0, type: 'province' },
    { id: 'qing-tibet', cn: '驻藏大臣辖区', subCn: '拉萨', xPct: 32.0, yPct: 62.0, type: 'province' },
  ],

  // 唐朝
  'cn-tang': [
    { id: 'tang-capital', cn: '长安 ★', subCn: '国际大都会', xPct: 53.0, yPct: 54.0, type: 'capital' },
    { id: 'tang-luoyang', cn: '东都洛阳', xPct: 60.0, yPct: 52.0, type: 'province' },
    { id: 'tang-west', cn: '安西都护府', subCn: '碎叶城/葱岭', xPct: 25.0, yPct: 42.0, type: 'frontier' },
    { id: 'tang-beiting', cn: '北庭都护府', xPct: 32.0, yPct: 32.0, type: 'frontier' },
    { id: 'tang-north', cn: '北逾大漠', subCn: '贝加尔湖', xPct: 52.0, yPct: 24.0, type: 'frontier' },
    { id: 'tang-east', cn: '东至大海', xPct: 78.0, yPct: 46.0, type: 'frontier' },
  ],

  // 秦朝
  'cn-qin': [
    { id: 'qin-capital', cn: '咸阳 ★', subCn: '秦国都城', xPct: 52.5, yPct: 52.5, type: 'capital' },
    { id: 'qin-west', cn: '西至陇西', subCn: '临洮', xPct: 42.0, yPct: 55.0, type: 'frontier' },
    { id: 'qin-east', cn: '东至东海', subCn: '朝鲜边界', xPct: 75.0, yPct: 52.0, type: 'frontier' },
    { id: 'qin-north', cn: '北抵长城', subCn: '辽东', xPct: 55.0, yPct: 36.0, type: 'frontier' },
    { id: 'qin-south', cn: '南达南海', subCn: '南海郡/象郡', xPct: 62.0, yPct: 80.0, type: 'frontier' },
  ],

  // 元朝
  'cn-yuan': [
    { id: 'yuan-capital', cn: '大都 ★', subCn: '中书省直辖', xPct: 64.0, yPct: 37.0, type: 'capital' },
    { id: 'yuan-lingbei', cn: '岭北行省', subCn: '和林', xPct: 52.0, yPct: 18.0, type: 'frontier' },
    { id: 'yuan-liaoyang', cn: '辽阳行省', xPct: 80.0, yPct: 28.0, type: 'frontier' },
    { id: 'yuan-tibet', cn: '宣政院辖地', subCn: '乌思藏', xPct: 28.0, yPct: 60.0, type: 'province' },
    { id: 'yuan-jiangzhe', cn: '江浙行省', xPct: 74.0, yPct: 64.0, type: 'province' },
  ],

  // 罗马帝国
  'world-roman': [
    { id: 'roman-capital', cn: '罗马城 ★', subCn: '帝国中枢', xPct: 48.0, yPct: 45.0, type: 'capital' },
    { id: 'roman-med', cn: '地中海', subCn: '“帝国内湖”', xPct: 52.0, yPct: 56.0, type: 'water' },
    { id: 'roman-west', cn: '西临大西洋', subCn: '不列颠行省', xPct: 22.0, yPct: 34.0, type: 'frontier' },
    { id: 'roman-east', cn: '东达幼发拉底河', xPct: 78.0, yPct: 52.0, type: 'frontier' },
    { id: 'roman-egypt', cn: '埃及行省', subCn: '亚历山大里亚', xPct: 65.0, yPct: 68.0, type: 'province' },
  ],

  // 亚历山大帝国
  'world-alexander': [
    { id: 'alex-capital', cn: '巴比伦 ★', subCn: '帝国首都', xPct: 58.0, yPct: 55.0, type: 'capital' },
    { id: 'alex-west', cn: '西起希腊马其顿', xPct: 28.0, yPct: 44.0, type: 'frontier' },
    { id: 'alex-east', cn: '东至印度河流域', xPct: 84.0, yPct: 58.0, type: 'frontier' },
    { id: 'alex-south', cn: '南达埃及', xPct: 38.0, yPct: 66.0, type: 'frontier' },
    { id: 'alex-north', cn: '北抵中亚', subCn: '药杀水', xPct: 72.0, yPct: 36.0, type: 'frontier' },
  ],

  // 阿拉伯帝国
  'world-arab': [
    { id: 'arab-capital', cn: '巴格达 ★', subCn: '帝国中心', xPct: 57.0, yPct: 46.0, type: 'capital' },
    { id: 'arab-mecca', cn: '麦加', subCn: '伊斯兰发源地', xPct: 54.0, yPct: 64.0, type: 'province' },
    { id: 'arab-west', cn: '西跨伊比利亚半岛', xPct: 18.0, yPct: 42.0, type: 'frontier' },
    { id: 'arab-east', cn: '东接印度河流域与中亚', xPct: 82.0, yPct: 48.0, type: 'frontier' },
  ],

  // 拜占庭帝国
  'world-byzantine': [
    { id: 'byz-capital', cn: '君士坦丁堡 ★', subCn: '拜占庭都城', xPct: 50.0, yPct: 42.0, type: 'capital' },
    { id: 'byz-rome', cn: '罗马城', xPct: 35.0, yPct: 44.0, type: 'province' },
    { id: 'byz-sea', cn: '黑海与地中海', xPct: 56.0, yPct: 38.0, type: 'water' },
  ],

  // 西罗马帝国
  'world-west-roman': [
    { id: 'wroman-capital', cn: '拉文纳 / 罗马 ★', subCn: '西罗马都城', xPct: 46.0, yPct: 42.0, type: 'capital', note: '西罗马帝国晚期政治中枢与元老院所在地' },
    { id: 'wroman-med', cn: '西地中海', subCn: '核心海域', xPct: 42.0, yPct: 56.0, type: 'water' },
    { id: 'wroman-gaul', cn: '高卢地区', subCn: '今法国', xPct: 32.0, yPct: 36.0, type: 'frontier', note: '日耳曼蛮族诸部侵入建立王国' },
    { id: 'wroman-spain', cn: '伊斯帕尼亚', subCn: '伊比利亚半岛', xPct: 22.0, yPct: 52.0, type: 'province', note: '西哥特人建立王国区域' },
    { id: 'wroman-africa', cn: '北非迦太基', subCn: '汪达尔王国', xPct: 44.0, yPct: 66.0, type: 'frontier', note: '汪达尔人侵占北非粮仓' },
  ],

  // 查理曼帝国（查理帝国）
  'world-charlemagne': [
    { id: 'charle-capital', cn: '亚琛 ★', subCn: '查理大帝宫廷', xPct: 48.0, yPct: 32.0, type: 'capital', note: '查理曼大帝帝国主宫殿与加洛林文艺复兴中心' },
    { id: 'charle-rome', cn: '罗马城 ★', subCn: '800年教皇加冕', xPct: 53.0, yPct: 56.0, type: 'capital', note: '公元800年教皇利奥三世为查理曼加冕为“罗马人的皇帝”' },
    { id: 'charle-west', cn: '西法兰克（西境）', subCn: '后演化为法兰西', xPct: 38.0, yPct: 44.0, type: 'frontier', note: '843年凡尔登条约三分帝国之西' },
    { id: 'charle-mid', cn: '中法兰克（中境）', subCn: '后演化为意大利', xPct: 50.0, yPct: 48.0, type: 'frontier', note: '洛泰尔继承之长条狭长领地' },
    { id: 'charle-east', cn: '东法兰克（东境）', subCn: '后演化为德意志', xPct: 58.0, yPct: 34.0, type: 'frontier', note: '日耳曼人路易所分得之东部疆土' },
    { id: 'charle-pyrenees', cn: '比利牛斯山（西班牙边区）', xPct: 34.0, yPct: 58.0, type: 'frontier', note: '抵御阿拉伯后倭马亚王朝的前哨' },
  ],

  // 奥斯曼帝国
  'world-ottoman': [
    { id: 'ottoman-capital', cn: '伊斯坦布尔 ★', subCn: '原君士坦丁堡', xPct: 52.0, yPct: 44.0, type: 'capital', note: '1453年苏丹穆罕默德二世攻陷改名并定都' },
    { id: 'ottoman-balkan', cn: '巴尔干半岛', subCn: '欧洲疆界', xPct: 44.0, yPct: 38.0, type: 'frontier', note: '控制东南欧，兵锋直抵维也纳城下' },
    { id: 'ottoman-anatolia', cn: '小亚细亚腹地', subCn: '安纳托利亚', xPct: 58.0, yPct: 46.0, type: 'province', note: '奥斯曼土耳其人起源发祥与核心根据地' },
    { id: 'ottoman-egypt', cn: '埃及行省（开罗）', subCn: '非洲要塞', xPct: 54.0, yPct: 68.0, type: 'province', note: '控制红海、苏伊士陆桥与尼罗河富庶产区' },
    { id: 'ottoman-meso', cn: '美索不达米亚（巴格达）', subCn: '亚洲东界', xPct: 68.0, yPct: 55.0, type: 'frontier', note: '扼守两河流域与波斯湾商路咽喉' },
    { id: 'ottoman-med', cn: '东地中海与黑海', subCn: '帝国制海权', xPct: 49.0, yPct: 52.0, type: 'water', note: '掌控欧亚传统陆上海上商路，促使西欧开辟新航路' },
  ],

  // 波斯帝国
  'world-persian': [
    { id: 'persia-capital', cn: '苏萨 / 波斯波利斯 ★', subCn: '帝国都城', xPct: 58.0, yPct: 56.0, type: 'capital' },
    { id: 'persia-west', cn: '西起小亚细亚与埃及', xPct: 26.0, yPct: 48.0, type: 'frontier' },
    { id: 'persia-east', cn: '东达印度河', xPct: 82.0, yPct: 56.0, type: 'frontier' },
  ],

  // 夏商周
  'cn-xia-shang-zhou': [
    { id: 'xsz-capital', cn: '镐京 / 洛邑 ★', subCn: '宗周与成周', xPct: 54.0, yPct: 53.0, type: 'capital' },
    { id: 'xsz-yin', cn: '殷墟', subCn: '商朝晚期都城', xPct: 62.0, yPct: 48.0, type: 'province' },
    { id: 'xsz-lu', cn: '鲁国（曲阜）', xPct: 68.0, yPct: 50.0, type: 'province' },
    { id: 'xsz-qi', cn: '齐国（临淄）', xPct: 70.0, yPct: 46.0, type: 'province' },
    { id: 'xsz-chu', cn: '楚国（郢都）', xPct: 56.0, yPct: 64.0, type: 'province' },
    { id: 'xsz-yan', cn: '燕国（蓟城）', xPct: 66.0, yPct: 38.0, type: 'province' },
  ],
};

export const ChineseHistoricalMapViewer: React.FC<ChineseHistoricalMapViewerProps> = ({
  entry,
  zoomLevel: parentZoom = 1,
  isFullScreen = false,
  onExitFullScreen,
}) => {
  // 是否开启全中文覆盖标注（默认开启，彻底替换图一中的英文与红框字样）
  const [showChineseOverlay, setShowChineseOverlay] = useState(true);

  // 本地内部缩放与拖拽偏移
  const [localZoom, setLocalZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 选中的地点详情
  const [activeBadge, setActiveBadge] = useState<ImageChineseBadge | null>(null);

  // 综合缩放倍数（严格限制在 80% ~ 1500% 即 0.8 到 15.0 之间）
  const rawZoom = (parentZoom || 1) * localZoom;
  const totalZoom = Math.min(15.0, Math.max(0.8, rawZoom));

  // 动态计算悬浮地名徽标的缩放系数：
  // 随着地图放大至 1500%，地标徽标自适应微调尺寸，确保地标始终清晰、精准定位在地理坐标上且不遮挡大面积地图
  const badgeScale = Math.max(0.2, Math.min(1.2, 1 / Math.pow(totalZoom, 0.65)));

  // 识别当前对应的标准版图 Key
  const isModern = entry.id === 'cn-prc' || entry.id === 'cn-modern' || entry.era.includes('现代');
  let currentKey = 'cn-modern';
  if (entry.id.includes('qing')) currentKey = 'cn-qing';
  else if (entry.id.includes('tang')) currentKey = 'cn-tang';
  else if (entry.id.includes('yuan')) currentKey = 'cn-yuan';
  else if (entry.id.includes('qin')) currentKey = 'cn-qin';
  else if (entry.id.includes('ming')) currentKey = 'cn-ming';
  else if (entry.id.includes('xia') || entry.id.includes('shang') || entry.id.includes('zhou')) currentKey = 'cn-xia-shang-zhou';
  else if (entry.id.includes('west-roman')) currentKey = 'world-west-roman';
  else if (entry.id.includes('charlemagne')) currentKey = 'world-charlemagne';
  else if (entry.id.includes('ottoman')) currentKey = 'world-ottoman';
  else if (entry.id.includes('roman') || entry.id.includes('rome')) currentKey = 'world-roman';
  else if (entry.id.includes('alexander')) currentKey = 'world-alexander';
  else if (entry.id.includes('arab')) currentKey = 'world-arab';
  else if (entry.id.includes('byzantine')) currentKey = 'world-byzantine';
  else if (entry.id.includes('persian')) currentKey = 'world-persian';
  else if (isModern) currentKey = 'cn-modern';

  // 选定纯中文标签集
  const currentBadges = isModern
    ? MODERN_CHINA_RED_BOX_LABELS
    : HISTORICAL_PERIOD_BADGES[currentKey] || MODERN_CHINA_RED_BOX_LABELS;

  // 滚轮缩放监听（严格以鼠标光标为中心进行平滑缩放，无偏移漂移，支持 80% ~ 1500% 范围，阻止页面滚动）
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const rect = el.getBoundingClientRect();
      // 计算鼠标相对于容器中心的坐标
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseRelX = e.clientX - rect.left - centerX;
      const mouseRelY = e.clientY - rect.top - centerY;

      const pZoom = parentZoom || 1;
      const factor = e.deltaY < 0 ? 1.15 : 0.87;

      setLocalZoom((prevLocalZoom) => {
        const oldTotalZoom = Math.min(15.0, Math.max(0.8, pZoom * prevLocalZoom));
        const rawNewLocalZoom = prevLocalZoom * factor;
        const newTotalZoom = Math.min(15.0, Math.max(0.8, pZoom * rawNewLocalZoom));
        const actualFactor = newTotalZoom / oldTotalZoom;

        // 精确光标锚定：根据放大比例同步调整 panOffset，确保鼠标指针下的地理坐标像素点保持绝对静止
        setOffset((prevOffset) => ({
          x: prevOffset.x * actualFactor + mouseRelX * (1 - actualFactor),
          y: prevOffset.y * actualFactor + mouseRelY * (1 - actualFactor),
        }));

        return newTotalZoom / pZoom;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [parentZoom]);

  // 拖拽平移逻辑
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // 放大按钮处理（上限 1500%）
  const handleZoomIn = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLocalZoom((prev) => {
      const next = prev * 1.25;
      return Math.min(15.0 / (parentZoom || 1), next);
    });
  };

  // 缩小按钮处理（下限 80%）
  const handleZoomOut = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLocalZoom((prev) => {
      const next = prev * 0.8;
      return Math.max(0.8 / (parentZoom || 1), next);
    });
  };

  // 重置位置与比例（100%）
  const handleReset = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLocalZoom(1 / (parentZoom || 1));
    setOffset({ x: 0, y: 0 });
    setActiveBadge(null);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full bg-[#181512] overflow-hidden flex flex-col items-center justify-center select-none ${
        isFullScreen ? 'min-h-screen' : 'min-h-[420px] sm:min-h-[500px] rounded-xl'
      }`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      {/* 顶部纯中文信息条 */}
      <div className="absolute top-3 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="bg-[#FAF6EE]/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-[#D5C7B2] shadow-sm flex items-center gap-2 pointer-events-auto">
          <ShieldCheck className="w-4 h-4 text-[#8C2E22]" />
          <div>
            <span className="font-serif font-bold text-xs sm:text-sm text-[#231F1B]">
              {entry.name}
            </span>
            <span className="ml-2 text-[11px] text-[#7A6D5E]">
              ({entry.era} · {entry.periodTime})
            </span>
            <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-[#8C2E22]/10 text-[#8C2E22] font-sans font-bold">
              来源: 地图集网 (dituji.com) 高清原图
            </span>
          </div>
        </div>

        {/* 交互控制按钮组 */}
        <div className="flex items-center gap-1.5 bg-[#FAF6EE]/95 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-[#D5C7B2] shadow-sm pointer-events-auto">
          {/* 中文覆盖图层切换 */}
          <button
            type="button"
            onClick={() => setShowChineseOverlay(!showChineseOverlay)}
            className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
              showChineseOverlay
                ? 'bg-[#8C2E22] text-white'
                : 'bg-[#EAE2D4] text-[#55473A] hover:bg-[#DDD2C0]'
            }`}
            title="切换全中文标注覆盖图层"
          >
            {showChineseOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>全中文考点标注</span>
          </button>

          {/* 实时缩放百分比 */}
          <span className="font-mono font-bold text-xs text-[#8C2E22] px-2 py-0.5 bg-white rounded-md border border-[#D5C7B2] min-w-[54px] text-center">
            {Math.round(totalZoom * 100)}%
          </span>

          {/* 放大 */}
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg hover:bg-[#EAE2D4] text-[#4A3D2F] transition-colors cursor-pointer"
            title="放大地图 (上限 1500%)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* 缩小 */}
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg hover:bg-[#EAE2D4] text-[#4A3D2F] transition-colors cursor-pointer"
            title="缩小地图 (下限 80%)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          {/* 复位 100% */}
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg hover:bg-[#EAE2D4] text-[#4A3D2F] transition-colors cursor-pointer"
            title="还原 100% 视图与居中"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 地图图片与中文覆盖层容器 */}
      <div
        className="relative max-w-full w-auto max-h-full flex items-center justify-center transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${totalZoom})`,
          transformOrigin: 'center center',
        }}
      >
        {/* 核心高清历史版图图片 */}
        <img
          src={entry.atlasImage}
          alt={entry.name}
          className={`${
            isFullScreen ? 'max-h-[92vh] max-w-[95vw]' : 'max-h-[580px] max-w-[1000px]'
          } w-auto h-auto object-contain rounded-lg shadow-2xl pointer-events-none select-none`}
          draggable={false}
        />

        {/* 纯中文地名覆盖层：随地图缩放实时自适应调整大小，确保在 80%~1500% 范围内均精准定位且清晰可见 */}
        {showChineseOverlay && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {currentBadges.map((badge) => {
              const isCapital = badge.type === 'capital';
              const isRedBox = badge.type === 'red_box_focus';
              const isWater = badge.type === 'water';
              const isScale = badge.type === 'scale';
              const isFrontier = badge.type === 'frontier';

              let styleClasses = 'bg-white/95 text-[#2C241E] border border-[#C5B39A] shadow-md';
              if (isCapital) {
                styleClasses = 'bg-[#DC2626] text-white border-2 border-[#FEF08A] shadow-lg font-bold animate-pulse';
              } else if (isRedBox) {
                styleClasses = 'bg-[#FFFBEB] text-[#92400E] border-2 border-[#D97706] shadow-md font-bold';
              } else if (isWater) {
                styleClasses = 'bg-[#EFF6FF]/95 text-[#1E40AF] border border-[#93C5FD] font-semibold';
              } else if (isScale) {
                styleClasses = 'bg-[#1E293B]/95 text-white border border-[#475569] text-[10px] font-mono';
              } else if (isFrontier) {
                styleClasses = 'bg-[#FEF2F2]/95 text-[#991B1B] border border-[#FCA5A5] font-bold';
              }

              return (
                <div
                  key={badge.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveBadge(badge);
                  }}
                  className={`absolute px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[11px] sm:text-xs cursor-pointer pointer-events-auto hover:brightness-110 transition-all flex flex-col items-center leading-tight whitespace-nowrap z-10 ${styleClasses}`}
                  style={{
                    left: `${badge.xPct}%`,
                    top: `${badge.yPct}%`,
                    transform: `translate(-50%, -50%) scale(${badgeScale})`,
                    transformOrigin: 'center center',
                  }}
                >
                  <div className="flex items-center gap-1">
                    {isCapital && <span className="text-yellow-300">★</span>}
                    <span>{badge.cn}</span>
                  </div>
                  {badge.subCn && (
                    <span className="text-[9px] opacity-85 scale-95 font-normal">
                      {badge.subCn}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 选中地点详细卡片浮层 */}
      {activeBadge && (
        <div className="absolute bottom-4 right-4 max-w-sm bg-[#FAF7F0]/95 backdrop-blur-md border border-[#D5C7B2] rounded-xl p-3 shadow-xl z-30 font-sans">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-bold text-xs sm:text-sm text-[#8C2E22] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {activeBadge.cn}
            </span>
            <button
              type="button"
              onClick={() => setActiveBadge(null)}
              className="text-[10px] text-[#8C7A68] hover:text-black cursor-pointer px-1"
            >
              关闭
            </button>
          </div>
          <p className="text-xs text-[#55473A]">
            {activeBadge.note || activeBadge.subCn || '该区域为国家重点地理实体或历史考点枢纽。'}
          </p>
        </div>
      )}

      {/* 用户明确需求：左下角提供退出全屏按钮 */}
      {isFullScreen && onExitFullScreen && (
        <button
          type="button"
          onClick={onExitFullScreen}
          className="absolute bottom-6 left-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans font-bold text-sm bg-[#8C2E22] hover:bg-[#732319] active:scale-95 text-white shadow-2xl border border-white/20 transition-all cursor-pointer"
        >
          <Minimize2 className="w-4 h-4" />
          <span>退出全屏</span>
        </button>
      )}

      {/* 底部居中操作提示 */}
      <div className={`absolute bottom-3 ${isFullScreen ? 'right-6' : 'right-4'} z-20 pointer-events-none`}>
        <span className="text-[11px] text-white/80 bg-black/60 px-3 py-1 rounded-lg backdrop-blur-xs font-sans">
          支持鼠标滑轮缩放 (80%~1500%) · 按住左键拖拽平移 · 点击地标查看考点
        </span>
      </div>
    </div>
  );
};
