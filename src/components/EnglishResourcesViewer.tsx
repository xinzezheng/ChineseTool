import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Upload,
  Video,
  FileText,
  BookOpen,
  Play,
  Trash2,
  CheckCircle2,
  FolderOpen,
  HardDrive,
  FolderSync,
  HelpCircle,
  Film,
  Monitor,
  Cpu,
  Clock,
  ExternalLink,
  ShieldCheck,
  RotateCw,
} from 'lucide-react';
import {
  EnglishResourceCategory,
  EnglishResourceItem,
  extractUnitNumberFromTitle,
  detectCategoryFromFileName,
} from '../data/englishResourcesData';
import { RainbowVideoPlayer } from './RainbowVideoPlayer';
import {
  getClientDeviceProfile,
  saveLastDirectoryHandle,
  getLastDirectoryHandle,
  verifyHandlePermission,
  clearLastDirectoryHandle,
  DeviceProfile,
} from '../utils/localFileStorage';

interface EnglishResourcesViewerProps {
  onBack: () => void;
}

const STORAGE_KEY = 'learning_english_local_resources_v3';
const FOLDER_NAME_KEY = 'learning_english_folder_name_v3';

export const EnglishResourcesViewer: React.FC<EnglishResourcesViewerProps> = ({ onBack }) => {
  // 严格三种分类：'word' (单词-视频) | 'text' (课文) | 'sunshine' (阳光学评)
  const [activeTab, setActiveTab] = useState<EnglishResourceCategory>('word');

  // 1. 终端设备型号与硬件标识编号识别
  const [deviceProfile] = useState<DeviceProfile>(() => getClientDeviceProfile());

  // 资源索引列表（仅存元数据，不存大体积视频实体，零云端存储）
  const [resources, setResources] = useState<EnglishResourceItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((item: EnglishResourceItem) => ({
            ...item,
            mediaUrl: undefined, // 启动时清理失效的旧 blob url
          }));
        }
      }
    } catch {
      // ignore
    }
    return [];
  });

  // 上次绑定的桌面专属文件夹名称
  const [lastSavedPath, setLastSavedPath] = useState<string>(() => {
    return localStorage.getItem(FOLDER_NAME_KEY) || '';
  });

  // 内存临时索引映射：fileName -> { file: File, objectUrl?: string }
  const memoryIndexRef = useRef<Map<string, { file: File; objectUrl?: string }>>(new Map());

  // 本地 FileSystemDirectoryHandle（利用 IndexedDB 持久化）
  const dirHandleRef = useRef<FileSystemDirectoryHandle | null>(null);

  // 目录连接就绪状态
  const [isPathConnected, setIsPathConnected] = useState<boolean>(false);
  // 是否正在自动尝试恢复上次路径
  const [isRestoringPath, setIsRestoringPath] = useState<boolean>(false);

  // 当前正在播放的视频对象
  const [activeVideoItem, setActiveVideoItem] = useState<{
    id: string;
    title: string;
    url: string;
  } | null>(null);

  // 消息提示
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // 是否展示“桌面放置区使用指引”
  const [showGuide, setShowGuide] = useState<boolean>(false);

  // HTML5 File API 元素引用
  const multiFileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const singleVideoInputRef = useRef<HTMLInputElement>(null);
  const pendingPlayItemRef = useRef<EnglishResourceItem | null>(null);

  // 索引元数据本地持久化
  useEffect(() => {
    try {
      const lightweight = resources.map(({ mediaUrl, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweight));
    } catch {
      // ignore
    }
  }, [resources]);

  const showNotice = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // 2. 初始化时：自动检测该设备上一次关联的本地路径（通过 IndexedDB），实现“再次打开就还是用上次路径”
  useEffect(() => {
    let isMounted = true;
    const restoreSavedHandle = async () => {
      setIsRestoringPath(true);
      try {
        const savedHandle = await getLastDirectoryHandle();
        if (savedHandle && isMounted) {
          dirHandleRef.current = savedHandle;
          const hasPerm = await verifyHandlePermission(savedHandle, false);
          if (hasPerm) {
            // 权限依然有效，自动无缝挂载恢复
            await reloadFilesFromHandle(savedHandle, false);
            if (isMounted) setIsPathConnected(true);
          } else {
            // 需要用户手势授权一次以唤醒
            if (isMounted) setIsPathConnected(false);
          }
        }
      } catch (err) {
        console.warn('检查上次本地路径失败:', err);
      } finally {
        if (isMounted) setIsRestoringPath(false);
      }
    };

    restoreSavedHandle();
    return () => {
      isMounted = false;
    };
  }, []);

  // 从 Handle 遍历读取文件并构建内存索引
  const reloadFilesFromHandle = async (handle: FileSystemDirectoryHandle, showToast = true) => {
    try {
      const collectedFiles: File[] = [];
      // @ts-ignore
      for await (const entry of handle.values()) {
        if (entry.kind === 'file') {
          const file = await entry.getFile();
          collectedFiles.push(file);
        }
      }
      buildMemoryIndexAndMergeResources(collectedFiles, handle.name);
      setIsPathConnected(true);
      if (showToast) {
        showNotice(`已成功连通设备上次关联的本地路径【${handle.name}】！共载入 ${collectedFiles.length} 个音视频文件，无需重复上传。`);
      }
    } catch (err) {
      console.warn('读取 handle 异常:', err);
    }
  };

  // 用户点击“一键连通上次本地路径”
  const handleReconnectLastPath = async () => {
    if (!dirHandleRef.current) {
      // 如果没有句柄，直接打开文件夹选择器
      handleConnectDirectory();
      return;
    }

    try {
      const granted = await verifyHandlePermission(dirHandleRef.current, true);
      if (granted) {
        await reloadFilesFromHandle(dirHandleRef.current, true);
      } else {
        // 重新选择
        handleConnectDirectory();
      }
    } catch {
      handleConnectDirectory();
    }
  };

  // 3. 基于 HTML5 File API 建立内存中的临时索引：解析选定文件的路径或对象URL，不将大文件存入应用数据库
  const buildMemoryIndexAndMergeResources = (files: FileList | File[], sourceFolderName?: string) => {
    if (!files || files.length === 0) return;

    const newItems: EnglishResourceItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      // 建立内存临时索引 (不存后端/数据库，只在当前会话的内存 Map 中)
      const objUrl = URL.createObjectURL(file);
      memoryIndexRef.current.set(file.name, {
        file,
        objectUrl: objUrl,
      });

      const category = detectCategoryFromFileName(file.name, file.type);
      const unitNum = extractUnitNumberFromTitle(file.name);
      const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '');

      // 合并到元数据索引
      const existing = resources.find((r) => r.fileName === file.name);
      if (!existing) {
        newItems.push({
          id: `local-item-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          title: cleanTitle,
          fileName: file.name,
          category,
          unitNumber: unitNum,
          type: category === 'word' ? 'video' : file.type.startsWith('audio/') ? 'audio' : 'text',
          fileSize: sizeStr,
          description: `保存在本地放置区 · ${sizeStr}`,
          lastModified: file.lastModified,
          createdAt: Date.now(),
        });
      } else {
        existing.fileSize = sizeStr;
      }
    }

    if (sourceFolderName) {
      setLastSavedPath(sourceFolderName);
      localStorage.setItem(FOLDER_NAME_KEY, sourceFolderName);
    }

    if (newItems.length > 0) {
      setResources((prev) => [...prev, ...newItems]);
      showNotice(
        `成功构建本地内存索引！批量导入 ${newItems.length} 个本地资源，文件 100% 保留在您的电脑中，已自动归类与排序。`
      );
    } else {
      showNotice('已为所选本地文件重新建立内存索引映射，可直接在站内点播！');
    }
  };

  // HTML5 File API 多文件选择器处理事件（选择多个音视频）
  const handleMultiFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    buildMemoryIndexAndMergeResources(files);
    if (multiFileInputRef.current) multiFileInputRef.current.value = '';
  };

  // 文件夹选择器处理（webkitdirectory 兼容模式）
  const handleFolderInputSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const firstPath = files[0].webkitRelativePath;
    const detectedDirName = firstPath ? firstPath.split('/')[0] : '桌面专属文件夹';
    buildMemoryIndexAndMergeResources(files, detectedDirName);
    setIsPathConnected(true);
    if (folderInputRef.current) folderInputRef.current.value = '';
  };

  // 关联桌面专属文件夹（利用 File System Access API 并持久化句柄到 IndexedDB）
  const handleConnectDirectory = async () => {
    if ('showDirectoryPicker' in window) {
      try {
        // @ts-ignore
        const dirHandle: FileSystemDirectoryHandle = await window.showDirectoryPicker({
          mode: 'read',
        });
        dirHandleRef.current = dirHandle;
        // 保存到 IndexedDB，供下次再打开时直接复用该路径
        await saveLastDirectoryHandle(dirHandle);
        await reloadFilesFromHandle(dirHandle, true);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') return;
        console.warn('showDirectoryPicker 受限，降级为 HTML5 文件夹选择:', err);
      }
    }

    // 降级使用 HTML5 webkitdirectory 文件夹选择
    if (folderInputRef.current) {
      folderInputRef.current.click();
    }
  };

  // 站内点播视频
  const handlePlayVideo = (item: EnglishResourceItem) => {
    // 1. 先从内存临时索引中寻找 Object URL
    const memoryCached = memoryIndexRef.current.get(item.fileName);
    if (memoryCached) {
      const playUrl = memoryCached.objectUrl || URL.createObjectURL(memoryCached.file);
      setActiveVideoItem({
        id: item.id,
        title: item.title,
        url: playUrl,
      });
      return;
    }

    // 2. 若内存中无索引但存在已授权的持久化 Handle，从本地路径直接读取
    if (dirHandleRef.current) {
      dirHandleRef.current
        .getFileHandle(item.fileName)
        .then((fileHandle) => fileHandle.getFile())
        .then((file) => {
          const url = URL.createObjectURL(file);
          memoryIndexRef.current.set(item.fileName, { file, objectUrl: url });
          setActiveVideoItem({
            id: item.id,
            title: item.title,
            url,
          });
        })
        .catch(() => {
          promptSingleFilePicker(item);
        });
      return;
    }

    // 3. 提示通过文件选择器激活该视频
    promptSingleFilePicker(item);
  };

  // 单个本地文件选择唤醒
  const promptSingleFilePicker = (item: EnglishResourceItem) => {
    pendingPlayItemRef.current = item;
    if (singleVideoInputRef.current) {
      singleVideoInputRef.current.click();
    }
  };

  const handleSingleVideoSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    memoryIndexRef.current.set(file.name, { file, objectUrl: url });

    const targetItem = pendingPlayItemRef.current;
    if (targetItem) {
      memoryIndexRef.current.set(targetItem.fileName, { file, objectUrl: url });
      setActiveVideoItem({
        id: targetItem.id,
        title: targetItem.title,
        url,
      });
      pendingPlayItemRef.current = null;
    } else {
      setActiveVideoItem({
        id: `single-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ''),
        url,
      });
    }

    if (singleVideoInputRef.current) singleVideoInputRef.current.value = '';
  };

  // 删除单项索引
  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setResources((prev) => prev.filter((r) => r.id !== id));
    if (activeVideoItem?.id === id) {
      setActiveVideoItem(null);
    }
  };

  // 清空本端所有本地索引与路径记录
  const handleClearAll = async () => {
    if (window.confirm('确认清空当前设备上的本地路径与索引记录吗？（注意：这完全不会影响您本地电脑里的原视频文件）')) {
      setResources([]);
      setLastSavedPath('');
      setIsPathConnected(false);
      memoryIndexRef.current.clear();
      dirHandleRef.current = null;
      await clearLastDirectoryHandle();
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(FOLDER_NAME_KEY);
      setActiveVideoItem(null);
      showNotice('已清除本端本地路径与索引记录。', 'info');
    }
  };

  // 严格按单元数字排序（升序）
  const filteredAndSortedList = useMemo(() => {
    const list = resources.filter((item) => item.category === activeTab);
    return list.sort((a, b) => {
      const unitA = a.unitNumber ?? extractUnitNumberFromTitle(a.title);
      const unitB = b.unitNumber ?? extractUnitNumberFromTitle(b.title);
      if (unitA !== unitB) {
        return unitA - unitB;
      }
      return a.title.localeCompare(b.title, 'zh-CN');
    });
  }, [resources, activeTab]);

  return (
    <div className="min-h-screen w-full bg-[#FBF9F5] text-[#241F1A] font-serif flex flex-col selection:bg-[#8C2E22]/15 selection:text-[#8C2E22]">
      {/* 顶栏操作区 */}
      <header className="w-full h-14 px-4 sm:px-8 border-b border-[#E8DFC9] bg-[#FAF6EC] flex items-center justify-between shrink-0 font-sans">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-[#4D4236] bg-[#EFE7DA] hover:bg-[#E5DCCF] border border-[#DDD0BE] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
          <span>返回工具箱</span>
        </button>

        <div className="flex items-center gap-2">
          {resources.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs text-[#9E8B79] hover:text-red-700 px-2 py-1 rounded transition-colors cursor-pointer flex items-center gap-1"
              title="仅清空本站内的索引，不会删除电脑文件"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">清空索引</span>
            </button>
          )}

          {/* HTML5 File API：批量多选视频与音频文件 */}
          <button
            type="button"
            onClick={() => multiFileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-[#55473A] bg-[#EFE7DA] hover:bg-[#E2D8C7] border border-[#DDD0BE] transition-colors cursor-pointer"
            title="通过HTML5 File API在本地多选视频/音频，内存即时索引"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>批量选音视频</span>
          </button>

          {/* 关联桌面专属文件夹按钮（持久化路径） */}
          <button
            type="button"
            onClick={handleConnectDirectory}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-white bg-[#8C2E22] hover:bg-[#732319] transition-colors cursor-pointer shadow-xs"
          >
            <HardDrive className="w-4 h-4" />
            <span>关联桌面文件夹</span>
          </button>

          {/* HTML5 原生文件选择器（隐藏） */}
          <input
            ref={multiFileInputRef}
            type="file"
            multiple
            accept="video/*,audio/*,.txt,.pdf,.doc,.docx"
            onChange={handleMultiFilesSelected}
            className="hidden"
          />
          <input
            ref={folderInputRef}
            type="file"
            // @ts-ignore
            webkitdirectory="true"
            directory="true"
            multiple
            onChange={handleFolderInputSelected}
            className="hidden"
          />
          <input
            ref={singleVideoInputRef}
            type="file"
            accept="video/*,audio/*"
            onChange={handleSingleVideoSelected}
            className="hidden"
          />
        </div>
      </header>

      {/* 设备终端识别与上次路径状态横幅 */}
      <div className="w-full bg-[#F3ECE0] border-b border-[#E3D6C1] px-4 sm:px-8 py-2 text-xs font-sans text-[#524436] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Monitor className="w-3.5 h-3.5 text-[#8C2E22]" />
          <span className="font-semibold text-[#29221B]">
            终端识别：{deviceProfile.deviceModel}
          </span>
          <span className="px-1.5 py-0.2 rounded bg-white/80 border border-[#DACBB4] font-mono text-[11px] text-[#786450]">
            编号 {deviceProfile.deviceId}
          </span>
        </div>

        {/* 上次路径记忆与一键唤醒状态 */}
        <div className="flex items-center gap-2">
          {lastSavedPath ? (
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8C2E22]" />
              <span>上次本地路径：<strong className="text-[#2C231B]">{lastSavedPath}</strong></span>
              {isPathConnected ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                  <ShieldCheck className="w-3 h-3" />
                  已就绪
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleReconnectLastPath}
                  disabled={isRestoringPath}
                  className="inline-flex items-center gap-1 px-2.5 py-0.8 rounded-md bg-[#8C2E22] hover:bg-[#732319] text-white font-bold text-[11px] transition-colors cursor-pointer shadow-xs"
                >
                  <RotateCw className={`w-3 h-3 ${isRestoringPath ? 'animate-spin' : ''}`} />
                  <span>一键连通上次路径</span>
                </button>
              )}
            </div>
          ) : (
            <span className="text-[#7A6B5B]">尚未绑定桌面专属路径</span>
          )}
        </div>
      </div>

      {/* 主体区 */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col font-sans">
        {/* 顶部标题 */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#231E18]">
                英语资料分类中心（本地直连直播）
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                HTML5 File API · 0 上传
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#736555] mt-1">
              基于设备识别记住本地路径，下次打开无需重新上传，直接在站内解析并播放您本地的视频！
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            className="text-xs text-[#8C2E22] hover:underline flex items-center gap-1 cursor-pointer font-semibold self-start sm:self-auto"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showGuide ? '收起使用说明' : '本地放置区使用说明'}</span>
          </button>
        </div>

        {/* 通知消息 */}
        {notification && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notification.message}</span>
          </div>
        )}

        {/* 桌面专属放置区使用指引 */}
        {showGuide && (
          <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-[#FAF5E8] border border-[#E5D7BE] text-[#44382B] text-xs sm:text-sm space-y-2.5">
            <div className="flex items-center justify-between font-bold text-[#2E241A] text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-[#8C2E22]" />
                <span>基于 HTML5 File API 的本地专属放置区机制</span>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="text-xs text-[#8C7B6B] hover:text-[#2E241A] cursor-pointer"
              >
                收起
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="bg-white/80 border border-[#E3D4BC] rounded-xl p-3">
                <div className="font-bold text-[#8C2E22] mb-1">1. 桌面专属文件夹</div>
                <div className="text-xs text-[#635545] leading-relaxed">
                  在电脑桌面新建一个文件夹（例如 <span className="font-mono font-bold text-[#241F1A]">英语中考视频库</span>），放入视频和音频。
                </div>
              </div>
              <div className="bg-white/80 border border-[#E3D4BC] rounded-xl p-3">
                <div className="font-bold text-[#8C2E22] mb-1">2. 站内批量内存索引</div>
                <div className="text-xs text-[#635545] leading-relaxed">
                  点击顶部「关联桌面文件夹」或「批量选音视频」，通过 HTML5 File API 瞬间建立本地临时索引，视频无需上传云端。
                </div>
              </div>
              <div className="bg-white/80 border border-[#E3D4BC] rounded-xl p-3">
                <div className="font-bold text-[#8C2E22] mb-1">3. 终端识别·自动复用</div>
                <div className="text-xs text-[#635545] leading-relaxed">
                  系统识别您的设备型号与编号，再次打开自动尝试复用上次的本地路径，直接在站内点播！
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 仅保留要求的三种分类标签：单词、课文、阳光学评 */}
        <div className="flex items-center gap-2 p-1.5 bg-[#EFE7DA] border border-[#DFD3C0] rounded-xl mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('word')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'word'
                ? 'bg-white text-[#8C2E22] shadow-xs'
                : 'text-[#5C5043] hover:text-[#231E18] hover:bg-white/40'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>单词（视频格式）</span>
            <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-[#F4EDE0]">
              {resources.filter((r) => r.category === 'word').length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('text')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'text'
                ? 'bg-white text-[#8C2E22] shadow-xs'
                : 'text-[#5C5043] hover:text-[#231E18] hover:bg-white/40'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>课文</span>
            <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-[#F4EDE0]">
              {resources.filter((r) => r.category === 'text').length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sunshine')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'sunshine'
                ? 'bg-white text-[#8C2E22] shadow-xs'
                : 'text-[#5C5043] hover:text-[#231E18] hover:bg-white/40'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>阳光学评</span>
            <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-[#F4EDE0]">
              {resources.filter((r) => r.category === 'sunshine').length}
            </span>
          </button>
        </div>

        {/* 站内彩虹视频播放器 */}
        {activeVideoItem && (
          <div className="mb-6 bg-white border border-[#D5C7B2] rounded-2xl p-4 sm:p-5 shadow-md animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#8C2E22] text-white text-xs font-bold">
                  本地站内播放
                </span>
                <span className="text-sm font-bold text-[#231F1B]">
                  {activeVideoItem.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoItem(null)}
                className="text-xs text-[#7A6C5B] hover:text-[#8C2E22] px-2 py-1 rounded hover:bg-[#F3ECE0] transition-colors cursor-pointer"
              >
                关闭播放器
              </button>
            </div>

            <RainbowVideoPlayer
              src={activeVideoItem.url}
              title={activeVideoItem.title}
              onClose={() => setActiveVideoItem(null)}
              onSelectLocalFile={() => {
                pendingPlayItemRef.current = resources.find((r) => r.id === activeVideoItem.id) || null;
                singleVideoInputRef.current?.click();
              }}
            />
          </div>
        )}

        {/* 资料卡片列表 */}
        {filteredAndSortedList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredAndSortedList.map((item) => {
              const isWord = item.category === 'word';
              const hasMemoryIndex = memoryIndexRef.current.has(item.fileName);

              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#E3D8C6] rounded-xl p-4 flex flex-col justify-between hover:border-[#8C2E22]/60 hover:shadow-xs transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded bg-[#8C2E22]/10 text-[#8C2E22] text-xs font-bold font-mono">
                        {item.unitNumber !== 999 ? `Unit ${item.unitNumber}` : '资料'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteItem(item.id, e)}
                        className="text-[#B0A294] hover:text-red-600 p-1 cursor-pointer transition-colors"
                        title="删除该索引"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h3 className="font-bold text-[#231E18] text-sm sm:text-base line-clamp-2 mb-1.5" title={item.title}>
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#7C6E5E] line-clamp-2 mb-3">
                      {item.description || item.fileName}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0E8DC] flex items-center justify-between">
                    <span className="text-[11px] text-[#9A8A7A] flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          hasMemoryIndex || isPathConnected ? 'bg-emerald-500' : 'bg-amber-400'
                        }`}
                      />
                      <span>{hasMemoryIndex || isPathConnected ? '就绪可播' : '本地待连接'}</span>
                    </span>

                    {/* 单词（视频）播放 */}
                    {isWord && (
                      <button
                        type="button"
                        onClick={() => handlePlayVideo(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#8C2E22] hover:bg-[#732319] text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>站内播放</span>
                      </button>
                    )}

                    {/* 非视频类文件 */}
                    {!isWord && (
                      <button
                        type="button"
                        onClick={() => {
                          const cached = memoryIndexRef.current.get(item.fileName);
                          if (cached) {
                            const u = cached.objectUrl || URL.createObjectURL(cached.file);
                            window.open(u, '_blank');
                          } else {
                            promptSingleFilePicker(item);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5C5043] hover:bg-[#443B31] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        <span>查看文件</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* 空状态：引导用户批量选择本地文件或关联桌面文件夹 */
          <div className="w-full py-16 px-4 bg-white border border-dashed border-[#D5C7B2] rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#FAF6EC] border border-[#E8DEC9] flex items-center justify-center text-[#8C2E22] mb-3">
              <HardDrive className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-[#231E18] mb-1">
              暂无「{activeTab === 'word' ? '单词' : activeTab === 'text' ? '课文' : '阳光学评'}」资料
            </h3>
            <p className="text-xs text-[#7C6E5E] max-w-md mb-5 leading-relaxed">
              支持在本地直接批量多选视频/音频，或者关联桌面专属文件夹。系统会自动记住本设备路径，再次打开即可直接点播，无需上传服务器。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => multiFileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#55473A] bg-[#EFE7DA] hover:bg-[#E2D8C7] border border-[#DDD0BE] transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>批量选择本地音视频</span>
              </button>
              <button
                type="button"
                onClick={handleConnectDirectory}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#8C2E22] hover:bg-[#732319] transition-colors cursor-pointer shadow-xs"
              >
                <HardDrive className="w-4 h-4" />
                <span>关联桌面专属文件夹</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
