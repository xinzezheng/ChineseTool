// 英语资料分类中心：单词卡片连读、课文双语精读文段与阳光学评
import {
  UnitWordItem,
  getFullUnitWords,
  UNIT_INFOS,
  RAW_UNIT_WORDS,
} from './unitWordsData';

export * from './unitWordsData';
export * from './unitChaptersData';

export type EnglishResourceCategory =
  | 'words'
  | 'word'
  | 'reading'
  | 'text'
  | 'listening'
  | 'speaking'
  | 'focusing'
  | 'cross'
  | 'sunshine';

export interface EnglishResourceItem {
  id: string;
  title: string;
  category: EnglishResourceCategory; // 'word' | 'text' | 'sunshine'
  unitNumber: number; // 单元数字（Unit 1, Unit 2...）
  type: 'video' | 'audio' | 'text';
  fileName: string; // 本地文件名
  mediaUrl?: string; // 播放URL
  createdAt: number;
}

// 课文文段数据项
export interface UnitTextContent {
  unit: number;
  title: string;
  paragraphs: {
    en: string;
    cn: string;
  }[];
}

// 自然数字提取
export function extractUnitNumberFromTitle(title: string): number {
  const match = title.match(/unit\s*(\d+)/i);
  if (match && match[1]) {
    return parseInt(match[1], 10);
  }
  const numMatch = title.match(/(\d+)/);
  if (numMatch && numMatch[1]) {
    return parseInt(numMatch[1], 10);
  }
  const cnMatch = title.match(/第\s*([一二三四五六七八九十0-9]+)\s*单元/);
  if (cnMatch && cnMatch[1]) {
    const cnMap: Record<string, number> = {
      '一': 1, '二': 2, '三': 3, '四': 4, '五': 5,
      '六': 6, '七': 7, '八': 8, '九': 9, '十': 10,
    };
    if (cnMap[cnMatch[1]]) return cnMap[cnMatch[1]];
    const num = parseInt(cnMatch[1], 10);
    if (!isNaN(num)) return num;
  }
  return 1;
}

// 文件分类识别（智能识别 reading, listening, speaking, focusing on culture, cross-curricular connection, words 等）
export function detectCategoryFromFileName(fileName: string, mimeType?: string): EnglishResourceCategory {
  const lower = fileName.toLowerCase();

  // 1. 听力
  if (lower.includes('listening') || lower.includes('02 listening') || lower.includes('听力')) {
    return 'listening';
  }

  // 2. 口语
  if (lower.includes('speaking') || lower.includes('03 speaking') || lower.includes('口语')) {
    return 'speaking';
  }

  // 3. 文化聚焦
  if (
    lower.includes('focusing') ||
    lower.includes('culture') ||
    lower.includes('04 focusing') ||
    lower.includes('文化')
  ) {
    return 'focusing';
  }

  // 4. 跨学科拓展
  if (
    lower.includes('cross') ||
    lower.includes('curricular') ||
    lower.includes('connection') ||
    lower.includes('05 cross') ||
    lower.includes('跨学科')
  ) {
    return 'cross';
  }

  // 5. 单词视频/单词音频
  if (
    mimeType?.startsWith('video/') ||
    lower.endsWith('.mp4') ||
    lower.endsWith('.mov') ||
    lower.endsWith('.webm') ||
    lower.endsWith('.mkv') ||
    lower.endsWith('.avi') ||
    lower.includes('06 words') ||
    lower.includes('单词') ||
    lower.includes('words') ||
    lower.includes('vocab')
  ) {
    return 'words';
  }

  // 6. 阳光学评
  if (
    lower.includes('阳光') ||
    lower.includes('学评') ||
    lower.includes('阳光学评') ||
    lower.includes('sunshine')
  ) {
    return 'sunshine';
  }

  // 7. 课文阅读 (默认或明确标记 reading)
  return 'reading';
}

