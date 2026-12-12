import { Article } from '../types';

export const GRADE7_VOL2_ARTICLES: Article[] = [
  {
    id: 'g7-v2-01',
    title: '孙权劝学',
    author: '司马光主持编纂',
    dynasty: '北宋',
    grade: 'grade7',
    volume: 'vol2',
    genre: '叙事名篇',
    intro: '《孙权劝学》节选自北宋司马光主持编纂的编年体通史《资治通鉴》。文章记叙了东吴大帝孙权劝告大将吕蒙多加读书学习，吕蒙虚心接受劝告、笃学不倦，后来才略大有长进，令鲁肃叹服并与其结友的故事，说明了后天学习对人成长进步的巨大意义。',
    paragraphs: [
      '初，权谓吕蒙曰：“卿今当涂掌事，不可不学！”蒙辞以军中多务。权曰：“孤岂欲卿治经为博士邪！但当涉猎，见往事耳。卿言多务，孰若孤？孤常读书，自以为大有所益。”蒙乃始就学。',
      '及鲁肃过寻阳，与蒙论议，大惊曰：“卿今者才略，非复吴下阿蒙！”蒙曰：“士别三日，即更刮目相待，大兄何见事之晚乎！”肃遂拜蒙母，结友而别。'
    ],
    sentencePairs: [
      {
        id: 'sq-1',
        original: '初，权谓吕蒙曰：“卿今当涂掌事，不可不学！”',
        translation: '当初，孙权对吕蒙说：“你如今身居重任掌管政事，不能不学习啊！”',
        annotations: [
          { keyword: '当涂', category: 'yiciDuoyi', explanation: '当涂掌事：当，掌管，动词。' }
        ]
      },
      {
        id: 'sq-2',
        original: '蒙辞以军中多务。',
        translation: '吕蒙用军营中事务繁多作为托辞加以推托。',
        annotations: [
          { keyword: '以', category: 'wenyanXuci', explanation: '介词，用，拿。' },
          { keyword: '蒙辞以军中多务', category: 'teshuJushi', explanation: '倒装句：状语后置，正常语序为“蒙以军中多务辞”。' }
        ]
      },
      {
        id: 'sq-3',
        original: '权曰：“孤岂欲卿治经为博士邪！但当涉猎，见往事耳。”',
        translation: '孙权说：“我难道是想要你研究儒家经典成为专掌经学的学官博士吗！只应当广泛粗略地阅读，了解过去的重大历史事件罢了。”',
        annotations: [
          { keyword: '邪', category: 'tongjia', explanation: '同“耶”，句末语气词，表反问，相当于“吗”。' },
          { keyword: '博士', category: 'gujin', explanation: '古义：古代专掌经学传授的学官；今义：学位的最高一级。' },
          { keyword: '往事', category: 'gujin', explanation: '古义：历史事件；今义：过去的事情。' },
          { keyword: '但', category: 'gujin', explanation: '古义：只、仅；今义：转折连词，但是。' },
          { keyword: '耳', category: 'gujin', explanation: '古义：罢了；今义：耳朵。' }
        ]
      },
      {
        id: 'sq-4',
        original: '“卿言多务，孰若孤？孤常读书，自以为大有所益。”蒙乃始就学。',
        translation: '“你说你事务繁多，哪里比得上我事务繁多呢？我经常读书，自己觉得受益很大。”吕蒙于是开始勤奋求学。',
        annotations: [
          { keyword: '孰若', category: 'gudingJiegou', explanation: '表比较反问，“哪里比得上”。' }
        ]
      },
      {
        id: 'sq-5',
        original: '及鲁肃过寻阳，与蒙论议，大惊曰：“卿今者才略，非复吴下阿蒙！”',
        translation: '到了鲁肃经过寻阳的时候，和吕蒙谈论天下大事，十分惊讶地说：“你如今的军事才智与谋略，不再是当年吴下那个见识浅陋的阿蒙了！”'
      },
      {
        id: 'sq-6',
        original: '蒙曰：“士别三日，即更刮目相待，大兄何见事之晚乎！”肃遂拜蒙母，结友而别。',
        translation: '吕蒙说：“读书人相别三天，就应当重新拭目相看，长兄怎么知道这件事这么迟缓呢！”鲁肃于是郑重拜见了吕蒙的母亲，与吕蒙结为挚友才告辞离去。',
        annotations: [
          { keyword: '何……之晚乎', category: 'gudingJiegou', explanation: '何……之……：大兄何见事之晚乎，“何……之晚”表示“为什么……这么晚”。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '助词，用于主谓之间，取消句子独立性。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-7-1',
          char: '邪',
          originalChar: '耶',
          meaning: '句末语气词，表反问，相当于“吗”',
          sentence: '孤岂欲卿治经为博士邪',
          note: '反问语气副词与句末语气助词配对。'
        }
      ],
      gujin: [
        {
          id: 'gj-7-1',
          word: '博士',
          ancientMeaning: '古代专掌经学传授的学官',
          modernMeaning: '学位的最高一级',
          sentence: '孤岂欲卿治经为博士邪'
        },
        {
          id: 'gj-7-2',
          word: '往事',
          ancientMeaning: '历史事件，指以往的历史事实',
          modernMeaning: '过去的事情',
          sentence: '见往事耳'
        },
        {
          id: 'gj-7-3',
          word: '但',
          ancientMeaning: '只，仅',
          modernMeaning: '转折连词，但是',
          sentence: '但当涉猎'
        },
        {
          id: 'gj-7-4',
          word: '耳',
          ancientMeaning: '罢了，语气词',
          modernMeaning: '耳朵',
          sentence: '见往事耳'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-7-1',
          word: '当',
          meanings: [
            { meaning: '掌管，动词', sentence: '当涂掌事', isCurrentArticle: true },
            { meaning: '应当，助动词', sentence: '但当涉猎', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-7-2',
          word: '见',
          meanings: [
            { meaning: '了解', sentence: '见往事耳', isCurrentArticle: true },
            { meaning: '知晓、认清', sentence: '大兄何见事之晚乎', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [],
      wenyanXuci: [
        {
          id: 'wx-7-1',
          word: '乎',
          functions: [
            { role: '句末语气词', meaning: '表感叹，相当于“啊”', sentence: '大兄何见事之晚乎' }
          ]
        },
        {
          id: 'wx-7-2',
          word: '以',
          functions: [
            { role: '介词', meaning: '用，拿', sentence: '蒙辞以军中多务' }
          ]
        },
        {
          id: 'wx-7-3',
          word: '之',
          functions: [
            { role: '助词', meaning: '用于主谓之间，取消句子独立性', sentence: '大兄何见事之晚乎' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-7-s1',
          type: '倒装句',
          subType: '状语后置',
          sentence: '蒙辞以军中多务',
          translation: '吕蒙用军营中事务繁多作为借口来推辞。',
          analysis: '介词短语“以军中多务”作状语后置，正常语序应为“蒙以军中多务辞”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-7-g1',
          structure: '孰若',
          sentence: '卿言多务，孰若孤',
          meaning: '表比较反问，“哪里比得上”。'
        },
        {
          id: 'gj-7-g2',
          structure: '何……之……',
          sentence: '大兄何见事之晚乎',
          meaning: '“何……之晚”表示“为什么……这么晚”。'
        }
      ],
      shengciZhuyin: [
        { id: 'sq-zy-1', word: '卿今当涂掌事', pinyin: 'qīng dāng tú' },
        { id: 'sq-zy-2', word: '孤岂欲卿治经为博士邪', pinyin: 'qǐ yé', note: '“邪”通“耶”' },
        { id: 'sq-zy-3', word: '涉猎', pinyin: 'shè liè' },
        { id: 'sq-zy-4', word: '见往事耳', pinyin: 'ěr' },
        { id: 'sq-zy-5', word: '孰若孤', pinyin: 'shú' },
        { id: 'sq-zy-6', word: '自以为大有所益', pinyin: 'yì' },
        { id: 'sq-zy-7', word: '及鲁肃过寻阳', pinyin: 'jí' },
        { id: 'sq-zy-8', word: '非复吴下阿蒙', pinyin: 'fù ē méng' },
        { id: 'sq-zy-9', word: '卿今者才略', pinyin: 'lüè' },
        { id: 'sq-zy-10', word: '即更刮目相待', pinyin: 'gèng guā' },
        { id: 'sq-zy-11', word: '大兄何见事之晚乎', pinyin: 'hū' }
      ]
    }
  },
  {
    id: 'g7-v2-02',
    title: '木兰诗',
    author: '北朝民歌',
    dynasty: '南北朝·北朝',
    grade: 'grade7',
    volume: 'vol2',
    genre: '乐府民歌',
    intro: '《木兰诗》是我国南北朝时期北方的一首著名长篇叙事民歌，记述了木兰女扮男装、代父从军、征战沙场、凯旋辞官、还乡团聚的传奇故事，热烈歌颂了木兰勇敢坚强、孝敬父母以及不贪慕荣华富贵的纯洁美好品质。',
    paragraphs: [
      '唧唧复唧唧，木兰当户织。不闻机杼声，惟闻女叹息。',
      '问女何所思，问女何所忆。女亦无所思，女亦无所忆。昨夜见军帖，可汗大点兵，军书十二卷，卷卷有爷名。阿爷无大儿，木兰无长兄，愿为市鞍马，从此替爷征。',
      '东市买骏马，西市买鞍鞯，南市买辔头，北市买长鞭。旦辞爷娘去，暮宿黄河边，不闻爷娘唤女声，但闻黄河流水鸣溅溅。旦辞黄河去，暮至黑山头，不闻爷娘唤女声，但闻燕山胡骑鸣啾啾。',
      '万里赴戎机，关山度若飞。朔气传金柝，寒光照铁衣。将军百战死，壮士十年归。',
      '归来见天子，天子坐明堂。策勋十二转，赏赐百千强。可汗问所欲，木兰不用尚书郎，愿驰千里足，送儿还故乡。',
      '爷娘闻女来，出郭相扶将；阿姊闻妹来，当户理红妆；小弟闻姊来，磨刀霍霍向猪羊。开我东阁门，坐我西阁床。脱我战时袍，著我旧时裳。当窗理云鬓，对镜帖花黄。出门看火伴，火伴皆惊忙：同行十二年，不知木兰是女郎。',
      '雄兔脚扑朔，雌兔眼迷离；双兔傍地走，安能辨我是雄雌？'
    ],
    sentencePairs: [
      {
        id: 'ml-1',
        original: '唧唧复唧唧，木兰当户织。不闻机杼声，惟闻女叹息。',
        translation: '叹息声一声接着一声，木兰面对着营门织布。听不到织布机的声音，只听到姑娘叹息的声音。',
        annotations: [
          { keyword: '机', category: 'yiciDuoyi', explanation: '织布机。' }
        ]
      },
      {
        id: 'ml-2',
        original: '问女何所思，问女何所忆。女亦无所思，女亦无所忆。',
        translation: '问姑娘在想什么，问姑娘在思念什么。姑娘并没有思念什么，姑娘并没有想什么。',
        annotations: [
          { keyword: '何所……', category: 'gudingJiegou', explanation: '固定结构，思念的是什么，想的是什么。' },
          { keyword: '问女何所思', category: 'teshuJushi', explanation: '倒装句：宾语前置，应为“问女所思何”。' }
        ]
      },
      {
        id: 'ml-3',
        original: '昨夜见军帖，可汗大点兵，军书十二卷，卷卷有爷名。阿爷无大儿，木兰无长兄，愿为市鞍马，从此替爷征。',
        translation: '昨夜看见征兵文书，君王正在大规模征兵，征兵文册很多卷，卷卷都有父亲的名字。父亲没有长大成人的儿子，木兰没有兄长，愿意为此去买鞍马，从此替代父亲出征。',
        annotations: [
          { keyword: '市', category: 'yiciDuoyi', explanation: '愿为市鞍马：买，动词。' },
          { keyword: '为', category: 'wenyanXuci', explanation: '介词，为了。' }
        ]
      },
      {
        id: 'ml-4',
        original: '东市买骏马，西市买鞍鞯，南市买辔头，北市买长鞭。',
        translation: '到东市买来骏马，西市买来鞍鞯，南市买来辔头，北市买来长鞭。',
        annotations: [
          { keyword: '东市……西市……', category: 'teshuJushi', explanation: '互文：在东、西、南、北各个集市买齐了战马和马具。' },
          { keyword: '市', category: 'gujin', explanation: '古义：集市；今义：行政区划或市场。' }
        ]
      },
      {
        id: 'ml-5',
        original: '旦辞爷娘去，暮宿黄河边，不闻爷娘唤女声，但闻黄河流水鸣溅溅。',
        translation: '早晨辞别父母启程，傍晚投宿在黄河边，听不到父母呼唤女儿的声音，只听到黄河流水奔腾溅溅作响。'
      },
      {
        id: 'ml-6',
        original: '万里赴戎机，关山度若飞。朔气传金柝，寒光照铁衣。将军百战死，壮士十年归。',
        translation: '远行万里奔赴战场，跨越重重关山像飞一样飞速。北方的寒气传送着打更的刁斗声，清冷的月光照射着战士冰冷的铠甲。身经百战的将军壮烈牺牲，征战多年的壮士凯旋归来。',
        annotations: [
          { keyword: '将军百战死，壮士十年归', category: 'teshuJushi', explanation: '互文：将军和壮士有的英勇牺牲，有的浴血凯旋。' }
        ]
      },
      {
        id: 'ml-7',
        original: '归来见天子，天子坐明堂。策勋十二转，赏赐百千强。可汗问所欲，木兰不用尚书郎，愿驰千里足，送儿还故乡。',
        translation: '胜利归来朝见天子，天子坐在正殿上。记下极大的功勋，赏赐财物数以万计。天子询问木兰想要什么，木兰说不愿做尚书郎这样的高官，只希望骑上千里马，送我回故乡。',
        annotations: [
          { keyword: '策勋', category: 'cileiHuoyong', explanation: '策：名词作动词，登记、记下。' },
          { keyword: '策勋', category: 'gujin', explanation: '古义：记功；今义：策划勋业。' }
        ]
      },
      {
        id: 'ml-8',
        original: '爷娘闻女来，出郭相扶将；阿姊闻妹来，当户理红妆；小弟闻姊来，磨刀霍霍向猪羊。',
        translation: '父母听说女儿回来了，互相搀扶着走到了外城迎接；姐姐听说妹妹回来了，对着门户梳妆打扮；小弟听说姐姐回来了，霍霍磨刀准备宰杀猪羊款待。',
        annotations: [
          { keyword: '郭', category: 'gujin', explanation: '古义：外城；今义：姓氏。' },
          { keyword: '扶将', category: 'gujin', explanation: '古义：扶持；今义：搀扶。' }
        ]
      },
      {
        id: 'ml-9',
        original: '开我东阁门，坐我西阁床。脱我战时袍，著我旧时裳。当窗理云鬓，对镜帖花黄。',
        translation: '打开我东厢房的门，坐在我西厢房的床上。脱下我打仗时穿的战袍，穿上我昔日的衣裳。对着窗子梳理如云的鬓发，对着铜镜贴上美丽的贴花。',
        annotations: [
          { keyword: '开我东阁门，坐我西阁床', category: 'teshuJushi', explanation: '互文：打开每一间房门，坐在各处的床上。' },
          { keyword: '帖', category: 'tongjia', explanation: '同“贴”，粘贴。' }
        ]
      },
      {
        id: 'ml-10',
        original: '出门看火伴，火伴皆惊忙：同行十二年，不知木兰是女郎。',
        translation: '走出家门去见军中的伙伴，伙伴们都非常惊慌诧异：同军征战十二年，竟然不知道木兰是个姑娘。'
      },
      {
        id: 'ml-11',
        original: '雄兔脚扑朔，雌兔眼迷离；双兔傍地走，安能辨我是雄雌？',
        translation: '雄兔静止时两只前脚常常跳动，雌兔两只眼睛经常眯起；雄雌两只兔子贴着地面奔跑时，怎么能够分辨哪只是雄兔哪只是雌兔呢？',
        annotations: [
          { keyword: '走', category: 'gujin', explanation: '古义：跑；今义：步行。' },
          { keyword: '安能……', category: 'gudingJiegou', explanation: '固定结构，怎么能够……。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-8-1',
          char: '帖',
          originalChar: '贴',
          meaning: '粘贴',
          sentence: '对镜帖花黄',
          note: '通“贴”，粘贴面部花黄饰品。'
        }
      ],
      gujin: [
        {
          id: 'gj-8-1',
          word: '市',
          ancientMeaning: '集市',
          modernMeaning: '行政区划或市场',
          sentence: '东市买骏马'
        },
        {
          id: 'gj-8-2',
          word: '郭',
          ancientMeaning: '外城',
          modernMeaning: '姓氏',
          sentence: '出郭相扶将'
        },
        {
          id: 'gj-8-3',
          word: '扶将',
          ancientMeaning: '扶持、相扶',
          modernMeaning: '搀扶',
          sentence: '出郭相扶将'
        },
        {
          id: 'gj-8-4',
          word: '策勋',
          ancientMeaning: '记功',
          modernMeaning: '策划勋业',
          sentence: '策勋十二转'
        },
        {
          id: 'gj-8-5',
          word: '走',
          ancientMeaning: '跑',
          modernMeaning: '步行、走路',
          sentence: '双兔傍地走'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-8-1',
          word: '市',
          meanings: [
            { meaning: '买，动词', sentence: '愿为市鞍马', isCurrentArticle: true },
            { meaning: '集市，名词', sentence: '东市买骏马', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-8-2',
          word: '买',
          meanings: [
            { meaning: '买，动词', sentence: '东市买骏马', isCurrentArticle: true },
            { meaning: '买', sentence: '愿为市鞍马（市亦作买）' }
          ]
        },
        {
          id: 'yd-8-3',
          word: '机',
          meanings: [
            { meaning: '织布机', sentence: '不闻机杼声', isCurrentArticle: true },
            { meaning: '重要的事务、军务', sentence: '万里赴戎机', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-8-1',
          word: '策',
          type: '名词用作动词',
          usageMeaning: '登记、记下',
          sentence: '策勋十二转'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-8-1',
          word: '安',
          functions: [
            { role: '疑问代词', meaning: '怎么，哪里', sentence: '安能辨我是雄雌' }
          ]
        },
        {
          id: 'wx-8-2',
          word: '为',
          functions: [
            { role: '介词', meaning: '为了', sentence: '愿为市鞍马' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-8-s1',
          type: '互文',
          sentence: '将军百战死，壮士十年归',
          translation: '将士们身经百战，有的壮烈牺牲，有的历经多年凯旋归来。',
          analysis: '“将军”和“壮士”互文见义，互相补充。'
        },
        {
          id: 'tj-8-s2',
          type: '互文',
          sentence: '东市买骏马，西市买鞍鞯，南市买辔头，北市买长鞭',
          translation: '木兰在各个集市买备了骏马和出征的一应用具。',
          analysis: '排比铺陈的互文修辞，表示跑遍了各个集市把出征用具买全。'
        },
        {
          id: 'tj-8-s3',
          type: '互文',
          sentence: '开我东阁门，坐我西阁床',
          translation: '打开每一间房门，坐在各处的床上。',
          analysis: '生动表现木兰还乡后喜不自禁、亲切巡视闺房的情态。'
        },
        {
          id: 'tj-8-s4',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '问女何所思',
          translation: '问姑娘在想什么。',
          analysis: '疑问代词“何”宾语前置，正常语序应为“问女所思何”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-8-g1',
          structure: '何所……',
          sentence: '问女何所思，问女何所忆',
          meaning: '意为“思念的是什么，想的是什么”。'
        },
        {
          id: 'gj-8-g2',
          structure: '安能……',
          sentence: '安能辨我是雄雌',
          meaning: '意为“怎么能够……”。'
        }
      ],
      shengciZhuyin: [
        { id: 'ml-zy-1', word: '机杼', pinyin: 'zhù' },
        { id: 'ml-zy-2', word: '军帖', pinyin: 'tiě' },
        { id: 'ml-zy-3', word: '可汗', pinyin: 'kè hán' },
        { id: 'ml-zy-4', word: '鞍马', pinyin: 'ān' },
        { id: 'ml-zy-5', word: '辔头', pinyin: 'pèi' },
        { id: 'ml-zy-6', word: '燕山', pinyin: 'yān' },
        { id: 'ml-zy-7', word: '啾啾', pinyin: 'jiū' },
        { id: 'ml-zy-8', word: '戎机', pinyin: 'róng' },
        { id: 'ml-zy-9', word: '金柝', pinyin: 'tuò' },
        { id: 'ml-zy-10', word: '铁衣', pinyin: 'yī' },
        { id: 'ml-zy-11', word: '策勋', pinyin: 'xūn' },
        { id: 'ml-zy-12', word: '赏赐百千强', pinyin: 'qiáng' },
        { id: 'ml-zy-13', word: '云鬓', pinyin: 'bìn' },
        { id: 'ml-zy-14', word: '扑朔迷离', pinyin: 'pū shuò mí lí' },
        { id: 'ml-zy-15', word: '傍地走', pinyin: 'bàng' },
        { id: 'ml-zy-16', word: '胡骑', pinyin: 'jì' }
      ]
    }
  },
  {
    id: 'g7-v2-03',
    title: '卖油翁',
    author: '欧阳修',
    dynasty: '北宋',
    grade: 'grade7',
    volume: 'vol2',
    genre: '叙事名篇',
    intro: '《卖油翁》选自北宋文学家欧阳修的《归田录》。课文记述了北宋名将陈尧咨射箭百发百中而自傲，卖油老翁以钱孔注油的娴熟技艺让其明白“熟能生巧”的至理，说明了任何绝技皆由反复磨砺而来的哲理。',
    paragraphs: [
      '陈康肃公尧咨善射，当世无双，公亦以此自矜。尝射于家圃，有卖油翁释担而立，睨之久而不去。见其发矢十中八九，但微颔之。',
      '康肃问曰：“汝亦知射乎？吾射不亦精乎？”翁曰：“无他，但手熟尔。”康肃忿然曰：“尔安敢轻吾射！”翁曰：“以我酌油知之。”乃取一葫芦置于地，以钱覆其口，徐以杓酌油沥之，自钱孔入，而钱不湿。因曰：“我亦无他，惟手熟尔。”康肃笑而遣之。'
    ],
    sentencePairs: [
      {
        id: 'myw-1',
        original: '陈康肃公尧咨善射，当世无双，公亦以此自矜。尝射于家圃，有卖油翁释担而立，睨之久而不去。',
        translation: '康肃公陈尧咨擅长射箭，在当世无人可比，他自己也凭这种技艺感到骄傲自满。他曾经在家里的菜园子里射箭，有个卖油的老翁放下挑子站着，斜着眼睛看他射箭，很久不肯离开。',
        annotations: [
          { keyword: '尝', category: 'gujin', explanation: '古义：曾经；今义：品尝。' },
          { keyword: '去', category: 'gujin', explanation: '古义：离开；今义：到某地。' },
          { keyword: '尝射于家圃', category: 'teshuJushi', explanation: '倒装句：状语后置，正常语序应为“尝于家圃射”。' }
        ]
      },
      {
        id: 'myw-2',
        original: '见其发矢十中八九，但微颔之。',
        translation: '卖油翁看到他射出的箭十支能中八九支，只是对他微微点头赞许。'
      },
      {
        id: 'myw-3',
        original: '康肃问曰：“汝亦知射乎？吾射不亦精乎？”翁曰：“无他，但手熟尔。”',
        translation: '陈尧咨问道：“你也懂得射箭吗？我射箭的技艺难道不精湛吗？”老翁说：“没有别的奥妙，只是手法纯熟罢了。”',
        annotations: [
          { keyword: '射', category: 'yiciDuoyi', explanation: '射箭技艺，名词。' },
          { keyword: '尔', category: 'yiciDuoyi', explanation: '同“耳”，罢了。' },
          { keyword: '但……尔', category: 'gudingJiegou', explanation: '固定语气，相当于“只是……罢了”。' }
        ]
      },
      {
        id: 'myw-4',
        original: '康肃忿然曰：“尔安敢轻吾射！”翁曰：“以我酌油知之。”',
        translation: '陈尧咨气愤地说：“你怎么敢轻视我射箭的本领！”老翁说：“凭我倒油的经验就可以知道这个道理。”',
        annotations: [
          { keyword: '轻', category: 'cileiHuoyong', explanation: '形容词用作动词，轻视。' },
          { keyword: '以', category: 'yiciDuoyi', explanation: '介词，凭。' }
        ]
      },
      {
        id: 'myw-5',
        original: '乃取一葫芦置于地，以钱覆其口，徐以杓酌油沥之，自钱孔入，而钱不湿。',
        translation: '于是取出一个葫芦放在地上，用一枚铜钱盖在葫芦口上，慢慢地用油勺舀油注入葫芦，油从铜钱中央的方孔注入，而铜钱却没有沾湿一点油。',
        annotations: [
          { keyword: '以钱覆其口', category: 'teshuJushi', explanation: '省略句：省略主语“卖油翁”。' },
          { keyword: '而', category: 'wenyanXuci', explanation: '连词，表转折，可是。' }
        ]
      },
      {
        id: 'myw-6',
        original: '因曰：“我亦无他，惟手熟尔。”康肃笑而遣之。',
        translation: '接着老翁说：“我也没什么别的高深技巧，只是手熟罢了。”陈尧咨笑着打发老翁走了。',
        annotations: [
          { keyword: '而', category: 'wenyanXuci', explanation: '连词，表修饰。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '代词，代指卖油翁。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'tj-9-1',
          char: '尔',
          originalChar: '耳',
          meaning: '罢了',
          sentence: '但手熟尔'
        },
        {
          id: 'tj-9-2',
          char: '杓',
          originalChar: '勺',
          meaning: '勺子',
          sentence: '徐以杓酌油沥之'
        }
      ],
      gujin: [
        {
          id: 'gj-9-1',
          word: '尝',
          ancientMeaning: '曾经',
          modernMeaning: '品尝、尝试',
          sentence: '尝射于家圃'
        },
        {
          id: 'gj-9-2',
          word: '去',
          ancientMeaning: '离开',
          modernMeaning: '到某地去',
          sentence: '睨之久而不去'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-9-1',
          word: '射',
          meanings: [
            { meaning: '射箭，动词', sentence: '尝射于家圃', isCurrentArticle: true },
            { meaning: '射箭的技艺，名词', sentence: '吾射不亦精乎 / 轻吾射', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-9-2',
          word: '尔',
          meanings: [
            { meaning: '你，代词', sentence: '尔安敢轻吾射', isCurrentArticle: true },
            { meaning: '同“耳”，罢了', sentence: '但手熟尔 / 惟手熟尔', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-9-3',
          word: '以',
          meanings: [
            { meaning: '介词，凭借', sentence: '公亦以此自矜', isCurrentArticle: true },
            { meaning: '介词，凭', sentence: '以我酌油知之', isCurrentArticle: true },
            { meaning: '介词，用', sentence: '以钱覆其口', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-9-1',
          word: '轻',
          type: '形容词用作动词',
          usageMeaning: '轻视、看轻',
          sentence: '尔安敢轻吾射'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-9-1',
          word: '而',
          functions: [
            { role: '连词，表转折', meaning: '可是、却', sentence: '自钱孔入，而钱不湿' },
            { role: '连词，表修饰', meaning: '连接状语与中心语', sentence: '康肃笑而遣之' }
          ]
        },
        {
          id: 'wx-9-2',
          word: '之',
          functions: [
            { role: '代词', meaning: '代指这个熟能生巧的道理', sentence: '以我酌油知之' },
            { role: '代词', meaning: '代指卖油翁', sentence: '康肃笑而遣之' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-9-s1',
          type: '倒装句',
          subType: '状语后置',
          sentence: '尝射于家圃',
          translation: '曾经在家里的菜园子里射箭。',
          analysis: '介宾短语“于家圃”后置，正常语序应为“尝于家圃射”。'
        },
        {
          id: 'tj-9-s2',
          type: '省略句',
          sentence: '以钱覆其口',
          translation: '用一枚铜钱盖在它的口上。',
          analysis: '省略主语“卖油翁”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-9-g1',
          structure: '但……尔',
          sentence: '但手熟尔 / 惟手熟尔',
          meaning: '表示固定语气，相当于“只是……罢了”。'
        }
      ],
      shengciZhuyin: [
        { id: 'myw-zy-1', word: '自矜', pinyin: 'jīn' },
        { id: 'myw-zy-2', word: '家圃', pinyin: 'pǔ' },
        { id: 'myw-zy-3', word: '睨之', pinyin: 'nì' },
        { id: 'myw-zy-4', word: '微颔', pinyin: 'hàn' },
        { id: 'myw-zy-5', word: '手熟尔', pinyin: 'ěr' },
        { id: 'myw-zy-6', word: '忿然', pinyin: 'fèn' },
        { id: 'myw-zy-7', word: '酌油', pinyin: 'zhuó' },
        { id: 'myw-zy-8', word: '沥之', pinyin: 'lì' }
      ]
    }
  },
  {
    id: 'g7-v2-04',
    title: '陋室铭',
    author: '刘禹锡',
    dynasty: '唐代',
    grade: 'grade7',
    volume: 'vol2',
    genre: '抒怀言志',
    intro: '《陋室铭》是唐代文学家刘禹锡所作的一篇托物言志的名篇。作者通过对简陋居室环境的描绘以及对高洁交往、雅趣生活的叙写，表达了不慕荣利、安贫乐道的高尚情操和孤傲不羁的人格魅力。',
    paragraphs: [
      '山不在高，有仙则名。水不在深，有龙则灵。斯是陋室，惟吾德馨。',
      '苔痕上阶绿，草色入帘青。谈笑有鸿儒，往来无白丁。可以调素琴，阅金经。无丝竹之乱耳，无案牍之劳形。南阳诸葛庐，西蜀子云亭。孔子云：何陋之有？'
    ],
    sentencePairs: [
      {
        id: 'lsm-1',
        original: '山不在高，有仙则名。水不在深，有龙则灵。',
        translation: '山不一定要高，有了仙人居住就有了名声。水不一定要深，有了龙潜伏就显出了灵气。',
        annotations: [
          { keyword: '名', category: 'cileiHuoyong', explanation: '名词用作动词，出名。' },
          { keyword: '灵', category: 'cileiHuoyong', explanation: '名词用作动词，显出灵气。' }
        ]
      },
      {
        id: 'lsm-2',
        original: '斯是陋室，惟吾德馨。',
        translation: '这是一间简陋的屋子，只是因为我的品德高尚馨香（就不感到简陋了）。',
        annotations: [
          { keyword: '斯', category: 'wenyanXuci', explanation: '代词，这。' },
          { keyword: '馨', category: 'cileiHuoyong', explanation: '名词用作动词，散发香气，这里指品德高尚。' },
          { keyword: '斯是陋室', category: 'teshuJushi', explanation: '判断句：“是”表判断。' }
        ]
      },
      {
        id: 'lsm-3',
        original: '苔痕上阶绿，草色入帘青。谈笑有鸿儒，往来无白丁。',
        translation: '碧绿的苔痕漫上台阶，青翠的草色映入竹帘。平日里谈笑的都是博学多识的大儒，来来往往的没有粗鄙无学识之人。',
        annotations: [
          { keyword: '鸿儒', category: 'gujin', explanation: '古义：大博学的人；今义：鸿鹄之志的学者。' },
          { keyword: '白丁', category: 'gujin', explanation: '古义：平民，没有功名的人；今义：文盲。' }
        ]
      },
      {
        id: 'lsm-4',
        original: '可以调素琴，阅金经。无丝竹之乱耳，无案牍之劳形。',
        translation: '可以弹奏不加雕饰的素琴，阅读珍贵的佛经。没有嘈杂的世俗管弦乐曲扰乱耳朵，没有官府繁冗的公文奏章劳累身体。',
        annotations: [
          { keyword: '丝竹', category: 'gujin', explanation: '古义：琴瑟、箫管等乐器，借指音乐；今义：丝线和竹子。' },
          { keyword: '劳形', category: 'gujin', explanation: '古义：使身体劳累；今义：劳动身形。' },
          { keyword: '乱 / 劳', category: 'cileiHuoyong', explanation: '使动用法：使……扰乱；使……劳累。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '助词，用于主谓之间，取消句子独立性。' }
        ]
      },
      {
        id: 'lsm-5',
        original: '南阳诸葛庐，西蜀子云亭。孔子云：何陋之有？',
        translation: '南阳有诸葛亮的草庐，西蜀有杨子云的玄亭。孔子说：有什么简陋的呢？',
        annotations: [
          { keyword: '何陋之有', category: 'teshuJushi', explanation: '倒装句：宾语前置，应为“有何陋”。' },
          { keyword: '何……之有', category: 'gudingJiegou', explanation: '固定结构，表反问，“有什么……呢？”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [],
      gujin: [
        {
          id: 'gj-10-1',
          word: '鸿儒',
          ancientMeaning: '博学多才的大儒',
          modernMeaning: '学者',
          sentence: '谈笑有鸿儒'
        },
        {
          id: 'gj-10-2',
          word: '白丁',
          ancientMeaning: '平民，这里指没有学问功名的人',
          modernMeaning: '目不识丁的人、文盲',
          sentence: '往来无白丁'
        },
        {
          id: 'gj-10-3',
          word: '丝竹',
          ancientMeaning: '琴瑟、箫管等乐器，借代嘈杂的世俗音乐',
          modernMeaning: '丝线和竹子',
          sentence: '无丝竹之乱耳'
        },
        {
          id: 'gj-10-4',
          word: '劳形',
          ancientMeaning: '使身体劳累',
          modernMeaning: '劳顿身形',
          sentence: '无案牍之劳形'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-10-1',
          word: '名',
          meanings: [
            { meaning: '著名、出名，动词', sentence: '有仙则名', isCurrentArticle: true },
            { meaning: '说出，动词', sentence: '不能名其一处也（《口技》）' }
          ]
        },
        {
          id: 'yd-10-2',
          word: '灵',
          meanings: [
            { meaning: '显出灵气、灵验，动词', sentence: '有龙则灵', isCurrentArticle: true },
            { meaning: '灵敏、灵异', sentence: '身手敏灵' }
          ]
        },
        {
          id: 'yd-10-3',
          word: '之',
          meanings: [
            { meaning: '助词，主谓之间取消句子独立性', sentence: '无丝竹之乱耳', isCurrentArticle: true },
            { meaning: '助词，宾语前置的标志', sentence: '何陋之有', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-10-1',
          word: '名',
          type: '名词用作动词',
          usageMeaning: '出名、有名声',
          sentence: '有仙则名'
        },
        {
          id: 'ch-10-2',
          word: '灵',
          type: '名词用作动词',
          usageMeaning: '显出灵气、神灵',
          sentence: '有龙则灵'
        },
        {
          id: 'ch-10-3',
          word: '馨',
          type: '名词用作动词',
          usageMeaning: '散发香气，这里指品德高尚',
          sentence: '惟吾德馨'
        },
        {
          id: 'ch-10-4',
          word: '乱',
          type: '使动用法',
          usageMeaning: '使……扰乱',
          sentence: '无丝竹之乱耳'
        },
        {
          id: 'ch-10-5',
          word: '劳',
          type: '使动用法',
          usageMeaning: '使……劳累',
          sentence: '无案牍之劳形'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-10-1',
          word: '之',
          functions: [
            { role: '结构助词', meaning: '用于主谓之间，取消句子独立性', sentence: '无丝竹之乱耳 / 无案牍之劳形' },
            { role: '宾语前置标志', meaning: '标志倒装，无实义', sentence: '何陋之有' }
          ]
        },
        {
          id: 'wx-10-2',
          word: '斯',
          functions: [
            { role: '指示代词', meaning: '这，这里', sentence: '斯是陋室' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-10-s1',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '何陋之有',
          translation: '有什么简陋的呢？',
          analysis: '“之”为宾语前置的标志，正常语序应为“有何陋”。'
        },
        {
          id: 'tj-10-s2',
          type: '判断句',
          sentence: '斯是陋室',
          translation: '这是简陋的屋子。',
          analysis: '“是”充当判断动词表肯定判断。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-10-g1',
          structure: '何……之有',
          sentence: '何陋之有',
          meaning: '表示反问，“有什么……呢？”。'
        }
      ],
      shengciZhuyin: [
        { id: 'lsm-zy-1', word: '德馨', pinyin: 'xīn' },
        { id: 'lsm-zy-2', word: '苔痕', pinyin: 'tái' },
        { id: 'lsm-zy-3', word: '鸿儒', pinyin: 'hóng rú' },
        { id: 'lsm-zy-4', word: '白丁', pinyin: 'bái dīng' },
        { id: 'lsm-zy-5', word: '调素琴', pinyin: 'tiáo sù qín' },
        { id: 'lsm-zy-6', word: '金经', pinyin: 'jīng' },
        { id: 'lsm-zy-7', word: '案牍', pinyin: 'dú' },
        { id: 'lsm-zy-8', word: '劳形', pinyin: 'xíng' },
        { id: 'lsm-zy-9', word: '诸葛庐', pinyin: 'lú' },
        { id: 'lsm-zy-10', word: '子云亭', pinyin: 'tíng' },
        { id: 'lsm-zy-11', word: '何陋之有', pinyin: 'lòu' }
      ]
    }
  },
  {
    id: 'g7-v2-05',
    title: '爱莲说',
    author: '周敦颐',
    dynasty: '北宋',
    grade: 'grade7',
    volume: 'vol2',
    genre: '抒怀言志',
    intro: '《爱莲说》是北宋理学家周敦颐的托物言志散文名篇。作者以“菊之隐逸”、“牡丹之富贵”作为衬托，浓墨重彩地赞美了莲花“出淤泥而不染，濯清涟而不妖”的高尚气节与君子品格，借花言志，表达了洁身自好、不随波逐流的生活志趣。',
    paragraphs: [
      '水陆草木之花，可爱者甚蕃。晋陶渊明独爱菊。自李唐来，世人甚爱牡丹。予独爱莲之出淤泥而不染，濯清涟而不妖，中通外直，不蔓不枝，香远益清，亭亭净植，可远观而不可亵玩焉。',
      '予谓菊，花之隐逸者也；牡丹，花之富贵者也；莲，花之君子者也。噫！菊之爱，陶后鲜有闻。莲之爱，同予者何人？牡丹之爱，宜乎众矣！'
    ],
    sentencePairs: [
      {
        id: 'als-1',
        original: '水陆草木之花，可爱者甚蕃。晋陶渊明独爱菊。自李唐来，世人甚爱牡丹。',
        translation: '水上、陆地上各种草木的花，值得喜爱的非常多。东晋陶渊明唯独喜爱菊花。从唐朝以来，世上的人十分喜爱牡丹。',
        annotations: [
          { keyword: '之', category: 'wenyanXuci', explanation: '助词，的。' }
        ]
      },
      {
        id: 'als-2',
        original: '予独爱莲之出淤泥而不染，濯清涟而不妖，中通外直，不蔓不枝，香远益清，亭亭净植，可远观而不可亵玩焉。',
        translation: '我唯独喜爱莲花从积存的淤泥中长出却不被污染，经过清水的洗涤却不显得妖艳，茎内贯通外表挺直，不横生藤蔓也不旁生枝节，香气远播更加清芬，笔直洁净地立在水里，只可以在远处观赏却不能贴近玩弄。',
        annotations: [
          { keyword: '之', category: 'wenyanXuci', explanation: '助词，用于主谓之间取消句子独立性。' },
          { keyword: '不蔓不枝', category: 'cileiHuoyong', explanation: '蔓：名词用作动词，生藤蔓；枝：名词用作动词，长枝节。' },
          { keyword: '香远益清', category: 'cileiHuoyong', explanation: '远：形容词用作动词，远播、传得很远。' },
          { keyword: '焉', category: 'wenyanXuci', explanation: '句末语气词。' }
        ]
      },
      {
        id: 'als-3',
        original: '予谓菊，花之隐逸者也；牡丹，花之富贵者也；莲，花之君子者也。',
        translation: '我认为菊花，是花中的隐士；牡丹，是花中的富贵者；莲花，是花中的君子。'
      },
      {
        id: 'als-4',
        original: '噫！菊之爱，陶后鲜有闻。莲之爱，同予者何人？牡丹之爱，宜乎众矣！',
        translation: '唉！对于菊花的喜爱，在陶渊明之后就很少听到了。对于莲花的喜爱，像我一样的还能有谁呢？对于牡丹的喜爱，人应当是很多了！',
        annotations: [
          { keyword: '鲜', category: 'gujin', explanation: '古义：少（xiǎn）；今义：新鲜、鲜艳（xiān）。' },
          { keyword: '宜', category: 'gujin', explanation: '古义：应当；今义：合适、适宜。' },
          { keyword: '莲之爱', category: 'teshuJushi', explanation: '倒装句：宾语前置，应为“爱莲”。' },
          { keyword: '宜乎……', category: 'gudingJiegou', explanation: '固定结构，意为“应当……”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [],
      gujin: [
        {
          id: 'gj-11-1',
          word: '鲜',
          ancientMeaning: '少（读 xiǎn）',
          modernMeaning: '新鲜、鲜艳（读 xiān）',
          sentence: '陶后鲜有闻'
        },
        {
          id: 'gj-11-2',
          word: '宜',
          ancientMeaning: '应当',
          modernMeaning: '合适、适宜',
          sentence: '宜乎众矣'
        }
      ],
      yiciDuoyi: [
        {
          id: 'yd-11-1',
          word: '远',
          meanings: [
            { meaning: '远播，动词', sentence: '香远益清', isCurrentArticle: true },
            { meaning: '空间距离遥远', sentence: '有朋自远方来（《论语》）' }
          ]
        },
        {
          id: 'yd-11-2',
          word: '清',
          meanings: [
            { meaning: '清香，形容词', sentence: '香远益清', isCurrentArticle: true },
            { meaning: '清澈，形容词', sentence: '濯清涟而不妖', isCurrentArticle: true }
          ]
        },
        {
          id: 'yd-11-3',
          word: '之',
          meanings: [
            { meaning: '助词，的', sentence: '水陆草木之花', isCurrentArticle: true },
            { meaning: '主谓之间取消句子独立性', sentence: '予独爱莲之出淤泥而不染', isCurrentArticle: true },
            { meaning: '宾语前置的标志', sentence: '菊之爱 / 莲之爱 / 牡丹之爱', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'ch-11-1',
          word: '蔓 / 枝',
          type: '名词用作动词',
          usageMeaning: '蔓：生藤蔓；枝：长枝节',
          sentence: '不蔓不枝'
        },
        {
          id: 'ch-11-2',
          word: '远',
          type: '形容词用作动词',
          usageMeaning: '远播、传得很远',
          sentence: '香远益清'
        }
      ],
      wenyanXuci: [
        {
          id: 'wx-11-1',
          word: '之',
          functions: [
            { role: '助词', meaning: '用于主谓之间取消句子独立性', sentence: '予独爱莲之出淤泥而不染' },
            { role: '助词', meaning: '宾语前置标志', sentence: '菊之爱、莲之爱、牡丹之爱' }
          ]
        },
        {
          id: 'wx-11-2',
          word: '焉',
          functions: [
            { role: '句末语气词', meaning: '相当于“啊”或无实义', sentence: '可远观而不可亵玩焉' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'tj-11-s1',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '莲之爱，同予者何人',
          translation: '喜爱莲花的人，像我一样的能有谁呢？',
          analysis: '“之”为宾语前置的标志，正常语序应为“爱莲”。'
        },
        {
          id: 'tj-11-s2',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '菊之爱，陶后鲜有闻',
          translation: '喜爱菊花的人，陶渊明之后就很少听到了。',
          analysis: '正常语序应为“爱菊，陶后鲜有闻”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'gj-11-g1',
          structure: '宜乎……',
          sentence: '宜乎众矣',
          meaning: '意为“应当……”。'
        }
      ],
      shengciZhuyin: [
        { id: 'als-zy-1', word: '甚蕃', pinyin: 'fán' },
        { id: 'als-zy-2', word: '淤泥', pinyin: 'yū' },
        { id: 'als-zy-3', word: '濯清涟', pinyin: 'zhuó lián' },
        { id: 'als-zy-4', word: '不蔓不枝', pinyin: 'màn zhī' },
        { id: 'als-zy-5', word: '香远益清', pinyin: 'yì' },
        { id: 'als-zy-6', word: '亭亭净植', pinyin: 'tíng' },
        { id: 'als-zy-7', word: '亵玩', pinyin: 'xiè' },
        { id: 'als-zy-8', word: '隐逸', pinyin: 'yì' },
        { id: 'als-zy-9', word: '噫', pinyin: 'yī' },
        { id: 'als-zy-10', word: '同予者何人', pinyin: 'yú' }
      ]
    }
  },
  {
    id: 'g7-v2-06',
    title: '河中石兽',
    author: '纪昀',
    dynasty: '清代',
    grade: 'grade7',
    volume: 'vol2',
    genre: '哲理寓言',
    intro: '清代学者纪昀《阅微草堂笔记》中的经典文言短篇。记叙了寻找落入河中的两尊石兽的过程，借寺僧、讲学家和老河兵三种不同寻找方法的对比，揭示了“天下之事，但知其一，不知其二者多矣，不可据理臆断”的深刻哲理。',
    paragraphs: [
      '沧州南一寺临河干，山门圮于河，二石兽并沉焉。阅十余岁，僧募金重修，求二石兽于水中，竟不可得，以为顺流下矣。棹数小舟，曳铁钯，寻十余里无迹。',
      '一讲学家设帐寺中，闻之笑曰：“尔辈不能究物理。是非木杮，岂能为暴涨携之去？乃石性坚重，沙性松浮，湮于沙上，渐沉渐深耳。沿河求之，不亦颠乎？”众服为确论。',
      '一老河兵闻之，又笑曰：“为凡落鼻之物，水冲其前，波撼其后，必成坎穴。渐激渐深，至石之半，石必倒掷坎穴中。如是再啮，石又再转。转转不已，遂反溯流逆上矣。求之下流，固颠；求之地中，不更颠乎？”如其言，果得于数里外。然则天下之事，但知其一，不知其二者多矣，可据理臆断欤？'
    ],
    sentencePairs: [
      {
        id: 'hzss-1',
        original: '沧州南一寺临河干，山门圮于河，二石兽并沉焉。阅十余岁，僧募金重修，求二石兽于水中，竟不可得，以为顺流下矣。',
        translation: '沧州南部有一座寺庙靠近河岸，寺院的大门倒塌在河里，门前的两只石兽一起沉没在河中。过了十多年，僧人们募集资金重新修缮寺庙，在河水中寻找两只石兽，终究没有找到，以为石兽顺流而下了。',
        annotations: [
          { keyword: '临', category: 'gujin', explanation: '古义：靠近；今义：到达。' },
          { keyword: '阅', category: 'gujin', explanation: '古义：经过、经历；今义：阅读。' },
          { keyword: '岁', category: 'gujin', explanation: '古义：年；今义：年龄。' },
          { keyword: '求二石兽于水中', category: 'teshuJushi', explanation: '倒装句：状语后置，正常语序为“于水中求二石兽”。' }
        ]
      },
      {
        id: 'hzss-2',
        original: '棹数小舟，曳铁钯，寻十余里无迹。',
        translation: '划着几只小船，拖着铁耙，向下游寻找了十多里，没有一点踪迹。',
        annotations: [
          { keyword: '棹', category: 'cileiHuoyong', explanation: '名词作动词，划船。' }
        ]
      },
      {
        id: 'hzss-3',
        original: '一讲学家设帐寺中，闻之笑曰：“尔辈不能究物理。是非木杮，岂能为暴涨携之去？乃石性坚重，沙性松浮，湮于沙上，渐沉渐深耳。沿河求之，不亦颠乎？”众服为确论。',
        translation: '一位讲学家在寺庙里教书，听说了这件事笑着说：“你们这些人不能探究事物的客观事理。这又不是木片，怎么能被暴涨的河水带走呢？这是因为石头的性质坚硬沉重，沙子的性质松软浮滑，石兽埋没在沙里，越沉越深罢了。顺着河流寻找石兽，不是太荒唐了吗？”大家信服地认为这是正确的结论。',
        annotations: [
          { keyword: '耳', category: 'gujin', explanation: '古义：罢了；今义：耳朵。' },
          { keyword: '颠', category: 'tongjia', explanation: '同“癫”，疯狂、荒唐。' },
          { keyword: '物理', category: 'gujin', explanation: '古义：事物的客观事理；今义：物理学。' },
          { keyword: '岂能为暴涨携之去', category: 'teshuJushi', explanation: '被动句：“为”表被动。' }
        ]
      },
      {
        id: 'hzss-4',
        original: '一老河兵闻之，又笑曰：“为凡落鼻之物，水冲其前，波撼其后，必成坎穴。渐激渐深，至石之半，石必倒掷坎穴中。如是再啮，石又再转。转转不已，遂反溯流逆上矣。求之下流，固颠；求之地中，不更颠乎？”',
        translation: '一位巡河的老水手听说了这番议论，又笑着说：“凡是落入水中的重物，河水冲刷它的前面，波浪摇晃它的后面，石头下面必定冲成坑洞。越冲越深，冲到石头的一半，石头必定跌倒在坑洞里。像这样再次冲刷，石头又再次翻滚。翻滚不停，于是反而逆流而上了。到下游寻找石兽，固然荒唐；在原地泥沙深处寻找，不是更荒唐吗？”',
        annotations: [
          { keyword: '如是', category: 'gudingJiegou', explanation: '固定短语，像这样。' },
          { keyword: '啮', category: 'gujin', explanation: '古义：侵蚀、冲刷；今义：咬。' },
          { keyword: '溯流', category: 'gujin', explanation: '逆流而上。' }
        ]
      },
      {
        id: 'hzss-5',
        original: '如其言，果得于数里外。然则天下之事，但知其一，不知其二者多矣，可据理臆断欤？',
        translation: '按照老河兵说的方法去找，果然在几里外的上游找到了石兽。既然这样，那么天下的事情，只知其一、不知其二的情况太多了，难道可以单凭常理主观武断吗？',
        annotations: [
          { keyword: '然则', category: 'gudingJiegou', explanation: '固定结构，既然这样，那么。' },
          { keyword: '但', category: 'gujin', explanation: '古义：只、仅仅；今义：转折连词。' },
          { keyword: '臆断', category: 'gujin', explanation: '主观武断。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'hzss-tj-1', char: '颠', originalChar: '癫', meaning: '疯癫、荒唐', sentence: '沿河求之，不亦颠乎' }
      ],
      gujin: [
        { id: 'hzss-gj-1', word: '阅', ancientMeaning: '经过、经历', modernMeaning: '看、阅读', sentence: '阅十余岁' },
        { id: 'hzss-gj-2', word: '物理', ancientMeaning: '事物的规律、客观事理', modernMeaning: '一门自然科学学科', sentence: '尔辈不能究物理' },
        { id: 'hzss-gj-3', word: '是', ancientMeaning: '代词，这', modernMeaning: '判断动词', sentence: '是非木杮' },
        { id: 'hzss-gj-4', word: '但', ancientMeaning: '只，仅仅', modernMeaning: '转折连词，但是', sentence: '但知其一' },
        { id: 'hzss-gj-5', word: '耳', ancientMeaning: '罢了，语气助词', modernMeaning: '耳朵', sentence: '渐沉渐深耳' }
      ],
      yiciDuoyi: [
        {
          id: 'hzss-yc-1',
          word: '之',
          meanings: [
            { meaning: '代词，代这件事', sentence: '闻之笑曰', isCurrentArticle: true },
            { meaning: '代词，代石兽', sentence: '岂能为暴涨携之去', isCurrentArticle: true },
            { meaning: '助词，的', sentence: '天下之事', isCurrentArticle: true }
          ]
        },
        {
          id: 'hzss-yc-2',
          word: '临',
          meanings: [
            { meaning: '靠近', sentence: '临河干', isCurrentArticle: true },
            { meaning: '面对', sentence: '执策而临之（《马说》）' }
          ]
        },
        {
          id: 'hzss-yc-3',
          word: '如',
          meanings: [
            { meaning: '按照', sentence: '如其言', isCurrentArticle: true },
            { meaning: '像', sentence: '如是再啮', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'hzss-ch-1', word: '棹', type: '名词作动词', usageMeaning: '划船', sentence: '棹数小舟' },
        { id: 'hzss-ch-2', word: '暴涨', type: '动词作名词', usageMeaning: '暴涨的河水', sentence: '岂能为暴涨携之去' }
      ],
      wenyanXuci: [
        {
          id: 'hzss-xc-1',
          word: '于',
          functions: [
            { role: '介词', meaning: '在', sentence: '山门圮于河 / 求二石兽于水中' },
            { role: '介词', meaning: '到', sentence: '果得于数里外' }
          ]
        },
        {
          id: 'hzss-xc-2',
          word: '为',
          functions: [
            { role: '介词', meaning: '被，表被动', sentence: '岂能为暴涨携之去' },
            { role: '动词', meaning: '作为，认为是', sentence: '众服为确论' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'hzss-ts-1',
          type: '被动句',
          sentence: '岂能为暴涨携之去',
          translation: '怎么能被暴涨的河水带走呢？',
          analysis: '“为”引出施事者，表被动。'
        },
        {
          id: 'hzss-ts-2',
          type: '倒装句',
          subType: '状语后置',
          sentence: '求二石兽于水中 / 果得于数里外',
          translation: '在水中寻找两只石兽；果然在几里之外找到了石兽。',
          analysis: '介宾短语“于水中”、“于数里外”后置作状语。'
        },
        {
          id: 'hzss-ts-3',
          type: '省略句',
          sentence: '一讲学家设帐（于）寺中',
          translation: '一位讲学家在寺庙里设帐教书。',
          analysis: '省略介词“于”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'hzss-gd-1',
          structure: '然则',
          sentence: '然则天下之事',
          meaning: '既然这样，那么。'
        },
        {
          id: 'hzss-gd-2',
          structure: '如是',
          sentence: '如是再啮',
          meaning: '像这样。'
        }
      ],
      shengciZhuyin: [
        { id: 'hzss-zy-1', word: '山门圮于河', pinyin: 'pǐ' },
        { id: 'hzss-zy-2', word: '棹数小舟', pinyin: 'zhào' },
        { id: 'hzss-zy-3', word: '曳铁钯', pinyin: 'yè' },
        { id: 'hzss-zy-4', word: '铁钯', pinyin: 'pá' },
        { id: 'hzss-zy-5', word: '木杮', pinyin: 'fèi' },
        { id: 'hzss-zy-6', word: '湮于沙上', pinyin: 'yān' },
        { id: 'hzss-zy-7', word: '啮', pinyin: 'niè' },
        { id: 'hzss-zy-8', word: '坎穴', pinyin: 'kǎn' },
        { id: 'hzss-zy-9', word: '溯流', pinyin: 'sù' },
        { id: 'hzss-zy-10', word: '臆断', pinyin: 'yì' }
      ]
    }
  },
  {
    id: 'g7-v2-07',
    title: '活板',
    author: '沈括',
    dynasty: '北宋',
    grade: 'grade7',
    volume: 'vol2',
    genre: '文言笔记',
    intro: '《活板》选自北宋科学家沈括的笔记体巨著《梦溪笔谈》。文章详细记叙了北宋布衣毕昇发明的泥活字印刷术的制作过程、排版方法及印刷功效，突出展现了活版印刷“活”的特征和我国古代劳动人民的卓越智慧。',
    paragraphs: [
      '板印书籍，唐人尚未盛为之。自冯瀛王始印五经，已后典籍皆为板本。',
      '庆历中，有布衣毕昇，又为活板。其法：用胶泥刻字，薄如钱唇，每字为一印，火烧令坚。先设一铁板，其上以松脂、蜡和纸灰之类冒之。欲印，则以一铁范置铁板上，乃密布字印，满铁范为一板，持就火炀之；药稍镕，则以一平板按其面，则字平如砥。若止印三二本，未为简易；若印数十百千本，则极为神速。常作二铁板，一板印刷，一板已自布字，此印者才毕，则第二板已具，更互用之，瞬息可就。每一字皆有数印，如“之”“也”等字，每字有二十余印，以备一板内有重复者。不用，则以纸帖之，每韵为一帖，木格贮之。有奇字素无备者，旋刻之，以草火烧，瞬息可成。不以木为之者，木理有疏密，沾水则高下不平，兼与药相粘，不可取；不若燔土，用讫再火令药镕，以手拂之，其印自落，殊不沾污。',
      '昇死，其印为予群从所得，至今宝藏。'
    ],
    sentencePairs: [
      {
        id: 'hb-1',
        original: '板印书籍，唐人尚未盛为之。自冯瀛王始印五经，已后典籍皆为板本。',
        translation: '用雕版印刷书籍，唐朝人还没有大规模地做这件事。自从冯瀛王开始用雕版印刷儒家五经，以后的经典书籍就都是雕版印本了。',
        annotations: [
          { keyword: '已', category: 'tongjia', explanation: '同“以”，以后。' }
        ]
      },
      {
        id: 'hb-2',
        original: '庆历中，有布衣毕昇，又为活板。其法：用胶泥刻字，薄如钱唇，每字为一印，火烧令坚。',
        translation: '庆历年间，有个平民叫毕昇，又发明了活字版。他的方法是：用胶泥刻制字模，薄得像铜钱的边缘，每个字刻成一个印模，用火烧烤使它坚硬。',
        annotations: [
          { keyword: '板', category: 'tongjia', explanation: '同“版”，印刷版。' },
          { keyword: '火', category: 'cileiHuoyong', explanation: '名词作状语，用火。' }
        ]
      },
      {
        id: 'hb-3',
        original: '先设一铁板，其上以松脂、蜡和纸灰之类冒之。',
        translation: '先设置一块铁板，在上面用松脂、蜡混合纸灰之类的东西覆盖它。',
        annotations: [
          { keyword: '冒', category: 'yiciDuoyi', explanation: '覆盖。' }
        ]
      },
      {
        id: 'hb-4',
        original: '持就火炀之；药稍镕，则以一平板按其面，则字平如砥。',
        translation: '拿着铁板靠近火边烘烤；药物稍微熔化，就用一块平板压在字模上面，那么所有字模就平整得像磨刀石一样。',
        annotations: [
          { keyword: '就', category: 'yiciDuoyi', explanation: '靠近。' },
          { keyword: '炀', category: 'shengciZhuyin', explanation: 'yáng，烘烤。' },
          { keyword: '镕', category: 'tongjia', explanation: '同“熔”，熔化。' }
        ]
      },
      {
        id: 'hb-5',
        original: '此印者才毕，则第二板已具，更互用之，瞬息可就。',
        translation: '这一板刚刚印完，第二板已经准备好了，交替轮流使用，转眼之间就可以完成。',
        annotations: [
          { keyword: '具', category: 'yiciDuoyi', explanation: '准备（好了）。' },
          { keyword: '更互', category: 'gujin', explanation: '交替，轮流。' },
          { keyword: '就', category: 'yiciDuoyi', explanation: '完成。' }
        ]
      },
      {
        id: 'hb-6',
        original: '昇死，其印为予群从所得，至今宝藏。',
        translation: '毕昇死后，他的字印被我的堂兄弟和侄子们得到，直到现在还当作珍宝一样收藏着。',
        annotations: [
          { keyword: '为……所……', category: 'teshuJushi', explanation: '被动句，“被……得到”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'hb-tj-1', char: '板', originalChar: '版', meaning: '印刷版', sentence: '又为活板' },
        { id: 'hb-tj-2', char: '镕', originalChar: '熔', meaning: '熔化', sentence: '药稍镕' },
        { id: 'hb-tj-3', char: '已', originalChar: '以', meaning: '以后', sentence: '已后典籍皆为板本' },
        { id: 'hb-tj-4', char: '止', originalChar: '只', meaning: '只、仅仅', sentence: '若止印三二本' }
      ],
      gujin: [
        { id: 'hb-gj-1', word: '冒', ancientMeaning: '覆盖', modernMeaning: '冒出、冒充', sentence: '以松脂、蜡和纸灰之类冒之' },
        { id: 'hb-gj-2', word: '砥', ancientMeaning: '磨刀石', modernMeaning: '砥砺', sentence: '则字平如砥' }
      ],
      yiciDuoyi: [
        {
          id: 'hb-yc-1',
          word: '就',
          meanings: [
            { meaning: '靠近', sentence: '持就火炀之', isCurrentArticle: true },
            { meaning: '完成', sentence: '瞬息可就', isCurrentArticle: true }
          ]
        },
        {
          id: 'hb-yc-2',
          word: '为',
          meanings: [
            { meaning: '发明、制作', sentence: '又为活板', isCurrentArticle: true },
            { meaning: '是', sentence: '每字为一印', isCurrentArticle: true },
            { meaning: '被', sentence: '其印为予群从所得', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'hb-cl-1', word: '板', type: '名词作状语', usageMeaning: '用雕版', sentence: '板印书籍' },
        { id: 'hb-cl-2', word: '火', type: '名词作状语', usageMeaning: '用火', sentence: '火烧令坚 / 用讫再火令药镕' },
        { id: 'hb-cl-3', word: '木格', type: '名词作状语', usageMeaning: '用木格', sentence: '木格贮之' }
      ],
      wenyanXuci: [
        {
          id: 'hb-xc-1',
          word: '以',
          functions: [
            { role: '介词', meaning: '用', sentence: '以胶泥刻字 / 以纸帖之' },
            { role: '连词', meaning: '用来', sentence: '以备一板内有重复者' }
          ]
        },
        {
          id: 'hb-xc-2',
          word: '之',
          functions: [
            { role: '代词', meaning: '代活字印模', sentence: '持就火炀之' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'hb-ts-1', type: '被动句', sentence: '其印为予群从所得', translation: '他的字印被我的堂兄弟和侄辈们得到。', analysis: '“为……所……”表被动。' }
      ],
      gudingJiegou: [],
      shengciZhuyin: [
        { id: 'hb-zy-1', word: '毕昇', pinyin: 'shēng' },
        { id: 'hb-zy-2', word: '和纸灰', pinyin: 'huò' },
        { id: 'hb-zy-3', word: '持就火炀之', pinyin: 'yáng' },
        { id: 'hb-zy-4', word: '药稍镕', pinyin: 'róng' },
        { id: 'hb-zy-5', word: '平如砥', pinyin: 'dǐ' },
        { id: 'hb-zy-6', word: '木格贮之', pinyin: 'zhù' },
        { id: 'hb-zy-7', word: '燔土', pinyin: 'fán' },
        { id: 'hb-zy-8', word: '用讫', pinyin: 'qì' }
      ]
    }
  }
];
