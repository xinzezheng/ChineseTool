import React, { useState, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  FileText,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Image as ImageIcon,
  Edit3
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { toPng, toJpeg } from 'html-to-image';
import {
  HistoryKnowledgeItem,
  WORLD_HISTORY_LESSONS,
} from '../data/historyKnowledgeSummaryData';

interface HistoryKnowledgeA4ExportProps {
  selectedItems: HistoryKnowledgeItem[];
  onBack: () => void;
}

// 智能分框算法
function parseKnowledgeTextToCleanBoxes(text: string) {
  const result: { label?: string; value?: string; content: string }[] = [];
  const rawParagraphs = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);

  let i = 0;
  while (i < rawParagraphs.length) {
    const line = rawParagraphs[i];

    const bullets: string[] = [];
    let j = i + 1;
    while (j < rawParagraphs.length) {
      const nextLine = rawParagraphs[j];
      if (/^(\d+[\.、\)]|[①②③④⑤⑥⑦⑧⑨⑩]|\*|\-|•)/.test(nextLine)) {
        bullets.push(nextLine);
        j++;
      } else {
        break;
      }
    }

    if (bullets.length > 0) {
      const colonMatch = line.match(/^([^：:]{2,25})[：:](.*)$/);
      const fullContent = [line, ...bullets].join('\n');
      if (colonMatch) {
        result.push({
          label: colonMatch[1] + '：',
          value: colonMatch[2] ? colonMatch[2] + '\n' + bullets.join('\n') : bullets.join('\n'),
          content: fullContent
        });
      } else {
        result.push({
          content: fullContent
        });
      }
      i = j;
      continue;
    }

    const commaParts = line.split(/[，,；;]/).map((s) => s.trim()).filter(Boolean);
    const partsWithColon = commaParts.filter((s) => /[:：]/.test(s));

    if (partsWithColon.length >= 2 && partsWithColon.length === commaParts.length) {
      for (const part of commaParts) {
        const cMatch = part.match(/^([^：:]{2,25})[：:](.*)$/);
        if (cMatch) {
          result.push({
            label: cMatch[1] + '：',
            value: cMatch[2],
            content: part
          });
        } else {
          result.push({
            content: part
          });
        }
      }
      i++;
      continue;
    }

    const colonMatch = line.match(/^([^：:]{2,25})[：:](.*)$/);
    if (colonMatch) {
      result.push({
        label: colonMatch[1] + '：',
        value: colonMatch[2],
        content: line
      });
    } else {
      result.push({
        content: line
      });
    }
    i++;
  }

  return result;
}

