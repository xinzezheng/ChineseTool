/**
 * 拾取与吸附引擎 (Hit Test & Snapping)
 * 职责：点、线、圆、多边形拾取优先级判定，8px 已有点吸附高亮，6px 路径吸附投影
 */

import { GeoObject, Point2D, ViewState } from './types';
import { toScreen, toWorld } from './view';

export interface HitResult {
  hitObject?: GeoObject;
  hitType?: 'point' | 'line' | 'circle' | 'polygon';
  snapPoint?: { id: string; x: number; y: number };
  snapPath?: { objectId: string; t: number; projWorld: Point2D };
}

/**
 * 在屏幕坐标下执行吸附与命中检测
 */
export function hitTestAndSnap(
  screenPt: Point2D,
  objects: GeoObject[],
  view: ViewState,
  canvasWidth: number,
  canvasHeight: number,
  excludeIds: string[] = []
): HitResult {
  const POINT_TOLERANCE_PX = 8;
  const PATH_TOLERANCE_PX = 6;

  // 1. 最高优先级：点吸附 (8px 内已有点)
  let closestPoint: GeoObject | null = null;
  let minPtDist = POINT_TOLERANCE_PX;

  for (const obj of objects) {
    if (obj.kind !== 'point' || !obj.geo || obj.geo.degenerate || !obj.style.visible) continue;
    if (excludeIds.includes(obj.id)) continue;

    const ptScr = toScreen({ x: obj.geo.x ?? 0, y: obj.geo.y ?? 0 }, view, canvasWidth, canvasHeight);
    const d = Math.hypot(screenPt.x - ptScr.x, screenPt.y - ptScr.y);
    if (d <= minPtDist) {
      minPtDist = d;
      closestPoint = obj;
    }
  }

  if (closestPoint && closestPoint.geo) {
    return {
      hitObject: closestPoint,
      hitType: 'point',
      snapPoint: {
        id: closestPoint.id,
        x: closestPoint.geo.x ?? 0,
        y: closestPoint.geo.y ?? 0,
      },
    };
  }

  // 2. 第二优先级：线段 / 直线 / 射线 (6px)
  let closestLine: GeoObject | null = null;
  let minLineDist = PATH_TOLERANCE_PX;
  let lineSnapT = 0;
  let lineProjWorld: Point2D = { x: 0, y: 0 };

  for (const obj of objects) {
    if ((obj.kind !== 'segment' && obj.kind !== 'ray' && obj.kind !== 'line') || !obj.geo || obj.geo.degenerate || !obj.style.visible) continue;
    if (excludeIds.includes(obj.id)) continue;

    const p1Scr = toScreen({ x: obj.geo.x1 ?? 0, y: obj.geo.y1 ?? 0 }, view, canvasWidth, canvasHeight);
    const p2Scr = toScreen({ x: obj.geo.x2 ?? 1, y: obj.geo.y2 ?? 0 }, view, canvasWidth, canvasHeight);

    const proj = projectPointToScreenSegment(screenPt, p1Scr, p2Scr, obj.kind);
    if (proj.dist <= minLineDist) {
      minLineDist = proj.dist;
      closestLine = obj;
      lineSnapT = proj.t;

      // 投影点转回世界坐标
      lineProjWorld = toWorld(proj.projScr, view, canvasWidth, canvasHeight);
    }
  }

  if (closestLine) {
    return {
      hitObject: closestLine,
      hitType: 'line',
      snapPath: {
        objectId: closestLine.id,
        t: lineSnapT,
        projWorld: lineProjWorld,
      },
    };
  }

  // 3. 第三优先级：圆 (6px)
  let closestCircle: GeoObject | null = null;
  let minCircleDist = PATH_TOLERANCE_PX;
  let circleSnapT = 0;
  let circleProjWorld: Point2D = { x: 0, y: 0 };

  for (const obj of objects) {
    if (obj.kind !== 'circle' || !obj.geo || obj.geo.degenerate || !obj.style.visible) continue;
    if (excludeIds.includes(obj.id)) continue;

    const centerScr = toScreen({ x: obj.geo.cx ?? 0, y: obj.geo.cy ?? 0 }, view, canvasWidth, canvasHeight);
    const rPx = (obj.geo.r ?? 1) * view.scale;
    const distToCenter = Math.hypot(screenPt.x - centerScr.x, screenPt.y - centerScr.y);
    const distToCircumference = Math.abs(distToCenter - rPx);

    if (distToCircumference <= minCircleDist) {
      minCircleDist = distToCircumference;
      closestCircle = obj;

      // 计算圆周角
      let angle = Math.atan2(-(screenPt.y - centerScr.y), screenPt.x - centerScr.x);
      if (angle < 0) angle += Math.PI * 2;
      circleSnapT = angle / (Math.PI * 2);

      circleProjWorld = {
        x: (obj.geo.cx ?? 0) + (obj.geo.r ?? 1) * Math.cos(angle),
        y: (obj.geo.cy ?? 0) + (obj.geo.r ?? 1) * Math.sin(angle),
      };
    }
  }

  if (closestCircle) {
    return {
      hitObject: closestCircle,
      hitType: 'circle',
      snapPath: {
        objectId: closestCircle.id,
        t: circleSnapT,
        projWorld: circleProjWorld,
      },
    };
  }

  // 4. 第四优先级：多边形内部
  for (const obj of objects) {
    if (obj.kind !== 'polygon' || !obj.geo?.pts || obj.geo.degenerate || !obj.style.visible) continue;
    if (excludeIds.includes(obj.id)) continue;

    const scrPts = obj.geo.pts.map((p) => toScreen(p, view, canvasWidth, canvasHeight));
    if (isPointInsidePolygon(screenPt, scrPts)) {
      return {
        hitObject: obj,
        hitType: 'polygon',
      };
    }
  }

  return {};
}

function projectPointToScreenSegment(
  p: Point2D,
  a: Point2D,
  b: Point2D,
  kind: 'segment' | 'ray' | 'line'
): { dist: number; t: number; projScr: Point2D } {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-9) {
    return { dist: Math.hypot(p.x - a.x, p.y - a.y), t: 0, projScr: a };
  }

  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  if (kind === 'segment') {
    t = Math.max(0, Math.min(1, t));
  } else if (kind === 'ray') {
    t = Math.max(0, t);
  }

  const projScr = { x: a.x + t * dx, y: a.y + t * dy };
  const dist = Math.hypot(p.x - projScr.x, p.y - projScr.y);
  return { dist, t, projScr };
}

function isPointInsidePolygon(pt: Point2D, polygon: Point2D[]): boolean {
  let inside = false;
  const n = polygon.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;

    const intersect = yi > pt.y !== yj > pt.y && pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}
