/**
 * 画布渲染引擎 (Canvas 2D Renderer)
 * 职责：按图层层级渲染几何对象、背景网格坐标轴、选中高亮、吸附光环与交互橡皮筋
 */

import { GeoObject, Point2D, ViewState } from './types';
import { toScreen, toWorld } from './view';
import { evaluateExpression } from './expr';

export interface RenderContext {
  ctx: CanvasRenderingContext2D;
  view: ViewState;
  canvasWidth: number;
  canvasHeight: number;
  selectedIds: Set<string>;
  hoverId?: string | null;
  snapPoint?: { id: string; x: number; y: number } | null;
  snapPathPoint?: Point2D | null;
  toolPreview?: {
    kind: string;
    points: Point2D[];
    currentPos?: Point2D;
  } | null;
}

export function renderScene(rc: RenderContext, objects: GeoObject[]) {
  const { ctx, view, canvasWidth, canvasHeight, selectedIds, hoverId, snapPoint, snapPathPoint, toolPreview } = rc;

  // 清空画布
  ctx.save();
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // 1. 绘制极浅灰色网格与坐标轴
  if (view.showGrid) {
    renderGrid(ctx, view, canvasWidth, canvasHeight);
  }
  if (view.showAxes) {
    renderAxes(ctx, view, canvasWidth, canvasHeight);
  }

  // 1.5. 绘制翻折/阴影填充区域 (Shaded Region，如二次函数翻折面积)
  for (const obj of objects) {
    if (obj.kind === 'shaded_region' && obj.style.visible) {
      renderShadedRegion(ctx, obj, view, canvasWidth, canvasHeight);
    }
  }

  // 1.8. 绘制解析函数曲线 (Function Curve，如 y = (x-1)^2 - 5 及翻折曲线)
  for (const obj of objects) {
    if (obj.kind === 'function' && obj.style.visible) {
      renderFunction(ctx, obj, view, canvasWidth, canvasHeight, selectedIds.has(obj.id));
    }
  }

  // 2. 绘制多边形填充 (半透明)
  for (const obj of objects) {
    if (obj.kind === 'polygon' && obj.geo?.pts && !obj.geo.degenerate && obj.style.visible) {
      renderPolygon(ctx, obj, view, canvasWidth, canvasHeight, selectedIds.has(obj.id));
    }
  }

  // 3. 绘制轨迹 (Locus)
  for (const obj of objects) {
    if (obj.kind === 'locus' && obj.geo?.pts && !obj.geo.degenerate && obj.style.visible) {
      renderLocus(ctx, obj, view, canvasWidth, canvasHeight, selectedIds.has(obj.id));
    }
  }

  // 4. 绘制线、射线、线段、圆、圆弧
  for (const obj of objects) {
    if (!obj.style.visible || !obj.geo || obj.geo.degenerate) continue;

    const isSelected = selectedIds.has(obj.id);
    const isHovered = hoverId === obj.id;

    if (obj.kind === 'segment') {
      renderSegment(ctx, obj, view, canvasWidth, canvasHeight, isSelected, isHovered);
    } else if (obj.kind === 'line') {
      renderInfiniteLine(ctx, obj, view, canvasWidth, canvasHeight, isSelected, isHovered);
    } else if (obj.kind === 'ray') {
      renderRay(ctx, obj, view, canvasWidth, canvasHeight, isSelected, isHovered);
    } else if (obj.kind === 'circle') {
      renderCircle(ctx, obj, view, canvasWidth, canvasHeight, isSelected, isHovered);
    } else if (obj.kind === 'arc') {
      renderArc(ctx, obj, view, canvasWidth, canvasHeight, isSelected, isHovered);
    }
  }

  // 5. 绘制点
  for (const obj of objects) {
    if (obj.kind === 'point' && obj.style.visible && obj.geo && !obj.geo.degenerate) {
      renderPoint(
        ctx,
        obj,
        view,
        canvasWidth,
        canvasHeight,
        selectedIds.has(obj.id),
        hoverId === obj.id
      );
    }
  }

  // 6. 绘制度量与文本标注
  for (const obj of objects) {
    if ((obj.kind === 'measure' || obj.kind === 'text') && obj.style.visible) {
      renderMeasureOrText(ctx, obj, view, canvasWidth, canvasHeight, selectedIds.has(obj.id));
    }
  }

  // 7. 绘制工具交互中的橡皮筋预览 (Dashed Preview)
  if (toolPreview) {
    renderToolPreview(ctx, toolPreview, view, canvasWidth, canvasHeight);
  }

  // 8. 绘制 8px 吸附光环 (Snap Ring)
  if (snapPoint) {
    const scr = toScreen({ x: snapPoint.x, y: snapPoint.y }, view, canvasWidth, canvasHeight);
    ctx.beginPath();
    ctx.arc(scr.x, scr.y, 9, 0, Math.PI * 2);
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (snapPathPoint) {
    const scr = toScreen(snapPathPoint, view, canvasWidth, canvasHeight);
    ctx.beginPath();
    ctx.arc(scr.x, scr.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#06B6D4';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.restore();
}

// ================= 具体几何图形绘制子函数 =================

function renderGrid(ctx: CanvasRenderingContext2D, view: ViewState, w: number, h: number) {
  const originX = w / 2 + view.panX;
  const originY = h / 2 + view.panY;
  const unit = view.scale * view.gridSize;

  ctx.save();

  // 1. 次网格 (每 1 个单位)
  ctx.strokeStyle = '#F1F5F9';
  ctx.lineWidth = 0.8;

  const startX = originX % unit;
  for (let x = startX; x < w; x += unit) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const startY = originY % unit;
  for (let y = startY; y < h; y += unit) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // 2. 主网格 (每 5 个单位，稍微明显一点，同视频)
  const majorUnit = unit * 5;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;

  const majorStartX = originX % majorUnit;
  for (let x = majorStartX; x < w; x += majorUnit) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const majorStartY = originY % majorUnit;
  for (let y = majorStartY; y < h; y += majorUnit) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.restore();
}

function renderAxes(ctx: CanvasRenderingContext2D, view: ViewState, w: number, h: number) {
  const originX = w / 2 + view.panX;
  const originY = h / 2 + view.panY;

  ctx.save();
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 1.5;

  // X 轴
  if (originY >= -20 && originY <= h + 20) {
    ctx.beginPath();
    ctx.moveTo(0, originY);
    ctx.lineTo(w, originY);
    ctx.stroke();

    // X 轴箭头
    ctx.beginPath();
    ctx.moveTo(w - 10, originY - 4);
    ctx.lineTo(w, originY);
    ctx.lineTo(w - 10, originY + 4);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('x', w - 16, originY - 8);

    // X 轴刻度与数值（如 -20, -15, -10, -5, 5, 10, 15, 20... 同视频）
    const minWorldX = toWorld({ x: 0, y: 0 }, view, w, h).x;
    const maxWorldX = toWorld({ x: w, y: 0 }, view, w, h).x;
    const startIntX = Math.floor(minWorldX);
    const endIntX = Math.ceil(maxWorldX);

    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748B';

    for (let xVal = startIntX; xVal <= endIntX; xVal++) {
      if (xVal === 0) continue;
      const screenX = toScreen({ x: xVal, y: 0 }, view, w, h).x;
      const isMajor = xVal % 5 === 0;

      // 刻度线
      ctx.beginPath();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = isMajor ? 1.5 : 1;
      const tickH = isMajor ? 6 : 3;
      ctx.moveTo(screenX, originY - tickH / 2);
      ctx.lineTo(screenX, originY + tickH / 2);
      ctx.stroke();

      // 数字标号 (仅 5 的倍数显示数字，避免拥挤，同视频)
      if (isMajor) {
        ctx.fillText(String(xVal), screenX, originY + 14);
      }
    }
  }

  // Y 轴
  if (originX >= -20 && originX <= w + 20) {
    ctx.beginPath();
    ctx.moveTo(originX, 0);
    ctx.lineTo(originX, h);
    ctx.stroke();

    // Y 轴箭头
    ctx.beginPath();
    ctx.moveTo(originX - 4, 10);
    ctx.lineTo(originX, 0);
    ctx.lineTo(originX + 4, 10);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('y', originX + 8, 14);

    // Y 轴刻度与数值（如 -15, -10, -5, 5, 10, 15... 同视频）
    const minWorldY = toWorld({ x: 0, y: h }, view, w, h).y;
    const maxWorldY = toWorld({ x: 0, y: 0 }, view, w, h).y;
    const startIntY = Math.floor(minWorldY);
    const endIntY = Math.ceil(maxWorldY);

    ctx.font = '10px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#64748B';

    for (let yVal = startIntY; yVal <= endIntY; yVal++) {
      if (yVal === 0) continue;
      const screenY = toScreen({ x: 0, y: yVal }, view, w, h).y;
      const isMajor = yVal % 5 === 0;

      // 刻度线
      ctx.beginPath();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = isMajor ? 1.5 : 1;
      const tickW = isMajor ? 6 : 3;
      ctx.moveTo(originX - tickW / 2, screenY);
      ctx.lineTo(originX + tickW / 2, screenY);
      ctx.stroke();

      // 数字标号
      if (isMajor) {
        ctx.fillText(String(yVal), originX - 6, screenY);
      }
    }

    // 原点 0
    ctx.textAlign = 'right';
    ctx.fillText('0', originX - 5, originY + 12);
  }

  ctx.restore();
}

function renderShadedRegion(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number
) {
  const expr = obj.geo?.expr || obj.params?.expr || '(x - 1)^2 - 5';
  ctx.save();

  // 采样区间内的阴影（当 f(x) <= 0 时的翻折/原区域）
  ctx.fillStyle = obj.style?.fillColor || 'rgba(159, 18, 57, 0.35)'; // 暗红/棕红半透明，同视频
  ctx.strokeStyle = 'rgba(159, 18, 57, 0.5)';
  ctx.lineWidth = 1;

  const stepPx = 2;
  const bottomPoints: Point2D[] = [];
  const topPoints: Point2D[] = [];

  for (let screenX = 0; screenX <= w; screenX += stepPx) {
    const worldPt = toWorld({ x: screenX, y: 0 }, view, w, h);
    try {
      const y = evaluateExpression(expr, { x: worldPt.x, e: Math.E, pi: Math.PI });
      if (isFinite(y) && y <= 0) {
        const scBottom = toScreen({ x: worldPt.x, y }, view, w, h);
        const scTop = toScreen({ x: worldPt.x, y: 0 }, view, w, h);
        bottomPoints.push(scBottom);
        topPoints.unshift(scTop);
      }
    } catch {
      // 忽略
    }
  }

  if (bottomPoints.length > 2) {
    ctx.beginPath();
    ctx.moveTo(bottomPoints[0].x, bottomPoints[0].y);
    for (let i = 1; i < bottomPoints.length; i++) {
      ctx.lineTo(bottomPoints[i].x, bottomPoints[i].y);
    }
    for (let i = 0; i < topPoints.length; i++) {
      ctx.lineTo(topPoints[i].x, topPoints[i].y);
    }
    ctx.closePath();
    ctx.fill();

    // 绘制内部精致网格纹理（与视频完全一致的阴影纹理）
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(159, 18, 57, 0.28)';
    ctx.lineWidth = 0.8;
    for (let bx = 0; bx < w; bx += 8) {
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx, h);
      ctx.stroke();
    }
    for (let by = 0; by < h; by += 8) {
      ctx.beginPath();
      ctx.moveTo(0, by);
      ctx.lineTo(w, by);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

function renderFunction(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean
) {
  const expr = obj.geo?.expr || obj.params?.expr || '(x - 1)^2 - 5';
  const flipped = Boolean(obj.geo?.flipped ?? obj.params?.flipped);
  const color = isSelected ? '#3B82F6' : (obj.style?.color || '#7C3AED'); // 紫色，同视频
  const width = obj.style?.width || 2.5;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;

  // 1. 绘制正向函数曲线 y = f(x)
  ctx.beginPath();
  let isDrawing = false;
  const stepPx = 2;

  for (let screenX = 0; screenX <= w; screenX += stepPx) {
    const worldPt = toWorld({ x: screenX, y: 0 }, view, w, h);
    try {
      const worldY = evaluateExpression(expr, { x: worldPt.x, e: Math.E, pi: Math.PI });
      if (isFinite(worldY) && Math.abs(worldY) < 1000) {
        const sc = toScreen({ x: worldPt.x, y: worldY }, view, w, h);
        if (!isDrawing) {
          ctx.moveTo(sc.x, sc.y);
          isDrawing = true;
        } else {
          if (Math.abs(sc.y) < h * 2.5) {
            ctx.lineTo(sc.x, sc.y);
          } else {
            isDrawing = false;
          }
        }
      } else {
        isDrawing = false;
      }
    } catch {
      isDrawing = false;
    }
  }
  ctx.stroke();

  // 2. 如果包含翻折（二次函数翻折题，将 x 轴下方的部分对称翻折到上方）
  if (flipped) {
    ctx.strokeStyle = isSelected ? '#60A5FA' : '#8B5CF6';
    ctx.lineWidth = width;
    ctx.beginPath();
    let isFlippedDrawing = false;

    for (let screenX = 0; screenX <= w; screenX += stepPx) {
      const worldPt = toWorld({ x: screenX, y: 0 }, view, w, h);
      try {
        const origY = evaluateExpression(expr, { x: worldPt.x, e: Math.E, pi: Math.PI });
        if (isFinite(origY)) {
          if (origY < 0) {
            const flippedY = -origY;
            const sc = toScreen({ x: worldPt.x, y: flippedY }, view, w, h);
            if (!isFlippedDrawing) {
              ctx.moveTo(sc.x, sc.y);
              isFlippedDrawing = true;
            } else {
              ctx.lineTo(sc.x, sc.y);
            }
          } else {
            isFlippedDrawing = false;
          }
        }
      } catch {
        isFlippedDrawing = false;
      }
    }
    ctx.stroke();
  }

  ctx.restore();
}

function renderPoint(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean,
  isHovered: boolean
) {
  const scr = toScreen({ x: obj.geo!.x ?? 0, y: obj.geo!.y ?? 0 }, view, w, h);

  ctx.save();

  // 选中高亮环
  if (isSelected) {
    ctx.beginPath();
    ctx.arc(scr.x, scr.y, 7.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (isHovered) {
    ctx.beginPath();
    ctx.arc(scr.x, scr.y, 6.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // 实心点本体
  ctx.beginPath();
  ctx.arc(scr.x, scr.y, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = obj.construct === 'onPath' ? '#0891B2' : obj.style.color || '#1E293B';
  ctx.fill();

  // 标签
  if (obj.labelVisible && obj.label) {
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#0F172A';
    ctx.fillText(obj.label, scr.x + 6, scr.y - 6);
  }

  ctx.restore();
}

function renderSegment(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean,
  isHovered: boolean
) {
  const p1 = toScreen({ x: obj.geo!.x1 ?? 0, y: obj.geo!.y1 ?? 0 }, view, w, h);
  const p2 = toScreen({ x: obj.geo!.x2 ?? 1, y: obj.geo!.y2 ?? 0 }, view, w, h);

  ctx.save();
  if (isSelected) {
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = (obj.style.width || 1.5) + 3;
    ctx.stroke();
  } else if (isHovered) {
    ctx.strokeStyle = '#93C5FD';
    ctx.lineWidth = (obj.style.width || 1.5) + 2;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.strokeStyle = isSelected ? '#2563EB' : obj.style.color || '#334155';
  ctx.lineWidth = obj.style.width || 1.5;
  applyDash(ctx, obj.style.dash);
  ctx.stroke();

  if (obj.labelVisible && obj.label) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#334155';
    ctx.fillText(obj.label, mx + 5, my - 5);
  }

  ctx.restore();
}

function renderInfiniteLine(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean,
  isHovered: boolean
) {
  const p1 = toScreen({ x: obj.geo!.x1 ?? 0, y: obj.geo!.y1 ?? 0 }, view, w, h);
  const p2 = toScreen({ x: obj.geo!.x2 ?? 1, y: obj.geo!.y2 ?? 0 }, view, w, h);

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return;

  const extend = Math.max(w, h) * 2;
  const ux = dx / len;
  const uy = dy / len;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(p1.x - ux * extend, p1.y - uy * extend);
  ctx.lineTo(p1.x + ux * extend, p1.y + uy * extend);
  ctx.strokeStyle = isSelected ? '#2563EB' : isHovered ? '#60A5FA' : obj.style.color || '#475569';
  ctx.lineWidth = obj.style.width || 1.5;
  applyDash(ctx, obj.style.dash);
  ctx.stroke();
  ctx.restore();
}

function renderRay(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean,
  isHovered: boolean
) {
  const p1 = toScreen({ x: obj.geo!.x1 ?? 0, y: obj.geo!.y1 ?? 0 }, view, w, h);
  const p2 = toScreen({ x: obj.geo!.x2 ?? 1, y: obj.geo!.y2 ?? 0 }, view, w, h);

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return;

  const extend = Math.max(w, h) * 2;
  const ux = dx / len;
  const uy = dy / len;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p1.x + ux * extend, p1.y + uy * extend);
  ctx.strokeStyle = isSelected ? '#2563EB' : isHovered ? '#60A5FA' : obj.style.color || '#475569';
  ctx.lineWidth = obj.style.width || 1.5;
  applyDash(ctx, obj.style.dash);
  ctx.stroke();
  ctx.restore();
}

function renderCircle(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean,
  isHovered: boolean
) {
  const center = toScreen({ x: obj.geo!.cx ?? 0, y: obj.geo!.cy ?? 0 }, view, w, h);
  const rPx = (obj.geo!.r ?? 1) * view.scale;

  ctx.save();
  ctx.beginPath();
  ctx.arc(center.x, center.y, rPx, 0, Math.PI * 2);
  ctx.strokeStyle = isSelected ? '#2563EB' : isHovered ? '#60A5FA' : obj.style.color || '#334155';
  ctx.lineWidth = obj.style.width || 1.5;
  applyDash(ctx, obj.style.dash);
  ctx.stroke();
  ctx.restore();
}

function renderArc(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean,
  isHovered: boolean
) {
  const center = toScreen({ x: obj.geo!.cx ?? 0, y: obj.geo!.cy ?? 0 }, view, w, h);
  const rPx = (obj.geo!.r ?? 1) * view.scale;

  // 世界坐标 Y 向上取反转为屏幕弧度
  const startAng = -(obj.geo!.startAngle ?? 0);
  const endAng = -(obj.geo!.endAngle ?? Math.PI);

  ctx.save();
  ctx.beginPath();
  ctx.arc(center.x, center.y, rPx, startAng, endAng, false);
  ctx.strokeStyle = isSelected ? '#2563EB' : isHovered ? '#60A5FA' : obj.style.color || '#334155';
  ctx.lineWidth = obj.style.width || 1.5;
  applyDash(ctx, obj.style.dash);
  ctx.stroke();
  ctx.restore();
}

function renderPolygon(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean
) {
  const scrPts = obj.geo!.pts!.map((p) => toScreen(p, view, w, h));
  if (scrPts.length < 3) return;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(scrPts[0].x, scrPts[0].y);
  for (let i = 1; i < scrPts.length; i++) {
    ctx.lineTo(scrPts[i].x, scrPts[i].y);
  }
  ctx.closePath();

  ctx.fillStyle = obj.style.fillColor || (isSelected ? 'rgba(59, 130, 246, 0.25)' : 'rgba(219, 234, 254, 0.4)');
  ctx.fill();

  ctx.strokeStyle = isSelected ? '#2563EB' : obj.style.color || '#60A5FA';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

function renderLocus(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean
) {
  const pts = obj.geo!.pts!;
  if (pts.length < 2) return;

  ctx.save();
  ctx.beginPath();
  const first = toScreen(pts[0], view, w, h);
  ctx.moveTo(first.x, first.y);
  for (let i = 1; i < pts.length; i++) {
    const p = toScreen(pts[i], view, w, h);
    ctx.lineTo(p.x, p.y);
  }
  ctx.strokeStyle = isSelected ? '#2563EB' : obj.style.color || '#9333EA';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function renderMeasureOrText(
  ctx: CanvasRenderingContext2D,
  obj: GeoObject,
  view: ViewState,
  w: number,
  h: number,
  isSelected: boolean
) {
  const posX = Number(obj.params.screenX ?? 40);
  const posY = Number(obj.params.screenY ?? 40);

  ctx.save();
  let text = '';
  if (obj.kind === 'measure') {
    const val = obj.geo?.value !== undefined ? obj.geo.value.toFixed(2) : '--';
    text = `${obj.label || '度量'} = ${val} ${obj.geo?.unit || ''}`;
  } else {
    text = String(obj.params.text || '文本');
  }

  // 测量框底色
  ctx.font = 'bold 13px sans-serif';
  const metrics = ctx.measureText(text);
  const boxW = metrics.width + 16;
  const boxH = 26;

  ctx.fillStyle = isSelected ? '#EFF6FF' : '#FFFFFF';
  ctx.strokeStyle = isSelected ? '#2563EB' : '#CBD5E1';
  ctx.lineWidth = isSelected ? 2 : 1;
  ctx.fillRect(posX, posY, boxW, boxH);
  ctx.strokeRect(posX, posY, boxW, boxH);

  ctx.fillStyle = isSelected ? '#1D4ED8' : '#0F172A';
  ctx.fillText(text, posX + 8, posY + 17);

  ctx.restore();
}

function renderToolPreview(
  ctx: CanvasRenderingContext2D,
  preview: { kind: string; points: Point2D[]; currentPos?: Point2D },
  view: ViewState,
  w: number,
  h: number
) {
  if (!preview.currentPos && preview.points.length === 0) return;

  ctx.save();
  ctx.strokeStyle = '#06B6D4';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);

  const scrPoints = preview.points.map((p) => toScreen(p, view, w, h));
  const curScr = preview.currentPos ? toScreen(preview.currentPos, view, w, h) : null;

  if (preview.kind === 'segment' && scrPoints.length === 1 && curScr) {
    ctx.beginPath();
    ctx.moveTo(scrPoints[0].x, scrPoints[0].y);
    ctx.lineTo(curScr.x, curScr.y);
    ctx.stroke();
  } else if (preview.kind === 'circle' && scrPoints.length === 1 && curScr) {
    const rPx = Math.hypot(curScr.x - scrPoints[0].x, curScr.y - scrPoints[0].y);
    ctx.beginPath();
    ctx.arc(scrPoints[0].x, scrPoints[0].y, rPx, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function applyDash(ctx: CanvasRenderingContext2D, dash: 0 | 1 | 2) {
  if (dash === 1) ctx.setLineDash([6, 4]);
  else if (dash === 2) ctx.setLineDash([2, 3]);
  else ctx.setLineDash([]);
}
