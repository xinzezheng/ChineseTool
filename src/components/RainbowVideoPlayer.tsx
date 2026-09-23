import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Maximize2, Minimize2, Volume2, VolumeX, AlertCircle, Upload } from 'lucide-react';

interface RainbowVideoPlayerProps {
  src?: string;
  title: string;
  onClose?: () => void;
  onSelectLocalFile?: () => void;
}

export const RainbowVideoPlayer: React.FC<RainbowVideoPlayerProps> = ({
  src,
  title,
  onClose,
  onSelectLocalFile,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasError, setHasError] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 当 src 改变时重置状态
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setHasError(!src);
  }, [src]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current || hasError || !src) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.warn('播放失败:', err);
          setIsPlaying(false);
        });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration || 0);
    setHasError(false);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMute = !isMuted;
    videoRef.current.muted = newMute;
    setIsMuted(newMute);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!videoRef.current) return;
    videoRef.current.volume = val;
    setVolume(val);
    if (val === 0) {
      setIsMuted(true);
      videoRef.current.muted = true;
    } else if (isMuted) {
      setIsMuted(false);
      videoRef.current.muted = false;
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  };

  const formatSeconds = (sec: number) => {
    if (isNaN(sec) || !isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg select-none group flex items-center justify-center"
    >
      {/* 错误或空源友善提示：防止抛出 The element has no supported sources */}
      {(!src || hasError) ? (
        <div className="absolute inset-0 bg-[#1A1612] text-white flex flex-col items-center justify-center p-6 text-center z-20">
          <AlertCircle className="w-10 h-10 text-amber-400 mb-2.5" />
          <h4 className="text-sm sm:text-base font-bold text-amber-200 mb-1">
            本地视频源需要连接
          </h4>
          <p className="text-xs text-zinc-400 max-w-sm mb-4 leading-relaxed">
            该视频保存在您的电脑本地。由于浏览器安全保护，刷新后需要点击关联或直接选取该文件播放。
          </p>
          {onSelectLocalFile && (
            <button
              type="button"
              onClick={onSelectLocalFile}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#8C2E22] hover:bg-[#732319] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>选择此本地视频播放</span>
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="mt-2 text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
            >
              关闭
            </button>
          )}
        </div>
      ) : (
        /* 正常视频元素：只在有 src 且无错误时渲染 */
        <video
          ref={videoRef}
          src={src}
          onClick={togglePlay}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onError={() => setHasError(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-contain cursor-pointer"
          playsInline
        />
      )}

      {/* 居中大播放按钮（暂停且未报错时展示） */}
      {!isPlaying && !hasError && src && (
        <button
          type="button"
          onClick={togglePlay}
          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-105 shadow-xl cursor-pointer z-10"
          title="播放"
        >
          <Play className="w-8 h-8 fill-white translate-x-0.5" />
        </button>
      )}

      {/* 顶栏视频标题 */}
      <div
        className={`absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between text-white text-xs sm:text-sm font-sans transition-opacity duration-300 z-10 ${
          showControls || !isPlaying ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <span className="font-semibold truncate max-w-md">{title}</span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded bg-white/20 hover:bg-white/30 text-white text-xs cursor-pointer transition-colors"
          >
            关闭播放
          </button>
        )}
      </div>

      {/* 极简底栏控制条 */}
      {!hasError && src && (
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/85 via-black/50 to-transparent text-white transition-opacity duration-300 flex flex-col gap-2 z-10 ${
            showControls || !isPlaying ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* 进度条 */}
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 bg-white/30 hover:bg-white/40 rounded-lg appearance-none cursor-pointer accent-[#A33526]"
            />
          </div>

          {/* 按钮行 */}
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="p-1 hover:text-[#FFA07A] transition-colors cursor-pointer"
                title={isPlaying ? '暂停' : '播放'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current" />
                )}
              </button>

              {/* 音量控制 */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-1 hover:text-[#FFA07A] transition-colors cursor-pointer"
                  title={isMuted ? '取消静音' : '静音'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 h-1 bg-white/30 rounded appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* 时间显示 */}
              <span className="text-[11px] text-zinc-300 font-mono">
                {formatSeconds(currentTime)} / {formatSeconds(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* 全屏切换 */}
              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-1.5 rounded hover:bg-white/20 transition-colors cursor-pointer"
                title={isFullscreen ? '退出全屏' : '全屏播放'}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-5 h-5" />
                ) : (
                  <Maximize2 className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
