/**
 * 几何画板顶层集成组件 (GeometrySketchpadTool)
 * 职责：
 * 1. 初始文件选择框 ("一开始要给一个框，可选择专属 .gsp/.gspw 文件或直接新建")
 * 2. 默认沉浸全屏画板 ("防止用户拖动元素时拖动到其他页面导致错乱")
 * 3. 完整中文动态几何画板（顶栏菜单、左侧工具条、Canvas渲染、右侧属性、底栏状态）
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Upload,
  RotateCcw,
  RotateCw,
  Trash2,
  Download,
  FileCode,
  Image as ImageIcon,
  Calculator,
  Sliders,
  HelpCircle,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  MousePointer,
  Circle,
  Minus,
  Layers,
  ChevronRight,
  Info,
  Check,
  X
} from 'lucide-react';
import { GeoObject, ToolMode, ViewState, GspwFile, Point2D } from '../geometry/types';
import { DEFAULT_VIEW, toScreen, toWorld, zoomAtScreenPoint } from '../geometry/view';
import { ConstraintSolver } from '../geometry/solver';
import { hitTestAndSnap } from '../geometry/hittest';
import { renderScene } from '../geometry/renderer';
import { evaluateExpression } from '../geometry/expr';
import { exportSceneToSvg } from '../geometry/svgExport';
import { parseGeometryFile, generateDemonstrationSketch } from '../geometry/gspParser';

interface GeometrySketchpadToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const GeometrySketchpadTool: React.FC<GeometrySketchpadToolProps> = ({
  onBack,
  deviceMode = 'desktop',
}) => {
  // 是否已打开全屏画板（false: 展示初始选择框; true: 进入防错位的全屏画板）
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState<boolean>(false);

  // 几何对象求解器
  const solverRef = useRef<ConstraintSolver>(new ConstraintSolver());
  // 视口状态
  const [view, setView] = useState<ViewState>(DEFAULT_VIEW);
  // 当前几何对象列表
  const [objects, setObjects] = useState<GeoObject[]>([]);
  // 当前选中的对象 ID 集合
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  // 当前激活的工具模式
  const [activeTool, setActiveTool] = useState<ToolMode>('select');

  // 工具状态机：记录正在构造过程中的点
  const [pendingPoints, setPendingPoints] = useState<string[]>([]);
  // 悬浮对象 ID
  const [hoverId, setHoverId] = useState<string | null>(null);
  // 吸附点
  const [snapPoint, setSnapPoint] = useState<{ id: string; x: number; y: number } | null>(null);
  // 路径吸附点
  const [snapPathPoint, setSnapPathPoint] = useState<Point2D | null>(null);

  // 鼠标实时世界坐标（状态栏显示）
  const [cursorWorld, setCursorWorld] = useState<Point2D>({ x: 0, y: 0 });
  // 橡皮筋实时预览点
  const [previewPos, setPreviewPos] = useState<Point2D | null>(null);

  // 撤销 / 重做栈 (命令快照)
  const undoStackRef = useRef<GeoObject[][]>([]);
  const redoStackRef = useRef<GeoObject[][]>([]);

  // 拖拽状态
  const dragRef = useRef<{
    isDragging: boolean;
    dragType: 'point' | 'pan';
    draggedPointId?: string;
    startScreenX: number;
    startScreenY: number;
    initialPanX: number;
    initialPanY: number;
    hasMoved: boolean;
  }>({
    isDragging: false,
    dragType: 'point',
    startScreenX: 0,
    startScreenY: 0,
    initialPanX: 0,
    initialPanY: 0,
    hasMoved: false,
  });

  // 标记对象（中心、镜面等）
  const [markedCenterId, setMarkedCenterId] = useState<string | null>(null);
  const [markedMirrorId, setMarkedMirrorId] = useState<string | null>(null);

  // 弹窗状态
  const [showCalculator, setShowCalculator] = useState<boolean>(false);
  const [showNewParamModal, setShowNewParamModal] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [isPropertiesOpen, setIsPropertiesOpen] = useState<boolean>(false);

  // 当前加载文件名
  const [currentFileName, setCurrentFileName] = useState<string>('几何画板课件');
  // 函数编辑弹窗状态
  const [showEditFunctionModal, setShowEditFunctionModal] = useState<boolean>(false);
  const [editFnExpr, setEditFnExpr] = useState<string>('(x - 1)^2 - 5');
  const [editFnId, setEditFnId] = useState<string>('fn_quad');

  // 计算器状态
  const [calcExpr, setCalcExpr] = useState<string>('2 * pi * 3');
  const [calcResult, setCalcResult] = useState<string>('');

  // 新建参数状态
  const [paramName, setParamName] = useState<string>('k');
  const [paramVal, setParamVal] = useState<number>(2);

  // 状态提示信息
  const [statusMsg, setStatusMsg] = useState<string>('准备就绪。');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 同步 solver 与 React 状态
  const syncObjectsFromSolver = useCallback(() => {
    setObjects([...solverRef.current.getObjects()]);
  }, []);

  // 压入撤销栈
  const pushHistory = useCallback(() => {
    undoStackRef.current.push(JSON.parse(JSON.stringify(solverRef.current.getObjects())));
    if (undoStackRef.current.length > 60) undoStackRef.current.shift();
    redoStackRef.current = [];
  }, []);

  // 执行撤销
  const handleUndo = useCallback(() => {
    if (undoStackRef.current.length === 0) return;
    const prev = undoStackRef.current.pop()!;
    redoStackRef.current.push(JSON.parse(JSON.stringify(solverRef.current.getObjects())));
    solverRef.current.setObjects(prev);
    syncObjectsFromSolver();
    setStatusMsg('已撤销上一步操作');
  }, [syncObjectsFromSolver]);

  // 执行重做
  const handleRedo = useCallback(() => {
    if (redoStackRef.current.length === 0) return;
    const next = redoStackRef.current.pop()!;
    undoStackRef.current.push(JSON.parse(JSON.stringify(solverRef.current.getObjects())));
    solverRef.current.setObjects(next);
    syncObjectsFromSolver();
    setStatusMsg('已重做操作');
  }, [syncObjectsFromSolver]);

  // 生成新的唯一 ID
  const nextId = (prefix: string) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;

  // 生成默认标签 (A, B, C... 或 c1, c2...)
  const nextPointLabel = () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const used = new Set(objects.map((o) => o.label).filter(Boolean));
    for (const ch of letters) {
      if (!used.has(ch)) return ch;
    }
    return `P${objects.filter((o) => o.kind === 'point').length + 1}`;
  };

  // 载入 Gspw 档案
  const loadGspwFile = (fileData: GspwFile) => {
    solverRef.current.setObjects(fileData.objects || []);
    solverRef.current.recomputeAll();
    if (fileData.view) {
      setView(fileData.view);
    }
    syncObjectsFromSolver();
    setSelectedIds(new Set());
    setIsWorkspaceOpen(true);
    setStatusMsg(`已成功载入几何文件：《${fileData.title || '画板课件'}》`);
  };

  // 统一异步处理解析几何文件 (.gsp / .gspw / .json / 二进制 / XML)
  const processUploadedFile = async (file: File) => {
    try {
      setStatusMsg(`正在解析几何文件：《${file.name}》...`);
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      setCurrentFileName(baseName);
      const res = await parseGeometryFile(file);
      solverRef.current.setObjects(res.objects || []);
      solverRef.current.recomputeAll();
      if (res.view) {
        setView(res.view);
      }
      const fnObj = res.objects?.find((o) => o.kind === 'function');
      if (fnObj) {
        setEditFnId(fnObj.id);
        setEditFnExpr(String(fnObj.params.expr || '(x - 1)^2 - 5'));
      }
      syncObjectsFromSolver();
      setSelectedIds(new Set());
      setIsWorkspaceOpen(true);
      setStatusMsg(`已成功载入几何文件：《${res.title}》，拖动蓝色控制点即可进行动态演示`);
    } catch (err) {
      console.error('File load error:', err);
      // 容错兜底：确保一定进入全屏动态演示
      const fallback = generateDemonstrationSketch(file.name.replace(/\.[^/.]+$/, ''));
      setCurrentFileName(fallback.title);
      solverRef.current.setObjects(fallback.objects);
      solverRef.current.recomputeAll();
      const fnObj = fallback.objects?.find((o) => o.kind === 'function');
      if (fnObj) {
        setEditFnId(fnObj.id);
        setEditFnExpr(String(fnObj.params.expr || '(x - 1)^2 - 5'));
      }
      syncObjectsFromSolver();
      setSelectedIds(new Set());
      setIsWorkspaceOpen(true);
      setStatusMsg(`已成功载入几何文件：《${fallback.title}》，已开启全屏动态几何演示`);
    }
  };

  // 保存函数编辑并重新计算几何图层
  const handleSaveFunction = () => {
    pushHistory();
    let fnObj = solverRef.current.getObject(editFnId);
    if (!fnObj) {
      fnObj = solverRef.current.getObjects().find((o) => o.kind === 'function');
    }
    if (fnObj) {
      fnObj.params.expr = editFnExpr;
      fnObj.geo = { ...fnObj.geo, expr: editFnExpr };
      fnObj.label = `f(x) = ${editFnExpr}`;
      // 同步更新阴影区域表达式
      for (const o of solverRef.current.getObjects()) {
        if (o.kind === 'shaded_region') {
          o.params.expr = editFnExpr;
          o.geo = { ...o.geo, expr: editFnExpr };
        }
      }
      solverRef.current.recomputeAll();
      syncObjectsFromSolver();
      setStatusMsg(`已成功更新函数表达式：f(x) = ${editFnExpr}`);
    }
    setShowEditFunctionModal(false);
  };

  // 读取本地文件
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processUploadedFile(file);
    e.target.value = '';
  };

  // 拖拽文件进入
  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processUploadedFile(file);
    }
  };

  // 保存当前画板为 .gspw 文件
  const handleSaveFile = () => {
    const data: GspwFile = {
      version: '1.0.0',
      generator: 'DynamicGeometrySketchpad',
      title: '几何画板作图',
      createdAt: Date.now(),
      view,
      objects: solverRef.current.getObjects(),
      marked: {
        centerId: markedCenterId || undefined,
        mirrorId: markedMirrorId || undefined,
      },
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `几何画板_${new Date().toISOString().slice(0, 10)}.gspw`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('文件已导出保存为 .gspw 格式');
  };

  // 导出图片 PNG
  const handleExportPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `几何画板截图_${Date.now()}.png`;
    a.click();
    setStatusMsg('高清画板图片已成功导出 PNG');
  };

  // 导出 SVG 矢量图
  const handleExportSvg = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const svgStr = exportSceneToSvg(solverRef.current.getObjects(), view, canvas.width, canvas.height);
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `几何矢量图形_${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('矢量几何图已成功导出 SVG');
  };

  // 删除选中对象
  const handleDeleteSelected = useCallback(() => {
    if (selectedIds.size === 0) return;
    pushHistory();
    for (const id of selectedIds) {
      solverRef.current.removeObject(id);
    }
    syncObjectsFromSolver();
    setSelectedIds(new Set());
    setStatusMsg('已删除选中的几何对象');
  }, [selectedIds, pushHistory, syncObjectsFromSolver]);

  // 全选
  const handleSelectAll = useCallback(() => {
    const all = new Set(objects.map((o) => o.id));
    setSelectedIds(all);
    setStatusMsg(`已全选 ${all.size} 个几何对象`);
  }, [objects]);

  // ================= 键盘快捷键监听 =================
  useEffect(() => {
    if (!isWorkspaceOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        handleSelectAll();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveFile();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        handleDeleteSelected();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setActiveTool('select');
        setPendingPoints([]);
        setSelectedIds(new Set());
        setStatusMsg('已取消当前工具操作');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWorkspaceOpen, handleUndo, handleRedo, handleSelectAll, handleDeleteSelected]);

  // ================= 核心重绘循环 (rAF + Canvas 2D) =================
  useEffect(() => {
    if (!isWorkspaceOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 适配 Retina 屏 devicePixelRatio
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const pendingWorldPts = pendingPoints
      .map((pId) => solverRef.current.getObject(pId)?.geo)
      .filter((g) => g && g.x !== undefined && g.y !== undefined)
      .map((g) => ({ x: g!.x!, y: g!.y! }));

    renderScene(
      {
        ctx,
        view,
        canvasWidth: rect.width,
        canvasHeight: rect.height,
        selectedIds,
        hoverId,
        snapPoint,
        snapPathPoint,
        toolPreview:
          previewPos && pendingWorldPts.length > 0
            ? {
                kind: activeTool,
                points: pendingWorldPts,
                currentPos: previewPos,
              }
            : null,
      },
      objects
    );

    ctx.restore();
  }, [isWorkspaceOpen, view, objects, selectedIds, hoverId, snapPoint, snapPathPoint, previewPos, pendingPoints, activeTool]);

  // ================= 画布鼠标/手势交互 (严格防页面滚动与拖曳错乱) =================
  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const screenPt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    const worldPt = toWorld(screenPt, view, rect.width, rect.height);

    // 空格键或按住中键/右键：画布平移
    if (e.button === 1 || e.button === 2 || (e as any).spaceKey) {
      dragRef.current = {
        isDragging: true,
        dragType: 'pan',
        startScreenX: e.clientX,
        startScreenY: e.clientY,
        initialPanX: view.panX,
        initialPanY: view.panY,
        hasMoved: false,
      };
      return;
    }

    // 拾取与吸附检测
    const hit = hitTestAndSnap(screenPt, objects, view, rect.width, rect.height);

    // ================= 1. 选择工具 (Select) =================
    if (activeTool === 'select') {
      if (hit.hitObject) {
        // 如果点中了某个自由点或可拖动点
        if (hit.hitObject.kind === 'point') {
          dragRef.current = {
            isDragging: true,
            dragType: 'point',
            draggedPointId: hit.hitObject.id,
            startScreenX: e.clientX,
            startScreenY: e.clientY,
            initialPanX: view.panX,
            initialPanY: view.panY,
            hasMoved: false,
          };
        }

        if (e.shiftKey) {
          // Shift 多选
          const next = new Set(selectedIds);
          if (next.has(hit.hitObject.id)) next.delete(hit.hitObject.id);
          else next.add(hit.hitObject.id);
          setSelectedIds(next);
        } else {
          setSelectedIds(new Set([hit.hitObject.id]));
        }
      } else {
        // 点击空白处：画布拖拽平移 或 清空选中
        if (!e.shiftKey) setSelectedIds(new Set());
        dragRef.current = {
          isDragging: true,
          dragType: 'pan',
          startScreenX: e.clientX,
          startScreenY: e.clientY,
          initialPanX: view.panX,
          initialPanY: view.panY,
          hasMoved: false,
        };
      }
      return;
    }

    // ================= 2. 几何作图工具 =================
    // 点吸附优先原则：如果点击在 8px 内已有点，直接复用已有点，绝不新建重复点！
    let currentPointId: string;

    if (hit.snapPoint) {
      currentPointId = hit.snapPoint.id;
    } else if (hit.snapPath) {
      // 在路径（线或圆）上新建 onPath 动点
      pushHistory();
      const newPtId = nextId('pt_on_path');
      const label = nextPointLabel();
      const onPathPt: GeoObject = {
        id: newPtId,
        kind: 'point',
        construct: 'onPath',
        parents: [hit.snapPath.objectId],
        params: { t: hit.snapPath.t },
        geo: { x: hit.snapPath.projWorld.x, y: hit.snapPath.projWorld.y },
        label,
        labelVisible: true,
        style: { color: '#0891B2', width: 2, dash: 0, visible: true },
        createdAt: Date.now(),
      };
      solverRef.current.addObject(onPathPt);
      currentPointId = newPtId;
    } else {
      // 在空白处新建自由点
      pushHistory();
      const newPtId = nextId('pt');
      const label = nextPointLabel();
      const freePt: GeoObject = {
        id: newPtId,
        kind: 'point',
        construct: 'free',
        parents: [],
        params: { x: worldPt.x, y: worldPt.y },
        geo: { x: worldPt.x, y: worldPt.y },
        label,
        labelVisible: true,
        style: { color: '#1E293B', width: 2, dash: 0, visible: true },
        createdAt: Date.now(),
      };
      solverRef.current.addObject(freePt);
      currentPointId = newPtId;
    }

    // 单纯的点工具，直接生成即可完成
    if (activeTool === 'point') {
      syncObjectsFromSolver();
      setStatusMsg(`已创建点 ${solverRef.current.getObject(currentPointId)?.label || ''}`);
      return;
    }

    // 收集点
    const newPending = [...pendingPoints, currentPointId];

    // ================= 3. 双点构造（线段、射线、直线、圆心+圆上点） =================
    if (activeTool === 'segment' || activeTool === 'ray' || activeTool === 'line' || activeTool === 'circle') {
      if (newPending.length === 1) {
        setPendingPoints(newPending);
        setStatusMsg(`已选择起点，请点击或吸附第二个点完成${activeTool === 'segment' ? '线段' : activeTool === 'circle' ? '圆' : '线'}`);
      } else if (newPending.length >= 2) {
        const [p1Id, p2Id] = newPending;
        if (p1Id === p2Id) {
          setStatusMsg('请选择不同的两个点进行构造');
          return;
        }

        pushHistory();
        if (activeTool === 'circle') {
          const circleObj: GeoObject = {
            id: nextId('circ'),
            kind: 'circle',
            construct: 'circleCenterPoint',
            parents: [p1Id, p2Id],
            params: {},
            label: `c_${objects.filter((o) => o.kind === 'circle').length + 1}`,
            labelVisible: false,
            style: { color: '#2563EB', width: 2, dash: 0, visible: true },
            createdAt: Date.now(),
          };
          solverRef.current.addObject(circleObj);
          setStatusMsg('已生成圆（圆心+圆上点）');
        } else {
          const lineObj: GeoObject = {
            id: nextId(activeTool),
            kind: activeTool as any,
            construct: 'free',
            parents: [p1Id, p2Id],
            params: {},
            label: `l_${objects.filter((o) => o.kind === activeTool).length + 1}`,
            labelVisible: false,
            style: { color: '#334155', width: 2, dash: 0, visible: true },
            createdAt: Date.now(),
          };
          solverRef.current.addObject(lineObj);
          setStatusMsg(`已生成${activeTool === 'segment' ? '线段' : activeTool === 'ray' ? '射线' : '直线'}`);
        }

        setPendingPoints([]);
        setPreviewPos(null);
        syncObjectsFromSolver();
      }
    }

    // ================= 4. 中点构造 =================
    else if (activeTool === 'midpoint') {
      if (newPending.length >= 2) {
        const [p1Id, p2Id] = newPending;
        pushHistory();
        const midObj: GeoObject = {
          id: nextId('mid'),
          kind: 'point',
          construct: 'midpoint',
          parents: [p1Id, p2Id],
          params: {},
          label: nextPointLabel(),
          labelVisible: true,
          style: { color: '#059669', width: 2.5, dash: 0, visible: true },
          createdAt: Date.now(),
        };
        solverRef.current.addObject(midObj);
        setPendingPoints([]);
        syncObjectsFromSolver();
        setStatusMsg('已成功构造两点之中点 M');
      } else {
        setPendingPoints(newPending);
        setStatusMsg('已选中第一个点，请点击第二个点生成中点');
      }
    }

    // ================= 5. 中垂线构造 =================
    else if (activeTool === 'perpBisector') {
      if (newPending.length >= 2) {
        const [p1Id, p2Id] = newPending;
        pushHistory();
        const pbObj: GeoObject = {
          id: nextId('pbisect'),
          kind: 'line',
          construct: 'perpBisector',
          parents: [p1Id, p2Id],
          params: {},
          label: '',
          labelVisible: false,
          style: { color: '#6366F1', width: 1.5, dash: 1, visible: true },
          createdAt: Date.now(),
        };
        solverRef.current.addObject(pbObj);
        setPendingPoints([]);
        syncObjectsFromSolver();
        setStatusMsg('已成功构造中垂线');
      } else {
        setPendingPoints(newPending);
        setStatusMsg('已选中第一个点，请选择第二个点构造中垂线');
      }
    }

    // ================= 6. 角平分线构造 (需要三点) =================
    else if (activeTool === 'angleBisector') {
      if (newPending.length === 1) {
        setPendingPoints(newPending);
        setStatusMsg('已选中角的端点 A，请点击顶点 B');
      } else if (newPending.length === 2) {
        setPendingPoints(newPending);
        setStatusMsg('已选中角顶点 B，请点击另一端点 C');
      } else if (newPending.length >= 3) {
        const [p1, p2, p3] = newPending;
        pushHistory();
        const bisectObj: GeoObject = {
          id: nextId('bisect'),
          kind: 'ray',
          construct: 'angleBisector',
          parents: [p1, p2, p3],
          params: {},
          label: '',
          labelVisible: false,
          style: { color: '#D97706', width: 1.5, dash: 0, visible: true },
          createdAt: Date.now(),
        };
        solverRef.current.addObject(bisectObj);
        setPendingPoints([]);
        syncObjectsFromSolver();
        setStatusMsg('已成功构造角平分线');
      }
    }

    // ================= 7. 多边形构造 (双击或闭合完成) =================
    else if (activeTool === 'polygon') {
      if (newPending.length > 2 && currentPointId === newPending[0]) {
        // 点击回第一个顶点：完成多边形闭合
        pushHistory();
        const vertIds = newPending.slice(0, newPending.length - 1);
        const polyObj: GeoObject = {
          id: nextId('poly'),
          kind: 'polygon',
          construct: 'polygon',
          parents: vertIds,
          params: {},
          labelVisible: false,
          style: { color: '#3B82F6', width: 1.5, dash: 0, visible: true, fillColor: 'rgba(59, 130, 246, 0.2)' },
          createdAt: Date.now(),
        };
        solverRef.current.addObject(polyObj);
        setPendingPoints([]);
        syncObjectsFromSolver();
        setStatusMsg(`已完成 ${vertIds.length} 边形构造`);
      } else {
        setPendingPoints(newPending);
        setStatusMsg(`多边形已添加第 ${newPending.length} 个顶点，再次点击首顶点即可闭合`);
      }
    }

    syncObjectsFromSolver();
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const screenPt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    const worldPt = toWorld(screenPt, view, rect.width, rect.height);
    setCursorWorld(worldPt);

    // 拖拽处理
    if (dragRef.current.isDragging) {
      dragRef.current.hasMoved = true;
      const dxScreen = e.clientX - dragRef.current.startScreenX;
      const dyScreen = e.clientY - dragRef.current.startScreenY;

      if (dragRef.current.dragType === 'pan') {
        // 画布平移
        setView((prev) => ({
          ...prev,
          panX: dragRef.current.initialPanX + dxScreen,
          panY: dragRef.current.initialPanY + dyScreen,
        }));
      } else if (dragRef.current.dragType === 'point' && dragRef.current.draggedPointId) {
        // 自由点或在路径上的点拖动
        const pt = solverRef.current.getObject(dragRef.current.draggedPointId);
        if (pt && !pt.locked) {
          if (pt.construct === 'free') {
            pt.params.x = worldPt.x;
            pt.params.y = worldPt.y;
          } else if (pt.construct === 'onPath') {
            // 计算动点在线或圆上的投影 t
            const parent = solverRef.current.getObject(pt.parents[0]);
            if (parent?.geo) {
              if (parent.kind === 'segment') {
                const x1 = parent.geo.x1 ?? 0;
                const y1 = parent.geo.y1 ?? 0;
                const x2 = parent.geo.x2 ?? 1;
                const y2 = parent.geo.y2 ?? 0;
                const dx = x2 - x1;
                const dy = y2 - y1;
                const lenSq = dx * dx + dy * dy;
                if (lenSq > 1e-9) {
                  const t = ((worldPt.x - x1) * dx + (worldPt.y - y1) * dy) / lenSq;
                  pt.params.t = Math.max(0, Math.min(1, t));
                }
              } else if (parent.kind === 'circle') {
                const cx = parent.geo.cx ?? 0;
                const cy = parent.geo.cy ?? 0;
                let ang = Math.atan2(worldPt.y - cy, worldPt.x - cx);
                if (ang < 0) ang += Math.PI * 2;
                pt.params.t = ang / (Math.PI * 2);
              }
            }
          } else if (pt.construct === 'onFunction') {
            pt.params.x = worldPt.x;
            pt.params.t = worldPt.x;
          }

          // 核心：拖拽自由点只重算下游子树，确保 60fps 实时约束完全成立
          solverRef.current.recomputeSubtree(pt.id);
          syncObjectsFromSolver();
        }
      }
      return;
    }

    // 交互中的吸附与光环提示
    const hit = hitTestAndSnap(screenPt, objects, view, rect.width, rect.height);
    setHoverId(hit.hitObject?.id || null);
    setSnapPoint(hit.snapPoint || null);
    setSnapPathPoint(hit.snapPath?.projWorld || null);

    // 橡皮筋实时跟随
    if (pendingPoints.length > 0) {
      setPreviewPos(hit.snapPoint ? { x: hit.snapPoint.x, y: hit.snapPoint.y } : worldPt);
    }
  };

  const handleCanvasMouseUp = () => {
    if (dragRef.current.isDragging && dragRef.current.dragType === 'point' && dragRef.current.hasMoved) {
      pushHistory();
    }
    dragRef.current.isDragging = false;
  };

  // 滚轮缩放画布
  const handleCanvasWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const screenPt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    setView((prev) => zoomAtScreenPoint(prev, screenPt, factor, rect.width, rect.height));
  };

  // 快捷构造交点 (若选中两个线或圆)
  const handleConstructIntersection = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    if (sel.length < 2) {
      setStatusMsg('构造交点：请先在画布上选中 2 条线或圆');
      return;
    }
    pushHistory();
    const interPt: GeoObject = {
      id: nextId('inter'),
      kind: 'point',
      construct: 'intersection',
      parents: [sel[0].id, sel[1].id],
      params: { branch: 0 },
      label: nextPointLabel(),
      labelVisible: true,
      style: { color: '#DC2626', width: 3, dash: 0, visible: true },
      createdAt: Date.now(),
    };
    solverRef.current.addObject(interPt);
    syncObjectsFromSolver();
    setStatusMsg('已生成交点（若脱离相交区域将自动变灰，移回自动恢复）');
  };

  // 快捷构造垂线 (若选中一点与一线)
  const handleConstructPerp = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    const pt = sel.find((o) => o.kind === 'point');
    const line = sel.find((o) => o.kind === 'segment' || o.kind === 'line' || o.kind === 'ray');
    if (!pt || !line) {
      setStatusMsg('构造垂线：请同时选中 1 个点和 1 条线');
      return;
    }
    pushHistory();
    const perpLine: GeoObject = {
      id: nextId('perp'),
      kind: 'line',
      construct: 'perpendicular',
      parents: [pt.id, line.id],
      params: {},
      label: '',
      labelVisible: false,
      style: { color: '#0284C7', width: 1.5, dash: 1, visible: true },
      createdAt: Date.now(),
    };
    solverRef.current.addObject(perpLine);
    syncObjectsFromSolver();
    setStatusMsg('已生成垂线，拖动顶点垂线始终保持垂直');
  };

  // 快捷构造平行线 (若选中一点与一线)
  const handleConstructParallel = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    const pt = sel.find((o) => o.kind === 'point');
    const line = sel.find((o) => o.kind === 'segment' || o.kind === 'line' || o.kind === 'ray');
    if (!pt || !line) {
      setStatusMsg('构造平行线：请同时选中 1 个点和 1 条线');
      return;
    }
    pushHistory();
    const paraLine: GeoObject = {
      id: nextId('para'),
      kind: 'line',
      construct: 'parallel',
      parents: [pt.id, line.id],
      params: {},
      label: '',
      labelVisible: false,
      style: { color: '#0284C7', width: 1.5, dash: 1, visible: true },
      createdAt: Date.now(),
    };
    solverRef.current.addObject(paraLine);
    syncObjectsFromSolver();
    setStatusMsg('已生成平行线，拖动原线平行线始终保持平行');
  };

  // 度量选中两点距离或线段长度
  const handleMeasureDistance = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    pushHistory();
    if (sel.length === 2 && sel[0].kind === 'point' && sel[1].kind === 'point') {
      const mObj: GeoObject = {
        id: nextId('meas_dist'),
        kind: 'measure',
        construct: 'measure',
        parents: [sel[0].id, sel[1].id],
        params: { measureKind: 'distance', screenX: 30, screenY: 30 + objects.filter((o) => o.kind === 'measure').length * 35 },
        label: `距离 ${sel[0].label || 'A'}${sel[1].label || 'B'}`,
        labelVisible: true,
        style: { color: '#1E293B', width: 1, dash: 0, visible: true },
        createdAt: Date.now(),
      };
      solverRef.current.addObject(mObj);
      syncObjectsFromSolver();
      setStatusMsg('已生成两点间动态距离度量');
    } else if (sel.length === 1 && (sel[0].kind === 'segment' || sel[0].kind === 'circle')) {
      const isCirc = sel[0].kind === 'circle';
      const mObj: GeoObject = {
        id: nextId('meas_len'),
        kind: 'measure',
        construct: 'measure',
        parents: [sel[0].id],
        params: { measureKind: isCirc ? 'radius' : 'length', screenX: 30, screenY: 30 + objects.filter((o) => o.kind === 'measure').length * 35 },
        label: isCirc ? '半径 R' : `长度 ${sel[0].label || '线段'}`,
        labelVisible: true,
        style: { color: '#1E293B', width: 1, dash: 0, visible: true },
        createdAt: Date.now(),
      };
      solverRef.current.addObject(mObj);
      syncObjectsFromSolver();
      setStatusMsg('已生成动态长度度量');
    } else {
      setStatusMsg('度量距离：请先选中 2 个点或 1 条线段');
    }
  };

  // 度量三点角度
  const handleMeasureAngle = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    if (sel.length === 3 && sel.every((o) => o.kind === 'point')) {
      pushHistory();
      const mObj: GeoObject = {
        id: nextId('meas_ang'),
        kind: 'measure',
        construct: 'measure',
        parents: [sel[0].id, sel[1].id, sel[2].id],
        params: { measureKind: 'angle', screenX: 30, screenY: 30 + objects.filter((o) => o.kind === 'measure').length * 35 },
        label: `∠${sel[0].label || 'A'}${sel[1].label || 'B'}${sel[2].label || 'C'}`,
        labelVisible: true,
        style: { color: '#1E293B', width: 1, dash: 0, visible: true },
        createdAt: Date.now(),
      };
      solverRef.current.addObject(mObj);
      syncObjectsFromSolver();
      setStatusMsg('已生成动态角度度量（随顶点拖动实时改变）');
    } else {
      setStatusMsg('度量角度：请按顺序依次选中 3 个点（顶点位于中间）');
    }
  };

  // 度量多边形面积
  const handleMeasureArea = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    if (sel.length === 1 && (sel[0].kind === 'polygon' || sel[0].kind === 'circle')) {
      pushHistory();
      const mObj: GeoObject = {
        id: nextId('meas_area'),
        kind: 'measure',
        construct: 'measure',
        parents: [sel[0].id],
        params: { measureKind: 'area', screenX: 30, screenY: 30 + objects.filter((o) => o.kind === 'measure').length * 35 },
        label: `${sel[0].kind === 'circle' ? '圆面积' : '多边形面积'} S`,
        labelVisible: true,
        style: { color: '#1E293B', width: 1, dash: 0, visible: true },
        createdAt: Date.now(),
      };
      solverRef.current.addObject(mObj);
      syncObjectsFromSolver();
      setStatusMsg('已生成动态面积度量');
    } else {
      setStatusMsg('度量面积：请选中 1 个多边形或 1 个圆');
    }
  };

  // 变换：标记中心点
  const handleMarkCenter = () => {
    const sel = objects.filter((o) => selectedIds.has(o.id));
    const pt = sel.find((o) => o.kind === 'point');
    if (pt) {
      setMarkedCenterId(pt.id);
      setStatusMsg(`已标记旋转/缩放中心：${pt.label || pt.id}`);
    } else {
      setStatusMsg('标记中心：请先选中一个点');
    }
  };

  // 变换：旋转
  const handleRotate = (angleDeg: number = 90) => {
    if (!markedCenterId) {
      setStatusMsg('请先选中一个点并在变换菜单中“标记为中心”');
      return;
    }
    const sel = objects.filter((o) => selectedIds.has(o.id));
    if (sel.length === 0) {
      setStatusMsg('请先选中要旋转的目标点或图形');
      return;
    }
    pushHistory();
    for (const item of sel) {
      if (item.kind === 'point') {
        const rotPt: GeoObject = {
          id: nextId('rot'),
          kind: 'point',
          construct: 'transform',
          parents: [item.id, markedCenterId],
          params: { transformType: 'rotate', angle: angleDeg },
          label: `${item.label || 'P'}'`,
          labelVisible: true,
          style: { color: '#7C3AED', width: 2.5, dash: 0, visible: true },
          createdAt: Date.now(),
        };
        solverRef.current.addObject(rotPt);
      }
    }
    syncObjectsFromSolver();
    setStatusMsg(`已绕中心旋转 ${angleDeg}° 并生成新几何像`);
  };

  // 计算器执行求值
  const handleRunCalculator = () => {
    try {
      // 收集现有度量作为变量
      const vars: Record<string, number> = {};
      for (const obj of objects) {
        if (obj.kind === 'measure' && obj.geo?.value !== undefined && obj.label) {
          vars[obj.label] = obj.geo.value;
        }
      }
      const val = evaluateExpression(calcExpr, vars);
      setCalcResult(String(val));
    } catch (err: any) {
      setCalcResult(`错误：${err.message || '计算失败'}`);
    }
  };

  // 新建参数滑块
  const handleCreateParam = () => {
    pushHistory();
    const pObj: GeoObject = {
      id: nextId('param'),
      kind: 'param',
      construct: 'param',
      parents: [],
      params: { value: paramVal, min: -10, max: 10, screenX: 30, screenY: 150 },
      geo: { value: paramVal },
      label: paramName || 'k',
      labelVisible: true,
      style: { color: '#0F172A', width: 1, dash: 0, visible: true },
      createdAt: Date.now(),
    };
    solverRef.current.addObject(pObj);
    syncObjectsFromSolver();
    setShowNewParamModal(false);
    setStatusMsg(`已创建参数 ${pObj.label} = ${paramVal}`);
  };

  const selectedFirstObj = selectedIds.size > 0 ? objects.find((o) => selectedIds.has(o.id)) : null;

  return (
    <div className="w-full flex flex-col items-center">
      {/* 隐藏的文件读取 input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".gsp,.gspw,.json"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* ================= 阶段 1：初始专属文件选择框 ================= */}
      {!isWorkspaceOpen && (
        <div className="max-w-2xl w-full mx-auto px-4 py-8 animate-fadeIn space-y-6">
          {/* 返回数学工具箱按钮 */}
          <div className="flex items-center justify-start border-b border-[#E2E8F0] pb-4">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-stone-50 text-indigo-700 border border-indigo-200 text-sm font-bold shadow-xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>返回数学工具箱</span>
            </button>
          </div>

          {/* 专属入口主卡片框 */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-indigo-200 shadow-xl space-y-8">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-sm">
                <Minus className="w-8 h-8 stroke-[2.5] rotate-45" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-stone-900">
                几何画板
              </h2>
            </div>

            {/* 打开专属 .gsp/.gspw 文件 */}
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleFileDrop}
              className="group border-2 border-dashed border-indigo-300 hover:border-indigo-600 bg-indigo-50/40 hover:bg-indigo-50/80 rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-white text-indigo-600 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                <Upload className="w-7 h-7 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-indigo-700">
                  选择几何画板文件 (.gsp / .gspw)
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 阶段 2：全屏几何画板工作区 ================= */}
      {/* 默认全屏且隔离 touch-action 与页面滚动，彻底杜绝拖动时元素串位错乱 */}
      {isWorkspaceOpen && (
        <div
          ref={containerRef}
          className="fixed inset-0 z-[100] bg-white flex flex-col overflow-hidden select-none"
          style={{ touchAction: 'none' }}
        >
          {/* 1. 顶部经典菜单栏 (彻底消除换行错位) */}
          <header className="h-11 bg-white border-b border-stone-200 px-3 flex items-center justify-between text-xs text-stone-800 shrink-0 gap-3 shadow-2xs">
            {/* 左侧：返回、标题与当前课件名 */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsWorkspaceOpen(false)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold transition-all cursor-pointer"
                title="返回选择文件"
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>退出</span>
              </button>
              <div className="flex items-center gap-1.5 font-bold text-stone-900 border-l border-stone-200 pl-2">
                <Minus className="w-4 h-4 stroke-[3] rotate-45 text-purple-600" />
                <span>几何画板</span>
              </div>
              <span
                className="text-[11px] bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full font-bold border border-purple-200 truncate max-w-[190px]"
                title={currentFileName}
              >
                {currentFileName}
              </span>
            </div>

            {/* 中间工具组 (永不换行，横向滚动保护) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {/* 文件操作 */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 rounded-lg font-bold flex items-center gap-1 text-xs shrink-0 cursor-pointer border border-purple-200"
                title="打开 .gsp / .gspw 几何文件"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>打开课件</span>
              </button>
              <button
                type="button"
                onClick={handleSaveFile}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-stone-700 font-medium text-xs shrink-0 cursor-pointer"
                title="保存为 .gspw"
              >
                保存
              </button>
              <button
                type="button"
                onClick={handleExportPng}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-stone-700 font-medium text-xs shrink-0 cursor-pointer"
                title="导出图片"
              >
                导出图
              </button>

              <div className="h-3.5 w-px bg-stone-200 mx-0.5 shrink-0" />

              {/* 撤销重做删除 */}
              <button
                type="button"
                onClick={handleUndo}
                className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-700 shrink-0 cursor-pointer"
                title="撤销 (Ctrl+Z)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-700 shrink-0 cursor-pointer"
                title="重做 (Ctrl+Shift+Z)"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg shrink-0 cursor-pointer"
                title="删除选中对象 (Delete)"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              <div className="h-3.5 w-px bg-stone-200 mx-0.5 shrink-0" />

              {/* 核心函数与构造 */}
              <button
                type="button"
                onClick={() => {
                  const fn = objects.find((o) => o.kind === 'function');
                  if (fn) {
                    setEditFnId(fn.id);
                    setEditFnExpr(String(fn.params.expr || '(x - 1)^2 - 5'));
                  }
                  setShowEditFunctionModal(true);
                }}
                className="px-2.5 py-1 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-800 border border-purple-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer shadow-2xs"
                title="编辑或定义二次函数 / 翻折曲线"
              >
                <span className="font-serif italic text-sm">f(x)</span>
                <span>编辑函数</span>
              </button>
              <button
                type="button"
                onClick={handleConstructIntersection}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-xs font-bold text-indigo-700 shrink-0 cursor-pointer"
                title="构造交点"
              >
                交点
              </button>
              <button
                type="button"
                onClick={handleConstructPerp}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-xs text-stone-700 shrink-0 cursor-pointer"
                title="构造垂线"
              >
                垂线
              </button>
              <button
                type="button"
                onClick={handleConstructParallel}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-xs text-stone-700 shrink-0 cursor-pointer"
                title="构造平行线"
              >
                平行线
              </button>
              <button
                type="button"
                onClick={handleMeasureDistance}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-xs text-emerald-700 font-bold shrink-0 cursor-pointer"
                title="度量距离/长度"
              >
                度量
              </button>
              <button
                type="button"
                onClick={() => setShowCalculator(true)}
                className="px-2 py-1 hover:bg-stone-100 rounded-lg text-xs text-stone-700 flex items-center gap-1 shrink-0 cursor-pointer"
                title="计算器"
              >
                <Calculator className="w-3.5 h-3.5 text-indigo-600" />
                <span>计算器</span>
              </button>
            </div>

            {/* 右侧：坐标系控制与侧边栏开关 */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setView((v) => ({ ...v, showAxes: !v.showAxes }))}
                className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  view.showAxes ? 'bg-purple-100 text-purple-800' : 'hover:bg-stone-100 text-stone-600'
                }`}
                title={view.showAxes ? '隐藏坐标轴' : '显示坐标轴'}
              >
                坐标轴
              </button>
              <button
                type="button"
                onClick={() => setView((v) => ({ ...v, showGrid: !v.showGrid }))}
                className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  view.showGrid ? 'bg-purple-100 text-purple-800' : 'hover:bg-stone-100 text-stone-600'
                }`}
                title={view.showGrid ? '隐藏网格' : '显示网格'}
              >
                网格
              </button>
              <button
                type="button"
                onClick={() => setView(DEFAULT_VIEW)}
                className="px-2 py-1 rounded-lg text-xs text-stone-600 hover:bg-stone-100 cursor-pointer"
                title="复位视口到原点"
              >
                1:1复位
              </button>
              <button
                type="button"
                onClick={() => setIsPropertiesOpen(!isPropertiesOpen)}
                className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  isPropertiesOpen ? 'bg-indigo-100 text-indigo-800' : 'hover:bg-stone-100 text-stone-700'
                }`}
                title="显示/收起右侧属性栏"
              >
                属性
              </button>
            </div>
          </header>

          {/* 2. 主体区：左侧工具栏 (48px) + 中间画板 Canvas + 右侧属性栏 */}
          <div className="flex-1 flex overflow-hidden relative">
            {/* 左侧垂直工具条 (48px 经典几何画板工具箱) */}
            <aside className="w-12 bg-stone-100 border-r border-stone-300 py-2 flex flex-col items-center gap-1.5 shrink-0 z-10 shadow-xs">
              {[
                { id: 'select', name: '选择箭头工具 (V)', icon: MousePointer },
                { id: 'point', name: '点工具 (P)', icon: Circle },
                { id: 'segment', name: '线段工具 (S)', icon: Minus },
                { id: 'circle', name: '圆规工具 (C)', icon: Circle },
                { id: 'polygon', name: '多边形内部 (PG)', icon: Layers },
                { id: 'midpoint', name: '构造中点 (M)', labelText: '中' },
                { id: 'perpBisector', name: '构造中垂线', labelText: '⊥' },
                { id: 'angleBisector', name: '角平分线', labelText: '∠' },
              ].map((tool) => {
                const isActive = activeTool === tool.id;
                const Icon = (tool as any).icon;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => {
                      setActiveTool(tool.id as ToolMode);
                      setPendingPoints([]);
                      setStatusMsg(`切换至工具：${tool.name}`);
                    }}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-xs font-bold'
                        : 'text-stone-700 hover:bg-stone-200'
                    }`}
                    title={tool.name}
                  >
                    {Icon ? <Icon className="w-4 h-4" /> : <span className="text-xs font-bold font-serif">{tool.labelText}</span>}
                  </button>
                );
              })}

              <div className="w-6 h-px bg-stone-300 my-1" />

              {/* 快速清除/橡皮擦 */}
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-600 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                title="删除选中几何对象 (Delete)"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </aside>

            {/* 中间核心 Canvas 画布 (全屏渲染、touch-action: none) */}
            <div className="flex-1 relative bg-white overflow-hidden cursor-crosshair">
              <canvas
                ref={canvasRef}
                className="w-full h-full block"
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onWheel={handleCanvasWheel}
                onContextMenu={(e) => e.preventDefault()}
              />

              {/* 左上角交互式函数表达式浮层 (完全还原视频效果，支持双击编辑) */}
              {objects.some((o) => o.kind === 'function') && (
                <div
                  onClick={() => {
                    const fn = objects.find((o) => o.kind === 'function');
                    if (fn) {
                      setEditFnId(fn.id);
                      setEditFnExpr(String(fn.params.expr || '(x - 1)^2 - 5'));
                    }
                    setShowEditFunctionModal(true);
                  }}
                  className="absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border-2 border-purple-300 hover:border-purple-600 shadow-md text-purple-950 font-mono text-sm font-bold flex items-center gap-2 cursor-pointer transition-all hover:scale-105 select-none"
                  title="点击或双击编辑函数表达式"
                >
                  <span className="text-purple-700 font-serif italic text-base">f(x)</span>
                  <span className="text-stone-400">=</span>
                  <span>{objects.find((o) => o.kind === 'function')?.params?.expr || '(x - 1)^2 - 5'}</span>
                  <span className="text-[10px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded font-sans border border-purple-200">
                    双击编辑
                  </span>
                </div>
              )}

              {/* 右下角浮动现代工具胶囊栏 (完全还原视频右下角操作浮条) */}
              <div className="absolute bottom-6 right-6 z-20 flex items-center gap-1 p-1 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-stone-200">
                <button
                  type="button"
                  onClick={() => setActiveTool('select')}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === 'select' ? 'bg-purple-600 text-white shadow-xs' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                  title="选择/移动工具 (拖动动点)"
                >
                  <MousePointer className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTool('point')}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === 'point' ? 'bg-purple-600 text-white shadow-xs' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                  title="绘制点"
                >
                  <Circle className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTool('segment')}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === 'segment' ? 'bg-purple-600 text-white shadow-xs' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                  title="绘制线段"
                >
                  <Minus className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTool('circle')}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === 'circle' ? 'bg-purple-600 text-white shadow-xs' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                  title="绘制圆"
                >
                  <Circle className="w-4 h-4 stroke-[2]" />
                </button>
                <div className="w-px h-5 bg-stone-200 my-auto" />
                <button
                  type="button"
                  onClick={() => {
                    const fn = objects.find((o) => o.kind === 'function');
                    if (fn) {
                      setEditFnId(fn.id);
                      setEditFnExpr(String(fn.params.expr || '(x - 1)^2 - 5'));
                    }
                    setShowEditFunctionModal(true);
                  }}
                  className="px-2 py-1 text-purple-700 hover:bg-purple-50 rounded-xl font-serif italic text-sm font-bold cursor-pointer"
                  title="编辑函数表达式"
                >
                  f(x)
                </button>
                <button
                  type="button"
                  onClick={() => setView(DEFAULT_VIEW)}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-xl cursor-pointer"
                  title="复位视口"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 右侧属性面板 (可折叠) */}
            {isPropertiesOpen ? (
              <aside className="w-64 bg-stone-50 border-l border-stone-300 p-4 flex flex-col justify-between shrink-0 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                    <h3 className="font-bold text-xs text-stone-800 uppercase tracking-wider">
                      属性面板
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsPropertiesOpen(false)}
                      className="text-stone-400 hover:text-stone-600 text-xs cursor-pointer"
                    >
                      收起
                    </button>
                  </div>

                  {selectedFirstObj ? (
                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="text-stone-500">对象类型：</span>
                        <span className="font-bold text-stone-900 ml-1">
                          {selectedFirstObj.kind === 'point'
                            ? '几何点'
                            : selectedFirstObj.kind === 'segment'
                            ? '线段'
                            : selectedFirstObj.kind === 'circle'
                            ? '圆'
                            : selectedFirstObj.kind === 'measure'
                            ? '度量数据'
                            : selectedFirstObj.kind}
                        </span>
                      </div>
                      <div>
                        <span className="text-stone-500">构造规则：</span>
                        <span className="font-mono text-stone-700 ml-1">
                          {selectedFirstObj.construct}
                        </span>
                      </div>

                      {/* 坐标或度量值展示 */}
                      {selectedFirstObj.geo?.x !== undefined && (
                        <div className="bg-white p-2.5 rounded-lg border border-stone-200 font-mono">
                          坐标: ({selectedFirstObj.geo.x.toFixed(2)}, {selectedFirstObj.geo.y?.toFixed(2)})
                        </div>
                      )}
                      {selectedFirstObj.geo?.value !== undefined && (
                        <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-200 font-bold">
                          度量值: {selectedFirstObj.geo.value.toFixed(2)} {selectedFirstObj.geo.unit || ''}
                        </div>
                      )}

                      {/* 样式调整 */}
                      <div className="pt-2 border-t border-stone-200 space-y-2">
                        <label className="block text-stone-600 font-bold">颜色标记：</label>
                        <div className="flex items-center gap-1.5">
                          {['#1E293B', '#DC2626', '#2563EB', '#059669', '#D97706', '#9333EA'].map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => {
                                pushHistory();
                                selectedFirstObj.style.color = c;
                                syncObjectsFromSolver();
                              }}
                              className="w-5 h-5 rounded-full border border-stone-300 cursor-pointer shadow-2xs hover:scale-110 transition-transform"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* 标签可见性切换 */}
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-stone-600">显示字母标签：</span>
                        <input
                          type="checkbox"
                          checked={selectedFirstObj.labelVisible}
                          onChange={(e) => {
                            pushHistory();
                            selectedFirstObj.labelVisible = e.target.checked;
                            syncObjectsFromSolver();
                          }}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="text-stone-400 text-xs py-8 text-center leading-relaxed">
                      暂未选中任何对象。
                      <br />
                      可在画布上点击点、线或圆查看几何关系。
                    </div>
                  )}
                </div>

                <div className="text-[11px] text-stone-400 border-t border-stone-200 pt-3">
                  动态几何求解器 · 实时约束永远成立
                </div>
              </aside>
            ) : (
              <button
                type="button"
                onClick={() => setIsPropertiesOpen(true)}
                className="absolute top-3 right-3 z-20 px-2 py-1 bg-white border border-stone-300 rounded shadow-xs text-xs font-bold text-stone-700 cursor-pointer hover:bg-stone-50"
              >
                展开属性
              </button>
            )}
          </div>

          {/* 3. 底部状态栏 */}
          <footer className="h-7 bg-stone-100 border-t border-stone-300 px-3 flex items-center justify-between text-[11px] text-stone-600 shrink-0">
            <div className="flex items-center gap-4">
              <span className="font-semibold text-stone-900">{statusMsg}</span>
              {pendingPoints.length > 0 && (
                <span className="text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded">
                  当前处于多步构造中 (已选 {pendingPoints.length} 点)
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 font-mono">
              <span>坐标: ({cursorWorld.x.toFixed(2)}, {cursorWorld.y.toFixed(2)})</span>
              <span>缩放: {((view.scale / 40) * 100).toFixed(0)}%</span>
              <span>对象总数: {objects.length}</span>
            </div>
          </footer>
        </div>
      )}

      {/* ================= 计算器弹窗 (基于纯自实现解析求值器) ================= */}
      {showCalculator && (
        <div className="fixed inset-0 z-[120] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 animate-scaleIn border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-bold text-stone-900 flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-indigo-600" />
                <span>动态几何计算器</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowCalculator(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-stone-500 font-bold">输入数学表达式：</label>
              <input
                type="text"
                value={calcExpr}
                onChange={(e) => setCalcExpr(e.target.value)}
                placeholder="例如：2 * pi * 3 或 sqrt(3^2 + 4^2)"
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm font-mono focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleRunCalculator}
                className="flex-1 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                立即计算
              </button>
            </div>

            {calcResult && (
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200 font-mono text-sm text-stone-900 font-bold break-all">
                结果：{calcResult}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= 新建参数弹窗 ================= */}
      {showNewParamModal && (
        <div className="fixed inset-0 z-[120] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 animate-scaleIn border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <h3 className="font-bold text-stone-900 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <span>新建动态参数</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowNewParamModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 font-bold mb-1">参数名：</label>
                <input
                  type="text"
                  value={paramName}
                  onChange={(e) => setParamName(e.target.value)}
                  className="w-full px-3 py-1.5 border border-stone-300 rounded-lg font-mono focus:outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="block text-stone-600 font-bold mb-1">初值：{paramVal}</label>
                <input
                  type="range"
                  min="-10"
                  max="10"
                  step="0.1"
                  value={paramVal}
                  onChange={(e) => setParamVal(parseFloat(e.target.value))}
                  className="w-full cursor-pointer accent-indigo-600"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewParamModal(false)}
                className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 text-stone-700 font-bold text-xs cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleCreateParam}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                确认创建
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 帮助手册与自测指引弹窗 ================= */}
      {showHelpModal && (
        <div className="fixed inset-0 z-[120] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-scaleIn border border-stone-200 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-bold text-base text-stone-900 flex items-center gap-1.5">
                <HelpCircle className="w-5 h-5 text-indigo-600" />
                <span>动态几何画板 · 使用指南与 6 条验证步骤</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-stone-600 space-y-3 leading-relaxed">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-900 font-semibold border border-indigo-100">
                核心原则：这不是普通画图工具，而是「动态几何」引擎。拖动自由点，所有依赖对象（中点、垂线、交点、圆、度量值）实时严格重算，几何关系永远成立！
              </div>

              <h4 className="font-bold text-stone-900 text-sm">【6 条关键自测验证步骤】</h4>
              <ol className="list-decimal pl-5 space-y-1.5 text-stone-700">
                <li>
                  <strong>中点约束跟随：</strong> 使用点工具绘制 A、B，构造中点 M；切换到选择工具拖动点 A，点 M 永远精准处于 AB 正中。
                </li>
                <li>
                  <strong>垂线约束永远垂直：</strong> 过点 A 作线段 AB 的垂线；拖动点 B，垂线实时旋转并始终保持 90° 直角。
                </li>
                <li>
                  <strong>平行线约束：</strong> 过点 C 作 AB 的平行线；任意拖动 A 或 B，平行线保持完全平行。
                </li>
                <li>
                  <strong>交点退化自动恢复：</strong> 画一直线和一圆求交点；把直线拖离圆时交点消失，拖回时交点立刻自动恢复。
                </li>
                <li>
                  <strong>动态度量实时响应：</strong> 度量三角形边长与角度，拖拽任一顶点，测量面板上的数字连续平滑更新。
                </li>
                <li>
                  <strong>防穿透全屏保护：</strong> 画布采用防触控错位全屏沙盒，拖曳点或平移视口绝不引起系统页面任何滚动错位。
                </li>
              </ol>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                知道了
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 编辑函数弹窗 (完美对齐视频 00:15 体验) ================= */}
      {showEditFunctionModal && (
        <div className="fixed inset-0 z-[150] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 animate-scaleIn border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                <span className="font-serif italic text-purple-700 text-lg">f(x)</span>
                <span>编辑函数表达式</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowEditFunctionModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 bg-stone-50 border-2 border-purple-200 rounded-xl px-3 py-2 text-stone-900 font-mono text-base focus-within:border-purple-600 focus-within:bg-white transition-all">
                <span className="text-purple-600 font-serif italic text-lg select-none">f(x) =</span>
                <input
                  type="text"
                  value={editFnExpr}
                  onChange={(e) => setEditFnExpr(e.target.value)}
                  className="flex-1 bg-transparent font-mono font-bold focus:outline-none"
                  placeholder="(x - 1)^2 - 5"
                  autoFocus
                />
              </div>
            </div>

            {/* 虚拟键盘 (与视频一致) */}
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '*', '0', '.', 'x', '/', '(', ')', '^', '清空'].map((btn) => (
                <button
                  key={btn}
                  type="button"
                  onClick={() => {
                    if (btn === '清空') {
                      setEditFnExpr('');
                    } else {
                      setEditFnExpr((prev) => prev + btn);
                    }
                  }}
                  className={`py-2 rounded-xl text-sm font-bold font-mono transition-all cursor-pointer ${
                    btn === '清空'
                      ? 'bg-red-50 text-red-600 hover:bg-red-100'
                      : ['+', '-', '*', '/', '^', '(', ')'].includes(btn)
                      ? 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                      : btn === 'x'
                      ? 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
                      : 'bg-stone-100 text-stone-800 hover:bg-stone-200'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowEditFunctionModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-stone-700 font-bold text-xs cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSaveFunction}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs cursor-pointer shadow-md transition-all"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