// 初始默认 Unit 1 ~ Unit 8 核心词汇
export const DEFAULT_UNIT_WORDS: Record<number, UnitWordItem[]> = {
  1: getFullUnitWords(1),
  2: getFullUnitWords(2),
  3: getFullUnitWords(3),
  4: getFullUnitWords(4),
  5: getFullUnitWords(5),
  6: getFullUnitWords(6),
  7: getFullUnitWords(7),
  8: getFullUnitWords(8),
};

// 预设单元课文文段（文段文字直接展现，支持双语对照阅读与音频连读播放）
export const DEFAULT_UNIT_TEXTS: Record<number, UnitTextContent> = {
  1: {
    unit: 1,
    title: 'Unit 1: Great People',
    paragraphs: [
      {
        en: 'Throughout history, outstanding individuals have shaped our world. From poets who captured the depths of human emotion to dramatists whose plays illuminated truth, their judgements and creations continue to inspire us.',
        cn: '纵观历史，杰出人物塑造了我们的世界。从捕捉人类深层情感的诗人，到用戏剧照亮真理的剧作家，他们的洞见与创作始终激励着我们。',
      },
      {
        en: 'When we consider significant milestones in human civilization, we realize that philosophers and inventors did not merely accept the ordinary. Instead, with clear goals in mind, they fought for truth and managed to leave an unforgettable impact on generations to come.',
        cn: '当我们审视人类文明的重要里程碑时，便会发现哲学家与发明家绝不满足于平凡。相反，他们怀揣崇高信念，为真理而奋斗，最终为后世留下了深远而不可磨灭的巨大影响。',
      },
    ],
  },
  2: {
    unit: 2,
    title: 'Unit 2: Great ideas',
    paragraphs: [
      {
        en: 'Great ideas often emerge from simple observations. When Archimedes discovered how displaced water revealed the purity of a gold crown, or when Benjamin Franklin proved the nature of lightning with his lightning rod, they rejected ignorance and demonstrated that curious minds cannot be fooled.',
        cn: '伟大的创意往往源于对细微事物的敏锐观察。当阿基米德发现排开的水量能揭示金冠的真伪，当富兰克林用避雷针证实雷电的本质，他们拒绝蒙昧，向世人证明了求知若渴的头脑绝不会被假象所愚弄。',
      },
      {
        en: 'A firm and balanced scientific approach helps us get profound truths across. By filling our minds with curiosity, humanity continues to advance and flourish as a whole.',
        cn: '坚定而平衡的科学精神能够帮助我们讲清深奥的道理。当我们心怀好奇与探索，整个人类文明便作为一个整体不断昂首前行。',
      },
    ],
  },
  3: {
    unit: 3,
    title: 'Unit 3: Family traditions',
    paragraphs: [
      {
        en: 'Family traditions are indeed the anchor of our lives. They strengthen the bonds between generations through simple rituals—a folded bed sheet, a holiday meal, or laughter shared around a cozy table.',
        cn: '家庭传统确实是我们心灵的锚点。它通过一件件质朴的日常仪式——叠好的床单、节日的聚餐、围坐餐桌旁的阵阵欢笑，不断加深着代际之间的情感纽带。',
      },
      {
        en: 'Memories of patience and care remain fresh in our minds. When we make difficult decisions and learn the difference between right and wrong, the warm guidance of our family echoes forever.',
        cn: '那些耐心与关怀的记忆在我们心中始终记忆犹新。当我们面临抉择、明辨是非之时，家庭给予的温暖指引将永远回响在耳畔。',
      },
    ],
  },
  4: {
    unit: 4,
    title: 'Unit 4: A Better Me',
    paragraphs: [
      {
        en: 'Growing up requires us to manage emotional pressure and take charge of our own lives. When facing bullying, embarrassment, or difficult relationships, learning to focus on constructive goals helps us avoid falling out with friends.',
        cn: '成长需要我们学会明智地化解心理压力，勇于担起自己的责任。在面对挫折、窘迫或人际困惑时，学会将精力集中于积极的目标，能帮助我们避免与朋友产生摩擦。',
      },
      {
        en: 'Never be ashamed to seek help from an advice column or helpline. With honest reflection and heartfelt sympathy, every young person can overcome struggles and become a stronger, better self.',
        cn: '遇到困难时，向答问专栏或热线寻求帮助绝非可耻之事。心怀坦诚的自省与由衷的共情，每一个年轻人都能战胜迷茫，蜕变成为更加自信、优秀的自己。',
      },
    ],
  },
  5: {
    unit: 5,
    title: 'Unit 5: My time, my joy',
    paragraphs: [
      {
        en: 'Leisure time brings boundless joy. Whether enjoying a challenging snowboarding adventure in the brisk outdoors, watching an exciting talent show, or playing a thoughtful board game with close friends, our hobbies calm the mind and enrich our lives.',
        cn: '课余时光孕育着无限的喜悦。无论是在清爽的户外体验极具挑战性的单板滑雪，还是观看精彩纷呈的才艺比拼，亦或与挚友下一盘讲究谋略的棋类游戏，多元的爱好都能抚平浮躁，丰盈我们的精神世界。',
      },
    ],
  },
  6: {
    unit: 6,
    title: 'Unit 6: Food and Health',
    paragraphs: [
      {
        en: 'Good health begins with what we put on our plates. Choosing fresh carrots, cucumbers, and tender tofu over sugary fizzy drinks and fried foods ensures a truly balanced diet.',
        cn: '健康始于餐盘中的一粥一饭。多吃新鲜的胡萝卜、脆黄瓜与温润的豆腐，少喝高糖起泡饮料与油炸快餐，才是构筑健康体魄的均衡之道。',
      },
      {
        en: 'Nourishing soil yields welcoming produce. When we cultivate mindful eating habits, our bodies stay vibrant, energetic, and ready to embrace each joyful day.',
        cn: '肥沃的土壤孕育出令人心旷神怡的鲜美作物。当我们养成用心用餐的自律习惯，身体便能始终保持充沛的活力，迎接每一个明媚的清晨。',
      },
    ],
  },
  7: {
    unit: 7,
    title: 'Unit 7: Reading Mark Twain',
    paragraphs: [
      {
        en: 'Mark Twain was a legendary American author, riverboat pilot, and public speaker celebrated for his keen humour and vivid storytelling. His works, often written from a first-person point of view, capture the lively spirit of the Mississippi River.',
        cn: '马克·吐温是美国传奇作家、内河引航员与广受欢迎的公众演说家，以其辛辣幽默的语言和栩栩如生的叙事著称。他的作品多以第一人称视角切入，生动勾勒出密西西比河畔跃动的生命活力。',
      },
      {
        en: 'From Tom Sawyer whitewashing the wooden fence to adventures on rafts, Twain taught readers to carry on with curiosity and meet life\'s twists and turns with a buoyant spring in their step.',
        cn: '从汤姆·索亚巧妙粉刷木质栅栏，到乘着木筏在浩浩江流中探险，吐温启迪着读者始终保持纯真的好奇心，迈着轻快坚毅的步伐坦然面对人生的起伏跌宕。',
      },
    ],
  },
  8: {
    unit: 8,
    title: 'Unit 8: The Power of Love',
    paragraphs: [
      {
        en: 'Love is a quiet yet invincible force. In times of poverty or hardship, selfless gestures shine the brightest—a warm woolen scarf, a steaming bowl of handmade porridge, or a comforting handwritten note beside the bed.',
        cn: '爱是一种沉静却无坚不摧的力量。在面对困境或贫瘠岁月时，无私的关爱最能温暖人心——一条厚实的羊毛围巾、一碗热气腾腾的手工热粥，抑或床头一张字迹工整的温情便签。',
      },
      {
        en: 'Like the persistent green ivy vine clinging to the winter wall in O. Henry\'s masterpiece, true love inspires hope, lifts our spirits upstairs, and passes timeless warmth down through generations.',
        cn: '就像欧·亨利名篇中在刺骨冬风中执着依附于砖墙上的最后一片常青藤叶，真爱总能点燃希望的火种，驱散寒意，将永恒的温情代代相传。',
      },
    ],
  },
};
