export type GradeType = 'grade7' | 'grade8' | 'grade9';
export type VolumeType = 'vol1' | 'vol2'; // vol1 = 上册, vol2 = 下册

export type ArticleGenre = 
  | '叙事名篇'
  | '山水游记'
  | '抒怀言志'
  | '哲理寓言'
  | '诸子散文'
  | '经典诗歌'
  | '乐府民歌'
  | '文言笔记'
  | '传记书信'
  | '儒家论说文'
  | '历史散文'
  | '赠序散文'
  | '讽喻散文'
  | '历史纪传'
  | '奏议散文'
  | '散文楼记'
  | '白描小品';

// 1. 通假字
export interface TongjiaWord {
  id: string;
  char: string;          // 原文用字 (例如: "不")
  originalChar: string;  // 本字/正字 (例如: "否")
  meaning: string;       // 释义 (例如: "放在句末表疑问，相当于'吗'")
  sentence: string;      // 原文例句 (例如: "尊君在不")
  note?: string;
}

// 2. 古今异义
export interface GujinWord {
  id: string;
  word: string;          // 词语 (例如: "儿女")
  ancientMeaning: string;// 古义 (例如: "指子侄辈")
  modernMeaning: string; // 今义 (例如: "子女")
  sentence: string;      // 原文例句
  analysis?: string;
}

// 3. 一词多义
export interface YiciDuoyiItem {
  id: string;
  word: string;          // 核心字词 (例如: "顾")
  meanings: {
    meaning: string;     // 含义与词性
    sentence: string;    // 例句
    isCurrentArticle?: boolean;
  }[];
}

// 4. 词类活用
export interface CileiHuoyongItem {
  id: string;
  word: string;          // 活用词 (例如: "日")
  type: string;          // 活用类型 (例如: "名词作状语")
  usageMeaning: string;  // 活用后的释义 (例如: "每日")
  sentence: string;      // 原文例句
  originalType?: string;
}

// 5. 文言虚词
export interface WenyanXuciItem {
  id: string;
  word: string;          // 虚词 (例如: "之", "以", "乃", "因")
  functions: {
    role: string;        // 词性与功能
    meaning: string;     // 意义
    sentence: string;    // 出处例句
  }[];
}

// 6. 特殊句式
export interface TeshuJushiItem {
  id: string;
  type: string;          // 判断句 / 倒装句 / 省略句 / 被动句 / 互文 / 双重否定句
  subType?: string;      // 宾语前置 / 状语后置 / 介词省略 等
  sentence: string;      // 原文例句
  translation?: string;  // 现代译文
  analysis?: string;     // 结构解析
}

// 7. 文言固定结构
export interface GudingJiegouItem {
  id: string;
  structure: string;     // 固定结构名称 (例如: "何所似", "不亦……乎", "无以", "几何", "孰若", "何……之有")
  sentence: string;      // 原文例句
  meaning: string;       // 含义与用法
}

// 8. 生词注音
export interface ShengciZhuyinItem {
  id: string;
  word: string;          // 词语/字句 (例如: "谢太傅", "差可拟")
  pinyin: string;        // 拼音 (例如: "fù", "chā")
  note?: string;         // 读音提示或通假音释 (例如: "“差”在此读 chā，意为“大致、差不多”")
}
export type ShengciZhuyin = ShengciZhuyinItem;

// 9. 重点字词（含选择题题库条目）
export interface ZhongdianZiciItem {
  id: string;
  word: string;            // 重点字词
  meaning: string;         // 核心释义
  sentence: string;        // 原文例句（含【】标注）
  isTongjia?: boolean;     // 是否为通假字
  options?: [string, string, string, string, string, string]; // 6个现代语意义选项
  answerBrief?: string;    // 简明答案
}

export interface ZiciChoiceQuestion {
  id: string;
  word: string;            // 考查的重点字词（不带【】）
  articleId: string;       // 所属课文ID
  articleTitle: string;    // 篇名（无书名号）
  gradeLabel: string;      // 年级分册标签
  sentenceWithMark: string;// 含【】加点字标记的原句
  options: [string, string, string, string, string, string]; // 严格6个选项，index 0 为正确答案
  answerBrief: string;     // 答案括号内简要释义
  isTongjia?: boolean;
}

// 汇总文言知识核心分类（重要考点 + 考点）
export interface SevenKnowledgeCategories {
  tongjia: TongjiaWord[];            // 1. 通假字
  gujin: GujinWord[];                // 2. 古今异义
  yiciDuoyi: YiciDuoyiItem[];        // 3. 一词多义
  cileiHuoyong: CileiHuoyongItem[];  // 4. 词类活用
  wenyanXuci: WenyanXuciItem[];      // 5. 文言虚词
  teshuJushi: TeshuJushiItem[];      // 6. 特殊句式
  gudingJiegou: GudingJiegouItem[];  // 7. 文言固定结构
  shengciZhuyin: ShengciZhuyinItem[];// 8. 生词注音
  zhongdianZici?: ZhongdianZiciItem[];// 9. 重点字词
}

export type KnowledgePoints = SevenKnowledgeCategories;

export interface KeySentence {
  original: string;
  translation: string;
}

export interface SentencePair {
  id: string;
  original: string;
  translation: string;
  annotations?: {
    keyword: string;
    category: keyof SevenKnowledgeCategories;
    explanation: string;
  }[];
}

export interface Article {
  id: string;
  title: string;
  author: string;
  dynasty: string;
  grade: GradeType;
  volume: VolumeType;
  genre: ArticleGenre;
  intro: string;
  paragraphs: string[];
  sentencePairs: SentencePair[];
  knowledge: SevenKnowledgeCategories;
  keySentences?: KeySentence[];
  isCustom?: boolean;
}

export interface GradeConfig {
  key: GradeType;
  label: string;
}

export interface VolumeConfig {
  key: VolumeType;
  label: string;
}

// 古诗研习数据结构
export interface AncientPoemKeySentence {
  id: string;
  sentence: string; // 重点句
  translation?: string; // 译文
  testPoint?: string; // 考点阐述（预留位置）
  zhuyin?: { word: string; pinyin: string; note?: string }[]; // 重点字词注音（预留位置）
}

export type PoemCategory = '课内' | '课外古诗词诵读';

export interface AncientPoem {
  id: string;
  title: string;
  author: string;
  dynasty: string;
  grade: GradeType;
  volume: VolumeType;
  category?: PoemCategory; // 课内 / 课外古诗词诵读
  lines: string[]; // 原文诗句
  translations: string[]; // 对应译文
  keySentences?: AncientPoemKeySentence[]; // 重点句及考点预留槽位
  zhuyinList?: { word: string; pinyin: string; note?: string }[]; // 注音预留槽位
}

