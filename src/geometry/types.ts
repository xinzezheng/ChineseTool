/**
 * 动态几何画板领域模型 (Domain Model)
 * 职责：定义所有几何对象类型、构造规则、样式、度量与文件格式
 */

export type ObjKind =
  | 'point'
  | 'segment'
  | 'ray'
  | 'line'
  | 'circle'
  | 'arc'
  | 'polygon'
  | 'locus'
  | 'measure'
  | 'param'
  | 'text'
  | 'transform'
  | 'coord'
  | 'function'
  | 'shaded_region';

export type ConstructType =
  | 'free'
  | 'onPath'
  | 'onFunction'
  | 'intersection'
  | 'midpoint'
  | 'perpendicular'
  | 'parallel'
  | 'angleBisector'
  | 'perpBisector'
  | 'circleCenterPoint'
  | 'circleCenterRadius'
  | 'arc3Points'
  | 'polygon'
  | 'attached'
  | 'transform'
  | 'locus'
  | 'measure'
  | 'param'
  | 'coord'
  | 'function'
  | 'shaded_region';

export interface Point2D {
  x: number;
  y: number;
}

export interface GeoData {
  x?: number;
  y?: number;
  // 线段/射线/直线端点或方向
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  // 圆心与半径
  cx?: number;
  cy?: number;
  r?: number;
  // 圆弧起止角度（弧度）
  startAngle?: number;
  endAngle?: number;
  // 多边形顶点或轨迹采样折线点
  pts?: Point2D[];
  // 函数与方程
  expr?: string;
  fnName?: string;
  flipped?: boolean;
  roots?: number[];
  vertex?: Point2D;
  // 度量值或计算结果
  value?: number;
  unit?: string;
  // 是否退化无解
  degenerate?: boolean;
}

export interface GeoStyle {
  color: string;
  width: number;
  dash: 0 | 1 | 2; // 0: 实线, 1: 虚线, 2: 点线
  visible: boolean;
  fillColor?: string;
  fillOpacity?: number;
}

export interface GeoObject {
  id: string;
  kind: ObjKind;
  construct: ConstructType;
  parents: string[]; // 依赖父对象 ID，顺序严格有序
  params: Record<string, any>;
  geo?: GeoData;
  label?: string;
  labelVisible: boolean;
  style: GeoStyle;
  locked?: boolean;
  createdAt: number;
}

export type ToolMode =
  | 'select'
  | 'point'
  | 'segment'
  | 'ray'
  | 'line'
  | 'circle' // 圆心+圆上点
  | 'circleRadius' // 圆心+固定半径
  | 'arc' // 三点圆弧
  | 'polygon'
  | 'midpoint'
  | 'intersection'
  | 'perpendicular'
  | 'parallel'
  | 'angleBisector'
  | 'perpBisector'
  | 'text'
  | 'locus'
  | 'measure-distance'
  | 'measure-angle'
  | 'measure-area'
  | 'measure-coord'
  | 'measure-radius'
  | 'measure-slope'
  | 'eraser';

export interface ViewState {
  panX: number; // 世界坐标原点在屏幕中心偏置
  panY: number;
  scale: number; // 缩放倍率 (0.2 ~ 8.0)
  showGrid: boolean;
  showAxes: boolean;
  gridSize: number; // 世界网格步长 (默认 1)
}

export interface GspwFile {
  version: '1.0.0';
  generator: 'DynamicGeometrySketchpad';
  title: string;
  createdAt: number;
  objects: GeoObject[];
  view: ViewState;
  marked?: {
    centerId?: string;
    mirrorId?: string;
    angleId?: string;
    distanceId?: string;
    vector?: { fromId: string; toId: string };
  };
}
