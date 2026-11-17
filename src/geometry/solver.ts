/**
 * 约束求解引擎 (Geometry Constraint Solver)
 * 职责：构建有向无环依赖图 (DAG)、拓扑排序、局部子树实时重算、纯解析几何求解与退化处理
 * 保证拖动自由点时，所有派生对象（中点、垂线、交点、圆、角度、度量、轨迹）实时严格重算
 */

import { GeoObject, Point2D } from './types';
import { evaluateExpression } from './expr';

export class ConstraintSolver {
  private objects: Map<string, GeoObject> = new Map();
  private childrenIndex: Map<string, Set<string>> = new Map();

  constructor(objs: GeoObject[] = []) {
    this.setObjects(objs);
  }

  public setObjects(objs: GeoObject[]) {
    this.objects.clear();
    this.childrenIndex.clear();
    for (const obj of objs) {
      this.objects.set(obj.id, { ...obj });
    }
    this.rebuildIndex();
    this.recomputeAll();
  }

  public getObjects(): GeoObject[] {
    return Array.from(this.objects.values());
  }

  public getObject(id: string): GeoObject | undefined {
    return this.objects.get(id);
  }

  public addObject(obj: GeoObject) {
    this.objects.set(obj.id, { ...obj });
    this.rebuildIndex();
    this.recomputeById(obj.id, new Set());
  }

  public removeObject(id: string) {
    // 递归查找所有依赖该对象的后代对象并同时删除
    const toDelete = new Set<string>();
    const collectDescendants = (curId: string) => {
      toDelete.add(curId);
      const kids = this.childrenIndex.get(curId);
      if (kids) {
        for (const kid of kids) {
          if (!toDelete.has(kid)) collectDescendants(kid);
        }
      }
    };
    collectDescendants(id);

    for (const delId of toDelete) {
      this.objects.delete(delId);
    }
    this.rebuildIndex();
  }

  private rebuildIndex() {
    this.childrenIndex.clear();
    for (const obj of this.objects.values()) {
      for (const parentId of obj.parents) {
        if (!this.childrenIndex.has(parentId)) {
          this.childrenIndex.set(parentId, new Set());
        }
        this.childrenIndex.get(parentId)!.add(obj.id);
      }
    }
  }

  /**
   * 拖拽自由点时仅重算下游子树（高频 60fps 核心路径）
   */
  public recomputeSubtree(rootId: string) {
    const visited = new Set<string>();
    const order: string[] = [];

    // 拓扑排序收集子树
    const dfs = (id: string) => {
      if (visited.has(id)) return;
      visited.add(id);
      const kids = this.childrenIndex.get(id);
      if (kids) {
        for (const kid of kids) {
          dfs(kid);
        }
      }
      order.push(id);
    };

    dfs(rootId);
    // 逆序执行，确保父级先于子级重算
    order.reverse();
    for (const id of order) {
      this.recomputeSingle(id);
    }
  }

  /**
   * 全量重算
   */
  public recomputeAll() {
    const visiting = new Set<string>();
    const visited = new Set<string>();
    for (const id of this.objects.keys()) {
      if (!visited.has(id)) {
        this.dfsRecompute(id, visiting, visited);
      }
    }
  }

  private dfsRecompute(id: string, visiting: Set<string>, visited: Set<string>) {
    if (visiting.has(id)) {
      console.warn(`检测到循环约束: ${id}`);
      return;
    }
    if (visited.has(id)) return;

    visiting.add(id);
    const obj = this.objects.get(id);
    if (obj) {
      for (const pId of obj.parents) {
        if (this.objects.has(pId)) {
          this.dfsRecompute(pId, visiting, visited);
        }
      }
      this.recomputeSingle(id);
    }
    visiting.delete(id);
    visited.add(id);
  }

  public recomputeById(id: string, visiting: Set<string> = new Set()) {
    if (visiting.has(id)) return;
    visiting.add(id);
    const obj = this.objects.get(id);
    if (!obj) return;
    for (const pId of obj.parents) {
      this.recomputeById(pId, visiting);
    }
    this.recomputeSingle(id);
  }

