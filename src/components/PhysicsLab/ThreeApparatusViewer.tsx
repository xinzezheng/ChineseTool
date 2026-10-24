import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Apparatus3DType } from '../../types/physics';
import { APPARATUS_METADATA, create3DApparatusModel, Apparatus3DInstance } from './apparatus3DModels';
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  X,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';

interface ThreeApparatusViewerProps {
  apparatusType: Apparatus3DType;
  onClose?: () => void;
  isModal?: boolean;
}

export const ThreeApparatusViewer: React.FC<ThreeApparatusViewerProps> = ({
  apparatusType,
  onClose,
  isModal = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const currentModelRef = useRef<Apparatus3DInstance | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const [activePartIndex, setActivePartIndex] = useState<number | null>(null);

  const meta = APPARATUS_METADATA[apparatusType] || APPARATUS_METADATA.general;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. 场景创建（纯白实验室高光环境）
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0xffffff);

    // 2. 摄影室标准光照（为白色背景专门校准对比度与阴影）
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.4);
    mainLight.position.set(5, 9, 6);
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xbfdbfe, 0.9);
    fillLight.position.set(-6, 4, -4);
    scene.add(fillLight);

    const softBottomLight = new THREE.DirectionalLight(0xfef08a, 0.4);
    softBottomLight.position.set(0, -5, 2);
    scene.add(softBottomLight);

    // 3. 极淡实验室地面微网格与柔和地表阴影环
    const gridHelper = new THREE.GridHelper(10, 20, 0x94a3b8, 0xe2e8f0);
    gridHelper.position.y = -1.6;
    scene.add(gridHelper);

    // 4. 固定观察相机（停在经典 45° 工整透视视角，不自动旋转）
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(4.2, 2.8, 5.2);
    cameraRef.current = camera;

    // 5. 渲染器配置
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

    // 6. 轨道控制器（视角默认静止停靠，绝不自主转动，仅供用户鼠标/触控交互）
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = false; // 严禁视角自动转动
    controls.maxDistance = 14;
    controls.minDistance = 1.8;
    controlsRef.current = controls;

    // 7. 载入 3D 模型实体
    const modelInstance = create3DApparatusModel(apparatusType);
    modelInstance.group.position.y = 0;
    scene.add(modelInstance.group);
    currentModelRef.current = modelInstance;

    // 8. 实时时钟循环（仅驱使内部活动部件如火焰、表针运动，视角稳稳停驻）
    const clock = new THREE.Clock();
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // 如果器材本身具备动态组件（如酒精灯火焰、秒表秒针、转动滑轮、微摆小磁针），自动平滑运转
      if (modelInstance.update) {
        modelInstance.update(time, delta);
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 视口响应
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
      if (currentModelRef.current) {
        currentModelRef.current.group.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach((m) => m.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
        scene.remove(currentModelRef.current.group);
      }
    };
  }, [apparatusType]);

  // 复位视角
  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(4.2, 2.8, 5.2);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  // 缩放控制
  const handleZoom = (delta: number) => {
    if (cameraRef.current && controlsRef.current) {
      const dir = cameraRef.current.position.clone().normalize();
      cameraRef.current.position.addScaledVector(dir, delta);
      controlsRef.current.update();
    }
  };

  return (
    <div
      className={`relative w-full h-full flex flex-col bg-white text-slate-900 rounded-2xl border-2 border-slate-200 shadow-2xl overflow-hidden select-none ${
        isModal ? 'max-h-[92vh]' : ''
      }`}
    >
      {/* 顶部白底工整标题栏 */}
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-slate-200 bg-slate-50 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {meta.name}
              </h3>
              <span className="text-xs font-bold text-blue-700 bg-blue-100/70 px-2.5 py-0.5 rounded-full border border-blue-200">
                1:1 实验器材模型
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 mt-0.5">{meta.specs}</p>
          </div>
        </div>

        {/* 视角控制工具 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetCamera}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-black font-bold text-xs transition-colors cursor-pointer shadow-xs"
            title="复位视角"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>视角复位</span>
          </button>

          <button
            onClick={() => handleZoom(-0.8)}
            className="p-2 rounded-xl bg-white border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-black transition-colors cursor-pointer shadow-xs"
            title="拉近放大"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleZoom(0.8)}
            className="p-2 rounded-xl bg-white border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-black transition-colors cursor-pointer shadow-xs"
            title="拉远缩小"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-slate-300 hover:border-rose-500 text-slate-500 hover:text-rose-600 transition-colors cursor-pointer ml-1 shadow-xs"
              title="关闭"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 3D 纯白渲染画布区 */}
      <div className="flex-1 relative min-h-[360px] w-full bg-white">
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing block" />

        {/* 底部悬浮提示 */}
        <div className="absolute bottom-4 left-5 flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white/95 px-3.5 py-1.5 rounded-xl border border-slate-300 shadow-sm pointer-events-none backdrop-blur-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <span>视角稳定停驻 · 按住鼠标左键可手动 360° 多角度查看</span>
        </div>
      </div>

      {/* 底部工整部件解析与操作要领 */}
      <div className="bg-slate-50 border-t border-slate-200 p-5 space-y-4">
        {/* 部件卡片 */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>核心构造与部件识别：</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {meta.parts.map((p, idx) => (
              <div
                key={idx}
                onClick={() => setActivePartIndex(activePartIndex === idx ? null : idx)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activePartIndex === idx
                    ? 'bg-blue-50 border-blue-500 shadow-xs ring-2 ring-blue-500/20'
                    : 'bg-white border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 truncate">{p.name}</div>
                <div className="text-[11px] font-medium text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 课本规范操作要求 */}
        <div className="bg-white rounded-xl p-3.5 border border-slate-200 text-xs text-slate-800 space-y-1.5 shadow-xs">
          <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
            <Info className="w-4 h-4 text-amber-600" />
            <span>使用规范与注意事项：</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-700">
            {meta.usageTips.map((tip, i) => (
              <div key={i} className="flex items-start gap-1.5 font-medium">
                <span className="text-blue-600 font-bold">·</span>
                <span className="leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
