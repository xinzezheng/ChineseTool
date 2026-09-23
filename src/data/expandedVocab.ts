// 高频英语核心词汇拓展数据库与形态学权威库
// 提供初高中核心词汇的零延迟直出，包含精确词性、直接中文翻译、真实词族派生、高频搭配与经典造句

import type { WordFamily, CollocationItem, ExampleSentence } from './englishDictionary';

export interface VocabQuickItem {
  word: string;
  pos: string; // 'v.' | 'n.' | 'adj.' | 'adv.'
  phonetic: string;
  directChinese: string; // 用户明确要求：直接翻译成中文，例如 improve -> 提高；改善；增强；增进
  family: WordFamily;
  collocations: CollocationItem[];
  sentences: ExampleSentence[];
}

export const EXPANDED_VOCAB_DB: Record<string, VocabQuickItem> = {
  improve: {
    word: 'improve',
    pos: 'v.',
    phonetic: '/ɪmˈpruːv/',
    directChinese: '提高；改善；增强；增进',
    family: {
      verbs: [
        { word: 'improve', pos: 'v.', desc: '提高，改善（动词原形）' },
        { word: 'improves', pos: 'v.', desc: '第三人称单数' },
        { word: 'improving', pos: 'v.', desc: '现在分词 / 动名词' },
        { word: 'improved', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'improvement', pos: 'n.', desc: '提高；改善；改进之处' },
        { word: 'improver', pos: 'n.', desc: '改良者；改进剂' },
      ],
      adjectives: [
        { word: 'improved', pos: 'adj.', desc: '改进的；改良的；提高的' },
        { word: 'improvable', pos: 'adj.', desc: '可改进的；可提高的' },
      ],
      adverbs: [
        { word: 'improvably', pos: 'adv.', desc: '可改进地' },
      ],
    },
    collocations: [
      { phrase: 'improve English skills', type: '动宾短语', translation: '提高英语技能' },
      { phrase: 'improve on / upon sth', type: '动介短语', translation: '在某方面取得改进 / 突破' },
      { phrase: 'room for improvement', type: '名词短语', translation: '改进空间 / 提升余地' },
      { phrase: 'continuous improvement', type: '形名搭配', translation: '持续改进 / 不断完善' },
      { phrase: 'improve the quality of life', type: '动宾短语', translation: '改善生活质量' },
    ],
    sentences: [
      {
        meaningTag: '释义：提高，改善',
        en: 'Reading English books every day can effectively improve your vocabulary and fluency.',
        cn: '每天阅读英文书籍能有效提高你的词汇量与流利度。',
      },
      {
        meaningTag: '释义：增强，增进',
        en: 'Regular physical exercise and a balanced diet will greatly improve your overall health.',
        cn: '规律的体育锻炼与均衡饮食能极大增强你的身体素质。',
      },
      {
        meaningTag: '派生词拓展：improvement',
        en: 'There has been a remarkable improvement in her exam performance this semester.',
        cn: '这学期她在考试中的表现有了显著的提高。',
      },
    ],
  },
  develop: {
    word: 'develop',
    pos: 'v.',
    phonetic: '/dɪˈveləp/',
    directChinese: '发展；开发；培养；成长',
    family: {
      verbs: [
        { word: 'develop', pos: 'v.', desc: '发展，开发（原形）' },
        { word: 'develops', pos: 'v.', desc: '第三人称单数' },
        { word: 'developing', pos: 'v./adj.', desc: '现在分词；发展中的' },
        { word: 'developed', pos: 'v./adj.', desc: '过去分词；发达的' },
      ],
      nouns: [
        { word: 'development', pos: 'n.', desc: '发展；开发；进展' },
        { word: 'developer', pos: 'n.', desc: '开发者；开发商' },
      ],
      adjectives: [
        { word: 'developed', pos: 'adj.', desc: '发达的；成熟的' },
        { word: 'developing', pos: 'adj.', desc: '发展中的' },
        { word: 'developmental', pos: 'adj.', desc: '发展的；成长期的' },
      ],
      adverbs: [
        { word: 'developmentally', pos: 'adv.', desc: '在发育上；在发展方面' },
      ],
    },
    collocations: [
      { phrase: 'develop a habit', type: '动宾短语', translation: '养成良好习惯' },
      { phrase: 'economic development', type: '形名搭配', translation: '经济发展' },
      { phrase: 'developing country', type: '形名搭配', translation: '发展中国家' },
      { phrase: 'develop skills', type: '动宾短语', translation: '培养技能' },
    ],
    sentences: [
      {
        meaningTag: '释义：培养，养成',
        en: 'It takes time and patience to develop good study habits.',
        cn: '养成良好的学习习惯需要时间和耐心。',
      },
      {
        meaningTag: '释义：发展，开发',
        en: 'Scientists are working hard to develop green energy technologies.',
        cn: '科学家们正努力开发绿色能源技术。',
      },
    ],
  },
  protect: {
    word: 'protect',
    pos: 'v.',
    phonetic: '/prəˈtekt/',
    directChinese: '保护；保卫；防护',
    family: {
      verbs: [
        { word: 'protect', pos: 'v.', desc: '保护，保卫（原形）' },
        { word: 'protects', pos: 'v.', desc: '第三人称单数' },
        { word: 'protecting', pos: 'v.', desc: '现在分词 / 动名词' },
        { word: 'protected', pos: 'v./adj.', desc: '过去分词；受保护的' },
      ],
      nouns: [
        { word: 'protection', pos: 'n.', desc: '保护；防卫；保护物' },
        { word: 'protector', pos: 'n.', desc: '保护者；保护装置' },
      ],
      adjectives: [
        { word: 'protective', pos: 'adj.', desc: '给予保护的；防护性的' },
        { word: 'unprotected', pos: 'adj.', desc: '未受保护的' },
      ],
      adverbs: [
        { word: 'protectively', pos: 'adv.', desc: '保护地；关切地' },
      ],
    },
    collocations: [
      { phrase: 'protect the environment', type: '动宾短语', translation: '保护环境' },
      { phrase: 'protect sb from / against harm', type: '动介短语', translation: '保护某人免受伤害' },
      { phrase: 'environmental protection', type: '形名搭配', translation: '环境保护' },
      { phrase: 'protective clothing', type: '形名搭配', translation: '防护服' },
    ],
    sentences: [
      {
        meaningTag: '释义：保护环境',
        en: 'Everyone has a duty to protect the environment and save energy.',
        cn: '每个人都有责任保护环境并节约能源。',
      },
      {
        meaningTag: '释义：免受伤害',
        en: 'Wearing a helmet protects your head from serious injury while cycling.',
        cn: '骑自行车时佩戴头盔能保护头部免受严重伤害。',
      },
    ],
  },
  succeed: {
    word: 'succeed',
    pos: 'v.',
    phonetic: '/səkˈsiːd/',
    directChinese: '成功；获得成效；继承',
    family: {
      verbs: [
        { word: 'succeed', pos: 'v.', desc: '成功；继承（原形）' },
        { word: 'succeeds', pos: 'v.', desc: '第三人称单数' },
        { word: 'succeeding', pos: 'v.', desc: '现在分词；随后的' },
        { word: 'succeeded', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'success', pos: 'n.', desc: '成功；成就；胜利' },
        { word: 'successor', pos: 'n.', desc: '继任者；接班人' },
      ],
      adjectives: [
        { word: 'successful', pos: 'adj.', desc: '成功的；有成效的' },
        { word: 'unsuccessful', pos: 'adj.', desc: '不成功的；失败的' },
      ],
      adverbs: [
        { word: 'successfully', pos: 'adv.', desc: '成功地；顺利地' },
      ],
    },
    collocations: [
      { phrase: 'succeed in doing sth', type: '动介短语', translation: '成功做成某事' },
      { phrase: 'achieve great success', type: '动宾短语', translation: '取得巨大成功' },
      { phrase: 'key to success', type: '介词短语', translation: '成功的关键' },
      { phrase: 'a successful career', type: '形名搭配', translation: '成功的事业' },
    ],
    sentences: [
      {
        meaningTag: '释义：成功做成某事',
        en: 'If you keep trying and never give up, you will eventually succeed.',
        cn: '如果你不断尝试永不放弃，最终一定会取得成功。',
      },
      {
        meaningTag: '派生词拓展：success',
        en: 'Hard work, patience, and confidence are the foundation of success.',
        cn: '勤奋、耐心与信心是成功的基石。',
      },
    ],
  },
  decide: {
    word: 'decide',
    pos: 'v.',
    phonetic: '/dɪˈsaɪd/',
    directChinese: '决定；下定决心；裁决',
    family: {
      verbs: [
        { word: 'decide', pos: 'v.', desc: '决定（动词原形）' },
        { word: 'decides', pos: 'v.', desc: '第三人称单数' },
        { word: 'deciding', pos: 'v.', desc: '现在分词；决定性的' },
        { word: 'decided', pos: 'v./adj.', desc: '过去分词；明确的' },
      ],
      nouns: [
        { word: 'decision', pos: 'n.', desc: '决定；决议；果断' },
        { word: 'decider', pos: 'n.', desc: '做决定者；决胜局' },
      ],
      adjectives: [
        { word: 'decisive', pos: 'adj.', desc: '决定性的；果断坚决的' },
        { word: 'indecisive', pos: 'adj.', desc: '优柔寡断的' },
      ],
      adverbs: [
        { word: 'decisively', pos: 'adv.', desc: '果断地；决定性地' },
      ],
    },
    collocations: [
      { phrase: 'decide to do sth', type: '动宾搭配', translation: '决定去做某事' },
      { phrase: 'make a decision', type: '动宾短语', translation: '做出决定' },
      { phrase: 'play a decisive role', type: '动宾短语', translation: '起决定性作用' },
      { phrase: 'decide on / upon sth', type: '动介短语', translation: '选定 / 决定某事' },
    ],
    sentences: [
      {
        meaningTag: '释义：决定做某事',
        en: 'She decided to study harder to realize her dream of entering university.',
        cn: '她决定更加努力学习，以实现考上大学的梦想。',
      },
      {
        meaningTag: '释义：果断做出决定',
        en: 'In critical situations, a leader must act quickly and decisively.',
        cn: '在危急关头，领导者必须迅速且果断地采取行动。',
      },
    ],
  },
  compete: {
    word: 'compete',
    pos: 'v.',
    phonetic: '/kəmˈpiːt/',
    directChinese: '竞争；比赛；对抗',
    family: {
      verbs: [
        { word: 'compete', pos: 'v.', desc: '竞争，对抗（原形）' },
        { word: 'competes', pos: 'v.', desc: '第三人称单数' },
        { word: 'competing', pos: 'v.', desc: '现在分词；竞争中的' },
        { word: 'competed', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'competition', pos: 'n.', desc: '竞争；比赛；竞技' },
        { word: 'competitor', pos: 'n.', desc: '竞争者；参赛选手' },
        { word: 'competitiveness', pos: 'n.', desc: '竞争力' },
      ],
      adjectives: [
        { word: 'competitive', pos: 'adj.', desc: '竞争的；好胜的；有竞争力的' },
        { word: 'uncompetitive', pos: 'adj.', desc: '缺乏竞争力的' },
      ],
      adverbs: [
        { word: 'competitively', pos: 'adv.', desc: '有竞争力地' },
      ],
    },
    collocations: [
      { phrase: 'compete with / against sb', type: '动介短语', translation: '与某人竞争' },
      { phrase: 'compete for sth', type: '动介短语', translation: '为争取某物而竞争' },
      { phrase: 'fierce / keen competition', type: '形名搭配', translation: '激烈的竞争' },
      { phrase: 'competitive edge / advantage', type: '形名搭配', translation: '竞争优势' },
    ],
    sentences: [
      {
        meaningTag: '释义：参加比赛/竞争',
        en: 'Athletes from all over the world gathered to compete in the Olympic Games.',
        cn: '来自世界各地的运动员汇聚一堂，在奥林匹克运动会中同场竞技。',
      },
      {
        meaningTag: '形名拓展：competitive edge',
        en: 'Continuous learning gives you a competitive advantage in the future job market.',
        cn: '持续学习能在未来的就业市场中赋予你竞争优势。',
      },
    ],
  },
  inspire: {
    word: 'inspire',
    pos: 'v.',
    phonetic: '/ɪnˈspaɪər/',
    directChinese: '激励；鼓舞；赋予灵感',
    family: {
      verbs: [
        { word: 'inspire', pos: 'v.', desc: '激励，启示（原形）' },
        { word: 'inspires', pos: 'v.', desc: '第三人称单数' },
        { word: 'inspiring', pos: 'v./adj.', desc: '现在分词；鼓舞人心的' },
        { word: 'inspired', pos: 'v./adj.', desc: '过去分词；受启发的' },
      ],
      nouns: [
        { word: 'inspiration', pos: 'n.', desc: '灵感；鼓舞；吸气' },
      ],
      adjectives: [
        { word: 'inspiring', pos: 'adj.', desc: '令人鼓舞的；感人的' },
        { word: 'inspirational', pos: 'adj.', desc: '富有灵感的；励志的' },
      ],
      adverbs: [
        { word: 'inspiringly', pos: 'adv.', desc: '鼓舞人心地' },
      ],
    },
    collocations: [
      { phrase: 'inspire sb to do sth', type: '动宾短语', translation: '激励某人做某事' },
      { phrase: 'draw inspiration from', type: '动介短语', translation: '从……中汲取灵感' },
      { phrase: 'inspiring speech', type: '形名搭配', translation: '感人肺腑的演讲' },
      { phrase: 'source of inspiration', type: '名名短语', translation: '灵感的源泉' },
    ],
    sentences: [
      {
        meaningTag: '释义：激励他人',
        en: 'His brave spirit and perseverance inspired many young students.',
        cn: '他的勇敢精神与坚毅品质激励了许许多多的年轻学子。',
      },
      {
        meaningTag: '释义：获取灵感',
        en: 'Nature is always a boundless source of inspiration for poets and artists.',
        cn: '大自然始终是诗人和艺术家们取之不尽的灵感源泉。',
      },
    ],
  },
  communicate: {
    word: 'communicate',
    pos: 'v.',
    phonetic: '/kəˈmjuːnɪkeɪt/',
    directChinese: '交流；沟通；传达',
    family: {
      verbs: [
        { word: 'communicate', pos: 'v.', desc: '沟通，传达（原形）' },
        { word: 'communicates', pos: 'v.', desc: '第三人称单数' },
        { word: 'communicating', pos: 'v.', desc: '现在分词' },
        { word: 'communicated', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'communication', pos: 'n.', desc: '交流；通讯；信息传递' },
        { word: 'communicator', pos: 'n.', desc: '交流者；善于交际的人' },
      ],
      adjectives: [
        { word: 'communicative', pos: 'adj.', desc: '健谈的；善于交流的' },
        { word: 'uncommunicative', pos: 'adj.', desc: '不爱说话的；闭塞的' },
      ],
      adverbs: [
        { word: 'communicatively', pos: 'adv.', desc: '在交际方面' },
      ],
    },
    collocations: [
      { phrase: 'communicate with sb', type: '动介短语', translation: '与某人交流沟通' },
      { phrase: 'communication skills', type: '名名搭配', translation: '沟通技能' },
      { phrase: 'face-to-face communication', type: '形名搭配', translation: '面对面交流' },
      { phrase: 'effective communication', type: '形名搭配', translation: '有效沟通' },
    ],
    sentences: [
      {
        meaningTag: '释义：与人沟通',
        en: 'Learning to listen patiently is the foundation of communicating well with others.',
        cn: '学会耐心倾听是与他人良好沟通的基础。',
      },
      {
        meaningTag: '形名拓展：communication skills',
        en: 'Good communication skills are essential for teamwork and friendship.',
        cn: '良好的沟通技能对团队合作和维系友谊至关重要。',
      },
    ],
  },
  solve: {
    word: 'solve',
    pos: 'v.',
    phonetic: '/sɒlv/',
    directChinese: '解决；解答；化解',
    family: {
      verbs: [
        { word: 'solve', pos: 'v.', desc: '解决，解答（原形）' },
        { word: 'solves', pos: 'v.', desc: '第三人称单数' },
        { word: 'solving', pos: 'v.', desc: '现在分词' },
        { word: 'solved', pos: 'v./adj.', desc: '过去分词；已解决的' },
      ],
      nouns: [
        { word: 'solution', pos: 'n.', desc: '解决方案；答案；溶液' },
        { word: 'solver', pos: 'n.', desc: '解决者；解题人' },
      ],
      adjectives: [
        { word: 'solvable', pos: 'adj.', desc: '可解决的；可解的' },
        { word: 'unsolved', pos: 'adj.', desc: '未解的；未破获的' },
      ],
      adverbs: [],
    },
    collocations: [
      { phrase: 'solve a problem / puzzle', type: '动宾搭配', translation: '解决问题 / 破解谜题' },
      { phrase: 'find a solution to sth', type: '动介短语', translation: '找到某事的解决方案' },
      { phrase: 'problem-solving skills', type: '名名搭配', translation: '解决问题的能力' },
      { phrase: 'practical solution', type: '形名搭配', translation: '切实可行的解决方案' },
    ],
    sentences: [
      {
        meaningTag: '释义：解决问题',
        en: 'Through friendly discussion, both parties finally solved the disagreement.',
        cn: '通过友好商谈，双方最终化解了分歧。',
      },
      {
        meaningTag: '名词拓展：solution',
        en: 'We must work together to find an effective solution to traffic congestion.',
        cn: '我们必须齐心协力找到解决交通拥堵的有效方案。',
      },
    ],
  },
  environment: {
    word: 'environment',
    pos: 'n.',
    phonetic: '/ɪnˈvaɪrənmənt/',
    directChinese: '环境；生态环境；外界条件',
    family: {
      verbs: [],
      nouns: [
        { word: 'environment', pos: 'n.', desc: '环境；生态环境' },
        { word: 'environmentalist', pos: 'n.', desc: '环保人士；环境保护者' },
      ],
      adjectives: [
        { word: 'environmental', pos: 'adj.', desc: '自然环境的；有关环境的' },
      ],
      adverbs: [
        { word: 'environmentally', pos: 'adv.', desc: '在环境方面；从环保角度' },
      ],
    },
    collocations: [
      { phrase: 'protect the environment', type: '动宾短语', translation: '保护环境' },
      { phrase: 'environmental pollution', type: '形名搭配', translation: '环境污染' },
      { phrase: 'environmentally friendly', type: '副形搭配', translation: '环保的，对环境无害的' },
      { phrase: 'natural environment', type: '形名搭配', translation: '自然环境' },
    ],
    sentences: [
      {
        meaningTag: '释义：生态环境',
        en: 'Protecting the environment is essential for the survival of future generations.',
        cn: '保护生态环境对子孙后代的生存发展至关重要。',
      },
      {
        meaningTag: '副词搭配：环保产品',
        en: 'More and more families choose environmentally friendly products in their daily lives.',
        cn: '越来越多的家庭在日常生活中选用环保产品。',
      },
    ],
  },
  increase: {
    word: 'increase',
    pos: 'v.',
    phonetic: '/ɪnˈkriːs/',
    directChinese: '增加；增大；增长',
    family: {
      verbs: [
        { word: 'increase', pos: 'v.', desc: '增加，增大（原形）' },
        { word: 'increases', pos: 'v.', desc: '第三人称单数' },
        { word: 'increasing', pos: 'v./adj.', desc: '现在分词；不断增加的' },
        { word: 'increased', pos: 'v./adj.', desc: '过去分词；增长后的' },
      ],
      nouns: [
        { word: 'increase', pos: 'n.', desc: '增加；增长量' },
      ],
      adjectives: [
        { word: 'increasing', pos: 'adj.', desc: '逐渐增加的；越来越多的' },
        { word: 'increased', pos: 'adj.', desc: '增加的；提高的' },
      ],
      adverbs: [
        { word: 'increasingly', pos: 'adv.', desc: '日益，越来越……' },
      ],
    },
    collocations: [
      { phrase: 'increase knowledge / vocabulary', type: '动宾短语', translation: '增长知识 / 增加词汇量' },
      { phrase: 'on the increase', type: '介词短语', translation: '在增长中；呈上升趋势' },
      { phrase: 'rapid increase', type: '形名搭配', translation: '急剧增长' },
      { phrase: 'increasingly important', type: '副形搭配', translation: '日益重要' },
    ],
    sentences: [
      {
        meaningTag: '释义：增加知识与词汇',
        en: 'Extensive reading helps increase your vocabulary and widen your horizons.',
        cn: '广泛阅读有助于增加你的词汇量并开拓视野。',
      },
      {
        meaningTag: '副词用法：日益增加',
        en: 'Artificial intelligence is playing an increasingly important role in modern life.',
        cn: '人工智能在现代生活中正发挥着日益重要的作用。',
      },
    ],
  },
  reduce: {
    word: 'reduce',
    pos: 'v.',
    phonetic: '/rɪˈdjuːs/',
    directChinese: '减少；降低；缩小',
    family: {
      verbs: [
        { word: 'reduce', pos: 'v.', desc: '减少，降低（原形）' },
        { word: 'reduces', pos: 'v.', desc: '第三人称单数' },
        { word: 'reducing', pos: 'v.', desc: '现在分词' },
        { word: 'reduced', pos: 'v./adj.', desc: '过去分词；减少了的' },
      ],
      nouns: [
        { word: 'reduction', pos: 'n.', desc: '减少；降低；折扣' },
      ],
      adjectives: [
        { word: 'reduced', pos: 'adj.', desc: '缩小的；降低了的' },
        { word: 'reducible', pos: 'adj.', desc: '可缩小的；可还原的' },
      ],
      adverbs: [],
    },
    collocations: [
      { phrase: 'reduce pollution / waste', type: '动宾短语', translation: '减少污染 / 浪费' },
      { phrase: 'reduce stress / pressure', type: '动宾短语', translation: '减缓压力' },
      { phrase: 'price reduction', type: '名名搭配', translation: '降价；减价' },
      { phrase: 'reduce speed', type: '动宾短语', translation: '减速' },
    ],
    sentences: [
      {
        meaningTag: '释义：减少浪费',
        en: 'We should bring reusable shopping bags to reduce plastic waste.',
        cn: '我们应当携带可重复使用的购物袋，以减少塑料浪费。',
      },
      {
        meaningTag: '释义：减缓压力',
        en: 'Listening to gentle music is a wonderful way to reduce daily stress.',
        cn: '聆听柔和的音乐是减缓日常压力的极好方式。',
      },
    ],
  },
};