  /**
   * 针对单个对象根据其 construct 规则计算解析几何数据
   */
  private recomputeSingle(id: string) {
    const obj = this.objects.get(id);
    if (!obj) return;

    const parents = obj.parents.map((pId) => this.objects.get(pId)).filter(Boolean) as GeoObject[];

    switch (obj.construct) {
      case 'free': {
        // 自由点坐标由 params 提供
        if (obj.kind === 'point') {
          obj.geo = {
            x: Number(obj.params.x ?? 0),
            y: Number(obj.params.y ?? 0),
          };
        }
        break;
      }

      case 'onPath': {
        // 约束在路径上的动点
        const parent = parents[0];
        const t = Math.max(0, Math.min(1, Number(obj.params.t ?? 0.5)));
        if (!parent || !parent.geo) {
          obj.geo = { degenerate: true };
          break;
        }

        if (parent.kind === 'segment') {
          const x1 = parent.geo.x1 ?? 0;
          const y1 = parent.geo.y1 ?? 0;
          const x2 = parent.geo.x2 ?? 0;
          const y2 = parent.geo.y2 ?? 0;
          obj.geo = {
            x: x1 + (x2 - x1) * t,
            y: y1 + (y2 - y1) * t,
          };
        } else if (parent.kind === 'circle') {
          const cx = parent.geo.cx ?? 0;
          const cy = parent.geo.cy ?? 0;
          const r = parent.geo.r ?? 1;
          const angle = t * Math.PI * 2;
          obj.geo = {
            x: cx + r * Math.cos(angle),
            y: cy + r * Math.sin(angle),
          };
        } else if (parent.kind === 'line' || parent.kind === 'ray') {
          const x1 = parent.geo.x1 ?? 0;
          const y1 = parent.geo.y1 ?? 0;
          const x2 = parent.geo.x2 ?? 0;
          const y2 = parent.geo.y2 ?? 0;
          const factor = parent.kind === 'ray' ? t * 5 : (t - 0.5) * 10;
          obj.geo = {
            x: x1 + (x2 - x1) * factor,
            y: y1 + (y2 - y1) * factor,
          };
        }
        break;
      }

      case 'onFunction': {
        // 约束在函数曲线上的动点
        const parentFn = parents[0];
        const expr = parentFn?.params?.expr || parentFn?.geo?.expr || '(x - 1)^2 - 5';
        const x = Number(obj.params.x ?? obj.params.t ?? 2);
        let y = 0;
        try {
          y = evaluateExpression(expr, { x, e: Math.E, pi: Math.PI });
          if (!isFinite(y)) y = 0;
        } catch {
          y = 0;
        }
        obj.geo = { x, y };
        break;
      }

      case 'function': {
        const expr = String(obj.params.expr || '(x - 1)^2 - 5');
        const fnName = String(obj.params.fnName || 'f');
        const flipped = Boolean(obj.params.flipped);
        obj.geo = {
          expr,
          fnName,
          flipped,
        };
        break;
      }

      case 'shaded_region': {
        const expr = String(obj.params.expr || '(x - 1)^2 - 5');
        obj.geo = {
          expr,
          flipped: true,
        };
        break;
      }

      case 'midpoint': {
        // 中点：两个点 或 一条线段
        let p1: Point2D | undefined;
        let p2: Point2D | undefined;

        if (parents.length >= 2 && parents[0].geo && parents[1].geo) {
          p1 = { x: parents[0].geo.x ?? 0, y: parents[0].geo.y ?? 0 };
          p2 = { x: parents[1].geo.x ?? 0, y: parents[1].geo.y ?? 0 };
        } else if (parents.length === 1 && parents[0].geo) {
          const g = parents[0].geo;
          if (g.x1 !== undefined && g.y1 !== undefined && g.x2 !== undefined && g.y2 !== undefined) {
            p1 = { x: g.x1, y: g.y1 };
            p2 = { x: g.x2, y: g.y2 };
          }
        }

        if (p1 && p2) {
          obj.geo = {
            x: (p1.x + p2.x) / 2,
            y: (p1.y + p2.y) / 2,
            degenerate: false,
          };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'intersection': {
        // 交点：两直线求交、线圆求交、双圆求交
        if (parents.length < 2 || !parents[0].geo || !parents[1].geo) {
          obj.geo = { degenerate: true };
          break;
        }
        const o1 = parents[0];
        const o2 = parents[1];
        const branch = Number(obj.params.branch ?? 0);

        if (isLineLike(o1) && isLineLike(o2)) {
          const inter = intersectLines(o1.geo!, o2.geo!);
          if (inter) {
            obj.geo = { x: inter.x, y: inter.y, degenerate: false };
          } else {
            obj.geo = { degenerate: true };
          }
        } else if (isLineLike(o1) && o2.kind === 'circle') {
          const pts = intersectLineCircle(o1.geo!, o2.geo!);
          const pt = pts[branch % pts.length];
          if (pt) obj.geo = { x: pt.x, y: pt.y, degenerate: false };
          else obj.geo = { degenerate: true };
        } else if (o1.kind === 'circle' && isLineLike(o2)) {
          const pts = intersectLineCircle(o2.geo!, o1.geo!);
          const pt = pts[branch % pts.length];
          if (pt) obj.geo = { x: pt.x, y: pt.y, degenerate: false };
          else obj.geo = { degenerate: true };
        } else if (o1.kind === 'circle' && o2.kind === 'circle') {
          const pts = intersectCircles(o1.geo!, o2.geo!);
          const pt = pts[branch % pts.length];
          if (pt) obj.geo = { x: pt.x, y: pt.y, degenerate: false };
          else obj.geo = { degenerate: true };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'perpendicular': {
        // 垂线：通过一个点 parents[0]，垂直于直线 parents[1]
        const ptObj = parents.find((p) => p.kind === 'point');
        const lineObj = parents.find((p) => isLineLike(p));
        if (ptObj?.geo && lineObj?.geo) {
          const px = ptObj.geo.x ?? 0;
          const py = ptObj.geo.y ?? 0;
          const lx1 = lineObj.geo.x1 ?? 0;
          const ly1 = lineObj.geo.y1 ?? 0;
          const lx2 = lineObj.geo.x2 ?? 1;
          const ly2 = lineObj.geo.y2 ?? 0;
          const dx = lx2 - lx1;
          const dy = ly2 - ly1;

          // 垂线法向方向为 (-dy, dx)
          obj.geo = {
            x1: px,
            y1: py,
            x2: px - dy,
            y2: py + dx,
            degenerate: false,
          };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'parallel': {
        // 平行线：通过一个点 parents[0]，平行于直线 parents[1]
        const ptObj = parents.find((p) => p.kind === 'point');
        const lineObj = parents.find((p) => isLineLike(p));
        if (ptObj?.geo && lineObj?.geo) {
          const px = ptObj.geo.x ?? 0;
          const py = ptObj.geo.y ?? 0;
          const lx1 = lineObj.geo.x1 ?? 0;
          const ly1 = lineObj.geo.y1 ?? 0;
          const lx2 = lineObj.geo.x2 ?? 1;
          const ly2 = lineObj.geo.y2 ?? 0;
          const dx = lx2 - lx1;
          const dy = ly2 - ly1;

          obj.geo = {
            x1: px,
            y1: py,
            x2: px + dx,
            y2: py + dy,
            degenerate: false,
          };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'perpBisector': {
        // 中垂线：线段的中垂线，或两点间的中垂线
        let p1: Point2D | undefined;
        let p2: Point2D | undefined;
        if (parents.length >= 2 && parents[0].geo && parents[1].geo) {
          p1 = { x: parents[0].geo.x ?? 0, y: parents[0].geo.y ?? 0 };
          p2 = { x: parents[1].geo.x ?? 0, y: parents[1].geo.y ?? 0 };
        } else if (parents.length === 1 && parents[0].geo) {
          const g = parents[0].geo;
          if (g.x1 !== undefined && g.y1 !== undefined && g.x2 !== undefined && g.y2 !== undefined) {
            p1 = { x: g.x1, y: g.y1 };
            p2 = { x: g.x2, y: g.y2 };
          }
        }

        if (p1 && p2) {
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2;
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          obj.geo = {
            x1: mx,
            y1: my,
            x2: mx - dy,
            y2: my + dx,
            degenerate: false,
          };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'angleBisector': {
        // 角平分线：由三点 A, B, C 定义（B 为顶点）
        if (parents.length >= 3 && parents[0].geo && parents[1].geo && parents[2].geo) {
          const a = { x: parents[0].geo.x ?? 0, y: parents[0].geo.y ?? 0 };
          const b = { x: parents[1].geo.x ?? 0, y: parents[1].geo.y ?? 0 };
          const c = { x: parents[2].geo.x ?? 0, y: parents[2].geo.y ?? 0 };

          const v1 = { x: a.x - b.x, y: a.y - b.y };
          const v2 = { x: c.x - b.x, y: c.y - b.y };
          const len1 = Math.hypot(v1.x, v1.y);
          const len2 = Math.hypot(v2.x, v2.y);

          if (len1 > 1e-9 && len2 > 1e-9) {
            const u1 = { x: v1.x / len1, y: v1.y / len1 };
            const u2 = { x: v2.x / len2, y: v2.y / len2 };
            const bisectDir = { x: u1.x + u2.x, y: u1.y + u2.y };
            const bLen = Math.hypot(bisectDir.x, bisectDir.y);

            const dir = bLen > 1e-9 ? { x: bisectDir.x / bLen, y: bisectDir.y / bLen } : { x: -u1.y, y: u1.x };
            obj.geo = {
              x1: b.x,
              y1: b.y,
              x2: b.x + dir.x,
              y2: b.y + dir.y,
              degenerate: false,
            };
          } else {
            obj.geo = { degenerate: true };
          }
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'circleCenterPoint': {
        // 圆：圆心 parents[0] + 圆上点 parents[1]
        if (parents.length >= 2 && parents[0].geo && parents[1].geo) {
          const cx = parents[0].geo.x ?? 0;
          const cy = parents[0].geo.y ?? 0;
          const px = parents[1].geo.x ?? 0;
          const py = parents[1].geo.y ?? 0;
          const r = Math.hypot(px - cx, py - cy);
          obj.geo = { cx, cy, r, degenerate: false };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'circleCenterRadius': {
        // 圆：圆心 parents[0] + 固定/度量半径
        if (parents[0]?.geo) {
          const cx = parents[0].geo.x ?? 0;
          const cy = parents[0].geo.y ?? 0;
          let r = Number(obj.params.radius ?? 2);
          if (parents[1]?.geo?.value !== undefined) {
            r = Math.max(0.01, parents[1].geo.value);
          }
          obj.geo = { cx, cy, r, degenerate: false };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'arc3Points': {
        // 过三点 A, B, C 的圆弧
        if (parents.length >= 3 && parents[0].geo && parents[1].geo && parents[2].geo) {
          const a = { x: parents[0].geo.x ?? 0, y: parents[0].geo.y ?? 0 };
          const b = { x: parents[1].geo.x ?? 0, y: parents[1].geo.y ?? 0 };
          const c = { x: parents[2].geo.x ?? 0, y: parents[2].geo.y ?? 0 };
          const circ = circumcircle3Points(a, b, c);
          if (circ) {
            let startAngle = Math.atan2(a.y - circ.cy, a.x - circ.cx);
            let midAngle = Math.atan2(b.y - circ.cy, b.x - circ.cx);
            let endAngle = Math.atan2(c.y - circ.cy, c.x - circ.cx);
            obj.geo = {
              cx: circ.cx,
              cy: circ.cy,
              r: circ.r,
              startAngle,
              endAngle,
              degenerate: false,
            };
          } else {
            obj.geo = { degenerate: true };
          }
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'polygon': {
        // 多边形内部：≥3 个顶点
        const pts: Point2D[] = [];
        for (const p of parents) {
          if (p.geo && p.geo.x !== undefined && p.geo.y !== undefined) {
            pts.push({ x: p.geo.x, y: p.geo.y });
          }
        }
        if (pts.length >= 3) {
          obj.geo = { pts, degenerate: false };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'transform': {
        // 几何变换：平移、旋转、缩放、反射
        const target = parents[0];
        const type = obj.params.transformType;
        if (!target || !target.geo) {
          obj.geo = { degenerate: true };
          break;
        }

        if (type === 'rotate') {
          // 绕中心 parents[1] 旋转角度
          const center = parents[1]?.geo || { x: 0, y: 0 };
          const angle = (Number(obj.params.angle ?? 90) * Math.PI) / 180;
          if (target.kind === 'point') {
            const rx = target.geo.x ?? 0;
            const ry = target.geo.y ?? 0;
            const res = rotatePoint({ x: rx, y: ry }, { x: center.x ?? 0, y: center.y ?? 0 }, angle);
            obj.geo = { x: res.x, y: res.y, degenerate: false };
          }
        } else if (type === 'reflect') {
          // 关于直线 parents[1] 对称反射
          const mirror = parents[1];
          if (mirror?.geo && target.kind === 'point') {
            const rx = target.geo.x ?? 0;
            const ry = target.geo.y ?? 0;
            const res = reflectPointAcrossLine({ x: rx, y: ry }, mirror.geo);
            obj.geo = { x: res.x, y: res.y, degenerate: false };
          }
        } else if (type === 'translate') {
          // 平移向量 (dx, dy)
          const dx = Number(obj.params.dx ?? 1);
          const dy = Number(obj.params.dy ?? 0);
          if (target.kind === 'point') {
            obj.geo = {
              x: (target.geo.x ?? 0) + dx,
              y: (target.geo.y ?? 0) + dy,
              degenerate: false,
            };
          }
        } else if (type === 'scale') {
          // 关于中心 parents[1] 缩放
          const center = parents[1]?.geo || { x: 0, y: 0 };
          const factor = Number(obj.params.factor ?? 2);
          if (target.kind === 'point') {
            const cx = center.x ?? 0;
            const cy = center.y ?? 0;
            const px = target.geo.x ?? 0;
            const py = target.geo.y ?? 0;
            obj.geo = {
              x: cx + (px - cx) * factor,
              y: cy + (py - cy) * factor,
              degenerate: false,
            };
          }
        }
        break;
      }

      case 'locus': {
        // 轨迹：采样动点在路径上的位置，记录目标点轨迹
        const driver = parents[0];
        const target = parents[1];
        if (driver && target && driver.construct === 'onPath') {
          const samples = 100;
          const origT = driver.params.t;
          const pts: Point2D[] = [];

          for (let s = 0; s <= samples; s++) {
            driver.params.t = s / samples;
            this.recomputeSubtree(driver.id);
            const curTarget = this.objects.get(target.id);
            if (curTarget?.geo && !curTarget.geo.degenerate) {
              if (curTarget.geo.x !== undefined && curTarget.geo.y !== undefined) {
                pts.push({ x: curTarget.geo.x, y: curTarget.geo.y });
              }
            }
          }

          // 恢复原驱动点状态
          driver.params.t = origT;
          this.recomputeSubtree(driver.id);

          obj.geo = { pts, degenerate: false };
        } else {
          obj.geo = { degenerate: true };
        }
        break;
      }

      case 'measure': {
        // 动态度量：长度、距离、角度、面积、周长、斜率、方程
        const mKind = obj.params.measureKind;
        if (mKind === 'distance' || mKind === 'length') {
          if (parents.length >= 2 && parents[0].geo && parents[1].geo) {
            const d = Math.hypot(
              (parents[1].geo.x ?? 0) - (parents[0].geo.x ?? 0),
              (parents[1].geo.y ?? 0) - (parents[0].geo.y ?? 0)
            );
            obj.geo = { value: d, unit: 'cm' };
          } else if (parents.length === 1 && parents[0].geo) {
            const g = parents[0].geo;
            if (g.x1 !== undefined && g.x2 !== undefined) {
              const d = Math.hypot(g.x2 - g.x1, (g.y2 ?? 0) - (g.y1 ?? 0));
              obj.geo = { value: d, unit: 'cm' };
            }
          }
        } else if (mKind === 'angle') {
          if (parents.length >= 3 && parents[0].geo && parents[1].geo && parents[2].geo) {
            const a = { x: parents[0].geo.x ?? 0, y: parents[0].geo.y ?? 0 };
            const b = { x: parents[1].geo.x ?? 0, y: parents[1].geo.y ?? 0 };
            const c = { x: parents[2].geo.x ?? 0, y: parents[2].geo.y ?? 0 };
            const angleDeg = calculateAngle3Points(a, b, c);
            obj.geo = { value: angleDeg, unit: '°' };
          }
        } else if (mKind === 'area') {
          if (parents[0]?.geo?.pts) {
            const area = calculatePolygonArea(parents[0].geo.pts);
            obj.geo = { value: area, unit: 'cm²' };
          } else if (parents[0]?.kind === 'circle' && parents[0]?.geo?.r) {
            const area = Math.PI * parents[0].geo.r * parents[0].geo.r;
            obj.geo = { value: area, unit: 'cm²' };
          }
        } else if (mKind === 'radius') {
          if (parents[0]?.geo?.r !== undefined) {
            obj.geo = { value: parents[0].geo.r, unit: 'cm' };
          }
        } else if (mKind === 'slope') {
          if (parents[0]?.geo?.x1 !== undefined && parents[0]?.geo?.x2 !== undefined) {
            const dx = parents[0].geo.x2 - parents[0].geo.x1;
            const dy = (parents[0].geo.y2 ?? 0) - (parents[0].geo.y1 ?? 0);
            if (Math.abs(dx) > 1e-9) {
              obj.geo = { value: dy / dx };
            } else {
              obj.geo = { value: Infinity };
            }
          }
        } else if (mKind === 'coord') {
          if (parents[0]?.geo?.x !== undefined && parents[0]?.geo?.y !== undefined) {
            obj.geo = {
              x: parents[0].geo.x,
              y: parents[0].geo.y,
            };
          }
        }
        break;
      }

      default: {
        // 常规线段、射线、直线的直连两点构造
        if ((obj.kind === 'segment' || obj.kind === 'ray' || obj.kind === 'line') && parents.length >= 2) {
          const p1 = parents[0].geo;
          const p2 = parents[1].geo;
          if (p1 && p2 && p1.x !== undefined && p1.y !== undefined && p2.x !== undefined && p2.y !== undefined) {
            obj.geo = {
              x1: p1.x,
              y1: p1.y,
              x2: p2.x,
              y2: p2.y,
              degenerate: false,
            };
          } else {
            obj.geo = { degenerate: true };
          }
        }
      }
    }
  }
}

// ================= 解析几何数学工具函数 (Analytical Geometry) =================

function isLineLike(obj: GeoObject): boolean {
  return obj.kind === 'segment' || obj.kind === 'ray' || obj.kind === 'line';
}

export function intersectLines(g1: { x1?: number; y1?: number; x2?: number; y2?: number }, g2: { x1?: number; y1?: number; x2?: number; y2?: number }): Point2D | null {
  const x1 = g1.x1 ?? 0;
  const y1 = g1.y1 ?? 0;
  const x2 = g1.x2 ?? 1;
  const y2 = g1.y2 ?? 0;

  const x3 = g2.x1 ?? 0;
  const y3 = g2.y1 ?? 0;
  const x4 = g2.x2 ?? 1;
  const y4 = g2.y2 ?? 0;

  const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denom) < 1e-9) return null; // 平行或共线

  const t1 = x1 * y2 - y1 * x2;
  const t2 = x3 * y4 - y3 * x4;

  const px = (t1 * (x3 - x4) - (x1 - x2) * t2) / denom;
  const py = (t1 * (y3 - y4) - (y1 - y2) * t2) / denom;
  return { x: px, y: py };
}

export function intersectLineCircle(line: { x1?: number; y1?: number; x2?: number; y2?: number }, circle: { cx?: number; cy?: number; r?: number }): Point2D[] {
  const cx = circle.cx ?? 0;
  const cy = circle.cy ?? 0;
  const r = circle.r ?? 1;

  const x1 = line.x1 ?? 0;
  const y1 = line.y1 ?? 0;
  const x2 = line.x2 ?? 1;
  const y2 = line.y2 ?? 0;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-9) return [];

  // 直线单位方向向量 (ux, uy)，法向向量 (-uy, ux)
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  // 圆心到直线的有向垂直距离
  const dist = (cx - x1) * nx + (cy - y1) * ny;
  if (Math.abs(dist) > r + 1e-9) return []; // 无交点

  // 垂足坐标
  const px = cx - dist * nx;
  const py = cy - dist * ny;

  const halfChord = Math.sqrt(Math.max(0, r * r - dist * dist));
  if (halfChord < 1e-9) {
    return [{ x: px, y: py }];
  }

  return [
    { x: px + ux * halfChord, y: py + uy * halfChord },
    { x: px - ux * halfChord, y: py - uy * halfChord },
  ];
}

export function intersectCircles(c1: { cx?: number; cy?: number; r?: number }, c2: { cx?: number; cy?: number; r?: number }): Point2D[] {
  const x1 = c1.cx ?? 0;
  const y1 = c1.cy ?? 0;
  const r1 = c1.r ?? 1;

  const x2 = c2.cx ?? 0;
  const y2 = c2.cy ?? 0;
  const r2 = c2.r ?? 1;

  const d = Math.hypot(x2 - x1, y2 - y1);
  if (d > r1 + r2 || d < Math.abs(r1 - r2) || d < 1e-9) return [];

  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));

  const x3 = x1 + (a * (x2 - x1)) / d;
  const y3 = y1 + (a * (y2 - y1)) / d;

  const rx = -(y2 - y1) * (h / d);
  const ry = (x2 - x1) * (h / d);

  return [
    { x: x3 + rx, y: y3 + ry },
    { x: x3 - rx, y: y3 - ry },
  ];
}

export function circumcircle3Points(p1: Point2D, p2: Point2D, p3: Point2D): { cx: number; cy: number; r: number } | null {
  const d = 2 * (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y));
  if (Math.abs(d) < 1e-9) return null; // 三点共线

  const p1Sq = p1.x * p1.x + p1.y * p1.y;
  const p2Sq = p2.x * p2.x + p2.y * p2.y;
  const p3Sq = p3.x * p3.x + p3.y * p3.y;

  const cx = (p1Sq * (p2.y - p3.y) + p2Sq * (p3.y - p1.y) + p3Sq * (p1.y - p2.y)) / d;
  const cy = (p1Sq * (p3.x - p2.x) + p2Sq * (p1.x - p3.x) + p3Sq * (p2.x - p1.x)) / d;
  const r = Math.hypot(p1.x - cx, p1.y - cy);

  return { cx, cy, r };
}

export function rotatePoint(pt: Point2D, center: Point2D, angleRad: number): Point2D {
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  const dx = pt.x - center.x;
  const dy = pt.y - center.y;
  return {
    x: center.x + dx * cos - dy * sin,
    y: center.y + dx * sin + dy * cos,
  };
}

export function reflectPointAcrossLine(pt: Point2D, line: { x1?: number; y1?: number; x2?: number; y2?: number }): Point2D {
  const x1 = line.x1 ?? 0;
  const y1 = line.y1 ?? 0;
  const x2 = line.x2 ?? 1;
  const y2 = line.y2 ?? 0;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-9) return pt;

  // 投影点 H
  const t = ((pt.x - x1) * dx + (pt.y - y1) * dy) / lenSq;
  const hx = x1 + t * dx;
  const hy = y1 + t * dy;

  // 对称点 P' = 2H - P
  return {
    x: 2 * hx - pt.x,
    y: 2 * hy - pt.y,
  };
}

export function calculateAngle3Points(a: Point2D, b: Point2D, c: Point2D): number {
  const v1 = { x: a.x - b.x, y: a.y - b.y };
  const v2 = { x: c.x - b.x, y: c.y - b.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const len = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
  if (len < 1e-9) return 0;
  const cos = Math.max(-1, Math.min(1, dot / len));
  return (Math.acos(cos) * 180) / Math.PI;
}

export function calculatePolygonArea(pts: Point2D[]): number {
  let area = 0;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area += pts[i].x * pts[j].y;
    area -= pts[j].x * pts[i].y;
  }
  return Math.abs(area) / 2;
}
