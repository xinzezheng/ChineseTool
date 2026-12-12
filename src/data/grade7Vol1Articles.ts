import { Article } from '../types';

export const GRADE7_VOL1_ARTICLES: Article[] = [
  {
    id: 'g7-v1-01',
    title: '世说新语二则',
    author: '刘义庆组织编写',
    dynasty: '南朝宋',
    grade: 'grade7',
    volume: 'vol1',
    genre: '文言笔记',
    intro: '《世说新语》是南朝宋临川王刘义庆组织编写的一部志人小说集，主要记述东汉后期到魏晋间士大夫的言行与逸事。选入教材的《咏雪》与《陈太丘与友期行》分别展现了谢道韫的聪慧文才与陈元方方正懂礼的性格品质。',
    paragraphs: [
      '【咏雪】谢太傅寒雪日内集，与儿女讲论文义。俄而雪骤，公欣然曰：“白雪纷纷何所似？”兄子胡儿曰：“撒盐空中差可拟。”兄女曰：“未若柳絮因风起。”公大笑乐。即公大兄无奕女，左将军王凝之妻也。',
      '【陈太丘与友期行】陈太丘与友期行，期日中。过中不至，太丘舍去，去后乃至。元方时年七岁，门外戏。客问元方：“尊君在不？”答曰：“待君久不至，已去。”友人便怒曰：“非人哉！与人期行，相委而去。”元方曰：“君与家君期日中。日中不至，则是无信；对子骂父，则是无礼。”友人惭，下车引之。元方入门不顾。'
    ],
    sentencePairs: [
      {
        id: 's-yx-1',
        original: '谢太傅寒雪日内集，与儿女讲论文义。',
        translation: '谢太傅在一个寒冷的下雪天把家人聚集在一起，跟小辈们谈论诗文。',
        annotations: [
          { keyword: '儿女', category: 'gujin', explanation: '古义：指子侄辈，小辈；今义：指子女。' },
          { keyword: '文义', category: 'gujin', explanation: '古义：诗文；今义：文章的意思。' }
        ]
      },
      {
        id: 's-yx-2',
        original: '俄而雪骤，公欣然曰：“白雪纷纷何所似？”',
        translation: '不久雪下得急了，太傅高兴地说：“这纷纷扬扬的白雪像什么呢？”',
        annotations: [
          { keyword: '何所似', category: 'gudingJiegou', explanation: '“所……何”的倒装，固定结构，意为“像什么”。' }
        ]
      },
      {
        id: 's-yx-3',
        original: '兄子胡儿曰：“撒盐空中差可拟。”',
        translation: '他哥哥的长子胡儿说：“把盐撒在空中差不多可以相比。”'
      },
      {
        id: 's-yx-4',
        original: '兄女曰：“未若柳絮因风起。”公大笑乐。',
        translation: '他哥哥的女儿说：“不如比作柳絮乘风漫天飞舞。”太傅高兴得大笑起来。'
      },
      {
        id: 's-yx-5',
        original: '即公大兄无奕女，左将军王凝之妻也。',
        translation: '这女子就是太傅大哥谢无奕的女儿谢道韫，也就是左将军王凝之的妻子。',
        annotations: [
          { keyword: '王凝之', category: 'wenyanXuci', explanation: '之：人名中的字。' }
        ]
      },
      {
        id: 's-tq-1',
        original: '陈太丘与友期行，期日中。过中不至，太丘舍去，去后乃至。',
        translation: '陈太丘和朋友相约同行，约定的时间是正午。过了正午朋友还没到，陈太丘不再等待便先离开了，离开后朋友才到。',
        annotations: [
          { keyword: '期', category: 'gujin', explanation: '古义：约定，动词；今义：日期，名词。' },
          { keyword: '去', category: 'gujin', explanation: '古义：离开；今义：到某地去。' }
        ]
      },
      {
        id: 's-tq-2',
        original: '元方时年七岁，门外戏。客问元方：“尊君在不？”',
        translation: '陈元方当时七岁，正在门外玩耍。客人问元方：“令尊在吗？”',
        annotations: [
          { keyword: '不', category: 'tongjia', explanation: '“不”同“否”，放在句末表疑问，相当于“吗”。' }
        ]
      },
      {
        id: 's-tq-3',
        original: '答曰：“待君久不至，已去。”',
        translation: '元方回答说：“家父等您很久您没到，已经离开了。”',
        annotations: [
          { keyword: '待君久不至', category: 'teshuJushi', explanation: '省略句：省略主语“家君”。' }
        ]
      },
      {
        id: 's-tq-4',
        original: '友人便怒曰：“非人哉！与人期行，相委而去。”',
        translation: '友人便愤怒地喊道：“真不是人啊！跟别人约好同行，却把别人丢下自己走了。”',
        annotations: [
          { keyword: '而', category: 'wenyanXuci', explanation: '连词，表承接。' }
        ]
      },
      {
        id: 's-tq-5',
        original: '元方曰：“君与家君期日中。日中不至，则是无信；对子骂父，则是无礼。”',
        translation: '元方说：“您跟我父亲约好在正午。正午到了您没到，这就是没有信用；当着儿子的面骂父亲，这就是没有礼貌。”',
        annotations: [
          { keyword: '日中', category: 'cileiHuoyong', explanation: '名词作状语，在中午。' },
          { keyword: '信', category: 'yiciDuoyi', explanation: '则是无信（信用）；与朋友交而不信乎（真诚、诚实）。' }
        ]
      },
      {
        id: 's-tq-6',
        original: '友人惭，下车引之。元方入门不顾。',
        translation: '友人感到惭愧，便走下车想拉元方表示亲近。元方径直走入家门，头也不回。',
        annotations: [
          { keyword: '引', category: 'gujin', explanation: '古义：拉；今义：引用。' },
          { keyword: '顾', category: 'gujin', explanation: '古义：回头看；今义：照顾或顾客。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '代词，他，代元方。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-1-1',
          char: '不',
          originalChar: '否',
          meaning: '放在句末表疑问，相当于“吗”',
          sentence: '尊君在不',
          note: '通假疑问语气词，中考常考字音字义。'
        }
      ],
      gujin: [
        {
          id: 'gj-1-1',
          word: '儿女',
          ancientMeaning: '指子侄辈，泛指家中小辈',
          modernMeaning: '指子女，亲生儿女',
          sentence: '与儿女讲论文义'
        },
        {
          id: 'gj-1-2',
          word: '去',
          ancientMeaning: '离开',
          modernMeaning: '到某地去（方向相反）',
          sentence: '太丘舍去 / 去后乃至 / 相委而去'
        },
        {
          id: 'gj-1-3',
          word: '文义',
          ancientMeaning: '诗文',
          modernMeaning: '文章的意思',
          sentence: '与儿女讲论文义'
        },
        {
          id: 'gj-1-4',
          word: '期',
          ancientMeaning: '约定，动词',
          modernMeaning: '日期，名词',
          sentence: '陈太丘与友期行'
        },
        {
          id: 'gj-1-5',
          word: '引',
          ancientMeaning: '拉，表示亲近',
          modernMeaning: '引用，引申',
          sentence: '下车引之'
        },
        {
          id: 'gj-1-6',
          word: '顾',
          ancientMeaning: '回头看',
          modernMeaning: '照顾，或顾客',
          sentence: '元方入门不顾'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-1-1',
          word: '顾',
          meanings: [
            { meaning: '回头看', sentence: '元方入门不顾', isCurrentArticle: true },
            { meaning: '拜访', sentence: '三顾臣于草庐之中（《出师表》）' },
            { meaning: '照管，注意', sentence: '顾全大局' }
          ]
        },
        {
          id: 'yd-1-2',
          word: '日',
          meanings: [
            { meaning: '太阳，天', sentence: '日中不至', isCurrentArticle: true },
            { meaning: '每日', sentence: '吾日三省吾身（《论语》）' }
          ]
        },
        {
          id: 'yd-1-3',
          word: '之',
          meanings: [
            { meaning: '人名中的字', sentence: '左将军王凝之妻也', isCurrentArticle: true },
            { meaning: '代词，代指元方', sentence: '下车引之', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-1-4',
          word: '信',
          meanings: [
            { meaning: '信用', sentence: '则是无信', isCurrentArticle: true },
            { meaning: '真诚，诚实', sentence: '与朋友交而不信乎（《论语》）' }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-1-1',
          word: '日',
          type: '名词作状语',
          usageMeaning: '在中午',
          sentence: '日中不至'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-1-1',
          word: '之',
          functions: [
            { role: '人名成分', meaning: '王凝之名中的字', sentence: '左将军王凝之妻也' },
            { role: '代词', meaning: '他，代元方', sentence: '下车引之' }
          ]
        },
        {
          id: 'wx-1-2',
          word: '而',
          functions: [
            { role: '连词，表承接', meaning: '相委离去，表前后承接', sentence: '相委而去' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-s-1',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '白雪纷纷何所似',
          translation: '这白雪纷纷扬扬像什么呢？',
          analysis: '疑问代词“何”作介词“似”的宾语，前置，正常语序应为“所似何”。'
        },
        {
          id: 'tj-s-2',
          type: '省略句',
          subType: '主语省略',
          sentence: '待君久不至，已去',
          translation: '家父等您很久您没到，已经离开了。',
          analysis: '承前省略了主语“家君”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-g-1',
          structure: '何所似',
          sentence: '白雪纷纷何所似',
          meaning: '“所……何”的倒装固定结构，意为“像什么”。'
        }
      ],
      shengciZhuyin: [
        { id: 'ss-zy-1', word: '谢太傅', pinyin: 'fù' },
        { id: 'ss-zy-2', word: '俄而雪骤', pinyin: 'zhòu' },
        { id: 'ss-zy-3', word: '差可拟', pinyin: 'chā', note: '“差”在此读 chā，意为大致、差不多' },
        { id: 'ss-zy-4', word: '柳絮', pinyin: 'xù' },
        { id: 'ss-zy-5', word: '无奕女', pinyin: 'yì' },
        { id: 'ss-zy-6', word: '王凝之', pinyin: 'níng' },
        { id: 'ss-zy-7', word: '尊君在不', pinyin: 'fǒu', note: '通“否”' },
        { id: 'ss-zy-8', word: '非人哉', pinyin: 'zāi' },
        { id: 'ss-zy-9', word: '相委而去', pinyin: 'wěi' }
      ]
    }
  },
  {
    id: 'g7-v1-02',
    title: '论语十二章',
    author: '孔子弟子及再传弟子',
    dynasty: '春秋战国',
    grade: 'grade7',
    volume: 'vol1',
    genre: '诸子散文',
    intro: '《论语》是儒家学派经典著作之一，集中记录了孔子及其弟子的言行。所选十二章围绕学习态度、学习方法以及修身做人等核心准则展开，体现了孔子博大精深的儒学教育思想。',
    paragraphs: [
      '子曰：“学而时习之，不亦说乎？有朋自远方来，不亦乐乎？人不知而不愠，不亦君子乎？”（《学而》）',
      '曾子曰：“吾日三省吾身：为人谋而不忠乎？与朋友交而不信乎？传不习乎？”（《学而》）',
      '子曰：“吾十有五而志于学，三十而立，四十而不惑，五十而知天命，六十而耳顺，七十而从心所欲，不逾矩。”（《为政》）',
      '子曰：“温故而知新，可以为师矣。”（《为政》）',
      '子曰：“学而不思则罔，思而不学则殆。”（《为政》）',
      '子曰：“贤哉，回也！一箪食，一瓢饮，在陋巷，人不堪其忧，回也不改其乐。贤哉，回也！”（《雍也》）',
      '子曰：“知之者不如好之者，好之者不如乐之者。”（《雍也》）',
      '子曰：“饭疏食，饮水，曲肱而枕之，乐亦在其中矣。不义而富且贵，于我如浮云。”（《述而》）',
      '子曰：“三人行，必有我师焉。择其善者而从之，其不善者而改之。”（《述而》）',
      '子在川上曰：“逝者如斯夫，不舍昼夜。”（《子罕》）',
      '子曰：“三军可夺帅也，匹夫不可夺志也。”（《子罕》）',
      '子夏曰：“博学而笃志，切问而近思，仁在其中矣。”（《子张》）'
    ],
    sentencePairs: [
      {
        id: 'ln-1',
        original: '子曰：“学而时习之，不亦说乎？有朋自远方来，不亦乐乎？人不知而不愠，不亦君子乎？”',
        translation: '孔子说：“学了又按时温习它，不也是很愉快吗？有志同道合的朋友从远方来，不也是很快乐吗？别人不了解我我却不生气，不也是有道德修养的君子吗？”',
        annotations: [
          { keyword: '说', category: 'tongjia', explanation: '同“悦”，愉快。' },
          { keyword: '不亦……乎', category: 'gudingJiegou', explanation: '固定结构，反问语气，“不也是很……吗？”' },
          { keyword: '朋', category: 'gujin', explanation: '古义：志同道合的人；今义：朋友。' }
        ]
      },
      {
        id: 'ln-2',
        original: '曾子曰：“吾日三省吾身：为人谋而不忠乎？与朋友交而不信乎？传不习乎？”',
        translation: '曾子说：“我每天多次反省自己：替人谋划事情是不是尽心竭力呢？跟朋友交往是不是诚信真诚呢？老师传授的知识是不是温习了呢？”',
        annotations: [
          { keyword: '忠', category: 'gujin', explanation: '古义：竭尽自己的心力；今义：忠诚。' },
          { keyword: '信', category: 'gujin', explanation: '古义：真诚、诚实；今义：信用、相信。' },
          { keyword: '传', category: 'cileiHuoyong', explanation: '动词作名词，老师传授的知识。' }
        ]
      },
      {
        id: 'ln-3',
        original: '子曰：“吾十有五而志于学，三十而立，四十而不惑，五十而知天命，六十而耳顺，七十而从心所欲，不逾矩。”',
        translation: '孔子说：“我十五岁立志于学习，三十岁能够立身有所成就，四十岁心里不再迷惑，五十岁知道天命，六十岁能听得进不同的意见，七十岁可以随心所欲而不越出规矩。”',
        annotations: [
          { keyword: '有', category: 'tongjia', explanation: '同“又”，用于整数和零数之间。' },
          { keyword: '立', category: 'gujin', explanation: '古义：立身，有所成就；今义：站立。' }
        ]
      },
      {
        id: 'ln-4',
        original: '子曰：“温故而知新，可以为师矣。”',
        translation: '孔子说：“温习学过的知识，进而能够得到新的体会与领悟，就可以凭借这一点做老师了。”',
        annotations: [
          { keyword: '故 / 新', category: 'cileiHuoyong', explanation: '形容词用作名词：故指旧知识；新指新的领悟。' },
          { keyword: '可以为师矣', category: 'teshuJushi', explanation: '省略句：省略介词宾语“之”，即“可以（之）为师矣”。' }
        ]
      },
      {
        id: 'ln-5',
        original: '子曰：“学而不思则罔，思而不学则殆。”',
        translation: '孔子说：“只是学习却不思考，就会感到迷茫无所得；只是空想却不学习，就会精神疲倦而疑惑不解。”'
      },
      {
        id: 'ln-6',
        original: '子曰：“贤哉，回也！一箪食，一瓢饮，在陋巷，人不堪其忧，回也不改其乐。贤哉，回也！”',
        translation: '孔子说：“颜回的品质多么高尚啊！一竹篮饭，一瓢凉水，住在简陋的小巷子里，别人都忍受不了那种穷困清苦，颜回却不改变他求学的快乐。多么高尚啊，颜回！”',
        annotations: [
          { keyword: '贤哉，回也', category: 'teshuJushi', explanation: '倒装句：主谓倒装，正常语序应为“回也，贤哉！”' }
        ]
      },
      {
        id: 'ln-7',
        original: '子曰：“知之者不如好之者，好之者不如乐之者。”',
        translation: '孔子说：“懂得某种学问的人，不如喜爱它的人；喜爱它的人，不如以它为乐的人。”',
        annotations: [
          { keyword: '好 / 乐', category: 'cileiHuoyong', explanation: '好：形容词用作动词，爱好；乐：意动用法，以……为乐趣。' }
        ]
      },
      {
        id: 'ln-8',
        original: '子曰：“饭疏食，饮水，曲肱而枕之，乐亦在其中矣。不义而富且贵，于我如浮云。”',
        translation: '孔子说：“吃粗粮，喝冷水，弯着胳膊枕着睡觉，乐趣也在这当中了。用不正当手段得来的富贵，对于我来说就像天上的浮云一样。”',
        annotations: [
          { keyword: '饭', category: 'cileiHuoyong', explanation: '名词用作动词，吃。' }
        ]
      },
      {
        id: 'ln-9',
        original: '子曰：“三人行，必有我师焉。择其善者而从之，其不善者而改之。”',
        translation: '孔子说：“几个人同行，其中必定有可以做我老师的人。选取他们的优点去学习，看出他们的缺点作为借鉴来改正自己。”'
      },
      {
        id: 'ln-10',
        original: '子在川上曰：“逝者如斯夫，不舍昼夜。”',
        translation: '孔子在河边感叹道：“逝去的光阴就像这奔流的河水一样啊，日夜不停流淌。”'
      },
      {
        id: 'ln-11',
        original: '子曰：“三军可夺帅也，匹夫不可夺志也。”',
        translation: '孔子说：“一国的军队可以被剥夺主帅，平民百姓的志气却是不能被强行改变的。”'
      },
      {
        id: 'ln-12',
        original: '子夏曰：“博学而笃志，切问而近思，仁在其中矣。”',
        translation: '子夏说：“广泛学习而且坚定志向，恳切求教而且多思考当前的事，仁德就在这里面了。”'
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-2-1',
          char: '说',
          originalChar: '悦',
          meaning: '愉快',
          sentence: '不亦说乎',
          note: '通“悦”，心中喜悦。'
        },
        {
          id: 'tj-2-2',
          char: '有',
          originalChar: '又',
          meaning: '用于整数和零数之间',
          sentence: '吾十有五而志于学',
          note: '古汉语数词连接常见通假。'
        }
      ],
      gujin: [
        {
          id: 'gj-2-1',
          word: '朋',
          ancientMeaning: '志同道合的人',
          modernMeaning: '朋友',
          sentence: '有朋自远方来'
        },
        {
          id: 'gj-2-2',
          word: '忠',
          ancientMeaning: '竭尽自己的心力',
          modernMeaning: '忠诚',
          sentence: '为人谋而不忠乎'
        },
        {
          id: 'gj-2-3',
          word: '信',
          ancientMeaning: '真诚、诚实',
          modernMeaning: '信用、相信',
          sentence: '与朋友交而不信乎'
        },
        {
          id: 'gj-2-4',
          word: '立',
          ancientMeaning: '立身，有所成就',
          modernMeaning: '站立',
          sentence: '三十而立'
        },
        {
          id: 'gj-2-5',
          word: '股',
          ancientMeaning: '大腿',
          modernMeaning: '屁股、股票',
          sentence: '曲肱而枕之（文言词义辨析常考重点）'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-2-1',
          word: '知',
          meanings: [
            { meaning: '了解', sentence: '人不知而不愠', isCurrentArticle: true },
            { meaning: '懂得，掌握', sentence: '知之者不如好之者', isCurrentArticle: true },
            { meaning: '得到，领悟', sentence: '温故而知新', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-2-2',
          word: '乐',
          meanings: [
            { meaning: '快乐，乐趣（读 lè）', sentence: '不亦乐乎', isCurrentArticle: true },
            { meaning: '以……为乐（意动用法，读 lè）', sentence: '好之者不如乐之者', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-2-3',
          word: '为',
          meanings: [
            { meaning: '介词，替', sentence: '为人谋而不忠乎', isCurrentArticle: true },
            { meaning: '动词，做，成为', sentence: '可以为师矣', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-2-4',
          word: '而',
          meanings: [
            { meaning: '表转折，却', sentence: '人不知而不愠', isCurrentArticle: true },
            { meaning: '表顺承', sentence: '温故而知新', isCurrentArticle: true },
            { meaning: '表并列', sentence: '任重而道远', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-2-1',
          word: '饭',
          type: '名词用作动词',
          usageMeaning: '吃',
          sentence: '饭疏食饮水'
        },
        {
          id: 'ch-2-2',
          word: '故 / 新',
          type: '形容词用作名词',
          usageMeaning: '故：学过的知识；新：新的理解和体会',
          sentence: '温故而知新'
        },
        {
          id: 'ch-2-3',
          word: '乐',
          type: '形容词意动用法',
          usageMeaning: '以……为乐趣',
          sentence: '好之者不如乐之者'
        },
        {
          id: 'ch-2-4',
          word: '传',
          type: '动词用作名词',
          usageMeaning: '老师传授的知识',
          sentence: '传不习乎'
        },
        {
          id: 'ch-2-5',
          word: '好',
          type: '形容词用作动词',
          usageMeaning: '喜爱、爱好',
          sentence: '好之者不如乐之者'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-2-1',
          word: '而',
          functions: [
            { role: '表并列', meaning: '连接两个并列成分', sentence: '博学而笃志 / 任重而道远' },
            { role: '表顺承', meaning: '接着，顺接', sentence: '学而时习之 / 温故而知新' },
            { role: '表转折', meaning: '却，但是', sentence: '人不知而不愠 / 学而不思则罔' },
            { role: '表修饰', meaning: '连接状语与中心词', sentence: '吾十有五而志于学 / 曲肱而枕之' }
          ]
        },
        {
          id: 'wx-2-2',
          word: '乎',
          functions: [
            { role: '表反问语气词', meaning: '相当于“吗”', sentence: '不亦说乎' },
            { role: '表疑问语气词', meaning: '相当于“吗”', sentence: '为人谋而不忠乎' }
          ]
        },
        {
          id: 'wx-2-3',
          word: '之',
          functions: [
            { role: '代词', meaning: '代指学问知识或学业', sentence: '学而时习之' },
            { role: '结构助词', meaning: '的', sentence: '知之者不如好之者' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-2-s1',
          type: '省略句',
          subType: '介词宾语省略',
          sentence: '可以为师矣',
          translation: '可以凭借这一点做老师了。',
          analysis: '省略宾语“之”，正常应为“可以（之）为师矣”。'
        },
        {
          id: 'tj-2-s2',
          type: '倒装句',
          subType: '主谓倒装',
          sentence: '贤哉，回也！',
          translation: '多么高尚啊，颜回！',
          analysis: '谓语“贤哉”置于主语“回也”之前，正常语序应为“回也，贤哉！”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-2-g1',
          structure: '不亦……乎',
          sentence: '不亦说乎 / 不亦乐乎 / 不亦君子乎',
          meaning: '表示反问，意为“不也是很……吗？”'
        }
      ],
      shengciZhuyin: [
        { id: 'ly-zy-1', word: '论语', pinyin: 'lún', note: '不读 lùn' },
        { id: 'ly-zy-2', word: '不亦说乎', pinyin: 'yuè', note: '通“悦”' },
        { id: 'ly-zy-3', word: '人不知而不愠', pinyin: 'yùn' },
        { id: 'ly-zy-4', word: '吾日三省吾身', pinyin: 'xǐng' },
        { id: 'ly-zy-5', word: '传不习乎', pinyin: 'chuán' },
        { id: 'ly-zy-6', word: '不逾矩', pinyin: 'yú jǔ' },
        { id: 'ly-zy-7', word: '学而不思则罔', pinyin: 'wǎng' },
        { id: 'ly-zy-8', word: '思而不学则殆', pinyin: 'dài' },
        { id: 'ly-zy-9', word: '一箪食', pinyin: 'dān' },
        { id: 'ly-zy-10', word: '曲肱而枕之', pinyin: 'gōng' },
        { id: 'ly-zy-11', word: '好之者', pinyin: 'hào', note: '不读 hǎo' },
        { id: 'ly-zy-12', word: '博学而笃志', pinyin: 'dǔ' },
        { id: 'ly-zy-13', word: '不舍昼夜', pinyin: 'shě' }
      ]
    }
  },
  {
    id: 'g7-v1-03',
    title: '诫子书',
    author: '诸葛亮',
    dynasty: '三国·蜀汉',
    grade: 'grade7',
    volume: 'vol1',
    genre: '传记书信',
    intro: '《诫子书》是三国时期蜀汉丞相诸葛亮临终前写给年幼儿子诸葛瞻的一封家书。文章主旨在于劝勉儿子勤学立志、修身养德，特别是“非淡泊无以明志，非宁静无以致远”成为千古修身立身的名句。',
    paragraphs: [
      '夫君子之行，静以修身，俭以养德。非淡泊无以明志，非宁静无以致远。夫学须静也，才须学也，非学无以广才，非志无以成学。淫慢则不能励精，险躁则不能治性。年与时驰，意与日去，遂成枯落，多不接世，悲守穷庐，将复何及！'
    ],
    sentencePairs: [
      {
        id: 'jzs-1',
        original: '夫君子之行，静以修身，俭以养德。',
        translation: '有道德修养的君子的品行，依靠宁静来修养身心，依靠节俭来培养德行。',
        annotations: [
          { keyword: '夫', category: 'wenyanXuci', explanation: '句首发语词，无实义。' },
          { keyword: '以', category: 'wenyanXuci', explanation: '连词，用来，表示后者是前者的目的。' }
        ]
      },
      {
        id: 'jzs-2',
        original: '非淡泊无以明志，非宁静无以致远。',
        translation: '不恬淡寡欲就不能明确志向，不宁静专一就不能达到远大目标。',
        annotations: [
          { keyword: '非……无以……', category: 'teshuJushi', explanation: '双重否定句：表强烈肯定。' },
          { keyword: '无以', category: 'gudingJiegou', explanation: '固定结构，没有用来……的办法，表示“不能”。' }
        ]
      },
      {
        id: 'jzs-3',
        original: '夫学须静也，才须学也，非学无以广才，非志无以成学。',
        translation: '学习必须静心专一，才干必须通过学习增长，不学习就无法增长才干，没有志向就不能成就学业。',
        annotations: [
          { keyword: '广', category: 'cileiHuoyong', explanation: '形容词用作动词，增长、扩大。' },
          { keyword: '广', category: 'gujin', explanation: '古义：增长；今义：宽广。' }
        ]
      },
      {
        id: 'jzs-4',
        original: '淫慢则不能励精，险躁则不能治性。',
        translation: '放纵懈怠就不能振奋精神，轻薄浮躁就不能陶冶性情。',
        annotations: [
          { keyword: '慢', category: 'gujin', explanation: '古义：怠惰、散漫；今义：速度慢。' },
          { keyword: '励', category: 'cileiHuoyong', explanation: '动词的使动用法，振奋、振作。' }
        ]
      },
      {
        id: 'jzs-5',
        original: '年与时驰，意与日去，遂成枯落，多不接世，悲守穷庐，将复何及！',
        translation: '年纪随着时光飞逝，意志随着岁月消逝，最终就像枯叶衰落，多半不能融入社会，只能悲伤地守在穷困的屋舍里，那时悔恨又怎么来得及呢！',
        annotations: [
          { keyword: '去', category: 'gujin', explanation: '古义：逝去、消逝；今义：离开到某地。' },
          { keyword: '将复何及', category: 'teshuJushi', explanation: '倒装句：宾语前置，应为“将复及何”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [],
      gujin: [
        {
          id: 'gj-3-1',
          word: '去',
          ancientMeaning: '逝去、消逝',
          modernMeaning: '离开到某地',
          sentence: '意与日去'
        },
        {
          id: 'gj-3-2',
          word: '慢',
          ancientMeaning: '怠惰、散漫',
          modernMeaning: '速度慢',
          sentence: '慆慢则不能励精'
        },
        {
          id: 'gj-3-3',
          word: '广',
          ancientMeaning: '增长、扩大',
          modernMeaning: '宽广、广阔',
          sentence: '非学无以广才'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-3-1',
          word: '学',
          meanings: [
            { meaning: '学习，动词', sentence: '夫学须静也', isCurrentArticle: true },
            { meaning: '学问，名词', sentence: '非学无以广才', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-3-2',
          word: '志',
          meanings: [
            { meaning: '立志，动词', sentence: '非志无以成学', isCurrentArticle: true },
            { meaning: '志向，名词', sentence: '非淡泊无以明志', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-3-1',
          word: '广',
          type: '形容词用作动词',
          usageMeaning: '增长、扩大',
          sentence: '非学无以广才'
        },
        {
          id: 'ch-3-2',
          word: '励',
          type: '使动用法',
          usageMeaning: '振奋、振作',
          sentence: '淫慢则不能励精'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-3-1',
          word: '以',
          functions: [
            { role: '连词', meaning: '表示后者是前者的目的，相当于“来”', sentence: '静以修身 / 非淡泊无以明志 / 非宁静无以致远' }
          ]
        },
        {
          id: 'wx-3-2',
          word: '夫',
          functions: [
            { role: '句首发语词', meaning: '引起下文议论，无实在意义', sentence: '夫君子之行 / 夫学须静也' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-3-s1',
          type: '双重否定句',
          sentence: '非淡泊无以明志，非宁静无以致远',
          translation: '不恬淡寡欲就不能明确志向，不宁静专一就不能达到远大目标。',
          analysis: '采用“非……无以……”句式构成双重否定，表达极其强烈的肯定语气。'
        },
        {
          id: 'tj-3-s2',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '将复何及',
          translation: '又怎么来得及呢！',
          analysis: '疑问代词“何”置于动词“及”之前，正常语序应为“将复及何”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-3-g1',
          structure: '无以',
          sentence: '非淡泊无以明志 / 非宁静无以致远 / 非学无以广才',
          meaning: '意为“没有用来……的办法”，表示“不能”。'
        }
      ],
      shengciZhuyin: [
        { id: 'jz-zy-1', word: '澹泊（淡泊）', pinyin: 'dàn bó' },
        { id: 'jz-zy-2', word: '淫慢', pinyin: 'yín màn' },
        { id: 'jz-zy-3', word: '险躁', pinyin: 'zào' },
        { id: 'jz-zy-4', word: '遂成枯落', pinyin: 'suì' },
        { id: 'jz-zy-5', word: '悲守穷庐', pinyin: 'lú' },
        { id: 'jz-zy-6', word: '将复何及', pinyin: 'jiāng' }
      ]
    }
  },
  {
    id: 'g7-v1-04',
    title: '狼',
    author: '蒲松龄',
    dynasty: '清代',
    grade: 'grade7',
    volume: 'vol1',
    genre: '叙事名篇',
    intro: '《狼》选自清代蒲松龄的文言志怪小说集《聊斋志异》。文章讲述了一个屠户在夜间遇狼、惧狼、御狼到最后绝境奋起毙狼的曲折过程，揭示了恶势力贪婪狡黠的本质，赞颂了人的机智与勇敢。',
    paragraphs: [
      '一屠晚归，担中肉尽，止有剩骨。途中两狼，缀行甚远。',
      '屠惧，投以骨。一狼得骨止，一狼仍从。复投之，后狼止而前狼又至。骨已尽矣，而两狼之并驱如故。',
      '屠大窘，恐前后受其敌。顾野有麦场，场主积薪其中，苫蔽成丘。屠乃奔倚其下，弛担持刀。狼不敢前，眈眈相向。',
      '少时，一狼径去，其一犬坐于前。久之，目似瞑，意暇甚。屠暴起，以刀劈狼首，又数刀毙之。方欲行，转视积薪后，一狼洞其中，意将隧入以攻其后也。身已半入，止露尻尾。屠自后断其股，亦毙之。乃悟前狼假寐，盖以诱敌。',
      '狼亦黠矣，而顷刻两毙，禽兽之变诈几何哉？止增笑耳。'
    ],
    sentencePairs: [
      {
        id: 'lang-1',
        original: '一屠晚归，担中肉尽，止有剩骨。途中两狼，缀行甚远。',
        translation: '一个屠户傍晚回家，担子里的肉已经卖光了，只有剩下的骨头。半路上遇到两只狼，紧跟着走了很远。',
        annotations: [
          { keyword: '止', category: 'tongjia', explanation: '同“只”，仅，只。' }
        ]
      },
      {
        id: 'lang-2',
        original: '屠惧，投以骨。一狼得骨止，一狼仍从。',
        translation: '屠户害怕了，把骨头扔给狼。一只狼得到骨头停下了，另一只狼仍然跟着。',
        annotations: [
          { keyword: '投以骨', category: 'teshuJushi', explanation: '倒装句：状语后置，正常语序应为“以骨投之”。同时省略主谓宾。' }
        ]
      },
      {
        id: 'lang-3',
        original: '复投之，后狼止而前狼又至。骨已尽矣，而两狼之并驱如故。',
        translation: '屠户又朝狼扔骨头，后得到骨头的狼停下了，可是先得到骨头的狼又跟了上来。骨头已经扔完了，可是两只狼像原来一样一起追赶。'
      },
      {
        id: 'lang-4',
        original: '屠大窘，恐前后受其敌。顾野有麦场，场主积薪其中，苫蔽成丘。',
        translation: '屠户处境危急，担心前后受到狼的攻击。他看见野地里有一个麦场，场主人在麦场里堆积了柴草，覆盖成小山一样。',
        annotations: [
          { keyword: '敌', category: 'yiciDuoyi', explanation: '攻击，动词。' }
        ]
      },
      {
        id: 'lang-5',
        original: '屠乃奔倚其下，弛担持刀。狼不敢前，眈眈相向。',
        translation: '屠户于是跑过去倚靠在柴堆下，放下担子拿起屠刀。狼不敢上前，瞪着眼睛面对着屠户。',
        annotations: [
          { keyword: '前', category: 'yiciDuoyi', explanation: '上前，动词。' }
        ]
      },
      {
        id: 'lang-6',
        original: '少时，一狼径去，其一犬坐于前。久之，目似瞑，意暇甚。',
        translation: '过了一会儿，一只狼径直走开，另一只狼像狗一样蹲坐在前面。过了很久，狼的眼睛好像闭上了，神情十分悠闲。',
        annotations: [
          { keyword: '犬', category: 'cileiHuoyong', explanation: '名词作状语，像狗一样。' },
          { keyword: '久之', category: 'wenyanXuci', explanation: '之：音节助词，凑足音节，无实义。' }
        ]
      },
      {
        id: 'lang-7',
        original: '屠暴起，以刀劈狼首，又数刀毙之。方欲行，转视积薪后，一狼洞其中，意将隧入以攻其后也。',
        translation: '屠户突然跳起，用刀劈砍狼的脑袋，又连砍几刀杀死了它。刚想走，转身看柴草堆后面，只见另一只狼正在柴草堆里打洞，企图钻洞进去攻击屠户的背后。',
        annotations: [
          { keyword: '洞', category: 'cileiHuoyong', explanation: '名词用作动词，打洞。' },
          { keyword: '隧', category: 'cileiHuoyong', explanation: '名词作状语，从通道、钻洞。' },
          { keyword: '意', category: 'yiciDuoyi', explanation: '企图、打算。' }
        ]
      },
      {
        id: 'lang-8',
        original: '身已半入，止露尻尾。屠自后断其股，亦毙之。乃悟前狼假寐，盖以诱敌。',
        translation: '身子已经钻进去一半，只露出屁股和尾巴。屠户从背后砍断了狼的大腿，也杀死了它。这才明白前面的狼假装睡觉，原来是用这种方式来诱骗对手。',
        annotations: [
          { keyword: '股', category: 'gujin', explanation: '古义：大腿；今义：臀部或股份。' }
        ]
      },
      {
        id: 'lang-9',
        original: '狼亦黠矣，而顷刻两毙，禽兽之变诈几何哉？止增笑耳。',
        translation: '狼也算狡猾了，可是一会儿两只都被杀死了，禽兽的欺骗手段能有多少呢？只不过给人增加笑料罢了。',
        annotations: [
          { keyword: '几何', category: 'gujin', explanation: '古义：多少；今义：几何学。' },
          { keyword: '耳', category: 'gujin', explanation: '古义：罢了；今义：耳朵。' },
          { keyword: '几何', category: 'gudingJiegou', explanation: '固定结构，常用于反问，“能有多少呢”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-4-1',
          char: '止',
          originalChar: '只',
          meaning: '仅，只',
          sentence: '止有剩骨 / 止增笑耳',
          note: '课文中多处出现“止”，均通“只”。'
        }
      ],
      gujin: [
        {
          id: 'gj-4-1',
          word: '几何',
          ancientMeaning: '多少',
          modernMeaning: '几何学，一门数学分支',
          sentence: '禽兽之变诈几何哉'
        },
        {
          id: 'gj-4-2',
          word: '股',
          ancientMeaning: '大腿',
          modernMeaning: '臀部或股份',
          sentence: '屠自后断其股'
        },
        {
          id: 'gj-4-3',
          word: '耳',
          ancientMeaning: '罢了，语气词',
          modernMeaning: '耳朵，听觉器官',
          sentence: '止增笑耳'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-4-1',
          word: '敌',
          meanings: [
            { meaning: '攻击，动词', sentence: '恐前后受其敌', isCurrentArticle: true },
            { meaning: '匹敌、相当，敌人', sentence: '盖以诱敌也 / 势均力敌' }
          ]
        },
        {
          id: 'yd-4-2',
          word: '意',
          meanings: [
            { meaning: '神情、态度', sentence: '意暇甚', isCurrentArticle: true },
            { meaning: '企图、打算', sentence: '意将隧入以攻其后也', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-4-3',
          word: '前',
          meanings: [
            { meaning: '前面，名词', sentence: '恐前后受其敌', isCurrentArticle: true },
            { meaning: '上前，动词', sentence: '狼不敢前', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-4-4',
          word: '之',
          meanings: [
            { meaning: '助词，凑足音节，无实义', sentence: '久之', isCurrentArticle: true },
            { meaning: '代词，代指狼', sentence: '又数刀毙之', isCurrentArticle: true },
            { meaning: '助词，的', sentence: '禽兽之变诈几何哉', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-4-1',
          word: '洞',
          type: '名词用作动词',
          usageMeaning: '打洞',
          sentence: '一狼洞其中'
        },
        {
          id: 'ch-4-2',
          word: '隧',
          type: '名词用作状语',
          usageMeaning: '从通道、钻洞',
          sentence: '意将隧入以攻其后也'
        },
        {
          id: 'ch-4-3',
          word: '犬',
          type: '名词用作状语',
          usageMeaning: '像狗一样',
          sentence: '其一犬坐于前'
        },
        {
          id: 'ch-4-4',
          word: '黠',
          type: '形容词用作名词',
          usageMeaning: '狡黠的手段',
          sentence: '狼亦黠矣'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-4-1',
          word: '之',
          functions: [
            { role: '音节助词', meaning: '凑足音节，无实义', sentence: '久之' },
            { role: '代词', meaning: '代指骨头或狼', sentence: '复投之 / 毙之' },
            { role: '助词', meaning: '主谓之间取消句子独立性', sentence: '而两狼之并驱如故' }
          ]
        },
        {
          id: 'wx-4-2',
          word: '以',
          functions: [
            { role: '介词', meaning: '用，把', sentence: '投以骨 / 以刀劈狼首' },
            { role: '连词', meaning: '表目的，来', sentence: '意将隧入以攻其后也 / 盖以诱敌' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-4-s1',
          type: '省略句',
          sentence: '投以骨',
          translation: '（屠户）把骨头扔给（狼）。',
          analysis: '省略主语“屠”和代词宾语“之”，完整形式为“(屠)投(之)以骨”。'
        },
        {
          id: 'tj-4-s2',
          type: '倒装句',
          subType: '状语后置',
          sentence: '投以骨',
          translation: '把骨头扔给狼。',
          analysis: '介词短语“以骨”后置，正常语序应为“以骨投之”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-4-g1',
          structure: '几何',
          sentence: '禽兽之变诈几何哉',
          meaning: '常用于反问句中，意为“能有多少呢”。'
        }
      ],
      shengciZhuyin: [
        { id: 'l-zy-1', word: '缀行甚远', pinyin: 'zhuì' },
        { id: 'l-zy-2', word: '大窘', pinyin: 'jiǒng' },
        { id: 'l-zy-3', word: '苫蔽成丘', pinyin: 'shàn bì' },
        { id: 'l-zy-4', word: '弛担持刀', pinyin: 'chí' },
        { id: 'l-zy-5', word: '眈眈相向', pinyin: 'dān' },
        { id: 'l-zy-6', word: '少时', pinyin: 'shǎo' },
        { id: 'l-zy-7', word: '意暇甚', pinyin: 'xiá' },
        { id: 'l-zy-8', word: '毙之', pinyin: 'bì' },
        { id: 'l-zy-9', word: '目似瞑', pinyin: 'míng' },
        { id: 'l-zy-10', word: '隧入', pinyin: 'suì' },
        { id: 'l-zy-11', word: '尻尾', pinyin: 'kāo' },
        { id: 'l-zy-12', word: '假寐', pinyin: 'mèi' },
        { id: 'l-zy-13', word: '狼亦黠矣', pinyin: 'xiá' },
        { id: 'l-zy-14', word: '顷刻', pinyin: 'qǐng' },
        { id: 'l-zy-15', word: '积薪', pinyin: 'xīn' },
        { id: 'l-zy-16', word: '奔倚', pinyin: 'yǐ' }
      ]
    }
  },
  {
    id: 'g7-v1-05',
    title: '穿井得一人',
    author: '吕不韦及其门客',
    dynasty: '先秦·战国末期',
    grade: 'grade7',
    volume: 'vol1',
    genre: '哲理寓言',
    intro: '《穿井得一人》选自《吕氏春秋·慎行论·察传》。寓言通过宋国一户人家打井节省了一个劳动力，却被传闻讹传为“在井里挖出了一个活人”的荒唐故事，说明了对待传闻应当深入考察、调查求证，不可盲目轻信盲传的深刻哲理。',
    paragraphs: [
      '宋之丁氏，家无井而出溉汲，常一人居外。及其家穿井，告人曰：“吾穿井得一人。”国人道之，闻之于宋君。宋君令人问之于丁氏，丁氏对曰：“得一人之使，非得一人于井中也。”求闻之若此，不若无闻也。'
    ],
    sentencePairs: [
      {
        id: 'cj-1',
        original: '宋之丁氏，家无井而出溉汲，常一人居外。',
        translation: '宋国有一户姓丁的人家，家里没有水井，需要到外面去打水浇地，经常要有一个人常年呆在外面打水。'
      },
      {
        id: 'cj-2',
        original: '及其家穿井，告人曰：“吾穿井得一人。”',
        translation: '等到他家打了一口井，便告诉别人说：“我家打水井得到了一个人。”',
        annotations: [
          { keyword: '及', category: 'gujin', explanation: '古义：等到；今义：连词“和”。' },
          { keyword: '得', category: 'yiciDuoyi', explanation: '得到、获得；这里指相当于“多得到一个劳动力”。' }
        ]
      },
      {
        id: 'cj-3',
        original: '国人道之，闻之于宋君。',
        translation: '居住在国都里的人纷纷谈论这件事，使宋国国君听到了这件事。',
        annotations: [
          { keyword: '道', category: 'yiciDuoyi', explanation: '讲述、谈论。' },
          { keyword: '闻', category: 'cileiHuoyong', explanation: '使动用法，使……听到。' },
          { keyword: '闻之于宋君', category: 'teshuJushi', explanation: '倒装句：状语后置，正常语序应为“于宋君闻之”。' }
        ]
      },
      {
        id: 'cj-4',
        original: '宋君令人问之于丁氏，丁氏对曰：“得一人之使，非得一人于井中也。”',
        translation: '宋国国君派人向丁家打听这件事情，丁家回答说：“是多得到了一个人的劳动力，并不是从井中挖出了一个人啊。”',
        annotations: [
          { keyword: '非……也', category: 'teshuJushi', explanation: '判断句：表否定判断。' }
        ]
      },
      {
        id: 'cj-5',
        original: '求闻之若此，不若无闻也。',
        translation: '寻听传闻像这样，还不如什么都没听到呢。'
      }
    ],
    knowledge: {
      tongjia: [],
      gujin: [
        {
          id: 'gj-5-1',
          word: '闻',
          ancientMeaning: '使……听到，听闻',
          modernMeaning: '用鼻子嗅气味，或听见',
          sentence: '国人道之，闻之于宋君'
        },
        {
          id: 'gj-5-2',
          word: '及',
          ancientMeaning: '等到',
          modernMeaning: '连词，和、以及',
          sentence: '及其家穿井'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-5-1',
          word: '得',
          meanings: [
            { meaning: '得到、获得', sentence: '穿井得一人', isCurrentArticle: true },
            { meaning: '相当于多得到（劳动力）', sentence: '得一人之使', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-5-2',
          word: '国',
          meanings: [
            { meaning: '国都、京城', sentence: '国人道之', isCurrentArticle: true },
            { meaning: '国家', sentence: '去国怀乡（《岳阳楼记》）' }
          ]
        },
        {
          id: 'yd-5-3',
          word: '道',
          meanings: [
            { meaning: '讲述、谈论', sentence: '国人道之', isCurrentArticle: true },
            { meaning: '方法、规律', sentence: '策之不以其道' }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-5-1',
          word: '闻',
          type: '使动用法',
          usageMeaning: '使……听到',
          sentence: '闻之于宋君'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-5-1',
          word: '于',
          functions: [
            { role: '介词', meaning: '引出对象，相当于“向”或“给”', sentence: '闻之于宋君 / 问之于丁氏' }
          ]
        },
        {
          id: 'wx-5-2',
          word: '之',
          functions: [
            { role: '代词', meaning: '代指打井得人这件事', sentence: '国人道之 / 闻之于宋君' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-5-s1',
          type: '倒装句',
          subType: '状语后置',
          sentence: '闻之于宋君',
          translation: '使宋国国君听到了这件事。',
          analysis: '介宾短语“于宋君”后置，正常语序应为“于宋君闻之”。'
        },
        {
          id: 'tj-5-s2',
          type: '判断句',
          sentence: '得一人之使，非得一人于井中也',
          translation: '是多得到了一个人的劳动力，并不是从井中挖出了一个人。',
          analysis: '采用“非……也”表示否定判断。'
        }
      ],
      gudingJiegou: [],
      shengciZhuyin: [
        { id: 'cj-zy-1', word: '溉汲', pinyin: 'gài jí' },
        { id: 'cj-zy-2', word: '及其家穿井', pinyin: 'jí' },
        { id: 'cj-zy-3', word: '闻之于宋君', pinyin: 'wén' },
        { id: 'cj-zy-4', word: '丁氏对曰', pinyin: 'dīng' },
        { id: 'cj-zy-5', word: '非得一人于井中也', pinyin: 'yú' }
      ]
    }
  },
  {
    id: 'g7-v1-06',
    title: '杞人忧天',
    author: '列御寇及其学派',
    dynasty: '先秦·战国',
    grade: 'grade7',
    volume: 'vol1',
    genre: '哲理寓言',
    intro: '《杞人忧天》选自《列子·天瑞》。课文讲述了春秋时期杞国有人担心天崩地坠、无处安身而寝食俱废，后经好心人开导解开心结的寓言故事，揭示了不要为毫无根据、脱离实际的事情徒生烦恼的道理。',
    paragraphs: [
      '杞国有人忧天地崩坠，身亡所寄，废寝食者。',
      '又有忧彼之所忧者，因往晓之，曰：“天，积气耳，亡处亡气。若屈伸呼吸，终日在天中行止，奈何忧崩坠乎？”',
      '其人曰：“天果积气，日月星宿，不当坠耶？”',
      '晓之者曰：“日月星宿，亦积气中之有光耀者，只使坠，亦不能有所中伤。”',
      '其人曰：“奈地坏何？”',
      '晓之者曰：“地，积块耳，充塞四虚，亡处亡块。若躇步跐蹈，终日在地上行止，奈何忧其坏？”',
      '其人舍然大喜，晓之者亦舍然大喜。'
    ],
    sentencePairs: [
      {
        id: 'qr-1',
        original: '杞国有人忧天地崩坠，身亡所寄，废寝食者。',
        translation: '杞国有一个人担忧天塌地陷，自己无处容身，以至于整天睡不着觉、吃不下饭。',
        annotations: [
          { keyword: '亡', category: 'tongjia', explanation: '同“无”，没有。' },
          { keyword: '废', category: 'gujin', explanation: '古义：荒废、废止；今义：无用的、废弃。' }
        ]
      },
      {
        id: 'qr-2',
        original: '又有忧彼之所忧者，因往晓之，曰：“天，积气耳，亡处亡气。若屈伸呼吸，终日在天中行止，奈何忧崩坠乎？”',
        translation: '又有一个为他的担忧而担忧的人，于是去开导他，说：“天不过是聚积的气体罢了，没有哪个地方没有气。你弯腰伸腿深呼吸，整天在天地大气中行动起居，为什么还要担忧天会塌下来呢？”',
        annotations: [
          { keyword: '晓', category: 'gujin', explanation: '古义：开导、告知；今义：知道、明白。' },
          { keyword: '行止', category: 'gujin', explanation: '古义：行动和停止，指起居生活；今义：行为举止。' },
          { keyword: '奈何……乎', category: 'gudingJiegou', explanation: '固定结构，为什么……呢？' }
        ]
      },
      {
        id: 'qr-3',
        original: '其人曰：“天果积气，日月星宿，不当坠耶？”',
        translation: '那人说：“天如果真的是聚积的气体，那太阳、月亮和星星，不就会掉下来吗？”'
      },
      {
        id: 'qr-4',
        original: '晓之者曰：“日月星宿，亦积气中之有光耀者，只使坠，亦不能有所中伤。”',
        translation: '开导他的人说：“太阳、月亮和星星，也不过是聚积的气体中发光发热的东西，即使掉下来，也不会击中打伤什么人。”'
      },
      {
        id: 'qr-5',
        original: '其人曰：“奈地坏何？”',
        translation: '那人又问：“如果地陷塌陷了又怎么办呢？”'
      },
      {
        id: 'qr-6',
        original: '晓之者曰：“地，积块耳，充塞四虚，亡处亡块。若躇步跐蹈，终日在地上行止，奈何忧其坏？”',
        translation: '开导他的人说：“大地不过是聚集在一起的土块罢了，填满了四方虚空，没有哪个地方没有土块。你踩踏跳跃，整天都在地上行动起居，为什么还要担忧大地会陷塌呢？”'
      },
      {
        id: 'qr-7',
        original: '其人舍然大喜，晓之者亦舍然大喜。',
        translation: '那个人心释结解非常高兴，开导他的人也如释重负非常高兴。'
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-6-1',
          char: '亡',
          originalChar: '无',
          meaning: '没有',
          sentence: '身亡所寄 / 亡处亡气 / 亡处亡块',
          note: '课文中“亡处亡气”的“亡”通“无”。'
        },
        {
          id: 'tj-6-2',
          char: '舍',
          originalChar: '释',
          meaning: '解除、消除',
          sentence: '其人舍然大喜'
        }
      ],
      gujin: [
        {
          id: 'gj-6-1',
          word: '晓',
          ancientMeaning: '开导、告知',
          modernMeaning: '知道、明白',
          sentence: '因往晓之'
        },
        {
          id: 'gj-6-2',
          word: '废',
          ancientMeaning: '荒废、废止',
          modernMeaning: '无用的、废弃',
          sentence: '废寝食者'
        },
        {
          id: 'gj-6-3',
          word: '行止',
          ancientMeaning: '行动和停止，指起居生活',
          modernMeaning: '行为举止',
          sentence: '终日在天中行止'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-6-1',
          word: '亡',
          meanings: [
            { meaning: '没有，通“无”', sentence: '身亡所寄', isCurrentArticle: true },
            { meaning: '逃跑', sentence: '今亡亦死（《陈涉世家》）' }
          ]
        },
        {
          id: 'yd-6-2',
          word: '若',
          meanings: [
            { meaning: '你，人称代词', sentence: '若屈伸呼吸', isCurrentArticle: true },
            { meaning: '好像', sentence: '身若浮云' }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-6-1',
          word: '忧',
          type: '意动用法',
          usageMeaning: '为……担忧',
          sentence: '又有忧彼之所忧者'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-6-1',
          word: '因',
          functions: [
            { role: '顺接连词', meaning: '于是、就', sentence: '因往晓之' }
          ]
        },
        {
          id: 'wx-6-2',
          word: '奈何',
          functions: [
            { role: '疑问代词', meaning: '为什么、怎么', sentence: '奈何忧崩坠乎' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-6-s1',
          type: '判断句',
          sentence: '天，积气耳',
          translation: '天不过是聚积的气体罢了。',
          analysis: '采用“……，……耳”表示肯定判断。'
        },
        {
          id: 'tj-6-s2',
          type: '省略句',
          sentence: '因往晓之',
          translation: '于是（开导者）前往开导他。',
          analysis: '承前省略了主语“晓之者”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-6-g1',
          structure: '奈何……乎',
          sentence: '奈何忧崩坠乎 / 奈何忧其坏',
          meaning: '表示疑问或反问，“为什么……呢？”或“怎么……呢？”'
        }
      ],
      shengciZhuyin: [
        { id: 'qr-zy-1', word: '杞人', pinyin: 'qǐ' },
        { id: 'qr-zy-2', word: '身亡所寄', pinyin: 'wáng', note: '通“无”' },
        { id: 'qr-zy-3', word: '崩坠', pinyin: 'zhuì' },
        { id: 'qr-zy-4', word: '躇步跐蹈', pinyin: 'chú bù cǐ dǎo' },
        { id: 'qr-zy-5', word: '舍然大喜', pinyin: 'shì', note: '通“释”' }
      ]
    }
  }
];