export const HistoryKnowledgeA4Export: React.FC<HistoryKnowledgeA4ExportProps> = ({
  selectedItems,
  onBack
}) => {
  // 用户可自行更改的大标题
  const [docTitle, setDocTitle] = useState<string>('初中世界历史核心考点');

  // 当前预览缩放比例
  const [zoomScale, setZoomScale] = useState<number>(0.9);
  // 每页容纳条目数量密度 (1~3，默认智能分页 2 条)
  const [itemsPerPage, setItemsPerPage] = useState<number>(2);
  // 导出处理中的状态提示
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string>('');

  // 页面 DOM 引用列表
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 智能划分 A4 分页
  const pagedItems = useMemo(() => {
    if (selectedItems.length === 0) return [];
    const pages: HistoryKnowledgeItem[][] = [];
    for (let i = 0; i < selectedItems.length; i += itemsPerPage) {
      pages.push(selectedItems.slice(i, i + itemsPerPage));
    }
    return pages;
  }, [selectedItems, itemsPerPage]);

  // 导出为 4K~8K 超高清图片 (PNG)
  const handleExportImages = async (targetPageIndex?: number) => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const pagesToExport = targetPageIndex !== undefined ? [targetPageIndex] : pagedItems.map((_, idx) => idx);

      for (let i = 0; i < pagesToExport.length; i++) {
        const pageIdx = pagesToExport[i];
        const pageEl = pageRefs.current[pageIdx];
        if (!pageEl) continue;

        setExportMessage(`正在渲染第 ${pageIdx + 1} 页 (4K~8K 超清画质)...`);

        // 使用 html-to-image 现代 SVG 原生引擎渲染，原生支持 Tailwind CSS，彻底消除 oklch 颜色解析异常
        const imgData = await toPng(pageEl, {
          pixelRatio: 4, // 4倍超采样，分辨率达到 3176px × 4492px (4K~8K 级别)
          backgroundColor: '#ffffff',
          skipFonts: true,
          cacheBust: true,
          width: 794,
          height: Math.max(pageEl.scrollHeight, 1123)
        });

        const link = document.createElement('a');
        link.href = imgData;
        link.download = `${docTitle || '初中历史核心考点'}_第${pageIdx + 1}页_4K超清.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        await new Promise((resolve) => setTimeout(resolve, 400));
      }

      setExportMessage('超清图片导出成功！');
      setTimeout(() => setExportMessage(''), 2500);
    } catch (err) {
      console.error('Export images failed', err);
      setExportMessage('导出图片出错，请重试');
      setTimeout(() => setExportMessage(''), 3000);
    } finally {
      setIsExporting(false);
    }
  };

  // 导出为图片型高清 A4 PDF (标准 210mm × 297mm A4 尺寸)
  const handleExportPDF = async () => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      for (let i = 0; i < pagedItems.length; i++) {
        const pageEl = pageRefs.current[i];
        if (!pageEl) continue;

        setExportMessage(`正在打包第 ${i + 1} / ${pagedItems.length} 页 A4 高清 PDF...`);

        const imgData = await toJpeg(pageEl, {
          pixelRatio: 3, // 3倍高清像素采样，画质极佳且文件尺寸均衡
          quality: 0.96,
          backgroundColor: '#ffffff',
          skipFonts: true,
          cacheBust: true,
          width: 794,
          height: Math.max(pageEl.scrollHeight, 1123)
        });

        if (i > 0) {
          pdf.addPage('a4', 'portrait');
        }

        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
      }

      setExportMessage('正在生成并保存 PDF 文件...');
      pdf.save(`${docTitle || '初中历史核心考点'}_A4高清打印版.pdf`);

      setExportMessage('PDF 导出成功！');
      setTimeout(() => setExportMessage(''), 2500);
    } catch (err) {
      console.error('Export PDF failed', err);
      setExportMessage('导出 PDF 出错，请重试');
      setTimeout(() => setExportMessage(''), 3000);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-stone-100 flex flex-col font-sans select-none">
      <style>{`
        @media print {
          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
          .print-sheet {
            box-shadow: none !important;
            margin: 0 !important;
            page-break-after: always !important;
            width: 100% !important;
            min-height: 100vh !important;
            border: none !important;
          }
        }
      `}</style>

      {/* 顶部操作控制栏 (已按照图3删除顶部红框选中的文字及打印按钮) */}
      <header className="sticky top-0 z-40 bg-white border-b border-stone-300 shadow-sm px-4 py-2.5 sm:px-6 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* 左侧：仅保留返回修改勾选按钮 */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 rounded-lg border border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-stone-700" />
              <span>返回修改勾选</span>
            </button>
          </div>

          {/* 右侧：排版密度切换 + 缩放 + 导出操作 (超清图片4K~8K / PDF，已删除打印按钮) */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 每页密度微调 */}
            <div className="flex items-center gap-1 text-xs text-stone-700 bg-stone-50 border border-stone-300 px-2 py-1 rounded-lg">
              <span className="text-[11px] font-bold">每页排版:</span>
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setItemsPerPage(num)}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                    itemsPerPage === num
                      ? 'bg-black text-white'
                      : 'hover:bg-stone-200 text-stone-700'
                  }`}
                >
                  {num}条
                </button>
              ))}
            </div>

            {/* 预览缩放 */}
            <div className="hidden sm:flex items-center gap-1 bg-stone-50 border border-stone-300 px-1.5 py-0.5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setZoomScale((prev) => Math.max(0.5, prev - 0.1))}
                className="p-1 text-stone-600 hover:text-black hover:bg-stone-200 rounded cursor-pointer"
                title="缩小预览"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] w-9 text-center font-bold">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomScale((prev) => Math.min(1.4, prev + 0.1))}
                className="p-1 text-stone-600 hover:text-black hover:bg-stone-200 rounded cursor-pointer"
                title="放大预览"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 导出为 4K~8K 超高清图片 */}
            <button
              type="button"
              disabled={isExporting}
              onClick={() => handleExportImages()}
              className="px-3 py-1.5 rounded-lg bg-black hover:bg-stone-800 active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm disabled:opacity-50"
              title="导出 4K~8K 超高清大图"
            >
              <ImageIcon className="w-4 h-4 text-emerald-400" />
              <span>导出超清图片 (4K~8K)</span>
            </button>

            {/* 导出为高清图片型 PDF */}
            <button
              type="button"
              disabled={isExporting}
              onClick={handleExportPDF}
              className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm disabled:opacity-50"
              title="导出 A4 高清图片型 PDF"
            >
              <FileText className="w-4 h-4 text-emerald-200" />
              <span>导出为图片型 PDF</span>
            </button>
          </div>
        </div>

        {/* 导出处理中浮动提示 */}
        {isExporting && (
          <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-black/90 text-white border border-stone-700 shadow-2xl flex items-center gap-2 text-xs font-bold animate-pulse">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>{exportMessage || '正在处理中...'}</span>
          </div>
        )}
      </header>

      {/* A4 页面渲染展示区 */}
      <main className="flex-1 py-8 px-2 sm:px-6 flex flex-col items-center gap-10 overflow-x-auto">
        {pagedItems.length === 0 ? (
          <div className="py-24 text-center text-stone-500 font-serif">
            <p>暂无勾选的知识点，请返回勾选后导出</p>
          </div>
        ) : (
          pagedItems.map((pageItems, pageIdx) => {
            return (
              <div
                key={pageIdx}
                className="flex flex-col items-center"
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'top center',
                  marginBottom: `${(1 - zoomScale) * -150}px`
                }}
              >
                {/* 页面指示器 */}
                <div className="w-[794px] max-w-full flex items-center justify-between text-xs text-stone-500 font-mono mb-2 px-1 no-print">
                  <span>第 {pageIdx + 1} 页 / 共 {pagedItems.length} 页 (A4 尺寸 210mm × 297mm)</span>
                  <button
                    type="button"
                    onClick={() => handleExportImages(pageIdx)}
                    className="text-stone-700 hover:text-black underline cursor-pointer"
                  >
                    仅导出本页图片
                  </button>
                </div>

                {/* 标准 A4 纸张容器 (794px × 1123px) */}
                <div
                  ref={(el) => {
                    pageRefs.current[pageIdx] = el;
                  }}
                  className="print-sheet bg-white text-black shadow-xl border border-[#d6d3d1] flex flex-col box-border"
                  style={{
                    width: '794px',
                    minHeight: '1123px',
                    padding: '38px 46px',
                    boxSizing: 'border-box',
                    backgroundColor: '#ffffff',
                    color: '#000000',
                    fontFamily: '"Songti SC", "SimSun", "STSong", "Noto Serif SC", serif'
                  }}
                >
                  {/* A4 标头：用户可自行更改标题，已彻底删除原图一红框圈选的姓名/班级/得分栏及下方双横线 */}
                  <div className="pb-3 mb-4 shrink-0 flex items-center justify-between gap-4 border-b border-black">
                    <div className="flex-1 flex items-center gap-2 group/title">
                      <input
                        type="text"
                        value={docTitle}
                        onChange={(e) => setDocTitle(e.target.value)}
                        placeholder="请输入试卷大标题"
                        className="text-xl font-black tracking-wider text-black bg-transparent border-b border-transparent hover:border-stone-400 focus:border-black focus:outline-none w-full py-0.5 transition-colors"
                        title="点击直接修改标题"
                      />
                      <Edit3 className="w-4 h-4 text-stone-400 opacity-0 group-hover/title:opacity-100 transition-opacity shrink-0 no-print" />
                    </div>
                    <span className="text-xs font-mono font-bold text-black shrink-0 whitespace-nowrap">
                      第 {pageIdx + 1} 页 / 共 {pagedItems.length} 页
                    </span>
                  </div>

                  {/* 知识点内容列表：
                      已按照要求修复：一页中只有一个知识点时，默认居上正常排列 (justify-start)，绝不放在最底部！
                  */}
                  <div className="flex-1 flex flex-col justify-start space-y-4">
                    {pageItems.map((item) => {
                      const lesson = WORLD_HISTORY_LESSONS.find((l) => l.id === item.lessonId);

                      return (
                        <div
                          key={item.id}
                          className="border border-black p-3.5 space-y-2.5 bg-white text-black flex flex-col justify-start"
                        >
                          {/* 条目标题：已删除图1中红框圈选的右侧【核心总结】等分类标签方框 */}
                          <div className="border-b border-black pb-1.5 flex items-center">
                            <div className="flex items-center gap-2 flex-wrap">
                              {lesson && (
                                <span className="font-bold text-[13.5px] text-black">
                                  【{lesson.lessonNum}·{lesson.title}】
                                </span>
                              )}
                              <h3 className="font-black text-[15px] text-black tracking-tight">
                                {item.title}
                              </h3>
                            </div>
                          </div>

                          {/* 1. 文本内容展示 (全表格/文字统一字号 13.5px) */}
                          {item.text && (
                            <div className="space-y-1.5 text-[13.5px] leading-relaxed text-black">
                              {parseKnowledgeTextToCleanBoxes(item.text).map((box, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="border-b border-dashed border-[#d6d3d1] last:border-b-0 pb-1 pt-0.5"
                                >
                                  {box.label ? (
                                    <p className="text-[13.5px] leading-relaxed text-black">
                                      <strong className="font-bold text-black">{box.label}</strong>
                                      <span className="text-black whitespace-pre-wrap">{box.value}</span>
                                    </p>
                                  ) : (
                                    <p className="text-[13.5px] leading-relaxed text-black whitespace-pre-wrap">
                                      {box.content}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* 2. 表格展示 (统一字号 13.5px，纯黑白粗实线表格) */}
                          {item.tableData && (
                            <div className="space-y-1">
                              <table className="w-full text-left border-collapse border-2 border-black text-[13.5px]">
                                <thead>
                                  <tr className="border-b-2 border-black bg-[#f5f5f4] font-bold text-black">
                                    {item.tableData.headers.map((th, idx) => (
                                      <th
                                        key={idx}
                                        className="py-1.5 px-2.5 border-r border-black last:border-r-0 whitespace-nowrap text-center"
                                      >
                                        {th}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {item.tableData.rows.map((row, rIdx) => (
                                    <tr
                                      key={rIdx}
                                      className="border-b border-black last:border-b-0"
                                    >
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className="py-1.5 px-2.5 border-r border-black last:border-r-0 align-top text-black"
                                        >
                                          {cell.split('\n').map((line, lIdx) => (
                                            <p key={lIdx} className={lIdx > 0 ? 'mt-0.5' : ''}>
                                              {line}
                                            </p>
                                          ))}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>

                              {item.tableData.note && (
                                <p className="text-[12px] text-black italic border-l-2 border-black pl-2 py-0.5">
                                  注：{item.tableData.note}
                                </p>
                              )}
                            </div>
                          )}

                          {/* 3. 公式/图表转换为标准黑白流程结构 */}
                          {item.codeDiagram && (
                            <div className="border border-black p-2 text-center text-xs space-y-1">
                              <span className="font-bold text-[13px] block text-black">
                                【{item.codeDiagram.title || '逻辑关系图'}】
                              </span>
                              <pre className="font-mono text-[12px] text-black whitespace-pre-wrap leading-tight text-left bg-[#fafaf9] p-2 border border-[#a8a29e]">
                                {item.codeDiagram.code}
                              </pre>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* 已彻底删除图2中红框圈选的底部版权与防伪标识 */}
                </div>
              </div>
            );
          })
        )}
      </main>
    </div>
  );
};
