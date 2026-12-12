import React from 'react';

/**
 * 将含有【字词】标记的文言句子渲染为加点字/下标格式
 * 例如："陈太丘与友【期】行。" -> "陈太丘与友" + 带下标着重号的"期" + "行。"
 */
export function renderMarkedSentence(
  sentenceWithMark: string,
  dotColorClass: string = 'text-current'
): React.ReactNode {
  if (!sentenceWithMark) return null;

  const parts = sentenceWithMark.split(/(【[^】]+】)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('【') && part.endsWith('】')) {
          const inner = part.slice(1, -1);
          return (
            <span key={idx} className="inline-flex items-baseline mx-[1px]">
              {Array.from(inner).map((ch, cIdx) => (
                <span
                  key={cIdx}
                  className={`relative inline-block font-black border-b-[1.5px] border-current pb-[1px] mx-[0.5px] ${dotColorClass}`}
                >
                  {ch}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 -bottom-[7px] text-[10px] leading-none font-black select-none pointer-events-none"
                  >
                    •
                  </span>
                </span>
              ))}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