// 常见中文词汇到英文核心词汇的高速双向索引表
export const EXPANDED_CHINESE_MAP: Record<string, { word: string; pos: string; directMeaning: string }> = {
  提高: { word: 'improve', pos: 'v.', directMeaning: '提高；改善；增强；增进' },
  改善: { word: 'improve', pos: 'v.', directMeaning: '改善；提高；增强；增进' },
  增强: { word: 'improve', pos: 'v.', directMeaning: '增强；提高；增进' },
  增进: { word: 'improve', pos: 'v.', directMeaning: '增进；促进；提高' },
  提升: { word: 'improve', pos: 'v.', directMeaning: '提升；提高；改善' },
  发展: { word: 'develop', pos: 'v.', directMeaning: '发展；开发；培养；成长' },
  开发: { word: 'develop', pos: 'v.', directMeaning: '开发；研制；培养' },
  培养: { word: 'develop', pos: 'v.', directMeaning: '培养；养成；发展' },
  保护: { word: 'protect', pos: 'v.', directMeaning: '保护；保卫；防护' },
  保卫: { word: 'protect', pos: 'v.', directMeaning: '保卫；守护；防御' },
  成功: { word: 'succeed', pos: 'v.', directMeaning: '成功；获得成效；继承' },
  胜利: { word: 'succeed', pos: 'v.', directMeaning: '胜利；成功' },
  决定: { word: 'decide', pos: 'v.', directMeaning: '决定；下定决心；裁决' },
  下定决心: { word: 'decide', pos: 'v.', directMeaning: '下定决心；决定' },
  竞争: { word: 'compete', pos: 'v.', directMeaning: '竞争；比赛；对抗' },
  比赛: { word: 'compete', pos: 'v.', directMeaning: '比赛；竞技；竞争' },
  鼓舞: { word: 'inspire', pos: 'v.', directMeaning: '激励；鼓舞；赋予灵感' },
  激励: { word: 'inspire', pos: 'v.', directMeaning: '激励；激发；鼓舞' },
  交流: { word: 'communicate', pos: 'v.', directMeaning: '交流；沟通；传达' },
  沟通: { word: 'communicate', pos: 'v.', directMeaning: '沟通；交流；传达' },
  解决: { word: 'solve', pos: 'v.', directMeaning: '解决；解答；化解' },
  解答: { word: 'solve', pos: 'v.', directMeaning: '解答；解开；解决' },
  环境: { word: 'environment', pos: 'n.', directMeaning: '环境；生态环境；外界条件' },
  增加: { word: 'increase', pos: 'v.', directMeaning: '增加；增大；增长' },
  增长: { word: 'increase', pos: 'v.', directMeaning: '增长；提升；增加' },
  减少: { word: 'reduce', pos: 'v.', directMeaning: '减少；降低；缩小' },
  降低: { word: 'reduce', pos: 'v.', directMeaning: '降低；减少；减弱' },
};
