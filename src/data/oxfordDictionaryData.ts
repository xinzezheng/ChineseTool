// 牛津初阶英汉双解词典（Oxford Elementary Learner's English-Chinese Dictionary）本地离线核心数据库
// 支持中英双向秒级互译、词性标准标注、词族演变派生、短语搭配与经典造句

export interface OxfordWordItem {
  word: string;
  pos: string;
  phonetic: string;
  directChinese: string;
  family: {
    verbs?: { word: string; pos: string; desc: string; formNote?: string }[];
    nouns?: { word: string; pos: string; desc: string; formNote?: string }[];
    adjectives?: { word: string; pos: string; desc: string; formNote?: string }[];
    adverbs?: { word: string; pos: string; desc: string; formNote?: string }[];
  };
  collocations: { phrase: string; type: string; translation: string }[];
  sentences: { meaningTag: string; en: string; cn: string }[];
}

export const OXFORD_DICTIONARY_DB: Record<string, OxfordWordItem> = {
  // A
  accept: {
    word: 'accept',
    pos: 'v.',
    phonetic: '/əkˈsept/',
    directChinese: '接受；承认；同意',
    family: {
      verbs: [
        { word: 'accept', pos: 'v.', desc: '动词原形' },
        { word: 'accepts', pos: 'v.', desc: '第三人称单数' },
        { word: 'accepting', pos: 'v.', desc: '现在分词' },
        { word: 'accepted', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'acceptance', pos: 'n.', desc: '接受；赞同；容纳' }],
      adjectives: [
        { word: 'acceptable', pos: 'adj.', desc: '可接受的；合意的' },
        { word: 'unacceptable', pos: 'adj.', desc: '不可接受的' },
      ],
      adverbs: [{ word: 'acceptably', pos: 'adv.', desc: '可接受地；差强人意地' }],
    },
    collocations: [
      { phrase: 'accept an offer', type: '动宾搭配', translation: '接受提议 / 接受出价' },
      { phrase: 'accept the truth', type: '动宾搭配', translation: '接受事实' },
      { phrase: 'willing to accept', type: '形容词短语', translation: '乐意接受' },
    ],
    sentences: [
      {
        meaningTag: '接受建议',
        en: 'She decided to accept the job offer in Beijing.',
        cn: '她决定接受北京那份工作的录用通知。',
      },
      {
        meaningTag: '承认事实',
        en: 'We must learn to accept our own mistakes.',
        cn: '我们必须学会接受并承认自己的错误。',
      },
    ],
  },

  achieve: {
    word: 'achieve',
    pos: 'v.',
    phonetic: '/əˈtʃiːv/',
    directChinese: '实现；达到；取得；完成',
    family: {
      verbs: [
        { word: 'achieve', pos: 'v.', desc: '动词原形' },
        { word: 'achieves', pos: 'v.', desc: '第三人称单数' },
        { word: 'achieving', pos: 'v.', desc: '现在分词' },
        { word: 'achieved', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'achievement', pos: 'n.', desc: '成就；成绩；达成' },
        { word: 'achiever', pos: 'n.', desc: '成功者；有抱负的人' },
      ],
      adjectives: [{ word: 'achievable', pos: 'adj.', desc: '可达成的；做得成的' }],
    },
    collocations: [
      { phrase: 'achieve a goal', type: '动宾短语', translation: '实现目标' },
      { phrase: 'achieve success', type: '动宾短语', translation: '取得成功' },
      { phrase: 'a sense of achievement', type: '介词短语', translation: '成就感' },
    ],
    sentences: [
      {
        meaningTag: '实现理想',
        en: 'Through hard work, he achieved his childhood dream.',
        cn: '通过艰苦努力，他实现了自己童年的梦想。',
      },
      {
        meaningTag: '取得进步',
        en: 'Our team achieved great progress this semester.',
        cn: '我们团队这个学期取得了显著的进步。',
      },
    ],
  },

  act: {
    word: 'act',
    pos: 'v./n.',
    phonetic: '/ækt/',
    directChinese: '行动；做事；扮演；行为；法令',
    family: {
      verbs: [
        { word: 'act', pos: 'v.', desc: '动词原形' },
        { word: 'acts', pos: 'v.', desc: '第三人称单数' },
        { word: 'acting', pos: 'v.', desc: '现在分词 / 演技' },
        { word: 'acted', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'act', pos: 'n.', desc: '行为；一幕；法案' },
        { word: 'action', pos: 'n.', desc: '行动；动作；活动' },
        { word: 'activity', pos: 'n.', desc: '活动；活跃状态' },
        { word: 'actor', pos: 'n.', desc: '男演员；参与者' },
        { word: 'actress', pos: 'n.', desc: '女演员' },
      ],
      adjectives: [
        { word: 'active', pos: 'adj.', desc: '积极的；活跃的' },
        { word: 'inactive', pos: 'adj.', desc: '不活跃的；消极的' },
      ],
      adverbs: [{ word: 'actively', pos: 'adv.', desc: '积极地；活跃地' }],
    },
    collocations: [
      { phrase: 'take action', type: '固定动宾', translation: '采取行动' },
      { phrase: 'act as', type: '动介短语', translation: '充当；担任' },
      { phrase: 'an act of kindness', type: '名词短语', translation: '善意之举' },
    ],
    sentences: [
      {
        meaningTag: '立即行动',
        en: 'We need to act immediately before the situation gets worse.',
        cn: '在情况进一步恶化之前，我们需要立即采取行动。',
      },
      {
        meaningTag: '舞台表演',
        en: 'He loves to act in school drama performances.',
        cn: '他喜欢在学校的话剧表演中扮演角色。',
      },
    ],
  },

  admire: {
    word: 'admire',
    pos: 'v.',
    phonetic: '/ədˈmaɪə(r)/',
    directChinese: '钦佩；佩服；赞赏；欣然观赏',
    family: {
      verbs: [
        { word: 'admire', pos: 'v.', desc: '动词原形' },
        { word: 'admires', pos: 'v.', desc: '第三人称单数' },
        { word: 'admiring', pos: 'v.', desc: '现在分词' },
        { word: 'admired', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'admiration', pos: 'n.', desc: '钦佩；赞美；羡慕' },
        { word: 'admirer', pos: 'n.', desc: '仰慕者；赞赏者' },
      ],
      adjectives: [{ word: 'admirable', pos: 'adj.', desc: '令人钦佩的；极佳的' }],
      adverbs: [{ word: 'admirably', pos: 'adv.', desc: '极好地；令人钦佩地' }],
    },
    collocations: [
      { phrase: 'admire sb for sth', type: '动宾介词', translation: '因某事钦佩某人' },
      { phrase: 'full of admiration', type: '介词短语', translation: '充满钦佩之情' },
    ],
    sentences: [
      {
        meaningTag: '表达敬佩',
        en: 'I really admire your courage and perseverance.',
        cn: '我非常钦佩你的勇气与毅力。',
      },
      {
        meaningTag: '观赏美景',
        en: 'Visitors stopped to admire the beautiful mountain view.',
        cn: '游客们停下脚步赞美这优美的山景。',
      },
    ],
  },

  admit: {
    word: 'admit',
    pos: 'v.',
    phonetic: '/ədˈmɪt/',
    directChinese: '承认；准许进入；录取；收治',
    family: {
      verbs: [
        { word: 'admit', pos: 'v.', desc: '动词原形' },
        { word: 'admits', pos: 'v.', desc: '第三人称单数' },
        { word: 'admitting', pos: 'v.', desc: '现在分词（双写t）' },
        { word: 'admitted', pos: 'v.', desc: '过去式 / 过去分词（双写t）' },
      ],
      nouns: [
        { word: 'admission', pos: 'n.', desc: '准许进入；入场费；承认' },
        { word: 'admittance', pos: 'n.', desc: '入场权；准入' },
      ],
      adjectives: [{ word: 'admissible', pos: 'adj.', desc: '可采纳的；可容许的' }],
    },
    collocations: [
      { phrase: 'admit doing sth', type: '固定用法', translation: '承认做过某事' },
      { phrase: 'be admitted to', type: '被动短语', translation: '被……大学录取 / 被收治入院' },
    ],
    sentences: [
      {
        meaningTag: '承认过错',
        en: 'He admitted that he had made a serious calculation mistake.',
        cn: '他承认自己在计算上犯了一个严重的错误。',
      },
      {
        meaningTag: '高校录取',
        en: 'She was admitted to her top choice university this summer.',
        cn: '今年夏天她被第一志愿大学顺利录取了。',
      },
    ],
  },

  advice: {
    word: 'advice',
    pos: 'n.',
    phonetic: '/ədˈvaɪs/',
    directChinese: '建议；忠告；劝告（不可数名词）',
    family: {
      verbs: [{ word: 'advise', pos: 'v.', desc: '建议；向……提供意见' }],
      nouns: [
        { word: 'advice', pos: 'n.', desc: '建议（不可数，一张建议用a piece of advice）' },
        { word: 'adviser', pos: 'n.', desc: '顾问；指导老师' },
      ],
      adjectives: [{ word: 'advisable', pos: 'adj.', desc: '明智的；可取的' }],
    },
    collocations: [
      { phrase: 'a piece of advice', type: '量词搭配', translation: '一条建议' },
      { phrase: 'follow sb’s advice', type: '动宾短语', translation: '采纳某人的建议' },
      { phrase: 'ask for advice', type: '动宾短语', translation: '征求意见' },
    ],
    sentences: [
      {
        meaningTag: '听取忠告',
        en: 'You had better take the doctor’s advice and rest more.',
        cn: '你最好听从医生的建议，多多卧床休息。',
      },
      {
        meaningTag: '实用指导',
        en: 'The teacher gave us some helpful advice on essay writing.',
        cn: '老师就论文写作向我们提供了若干实用的建议。',
      },
    ],
  },

  advise: {
    word: 'advise',
    pos: 'v.',
    phonetic: '/ədˈvaɪz/',
    directChinese: '建议；劝告；向……提出意见',
    family: {
      verbs: [
        { word: 'advise', pos: 'v.', desc: '动词原形' },
        { word: 'advises', pos: 'v.', desc: '第三人称单数' },
        { word: 'advising', pos: 'v.', desc: '现在分词' },
        { word: 'advised', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'advice', pos: 'n.', desc: '建议；忠告（不可数名词）' },
        { word: 'advisor', pos: 'n.', desc: '顾问；导师' },
      ],
      adjectives: [{ word: 'advisable', pos: 'adj.', desc: '明智的；合理的' }],
    },
    collocations: [
      { phrase: 'advise sb to do sth', type: '动词句型', translation: '建议某人做某事' },
      { phrase: 'advise against doing', type: '动词句型', translation: '劝阻不要做某事' },
    ],
    sentences: [
      {
        meaningTag: '提供建议',
        en: 'The doctor advised him to give up smoking immediately.',
        cn: '医生建议他立刻戒烟。',
      },
      {
        meaningTag: '出行劝告',
        en: 'We strongly advise travelers to check weather reports in advance.',
        cn: '我们强烈建议旅行者提前查阅天气预报。',
      },
    ],
  },

  agree: {
    word: 'agree',
    pos: 'v.',
    phonetic: '/əˈɡriː/',
    directChinese: '同意；赞同；商定；意见一致',
    family: {
      verbs: [
        { word: 'agree', pos: 'v.', desc: '动词原形' },
        { word: 'agrees', pos: 'v.', desc: '第三人称单数' },
        { word: 'agreeing', pos: 'v.', desc: '现在分词' },
        { word: 'agreed', pos: 'v.', desc: '过去式 / 过去分词' },
        { word: 'disagree', pos: 'v.', desc: '不同意；反对' },
      ],
      nouns: [
        { word: 'agreement', pos: 'n.', desc: '协议；一致意见；赞同' },
        { word: 'disagreement', pos: 'n.', desc: '分歧；争议' },
      ],
      adjectives: [
        { word: 'agreeable', pos: 'adj.', desc: '令人愉快的；欣然赞同的' },
      ],
      adverbs: [{ word: 'agreeably', pos: 'adv.', desc: '令人愉快地' }],
    },
    collocations: [
      { phrase: 'agree with sb', type: '动介短语', translation: '同意某人的观点' },
      { phrase: 'agree on sth', type: '动介短语', translation: '就某事达成一致' },
      { phrase: 'reach an agreement', type: '动宾短语', translation: '达成协议' },
    ],
    sentences: [
      {
        meaningTag: '观点一致',
        en: 'I totally agree with your view on environmental protection.',
        cn: '我完全赞同你关于环境保护的观点。',
      },
      {
        meaningTag: '签署协议',
        en: 'The two countries agreed to sign a trade treaty.',
        cn: '两国商定签署一项双边贸易协定。',
      },
    ],
  },

  allow: {
    word: 'allow',
    pos: 'v.',
    phonetic: '/əˈlaʊ/',
    directChinese: '允许；准许；给予；留出',
    family: {
      verbs: [
        { word: 'allow', pos: 'v.', desc: '动词原形' },
        { word: 'allows', pos: 'v.', desc: '第三人称单数' },
        { word: 'allowing', pos: 'v.', desc: '现在分词' },
        { word: 'allowed', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'allowance', pos: 'n.', desc: '零用钱；津贴；限额' }],
      adjectives: [{ word: 'allowable', pos: 'adj.', desc: '可允许的' }],
    },
    collocations: [
      { phrase: 'allow sb to do sth', type: '动词句型', translation: '允许某人做某事' },
      { phrase: 'be allowed to do', type: '被动句型', translation: '被准许做某事' },
    ],
    sentences: [
      {
        meaningTag: '允许入内',
        en: 'Visitors are not allowed to take photos in this museum.',
        cn: '本博物馆内禁止游客拍照。',
      },
      {
        meaningTag: '留出时间',
        en: 'Please allow extra time for traffic delays on rainy days.',
        cn: '下雨天请为交通延误留出额外的富余时间。',
      },
    ],
  },

  announce: {
    word: 'announce',
    pos: 'v.',
    phonetic: '/əˈnaʊns/',
    directChinese: '宣布；宣告；播报；声称',
    family: {
      verbs: [
        { word: 'announce', pos: 'v.', desc: '动词原形' },
        { word: 'announces', pos: 'v.', desc: '第三人称单数' },
        { word: 'announcing', pos: 'v.', desc: '现在分词' },
        { word: 'announced', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'announcement', pos: 'n.', desc: '公告；告示；发表' },
        { word: 'announcer', pos: 'n.', desc: '播音员；广播员' },
      ],
    },
    collocations: [
      { phrase: 'announce the winner', type: '动宾短语', translation: '宣布获胜者' },
      { phrase: 'make an announcement', type: '动宾短语', translation: '发布一项公告' },
    ],
    sentences: [
      {
        meaningTag: '发布通知',
        en: 'The school announced the date for the sports meet yesterday.',
        cn: '学校昨天正式宣布了运动会的举行日期。',
      },
      {
        meaningTag: '广播播报',
        en: 'The train announcer announced that the train was arriving.',
        cn: '列车播音员通告列车即将进站。',
      },
    ],
  },

  anxious: {
    word: 'anxious',
    pos: 'adj.',
    phonetic: '/ˈæŋkʃəs/',
    directChinese: '焦虑的；担心的；渴望的；急切的',
    family: {
      nouns: [
        { word: 'anxiety', pos: 'n.', desc: '焦虑；挂念；不安' },
      ],
      adjectives: [{ word: 'anxious', pos: 'adj.', desc: '形容词原形' }],
      adverbs: [{ word: 'anxiously', pos: 'adv.', desc: '焦急地；不安地' }],
    },
    collocations: [
      { phrase: 'anxious about sth', type: '介词搭配', translation: '为某事感到焦虑' },
      { phrase: 'anxious to do sth', type: '不定式搭配', translation: '渴望做某事；急切想做' },
    ],
    sentences: [
      {
        meaningTag: '担心挂念',
        en: 'Parents are often anxious about their children’s safety.',
        cn: '父母常常挂念担忧孩子的安全。',
      },
      {
        meaningTag: '渴望求知',
        en: 'He was anxious to know the exam results as soon as possible.',
        cn: '他非常急切地想尽早知道考试成绩。',
      },
    ],
  },

  appear: {
    word: 'appear',
    pos: 'v.',
    phonetic: '/əˈpɪə(r)/',
    directChinese: '出现；显露；看来；似乎；登台',
    family: {
      verbs: [
        { word: 'appear', pos: 'v.', desc: '动词原形' },
        { word: 'appears', pos: 'v.', desc: '第三人称单数' },
        { word: 'appearing', pos: 'v.', desc: '现在分词' },
        { word: 'appeared', pos: 'v.', desc: '过去式 / 过去分词' },
        { word: 'disappear', pos: 'v.', desc: '消失；不见' },
      ],
      nouns: [
        { word: 'appearance', pos: 'n.', desc: '外表；露面；出现' },
        { word: 'disappearance', pos: 'n.', desc: '失踪；消逝' },
      ],
      adverbs: [{ word: 'apparently', pos: 'adv.', desc: '显然；看来' }],
    },
    collocations: [
      { phrase: 'appear to be', type: '系表结构', translation: '似乎；看来好像' },
      { phrase: 'make an appearance', type: '动宾短语', translation: '露面；公开亮相' },
    ],
    sentences: [
      {
        meaningTag: '太阳升起',
        en: 'A bright rainbow appeared in the sky after the storm.',
        cn: '暴风雨过后，天空中出现了一道绚丽的彩虹。',
      },
      {
        meaningTag: '表面看来',
        en: 'The problem appears simple, but requires careful thought.',
        cn: '这个问题看似简单，但需要认真推敲。',
      },
    ],
  },

  apply: {
    word: 'apply',
    pos: 'v.',
    phonetic: '/əˈplaɪ/',
    directChinese: '申请；应用；涂抹；适用',
    family: {
      verbs: [
        { word: 'apply', pos: 'v.', desc: '动词原形' },
        { word: 'applies', pos: 'v.', desc: '第三人称单数' },
        { word: 'applying', pos: 'v.', desc: '现在分词' },
        { word: 'applied', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'application', pos: 'n.', desc: '申请；应用程序；应用' },
        { word: 'applicant', pos: 'n.', desc: '申请人；应聘者' },
        { word: 'appliance', pos: 'n.', desc: '器具；家用电器' },
      ],
      adjectives: [{ word: 'applicable', pos: 'adj.', desc: '适用的；适宜的' }],
    },
    collocations: [
      { phrase: 'apply for a job', type: '动介短语', translation: '申请一份工作' },
      { phrase: 'apply theory to practice', type: '动宾介词', translation: '把理论应用于实践' },
      { phrase: 'fill in an application form', type: '名词搭配', translation: '填写申请表' },
    ],
    sentences: [
      {
        meaningTag: '提出申请',
        en: 'Hundreds of students applied for the exchange program.',
        cn: '数百名学生申请了这个国际交流项目。',
      },
      {
        meaningTag: '学以致用',
        en: 'We should apply what we learn in school to everyday life.',
        cn: '我们应当将学校学到的知识运用到日常生活中。',
      },
    ],
  },

  approve: {
    word: 'approve',
    pos: 'v.',
    phonetic: '/əˈpruːv/',
    directChinese: '赞成；同意；批准；认可',
    family: {
      verbs: [
        { word: 'approve', pos: 'v.', desc: '动词原形' },
        { word: 'approves', pos: 'v.', desc: '第三人称单数' },
        { word: 'approving', pos: 'v.', desc: '现在分词' },
        { word: 'approved', pos: 'v.', desc: '过去式 / 过去分词' },
        { word: 'disapprove', pos: 'v.', desc: '不赞成；反对' },
      ],
      nouns: [
        { word: 'approval', pos: 'n.', desc: '赞成；批准；认可' },
        { word: 'disapproval', pos: 'n.', desc: '不赞成；反对意见' },
      ],
      adjectives: [{ word: 'approving', pos: 'adj.', desc: '赞许的' }],
      adverbs: [{ word: 'approvingly', pos: 'adv.', desc: '赞许地' }],
    },
    collocations: [
      { phrase: 'approve of sth', type: '动介短语', translation: '赞成某事' },
      { phrase: 'win sb’s approval', type: '动宾短语', translation: '赢得某人的赞许与认可' },
    ],
    sentences: [
      {
        meaningTag: '父母赞同',
        en: 'Her parents approved of her decision to study medicine.',
        cn: '她的父母赞成她学医的决定。',
      },
      {
        meaningTag: '官方批准',
        en: 'The municipal committee approved the new construction plan.',
        cn: '市委员会正式批准了这项新的建设规划。',
      },
    ],
  },

  attract: {
    word: 'attract',
    pos: 'v.',
    phonetic: '/əˈtrækt/',
    directChinese: '吸引；引起……的注意；诱引',
    family: {
      verbs: [
        { word: 'attract', pos: 'v.', desc: '动词原形' },
        { word: 'attracts', pos: 'v.', desc: '第三人称单数' },
        { word: 'attracting', pos: 'v.', desc: '现在分词' },
        { word: 'attracted', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'attraction', pos: 'n.', desc: '吸引力；名胜景点' },
        { word: 'attractiveness', pos: 'n.', desc: '魅力；吸引人的特性' },
      ],
      adjectives: [
        { word: 'attractive', pos: 'adj.', desc: '有吸引力的；好看的' },
        { word: 'unattractive', pos: 'adj.', desc: '无吸引力的；平庸的' },
      ],
      adverbs: [{ word: 'attractively', pos: 'adv.', desc: '动人地；有吸引力地' }],
    },
    collocations: [
      { phrase: 'tourist attraction', type: '常用名词', translation: '旅游胜地 / 景点' },
      { phrase: 'attract public attention', type: '动宾短语', translation: '吸引公众注意力' },
    ],
    sentences: [
      {
        meaningTag: '吸引游客',
        en: 'The Great Wall attracts millions of travelers every year.',
        cn: '万里长城每年吸引数以百万计的中外游客。',
      },
      {
        meaningTag: '外表吸引人',
        en: 'She was attracted by the vibrant culture of the ancient town.',
        cn: '她被这座古城生机勃勃的文化所深深吸引。',
      },
    ],
  },

  // B
  balance: {
    word: 'balance',
    pos: 'n./v.',
    phonetic: '/ˈbæləns/',
    directChinese: '平衡；天平；结余；保持平衡',
    family: {
      verbs: [
        { word: 'balance', pos: 'v.', desc: '使平衡；权衡' },
        { word: 'balances', pos: 'v.', desc: '第三人称单数' },
        { word: 'balancing', pos: 'v.', desc: '现在分词' },
        { word: 'balanced', pos: 'v./adj.', desc: '保持了平衡；均衡的' },
      ],
      nouns: [{ word: 'balance', pos: 'n.', desc: '平衡；余额' }],
      adjectives: [
        { word: 'balanced', pos: 'adj.', desc: '均衡的；平稳的' },
        { word: 'unbalanced', pos: 'adj.', desc: '不平衡的；失衡的' },
      ],
    },
    collocations: [
      { phrase: 'keep one’s balance', type: '动宾短语', translation: '保持平衡' },
      { phrase: 'lose one’s balance', type: '动宾短语', translation: '失去平衡' },
      { phrase: 'a balanced diet', type: '形名搭配', translation: '均衡饮食' },
    ],
    sentences: [
      {
        meaningTag: '保持身心平衡',
        en: 'It is very important to balance study with rest and exercise.',
        cn: '将学习与休息、体育锻炼保持平衡是非常重要的。',
      },
      {
        meaningTag: '保持身体平衡',
        en: 'The gymnast struggled to keep her balance on the beam.',
        cn: '体操运动员在平衡木上努力保持身体平衡。',
      },
    ],
  },

  brave: {
    word: 'brave',
    pos: 'adj.',
    phonetic: '/breɪv/',
    directChinese: '勇敢的；无畏的；英勇的',
    family: {
      nouns: [{ word: 'bravery', pos: 'n.', desc: '勇敢；英勇行为' }],
      adjectives: [
        { word: 'brave', pos: 'adj.', desc: '形容词原形' },
        { word: 'braver', pos: 'adj.', desc: '比较级：更勇敢的' },
        { word: 'bravest', pos: 'adj.', desc: '最高级：最勇敢的' },
      ],
      adverbs: [{ word: 'bravely', pos: 'adv.', desc: '英勇地；勇敢地' }],
    },
    collocations: [
      { phrase: 'a brave soldier', type: '形名搭配', translation: '英勇的战士' },
      { phrase: 'act bravely', type: '动副短语', translation: '勇敢地行动' },
    ],
    sentences: [
      {
        meaningTag: '救人壮举',
        en: 'The brave firefighter rescued two children from the burning house.',
        cn: '那位勇敢的消防员从烈火中的屋子里救出了两个孩子。',
      },
      {
        meaningTag: '直面挑战',
        en: 'You must be brave when facing unknown difficulties.',
        cn: '面对未知的困难时，你必须保持勇敢。',
      },
    ],
  },

  breathe: {
    word: 'breathe',
    pos: 'v.',
    phonetic: '/briːð/',
    directChinese: '呼吸；轻语',
    family: {
      verbs: [
        { word: 'breathe', pos: 'v.', desc: '动词原形' },
        { word: 'breathes', pos: 'v.', desc: '第三人称单数' },
        { word: 'breathing', pos: 'v.', desc: '现在分词' },
        { word: 'breathed', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'breath', pos: 'n.', desc: '气息；呼吸（发音/breθ/）' },
      ],
      adjectives: [
        { word: 'breathless', pos: 'adj.', desc: '气喘吁吁的；屏息的' },
        { word: 'breathtaking', pos: 'adj.', desc: '令人叹为观止的；惊人的' },
      ],
    },
    collocations: [
      { phrase: 'take a deep breath', type: '动宾短语', translation: '深吸一口气' },
      { phrase: 'breathe in / breathe out', type: '动副短语', translation: '吸气 / 呼气' },
      { phrase: 'out of breath', type: '介词短语', translation: '上气不接下气' },
    ],
    sentences: [
      {
        meaningTag: '呼吸新鲜空气',
        en: 'Open the window and breathe in some fresh morning air.',
        cn: '打开窗户，深呼吸一些清晨的新鲜空气。',
      },
      {
        meaningTag: '长跑后气喘',
        en: 'After running the 800-meter race, he was totally out of breath.',
        cn: '跑完八百米之后，他已经完全上气不接下气了。',
      },
    ],
  },

  // C
  celebrate: {
    word: 'celebrate',
    pos: 'v.',
    phonetic: '/ˈselɪbreɪt/',
    directChinese: '庆祝；庆贺；赞美',
    family: {
      verbs: [
        { word: 'celebrate', pos: 'v.', desc: '动词原形' },
        { word: 'celebrates', pos: 'v.', desc: '第三人称单数' },
        { word: 'celebrating', pos: 'v.', desc: '现在分词' },
        { word: 'celebrated', pos: 'v./adj.', desc: '庆贺了；著名的' },
      ],
      nouns: [
        { word: 'celebration', pos: 'n.', desc: '庆祝活动；庆典' },
        { word: 'celebrity', pos: 'n.', desc: '名人；名流' },
      ],
    },
    collocations: [
      { phrase: 'celebrate a birthday', type: '动宾短语', translation: '过生日 / 庆祝生日' },
      { phrase: 'celebrate the festival', type: '动宾短语', translation: '欢度节日' },
      { phrase: 'in celebration of', type: '介词短语', translation: '为庆祝……' },
    ],
    sentences: [
      {
        meaningTag: '欢度佳节',
        en: 'Families gather together to celebrate the Spring Festival in China.',
        cn: '在中国，家家户户欢聚一堂共度新春佳节。',
      },
      {
        meaningTag: '庆祝胜利',
        en: 'The team held a party to celebrate their football victory.',
        cn: '球队举行了一场聚会来庆祝足球赛的胜利。',
      },
    ],
  },

  compare: {
    word: 'compare',
    pos: 'v.',
    phonetic: '/kəmˈpeə(r)/',
    directChinese: '比较；对比；把……比作',
    family: {
      verbs: [
        { word: 'compare', pos: 'v.', desc: '动词原形' },
        { word: 'compares', pos: 'v.', desc: '第三人称单数' },
        { word: 'comparing', pos: 'v.', desc: '现在分词' },
        { word: 'compared', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'comparison', pos: 'n.', desc: '比较；对照' }],
      adjectives: [
        { word: 'comparable', pos: 'adj.', desc: '可比较的；相当的' },
        { word: 'comparative', pos: 'adj.', desc: '相对的；比较级的' },
      ],
      adverbs: [{ word: 'comparatively', pos: 'adv.', desc: '相对而言地；较为' }],
    },
    collocations: [
      { phrase: 'compare with / to', type: '动介短语', translation: '与……相比；比作' },
      { phrase: 'in comparison with', type: '介词短语', translation: '与……比较起来' },
    ],
    sentences: [
      {
        meaningTag: '价格对比',
        en: 'You should compare the prices of the two stores before buying.',
        cn: '在购买之前，你应当对比这两家店的价格。',
      },
      {
        meaningTag: '比喻修辞',
        en: 'Poets often compare life to a long and winding road.',
        cn: '诗人常常把人生比作一条漫长蜿蜒的道路。',
      },
    ],
  },

  compete: {
    word: 'compete',
    pos: 'v.',
    phonetic: '/kəmˈpiːt/',
    directChinese: '竞争；比赛；争夺',
    family: {
      verbs: [
        { word: 'compete', pos: 'v.', desc: '动词原形' },
        { word: 'competes', pos: 'v.', desc: '第三人称单数' },
        { word: 'competing', pos: 'v.', desc: '现在分词' },
        { word: 'competed', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'competition', pos: 'n.', desc: '比赛；竞技；竞争' },
        { word: 'competitor', pos: 'n.', desc: '竞争对手；参赛者' },
        { word: 'competence', pos: 'n.', desc: '能力；胜任力' },
      ],
      adjectives: [
        { word: 'competitive', pos: 'adj.', desc: '具有竞争力的；好胜的' },
        { word: 'competent', pos: 'adj.', desc: '有能力的；称职的' },
      ],
      adverbs: [{ word: 'competitively', pos: 'adv.', desc: '有竞争力地' }],
    },
    collocations: [
      { phrase: 'compete against / with', type: '动介短语', translation: '与……竞争' },
      { phrase: 'compete in the Olympics', type: '动介短语', translation: '参加奥运会' },
    ],
    sentences: [
      {
        meaningTag: '体育角逐',
        en: 'Athletes from over 200 nations competed in the Olympic Games.',
        cn: '来自200多个国家和地区的运动员在奥运会上同场竞技。',
      },
      {
        meaningTag: '商业市场竞争',
        en: 'Small companies must innovate to compete with larger corporations.',
        cn: '小企业必须不断创新才能与大型企业抗衡竞争。',
      },
    ],
  },

  courage: {
    word: 'courage',
    pos: 'n.',
    phonetic: '/ˈkʌrɪdʒ/',
    directChinese: '勇气；胆量；魄力',
    family: {
      verbs: [
        { word: 'encourage', pos: 'v.', desc: '鼓励；激励' },
        { word: 'discourage', pos: 'v.', desc: '使灰心；阻碍' },
      ],
      nouns: [
        { word: 'courage', pos: 'n.', desc: '勇气' },
        { word: 'encouragement', pos: 'n.', desc: '鼓励；赞赏' },
      ],
      adjectives: [{ word: 'courageous', pos: 'adj.', desc: '勇敢的；英勇的' }],
      adverbs: [{ word: 'courageously', pos: 'adv.', desc: '勇敢地；毫无畏惧地' }],
    },
    collocations: [
      { phrase: 'have the courage to do', type: '动词搭配', translation: '有勇气去做某事' },
      { phrase: 'gather courage', type: '动宾短语', translation: '鼓起勇气' },
    ],
    sentences: [
      {
        meaningTag: '面对困境',
        en: 'It takes courage to speak the truth in front of everyone.',
        cn: '在所有人面前说出真话是需要勇气的。',
      },
      {
        meaningTag: '师长鼓励',
        en: 'The teacher’s words gave the shy student great courage.',
        cn: '老师的一番话给了这位内向的学生莫大的勇气。',
      },
    ],
  },

  // D
  damage: {
    word: 'damage',
    pos: 'v./n.',
    phonetic: '/ˈdæmɪdʒ/',
    directChinese: '损害；破坏；损坏；损失',
    family: {
      verbs: [
        { word: 'damage', pos: 'v.', desc: '动词原形' },
        { word: 'damages', pos: 'v.', desc: '第三人称单数' },
        { word: 'damaging', pos: 'v./adj.', desc: '现在分词 / 造成损害的' },
        { word: 'damaged', pos: 'v./adj.', desc: '过去式 / 受损的' },
      ],
      nouns: [{ word: 'damage', pos: 'n.', desc: '损害；破坏（不可数）' }],
      adjectives: [
        { word: 'damaging', pos: 'adj.', desc: '有破坏性的；有害的' },
        { word: 'undamaged', pos: 'adj.', desc: '完好无损的' },
      ],
    },
    collocations: [
      { phrase: 'cause serious damage', type: '动宾搭配', translation: '造成严重损坏' },
      { phrase: 'do damage to', type: '动宾介词', translation: '对……造成破坏' },
    ],
    sentences: [
      {
        meaningTag: '环境破坏',
        en: 'Chemical pollution causes serious damage to the river ecology.',
        cn: '化学污染对河流生态系统造成了极其严重的破坏。',
      },
      {
        meaningTag: '自然灾害',
        en: 'The heavy earthquake damaged thousands of local houses.',
        cn: '这场强震使当地数千间民房遭到不同程度的损坏。',
      },
    ],
  },

  defeat: {
    word: 'defeat',
    pos: 'v./n.',
    phonetic: '/dɪˈfiːt/',
    directChinese: '击败；战胜；挫败；战败',
    family: {
      verbs: [
        { word: 'defeat', pos: 'v.', desc: '动词原形' },
        { word: 'defeats', pos: 'v.', desc: '第三人称单数' },
        { word: 'defeating', pos: 'v.', desc: '现在分词' },
        { word: 'defeated', pos: 'v./adj.', desc: '击败了；战败的' },
      ],
      nouns: [{ word: 'defeat', pos: 'n.', desc: '失败；被击败' }],
    },
    collocations: [
      { phrase: 'defeat the enemy', type: '动宾短语', translation: '战胜敌人' },
      { phrase: 'admit defeat', type: '动宾短语', translation: '承认失败' },
    ],
    sentences: [
      {
        meaningTag: '体育比赛',
        en: 'Our school basketball team defeated the rival team by five points.',
        cn: '我们学校篮球队以五分之差击败了对手。',
      },
      {
        meaningTag: '不轻言放弃',
        en: 'A person can be destroyed, but not defeated.',
        cn: '一个人可以被消灭，但绝不能被打败。',
      },
    ],
  },

  defend: {
    word: 'defend',
    pos: 'v.',
    phonetic: '/dɪˈfend/',
    directChinese: '保卫；防守；辩护；抗辩',
    family: {
      verbs: [
        { word: 'defend', pos: 'v.', desc: '动词原形' },
        { word: 'defends', pos: 'v.', desc: '第三人称单数' },
        { word: 'defending', pos: 'v.', desc: '现在分词' },
        { word: 'defended', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'defence', pos: 'n.', desc: '防御；保卫；辩护' },
        { word: 'defender', pos: 'n.', desc: '捍卫者；防守队员' },
      ],
      adjectives: [
        { word: 'defensive', pos: 'adj.', desc: '防御性的；防守姿态的' },
        { word: 'defenceless', pos: 'adj.', desc: '无防御能力的' },
      ],
      adverbs: [{ word: 'defensively', pos: 'adv.', desc: '防守地；有防备地' }],
    },
    collocations: [
      { phrase: 'defend one’s country', type: '动宾搭配', translation: '保卫祖国' },
      { phrase: 'in defence of', type: '介词短语', translation: '为了捍卫……' },
      { phrase: 'national defence', type: '形名短语', translation: '国防建设' },
    ],
    sentences: [
      {
        meaningTag: '保卫国土',
        en: 'Soldiers stood guard in the border mountains to defend the motherland.',
        cn: '战士们伫立在边关群山之上，保卫神圣祖国。',
      },
      {
        meaningTag: '体育防守',
        en: 'The goalkeeper successfully defended the goal in the final minute.',
        cn: '守门员在比赛最后一分钟成功守住了球门。',
      },
    ],
  },

  delay: {
    word: 'delay',
    pos: 'v./n.',
    phonetic: '/dɪˈleɪ/',
    directChinese: '延迟；推迟；耽搁；延误',
    family: {
      verbs: [
        { word: 'delay', pos: 'v.', desc: '动词原形' },
        { word: 'delays', pos: 'v.', desc: '第三人称单数' },
        { word: 'delaying', pos: 'v.', desc: '现在分词' },
        { word: 'delayed', pos: 'v./adj.', desc: '推迟了；延期的' },
      ],
      nouns: [{ word: 'delay', pos: 'n.', desc: '延期；耽搁' }],
    },
    collocations: [
      { phrase: 'delay doing sth', type: '动名词句型', translation: '拖延做某事' },
      { phrase: 'without delay', type: '介词短语', translation: '毫不拖延地；立即' },
    ],
    sentences: [
      {
        meaningTag: '航班延误',
        en: 'The flight was delayed for two hours because of the heavy fog.',
        cn: '由于大雾天气，该航班延误了两个小时。',
      },
      {
        meaningTag: '立即行动',
        en: 'Send the report to the headquarters without any delay.',
        cn: '毫不拖延地将此报告立刻报送给总部。',
      },
    ],
  },

  educate: {
    word: 'educate',
    pos: 'v.',
    phonetic: '/ˈedʒukeɪt/',
    directChinese: '教育；教导；培养',
    family: {
      verbs: [
        { word: 'educate', pos: 'v.', desc: '动词原形' },
        { word: 'educates', pos: 'v.', desc: '第三人称单数' },
        { word: 'educating', pos: 'v.', desc: '现在分词' },
        { word: 'educated', pos: 'v./adj.', desc: '受过良好教育的' },
      ],
      nouns: [
        { word: 'education', pos: 'n.', desc: '教育；培养；学识' },
        { word: 'educator', pos: 'n.', desc: '教育家；教师' },
      ],
      adjectives: [
        { word: 'educational', pos: 'adj.', desc: '有教育意义的；教育的' },
      ],
      adverbs: [{ word: 'educationally', pos: 'adv.', desc: '在教育上' }],
    },
    collocations: [
      { phrase: 'higher education', type: '形名搭配', translation: '高等教育' },
      { phrase: 'compulsory education', type: '形名搭配', translation: '义务教育' },
    ],
    sentences: [
      {
        meaningTag: '育人立本',
        en: 'Schools should educate students to be both talented and virtuous.',
        cn: '学校应当教育学生做到德才兼备。',
      },
      {
        meaningTag: '纪录片科普',
        en: 'The science documentary was both interesting and educational.',
        cn: '这部科普纪录片既生动有趣，又极具教育意义。',
      },
    ],
  },

  examine: {
    word: 'examine',
    pos: 'v.',
    phonetic: '/ɪɡˈzæmɪn/',
    directChinese: '仔细检查；审查；体检；考核',
    family: {
      verbs: [
        { word: 'examine', pos: 'v.', desc: '动词原形' },
        { word: 'examines', pos: 'v.', desc: '第三人称单数' },
        { word: 'examining', pos: 'v.', desc: '现在分词' },
        { word: 'examined', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'examination', pos: 'n.', desc: '检查；考试（简称exam）' },
        { word: 'examiner', pos: 'n.', desc: '主考官；审查员' },
      ],
    },
    collocations: [
      { phrase: 'examine carefully', type: '动副短语', translation: '仔细检查' },
      { phrase: 'medical examination', type: '形名短语', translation: '医学体检' },
    ],
    sentences: [
      {
        meaningTag: '医生诊断',
        en: 'The doctor examined the patient carefully and found no illness.',
        cn: '医生为患者进行了细致检查，未发现任何异常。',
      },
      {
        meaningTag: '学术考证',
        en: 'Historians examined ancient stone inscriptions to verify the facts.',
        cn: '历史学家通过仔细考证古代石刻来核实史实。',
      },
    ],
  },

  fail: {
    word: 'fail',
    pos: 'v./n.',
    phonetic: '/feɪl/',
    directChinese: '失败；不及格；未能做成',
    family: {
      verbs: [
        { word: 'fail', pos: 'v.', desc: '动词原形' },
        { word: 'fails', pos: 'v.', desc: '第三人称单数' },
        { word: 'failing', pos: 'v.', desc: '现在分词' },
        { word: 'failed', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'failure', pos: 'n.', desc: '失败；故障；失利' }],
    },
    collocations: [
      { phrase: 'fail to do sth', type: '动词句型', translation: '未能做成某事' },
      { phrase: 'fail the exam', type: '动宾短语', translation: '考试不及格' },
      { phrase: 'failure is the mother of success', type: '经典格言', translation: '失败乃成功之母' },
    ],
    sentences: [
      {
        meaningTag: '考试受挫',
        en: 'Do not be discouraged even if you fail the test this time.',
        cn: '即使这次考试没有通过，也不要灰心丧气。',
      },
      {
        meaningTag: '未能达成',
        en: 'He failed to arrive on time due to a traffic jam.',
        cn: '由于路上堵车，他未能按时到达。',
      },
    ],
  },

  forgive: {
    word: 'forgive',
    pos: 'v.',
    phonetic: '/fəˈɡɪv/',
    directChinese: '原谅；饶恕；宽恕',
    family: {
      verbs: [
        { word: 'forgive', pos: 'v.', desc: '动词原形' },
        { word: 'forgives', pos: 'v.', desc: '第三人称单数' },
        { word: 'forgiving', pos: 'v./adj.', desc: '现在分词 / 宽宏大量的' },
        { word: 'forgave', pos: 'v.', desc: '过去式（不规则）' },
        { word: 'forgiven', pos: 'v.', desc: '过去分词（不规则）' },
      ],
      nouns: [{ word: 'forgiveness', pos: 'n.', desc: '原谅；宽恕' }],
      adjectives: [{ word: 'forgiving', pos: 'adj.', desc: '宽仁的；体谅的' }],
    },
    collocations: [
      { phrase: 'forgive sb for sth', type: '动宾介词', translation: '原谅某人某事' },
      { phrase: 'ask for forgiveness', type: '动宾短语', translation: '请求宽恕 / 请求原谅' },
    ],
    sentences: [
      {
        meaningTag: '宽恕他人',
        en: 'She kindly forgave her younger brother for breaking the vase.',
        cn: '她宽容地原谅了弟弟打碎花瓶的过失。',
      },
      {
        meaningTag: '请求谅解',
        en: 'Please forgive me for replying to your email so late.',
        cn: '这么晚才回复您的邮件，还请多多原谅。',
      },
    ],
  },

  gain: {
    word: 'gain',
    pos: 'v./n.',
    phonetic: '/ɡeɪn/',
    directChinese: '获得；赢得；增加；收益',
    family: {
      verbs: [
        { word: 'gain', pos: 'v.', desc: '动词原形' },
        { word: 'gains', pos: 'v.', desc: '第三人称单数' },
        { word: 'gaining', pos: 'v.', desc: '现在分词' },
        { word: 'gained', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'gain', pos: 'n.', desc: '收益；收获；进展' }],
    },
    collocations: [
      { phrase: 'gain experience', type: '动宾搭配', translation: '积累经验' },
      { phrase: 'gain knowledge', type: '动宾搭配', translation: '汲取知识' },
      { phrase: 'no pain, no gain', type: '传统谚语', translation: '一分耕耘，一分收获' },
    ],
    sentences: [
      {
        meaningTag: '收获经验',
        en: 'Volunteering in the library helped me gain valuable social experience.',
        cn: '在图书馆做志愿者帮助我获得了宝贵的社会经验。',
      },
      {
        meaningTag: '增加信心',
        en: 'The student gained confidence after winning the public speaking competition.',
        cn: '在演讲比赛获奖后，这位同学收获了极大的自信心。',
      },
    ],
  },

  gather: {
    word: 'gather',
    pos: 'v.',
    phonetic: '/ˈɡæðə(r)/',
    directChinese: '聚集；集合；收集；采集',
    family: {
      verbs: [
        { word: 'gather', pos: 'v.', desc: '动词原形' },
        { word: 'gathers', pos: 'v.', desc: '第三人称单数' },
        { word: 'gathering', pos: 'v./n.', desc: '现在分词 / 聚会' },
        { word: 'gathered', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'gathering', pos: 'n.', desc: '聚会；集会' }],
    },
    collocations: [
      { phrase: 'gather information', type: '动宾短语', translation: '收集信息' },
      { phrase: 'family gathering', type: '形名短语', translation: '家庭团聚 / 聚会' },
    ],
    sentences: [
      {
        meaningTag: '集合',
        en: 'Students gathered on the playground for the morning flag ceremony.',
        cn: '同学们在操场上集合，参加晨间升旗仪式。',
      },
      {
        meaningTag: '收集材料',
        en: 'She gathered enough reference materials to complete her graduation paper.',
        cn: '她收集了充分的参考资料以完成毕业论文。',
      },
    ],
  },

  habit: {
    word: 'habit',
    pos: 'n.',
    phonetic: '/ˈhæbɪt/',
    directChinese: '习惯；习性；恶习',
    family: {
      nouns: [
        { word: 'habit', pos: 'n.', desc: '习惯' },
        { word: 'habits', pos: 'n.', desc: '复数形式' },
      ],
      adjectives: [
        { word: 'habitual', pos: 'adj.', desc: '习惯性的；司空见惯的' },
      ],
      adverbs: [{ word: 'habitually', pos: 'adv.', desc: '习惯性地；平时' }],
    },
    collocations: [
      { phrase: 'form a good habit', type: '动宾搭配', translation: '养成良好习惯' },
      { phrase: 'break a bad habit', type: '动宾搭配', translation: '改掉坏习惯' },
      { phrase: 'living habit', type: '形名短语', translation: '生活习性' },
    ],
    sentences: [
      {
        meaningTag: '养成良好作息',
        en: 'It takes time and self-discipline to form a good habit.',
        cn: '养成一个良好的习惯需要时间与自律。',
      },
      {
        meaningTag: '阅读习惯',
        en: 'Reading every evening before bed has become his daily habit.',
        cn: '每晚睡前读书已经成为了他的日常习惯。',
      },
    ],
  },

  help: {
    word: 'help',
    pos: 'v./n.',
    phonetic: '/help/',
    directChinese: '帮助；援助；促进；补救',
    family: {
      verbs: [
        { word: 'help', pos: 'v.', desc: '动词原形' },
        { word: 'helps', pos: 'v.', desc: '第三人称单数' },
        { word: 'helping', pos: 'v.', desc: '现在分词' },
        { word: 'helped', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'help', pos: 'n.', desc: '帮助；救援' },
        { word: 'helper', pos: 'n.', desc: '帮手；助手' },
        { word: 'helpfulness', pos: 'n.', desc: '乐于助人；有用' },
      ],
      adjectives: [
        { word: 'helpful', pos: 'adj.', desc: '有帮助的；有益的' },
        { word: 'helpless', pos: 'adj.', desc: '无助的；无能为力的' },
      ],
      adverbs: [{ word: 'helpfully', pos: 'adv.', desc: '有益地；热心地' }],
    },
    collocations: [
      { phrase: 'help each other', type: '动宾短语', translation: '互相帮助' },
      { phrase: 'with the help of', type: '介词短语', translation: '在……的帮助下' },
      { phrase: 'cannot help doing', type: '固定用法', translation: '情不自禁做某事' },
    ],
    sentences: [
      {
        meaningTag: '同学互助',
        en: 'We should always be ready to help those in need.',
        cn: '我们应当随时准备帮助那些身处困境中的人。',
      },
      {
        meaningTag: '工具辅助',
        en: 'This online dictionary is very helpful for learning English vocabulary.',
        cn: '这本电子词典对于学习英语词汇非常有帮助。',
      },
    ],
  },

  hope: {
    word: 'hope',
    pos: 'v./n.',
    phonetic: '/həʊp/',
    directChinese: '希望；期望；盼望',
    family: {
      verbs: [
        { word: 'hope', pos: 'v.', desc: '动词原形' },
        { word: 'hopes', pos: 'v.', desc: '第三人称单数' },
        { word: 'hoping', pos: 'v.', desc: '现在分词' },
        { word: 'hoped', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [{ word: 'hope', pos: 'n.', desc: '希望；期望' }],
      adjectives: [
        { word: 'hopeful', pos: 'adj.', desc: '抱有希望的；充满希望的' },
        { word: 'hopeless', pos: 'adj.', desc: '绝望的；无希望的' },
      ],
      adverbs: [{ word: 'hopefully', pos: 'adv.', desc: '充满希望地；但愿' }],
    },
    collocations: [
      { phrase: 'hope for the best', type: '习惯用语', translation: '作最好的打算' },
      { phrase: 'in the hope of', type: '介词短语', translation: '怀着……的希望' },
    ],
    sentences: [
      {
        meaningTag: '展望未来',
        en: 'We hope all students will achieve outstanding scores in the exam.',
        cn: '我们希望全体同学在考试中都能取得优异成绩。',
      },
      {
        meaningTag: '点燃希望',
        en: 'Her encouraging words gave the team fresh hope.',
        cn: '她鼓舞人心的话语给团队带来了新的希望。',
      },
    ],
  },

  improve: {
    word: 'improve',
    pos: 'v.',
    phonetic: '/ɪmˈpruːv/',
    directChinese: '提高；改善；增强；增进；好转',
    family: {
      verbs: [
        { word: 'improve', pos: 'v.', desc: '动词原形' },
        { word: 'improves', pos: 'v.', desc: '第三人称单数' },
        { word: 'improving', pos: 'v.', desc: '现在分词' },
        { word: 'improved', pos: 'v./adj.', desc: '改进了；改善了的' },
      ],
      nouns: [
        { word: 'improvement', pos: 'n.', desc: '改善；提高；进步' },
        { word: 'improver', pos: 'n.', desc: '改进者；起促进作用之物' },
      ],
      adjectives: [
        { word: 'improvable', pos: 'adj.', desc: '可改善的；可提高的' },
        { word: 'improved', pos: 'adj.', desc: '改进后的；品质更高的' },
      ],
    },
    collocations: [
      { phrase: 'improve English listening skills', type: '动宾短语', translation: '提高英语听力水平' },
      { phrase: 'room for improvement', type: '名词短语', translation: '提升空间' },
      { phrase: 'greatly improve living standards', type: '动宾短语', translation: '极大地改善生活水平' },
    ],
    sentences: [
      {
        meaningTag: '提升成绩',
        en: 'Daily practice will quickly improve your spoken English.',
        cn: '每日坚持练习将迅速提高你的英语口语水平。',
      },
      {
        meaningTag: '改善体质',
        en: 'Regular running improves physical health and mental focus.',
        cn: '规律的跑步锻炼能有效增强体魄并提高专注力。',
      },
    ],
  },

  protect: {
    word: 'protect',
    pos: 'v.',
    phonetic: '/prəˈtekt/',
    directChinese: '保护；防卫；保卫；掩护',
    family: {
      verbs: [
        { word: 'protect', pos: 'v.', desc: '动词原形' },
        { word: 'protects', pos: 'v.', desc: '第三人称单数' },
        { word: 'protecting', pos: 'v.', desc: '现在分词' },
        { word: 'protected', pos: 'v./adj.', desc: '受保护的' },
      ],
      nouns: [
        { word: 'protection', pos: 'n.', desc: '保护；防护；防卫' },
        { word: 'protector', pos: 'n.', desc: '保护人；防护装置' },
      ],
      adjectives: [
        { word: 'protective', pos: 'adj.', desc: '防护性的；保护的' },
        { word: 'unprotected', pos: 'adj.', desc: '未受保护的；无防备的' },
      ],
      adverbs: [{ word: 'protectively', pos: 'adv.', desc: '保护性地；关切地' }],
    },
    collocations: [
      { phrase: 'protect the environment', type: '动宾短语', translation: '保护自然环境' },
      { phrase: 'protect sb from danger', type: '动介短语', translation: '保护某人免受危险' },
      { phrase: 'protective clothing', type: '形名短语', translation: '防护服' },
    ],
    sentences: [
      {
        meaningTag: '生态环保',
        en: 'It is the shared responsibility of everyone to protect the earth.',
        cn: '保护地球家园是我们每个人的共同责任。',
      },
      {
        meaningTag: '视力保护',
        en: 'Wear sunglasses to protect your eyes from strong sunlight.',
        cn: '佩戴太阳镜以保护眼睛免受强烈阳光刺激。',
      },
    ],
  },

  reduce: {
    word: 'reduce',
    pos: 'v.',
    phonetic: '/rɪˈdjuːs/',
    directChinese: '减少；降低；缩减；减轻',
    family: {
      verbs: [
        { word: 'reduce', pos: 'v.', desc: '动词原形' },
        { word: 'reduces', pos: 'v.', desc: '第三人称单数' },
        { word: 'reducing', pos: 'v.', desc: '现在分词' },
        { word: 'reduced', pos: 'v./adj.', desc: '减少了；降低了的' },
      ],
      nouns: [{ word: 'reduction', pos: 'n.', desc: '削减；减少；降低' }],
      adjectives: [{ word: 'reducible', pos: 'adj.', desc: '可缩减的' }],
    },
    collocations: [
      { phrase: 'reduce carbon emissions', type: '动宾搭配', translation: '减少碳排放' },
      { phrase: 'reduce stress', type: '动宾搭配', translation: '减轻心理压力' },
      { phrase: 'reduce the price', type: '动宾搭配', translation: '降价 / 打折' },
    ],
    sentences: [
      {
        meaningTag: '减轻压力',
        en: 'Listening to soft music can effectively reduce examination stress.',
        cn: '聆听舒缓的音乐能有效减轻考前压力。',
      },
      {
        meaningTag: '降低能耗',
        en: 'The company upgraded machines to reduce power consumption.',
        cn: '公司对设备进行了升级以降低电能损耗。',
      },
    ],
  },

  succeed: {
    word: 'succeed',
    pos: 'v.',
    phonetic: '/səkˈsiːd/',
    directChinese: '成功；做成；继任；继承',
    family: {
      verbs: [
        { word: 'succeed', pos: 'v.', desc: '动词原形' },
        { word: 'succeeds', pos: 'v.', desc: '第三人称单数' },
        { word: 'succeeding', pos: 'v.', desc: '现在分词' },
        { word: 'succeeded', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'success', pos: 'n.', desc: '成功；胜利；成就' },
        { word: 'successor', pos: 'n.', desc: '继承人；接班人' },
      ],
      adjectives: [
        { word: 'successful', pos: 'adj.', desc: '成功的；圆满的' },
        { word: 'unsuccessful', pos: 'adj.', desc: '不成功的；失败的' },
      ],
      adverbs: [{ word: 'successfully', pos: 'adv.', desc: '成功地；顺利地' }],
    },
    collocations: [
      { phrase: 'succeed in doing sth', type: '动介短语', translation: '成功做成某事' },
      { phrase: 'a successful career', type: '形名短语', translation: '成功的事业' },
    ],
    sentences: [
      {
        meaningTag: '科研攻关',
        en: 'Scientists succeeded in finding a solution to the water shortage.',
        cn: '科学家们成功找到了解决缺水难题的方案。',
      },
      {
        meaningTag: '勤勉致胜',
        en: 'If you persist with your dream, you will eventually succeed.',
        cn: '如果你坚持自己的梦想，最终一定会取得成功。',
      },
    ],
  },

  support: {
    word: 'support',
    pos: 'v./n.',
    phonetic: '/səˈpɔːt/',
    directChinese: '支持；拥护；赡养；支撑',
    family: {
      verbs: [
        { word: 'support', pos: 'v.', desc: '动词原形' },
        { word: 'supports', pos: 'v.', desc: '第三人称单数' },
        { word: 'supporting', pos: 'v./adj.', desc: '支持的；辅助的' },
        { word: 'supported', pos: 'v.', desc: '过去式 / 过去分词' },
      ],
      nouns: [
        { word: 'support', pos: 'n.', desc: '支持；后盾' },
        { word: 'supporter', pos: 'n.', desc: '支持者；拥护者' },
      ],
      adjectives: [{ word: 'supportive', pos: 'adj.', desc: '给予支持的；关切的' }],
    },
    collocations: [
      { phrase: 'in support of', type: '介词短语', translation: '以支持……' },
      { phrase: 'support each other', type: '动宾短语', translation: '守望相助；互相支持' },
      { phrase: 'give full support', type: '动宾搭配', translation: '给予全力支持' },
    ],
    sentences: [
      {
        meaningTag: '家庭后盾',
        en: 'My family always gives me wholehearted support in my studies.',
        cn: '我的家人总是在我的学业道路上给予全心全意的支持。',
      },
      {
        meaningTag: '团队互信',
        en: 'The teammates supported each other throughout the difficult match.',
        cn: '在整场艰难的比赛中，队友们始终彼此支持。',
      },
    ],
  },
};

// 扩充的中文直接对照检索映射
export const OXFORD_CHINESE_LOOKUP: Record<
  string,
  { word: string; pos: string; directMeaning: string }
> = {
  习惯: { word: 'habit', pos: 'n.', directMeaning: '习惯；习性；恶习' },
  帮助: { word: 'help', pos: 'v./n.', directMeaning: '帮助；援助；促进' },
  协助: { word: 'help', pos: 'v./n.', directMeaning: '协助；帮助' },
  希望: { word: 'hope', pos: 'v./n.', directMeaning: '希望；期望；盼望' },
  期盼: { word: 'hope', pos: 'v./n.', directMeaning: '期盼；希望' },
  提高: { word: 'improve', pos: 'v.', directMeaning: '提高；改善；增强；增进' },
  改善: { word: 'improve', pos: 'v.', directMeaning: '改善；提高；好转' },
  增强: { word: 'improve', pos: 'v.', directMeaning: '增强；提高' },
  增进: { word: 'improve', pos: 'v.', directMeaning: '增进；提升' },
  保护: { word: 'protect', pos: 'v.', directMeaning: '保护；防卫；保卫' },
  防护: { word: 'protect', pos: 'v.', directMeaning: '防护；保护' },
  减少: { word: 'reduce', pos: 'v.', directMeaning: '减少；降低；缩减' },
  降低: { word: 'reduce', pos: 'v.', directMeaning: '降低；减少' },
  减轻: { word: 'reduce', pos: 'v.', directMeaning: '减轻；减缓' },
  成功: { word: 'succeed', pos: 'v.', directMeaning: '成功；做成；达到目的' },
  支持: { word: 'support', pos: 'v./n.', directMeaning: '支持；拥护；支撑' },
  赞助: { word: 'support', pos: 'v./n.', directMeaning: '赞助；支持' },
  拥护: { word: 'support', pos: 'v.', directMeaning: '拥护；支持' },
  接受: { word: 'accept', pos: 'v.', directMeaning: '接受；承认；同意' },
  答应: { word: 'accept', pos: 'v.', directMeaning: '接受；答应' },
  实现: { word: 'achieve', pos: 'v.', directMeaning: '实现；达到；取得；完成' },
  达成: { word: 'achieve', pos: 'v.', directMeaning: '达成；取得' },
  成就: { word: 'achieve', pos: 'v.', directMeaning: '取得；成就；实现' },
  行动: { word: 'act', pos: 'v./n.', directMeaning: '行动；做事；扮演；行为' },
  表演: { word: 'act', pos: 'v.', directMeaning: '表演；扮演角色' },
  钦佩: { word: 'admire', pos: 'v.', directMeaning: '钦佩；佩服；赞赏' },
  赞赏: { word: 'admire', pos: 'v.', directMeaning: '赞赏；钦佩；羡慕' },
  佩服: { word: 'admire', pos: 'v.', directMeaning: '佩服；钦佩' },
  承认: { word: 'admit', pos: 'v.', directMeaning: '承认；准许进入；录取' },
  准许: { word: 'admit', pos: 'v.', directMeaning: '准许进入；录取' },
  建议: { word: 'advise', pos: 'v.', directMeaning: '建议；忠告；劝告' },
  忠告: { word: 'advice', pos: 'n.', directMeaning: '忠告；建议（不可数）' },
  劝告: { word: 'advise', pos: 'v.', directMeaning: '劝告；建议' },
  同意: { word: 'agree', pos: 'v.', directMeaning: '同意；赞同；意见一致' },
  赞同: { word: 'agree', pos: 'v.', directMeaning: '赞同；同意' },
  允许: { word: 'allow', pos: 'v.', directMeaning: '允许；准许；留出' },
  宣布: { word: 'announce', pos: 'v.', directMeaning: '宣布；宣告；播报' },
  通告: { word: 'announce', pos: 'v.', directMeaning: '通告；宣布' },
  焦虑: { word: 'anxious', pos: 'adj.', directMeaning: '焦虑的；担心的；急切的' },
  着急: { word: 'anxious', pos: 'adj.', directMeaning: '着急的；焦虑的' },
  出现: { word: 'appear', pos: 'v.', directMeaning: '出现；显露；看来' },
  似乎: { word: 'appear', pos: 'v.', directMeaning: '似乎；看来好像' },
  申请: { word: 'apply', pos: 'v.', directMeaning: '申请；应用；涂抹' },
  应用: { word: 'apply', pos: 'v.', directMeaning: '应用；适用' },
  批准: { word: 'approve', pos: 'v.', directMeaning: '批准；赞成；同意' },
  吸引: { word: 'attract', pos: 'v.', directMeaning: '吸引；引起注意' },
  平衡: { word: 'balance', pos: 'n./v.', directMeaning: '平衡；权衡；保持平衡' },
  勇敢: { word: 'brave', pos: 'adj.', directMeaning: '勇敢的；英勇的；无畏的' },
  呼吸: { word: 'breathe', pos: 'v.', directMeaning: '呼吸；深呼吸' },
  庆祝: { word: 'celebrate', pos: 'v.', directMeaning: '庆祝；欢度；庆贺' },
  比较: { word: 'compare', pos: 'v.', directMeaning: '比较；对比；比作' },
  对比: { word: 'compare', pos: 'v.', directMeaning: '对比；比较' },
  竞争: { word: 'compete', pos: 'v.', directMeaning: '竞争；比赛；角逐' },
  比赛: { word: 'compete', pos: 'v.', directMeaning: '参加比赛；竞争' },
  勇气: { word: 'courage', pos: 'n.', directMeaning: '勇气；胆量；魄力' },
  破坏: { word: 'damage', pos: 'v./n.', directMeaning: '破坏；损害；损失' },
  损坏: { word: 'damage', pos: 'v./n.', directMeaning: '损坏；损伤' },
  击败: { word: 'defeat', pos: 'v.', directMeaning: '击败；战胜；打赢' },
  战胜: { word: 'defeat', pos: 'v.', directMeaning: '战胜；击败' },
  保卫: { word: 'defend', pos: 'v.', directMeaning: '保卫；防御；捍卫' },
  防御: { word: 'defend', pos: 'v.', directMeaning: '防御；防守' },
  延误: { word: 'delay', pos: 'v./n.', directMeaning: '延误；推迟；耽搁' },
  耽误: { word: 'delay', pos: 'v./n.', directMeaning: '耽误；推迟' },
  推迟: { word: 'delay', pos: 'v./n.', directMeaning: '推迟；延期' },
  教育: { word: 'educate', pos: 'v.', directMeaning: '教育；教导；培养' },
  检查: { word: 'examine', pos: 'v.', directMeaning: '仔细检查；审查；体检' },
  审查: { word: 'examine', pos: 'v.', directMeaning: '审查；考核' },
  失败: { word: 'fail', pos: 'v./n.', directMeaning: '失败；不及格；失利' },
  原谅: { word: 'forgive', pos: 'v.', directMeaning: '原谅；宽恕；饶恕' },
  获得: { word: 'gain', pos: 'v.', directMeaning: '获得；赢得；收获' },
  赢得: { word: 'gain', pos: 'v.', directMeaning: '赢得；收益；增加' },
  聚集: { word: 'gather', pos: 'v.', directMeaning: '聚集；集合；收集' },
  收集: { word: 'gather', pos: 'v.', directMeaning: '收集；采聚' },
};
