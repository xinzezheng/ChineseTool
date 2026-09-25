// 单元全章节分类数据库（Unit 1 ~ Unit 8）
// 严格对齐五大板块：Reading（阅读）、Listening（听力）、Speaking（口语）、Focusing on culture（文化聚焦）、Cross-curricular connection（跨学科拓展）

import { UNIT_1_CHAPTER } from './chapters/unit1';
import { UNIT_2_CHAPTER } from './chapters/unit2';
import { UNIT_3_CHAPTER } from './chapters/unit3';
import { UNIT_4_CHAPTER } from './chapters/unit4';
import { UNIT_5_CHAPTER } from './chapters/unit5';
import { UNIT_6_CHAPTER } from './chapters/unit6';
import { UNIT_7_CHAPTER } from './chapters/unit7';
import { UNIT_8_CHAPTER } from './chapters/unit8';

export type EnglishChapterType =
  | 'words'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'focusing'
  | 'cross';

export interface ChapterMeta {
  type: EnglishChapterType;
  title: string;
  enTitle: string;
  icon: string;
  badge: string;
  description: string;
}

export const CHAPTER_METAS: ChapterMeta[] = [
  {
    type: 'words',
    title: '核心词汇',
    enTitle: 'Words',
    icon: '📇',
    badge: '大屏居中·两遍连读',
    description: '单词停顿3秒，短语停顿3.5秒，黑色字体音标，大字版中英文',
  },
  {
    type: 'reading',
    title: '课文阅读',
    enTitle: 'Reading',
    icon: '📖',
    badge: '双语精读',
    description: '官方教材原版课文双语精读文段，支持原声朗读与逐句研析',
  },
  {
    type: 'listening',
    title: '听力训练',
    enTitle: 'Listening',
    icon: '🎧',
    badge: '听力强化',
    description: '情景对话与听力理解录音，配套听力练习题与参考答案',
  },
  {
    type: 'speaking',
    title: '口语表达',
    enTitle: 'Speaking',
    icon: '🗣️',
    badge: '情景交际',
    description: '实用交际句型、口语对白演练与流利表达示范',
  },
  {
    type: 'focusing',
    title: '文化聚焦',
    enTitle: 'Focusing on culture',
    icon: '🏛️',
    badge: '文化视野',
    description: '中外多元文化对比、先锋人物与时代精神深度品读',
  },
  {
    type: 'cross',
    title: '跨学科拓展',
    enTitle: 'Cross-curricular connection',
    icon: '🌐',
    badge: '学科融合',
    description: '融合科学、物理、历史、心理、艺术等跨学科主题阅读',
  },
];

export interface UnitParagraph {
  en: string;
  cn: string;
}

export interface UnitListeningData {
  title: string;
  suggestedAudio: string;
  dialogues: {
    speaker: string;
    en: string;
    cn: string;
  }[];
  questions: {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
  }[];
}

export interface UnitSpeakingData {
  title: string;
  suggestedAudio: string;
  situations: {
    topic: string;
    dialogue: {
      speaker: string;
      en: string;
      cn: string;
    }[];
  }[];
  usefulExpressions: {
    en: string;
    cn: string;
  }[];
}

export interface UnitFocusingData {
  title: string;
  suggestedAudio: string;
  paragraphs: UnitParagraph[];
  culturalInsight: string;
}

export interface UnitCrossData {
  title: string;
  subject: string;
  suggestedAudio: string;
  paragraphs: UnitParagraph[];
  knowledgeLink: string;
}

export interface UnitFullChapterData {
  unit: number;
  unitTitle: string;
  unitCnTitle: string;
  reading: {
    title: string;
    suggestedAudio: string;
    paragraphs: UnitParagraph[];
  };
  listening: UnitListeningData;
  speaking: UnitSpeakingData;
  focusing: UnitFocusingData;
  cross: UnitCrossData;
  wordsAudioSuggested: string;
}

export const UNIT_FULL_CHAPTERS: Record<number, UnitFullChapterData> = {
  1: UNIT_1_CHAPTER,
  2: UNIT_2_CHAPTER,
  3: UNIT_3_CHAPTER,
  4: UNIT_4_CHAPTER,
  5: UNIT_5_CHAPTER,
  6: UNIT_6_CHAPTER,
  7: UNIT_7_CHAPTER,
  8: UNIT_8_CHAPTER,
};
