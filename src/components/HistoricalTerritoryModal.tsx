import React, { useState } from 'react';
import {
  X,
  Compass,
  MapPin,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Globe,
  Landmark,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import {
  DOMESTIC_HISTORICAL_MAPS,
  INTERNATIONAL_EMPIRE_MAPS,
  HistoricalMapEntry,
} from '../data/historicalMapsData';
import { ChineseHistoricalMapViewer } from './ChineseHistoricalMapViewer';

interface HistoricalTerritoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HistoricalTerritoryModal: React.FC<HistoricalTerritoryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'domestic' | 'international'>('domestic');
  const [selectedId, setSelectedId] = useState<string>('cn-qing');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showFullImageModal, setShowFullImageModal] = useState<boolean>(false);
  const [mobileSubTab, setMobileSubTab] = useState<'list' | 'map'>('map');

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showFullImageModal) {
          setShowFullImageModal(false);
        } else if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showFullImageModal, isOpen, onClose]);

  if (!isOpen) return null;

  const currentList = activeTab === 'domestic' ? DOMESTIC_HISTORICAL_MAPS : INTERNATIONAL_EMPIRE_MAPS;
  const selectedTerritory: HistoricalMapEntry =
    currentList.find((item) => item.id === selectedId) || currentList[0];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF8F5] w-full max-w-6xl rounded-2xl border border-[#DED4C3] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] text-[#2C241B]">
        {/* 顶栏：标题与分类切换 */}
        <header className="flex-none px-4 sm:px-6 py-3.5 border-b border-[#E3D8C8] bg-[#F4EFE6] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8C2E22] text-white flex items-center justify-center shadow-xs">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif font-bold text-lg sm:text-xl text-[#231F1B]">
                  历史版图全景库
                </h2>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-[#E8DEC8] text-[#5C4D3E]">
                  权威教材标准 · 真实历史地图与官方疆域四至
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* 国内与国外切换 */}
            <div className="flex items-center bg-[#E5DCCB] p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('domestic');
                  setSelectedId('cn-qing');
                  setZoomLevel(1);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'domestic'
                    ? 'bg-white text-[#8C2E22] shadow-xs'
                    : 'text-[#6A5E52] hover:text-[#1F1B17]'
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
                <span>国内各时期版图</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('international');
                  setSelectedId('world-roman');
                  setZoomLevel(1);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'international'
                    ? 'bg-white text-[#2B4C7E] shadow-xs'
                    : 'text-[#6A5E52] hover:text-[#1F1B17]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>国外帝国形成版图</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#E8DFD0] hover:bg-[#DDD2C0] text-[#594C3F] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              title="关闭"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* 移动端专属二级切换按钮条 */}
        <div className="flex lg:hidden items-center justify-center p-2 bg-[#EFE8DC] border-b border-[#E3D8C8] gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSubTab('list')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              mobileSubTab === 'list'
                ? 'bg-[#8C2E22] text-white shadow-xs'
                : 'bg-white text-[#5C4D3E] hover:bg-[#F5EFE4]'
            }`}
          >
            📜 选择时期版图 ({currentList.length})
          </button>
          <button
            type="button"
            onClick={() => setMobileSubTab('map')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              mobileSubTab === 'map'
                ? 'bg-[#8C2E22] text-white shadow-xs'
                : 'bg-white text-[#5C4D3E] hover:bg-[#F5EFE4]'
            }`}
          >
            🗺️ 查看地图与考点 ({selectedTerritory.name})
          </button>
        </div>

        {/* 主体分栏 */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* 左侧导航列表 */}
          <aside
            className={`w-full lg:w-72 xl:w-80 border-b lg:border-b-0 lg:border-r border-[#E5DAC8] bg-[#F7F3E9] overflow-y-auto p-3 space-y-2 shrink-0 ${
              mobileSubTab === 'list' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="text-[11px] font-bold text-[#7E7062] px-2 py-1 uppercase tracking-wider">
              {activeTab === 'domestic' ? '中华历代疆域与政区' : '世界历史上形成的帝国'}
            </div>
            {currentList.map((item) => {
              const isSelected = item.id === selectedTerritory.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setZoomLevel(1);
                    setMobileSubTab('map');
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-white border-[#8C2E22] text-[#8C2E22] shadow-sm ring-1 ring-[#8C2E22]/20'
                      : 'bg-[#F2ECE0] hover:bg-[#EBE2D4] border-[#E0D4C2] text-[#3A332B]'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="font-serif font-bold text-sm truncate">{item.name}</div>
                    <div className="text-xs text-[#7A6D5E] mt-0.5 truncate">{item.periodTime}</div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-[#8C2E22]' : 'text-[#A09384]'
                    }`}
                  />
                </button>
              );
            })}
          </aside>

          {/* 右侧展示区域 */}
          <main
            className={`flex-1 overflow-y-auto p-4 sm:p-6 bg-[#FAF7F0] space-y-5 ${
              mobileSubTab === 'map' ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* 顶层信息卡片：左侧基本信息，右侧按照要求替换为大字号的“覆盖的地区” */}
            <div className="bg-white p-5 rounded-2xl border border-[#E3D8C8] shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="shrink-0 lg:max-w-xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#8C2E22]/10 text-[#8C2E22]">
                    {selectedTerritory.era}
                  </span>
                  <span className="text-xs text-[#7A6E60] font-mono">{selectedTerritory.periodTime}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E1A16]">
                  {selectedTerritory.name}
                </h1>
                <div className="flex items-center gap-2 mt-2 text-sm text-[#5C4F42]">
                  <MapPin className="w-4 h-4 text-[#A33526]" />
                  <span>统治中心/都城：</span>
                  <strong className="text-[#231F1B] font-bold text-base">{selectedTerritory.capital}</strong>
                </div>
              </div>

              {/* 核心改动：彻底删除原图一红框圈起来的标志性形成事件文字，替换为官方权威覆盖地区大字描述 */}
              <div className="flex-1 w-full bg-[#FCFBF7] p-4 sm:p-5 rounded-2xl border-2 border-[#D9CABB] shadow-2xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E8DFD0]">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#8C2E22]" />
                    <span className="font-bold text-sm text-[#8C2E22]">
                      {selectedTerritory.category === 'domestic'
                        ? '覆盖的地区 · 官方疆域四至标准描述'
                        : '覆盖的地区 · 官方跨洲版图范围描述'}
                    </span>
                  </div>
                  {selectedTerritory.officialTerritoryExtent.continentsCrossed && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-[#2B4C7E]/10 text-[#2B4C7E]">
                      {selectedTerritory.officialTerritoryExtent.continentsCrossed}
                    </span>
                  )}
                </div>

                {/* 字体更大一点，官方中考教材权威表述 */}
                <div className="text-base sm:text-lg font-bold text-[#1E1A16] leading-relaxed">
                  {selectedTerritory.officialTerritoryExtent.fullOfficialText}
                </div>

                {/* 中国各朝代方位分解标签 */}
                {selectedTerritory.category === 'domestic' &&
                  selectedTerritory.officialTerritoryExtent.cardinalPoints && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-3 border-t border-[#EFE8DD] text-xs">
                      {selectedTerritory.officialTerritoryExtent.cardinalPoints.west && (
                        <div className="p-1.5 rounded-lg bg-[#F5EFE4] text-[#3D3227]">
                          <span className="font-bold text-[#8C2E22]">西至：</span>
                          {selectedTerritory.officialTerritoryExtent.cardinalPoints.west}
                        </div>
                      )}
                      {selectedTerritory.officialTerritoryExtent.cardinalPoints.east && (
                        <div className="p-1.5 rounded-lg bg-[#F5EFE4] text-[#3D3227]">
                          <span className="font-bold text-[#8C2E22]">东至：</span>
                          {selectedTerritory.officialTerritoryExtent.cardinalPoints.east}
                        </div>
                      )}
                      {selectedTerritory.officialTerritoryExtent.cardinalPoints.north && (
                        <div className="p-1.5 rounded-lg bg-[#F5EFE4] text-[#3D3227]">
                          <span className="font-bold text-[#8C2E22]">北至：</span>
                          {selectedTerritory.officialTerritoryExtent.cardinalPoints.north}
                        </div>
                      )}
                      {selectedTerritory.officialTerritoryExtent.cardinalPoints.south && (
                        <div className="p-1.5 rounded-lg bg-[#F5EFE4] text-[#3D3227]">
                          <span className="font-bold text-[#8C2E22]">南至：</span>
                          {selectedTerritory.officialTerritoryExtent.cardinalPoints.south}
                        </div>
                      )}
                    </div>
                  )}
              </div>
            </div>

            {/* 核心保障：所有地图标识、城市、行政区、山川、海洋文字100%全中文显示 */}
            <div className="bg-white rounded-2xl border border-[#E0D5C3] shadow-sm overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-[#F4EFE6] border-b border-[#E5DAC8] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#8C2E22]" />
                  <span className="font-serif font-bold text-sm text-[#2D261F]">
                    历史地理定位地图（100%全中文地名与城市标识）
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    className="p-1.5 rounded-lg bg-white hover:bg-[#EBE2D4] border border-[#DDD0BC] text-[#4A3F33] text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="放大地图"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>放大</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    className="p-1.5 rounded-lg bg-white hover:bg-[#EBE2D4] border border-[#DDD0BC] text-[#4A3F33] text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="缩小地图"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                    <span>缩小</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="p-1.5 rounded-lg bg-white hover:bg-[#EBE2D4] border border-[#DDD0BC] text-[#4A3F33] text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="还原比例"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>100%</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFullImageModal(true)}
                    className="p-1.5 rounded-lg bg-[#8C2E22] hover:bg-[#73241A] text-white text-xs flex items-center gap-1 transition-colors cursor-pointer ml-1 shadow-2xs"
                    title="全屏检视"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>全屏大图</span>
                  </button>
                </div>
              </div>

              {/* 纯中文历史地图视窗 */}
              <div className="relative w-full h-[360px] sm:h-[460px] bg-[#EBF3F8] overflow-hidden flex items-center justify-center p-2">
                <ChineseHistoricalMapViewer
                  entry={selectedTerritory}
                  zoomLevel={zoomLevel}
                />

                {/* 右下角都城定位浮标 */}
                <div className="absolute bottom-3 right-3 z-30 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#D5C7B2] shadow-sm text-xs flex items-center gap-1.5 text-[#2C241B]">
                  <span className="w-2 h-2 rounded-full bg-[#8C2E22] animate-pulse"></span>
                  <span className="text-[#6E6050]">统治中心：</span>
                  <strong className="font-bold text-[#8C2E22]">{selectedTerritory.capital}</strong>
                </div>
              </div>
            </div>

            {/* 疆域四至地理实体与考点定位卡片列表（真实地理位置定位与中考考点说明） */}
            <div className="bg-white p-5 rounded-2xl border border-[#E3D8C8] shadow-xs">
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#ECE3D5]">
                <MapPin className="w-4 h-4 text-[#8C2E22]" />
                <h3 className="font-serif font-bold text-base text-[#231F1B]">
                  真实地理位置定位与初中历史核心考点对照
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {selectedTerritory.markers.map((marker, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-[#E8DFD1] bg-[#FAF8F3] hover:border-[#8C2E22]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#EFE8DC] text-[#8C2E22]">
                        {marker.direction || '核心定位'}
                      </span>
                      <span className="text-[11px] text-[#7A6E60]">{marker.modernLocation}</span>
                    </div>
                    <div className="font-serif font-bold text-sm text-[#231F1B]">{marker.name}</div>
                    <div className="text-xs text-[#524538] mt-1 line-clamp-2 leading-relaxed">
                      {marker.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 核心考点举措与历史意义 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-[#E3D8C8] shadow-xs">
                <div className="font-serif font-bold text-sm text-[#8C2E22] mb-2 flex items-center gap-1.5">
                  <Landmark className="w-4 h-4" />
                  <span>核心统治举措与疆域治理制度</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#3E342B] leading-relaxed">
                  {selectedTerritory.coreFeatures.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#8C2E22] font-bold shrink-0">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E3D8C8] shadow-xs">
                <div className="font-serif font-bold text-sm text-[#2B4C7E] mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>历史定位与初中历史考点提炼</span>
                </div>
                <p className="text-xs sm:text-sm text-[#3E342B] leading-relaxed bg-[#F7F9FC] p-3 rounded-xl border border-[#E0E7F2]">
                  {selectedTerritory.significance}
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* 全屏大图检视模式：完全达到浏览器的最边界（0外边距/0内边距），左下角提供退出全屏按钮 */}
      {showFullImageModal && (
        <div className="fixed inset-0 z-[100] w-screen h-screen bg-[#12100E] p-0 m-0 overflow-hidden flex flex-col">
          {/* 右上角快捷退出按钮 */}
          <button
            type="button"
            onClick={() => setShowFullImageModal(false)}
            className="absolute top-4 right-4 z-40 p-2.5 rounded-xl bg-black/60 hover:bg-black/80 text-white/90 hover:text-white border border-white/20 backdrop-blur-md cursor-pointer transition-all shadow-lg"
            title="关闭全屏 (Esc)"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full h-full flex-1">
            <ChineseHistoricalMapViewer
              entry={selectedTerritory}
              zoomLevel={1}
              isFullScreen={true}
              onExitFullScreen={() => setShowFullImageModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoricalTerritoryModal;
