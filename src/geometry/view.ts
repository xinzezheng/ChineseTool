/**
 * 视图与坐标系变换模块 (View & Coordinates)
 * 职责：世界坐标 (Y向上) 与屏幕像素坐标 (Y向下) 双向转换、缩放平移锚定、网格步长计算
 */

import { Point2D, ViewState } from './types';

export const DEFAULT_VIEW: ViewState = {
  panX: 0,
  panY: 0,
  scale: 40, // 默认 1 个世界单位 = 40 像素
  showGrid: true,
  showAxes: true,
  gridSize: 1,
};

/**
 * 将世界坐标转换为画布像素坐标
 * @param worldPt 世界坐标 (Y向上)
 * @param view 当前视口状态
 * @param canvasWidth 画布宽度
 * @param canvasHeight 画布高度
 */
export function toScreen(
  worldPt: Point2D,
  view: ViewState,
  canvasWidth: number,
  canvasHeight: number
): Point2D {
  const originX = canvasWidth / 2 + view.panX;
  const originY = canvasHeight / 2 + view.panY;
  return {
    x: originX + worldPt.x * view.scale,
    y: originY - worldPt.y * view.scale, // 世界 Y 向上，屏幕 Y 向下取反
  };
}

/**
 * 将画布像素坐标转换为世界坐标
 * @param screenPt 屏幕坐标
 * @param view 当前视口状态
 * @param canvasWidth 画布宽度
 * @param canvasHeight 画布高度
 */
export function toWorld(
  screenPt: Point2D,
  view: ViewState,
  canvasWidth: number,
  canvasHeight: number
): Point2D {
  const originX = canvasWidth / 2 + view.panX;
  const originY = canvasHeight / 2 + view.panY;
  return {
    x: (screenPt.x - originX) / view.scale,
    y: (originY - screenPt.y) / view.scale,
  };
}

/**
 * 以屏幕鼠标位置为中心进行平滑缩放
 */
export function zoomAtScreenPoint(
  view: ViewState,
  screenPt: Point2D,
  factor: number,
  canvasWidth: number,
  canvasHeight: number
): ViewState {
  const newScale = Math.max(8, Math.min(300, view.scale * factor));
  if (newScale === view.scale) return view;

  // 保证缩放中心点的世界坐标保持不动
  const worldBefore = toWorld(screenPt, view, canvasWidth, canvasHeight);

  // 计算新的 panX, panY
  const originX = canvasWidth / 2;
  const originY = canvasHeight / 2;

  const newPanX = screenPt.x - originX - worldBefore.x * newScale;
  const newPanY = screenPt.y - originY + worldBefore.y * newScale;

  return {
    ...view,
    scale: newScale,
    panX: newPanX,
    panY: newPanY,
  };
}
