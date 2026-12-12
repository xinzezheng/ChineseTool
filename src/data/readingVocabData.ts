// 英语阅读生词数据库（由后端统一录入与管理，用户界面专用于单词复习与选择打印）
export interface ReadingVocabItem {
  id: string;
  word: string;
  pos: string; // 短语严格为空，不展示 phr.
  meaning: string;
  isPhrase: boolean;
}

export interface ReadingVocabUnit {
  id: string;
  unitNumber: number;
  title: string;
  semester: string;
  words: ReadingVocabItem[];
}

export const INITIAL_READING_VOCAB_UNITS: ReadingVocabUnit[] = [
  {
    id: 'unit_1',
    unitNumber: 1,
    title: 'Unit 1',
    semester: '九年级阅读生词',
    words: [
      { id: 'u1_w1', word: 'pay off', pos: '', meaning: '支付', isPhrase: true },
      { id: 'u1_w2', word: 'honest', pos: 'adj.', meaning: '诚实的', isPhrase: false },
      { id: 'u1_w3', word: 'dishonest', pos: 'adj.', meaning: '不诚实的', isPhrase: false },
      { id: 'u1_w4', word: 'get paid', pos: '', meaning: '得到报酬', isPhrase: true },
      { id: 'u1_w5', word: 'make fun of', pos: '', meaning: '取笑，以…为乐', isPhrase: true },
      { id: 'u1_w6', word: 'place', pos: 'n.', meaning: '名誉，席位', isPhrase: false },
      { id: 'u1_w7', word: 'spirit', pos: 'n.', meaning: '精神', isPhrase: false },
      { id: 'u1_w8', word: 'works', pos: 'n.', meaning: '作品', isPhrase: false },
      { id: 'u1_w9', word: 'award', pos: 'v.', meaning: '授予', isPhrase: false },
      { id: 'u1_w10', word: 'beat', pos: 'v.', meaning: '解决，打破', isPhrase: false },
    ],
  },
  {
    id: 'unit_2',
    unitNumber: 2,
    title: 'Unit 2',
    semester: '九年级阅读生词',
    words: [
      { id: 'u2_w1', word: 'prevent', pos: 'v.', meaning: '预防', isPhrase: false },
    ],
  },
  {
    id: 'unit_3',
    unitNumber: 3,
    title: 'Unit 3',
    semester: '九年级阅读生词',
    words: [
      { id: 'u3_w1', word: 'skill', pos: 'n.', meaning: '技能', isPhrase: false },
      { id: 'u3_w2', word: 'team spirit', pos: '', meaning: '体育精神', isPhrase: true },
      { id: 'u3_w3', word: 'trade', pos: 'n.', meaning: '贸易', isPhrase: false },
      { id: 'u3_w4', word: 'event', pos: 'n.', meaning: '事件', isPhrase: false },
      { id: 'u3_w5', word: 'source', pos: 'n.', meaning: '来源', isPhrase: false },
      { id: 'u3_w6', word: 'call on', pos: '', meaning: '拜访', isPhrase: true },
      { id: 'u3_w7', word: 'expect', pos: 'v.', meaning: '期待', isPhrase: false },
      { id: 'u3_w8', word: 'admiration', pos: 'n.', meaning: '钦佩', isPhrase: false },
      { id: 'u3_w9', word: 'sweep', pos: 'v.', meaning: '打扫', isPhrase: false },
      { id: 'u3_w10', word: 'sweep away', pos: '', meaning: '扫除', isPhrase: true },
      { id: 'u3_w11', word: 'stand for', pos: '', meaning: '代表', isPhrase: true },
      { id: 'u3_w12', word: 'peacefully', pos: 'adv.', meaning: '和平地', isPhrase: false },
      { id: 'u3_w13', word: 'brightness', pos: 'n.', meaning: '光明', isPhrase: false },
      { id: 'u3_w14', word: 'fetch', pos: 'v.', meaning: '拿取，取来', isPhrase: false },
      { id: 'u3_w15', word: 'atmosphere', pos: 'n.', meaning: '氛围', isPhrase: false },
      { id: 'u3_w16', word: 'cautious', pos: 'adj.', meaning: '小心的，谨慎的', isPhrase: false },
      { id: 'u3_w17', word: 'willingly', pos: 'adv.', meaning: '自愿地，欣然地', isPhrase: false },
      { id: 'u3_w18', word: 'be worth doing', pos: '', meaning: '值得做', isPhrase: true },
      { id: 'u3_w19', word: 'pressure', pos: 'n.', meaning: '压力', isPhrase: false },
      { id: 'u3_w20', word: 'pain', pos: 'n.', meaning: '痛苦', isPhrase: false },
      { id: 'u3_w21', word: 'in', pos: 'prep.', meaning: '在…里面', isPhrase: false },
      { id: 'u3_w22', word: 'attention', pos: 'n.', meaning: '注意', isPhrase: false },
      { id: 'u3_w23', word: 'course', pos: 'n.', meaning: '课程', isPhrase: false },
      { id: 'u3_w24', word: 'goal', pos: 'n.', meaning: '目标', isPhrase: false },
      { id: 'u3_w25', word: 'friendship', pos: 'n.', meaning: '友谊', isPhrase: false },
      { id: 'u3_w26', word: 'expression', pos: 'n.', meaning: '表达', isPhrase: false },
      { id: 'u3_w27', word: 'charming', pos: 'adj.', meaning: '迷人的', isPhrase: false },
    ],
  },
  {
    id: 'unit_4',
    unitNumber: 4,
    title: 'Unit 4',
    semester: '九年级阅读生词',
    words: [
      { id: 'u4_w1', word: 'pretty', pos: 'adv.', meaning: '相当，完全地', isPhrase: false },
      { id: 'u4_w2', word: 'cheerful', pos: 'adj.', meaning: '快乐的', isPhrase: false },
      { id: 'u4_w3', word: 'prize', pos: 'n.', meaning: '奖品', isPhrase: false },
      { id: 'u4_w4', word: 'proudly', pos: 'adv.', meaning: '骄傲地', isPhrase: false },
      { id: 'u4_w5', word: 'scare', pos: 'v.', meaning: '惊吓，恐慌', isPhrase: false },
    ],
  },
  {
    id: 'unit_5',
    unitNumber: 5,
    title: 'Unit 5',
    semester: '九年级阅读生词',
    words: [
      { id: 'u5_w1', word: 'attitude towards', pos: '', meaning: '对…的态度，看法', isPhrase: true },
    ],
  },
];
