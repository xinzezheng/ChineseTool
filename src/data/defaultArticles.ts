import { Article, GradeConfig, VolumeConfig, SevenKnowledgeCategories, ZhongdianZiciItem } from '../types';
import { GRADE7_VOL1_ARTICLES } from './grade7Vol1Articles';
import { GRADE7_VOL2_ARTICLES } from './grade7Vol2Articles';
import { GRADE8_VOL1_ARTICLES } from './grade8Vol1Articles';
import { GRADE8_VOL2_ARTICLES } from './grade8Vol2Articles';
import { GRADE9_VOL1_ARTICLES } from './grade9Vol1Articles';
import { GRADE9_VOL2_ARTICLES } from './grade9Vol2Articles';
import { KEY_SENTENCES_DATA } from './keySentencesData';
import { WENYAN_ZICI_QUIZ_BANK } from './wenyanZiciQuizBank';

export const GRADE_CONFIGS: GradeConfig[] = [
  {
    key: 'grade7',
    label: '初一',
  },
  {
    key: 'grade8',
    label: '初二',
  },
  {
    key: 'grade9',
    label: '初三',
  },
];

export const VOLUME_CONFIGS: VolumeConfig[] = [
  {
    key: 'vol1',
    label: '上册',
  },
  {
    key: 'vol2',
    label: '下册',
  },
];

// 用户指定的文言知识九大核心分类（重要考点 + 考点）
export interface CategoryMeta {
  index: number;
  key: keyof SevenKnowledgeCategories;
  name: string;
  shortDesc: string;
  color: string;
  isImportant?: boolean;
}

export const KNOWLEDGE_CATEGORY_METAS: CategoryMeta[] = [
  {
    index: 1,
    key: 'tongjia',
    name: '通假字',
    shortDesc: '通用假借字本字音义互通研析',
    color: '#A33526', // 朱砂红
    isImportant: true,
  },
  {
    index: 2,
    key: 'gujin',
    name: '古今异义',
    shortDesc: '古义今义词义演变与语境对读',
    color: '#8A5A2B', // 赭黄棕
    isImportant: true,
  },
  {
    index: 3,
    key: 'yiciDuoyi',
    name: '一词多义',
    shortDesc: '一词多境义项归纳与实词迁移',
    color: '#2B5E52', // 苍翠竹青
    isImportant: true,
  },
  {
    index: 4,
    key: 'zhongdianZici',
    name: '重点字词',
    shortDesc: '课内核心实词虚词加点辨析与六选一精练',
    color: '#B45309', // 琥珀金褐
    isImportant: true,
  },
  {
    index: 5,
    key: 'cileiHuoyong',
    name: '词类活用',
    shortDesc: '名动形使动意动状语语法活用',
    color: '#3A506B', // 黛蓝青
  },
  {
    index: 6,
    key: 'wenyanXuci',
    name: '文言虚词',
    shortDesc: '之乎者也而以于其等常见虚词',
    color: '#6B4C72', // 绛紫
  },
  {
    index: 7,
    key: 'teshuJushi',
    name: '特殊句式',
    shortDesc: '倒装、判断、被动、省略、互文',
    color: '#47624F', // 松青
  },
  {
    index: 8,
    key: 'gudingJiegou',
    name: '文言固定结构',
    shortDesc: '何所似、不亦……乎、何……之有等固定句法',
    color: '#9C413D', // 熟褐朱红
  },
  {
    index: 9,
    key: 'shengciZhuyin',
    name: '生词注音',
    shortDesc: '课文重点难字生僻字字音注音及易错研读',
    color: '#1B4965', // 靛青
  },
];

export const IMPORTANT_KNOWLEDGE_METAS = KNOWLEDGE_CATEGORY_METAS.filter((m) => m.isImportant);
export const REGULAR_KNOWLEDGE_METAS = KNOWLEDGE_CATEGORY_METAS.filter((m) => !m.isImportant);

// 将重点字词题库按 articleId 与篇名关联到每篇课文
const ZICI_BY_ARTICLE_ID = new Map<string, ZhongdianZiciItem[]>();
const ZICI_BY_TITLE = new Map<string, ZhongdianZiciItem[]>();

for (const q of WENYAN_ZICI_QUIZ_BANK) {
  const item: ZhongdianZiciItem = {
    id: q.id,
    word: q.word,
    meaning: q.answerBrief || q.options[0],
    sentence: q.sentenceWithMark,
    isTongjia: q.isTongjia,
    options: q.options,
    answerBrief: q.answerBrief,
  };
  if (!ZICI_BY_ARTICLE_ID.has(q.articleId)) {
    ZICI_BY_ARTICLE_ID.set(q.articleId, []);
  }
  ZICI_BY_ARTICLE_ID.get(q.articleId)!.push(item);

  if (!ZICI_BY_TITLE.has(q.articleTitle)) {
    ZICI_BY_TITLE.set(q.articleTitle, []);
  }
  ZICI_BY_TITLE.get(q.articleTitle)!.push(item);
}

// 用户初中语文统编文言知识完整篇目（初一、初二、初三全套）
export const DEFAULT_ARTICLES: Article[] = [
  ...GRADE7_VOL1_ARTICLES,
  ...GRADE7_VOL2_ARTICLES,
  ...GRADE8_VOL1_ARTICLES,
  ...GRADE8_VOL2_ARTICLES,
  ...GRADE9_VOL1_ARTICLES,
  ...GRADE9_VOL2_ARTICLES,
].map((article) => ({
  ...article,
  keySentences: KEY_SENTENCES_DATA[article.id] || [],
  knowledge: {
    ...article.knowledge,
    zhongdianZici:
      ZICI_BY_ARTICLE_ID.get(article.id) ||
      ZICI_BY_TITLE.get(article.title) ||
      [],
  },
}));

export {
  GRADE7_VOL1_ARTICLES,
  GRADE7_VOL2_ARTICLES,
  GRADE8_VOL1_ARTICLES,
  GRADE8_VOL2_ARTICLES,
  GRADE9_VOL1_ARTICLES,
  GRADE9_VOL2_ARTICLES,
};
