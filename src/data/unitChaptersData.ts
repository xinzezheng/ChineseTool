// 单元全章节分类数据库（Unit 1 ~ Unit 8）
// 严格对齐五大板块：Reading（阅读）、Listening（听力）、Speaking（口语）、Focusing on culture（文化聚焦）、Cross-curricular connection（跨学科拓展）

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
  1: {
    unit: 1,
    unitTitle: 'Great People',
    unitCnTitle: '伟人风采',
    wordsAudioSuggested: 'Unit1 06 Words6.mp3',
    reading: {
      title: 'Two Geniuses Who Changed Our Understanding of the World',
      suggestedAudio: 'Unit1 01 Reading1.mp3',
      paragraphs: [
        {
          en: 'Throughout history, outstanding individuals have shaped our world. From poets who captured the depths of human emotion to dramatists whose plays illuminated truth, their judgements and creations continue to inspire us.',
          cn: '纵观人类历史，杰出人物塑造了我们的世界。从捕捉人类深层情感的诗人，到用戏剧照亮真理的剧作家，他们的洞见与创作始终激励着我们。',
        },
        {
          en: 'Albert Einstein was widely considered one of the greatest physicists in history. As a young patent examiner with clear scientific beliefs in mind, he challenged classical mechanics and introduced the groundbreaking Theory of Relativity.',
          cn: '阿尔伯特·爱因斯坦被普遍认为是历史上最伟大的物理学家之一。作为一名年轻且怀揣崇高科学信念的专利审查员，他勇敢挑战经典力学，创立了开创性的相对论。',
        },
        {
          en: 'Similarly, Stephen Hawking showed concentrated courage while battling a severe disease for decades. Despite being unable to speak without a synthesizer, he managed to explain black holes and the origin of the cosmos to millions of ordinary readers.',
          cn: '同样，史蒂芬·霍金在数十年与重疾抗争的过程中展现出了全神贯注的非凡勇气。尽管离开语音合成器便无法发声，他依然成功地向数百万普通读者解释了黑洞与宇宙起源的奥秘。',
        },
        {
          en: 'In addition to brilliance, both giants were fond of simple pleasures and fought for peace. Their milestone achievements remind us that with curiosity and determination, human beings can reach for the stars and leave a lasting impact on civilization.',
          cn: '除了绝顶的智慧，这两位巨匠还都热爱纯粹质朴的乐趣，并为和平而奋斗。他们的里程碑式成就提醒我们：只要心怀好奇与坚毅，人类便能触摸星辰，为文明镌刻下深远的印记。',
        },
      ],
    },
    listening: {
      title: 'Listening: Stories of Inspiring Pioneers',
      suggestedAudio: 'Unit1 02 Listening2.mp3',
      dialogues: [
        {
          speaker: 'Host',
          en: 'Welcome to Youth Horizons. Today we explore how historical giants managed their greatest breakthroughs.',
          cn: '欢迎收听《青春地平线》。今天我们探讨历史伟人是如何实现其最伟大的突破的。',
        },
        {
          speaker: 'Dr. Vance',
          en: 'Most people believe geniuses succeed effortlessly, but the truth is quite the opposite. Edison tested thousands of materials before inventing a practical lamp.',
          cn: '多数人以为天才的成功毫不费力，但事实恰恰相反。爱迪生在发明实用的电灯前，测试了上千种材料。',
        },
        {
          speaker: 'Host',
          en: 'So what was his secret? Was it pure luck or concentrated persistence?',
          cn: '那么他的秘诀是什么？是纯粹的运气，还是全神贯注的坚持？',
        },
        {
          speaker: 'Dr. Vance',
          en: 'He famously said: Genius is one percent inspiration and ninety-nine percent perspiration. He never regarded failure as defeat.',
          cn: '他有一句名言：天才是百分之一的灵感加上百分之九十九的汗水。他从不将失败视为挫败。',
        },
      ],
      questions: [
        {
          question: 'What is the main topic of Dr. Vance’s speech?',
          options: ['A. The history of electricity', 'B. The importance of persistence in achieving greatness', 'C. The childhood of Thomas Edison'],
          answer: 'B',
          explanation: '访谈核心强调伟人成功的本质并非运气，而是全力以赴、持之以恒的毅力与坚持。',
        },
        {
          question: 'According to Edison, genius consists of 99% ______.',
          options: ['A. imagination', 'B. luck', 'C. perspiration'],
          answer: 'C',
          explanation: '根据爱迪生名言，天才是 1% 的灵感加上 99% 的汗水 (perspiration)。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Discussing People Who Inspire You',
      suggestedAudio: 'Unit1 03 Speaking3.mp3',
      situations: [
        {
          topic: 'Role-play: Talking About a Role Model',
          dialogue: [
            {
              speaker: 'Leo',
              en: 'Who is the person you admire most in world history?',
              cn: '世界历史上你最钦佩的人是谁？',
            },
            {
              speaker: 'Amy',
              en: 'I am particularly fond of Tu Youyou. She spent decades searching through ancient books to discover artemisinin.',
              cn: '我特别钦佩屠呦呦。她耗费数十年研读古代医书，最终成功提取出青蒿素。',
            },
            {
              speaker: 'Leo',
              en: 'Her discovery saved millions of lives from malaria across the globe! That is truly significant.',
              cn: '她的发现挽救了全球数百万疟疾患者的生命！这确实极具重大意义。',
            },
            {
              speaker: 'Amy',
              en: 'Indeed, she teaches us that patience and devotion can change the world.',
              cn: '确实，她教会了我们：耐心与奉献能够真正改变世界。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'I have always looked up to ... because ...', cn: '我一直敬佩……因为……' },
        { en: 'What impresses me most about him/her is ...', cn: '他/她最令我印象深刻的是……' },
        { en: 'His/Her milestone achievement shows that ...', cn: '他/她的里程碑成就证明了……' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: Chinese Pioneers in the Global Arena',
      suggestedAudio: 'Unit1 04 Focusing on culture4.mp3',
      paragraphs: [
        {
          en: 'Throughout the 20th century, Chinese thinkers and scientists demonstrated remarkable dedication. Chen Wangdao translated The Communist Manifesto into Chinese in a simple countryside room, famously tasting ink as sweet while completely absorbed in his work.',
          cn: '纵观二十世纪，中国的思想家与科学家展现了令人动容的奉献精神。陈望道在简陋的乡间柴房里翻译《共产党宣言》，全神贯注之时误将墨汁当红糖蘸粽子，留下了“真理的味道非常甜”的佳话。',
        },
        {
          en: 'In modern times, Tu Youyou turned to traditional Chinese medicine records for inspiration. Her team screened over 2,000 herb recipes, illustrating how ancient Chinese wisdom combined with modern scientific rigor produces miracles for all humankind.',
          cn: '在当代，屠呦呦从中国传统中医药典籍中汲取灵感。她的团队筛查了 2000 多种草药方剂，生动诠释了中国古老智慧与现代科学严谨精神相结合如何为全人类创造生命奇迹。',
        },
      ],
      culturalInsight: '中华民族历来推崇天下为公、求真务实的学者风范。从陈望道的“真理之甘”到屠呦呦的“青蒿济世”，展现了中国知识分子胸怀苍生、造福世界的崇高情怀。',
    },
    cross: {
      title: 'Cross-curricular connection: Alexander Fleming and the Miracle of Penicillin',
      subject: '科学与医学史 (Science & Medical History)',
      suggestedAudio: 'Unit1 05 Cross-curricular connection5.mp3',
      paragraphs: [
        {
          en: 'In 1928, Scottish biologist Alexander Fleming returned from vacation to find that a green mould had contaminated his bacterial culture plates. Instead of discarding the ruined dishes, his observant mind noticed something extraordinary: bacteria could not survive around the mould.',
          cn: '1928年，苏格兰生物学家亚历山大·弗莱明度完假回到实验室，发现培养皿被一种绿色的青霉菌污染了。他没有直接把废弃的器皿扔掉，而是敏锐地观察到了非同寻常的一幕：青霉菌周围的细菌全部溶解消失了。',
        },
        {
          en: 'This led to the isolation of penicillin, the world\'s first widely used antibiotic. Fleming’s accidental discovery, combined with rigorous clinical trials, revolutionized modern medicine and saved countless lives during World War II and beyond.',
          cn: '这一发现促成了青霉素的提取，它是世界上首种广泛应用的抗生素。弗莱明的偶然发现与后续严密的临床验证相结合，彻底革新了现代医学，在二战及以后的岁月中挽救了不可计数的宝贵生命。',
        },
      ],
      knowledgeLink: '生物学链接：抗生素（Antibiotics）通过破坏细菌细胞壁的合成来抑菌或杀菌，对病毒感染无效。科学史上的重大发现离不开对“意外现象”的深刻洞察。',
    },
  },

  2: {
    unit: 2,
    unitTitle: 'Great ideas',
    unitCnTitle: '伟大的创意',
    wordsAudioSuggested: 'Unit2 06 Words.mp3 (待载入)',
    reading: {
      title: 'Archimedes and the Golden Crown',
      suggestedAudio: 'Unit2 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Great ideas often emerge from simple observations. Long ago, the king of Syracuse gave a goldsmith a lump of pure gold to make a crown. When the crown was finished, the king suspected the goldsmith of cheating by mixing cheap silver into it.',
          cn: '伟大的创意往往源于细致入微的生活观察。很久以前，叙拉古国王交给金匠一块纯金打造王冠。王冠完成后，国王怀疑金匠欺骗了他，在里面掺入了廉价的银子。',
        },
        {
          en: 'The king asked Archimedes to prove whether the crown was pure gold without damaging it. Archimedes puzzled over this dilemma for weeks. One day, as he stepped into a full bathtub, water ran over the rim onto the stone floor.',
          cn: '国王要求阿基米德在不损坏王冠的前提下查明真相。阿基米德苦思冥想了数周。一天，当他跨进盛满水的浴缸时，水从浴缸边缘溢出，流淌在石板地上。',
        },
        {
          en: 'He realized instantly: a body placed in water displaces a volume of water exactly equal to its own volume! Since gold is denser than silver, a pure gold crown would displace less water than a lighter counterfeit one.',
          cn: '他瞬间顿悟：浸入水中的物体所排开的水的体积，恰好等于其自身的体积！因为黄金的密度大于白银，纯金王冠排开的水量必然少于掺银假冠！',
        },
        {
          en: 'Archimedes leaped out, shouting "Eureka!" across the streets. Through this firm insight, truth was established and science took another balanced step forward.',
          cn: '阿基米德兴奋地跳出浴缸，在街头高呼“尤里卡（我找到了）！”凭借这一坚实的科学创见，真理得以昭雪，科学亦迈出了坚实平衡的一步。',
        },
      ],
    },
    listening: {
      title: 'Listening: Benjamin Franklin’s Kite Experiment',
      suggestedAudio: 'Unit2 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Teacher',
          en: 'Today we will discuss Benjamin Franklin and his invention of the lightning rod.',
          cn: '今天我们来讨论本杰明·富兰克林和他发明的避雷针。',
        },
        {
          speaker: 'Tom',
          en: 'Did he really fly a kite in a thunderstorm? Wasn’t that terribly dangerous?',
          cn: '他真的在雷雨天放风筝吗？那不是很危险吗？',
        },
        {
          speaker: 'Teacher',
          en: 'He did, with a metal wire and key tied to the string. When lightning struck, electric charge travelled down, proving that lightning is electricity!',
          cn: '确实如此，他在风筝线上系了金属丝和一把钥匙。当雷电击中时，电荷传导下来，证实了闪电就是电！',
        },
      ],
      questions: [
        {
          question: 'What did Benjamin Franklin prove through his kite experiment?',
          options: ['A. Lightning is dangerous', 'B. Lightning is electricity', 'C. Kites can conduct heat'],
          answer: 'B',
          explanation: '富兰克林通过风筝实验证明了雷电就是大自然中的电荷放电现象。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Pitching an Innovative Idea',
      suggestedAudio: 'Unit2 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'School Innovation Contest',
          dialogue: [
            {
              speaker: 'Ella',
              en: 'If you could invent one thing to improve school life, what would it be?',
              cn: '如果你能发明一样东西来改善校园生活，那会是什么？',
            },
            {
              speaker: 'Ken',
              en: 'I would design a smart recycling bin that automatically sorts waste by optical sensors.',
              cn: '我想设计一个通过光学传感器自动给垃圾分类的智能回收箱。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'The inspiration behind this idea is ...', cn: '这个创意背后的灵感来源于……' },
        { en: 'It has practical applications in daily life because ...', cn: '它在日常生活中有很高的实用价值，因为……' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: Ancient Chinese Great Inventions',
      suggestedAudio: 'Unit2 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Ancient China contributed four monumental inventions to human history: papermaking, printing, gunpowder, and the nautical compass. Each invention solved major practical challenges of its era.',
          cn: '古代中国为人类历史贡献了四大里程碑式的伟大发明：造纸术、印刷术、火药和指南针。每一项发明都解决了其时代的重大现实挑战。',
        },
        {
          en: 'These great ideas travelled along the ancient Silk Road, bridging civilizations across Asia and Europe and proving that human creativity knows no geographic boundaries.',
          cn: '这些伟大的创意见证了古丝绸之路的繁荣，架起了亚欧不同文明交流互鉴的桥梁，证明了人类的创新智慧跨越山海、泽被苍生。',
        },
      ],
      culturalInsight: '中华民族自古具备勇于探索、格物致知的工匠精神与发明智慧，为世界文明的繁荣演进作出了举世公认的贡献。',
    },
    cross: {
      title: 'Cross-curricular connection: Physics - Buoyancy and Density',
      subject: '物理学 (Physics: Fluid Mechanics)',
      suggestedAudio: 'Unit2 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Archimedes’ Principle states that the upward buoyant force exerted on a body immersed in a fluid is equal to the weight of the fluid that the body displaces.',
          cn: '阿基米德原理（浮力定律）表明：浸入流体中的物体所受到的竖直向上的浮力，等于该物体所排开的流体的重力。',
        },
        {
          en: 'This principle explains why heavy steel cargo ships can float effortlessly on seawater, while small dense pebbles sink immediately.',
          cn: '这一原理解释了为何数万吨重的钢铁巨轮能在海面上安然漂浮，而一颗小石子却会迅速下沉。',
        },
      ],
      knowledgeLink: '物理公式：$F_\\text{浮} = \\rho_\\text{液} g V_\\text{排}$。当物体平均密度小于液体密度时，物体漂浮。',
    },
  },

  3: {
    unit: 3,
    unitTitle: 'Family traditions',
    unitCnTitle: '家庭传统',
    wordsAudioSuggested: 'Unit3 06 Words.mp3 (待载入)',
    reading: {
      title: 'The Silver Matches and the Unspoken Promise',
      suggestedAudio: 'Unit3 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Family traditions are indeed the anchor of our lives. In our household, on the eve of every major holiday, my grandfather would bring out a delicate silver matchbox passed down from his own ancestors.',
          cn: '家庭传统确实是我们心灵的锚点。在我们的家中，每逢重要节日前夕，祖父总会拿出一个精致的银质火柴盒，那是从他的先辈代代相传下来的。',
        },
        {
          en: 'He never allowed us to cheat on rules or lower our standards of honesty. Striking a match, he would light a single white candle and say: "A family is like this tiny flame; each of you must protect it with care and kindness."',
          cn: '他从不许我们投机取巧，也绝不允许我们降低诚实待人的道德底线。划燃一根火柴，他会点燃一根白烛并说：“一个家就如同这微弱的烛火，你们每个人都要用爱心与善良去守护它。”',
        },
        {
          en: 'Through repeated holiday dinners, laughter, and folded bed sheets, those gentle lessons strengthened our understanding of right and wrong. Even years later, that warm golden glow remains fresh in our memories.',
          cn: '在一次次节日团聚、欢声笑语和整齐叠好的床单中，那些温和的言传身教巩固了我们对是非曲直的认知。即使岁月流转，那束温暖的金黄微光在我们记忆中依然历历生辉。',
        },
      ],
    },
    listening: {
      title: 'Listening: Cherished Customs Around the World',
      suggestedAudio: 'Unit3 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Rachel',
          en: 'What is your favorite tradition during the Spring Festival, Ming?',
          cn: '明，在春节期间你最喜欢的传统是什么？',
        },
        {
          speaker: 'Ming',
          en: 'Making dumplings together with the whole family on New Year’s Eve. We put a coin in one dumpling for good luck!',
          cn: '除夕夜全家人一起包饺子。我们会在其中一个饺子里包一枚硬币祈求吉祥好运！',
        },
      ],
      questions: [
        {
          question: 'What do Ming’s family put inside one special dumpling?',
          options: ['A. A silver match', 'B. A clean coin', 'C. A sweet candy'],
          answer: 'B',
          explanation: '明一家在除夕包饺子时会在其中包入一枚硬币，寓意新的一年吉祥如意。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Sharing Family Values and Rituals',
      suggestedAudio: 'Unit3 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'Discussing Family Habits',
          dialogue: [
            {
              speaker: 'Sam',
              en: 'My family has a tradition of taking a group photo every New Year.',
              cn: '我们家有一个传统，就是每年元旦都要拍一张全家福。',
            },
            {
              speaker: 'Lily',
              en: 'That is wonderful! Looking back at photo albums helps us see how we grow.',
              cn: '太棒了！翻看旧相册能让我们看到时光与成长的印记。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'In our family, it is customary to ...', cn: '在我们家，按传统习惯通常会……' },
        { en: 'This tradition has been passed down for ...', cn: '这个传统已经相传了……' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: Traditional Chinese Family Precepts (家训与家风)',
      suggestedAudio: 'Unit3 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Chinese culture places immense emphasis on family heritage. Classics like The Family Precepts of Zhu Xi guide younger generations to be diligent, courteous, and upright in society.',
          cn: '中国传统文化极其看重家风家训。《朱子家训》等名篇典籍告诫后人克勤克俭、为人正直、谦逊待人。',
        },
        {
          en: 'Family precepts are not cold rules, but living traditions that cultivate moral character and harmony through daily actions.',
          cn: '家规家训绝非冷冰冰的教条，而是浸润在日常言行中培养品德、促进家庭和睦的活态文化。',
        },
      ],
      culturalInsight: '“积善之家，必有余庆”。中国传统的家风建设是修身、齐家、治国、平天下的根基所在。',
    },
    cross: {
      title: 'Cross-curricular connection: Sociology - The Evolution of Family Structure',
      subject: '社会学 (Sociology: Family & Society)',
      suggestedAudio: 'Unit3 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Sociologists observe that while family structures have shifted from extended clans to nuclear families, the emotional core of mutual support remains unchanged.',
          cn: '社会学家指出，尽管家庭组织形式从传统的大家族大家庭逐渐转向现代核心家庭，但互敬互助的情感内核始终历久弥新。',
        },
      ],
      knowledgeLink: '社会学知识：仪式感（Rituals）能显著增强家庭成员的归属感和心理安全感。',
    },
  },

  4: {
    unit: 4,
    unitTitle: 'A Better Me',
    unitCnTitle: '成为更好的自己',
    wordsAudioSuggested: 'Unit4 06 Words.mp3 (待载入)',
    reading: {
      title: 'Agony Aunt: Dear Helpmate - Overcoming Adolescent Struggles',
      suggestedAudio: 'Unit4 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Dear Agony Aunt, I feel completely overwhelmed lately. Exam pressure is mounting, and I recently fell out with my best friend over a silly argument. Sometimes I feel ashamed and embarrassed to talk to my parents. What should I do? — Anxious Teen',
          cn: '亲爱的知心姐姐：最近我感到不堪重负。考试压力接踵而至，而且前几天我还因为一场愚蠢的争执与最好的朋友闹翻了。有时我甚至觉得羞愧窘迫，不敢向父母倾诉。我该怎么办？——焦虑的少年',
        },
        {
          en: 'Dear Anxious Teen, Growing up requires courage and wisdom. First, remember that misunderstandings happen to everyone; never hesitate to respond with an honest apology. True friendship can survive honest conversations.',
          cn: '亲爱的少年：成长需要勇气与智慧。首先，请记住误会人皆有之；永远不要犹豫去坦诚致歉。真正的友谊经得起坦率沟通的考验。',
        },
        {
          en: 'Second, manage your emotional pressure by breaking large tasks into manageable sections. If you get addicted to smartphone screens or video games to escape reality, it will only drive you mad. Reach out to school counselors or helplines whenever you need a listening ear.',
          cn: '其次，将大目标细化为可执行的小步骤来明智地化解心理压力。如果通过沉溺手机屏幕或游戏来逃避现实，只会让你更加抓狂。每当需要倾听者时，请大胆向学校心理老师或热线求助。',
        },
      ],
    },
    listening: {
      title: 'Listening: Handling Peer Pressure and Exam Stress',
      suggestedAudio: 'Unit4 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Counselor',
          en: 'Remember, making mistakes is not a sign of failure; it is how our brain learns.',
          cn: '请记住，犯错不是失败的标志，而是我们大脑学习与进化的必经之路。',
        },
      ],
      questions: [
        {
          question: 'According to the counselor, what should students do when stressed?',
          options: ['A. Stay up all night', 'B. Break big tasks into small steps', 'C. Avoid talking to anyone'],
          answer: 'B',
          explanation: '心理导师建议面对压力时将繁重任务拆解为小目标逐一攻克。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Empathizing and Offering Advice to a Friend',
      suggestedAudio: 'Unit4 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'Comforting a Classmate',
          dialogue: [
            {
              speaker: 'Peter',
              en: 'I messed up my math presentation today. Everyone laughed.',
              cn: '我今天把数学展示搞砸了，大家都笑了。',
            },
            {
              speaker: 'Mary',
              en: 'Don’t be so hard on yourself, Peter. You did your best, and next time will be much smoother!',
              cn: '别对自己太苛刻，彼得。你已经尽力了，下一次肯定会好得多！',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'I understand how frustrating that can be.', cn: '我完全理解那种沮丧的心情。' },
        { en: 'If I were in your shoes, I would try ...', cn: '如果我是你，我会尝试……' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: Growth Mindset Across Cultures',
      suggestedAudio: 'Unit4 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Different cultures view failure in different lights, but modern educational psychology universally champions the "Growth Mindset"—the belief that abilities can be developed through dedication and hard work.',
          cn: '不同文化对失败的看待角度各有千秋，但现代教育心理学普遍提倡“成长型思维”——即坚信智力与能力都能通过持之以恒的专注与努力不断提升。',
        },
      ],
      culturalInsight: '“胜人者有力，自胜者强”。学会接纳不完美的自己，才是迈向心智成熟的第一步。',
    },
    cross: {
      title: 'Cross-curricular connection: Psychology - The Mechanism of Stress',
      subject: '心理学与脑科学 (Psychology & Neuroscience)',
      suggestedAudio: 'Unit4 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'When under stress, the human body releases cortisol and adrenaline. Moderate stress sharpens attention, but chronic stress can harm sleep and memory.',
          cn: '当人承受压力时，体内会分泌皮质醇和肾上腺素。适度压力能提升专注力，但长期慢性压力会损害睡眠与记忆力。',
        },
      ],
      knowledgeLink: '心理学小贴士：深呼吸练习（4-7-8呼吸法）能有效激活副交感神经系统，迅速缓解紧张情绪。',
    },
  },

  5: {
    unit: 5,
    unitTitle: 'My time, my joy',
    unitCnTitle: '我的课余时光',
    wordsAudioSuggested: 'Unit5 06 Words.mp3 (待载入)',
    reading: {
      title: 'Behind the Scenes of a TV Game Show',
      suggestedAudio: 'Unit5 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Have you ever wondered what happens inside a television studio before the cameras start rolling? Behind every exciting 45-minute quiz show lies hours of concentrated teamwork.',
          cn: '你是否曾好奇过在镜头开机之前，电视演播室内究竟发生着什么？在每一个精彩纷呈的45分钟智力竞猜节目背后，凝聚着数小时全神贯注的团队合作。',
        },
        {
          en: 'The director conducts rehearsals with high energy, guiding nervous contestants through the studio zone. Meanwhile, lighting operators adjust spotlights so they shine down upon the stage perfectly, and sound operators calibrate microphones.',
          cn: '导演精力充沛地指挥着彩排，引导着略显紧张的选手熟悉演播厅区域。与此同时，灯光师不断调试聚光灯使其完美投射在舞台中央，音响师则在仔细校准每一个麦克风。',
        },
        {
          en: 'Leisure is not merely about passively watching TV dramas or reality shows; participating in school radio, theater, or outdoor sports like snowboarding brings authentic joy and deep fulfillment.',
          cn: '课余生活绝不仅是坐在沙发上被动地收看电视剧或真人秀；参与校园广播台、戏剧排演，或是体验单板滑雪等户外运动，能带给我们真切的快乐与充实。',
        },
      ],
    },
    listening: {
      title: 'Listening: How Students Spend Their Weekends',
      suggestedAudio: 'Unit5 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Host',
          en: 'What is your favorite weekend hobby, Lucas?',
          cn: '卢卡斯，周末你最喜欢的业余爱好是什么？',
        },
        {
          speaker: 'Lucas',
          en: 'I love playing board games with my friends. It is challenging and really tests our tactical thinking.',
          cn: '我喜欢和朋友们玩棋类桌游。它很有挑战性，非常考验我们的谋略思维。',
        },
      ],
      questions: [
        {
          question: 'Why does Lucas enjoy board games?',
          options: ['A. They are quiet', 'B. They test tactical thinking', 'C. They are easy to win'],
          answer: 'B',
          explanation: '卢卡斯喜欢桌游是因为它富有策略性和挑战性。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Planning a Campus Talent Show',
      suggestedAudio: 'Unit5 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'Organizing School Activities',
          dialogue: [
            {
              speaker: 'Chloe',
              en: 'Let’s organize a singing contest for the upcoming art festival.',
              cn: '在即将到来的艺术节上，我们办一场校园歌手大赛吧。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'I propose that we set up a ...', cn: '我提议我们设立一个……' },
        { en: 'It would be thrilling if we invited ...', cn: '如果我们邀请……肯定会非常激动人心。' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: Youth Hobbies East and West',
      suggestedAudio: 'Unit5 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'While teenagers worldwide share common interests in digital media and sports, traditional hobbies like calligraphy, tea ceremony, and folk music continue to flourish among young Chinese.',
          cn: '虽然全球青少年在数码媒体与体育运动上有诸多共同话题，但书法、茶艺、国风民乐等传统雅趣，在当下中国青年群体中正焕发出蓬勃生机。',
        },
      ],
      culturalInsight: '古人有“琴棋书画”陶冶情操之说。将传统美育融入现代课余生活，不仅修身养性，更能传承文化根脉。',
    },
    cross: {
      title: 'Cross-curricular connection: Media Arts - TV and Film Production',
      subject: '传媒与影视艺术 (Media Arts & Cinematography)',
      suggestedAudio: 'Unit5 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Film production involves three primary stages: pre-production (scriptwriting and casting), production (filming), and post-production (editing, sound mixing, and color grading).',
          cn: '影视制作主要涵盖三个阶段：前期策划（剧本创作与选角）、现场拍摄（实拍）、以及后期制作（剪辑、混音与调色）。',
        },
      ],
      knowledgeLink: '艺术小知识：色温（Color Temperature）与灯光角度对营造悬疑、温馨或紧张等电影情绪起着决定性作用。',
    },
  },

  6: {
    unit: 6,
    unitTitle: 'Food and Health',
    unitCnTitle: '饮食与健康',
    wordsAudioSuggested: 'Unit6 06 Words.mp3 (待载入)',
    reading: {
      title: 'Healthy Eating for Life: Balancing Your Plate',
      suggestedAudio: 'Unit6 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Good health begins with what we put on our plates every day. In today’s fast-paced world, sugary fizzy drinks, fried foods, and processed snacks tempt teenagers at every corner.',
          cn: '健康的体魄始于我们餐盘中的一粥一饭。在当今快节奏的世界里，高糖起泡饮料、油炸快餐与加工零食在街头巷尾诱惑着青少年的味蕾。',
        },
        {
          en: 'However, becoming overweight leads to fatigue and serious health risks. Nutritionists strongly recommend a balanced diet: fresh carrots, cucumbers, and cabbage rich in fiber, paired with high-quality protein from boiled eggs, lean meat, or tender tofu.',
          cn: '然而，身体超重会导致精力匮乏与严重的健康隐患。营养学专家强烈推荐均衡饮食：多吃富含膳食纤维的胡萝卜、脆黄瓜与卷心菜，搭配水煮蛋、瘦肉与温润豆腐等优质蛋白质。',
        },
        {
          en: 'Nourishing soil produces welcoming produce. When we tend to our bodies with mindful choices and regular exercise, sweat washes away stress and keeps our minds sharp.',
          cn: '肥沃的土壤孕育出令人心旷神怡的鲜美作物。当我们用自律的饮食与规律的运动呵护身体，挥洒的汗水便能冲刷走焦虑，让头脑时刻保持敏锐清爽。',
        },
      ],
    },
    listening: {
      title: 'Listening: A Nutritionist’s Advice on Breakfast',
      suggestedAudio: 'Unit6 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Doctor',
          en: 'Skipping breakfast is one of the worst habits for growing adolescents. Your brain needs glucose to focus.',
          cn: '不吃早餐是长身体阶段最糟糕的习惯之一。你的大脑需要充足的葡萄糖来保持专注。',
        },
      ],
      questions: [
        {
          question: 'What happens when students skip breakfast?',
          options: ['A. They study better', 'B. Their energy and concentration drop', 'C. They sleep more deeply'],
          answer: 'B',
          explanation: '不吃早餐会导致血糖偏低，显著降低学习专注力与身体能量。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Ordering Food and Designing a School Menu',
      suggestedAudio: 'Unit6 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'Ordering at a Healthy Diner',
          dialogue: [
            {
              speaker: 'Waiter',
              en: 'Are you ready to order, or would you prefer a few more minutes?',
              cn: '您准备好点餐了吗，还是想再看几分钟菜单？',
            },
            {
              speaker: 'Linda',
              en: 'I would rather have the steamed fish with steamed tofu and fresh cucumber salad, please.',
              cn: '我想点清蒸鱼搭配嫩豆腐，再加一份新鲜黄瓜沙拉，谢谢。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'I would rather choose ... over ...', cn: '比起……我更倾向于选择……' },
        { en: 'Could you tell me if this dish contains ...?', cn: '请问这道菜里是否含有……？' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: Chinese Dietary Culture (药食同源与节气养生)',
      suggestedAudio: 'Unit6 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Traditional Chinese culture believes that "food and medicine share the same origin." Eating seasonal vegetables according to the 24 Solar Terms balances the body’s internal harmony.',
          cn: '中国传统饮食文化素有“药食同源”之说。顺应二十四节气变化食用时令果蔬，能够调节身体阴阳平衡，达到调养身心的目的。',
        },
      ],
      culturalInsight: '“食不厌精，脍不厌细”。中华食育文化不仅关乎味蕾的满足，更关乎对自然的敬畏与天人合一的生命哲学。',
    },
    cross: {
      title: 'Cross-curricular connection: Biology - Human Metabolism and Nutrients',
      subject: '生物学 (Biology: Human Nutrition)',
      suggestedAudio: 'Unit6 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'The human body requires six essential nutrients: carbohydrates, proteins, fats, vitamins, minerals, and water. Each plays a distinct role in cellular repair and energy metabolism.',
          cn: '人体生命活动需要六大基本营养素：糖类、蛋白质、脂肪、维生素、无机盐和水。它们在细胞修复与能量代谢中各自扮演着不可替代的角色。',
        },
      ],
      knowledgeLink: '生物常识：膳食纤维虽不能被人体直接吸收消化，但对维持肠道菌群健康、促进消化系统蠕动至关重要。',
    },
  },

  7: {
    unit: 7,
    unitTitle: 'Reading Mark Twain',
    unitCnTitle: '走近马克·吐温',
    wordsAudioSuggested: 'Unit7 06 Words.mp3 (待载入)',
    reading: {
      title: 'The Adventures of Tom Sawyer: Whitewashing the Wooden Fence',
      suggestedAudio: 'Unit7 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Saturday morning came, and all the summer world was bright and fresh. Yet Tom stood by the unpainted board fence with a bucket of whitewash and a long brush. Thirty yards of board fence nine feet high! Life to him seemed empty, and existence but a burden.',
          cn: '周六的清晨如期而至，夏日的大地明媚而清新。然而汤姆却手拎一桶白灰浆和一把长柄刷子，垂头丧气地站在未粉刷的栅栏边。三十码长、九英尺高的木栅栏！生活在他眼中变得索然无味，生命仿若沉重的负担。',
        },
        {
          en: 'He began to think of the games he had planned, and his sorrows multiplied. Soon the other boys would come tripping along, and they would make fun of him for having to work. But right at that dark moment, a magnificent inspiration burst upon his mind!',
          cn: '他想起原本计划好的周末游戏，心中的愁苦愈发沉重。过不了多久别的小伙伴就会蹦跳着路过，肯定会狠狠嘲笑他必须干苦力。但就在这最绝望的时刻，一道绝妙的灵感划破了他的脑海！',
        },
        {
          en: 'He took up his brush and went calmly to work. Ben Rogers hove in sight presently—the very boy whose ridicule he had feared. Tom surveyed his last touch with the eye of an artist, swept his brush again, and stepped back to note the effect.',
          cn: '他拿起刷子，气定神闲地开始干活。不一会儿本·罗杰斯出现在视野中——正是汤姆刚才最害怕被嘲笑的小伙伴。汤姆带着艺术家的挑剔眼光审视着刚刷过的一笔，轻巧地再刷一下，退后两步端详着效果。',
        },
        {
          en: '"Like it? Well, I don’t see why I oughtn’t to like it. Does a boy get a chance to whitewash a fence every day?" That put the thing in a new light. Ben begged for a turn, offering his juicy apple in trade. By afternoon, the fence had three coats, and Tom rolled in wealth!',
          cn: '“喜欢干这活？哼，我为什么不该喜欢呢？难道一个小男孩每天都有机会粉刷这么棒的栅栏吗？”这一席话让事情完全变了味。本苦苦哀求让他也刷两下，甚至甘愿献出自己多汁的大苹果作为交换。到了下午，栅栏被整整刷了三遍，而汤姆已然富得流油！',
        },
      ],
    },
    listening: {
      title: 'Listening: Mark Twain and the Mississippi River',
      suggestedAudio: 'Unit7 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Speaker',
          en: 'Mark Twain’s real name was Samuel Clemens. He took his pen name from a riverboat call meaning two fathoms deep—safe water!',
          cn: '马克·吐温的原名叫塞缪尔·克莱门斯。他的笔名源自内河轮船领航员的水深呼号，意为“水深两英寻——可以安全航行！”',
        },
      ],
      questions: [
        {
          question: 'What does the phrase "Mark Twain" originally signify?',
          options: ['A. A golden prize', 'B. Two fathoms of safe water', 'C. A fast riverboat'],
          answer: 'B',
          explanation: '“Mark Twain”是密西西比河引航员术语，指水深十二英尺（两英寻），属于安全航道。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Dramatic Reading and Role-Play',
      suggestedAudio: 'Unit7 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'Tom and Ben’s Dialogue',
          dialogue: [
            {
              speaker: 'Ben',
              en: 'Say, Tom, you got to work, hey?',
              cn: '嘿，汤姆，你得干活啦，哈？',
            },
            {
              speaker: 'Tom',
              en: 'Why, is that you, Ben? I wasn’t noticing.',
              cn: '哎呀，是本啊？我刚才聚精会神都没注意到你。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'Does a boy get a chance to ... every day?', cn: '难道随便哪个人每天都有机会做……吗？' },
        { en: 'That put the whole matter in a brand new light.', cn: '那一瞬间，事情完全焕然一新了。' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: 19th Century American Frontier Humor',
      suggestedAudio: 'Unit7 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Mark Twain is hailed as the father of American literature. Through vivid regional dialects and biting satire, he laid bare human vanity while celebrating innocent boyhood spirit.',
          cn: '马克·吐温被誉为“美国文学之父”。他运用活泼的方言俚语与辛辣的讽刺手法，在揭露人性虚伪的同时，由衷赞颂了少年纯真的自由与探索精神。',
        },
      ],
      culturalInsight: '海明威曾言：“所有现代美国文学都发端于马克·吐温的一本叫《哈克贝利·费恩历险记》的书。”',
    },
    cross: {
      title: 'Cross-curricular connection: Geography - The Mississippi River System',
      subject: '地理与历史 (Geography & American History)',
      suggestedAudio: 'Unit7 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'The Mississippi River is the second-longest river in North America, flowing 2,340 miles from northern Minnesota to the Gulf of Mexico. It was the vital commercial artery of 19th-century America.',
          cn: '密西西比河是北美洲第二长河，从明尼苏达州北部蜿蜒2340英里注入墨西哥湾，曾是19世纪美国内陆最为关键的经济与航运大动脉。',
        },
      ],
      knowledgeLink: '地理常识：冲积平原（Alluvial Plain）土壤肥沃，孕育了沿岸繁荣的棉花种植园与蒸汽机轮船航运文化。',
    },
  },

  8: {
    unit: 8,
    unitTitle: 'The Power of Love',
    unitCnTitle: '爱的力量',
    wordsAudioSuggested: 'Unit8 06 Words.mp3 (待载入)',
    reading: {
      title: 'The Gifts (Adapted from O. Henry’s "The Gift of the Magi")',
      suggestedAudio: 'Unit8 01 Reading.mp3 (待载入)',
      paragraphs: [
        {
          en: 'One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies saved one and two at a time by bulldozing the grocer and the butcher. Tomorrow would be Christmas Day, and Della had only this meager sum with which to buy Jim a present.',
          cn: '一元八角七分。这就是全副家当。其中六角是向杂货铺和肉铺老板一分两分磨来的便士。明天就是圣诞节了，德拉只有这么微薄的一笔钱给吉姆买礼物。',
        },
        {
          en: 'Now, there were two possessions of the James Dillingham Youngs in which they both took a mighty pride: Jim’s gold watch that had been his father’s, and Della’s beautiful cascading hair, which rippled like a brown waterfall.',
          cn: '在这个贫寒的家里，小夫妻俩有两样引以为傲的珍宝：一样是吉姆祖传的金表，另一样则是德拉那一头秀丽流淌、宛如褐色瀑布般的美发。',
        },
        {
          en: 'Della stood by the window and shed a quiet tear. Then she made a selfless decision. She hurried to Madame Sofronie’s shop, sold her hair for twenty dollars, and searched stores until she found a platinum fob chain—simple, noble, and worthy of Jim’s watch.',
          cn: '德拉站在窗前，默默流下了委屈的泪水。随后，她做出了一个无私的决定。她快步奔向美发店，以二十美元卖掉了自己的秀发，并在店铺间穿梭寻找，终于找到了一条纯白金表链——质朴无华、高贵内敛，才配得上吉姆的金表。',
        },
        {
          en: 'When Jim arrived, he stared pale and dumbfounded. He had sold his precious gold watch to buy Della the pure tortoiseshell combs she had worshipped in shop windows for months! In their clumsy sacrifice, they gave each other the greatest gift of all: unconditional love.',
          cn: '当吉姆回到家时，他脸色苍白、目瞪口呆。原来，他为了给德拉买下橱窗里梦寐以求的纯玳瑁发梳，悄悄卖掉了自己唯一的传家金表！在这场笨拙而凄美的牺牲中，他们给予了彼此世间最无可比拟的至宝：无私的真爱。',
        },
      ],
    },
    listening: {
      title: 'Listening: Unsung Acts of Love in Daily Life',
      suggestedAudio: 'Unit8 02 Listening.mp3 (待载入)',
      dialogues: [
        {
          speaker: 'Narrator',
          en: 'Love does not always roar; often it is a quiet handwritten note, a steaming bowl of mutton porridge, or a warm woolen scarf.',
          cn: '真爱并非总是轰轰烈烈；往往它是一张字迹工整的便签、一碗冒着热气的羊肉粥，或是一条温暖的羊毛围巾。',
        },
      ],
      questions: [
        {
          question: 'What made Jim and Della’s gifts the wisest of all?',
          options: ['A. They cost a lot of cash', 'B. They were made of gold', 'C. They represented selfless sacrificial love'],
          answer: 'C',
          explanation: '欧·亨利赞叹他们是世界上最明智的送礼者，因为他们在贫困中倾其所有给予了对方无私的真爱。',
        },
      ],
    },
    speaking: {
      title: 'Speaking: Expressing Gratitude to People We Love',
      suggestedAudio: 'Unit8 03 Speaking.mp3 (待载入)',
      situations: [
        {
          topic: 'Saying Thank You to Parents',
          dialogue: [
            {
              speaker: 'Grace',
              en: 'Mom, dad, thank you for supporting my dreams through thick and thin.',
              cn: '爸爸妈妈，谢谢你们无论顺境逆境都始终如一地支持我的梦想。',
            },
          ],
        },
      ],
      usefulExpressions: [
        { en: 'I am forever grateful for your selfless support.', cn: '对您无私的支持，我心中永远充满感恩。' },
        { en: 'No words can fully express how much your care means to me.', cn: '言语难以穷尽您的关怀对我而言有多么珍贵。' },
      ],
    },
    focusing: {
      title: 'Focusing on culture: The Magi and the Philosophy of Giving',
      suggestedAudio: 'Unit8 04 Focusing on culture.mp3 (待载入)',
      paragraphs: [
        {
          en: 'O. Henry drew upon the biblical legend of the Magi—wise men who brought gifts to the newborn babe. He concluded that of all who give and receive gifts, those who sacrifice for love are the truly wise.',
          cn: '欧·亨利借用了西方“东方三博士（麦琪）”赠礼的传说。他得出了崇高的结语：在所有赠送和接受礼物的人当中，那些为了真爱而甘愿牺牲一切的人，才是世间最明智的智者。',
        },
      ],
      culturalInsight: '“爱出者爱返，福往者福来”。真爱是超越物质贫乏与时间流逝的无价力量，是人类共有的精神灯塔。',
    },
    cross: {
      title: 'Cross-curricular connection: Literature Appreciation - Irony in Fiction',
      subject: '文学鉴赏与写作修辞 (Literature & Literary Devices)',
      suggestedAudio: 'Unit8 05 Cross-curricular.mp3 (待载入)',
      paragraphs: [
        {
          en: 'Situational irony occurs when the actual outcome of an event is contrary to what is expected. O. Henry is renowned as the master of the "O. Henry Ending"—a sudden narrative twist that evokes deep emotional resonance.',
          cn: '情境讽刺（Situational Irony）是指事件的实际结局与预期走向产生戏剧性的反差。欧·亨利以其经典的“欧·亨利式结尾”闻名于世——峰回路转的出人意料，却又在情理之中，激荡出震颤心灵的情感共鸣。',
        },
      ],
      knowledgeLink: '文学修辞技巧：伏笔（Foreshadowing）与双重意料之外（Double Twist）使短篇小说结构精巧、耐人寻味。',
    },
  },
};
