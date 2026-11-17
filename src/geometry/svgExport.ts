/**
 * SVG 导出模块 (SVG Exporter)
 * 职责：将 Canvas 场景中的点、线、圆、多边形完整序列化为无损矢量 SVG 文本
 */

import { GeoObject, ViewState } from './types';
import { toScreen } from './view';

export function exportSceneToSvg(
  objects: GeoObject[],
  view: ViewState,
  width: number,
  height: number
): string {
  const elements: string[] = [];

  // SVG 头
  elements.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`
  );
  elements.push(
    `<rect width="100%" height="100%" fill="#FFFFFF"/>`
  );

  // 1. 多边形
  for (const obj of objects) {
    if (obj.kind === 'polygon' && obj.geo?.pts && !obj.geo.degenerate && obj.style.visible) {
      const pts = obj.geo.pts.map((p) => {
        const s = toScreen(p, view, width, height);
        return `${s.x.toFixed(1)},${s.y.toFixed(1)}`;
      }).join(' ');
      const fill = obj.style.fillColor || 'rgba(59, 130, 246, 0.2)';
      elements.push(
        `<polygon points="${pts}" fill="${fill}" stroke="${obj.style.color || '#2563EB'}" stroke-width="${obj.style.width || 1.5}"/>`
      );
    }
  }

  // 2. 线、射线、线段
  for (const obj of objects) {
    if (!obj.style.visible || !obj.geo || obj.geo.degenerate) continue;

    if (obj.kind === 'segment') {
      const p1 = toScreen({ x: obj.geo.x1 ?? 0, y: obj.geo.y1 ?? 0 }, view, width, height);
      const p2 = toScreen({ x: obj.geo.x2 ?? 1, y: obj.geo.y2 ?? 0 }, view, width, height);
      const dash = obj.style.dash === 1 ? ' stroke-dasharray="6,4"' : obj.style.dash === 2 ? ' stroke-dasharray="2,3"' : '';
      elements.push(
        `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${obj.style.color || '#334155'}" stroke-width="${obj.style.width || 1.5}"${dash}/>`
      );
    } else if (obj.kind === 'circle') {
      const c = toScreen({ x: obj.geo.cx ?? 0, y: obj.geo.cy ?? 0 }, view, width, height);
      const r = (obj.geo.r ?? 1) * view.scale;
      elements.push(
        `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${obj.style.color || '#334155'}" stroke-width="${obj.style.width || 1.5}"/>`
      );
    }
  }

  // 3. 点与标签
  for (const obj of objects) {
    if (obj.kind === 'point' && obj.style.visible && obj.geo && !obj.geo.degenerate) {
      const s = toScreen({ x: obj.geo.x ?? 0, y: obj.geo.y ?? 0 }, view, width, height);
      elements.push(
        `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="4" fill="${obj.style.color || '#0F172A'}"/>`
      );
      if (obj.labelVisible && obj.label) {
        elements.push(
          `<text x="${(s.x + 6).toFixed(1)}" y="${(s.y - 6).toFixed(1)}" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0F172A">${obj.label}</text>`
        );
      }
    }
  }

  // 4. 度量文字
  for (const obj of objects) {
    if (obj.kind === 'measure' && obj.style.visible) {
      const x = Number(obj.params.screenX ?? 40);
      const y = Number(obj.params.screenY ?? 40);
      const val = obj.geo?.value !== undefined ? obj.geo.value.toFixed(2) : '--';
      const text = `${obj.label || '度量'} = ${val} ${obj.geo?.unit || ''}`;
      elements.push(
        `<text x="${x}" y="${y + 15}" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">${text}</text>`
      );
    }
  }

  elements.push('</svg>');
  return elements.join('\n');
}
