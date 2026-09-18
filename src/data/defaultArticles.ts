import { Article, GradeConfig, VolumeConfig, SevenKnowledgeCategories } from '../types';
import { GRADE7_VOL1_ARTICLES } from './grade7Vol1Articles';
import { GRADE7_VOL2_ARTICLES } from './grade7Vol2Articles';
import { GRADE8_VOL1_ARTICLES } from './grade8Vol1Articles';
import { GRADE8_VOL2_ARTICLES } from './grade8Vol2Articles';
import { GRADE9_VOL1_ARTICLES } from './grade9Vol1Articles';
import { GRADE9_VOL2_ARTICLES } from './grade9Vol2Articles';
import { KEY_SENTENCES_DATA } from './keySentencesData';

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

// 用户指定的文言知识核心分类（包含生词注音）
export interface CategoryMeta {
  index: number;
  key: keyof SevenKnowledgeCategories;
  name: string;
  shortDesc: string;
  color: string;
}

export const KNOWLEDGE_CATEGORY_METAS: CategoryMeta[] = [
  {
    index: 1,
    key: 'tongjia',
    name: '通假字',
    shortDesc: '通用假借字本字音义互通研析',
    color: '#A33526', // 朱砂红
  },
  {
    index: 2,
    key: 'gujin',
    name: '古今异义',
    shortDesc: '古义今义词义演变与语境对读',
    color: '#8A5A2B', // 赭黄棕
  },
  {
    index: 3,
    key: 'yiciDuoyi',
    name: '一词多义',
    shortDesc: '一词多境义项归纳与实词迁移',
    color: '#2B5E52', // 苍翠竹青
  },
  {
    index: 4,
    key: 'cileiHuoyong',
    name: '词类活用',
    shortDesc: '名动形使动意动状语语法活用',
    color: '#3A506B', // 黛蓝青
  },
  {
    index: 5,
    key: 'wenyanXuci',
    name: '文言虚词',
    shortDesc: '之乎者也而以于其等常见虚词',
    color: '#6B4C72', // 绛紫
  },
  {
    index: 6,
    key: 'teshuJushi',
    name: '特殊句式',
    shortDesc: '倒装、判断、被动、省略、互文',
    color: '#47624F', // 松青
  },
  {
    index: 7,
    key: 'gudingJiegou',
    name: '文言固定结构',
    shortDesc: '何所似、不亦……乎、何……之有等固定句法',
    color: '#9C413D', // 熟褐朱红
  },
  {
    index: 8,
    key: 'shengciZhuyin',
    name: '生词注音',
    shortDesc: '课文重点难字生僻字字音注音及易错研读',
    color: '#1B4965', // 靛青
  },
];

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
}));

export {
  GRADE7_VOL1_ARTICLES,
  GRADE7_VOL2_ARTICLES,
  GRADE8_VOL1_ARTICLES,
  GRADE8_VOL2_ARTICLES,
  GRADE9_VOL1_ARTICLES,
  GRADE9_VOL2_ARTICLES,
};
