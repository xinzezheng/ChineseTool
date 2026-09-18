import { Article } from '../types';

export const GRADE9_VOL2_ARTICLES: Article[] = [
  // 1. 《鱼我所欲也》《孟子》
  {
    id: 'g9-v2-01',
    title: '鱼我所欲也',
    author: '孟子及其弟子',
    dynasty: '先秦',
    grade: 'grade9',
    volume: 'vol2',
    genre: '儒家论说文',
    intro: '《鱼我所欲也》选自《孟子·告子上》。孟子以鱼与熊掌设喻，引出“生”与“义”不可得兼时的抉择，深刻阐述了“舍生而取义”的主张，赞扬了战胜生死诱惑、坚守人之本心的高尚气节。',
    paragraphs: [
      '鱼，我所欲也；熊掌，亦我所欲也。二者不可得兼，舍鱼而取熊掌者也。生，亦我所欲也；义，亦我所欲也。二者不可得兼，舍生而取义者也。生亦我所欲，所欲有甚于生者，故不为苟得也；死亦我所恶，所恶有甚于死者，故患有所不辟也。如使人之所欲莫甚于生，则凡可以得生者何不用也？使人之所恶莫甚于死，则凡可以辟患者何不为也？由是则生而有不用也，由是则可以辟患而有不为也。是故所欲有甚于生者，所恶有甚于死者。非独贤者有是心也，人皆有之，贤者能勿丧耳。',
      '一箪食，一豆羹，得之则生，弗得则死。呼尔而与之，行道之人弗受；蹴尔而与之，乞人不屑也。万钟则不辩礼义而受之，万钟于我何加焉！为宫室之美、妻妾之奉、所识穷乏者得我与？乡为身死而不受，今为宫室之美为之；乡为身死而不受，今为妻妾之奉为之；乡为身死而不受，今为所识穷乏者得我而为之：是亦不可以已乎？此之谓失其本心。'
    ],
    sentencePairs: [
      {
        id: 'ywsy-1',
        original: '鱼，我所欲也；熊掌，亦我所欲也。二者不可得兼，舍鱼而取熊掌者也。',
        translation: '鱼是我所想要的；熊掌也是我所想要的。如果这两种东西不能同时得到，那么我就舍弃鱼而选取熊掌。',
        annotations: [
          { keyword: '鱼，我所欲也', category: 'teshuJushi', explanation: '判断句，“……也”表判断。' },
          { keyword: '得', category: 'yiciDuoyi', explanation: '动词，能够、得到。' }
        ]
      },
      {
        id: 'ywsy-2',
        original: '生，亦我所欲也；义，亦我所欲也。二者不可得兼，舍生而取义者也。',
        translation: '生命是我所想要的；大义也是我所想要的。如果这两样东西不能同时得到，那么我就舍弃生命而选取大义。',
        annotations: [
          { keyword: '舍生而取义者也', category: 'teshuJushi', explanation: '判断句，“……者也”表判断。' }
        ]
      },
      {
        id: 'ywsy-3',
        original: '生亦我所欲，所欲有甚于生者，故不为苟得也；死亦我所恶，所恶有甚于死者，故患有所不辟也。',
        translation: '生命是我所喜爱的，但我所喜爱的还有胜过生命的，所以我不做苟且偷生的事；死亡是我所厌恶的，但我所厌恶的还有胜过死亡的，所以灾祸也有我不躲避的。',
        annotations: [
          { keyword: '辟', category: 'tongjia', explanation: '同“避”，躲避。' },
          { keyword: '于', category: 'yiciDuoyi', explanation: '介词，比。' },
          { keyword: '为', category: 'yiciDuoyi', explanation: '动词，做。' }
        ]
      },
      {
        id: 'ywsy-4',
        original: '一箪食，一豆羹，得之则生，弗得则死。呼尔而与之，行道之人弗受；蹴尔而与之，乞人不屑也。',
        translation: '一碗饭，一碗汤，得到它就能活下去，得不到它就会饿死。没有礼貌地吆喝着给人家吃，过路的饥民也不肯接受；踩踏过再给人家吃，乞丐也认为不值得接受。',
        annotations: [
          { keyword: '箪/羹', category: 'shengciZhuyin', explanation: 'dān gēng，箪食与豆羹。' },
          { keyword: '豆', category: 'gujin', explanation: '古义：古代盛食物的器具；今义：豆子。' },
          { keyword: '蹴', category: 'shengciZhuyin', explanation: 'cù，用脚踢或踩踏。' },
          { keyword: '屑', category: 'shengciZhuyin', explanation: 'xiè，不屑，认为不值得。' }
        ]
      },
      {
        id: 'ywsy-5',
        original: '万钟则不辩礼义而受之，万钟于我何加焉！为宫室之美、妻妾之奉、所识穷乏者得我与？',
        translation: '高官厚禄却不辨别是否合乎礼义就接受了，优厚的俸禄对我有什么益处呢！是为了住宅的华美、妻妾的侍奉，还是为了我所认识的贫困穷苦之人感激我呢？',
        annotations: [
          { keyword: '钟', category: 'gujin', explanation: '古义：古代量器；今义：计时器具。' },
          { keyword: '加', category: 'gujin', explanation: '古义：益处；今义：增加。' },
          { keyword: '辩', category: 'tongjia', explanation: '同“辨”，辨别。' },
          { keyword: '得我与', category: 'tongjia', explanation: '“得”同“德”，感激；“与”同“欤”，语气词。' },
          { keyword: '何加焉', category: 'gudingJiegou', explanation: '固定结构，表反问，“有什么……呢”。' }
        ]
      },
      {
        id: 'ywsy-6',
        original: '乡为身死而不受，今为所识穷乏者得我而为之：是亦不可以已乎？此之谓失其本心。',
        translation: '从前宁可送命也不肯接受施舍，现在为了所认识的贫穷朋友感激自己却接受了它：这种做法不也是可以停止了吗？这就叫做丧失了他的本性。',
        annotations: [
          { keyword: '乡', category: 'tongjia', explanation: 'xiàng，同“向”，原先，从前。' },
          { keyword: '是', category: 'gujin', explanation: '古义：这；今义：判断动词。' },
          { keyword: '为', category: 'yiciDuoyi', explanation: '介词，为了。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'ywsy-zy-1', word: '一箪食', pinyin: 'dān', note: '箪 dān：盛饭的圆形竹器' },
        { id: 'ywsy-zy-2', word: '一豆羹', pinyin: 'gēng', note: '羹 gēng：带汁的肉食或蔬菜' },
        { id: 'ywsy-zy-3', word: '蹴尔而与之', pinyin: 'cù', note: '蹴 cù：用脚踢' },
        { id: 'ywsy-zy-4', word: '不屑', pinyin: 'xiè', note: '屑 xiè：认为值得' },
        { id: 'ywsy-zy-5', word: '所识穷乏者得我与', pinyin: 'yú', note: '与 yú：通“欤”，语气词' },
        { id: 'ywsy-zy-6', word: '乡为身死而不受', pinyin: 'xiàng', note: '乡 xiàng：通“向”，先前' },
        { id: 'ywsy-zy-7', word: '万钟则不辩礼义而受之', pinyin: 'biàn', note: '辩 biàn：通“辨”，辨别' }
      ],
      tongjia: [
        { id: 'ywsy-tj-1', char: '辟', originalChar: '避', meaning: '躲避', sentence: '故患有所不辟也' },
        { id: 'ywsy-tj-2', char: '辩', originalChar: '辨', meaning: '辨别', sentence: '万钟则不辩礼义而受之' },
        { id: 'ywsy-tj-3', char: '得', originalChar: '德', meaning: '感激恩德（动词）', sentence: '所识穷乏者得我与' },
        { id: 'ywsy-tj-4', char: '与', originalChar: '欤', meaning: '疑问语气助词', sentence: '所识穷乏者得我与' },
        { id: 'ywsy-tj-5', char: '乡', originalChar: '向', meaning: '原先，从前', sentence: '乡为身死而不受' }
      ],
      gujin: [
        { id: 'ywsy-gj-1', word: '可以', ancientMeaning: '能够用来', modernMeaning: '能够，可以', sentence: '则凡可以辟患者何不为也' },
        { id: 'ywsy-gj-2', word: '是', ancientMeaning: '这（指示代词）', modernMeaning: '判断动词', sentence: '非独贤者有是心也' },
        { id: 'ywsy-gj-3', word: '豆', ancientMeaning: '古代盛肉食或汁菜的器具', modernMeaning: '豆类植物', sentence: '一豆羹' },
        { id: 'ywsy-gj-4', word: '钟', ancientMeaning: '古代的一种量器', modernMeaning: '计时器具', sentence: '万钟则不辩礼义而受之' },
        { id: 'ywsy-gj-5', word: '加', ancientMeaning: '益处', modernMeaning: '两个或多个东西合在一起', sentence: '万钟于我何加焉' }
      ],
      yiciDuoyi: [
        {
          id: 'ywsy-yc-1',
          word: '得',
          meanings: [
            { meaning: '能够', sentence: '二者不可得兼', isCurrentArticle: true },
            { meaning: '取得', sentence: '故不为苟得也', isCurrentArticle: true },
            { meaning: '同“德”，感激', sentence: '所识穷乏者得我与', isCurrentArticle: true }
          ]
        },
        {
          id: 'ywsy-yc-2',
          word: '于',
          meanings: [
            { meaning: '介词，比', sentence: '所欲有甚于生者', isCurrentArticle: true },
            { meaning: '介词，对于', sentence: '万钟于我何加焉', isCurrentArticle: true }
          ]
        },
        {
          id: 'ywsy-yc-3',
          word: '之',
          meanings: [
            { meaning: '助词，的', sentence: '如使人之所欲莫甚于生', isCurrentArticle: true },
            { meaning: '代词，它', sentence: '人皆有之', isCurrentArticle: true },
            { meaning: '助词，取消句子独立性', sentence: '此之谓失其本心', isCurrentArticle: true }
          ]
        },
        {
          id: 'ywsy-yc-4',
          word: '而',
          meanings: [
            { meaning: '表并列', sentence: '舍鱼而取熊掌者也', isCurrentArticle: true },
            { meaning: '表转折', sentence: '由是则生而有不用也', isCurrentArticle: true },
            { meaning: '表修饰', sentence: '呼尔而与之', isCurrentArticle: true }
          ]
        },
        {
          id: 'ywsy-yc-5',
          word: '为',
          meanings: [
            { meaning: '动词，做', sentence: '故不为苟得也', isCurrentArticle: true },
            { meaning: '介词，为了', sentence: '乡为身死而不受', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'ywsy-cl-1', word: '得', type: '名词作动词', usageMeaning: '感激恩德（同“德”）', sentence: '所识穷乏者得我与' },
        { id: 'ywsy-cl-2', word: '万钟', type: '名词作动词', usageMeaning: '接受万钟俸禄', sentence: '万钟于我何加焉' }
      ],
      wenyanXuci: [
        {
          id: 'ywsy-xc-1',
          word: '于',
          functions: [
            { role: '介词，比', meaning: '表比较', sentence: '所欲有甚于生者' },
            { role: '介词，对于', meaning: '表对象', sentence: '万钟于我何加焉' }
          ]
        },
        {
          id: 'ywsy-xc-2',
          word: '则',
          functions: [
            { role: '连词，那么', meaning: '顺承连接', sentence: '则凡可以辟患者何不为也' },
            { role: '连词，却', meaning: '轻微转折', sentence: '万钟则不辩礼义而受之' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'ywsy-js-1', type: '判断句', sentence: '鱼，我所欲也', translation: '鱼是我所想要的。（“……也”表判断）' },
        { id: 'ywsy-js-2', type: '判断句', sentence: '舍鱼而取熊掌者也', translation: '我就舍弃鱼而选取熊掌。（“……者也”表判断）' },
        { id: 'ywsy-js-3', type: '倒装句', subType: '状语后置', sentence: '所欲有甚于生者', translation: '所想要的还有胜过生命的。（正常语序为“所欲有于生甚者”）' },
        { id: 'ywsy-js-4', type: '省略句', sentence: '（人）亦我所欲也', translation: '（人）也是我所想要的。（省略主语）' }
      ],
      gudingJiegou: [
        { id: 'ywsy-gd-1', structure: '何……焉', meaning: '固定结构，表反问，可译为“有什么……呢”', sentence: '万钟于我何加焉' }
      ]
    }
  },

  // 2. 《唐雎不辱使命》《战国策》
  {
    id: 'g9-v2-02',
    title: '唐雎不辱使命',
    author: '刘向辑录',
    dynasty: '西汉',
    grade: 'grade9',
    volume: 'vol2',
    genre: '历史散文',
    intro: '《唐雎不辱使命》选自《战国策·魏策四》。记叙了强秦企图吞并弱小的安陵国，安陵国使臣唐雎临危受命出使秦国，面对秦王的恐吓与威逼，唐雎大义凛然，以布衣之怒廷斥秦王，最终挫败秦王阴谋、保全安陵国土的故事。',
    paragraphs: [
      '秦王使人谓安陵君曰：“寡人欲以五百里之地易安陵，安陵君其许寡人！”安陵君曰：“大王加惠，以大易小，甚善；虽然，受地于先王，愿终守之，弗敢易！”秦王不说。安陵君因使唐雎使于秦。',
      '秦王谓唐雎曰：“寡人以五百里之地易安陵，安陵君不听寡人，何也？且秦灭韩亡魏，而君以五十里之地存者，以君为长者，故不错意也。今吾以十倍之地，请广于君，而君逆寡人者，轻寡人与？”唐雎对曰：“否，非若是也。安陵君受地于先王而守之，虽千里不敢易也，岂直五百里哉？”',
      '秦王怫然怒，谓唐雎曰：“公亦尝闻天子之怒乎？”唐雎对曰：“臣未尝闻也。”秦王曰：“天子之怒，伏尸百万，流血千里。”唐雎曰：“大王尝闻布衣之怒乎？”秦王曰：“布衣之怒，亦免冠徒跣，以头抢地尔。”唐雎曰：“此庸夫之怒也，非士之怒也。夫专诸之刺王僚也，彗星袭月；聂政之刺韩傀也，白虹贯日；要离之刺庆忌也，仓鹰击于殿上。此三子者，皆布衣之士也，怀怒未发，休祲降于天，与臣而将四矣。若士必怒，伏尸二人，流血五步，天下缟素，今日是也。”挺剑而起。',
      '秦王色挠，长跪而谢之曰：“先生坐！何至于此！寡人谕矣：夫韩、魏灭亡，而安陵以五十里之地存者，徒以有先生也。”'
    ],
    sentencePairs: [
      {
        id: 'tj-1',
        original: '秦王使人谓安陵君曰：“寡人欲以五百里之地易安陵，安陵君其许寡人！”',
        translation: '秦王派人对安陵君说：“我想用方圆五百里的土地交换安陵，安陵君一定要答应我！”',
        annotations: [
          { keyword: '易', category: 'gujin', explanation: '古义：交换；今义：容易。' },
          { keyword: '使', category: 'yiciDuoyi', explanation: '动词，派遣。' }
        ]
      },
      {
        id: 'tj-2',
        original: '虽然，受地于先王，愿终守之，弗敢易！秦王不说。安陵君因使唐雎使于秦。',
        translation: '即使这样，我是从先王那里继承了这块封地，愿意始终守住它，不敢交换！秦王很不高兴。安陵君于是派遣唐雎出使到秦国。',
        annotations: [
          { keyword: '说', category: 'tongjia', explanation: '同“悦”，高兴。' },
          { keyword: '唐雎', category: 'shengciZhuyin', explanation: 'jū，人名。' },
          { keyword: '使于秦', category: 'yiciDuoyi', explanation: '前“使”为派遣，后“使”为出使。' }
        ]
      },
      {
        id: 'tj-3',
        original: '而君以五十里之地存者，以君为长者，故不错意也。',
        translation: '而你们安陵君凭借五十里的土地生存下来，是因为我把安陵君看作忠厚长者，所以不打安陵的主意。',
        annotations: [
          { keyword: '错', category: 'tongjia', explanation: '同“措”，施行，置办。' }
        ]
      },
      {
        id: 'tj-4',
        original: '今吾以十倍之地，请广于君，而君逆寡人者，轻寡人与？',
        translation: '现在我用十倍的土地来扩充安陵君的封地，而安陵君违背我的心意，是小看我吗？',
        annotations: [
          { keyword: '广', category: 'cileiHuoyong', explanation: '形容词使动用法，使……扩充。' },
          { keyword: '轻', category: 'cileiHuoyong', explanation: '形容词意动用法，小看、轻视。' },
          { keyword: '与', category: 'tongjia', explanation: '同“欤”，疑问语气助词。' }
        ]
      },
      {
        id: 'tj-5',
        original: '安陵君受地于先王而守之，虽千里不敢易也，岂直五百里哉？',
        translation: '安陵君从先王那里继承了这块土地并守护它，即使是一千里也不敢交换，难道仅仅是五百里吗？',
        annotations: [
          { keyword: '受地于先王', category: 'teshuJushi', explanation: '状语后置，正常语序为“于先王受地”。' },
          { keyword: '岂直……哉', category: 'gudingJiegou', explanation: '固定结构，难道只是……吗。' }
        ]
      },
      {
        id: 'tj-6',
        original: '秦王怫然怒，谓唐雎曰：“公亦尝闻天子之怒乎？”秦王曰：“布衣之怒，亦免冠徒跣，以头抢地尔。”',
        translation: '秦王愤怒变脸，对唐雎说：“先生也曾听说过天子发怒吗？”秦王说：“平民发怒，也不过是摘掉帽子光着脚，用头撞地罢了。”',
        annotations: [
          { keyword: '怫然', category: 'shengciZhuyin', explanation: 'fú，愤怒变色的样子。' },
          { keyword: '免冠徒跣', category: 'shengciZhuyin', explanation: 'guān xiǎn，摘冠赤足。' },
          { keyword: '抢地', category: 'gujin', explanation: 'qiāng，古义：撞；今义：抢夺。' }
        ]
      },
      {
        id: 'tj-7',
        original: '要离之刺庆忌也，仓鹰击于殿上。怀怒未发，休祲降于天，与臣而将四矣。',
        translation: '要离刺杀庆忌的时候，苍鹰猛扑到殿堂之上。胸中怒气尚未迸发，吉凶征兆就从天而降，算上我将成为四个人了。',
        annotations: [
          { keyword: '仓', category: 'tongjia', explanation: '同“苍”，青色。' },
          { keyword: '休祲', category: 'gujin', explanation: 'jìn，休：吉祥；祲：不祥之气。' },
          { keyword: '四', category: 'cileiHuoyong', explanation: '数词作动词，成为四个人。' }
        ]
      },
      {
        id: 'tj-8',
        original: '秦王色挠，长跪而谢之曰：“先生坐！何至于此！寡人谕矣：夫韩、魏灭亡，而安陵以五十里之地存者，徒以有先生也。”',
        translation: '秦王面露胆怯神色，直身跪着向唐雎道歉说：“先生请坐！何至于到这种地步！我明白了：韩国、魏国灭亡了，而安陵国凭借五十里的土地存留下来，只是因为有先生您啊。”',
        annotations: [
          { keyword: '色挠', category: 'shengciZhuyin', explanation: 'náo，神色屈服变沮。' },
          { keyword: '谢', category: 'gujin', explanation: '古义：道歉；今义：感谢。' },
          { keyword: '谕', category: 'shengciZhuyin', explanation: 'yù，明白。' },
          { keyword: '徒', category: 'yiciDuoyi', explanation: '仅仅，只。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'tj-zy-1', word: '唐雎', pinyin: 'jū', note: '雎 jū' },
        { id: 'tj-zy-2', word: '怫然', pinyin: 'fú', note: '怫 fú：愤怒的样子' },
        { id: 'tj-zy-3', word: '免冠徒跣', pinyin: 'guān xiǎn', note: '跣 xiǎn：赤足' },
        { id: 'tj-zy-4', word: '以头抢地', pinyin: 'qiāng', note: '抢 qiāng：撞' },
        { id: 'tj-zy-5', word: '休祲', pinyin: 'jìn', note: '祲 jìn：不祥之气' },
        { id: 'tj-zy-6', word: '缟素', pinyin: 'gǎo', note: '缟 gǎo：白绢，丧服' },
        { id: 'tj-zy-7', word: '色挠', pinyin: 'náo', note: '挠 náo：屈服、变软' },
        { id: 'tj-zy-8', word: '寡人谕矣', pinyin: 'yù', note: '谕 yù：明白' },
        { id: 'tj-zy-9', word: '免冠', pinyin: 'guān', note: '冠 guān：帽子' }
      ],
      tongjia: [
        { id: 'tj-tj-1', char: '说', originalChar: '悦', meaning: '高兴', sentence: '秦王不说' },
        { id: 'tj-tj-2', char: '错', originalChar: '措', meaning: '施行，置办', sentence: '故不错意也' },
        { id: 'tj-tj-3', char: '仓', originalChar: '苍', meaning: '青色', sentence: '仓鹰击于殿上' },
        { id: 'tj-tj-4', char: '与', originalChar: '欤', meaning: '疑问语气助词', sentence: '轻寡人与' }
      ],
      gujin: [
        { id: 'tj-gj-1', word: '谢', ancientMeaning: '道歉', modernMeaning: '感谢', sentence: '长跪而谢之' },
        { id: 'tj-gj-2', word: '易', ancientMeaning: '交换', modernMeaning: '容易', sentence: '寡人欲以五百里之地易安陵' },
        { id: 'tj-gj-3', word: '抢', ancientMeaning: '撞', modernMeaning: '抢夺', sentence: '以头抢地尔' },
        { id: 'tj-gj-4', word: '休祲', ancientMeaning: '休：吉祥；祲：不祥', modernMeaning: '休息不宁', sentence: '休祲降于天' }
      ],
      yiciDuoyi: [
        {
          id: 'tj-yc-1',
          word: '徒',
          meanings: [
            { meaning: '空，光着', sentence: '免冠徒跣', isCurrentArticle: true },
            { meaning: '仅仅，只', sentence: '徒以有先生也', isCurrentArticle: true }
          ]
        },
        {
          id: 'tj-yc-2',
          word: '若',
          meanings: [
            { meaning: '像', sentence: '非若是也', isCurrentArticle: true },
            { meaning: '如果', sentence: '若士必怒', isCurrentArticle: true }
          ]
        },
        {
          id: 'tj-yc-3',
          word: '使',
          meanings: [
            { meaning: '派', sentence: '秦王使人谓安陵君曰', isCurrentArticle: true },
            { meaning: '出使', sentence: '安陵君因使唐雎使于秦', isCurrentArticle: true }
          ]
        },
        {
          id: 'tj-yc-4',
          word: '夫',
          meanings: [
            { meaning: '平庸无能的人', sentence: '此庸夫之怒也', isCurrentArticle: true },
            { meaning: '发语词', sentence: '夫专诸之刺王僚也', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'tj-cl-1', word: '轻', type: '形容词意动用法', usageMeaning: '认为……轻，小看', sentence: '轻寡人与' },
        { id: 'tj-cl-2', word: '广', type: '形容词使动用法', usageMeaning: '使……扩充', sentence: '请广于君' },
        { id: 'tj-cl-3', word: '缟素', type: '名词作动词', usageMeaning: '穿丧服', sentence: '天下缟素' },
        { id: 'tj-cl-4', word: '四', type: '数词作动词', usageMeaning: '成为四个人', sentence: '与臣而将四矣' }
      ],
      wenyanXuci: [
        {
          id: 'tj-xc-1',
          word: '以',
          functions: [
            { role: '介词，用', meaning: '工具/手段', sentence: '以五百里之地易安陵' },
            { role: '介词，用', meaning: '工具/方式', sentence: '以头抢地尔' },
            { role: '介词，把', meaning: '处置介词', sentence: '以君为长者' }
          ]
        },
        {
          id: 'tj-xc-2',
          word: '之',
          functions: [
            { role: '助词，的', meaning: '结构助词', sentence: '寡人欲以五百里之地易安陵' },
            { role: '代词，代唐雎', meaning: '人称代词', sentence: '长跪而谢之' }
          ]
        },
        {
          id: 'tj-xc-3',
          word: '而',
          functions: [
            { role: '连词，表修饰', meaning: '连接状语与中心词', sentence: '长跪而谢之' },
            { role: '连词，表转折', meaning: '转折', sentence: '而安陵以五十里之地存者' }
          ]
        },
        {
          id: 'tj-xc-4',
          word: '于',
          functions: [
            { role: '介词，从', meaning: '来源', sentence: '受地于先王' },
            { role: '介词，在', meaning: '处所', sentence: '仓鹰击于殿上' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'tj-js-1', type: '判断句', sentence: '此庸夫之怒也，非士之怒也', translation: '这是平庸无能的人发怒，不是有胆识的勇士发怒。（“……也”表肯定判断，“非……也”表否定判断）' },
        { id: 'tj-js-2', type: '倒装句', subType: '状语后置', sentence: '受地于先王', translation: '从先王那里继承了这块土地。（正常语序为“于先王受地”）' },
        { id: 'tj-js-3', type: '省略句', sentence: '（安陵君）因使唐雎使于秦', translation: '（安陵君）于是派遣唐雎出使秦国。' },
        { id: 'tj-js-4', type: '省略句', sentence: '（唐雎）挺剑而起', translation: '（唐雎）拔剑而起。' }
      ],
      gudingJiegou: [
        { id: 'tj-gd-1', structure: '岂直……哉', meaning: '固定结构，表反问，可译为“难道只是……吗”', sentence: '岂直五百里哉' }
      ]
    }
  },

  // 3. 《送东阳马生序》宋濂
  {
    id: 'g9-v2-03',
    title: '送东阳马生序',
    author: '宋濂',
    dynasty: '明代',
    grade: 'grade9',
    volume: 'vol2',
    genre: '赠序散文',
    intro: '《送东阳马生序》是明初著名文学家宋濂写给同乡后生马君则的赠序。作者现身说法，回忆自己青少年时期在艰难困苦中刻苦求学的曲折经历，并与当时太学生优渥的学习条件形成鲜明对比，勉励后辈专心致志、刻苦求学。',
    paragraphs: [
      '余幼时即嗜学。家贫，无从致书以观，每假借于藏书之家，手自笔录，计日以还。天大寒，砚冰坚，手指不可屈伸，弗之怠。录毕，走送之，不敢稍逾约。以是人多以书假余，余因得遍观群书。既加冠，益慕圣贤之道，又患无硕师名人与游，尝趋百里外，从乡之先达执经叩问。先达德隆望尊，门人弟子填其室，未尝稍降辞色。余立侍左右，援疑质理，俯身倾耳以请；或遇其叱咄，色愈恭，礼愈至，不敢出一言以复；俟其欣悦，则又请焉。故余虽愚，卒获有所闻。',
      '当余之从师也，负箧曳屣行深山巨谷中。穷冬烈风，大雪深数尺，足肤皲裂而不知。至舍，四支僵劲不能动，媵人持汤沃灌，以衾拥覆，久而乃和。寓逆旅，主人日再食，无鲜肥滋味之享。同舍生皆被绮绣，戴朱缨宝饰之帽，腰白玉之环，左佩刀，右备容臭，烨然若神人；余则缊袍敝衣处其间，略无慕艳意，以中有足乐者，不知口体之奉不若人也。盖余之勤且艰若此。今诸生学于太学，县官日有廪稍之供，父母岁有裘葛之遗，无冻馁之患矣；坐大厦之下而诵诗书，无奔走之劳矣；有司业、博士为之师，未有问而不告、求而不得者也。其业有不精、德有不加者，非天质之卑，则心不若余之专耳，岂他人之过哉？',
      '东阳马生君则，在太学已二年，流辈甚称其贤。余朝京师，生以乡人子谒余，撰长书以为贽，辞甚畅达。与之论辨，言和而色夷。自谓少时用心于学甚劳，是可谓善学者矣。其将归见其亲也，余故道为学之难以告之。谓余勉乡人以学者，可也；谓余夸予生之登第皇朝而荣于乡里者，岂知予者哉！'
    ],
    sentencePairs: [
      {
        id: 'sdyms-1',
        original: '余幼时即嗜学。家贫，无从致书以观，每假借于藏书之家，手自笔录，计日以还。',
        translation: '我年幼时就非常爱好学习。家里穷，无法得到书来阅读，常常向藏书的人家借阅，亲手用笔抄录下来，计算着约定的日子归还。',
        annotations: [
          { keyword: '嗜', category: 'shengciZhuyin', explanation: 'shì，特别爱好。' },
          { keyword: '假', category: 'gujin', explanation: '古义：借；今义：虚伪的。' },
          { keyword: '手自笔录', category: 'cileiHuoyong', explanation: '“手”“笔”名词作状语，亲手、用笔。' }
        ]
      },
      {
        id: 'sdyms-2',
        original: '天大寒，砚冰坚，手指不可屈伸，弗之怠。录毕，走送之，不敢稍逾约。以是人多以书假余，余因得遍观群书。',
        translation: '天气大寒，砚池里结了坚硬的冰，手指冻得不能屈伸，也不敢放松懈怠。抄写完毕，跑着送还书籍，不敢稍微超过约定的期限。因此人们大多愿意把书借给我，我于是能够广泛阅读许多书籍。',
        annotations: [
          { keyword: '弗之怠', category: 'teshuJushi', explanation: '宾语前置，正常语序为“弗怠之”。' },
          { keyword: '走', category: 'gujin', explanation: '古义：跑；今义：行走。' },
          { keyword: '逾约', category: 'shengciZhuyin', explanation: 'yú，超过约定期限。' },
          { keyword: '以是', category: 'gudingJiegou', explanation: '固定结构，因此。' }
        ]
      },
      {
        id: 'sdyms-3',
        original: '既加冠，益慕圣贤之道，又患无硕师名人与游，尝趋百里外，从乡之先达执经叩问。',
        translation: '成年以后，更加仰慕古代圣贤的学说，又忧虑没有大师名人同自己交往，曾经快步走到百里之外，手拿经书向当地有声望的前辈请教。',
        annotations: [
          { keyword: '加冠', category: 'shengciZhuyin', explanation: 'guān，男子二十岁成年礼。' },
          { keyword: '道', category: 'yiciDuoyi', explanation: '学说、思想。' }
        ]
      },
      {
        id: 'sdyms-4',
        original: '或遇其叱咄，色愈恭，礼愈至，不敢出一言以复；俟其欣悦，则又请焉。故余虽愚，卒获有所闻。',
        translation: '有时遇到他大声呵斥，神色更加恭敬，礼节更加周全，不敢说一句反驳的话；等到他高兴了，就又去请教。所以我虽然愚钝，最终还是学到了许多知识。',
        annotations: [
          { keyword: '叱咄', category: 'shengciZhuyin', explanation: 'chì duō，大声呵斥。' },
          { keyword: '至', category: 'yiciDuoyi', explanation: '形容词，周到。' },
          { keyword: '俟', category: 'shengciZhuyin', explanation: 'sì，等待。' }
        ]
      },
      {
        id: 'sdyms-5',
        original: '至舍，四支僵劲不能动，媵人持汤沃灌，以衾拥覆，久而乃和。',
        translation: '到了客舍，四肢冻得僵硬不能动弹，客舍仆人拿着热水浇洗，用被子裹紧盖着，过了很久才暖和过来。',
        annotations: [
          { keyword: '支', category: 'tongjia', explanation: '同“肢”，肢体。' },
          { keyword: '媵人', category: 'shengciZhuyin', explanation: 'yìng，客舍仆人。' },
          { keyword: '汤', category: 'gujin', explanation: '古义：热水；今义：食物煮后所得的汁水。' }
        ]
      },
      {
        id: 'sdyms-6',
        original: '同舍生皆被绮绣，戴朱缨宝饰之帽，腰白玉之环，左佩刀，右备容臭，烨然若神人；余则缊袍敝衣处其间，略无慕艳意。',
        translation: '同住的太学生都穿着华丽的丝绸衣服，戴着红璎珞和宝物装饰的帽子，腰上佩戴着白玉环，左边佩着刀，右边挂着香囊，光彩耀眼宛如仙人；我却穿着破旧的棉袍短衣生活在他们中间，毫无羡慕之意。',
        annotations: [
          { keyword: '被', category: 'tongjia', explanation: '同“披”，穿。' },
          { keyword: '腰', category: 'cileiHuoyong', explanation: '名词作动词，腰佩。' },
          { keyword: '容臭', category: 'gujin', explanation: '古义：香囊、香气；今义：臭味。' },
          { keyword: '缊袍敝衣', category: 'shengciZhuyin', explanation: 'yùn bì，破旧破袄。' },
          { keyword: '烨然', category: 'shengciZhuyin', explanation: 'yè，光彩鲜艳貌。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'sdyms-zy-1', word: '嗜学', pinyin: 'shì', note: '嗜 shì：喜爱、爱好' },
        { id: 'sdyms-zy-2', word: '逾约', pinyin: 'yú', note: '逾 yú：超过' },
        { id: 'sdyms-zy-3', word: '既加冠', pinyin: 'guān', note: '冠 guān：二十岁成年礼' },
        { id: 'sdyms-zy-4', word: '叱咄', pinyin: 'chì duō', note: '叱 chì，咄 duō：大声斥责' },
        { id: 'sdyms-zy-5', word: '俟其欣悦', pinyin: 'sì', note: '俟 sì：等待' },
        { id: 'sdyms-zy-6', word: '媵人', pinyin: 'yìng', note: '媵 yìng：仆役' },
        { id: 'sdyms-zy-7', word: '缊袍敝衣', pinyin: 'yùn bì', note: '缊 yùn（乱麻），敝 bì（破旧）' },
        { id: 'sdyms-zy-8', word: '烨然', pinyin: 'yè', note: '烨 yè：光彩耀眼' },
        { id: 'sdyms-zy-9', word: '耄老', pinyin: 'mào', note: '耄 mào：年老' },
        { id: 'sdyms-zy-10', word: '冻馁', pinyin: 'něi', note: '馁 něi：饥饿' },
        { id: 'sdyms-zy-11', word: '谒余', pinyin: 'yè', note: '谒 yè：拜访' }
      ],
      tongjia: [
        { id: 'sdyms-tj-1', char: '支', originalChar: '肢', meaning: '肢体', sentence: '四支僵劲不能动' },
        { id: 'sdyms-tj-2', char: '被', originalChar: '披', meaning: '穿', sentence: '同舍生皆被绮绣' },
        { id: 'sdyms-tj-3', char: '辨', originalChar: '辩', meaning: '辩驳', sentence: '与之论辨' }
      ],
      gujin: [
        { id: 'sdyms-gj-1', word: '走', ancientMeaning: '跑', modernMeaning: '行走', sentence: '录毕，走送之' },
        { id: 'sdyms-gj-2', word: '假', ancientMeaning: '借', modernMeaning: '虚假的', sentence: '以是人多以书假余' },
        { id: 'sdyms-gj-3', word: '汤', ancientMeaning: '热水', modernMeaning: '食物煮后的汁水', sentence: '媵人持汤沃灌' },
        { id: 'sdyms-gj-4', word: '再', ancientMeaning: '两次', modernMeaning: '又一次', sentence: '日再食' },
        { id: 'sdyms-gj-5', word: '臭', ancientMeaning: '香气（容臭：香囊）', modernMeaning: '难闻的气味', sentence: '右备容臭' },
        { id: 'sdyms-gj-6', word: '余', ancientMeaning: '我', modernMeaning: '剩下', sentence: '余幼时即嗜学' }
      ],
      yiciDuoyi: [
        {
          id: 'sdyms-yc-1',
          word: '慕',
          meanings: [
            { meaning: '仰慕', sentence: '益慕圣贤之道', isCurrentArticle: true },
            { meaning: '羡慕', sentence: '略无慕艳意', isCurrentArticle: true }
          ]
        },
        {
          id: 'sdyms-yc-2',
          word: '故',
          meanings: [
            { meaning: '所以', sentence: '故余虽愚', isCurrentArticle: true },
            { meaning: '特意', sentence: '余故道为学之难以告之', isCurrentArticle: true }
          ]
        },
        {
          id: 'sdyms-yc-3',
          word: '至',
          meanings: [
            { meaning: '周到', sentence: '礼愈至', isCurrentArticle: true },
            { meaning: '到达', sentence: '至舍', isCurrentArticle: true }
          ]
        },
        {
          id: 'sdyms-yc-4',
          word: '道',
          meanings: [
            { meaning: '学说', sentence: '益慕圣贤之道', isCurrentArticle: true },
            { meaning: '说', sentence: '余故道为学之难以告之', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'sdyms-cl-1', word: '手/笔', type: '名词作状语', usageMeaning: '用手、用笔', sentence: '手自笔录' },
        { id: 'sdyms-cl-2', word: '日', type: '名词作状语', usageMeaning: '每天', sentence: '主人日再食' },
        { id: 'sdyms-cl-3', word: '腰', type: '名词作动词', usageMeaning: '腰佩', sentence: '腰白玉之环' },
        { id: 'sdyms-cl-4', word: '缊袍敝衣', type: '名词作动词', usageMeaning: '穿着破旧的衣服', sentence: '余则缊袍敝衣处其间' }
      ],
      wenyanXuci: [
        {
          id: 'sdyms-xc-1',
          word: '以',
          functions: [
            { role: '连词/介词，因为/把', meaning: '以是：因此；以书假余：把书借给我', sentence: '以是人多以书假余' },
            { role: '介词，用', meaning: '工具', sentence: '以衾拥覆' },
            { role: '连词，因为', meaning: '表原因', sentence: '以中有足乐者' }
          ]
        },
        {
          id: 'sdyms-xc-2',
          word: '之',
          functions: [
            { role: '代词，代抄书', meaning: '人称/事件代词', sentence: '弗之怠' },
            { role: '助词，的', meaning: '结构助词', sentence: '圣贤之道' },
            { role: '助词，取消独立性', meaning: '主谓之间', sentence: '当余之从师也' }
          ]
        },
        {
          id: 'sdyms-xc-3',
          word: '而',
          functions: [
            { role: '连词，表转折', meaning: '转折', sentence: '足肤皲裂而不知' },
            { role: '连词，表承接', meaning: '顺承', sentence: '久而乃和' }
          ]
        },
        {
          id: 'sdyms-xc-4',
          word: '于',
          functions: [
            { role: '介词，向', meaning: '引进对象', sentence: '每假借于藏书之家' },
            { role: '介词，在', meaning: '引进处所', sentence: '今诸生学于太学' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'sdyms-js-1', type: '倒装句', subType: '状语后置', sentence: '每假借于藏书之家', translation: '常常向藏书的人家借阅。（正常语序为“每于藏书之家假借”）' },
        { id: 'sdyms-js-2', type: '倒装句', subType: '宾语前置', sentence: '弗之怠', translation: '也不敢放松懈怠。（正常语序为“弗怠之”）' },
        { id: 'sdyms-js-3', type: '省略句', sentence: '（余）录毕，走送之', translation: '（我）抄写完毕，跑着送还它。' },
        { id: 'sdyms-js-4', type: '省略句', sentence: '（余）又患无硕师名人与游', translation: '（我）又忧虑没有大师名人与自己交往。' }
      ],
      gudingJiegou: [
        { id: 'sdyms-gd-1', structure: '以是', meaning: '固定结构，可译为“因此”', sentence: '以是人多以书假余' }
      ]
    }
  },

  // 4. 《曹刿论战》《左传》
  {
    id: 'g9-v2-04',
    title: '曹刿论战',
    author: '左丘明',
    dynasty: '先秦',
    grade: 'grade9',
    volume: 'vol2',
    genre: '历史散文',
    intro: '《曹刿论战》选自《左传·庄公十年》。记录了弱小的鲁国在长勺之战中战胜强大的齐国的历史事件，展现了曹刿在政治上取信于民的战略远见以及在军事上善于把握战机、持重果断的卓越指挥才能。',
    paragraphs: [
      '十年春，齐师伐我。公将战，曹刿请见。其乡人曰：“肉食者谋之，又何间焉？”刿曰：“肉食者鄙，未能远谋。”乃入见。问：“何以战？”公曰：“衣食所安，弗敢专也，必以分人。”对曰：“小惠未徧，民弗从也。”公曰：“牺牲玉帛，弗敢加也，必以信。”对曰：“小信未孚，神弗福也。”公曰：“小大之狱，虽不能察，必以情。”对曰：“忠之属也。可以一战。战则请从。”',
      '公与之乘，战于长勺。公将鼓之。刿曰：“未可。”齐人三鼓。刿曰：“可矣。”齐师败绩。公将驰之。刿曰：“未可。”下视其辙，登轼而望之，曰：“可矣。”遂逐齐师。',
      '既克，公问其故。对曰：“夫战，勇气也。一鼓作气，再而衰，三而竭。彼竭我盈，故克之。夫大国，难测也，惧有伏焉。吾视其辙乱，望其旗靡，故逐之。”'
    ],
    sentencePairs: [
      {
        id: 'cglz-1',
        original: '十年春，齐师伐我。公将战，曹刿请见。其乡人曰：“肉食者谋之，又何间焉？”',
        translation: '鲁庄公十年的春天，齐国军队攻打鲁国。庄公准备迎战，曹刿请求进见。他的同乡说：“大官们自会谋划这事，你又何必参与呢？”',
        annotations: [
          { keyword: '刿', category: 'shengciZhuyin', explanation: 'guì，人名。' },
          { keyword: '间', category: 'gujin', explanation: 'jiàn，古义：参与；今义：中间。' },
          { keyword: '肉食者', category: 'gujin', explanation: '古义：居高位享厚禄的官员；今义：吃肉的人。' }
        ]
      },
      {
        id: 'cglz-2',
        original: '刿曰：“肉食者鄙，未能远谋。”乃入见。问：“何以战？”',
        translation: '曹刿说：“当官的眼光浅陋，不能深谋远虑。”于是入朝进见。曹刿问：“您凭什么作战？”',
        annotations: [
          { keyword: '鄙', category: 'shengciZhuyin', explanation: 'bǐ，目光短浅。' },
          { keyword: '何以', category: 'gudingJiegou', explanation: '固定结构，宾语前置，凭什么。' }
        ]
      },
      {
        id: 'cglz-3',
        original: '公曰：“衣食所安，弗敢专也，必以分人。”对曰：“小惠未徧，民弗从也。”',
        translation: '庄公说：“衣食这类安身养生的东西，我不敢独自专享，一定把它分给身边的人。”曹刿回答：“这种小恩小惠未能遍及百姓，老百姓是不会听从您的。”',
        annotations: [
          { keyword: '徧', category: 'tongjia', explanation: '同“遍”，遍及、普遍。' }
        ]
      },
      {
        id: 'cglz-4',
        original: '公曰：“牺牲玉帛，弗敢加也，必以信。”对曰：“小信未孚，神弗福也。”',
        translation: '庄公说：“祭祀用的牛羊猪和玉器丝帛，我不敢虚夸数目，一定做到诚信。”曹刿说：“这是小信用，未能使神灵信服，神明是不会赐福保佑您的。”',
        annotations: [
          { keyword: '牺牲', category: 'gujin', explanation: '古义：祭祀用的牛羊猪等；今义：为正义献身。' },
          { keyword: '帛', category: 'shengciZhuyin', explanation: 'bó，丝织品。' },
          { keyword: '孚', category: 'shengciZhuyin', explanation: 'fú，信服。' },
          { keyword: '福', category: 'cileiHuoyong', explanation: '名词作动词，保佑、赐福。' }
        ]
      },
      {
        id: 'cglz-5',
        original: '公曰：“小大之狱，虽不能察，必以情。”对曰：“忠之属也。可以一战。战则请从。”',
        translation: '庄公说：“大大小小的案件，即使不能件件明察，也一定根据实情合情合理处理。”曹刿说：“这是尽了本职的一类事情。可以凭这个打一仗。作战时请允许我跟随前去。”',
        annotations: [
          { keyword: '狱', category: 'gujin', explanation: '古义：案件、诉讼；今义：监狱。' },
          { keyword: '可以', category: 'gujin', explanation: '古义：可以凭借；今义：能够。' }
        ]
      },
      {
        id: 'cglz-6',
        original: '公与之乘，战于长勺。公将鼓之。刿曰：“未可。”齐人三鼓。刿曰：“可矣。”齐师败绩。',
        translation: '庄公与曹刿同乘一辆战车，在长勺同齐军作战。庄公刚要击鼓进军。曹刿说：“还不行。”齐军擂了三次战鼓。曹刿说：“可以击鼓了。”齐军大败。',
        annotations: [
          { keyword: '战于长勺', category: 'teshuJushi', explanation: '状语后置，在长勺作战。' },
          { keyword: '鼓', category: 'cileiHuoyong', explanation: '名词作动词，击鼓进军。' }
        ]
      },
      {
        id: 'cglz-7',
        original: '夫战，勇气也。一鼓作气，再而衰，三而竭。彼竭我盈，故克之。',
        translation: '作战，靠的是勇气。第一次击鼓能振作士兵的士气，第二次击鼓士气就衰弱了，第三次击鼓士气就枯竭了。敌人士气枯竭而我方士气旺盛，所以战胜了他们。',
        annotations: [
          { keyword: '夫战，勇气也', category: 'teshuJushi', explanation: '判断句，“……也”表判断。' },
          { keyword: '再', category: 'gujin', explanation: '古义：第二次；今义：又一次。' },
          { keyword: '辙/靡', category: 'shengciZhuyin', explanation: 'zhé mǐ，车辙与倒下。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'cglz-zy-1', word: '曹刿', pinyin: 'guì', note: '刿 guì：人名' },
        { id: 'cglz-zy-2', word: '又何间焉', pinyin: 'jiàn', note: '间 jiàn：参与' },
        { id: 'cglz-zy-3', word: '肉食者鄙', pinyin: 'bǐ', note: '鄙 bǐ：浅陋' },
        { id: 'cglz-zy-4', word: '牺牲玉帛', pinyin: 'bó', note: '帛 bó：丝织品' },
        { id: 'cglz-zy-5', word: '小信未孚', pinyin: 'fú', note: '孚 fú：使人信服' },
        { id: 'cglz-zy-6', word: '下视其辙', pinyin: 'zhé', note: '辙 zhé：车轮碾过的痕迹' },
        { id: 'cglz-zy-7', word: '望其旗靡', pinyin: 'mǐ', note: '靡 mǐ：倒下' },
        { id: 'cglz-zy-8', word: '夫战，勇气也', pinyin: 'fú', note: '夫 fú：句首发语词' }
      ],
      tongjia: [
        { id: 'cglz-tj-1', char: '徧', originalChar: '遍', meaning: '遍及、普遍', sentence: '小惠未徧，民弗从也' }
      ],
      gujin: [
        { id: 'cglz-gj-1', word: '狱', ancientMeaning: '诉讼案件', modernMeaning: '监狱', sentence: '小大之狱，虽不能察，必以情' },
        { id: 'cglz-gj-2', word: '牺牲', ancientMeaning: '祭祀用的猪牛羊等', modernMeaning: '为正义事业献身', sentence: '牺牲玉帛，弗敢加也' },
        { id: 'cglz-gj-3', word: '再', ancientMeaning: '第二次', modernMeaning: '又一次', sentence: '一鼓作气，再而衰' },
        { id: 'cglz-gj-4', word: '可以', ancientMeaning: '可以凭借', modernMeaning: '能够', sentence: '可以一战' },
        { id: 'cglz-gj-5', word: '肉食者', ancientMeaning: '居高位享厚禄的大官', modernMeaning: '吃肉的人', sentence: '肉食者谋之' }
      ],
      yiciDuoyi: [
        {
          id: 'cglz-yc-1',
          word: '间',
          meanings: [
            { meaning: '参与', sentence: '又何间焉', isCurrentArticle: true },
            { meaning: '夹杂', sentence: '中间力拉崩倒之声（《口技》）', isCurrentArticle: false }
          ]
        },
        {
          id: 'cglz-yc-2',
          word: '师',
          meanings: [
            { meaning: '军队', sentence: '齐师伐我', isCurrentArticle: true },
            { meaning: '老师', sentence: '三人行，必有我师焉', isCurrentArticle: false }
          ]
        },
        {
          id: 'cglz-yc-3',
          word: '故',
          meanings: [
            { meaning: '原因', sentence: '公问其故', isCurrentArticle: true },
            { meaning: '所以', sentence: '故逐之', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'cglz-cl-1', word: '福', type: '名词作动词', usageMeaning: '保佑，赐福', sentence: '神弗福也' },
        { id: 'cglz-cl-2', word: '鼓', type: '名词作动词', usageMeaning: '击鼓', sentence: '公将鼓之' }
      ],
      wenyanXuci: [
        {
          id: 'cglz-xc-1',
          word: '之',
          functions: [
            { role: '代词，代这件事', meaning: '指示代词', sentence: '肉食者谋之' },
            { role: '助词，的', meaning: '结构助词', sentence: '小大之狱' },
            { role: '代词，代曹刿', meaning: '人称代词', sentence: '公与之乘' }
          ]
        },
        {
          id: 'cglz-xc-2',
          word: '以',
          functions: [
            { role: '介词，凭借', meaning: '凭借', sentence: '何以战' },
            { role: '介词，把', meaning: '处置', sentence: '必以分人' },
            { role: '介词，按照', meaning: '依据', sentence: '必以情' }
          ]
        },
        {
          id: 'cglz-xc-3',
          word: '其',
          functions: [
            { role: '代词，他的', meaning: '物主代词', sentence: '其乡人曰' },
            { role: '代词，其中的', meaning: '范围代词', sentence: '公问其故' }
          ]
        },
        {
          id: 'cglz-xc-4',
          word: '于',
          functions: [
            { role: '介词，在', meaning: '引出地点', sentence: '战于长勺' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'cglz-js-1', type: '判断句', sentence: '夫战，勇气也', translation: '作战，靠的是勇气。（“……也”表判断）' },
        { id: 'cglz-js-2', type: '倒装句', subType: '宾语前置', sentence: '何以战？', translation: '您凭什么作战？（正常语序为“以何战”）' },
        { id: 'cglz-js-3', type: '倒装句', subType: '状语后置', sentence: '战于长勺', translation: '在长勺同齐军作战。（正常语序为“于长勺战”）' },
        { id: 'cglz-js-4', type: '省略句', sentence: '（曹刿）问：“何以战？”', translation: '（曹刿）问庄公：“凭什么作战？”' },
        { id: 'cglz-js-5', type: '省略句', sentence: '一鼓作气，再（鼓）而衰', translation: '第一次击鼓振作士气，第二次击鼓士气衰落。' }
      ],
      gudingJiegou: [
        { id: 'cglz-gd-1', structure: '何以', meaning: '固定结构，可译为“凭什么”', sentence: '何以战？' }
      ]
    }
  },

  // 5. 《邹忌讽齐王纳谏》《战国策》
  {
    id: 'g9-v2-05',
    title: '邹忌讽齐王纳谏',
    author: '刘向辑录',
    dynasty: '西汉',
    grade: 'grade9',
    volume: 'vol2',
    genre: '讽喻散文',
    intro: '《邹忌讽齐王纳谏》选自《战国策·齐策一》。讲述了齐国谋臣邹忌借自己与城北徐公比美的生活琐事设喻，由家事推及国事，委婉讽劝齐威王广开言路、纳谏除弊的故事，展现了政治家的讽谏艺术与治国智慧。',
    paragraphs: [
      '邹忌修八尺有余，而形貌昳丽。朝服衣冠，窥镜，谓其妻曰：“我孰与城北徐公美？”其妻曰：“君美甚，徐公何能及君也？”城北徐公，齐国之美丽者也。忌不自信，而复问其妾曰：“吾孰与徐公美？”妾曰：“徐公何能及君也？”旦日，客从外来，与坐谈，问之客曰：“吾与徐公孰美？”客曰：“徐公不若君之美也。”明日，徐公来，孰视之，自以为不如；窥镜而自视，又弗如远甚。暮寝而思之，曰：“吾妻之美我者，私我也；妾之美我者，畏我也；客之美我者，欲有求于我也。”',
      '于是入朝见威王，曰：“臣诚知不如徐公美。臣之妻私臣，臣之妾畏臣，臣之客欲有求于臣，皆以美于徐公。今齐地方千里，百二十城，宫妇左右莫不私王，朝廷之臣莫不畏王，四境之内莫不有求于王：由此观之，王之蔽甚矣。”',
      '王曰：“善。”乃下令：“群臣吏民能面刺寡人之过者，受上赏；上书谏寡人者，受中赏；能谤讥于市朝，闻寡人之耳者，受下赏。”令初下，群臣进谏，门庭若市；数月之后，时时而间进；期年之后，虽欲言，无可进者。燕、赵、韩、魏闻之，皆朝于齐。此所谓战胜于朝廷。'
    ],
    sentencePairs: [
      {
        id: 'zjf-1',
        original: '邹忌修八尺有余，而形貌昳丽。朝服衣冠，窥镜，谓其妻曰：“我孰与城北徐公美？”',
        translation: '邹忌身高八尺多，容貌光彩美丽。早晨穿戴好衣帽，照着镜子，对他的妻子说：“我和城北徐公相比，谁更美？”',
        annotations: [
          { keyword: '有', category: 'tongjia', explanation: '同“又”，用于连接整数和零数。' },
          { keyword: '昳丽', category: 'shengciZhuyin', explanation: 'yì，光艳美丽。' },
          { keyword: '朝服衣冠', category: 'cileiHuoyong', explanation: '“朝”名词作状语，早晨；“服”名词作动词，穿戴。' },
          { keyword: '孰与', category: 'gudingJiegou', explanation: '固定结构，与……相比，谁更……。' }
        ]
      },
      {
        id: 'zjf-2',
        original: '明日，徐公来，孰视之，自以为不如；窥镜而自视，又弗如远甚。',
        translation: '第二天，徐公来了，邹忌仔细地端详他，自己觉得不如徐公美；照着镜子看看自己，更觉得远远不如。',
        annotations: [
          { keyword: '明日', category: 'gujin', explanation: '古义：第二天；今义：明天。' },
          { keyword: '孰', category: 'tongjia', explanation: '同“熟”，仔细。' }
        ]
      },
      {
        id: 'zjf-3',
        original: '暮寝而思之，曰：“吾妻之美我者，私我也；妾之美我者，畏我也；客之美我者，欲有求于我也。”',
        translation: '晚上躺在床上思考这件事情，说：“我的妻子认为我美，是偏爱我；我的妾认为我美，是害怕我；客人认为我美，是想要对我有求啊。”',
        annotations: [
          { keyword: '美', category: 'cileiHuoyong', explanation: '形容词意动用法，以……为美。' },
          { keyword: '私', category: 'gujin', explanation: '古义：偏爱；今义：自私。' }
        ]
      },
      {
        id: 'zjf-4',
        original: '能谤讥于市朝，闻寡人之耳者，受下赏。',
        translation: '能在公共场所议论指责我的过错、传到我耳朵里的人，受下等赏赐。',
        annotations: [
          { keyword: '谤讥', category: 'gujin', explanation: '古义：议论指责过失；今义：诽谤讥讽。' },
          { keyword: '闻', category: 'cileiHuoyong', explanation: '动词使动用法，使……听到。' }
        ]
      },
      {
        id: 'zjf-5',
        original: '令初下，群臣进谏，门庭若市；数月之后，时时而间进；期年之后，虽欲言，无可进者。燕、赵、韩、魏闻之，皆朝于齐。',
        translation: '命令刚下达，大臣们都来进谏，宫廷门前人多得像集市一样；几个月以后，还偶尔有人进谏；满一年以后，即使有人想说，也没有什么可进谏的了。燕、赵、韩、魏等国听说了这件事，都到齐国朝拜。',
        annotations: [
          { keyword: '间进', category: 'shengciZhuyin', explanation: 'jiàn，间歇，偶然。' },
          { keyword: '期年', category: 'shengciZhuyin', explanation: 'jī，满一年。' },
          { keyword: '皆朝于齐', category: 'yiciDuoyi', explanation: '朝拜。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'zjf-zy-1', word: '邹忌', pinyin: 'zōu', note: '邹 zōu' },
        { id: 'zjf-zy-2', word: '昳丽', pinyin: 'yì', note: '昳 yì：光艳美丽' },
        { id: 'zjf-zy-3', word: '窥镜', pinyin: 'kuī', note: '窥 kuī：照' },
        { id: 'zjf-zy-4', word: '孰视之', pinyin: 'shú', note: '孰 shú：同“熟”，仔细' },
        { id: 'zjf-zy-5', word: '期年', pinyin: 'jī', note: '期 jī：一整年' },
        { id: 'zjf-zy-6', word: '间进', pinyin: 'jiàn', note: '间 jiàn：偶然，间或' },
        { id: 'zjf-zy-7', word: '谤讥', pinyin: 'bàng jī', note: '谤 bàng，讥 jī：议论指责' }
      ],
      tongjia: [
        { id: 'zjf-tj-1', char: '有', originalChar: '又', meaning: '用于连接整数和零数', sentence: '邹忌修八尺有余' },
        { id: 'zjf-tj-2', char: '孰', originalChar: '熟', meaning: '仔细', sentence: '徐公来，孰视之' }
      ],
      gujin: [
        { id: 'zjf-gj-1', word: '讽', ancientMeaning: '规劝，委婉劝告', modernMeaning: '讽刺', sentence: '邹忌讽齐王纳谏' },
        { id: 'zjf-gj-2', word: '明日', ancientMeaning: '第二天', modernMeaning: '明天', sentence: '明日，徐公来' },
        { id: 'zjf-gj-3', word: '窥', ancientMeaning: '照', modernMeaning: '偷看', sentence: '窥镜' },
        { id: 'zjf-gj-4', word: '私', ancientMeaning: '偏爱', modernMeaning: '自私', sentence: '吾妻之美我者，私我也' },
        { id: 'zjf-gj-5', word: '谤讥', ancientMeaning: '议论', modernMeaning: '诽谤讥讽', sentence: '能谤讥于市朝' }
      ],
      yiciDuoyi: [
        {
          id: 'zjf-yc-1',
          word: '朝',
          meanings: [
            { meaning: '朝拜', sentence: '皆朝于齐', isCurrentArticle: true },
            { meaning: '朝廷', sentence: '于是入朝见威王', isCurrentArticle: true },
            { meaning: '早晨', sentence: '朝服衣冠', isCurrentArticle: true }
          ]
        },
        {
          id: 'zjf-yc-2',
          word: '孰',
          meanings: [
            { meaning: '疑问代词，谁', sentence: '我孰与城北徐公美', isCurrentArticle: true },
            { meaning: '同“熟”，仔细', sentence: '孰视之', isCurrentArticle: true }
          ]
        },
        {
          id: 'zjf-yc-3',
          word: '之',
          meanings: [
            { meaning: '助词，的', sentence: '齐国之美丽者也', isCurrentArticle: true },
            { meaning: '代词，代徐公', sentence: '孰视之', isCurrentArticle: true },
            { meaning: '助词，取消句子独立性', sentence: '吾妻之美我者', isCurrentArticle: true }
          ]
        },
        {
          id: 'zjf-yc-4',
          word: '于',
          meanings: [
            { meaning: '介词，向', sentence: '欲有求于我也', isCurrentArticle: true },
            { meaning: '介词，在', sentence: '能谤讥于市朝', isCurrentArticle: true },
            { meaning: '介词，比', sentence: '皆以美于徐公', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'zjf-cl-1', word: '美', type: '形容词意动用法', usageMeaning: '以……为美', sentence: '吾妻之美我者' },
        { id: 'zjf-cl-2', word: '朝/服', type: '名词作状语 / 名词作动词', usageMeaning: '“朝”在早晨；“服”穿戴', sentence: '朝服衣冠' },
        { id: 'zjf-cl-3', word: '闻', type: '动词使动用法', usageMeaning: '使……听到', sentence: '闻寡人之耳者' }
      ],
      wenyanXuci: [
        {
          id: 'zjf-xc-1',
          word: '而',
          functions: [
            { role: '连词，表并列', meaning: '并列', sentence: '邹忌修八尺有余，而形貌昳丽' },
            { role: '连词，表承接', meaning: '顺承', sentence: '暮寝而思之' }
          ]
        },
        {
          id: 'zjf-xc-2',
          word: '以',
          functions: [
            { role: '动词，认为', meaning: '认为', sentence: '皆以美于徐公' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'zjf-js-1', type: '判断句', sentence: '城北徐公，齐国之美丽者也', translation: '城北徐公是齐国的美男子。（“……者也”表判断）' },
        { id: 'zjf-js-2', type: '判断句', sentence: '吾妻之美我者，私我也', translation: '我的妻子认为我美，是偏爱我。（“……者，……也”表判断）' },
        { id: 'zjf-js-3', type: '倒装句', subType: '宾语前置', sentence: '忌不自信', translation: '邹忌不相信自己比徐公美。（正常语序为“忌不信自”）' },
        { id: 'zjf-js-4', type: '倒装句', subType: '状语后置', sentence: '此所谓战胜于朝廷', translation: '这就是所说的在朝廷上战胜别国。' },
        { id: 'zjf-js-5', type: '省略句', sentence: '（邹忌）朝服衣冠，窥镜', translation: '（邹忌）早晨穿戴好衣帽，照镜子。' }
      ],
      gudingJiegou: [
        { id: 'zjf-gd-1', structure: '孰与', meaning: '固定结构，表比较，可译为“与……相比，谁更……”', sentence: '我孰与城北徐公美？' }
      ]
    }
  },

  // 6. 《陈涉世家》司马迁
  {
    id: 'g9-v2-06',
    title: '陈涉世家',
    author: '司马迁',
    dynasty: '西汉',
    grade: 'grade9',
    volume: 'vol2',
    genre: '历史纪传',
    intro: '《陈涉世家》节选自司马迁《史记》。生动记述了中国历史上第一次大规模农民起义——大泽乡起义爆发的背景、经过及起义初期的迅猛发展，展现了陈涉作为起义领袖的敏锐眼光、卓越组织才能与非凡反抗精神。',
    paragraphs: [
      '陈胜者，阳城人也，字涉。吴广者，阳夏人也，字叔。陈涉少时，尝与人佣耕，辍耕之垄上，怅恨久之，曰：“苟富贵，无相忘。”佣者笑而应曰：“若为佣耕，何富贵也？”陈涉太息曰：“嗟乎！燕雀安知鸿鹄之志哉！”',
      '二世元年七月，发闾左適戍渔阳九百人，屯大泽乡。陈胜、吴广皆次当行，为屯长。会天大雨，道不通，度已失期。失期，法皆斩。陈胜、吴广乃谋曰：“今亡亦死，举大计亦死；等死，死国可乎？”陈胜曰：“天下苦秦久矣。吾闻二世少子也，不当立，当立者乃公子扶苏。扶苏以数谏故，上使外将兵。今或闻无罪，二世杀之。百姓多闻其贤，未知其死也。项燕为楚将，数有功，爱士卒，楚人怜之，或以为死，或以为亡。今诚以吾众诈自称公子扶苏、项燕，为天下唱，宜多应者。”吴广以为然。乃行卜。卜者知其指意，曰：“足下事皆成，有功。然足下卜之鬼乎？”陈胜、吴广喜，念鬼，曰：“此教我先威众耳。”乃丹书帛曰“大楚兴，陈胜王”，置人所罾鱼腹中。卒买鱼烹食，得鱼腹中书，固以怪之矣。又间令吴广之次所旁丛祠中，夜篝火，狐鸣呼曰：“大楚兴，陈胜王。”卒皆夜惊恐。旦日，卒中往往语，皆指目陈胜。',
      '吴广素爱人，士卒多为用者。将尉醉，广故数言欲亡，忿恚尉，令辱之，以激怒其众。尉果笞广。尉剑挺，广起，夺而杀尉。陈胜佐之，并杀两尉。召令徒属曰：“公等遇雨，皆已失期，失期当斩。藉第令毋斩，而戍死者固十六七。且壮士不死即已，死即举大名耳，王侯将相宁有种乎！”徒属皆曰：“敬受命。”乃诈称公子扶苏、项燕，从民欲也。袒右，称大楚。为坛而盟，祭以尉首。陈胜自立为将军，吴广为都尉。攻大泽乡，收而攻蕲。蕲下，乃令符离人葛婴将兵徇蕲以东，攻铚、酂、苦、柘、谯皆下之。行收兵。比至陈，车六七百乘，骑千余，卒数万人。'
    ],
    sentencePairs: [
      {
        id: 'cssj-1',
        original: '陈胜者，阳城人也，字涉。吴广者，阳夏人也，字叔。',
        translation: '陈胜是阳城人，字涉。吴广是阳夏人，字叔。',
        annotations: [
          { keyword: '阳夏', category: 'shengciZhuyin', explanation: 'jiǎ，地名。' },
          { keyword: '陈胜者，阳城人也', category: 'teshuJushi', explanation: '判断句，“……者，……也”表判断。' }
        ]
      },
      {
        id: 'cssj-2',
        original: '陈涉少时，尝与人佣耕，辍耕之垄上，怅恨久之，曰：“苟富贵，无相忘。”',
        translation: '陈胜年轻的时候，曾经受雇给人家耕田，有一天他停止耕作走到田埂上，怅惘愤恨了很久，说：“如果有朝一日谁富贵了，可不要相互忘记。”',
        annotations: [
          { keyword: '辍耕', category: 'shengciZhuyin', explanation: 'chuò，停止耕作。' },
          { keyword: '之', category: 'yiciDuoyi', explanation: '动词，去，往。' },
          { keyword: '无', category: 'tongjia', explanation: '同“毋”，不要。' }
        ]
      },
      {
        id: 'cssj-3',
        original: '发闾左適戍渔阳九百人，屯大泽乡。陈胜、吴广皆次当行，为屯长。会天大雨，道不通，度已失期。失期，法皆斩。',
        translation: '征发贫苦贫民九百人去戍守渔阳，驻扎在大泽乡。陈胜、吴广都被编在戍卒队伍中，担任屯长。正碰上下大雨，道路不通，估计已经误了期限。误了期限，按秦律都要斩首。',
        annotations: [
          { keyword: '適戍', category: 'tongjia', explanation: 'zhé，同“谪”，强迫戍守。' },
          { keyword: '度', category: 'shengciZhuyin', explanation: 'duó，估计，推测。' }
        ]
      },
      {
        id: 'cssj-4',
        original: '陈胜、吴广乃谋曰：“今亡亦死，举大计亦死；等死，死国可乎？”',
        translation: '陈胜、吴广于是商量说：“现在逃跑也是死，发动起义也是死；同样是死，为国事而死可以吗？”',
        annotations: [
          { keyword: '亡', category: 'gujin', explanation: '古义：逃跑；今义：死亡。' },
          { keyword: '等', category: 'gujin', explanation: '古义：同样，一样；今义：等候。' }
        ]
      },
      {
        id: 'cssj-5',
        original: '今诚以吾众诈自称公子扶苏、项燕，为天下唱，宜多应者。',
        translation: '现在如果把我们这些人冒充公子扶苏和项燕的队伍，向天下倡导起义，应当有很多人响应。',
        annotations: [
          { keyword: '唱', category: 'tongjia', explanation: '同“倡”，首发，倡导。' },
          { keyword: '以', category: 'tongjia', explanation: '“固以怪之矣”中“以”同“已”，已经。' }
        ]
      },
      {
        id: 'cssj-6',
        original: '乃丹书帛曰“大楚兴，陈胜王”，置人所罾鱼腹中。卒买鱼烹食，得鱼腹中书，固以怪之矣。',
        translation: '于是用朱砂在绸绢上写“大楚兴，陈胜王”，放在别人捕到的鱼肚子里面。士兵买鱼烧着吃，发现鱼肚子里的丝绢帛书，本来就已经对此感到奇怪了。',
        annotations: [
          { keyword: '罾', category: 'shengciZhuyin', explanation: 'zēng，名词作动词，用网捕鱼。' },
          { keyword: '以', category: 'tongjia', explanation: '同“已”，已经。' }
        ]
      },
      {
        id: 'cssj-7',
        original: '又间令吴广之次所旁丛祠中，夜篝火，狐鸣呼曰：“大楚兴，陈胜王。”卒皆夜惊恐。旦日，卒中往往语，皆指目陈胜。',
        translation: '又暗中派吴广到驻地旁边的丛林神庙里，夜里点燃篝火，装作狐狸号叫着喊道：“大楚兴，陈胜王。”士兵们整夜都惊慌害怕。第二天，士兵们到处私下议论，都指指点点注视着陈胜。',
        annotations: [
          { keyword: '间', category: 'gujin', explanation: '古义：暗中；今义：中间。' },
          { keyword: '往往', category: 'gujin', explanation: '古义：到处；今义：常常。' },
          { keyword: '指目', category: 'cileiHuoyong', explanation: '“目”名词作动词，用眼睛看。' }
        ]
      },
      {
        id: 'cssj-8',
        original: '且壮士不死即已，死即举大名耳，王侯将相宁有种乎！为坛而盟，祭以尉首。',
        translation: '况且壮士不死便罢，要死就要成就伟大的名声啊，王侯将相难道有天生的贵种吗！筑起高台并对天盟誓，用两个军官的头祭祀。',
        annotations: [
          { keyword: '祭以尉首', category: 'teshuJushi', explanation: '状语后置，正常语序为“以尉首祭”。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'cssj-zy-1', word: '阳夏', pinyin: 'jiǎ', note: '夏 jiǎ：地名' },
        { id: 'cssj-zy-2', word: '辍耕', pinyin: 'chuò', note: '辍 chuò：停止' },
        { id: 'cssj-zy-3', word: '鸿鹄', pinyin: 'hú', note: '鹄 hú：天鹅，比喻大志' },
        { id: 'cssj-zy-4', word: '適戍', pinyin: 'zhé', note: '適 zhé：同“谪”，强迫' },
        { id: 'cssj-zy-5', word: '度已失期', pinyin: 'duó', note: '度 duó：估计' },
        { id: 'cssj-zy-6', word: '数谏故', pinyin: 'shuò', note: '数 shuò：屡次' },
        { id: 'cssj-zy-7', word: '置人所罾鱼腹中', pinyin: 'zēng', note: '罾 zēng：鱼网，网捕' },
        { id: 'cssj-zy-8', word: '间令', pinyin: 'jiàn', note: '间 jiàn：暗中' },
        { id: 'cssj-zy-9', word: '忿恚', pinyin: 'fèn huì', note: '恚 huì：恼怒' },
        { id: 'cssj-zy-10', word: '社稷', pinyin: 'jì', note: '稷 jì：谷神，国家' },
        { id: 'cssj-zy-11', word: '被坚执锐', pinyin: 'pī', note: '被 pī：通“披”，穿着' }
      ],
      tongjia: [
        { id: 'cssj-tj-1', char: '適', originalChar: '谪', meaning: '强迫，贬谪', sentence: '发闾左適戍渔阳九百人' },
        { id: 'cssj-tj-2', char: '唱', originalChar: '倡', meaning: '首发，倡导', sentence: '为天下唱' },
        { id: 'cssj-tj-3', char: '以', originalChar: '已', meaning: '已经', sentence: '固以怪之矣' },
        { id: 'cssj-tj-4', char: '被', originalChar: '披', meaning: '穿', sentence: '将军身被坚执锐' },
        { id: 'cssj-tj-5', char: '指', originalChar: '旨', meaning: '目的，用意', sentence: '卜者知其指意' },
        { id: 'cssj-tj-6', char: '无', originalChar: '毋', meaning: '不要', sentence: '苟富贵，无相忘' }
      ],
      gujin: [
        { id: 'cssj-gj-1', word: '或', ancientMeaning: '有的人', modernMeaning: '或者', sentence: '或以为死，或以为亡' },
        { id: 'cssj-gj-2', word: '豪杰', ancientMeaning: '当地有声望地位的人', modernMeaning: '才能出众的人', sentence: '号令召三老、豪杰与皆来会计事' },
        { id: 'cssj-gj-3', word: '会计', ancientMeaning: '聚会商议', modernMeaning: '管理财务账目人员', sentence: '与皆来会计事' },
        { id: 'cssj-gj-4', word: '亡', ancientMeaning: '逃跑', modernMeaning: '死亡', sentence: '今亡亦死' },
        { id: 'cssj-gj-5', word: '等', ancientMeaning: '同样，一样', modernMeaning: '等候', sentence: '等死，死国可乎' },
        { id: 'cssj-gj-6', word: '往往', ancientMeaning: '到处', modernMeaning: '经常，常常', sentence: '卒中往往语' },
        { id: 'cssj-gj-7', word: '间', ancientMeaning: '暗中', modernMeaning: '中间', sentence: '又间令吴广之次所旁丛祠中' }
      ],
      yiciDuoyi: [
        {
          id: 'cssj-yc-1',
          word: '之',
          meanings: [
            { meaning: '动词，去，往', sentence: '辍耕之垄上', isCurrentArticle: true },
            { meaning: '助词，凑足音节', sentence: '怅恨久之', isCurrentArticle: true },
            { meaning: '助词，的', sentence: '鸿鹄之志', isCurrentArticle: true },
            { meaning: '代词，代扶苏', sentence: '二世杀之', isCurrentArticle: true }
          ]
        },
        {
          id: 'cssj-yc-2',
          word: '为',
          meanings: [
            { meaning: '是', sentence: '若为佣耕', isCurrentArticle: true },
            { meaning: '替', sentence: '为天下唱', isCurrentArticle: true },
            { meaning: '筑，建', sentence: '为坛而盟', isCurrentArticle: true }
          ]
        },
        {
          id: 'cssj-yc-3',
          word: '以',
          meanings: [
            { meaning: '因为', sentence: '扶苏以数谏故', isCurrentArticle: true },
            { meaning: '同“已”，已经', sentence: '固以怪之矣', isCurrentArticle: true },
            { meaning: '来', sentence: '以激怒其众', isCurrentArticle: true }
          ]
        },
        {
          id: 'cssj-yc-4',
          word: '故',
          meanings: [
            { meaning: '缘故', sentence: '扶苏以数谏故', isCurrentArticle: true },
            { meaning: '故意', sentence: '广故数言欲亡', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'cssj-cl-1', word: '苦', type: '形容词意动用法', usageMeaning: '以……为苦', sentence: '天下苦秦久矣' },
        { id: 'cssj-cl-2', word: '罾', type: '名词作动词', usageMeaning: '用网捕', sentence: '置人所罾鱼腹中' },
        { id: 'cssj-cl-3', word: '目', type: '名词作动词', usageMeaning: '用眼睛看，注视', sentence: '皆指目陈胜' },
        { id: 'cssj-cl-4', word: '坚/锐', type: '形容词作名词', usageMeaning: '坚固的铁甲、锐利的兵刃', sentence: '将军身被坚执锐' },
        { id: 'cssj-cl-5', word: '忿恚', type: '动词使动用法', usageMeaning: '使……恼怒', sentence: '忿恚尉' },
        { id: 'cssj-cl-6', word: '笞', type: '名词作动词', usageMeaning: '用竹板鞭子打', sentence: '尉果笞广' }
      ],
      wenyanXuci: [
        {
          id: 'cssj-xc-1',
          word: '而',
          functions: [
            { role: '连词，表修饰', meaning: '连接状语与动词', sentence: '佣者笑而应曰' },
            { role: '连词，表转折', meaning: '然而，但是', sentence: '而戍死者固十六七' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'cssj-js-1', type: '判断句', sentence: '陈胜者，阳城人也', translation: '陈胜是阳城人。（“……者，……也”表判断）' },
        { id: 'cssj-js-2', type: '判断句', sentence: '当立者乃公子扶苏', translation: '应当立为皇帝的其实是公子扶苏。（“乃”表判断）' },
        { id: 'cssj-js-3', type: '倒装句', subType: '状语后置', sentence: '祭以尉首', translation: '用两个军官的头颅祭祀。（正常语序为“以尉首祭”）' },
        { id: 'cssj-js-4', type: '被动句', sentence: '士卒多为用者', translation: '士卒大多愿意为他出力。（“为”表被动）' },
        { id: 'cssj-js-5', type: '省略句', sentence: '（陈胜）尝与人佣耕', translation: '（陈胜）曾经受雇给人家耕田。' }
      ],
      gudingJiegou: []
    }
  },

  // 7. 《出师表》诸葛亮
  {
    id: 'g9-v2-07',
    title: '出师表',
    author: '诸葛亮',
    dynasty: '三国·蜀汉',
    grade: 'grade9',
    volume: 'vol2',
    genre: '奏议散文',
    intro: '《出师表》是三国时期蜀汉丞相诸葛亮在北伐曹魏前写给后主刘禅的著名奏章。诸葛亮以恳切真挚的言辞，劝勉刘禅开张圣听、严明赏罚、亲贤远佞，回顾了自己受恩先帝、创业维艰的历程，表达了“鞠躬尽瘁，死而后已”报答先帝、效忠陛下的深厚忠忱。',
    paragraphs: [
      '先帝创业未半而中道崩殂，今天下三分，益州疲弊，此诚危急存亡之秋也。然侍卫之臣不懈于内，忠志之士忘身于外者，盖追先帝之殊遇，欲报之于陛下也。诚宜开张圣听，以光先帝遗德，恢弘志士之气，不宜妄自菲薄，引喻失义，以塞忠谏之路也。',
      '宫中府中，俱为一体，陟罚臧否，不宜异同。若有作奸犯科及为忠善者，宜付有司论其刑赏，以昭陛下平明之理，不宜偏私，使内外异法也。',
      '侍中、侍郎郭攸之、费祎、董允等，此皆良实，志虑忠纯，是以先帝简拔以遗陛下。愚以为宫中之事，事无大小，悉以咨之，然后施行，必能裨补阙漏，有所广益。将军向宠，性行淑均，晓畅军事，试用于昔日，先帝称之曰能，是以众议举宠为督。愚以为营中之事，悉以咨之，必能使行阵和睦，优劣得所。',
      '亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。先帝在时，每与臣论此事，未尝不叹息痛恨于桓、灵也。侍中、尚书、长史、参军，此悉贞良死节之臣，愿陛下亲之信之，则汉室之隆，可计日而待也。',
      '臣本布衣，躬耕于南阳，苟全性命于乱世，不求闻达于诸侯。先帝不以臣卑鄙，猥自枉屈，三顾臣于草庐之中，咨臣以当世之事，由是感激，遂许先帝以驱驰。后值倾覆，受任于败军之际，奉命于危难之间，尔来二十有一年矣。',
      '先帝知臣谨慎，故临崩寄臣以大事也。受命以来，夙夜忧叹，恐托付不效，以伤先帝之明，故五月渡泸，深入不毛。今南方已定，兵甲已足，当奖率三军，北定中原，庶竭驽钝，攘除奸凶，兴复汉室，还于旧都。此臣所以报先帝而忠陛下之职分也。至于斟酌损益，进尽忠言，则攸之、祎、允之任也。',
      '愿陛下托臣以讨贼兴复之效，不效，则治臣之罪，以告先帝之灵。若无兴德之言，则责攸之、祎、允等之慢，以彰其咎；陛下亦宜自谋，以咨诹善道，察纳雅言，深追先帝遗诏。臣不胜受恩感激。今当远离，临表涕零，不知所言。'
    ],
    sentencePairs: [
      {
        id: 'csb-1',
        original: '先帝创业未半而中道崩殂，今天下三分，益州疲弊，此诚危急存亡之秋也。',
        translation: '先帝开创帝业还未完成一半，就在半途逝世了。现在天下分裂为三国，蜀汉民力疲惫财力困窘，这确实是危急存亡的关键时刻啊。',
        annotations: [
          { keyword: '崩殂', category: 'shengciZhuyin', explanation: 'cú，死。' },
          { keyword: '疲弊', category: 'shengciZhuyin', explanation: 'bì，疲惫困乏。' },
          { keyword: '秋', category: 'gujin', explanation: '古义：时候；今义：秋季。' },
          { keyword: '此诚危急存亡之秋也', category: 'teshuJushi', explanation: '判断句，“……也”表判断。' }
        ]
      },
      {
        id: 'csb-2',
        original: '诚宜开张圣听，以光先帝遗德，恢弘志士之气，不宜妄自菲薄，引喻失义，以塞忠谏之路也。',
        translation: '确实应该广泛听取臣民意见，来发扬光大先帝遗留的美德，振奋鼓舞志士们的士气，不应当随便看轻自己，说话引证不合大义，以致堵塞了忠臣进谏的言路。',
        annotations: [
          { keyword: '开张', category: 'gujin', explanation: '古义：扩大；今义：开业。' },
          { keyword: '光', category: 'cileiHuoyong', explanation: '名词作动词，发扬光大。' },
          { keyword: '恢弘', category: 'cileiHuoyong', explanation: '形容词作动词，发扬扩大。' },
          { keyword: '妄自菲薄', category: 'shengciZhuyin', explanation: 'fěi bó，轻视看不起自己。' },
          { keyword: '引喻失义', category: 'gujin', explanation: '义：古义为适宜、恰当；今义为正义。' },
          { keyword: '塞', category: 'shengciZhuyin', explanation: 'sè，阻塞。' }
        ]
      },
      {
        id: 'csb-3',
        original: '侍中、侍郎郭攸之、费祎、董允等，此皆良实，志虑忠纯，是以先帝简拔以遗陛下。',
        translation: '侍中郭攸之、费祎，侍郎董允等人，这都是忠良诚实的人，志向心思忠诚纯正，因此先帝选拔出来留给陛下。',
        annotations: [
          { keyword: '费祎', category: 'shengciZhuyin', explanation: 'yī，人名。' },
          { keyword: '良实', category: 'cileiHuoyong', explanation: '形容词作名词，忠良诚实的人。' },
          { keyword: '遗', category: 'shengciZhuyin', explanation: 'wèi，给予、赠送。' },
          { keyword: '是以', category: 'gudingJiegou', explanation: '固定结构，因此。' }
        ]
      },
      {
        id: 'csb-4',
        original: '愚以为宫中之事，事无大小，悉以咨之，然后施行，必能裨补阙漏，有所广益。',
        translation: '我认为皇宫之中的事情，事情无论大小，都拿来向他们征询，然后去执行，一定能够弥补缺失疏漏，取得更多成效。',
        annotations: [
          { keyword: '裨补阙漏', category: 'shengciZhuyin', explanation: 'bì quē，裨补：补助；阙：同“缺”，缺点漏洞。' },
          { keyword: '阙', category: 'tongjia', explanation: '同“缺”，缺失、缺点。' }
        ]
      },
      {
        id: 'csb-5',
        original: '亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。',
        translation: '亲近贤臣，疏远奸佞小人，这是前汉能够兴盛发达的原因；亲近小人，疏远贤臣，这是后汉衰微倾覆的原因。',
        annotations: [
          { keyword: '亲/远', category: 'cileiHuoyong', explanation: '形容词作动词，亲近、疏远。' },
          { keyword: '所以', category: 'yiciDuoyi', explanation: '……的原因。' },
          { keyword: '倾颓', category: 'shengciZhuyin', explanation: 'tuí，衰败倾覆。' },
          { keyword: '痛恨', category: 'gujin', explanation: '古义：痛心遗憾；今义：深切憎恨。' }
        ]
      },
      {
        id: 'csb-6',
        original: '臣本布衣，躬耕于南阳，苟全性命于乱世，不求闻达于诸侯。先帝不以臣卑鄙，猥自枉屈，三顾臣于草庐之中。',
        translation: '我本来是个平民，在南阳亲自耕种田地，只求在乱世中保全性命，不谋求在诸侯中扬名显贵。先帝不嫌弃我身份低微见识短浅，降低身份委屈自己，三次到草庐中来拜访我。',
        annotations: [
          { keyword: '布衣', category: 'gujin', explanation: '古义：平民；今义：布衣服。' },
          { keyword: '卑鄙', category: 'gujin', explanation: '古义：身份低微、见识短浅；今义：品行恶劣。' },
          { keyword: '猥', category: 'shengciZhuyin', explanation: 'wěi，辱，表示降低身份。' },
          { keyword: '苟全性命于乱世', category: 'teshuJushi', explanation: '状语后置，正常语序为“于乱世苟全性命”。' }
        ]
      },
      {
        id: 'csb-7',
        original: '受任于败军之际，奉命于危难之间，尔来二十有一年矣。',
        translation: '在兵败溃退的时候接受重任，在危急患难的关头奉命出使，从那时到现在已经有二十一年了。',
        annotations: [
          { keyword: '受任于败军之际', category: 'teshuJushi', explanation: '状语后置。' },
          { keyword: '有', category: 'tongjia', explanation: '同“又”，整数与零数之间。' }
        ]
      },
      {
        id: 'csb-8',
        original: '当奖率三军，北定中原，庶竭驽钝，攘除奸凶，兴复汉室，还于旧都。此臣所以报先帝而忠陛下之职分也。',
        translation: '应当激励率领全军将士，北伐平定中原地区，希望竭尽我平庸的才能，铲除奸邪凶顽的贼寇，复兴汉朝基业，迁回旧都洛阳。这是我用来报答先帝并且效忠陛下的职责本分啊。',
        annotations: [
          { keyword: '北', category: 'cileiHuoyong', explanation: '名词作状语，向北。' },
          { keyword: '驽钝', category: 'shengciZhuyin', explanation: 'nú，平庸的才能。' },
          { keyword: '攘除', category: 'shengciZhuyin', explanation: 'rǎng，排除、铲除。' },
          { keyword: '奸凶', category: 'cileiHuoyong', explanation: '形容词作名词，奸邪凶恶的人。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'csb-zy-1', word: '崩殂', pinyin: 'cú', note: '殂 cú：死' },
        { id: 'csb-zy-2', word: '疲弊', pinyin: 'bì', note: '弊 bì：困乏、匮乏' },
        { id: 'csb-zy-3', word: '恢弘', pinyin: 'hóng', note: '弘 hóng：扩大' },
        { id: 'csb-zy-4', word: '妄自菲薄', pinyin: 'fěi bó', note: '菲 fěi，薄 bó：微薄，轻视' },
        { id: 'csb-zy-5', word: '以塞忠谏之路', pinyin: 'sè', note: '塞 sè：堵塞' },
        { id: 'csb-zy-6', word: '郭攸之', pinyin: 'yōu', note: '攸 yōu：人名' },
        { id: 'csb-zy-7', word: '费祎', pinyin: 'yī', note: '祎 yī：人名' },
        { id: 'csb-zy-8', word: '裨补阙漏', pinyin: 'bì quē', note: '裨 bì（弥补），阙 quē（缺失）' },
        { id: 'csb-zy-9', word: '行阵', pinyin: 'háng', note: '行 háng：军队行列' },
        { id: 'csb-zy-10', word: '倾颓', pinyin: 'tuí', note: '颓 tuí：衰败倒塌' },
        { id: 'csb-zy-11', word: '猥自枉屈', pinyin: 'wěi', note: '猥 wěi：谦辞，辱' },
        { id: 'csb-zy-12', word: '驽钝', pinyin: 'nú', note: '驽 nú：劣马，比喻才能平庸' },
        { id: 'csb-zy-13', word: '攘除', pinyin: 'rǎng', note: '攘 rǎng：排除、铲除' },
        { id: 'csb-zy-14', word: '以遗陛下', pinyin: 'wèi', note: '遗 wèi：给予' },
        { id: 'csb-zy-15', word: '咨诹', pinyin: 'zōu', note: '诹 zōu：询问、征求意见' }
      ],
      tongjia: [
        { id: 'csb-tj-1', char: '阙', originalChar: '缺', meaning: '缺失，缺点漏洞', sentence: '必能裨补阙漏' },
        { id: 'csb-tj-2', char: '有', originalChar: '又', meaning: '用于整数和零数之间', sentence: '尔来二十有一年矣' }
      ],
      gujin: [
        { id: 'csb-gj-1', word: '卑鄙', ancientMeaning: '身份低微，见识短浅', modernMeaning: '品行恶劣', sentence: '先帝不以臣卑鄙' },
        { id: 'csb-gj-2', word: '开张', ancientMeaning: '扩大', modernMeaning: '店铺开业', sentence: '诚宜开张圣听' },
        { id: 'csb-gj-3', word: '义', ancientMeaning: '适宜、恰当', modernMeaning: '正义、意义', sentence: '引喻失义' },
        { id: 'csb-gj-4', word: '秋', ancientMeaning: '时候，关键时刻', modernMeaning: '秋天，秋季', sentence: '此诚危急存亡之秋也' },
        { id: 'csb-gj-5', word: '痛恨', ancientMeaning: '痛心遗憾', modernMeaning: '深切憎恨', sentence: '未尝不叹息痛恨于桓、灵也' },
        { id: 'csb-gj-6', word: '布衣', ancientMeaning: '平民', modernMeaning: '布做的衣服', sentence: '臣本布衣' }
      ],
      yiciDuoyi: [
        {
          id: 'csb-yc-1',
          word: '遗',
          meanings: [
            { meaning: '遗留', sentence: '以光先帝遗德', isCurrentArticle: true },
            { meaning: '给予', sentence: '以遗陛下', isCurrentArticle: true }
          ]
        },
        {
          id: 'csb-yc-2',
          word: '效',
          meanings: [
            { meaning: '成效', sentence: '恐托付不效', isCurrentArticle: true },
            { meaning: '任务，重任', sentence: '愿陛下托臣以讨贼兴复之效', isCurrentArticle: true }
          ]
        },
        {
          id: 'csb-yc-3',
          word: '所以',
          meanings: [
            { meaning: '……的原因', sentence: '此先汉所以兴隆也', isCurrentArticle: true },
            { meaning: '用来……的', sentence: '此臣所以报先帝而忠陛下之职分也', isCurrentArticle: true }
          ]
        },
        {
          id: 'csb-yc-4',
          word: '于',
          meanings: [
            { meaning: '在', sentence: '躬耕于南阳', isCurrentArticle: true },
            { meaning: '向，在……之中', sentence: '不求闻达于诸侯', isCurrentArticle: true },
            { meaning: '到', sentence: '还于旧都', isCurrentArticle: true }
          ]
        },
        {
          id: 'csb-yc-5',
          word: '以',
          meanings: [
            { meaning: '来', sentence: '以光先帝遗德', isCurrentArticle: true },
            { meaning: '以致', sentence: '以塞忠谏之路也', isCurrentArticle: true },
            { meaning: '因为', sentence: '先帝不以臣卑鄙', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'csb-cl-1', word: '光', type: '名词作动词', usageMeaning: '发扬光大', sentence: '以光先帝遗德' },
        { id: 'csb-cl-2', word: '恢弘', type: '形容词作动词', usageMeaning: '发扬扩大', sentence: '恢弘志士之气' },
        { id: 'csb-cl-3', word: '亲/远', type: '形容词作动词', usageMeaning: '亲近、疏远', sentence: '亲贤臣，远小人' },
        { id: 'csb-cl-4', word: '良实', type: '形容词作名词', usageMeaning: '善良诚实的人', sentence: '此皆良实' },
        { id: 'csb-cl-5', word: '奸凶', type: '形容词作名词', usageMeaning: '奸邪凶恶的人', sentence: '攘除奸凶' },
        { id: 'csb-cl-6', word: '北', type: '名词作状语', usageMeaning: '向北', sentence: '北定中原' }
      ],
      wenyanXuci: [
        {
          id: 'csb-xc-1',
          word: '之',
          functions: [
            { role: '助词，的', meaning: '结构助词', sentence: '危急存亡之秋' },
            { role: '助词，的', meaning: '结构助词', sentence: '以塞忠谏之路也' },
            { role: '代词，代贤臣', meaning: '人称代词', sentence: '愿陛下亲之信之' }
          ]
        },
        {
          id: 'csb-xc-2',
          word: '而',
          functions: [
            { role: '连词，表并列', meaning: '并列', sentence: '报先帝而忠陛下' },
            { role: '连词，表修饰', meaning: '修饰', sentence: '可计日而待也' }
          ]
        },
        {
          id: 'csb-xc-3',
          word: '则',
          functions: [
            { role: '连词，那么', meaning: '假设顺承', sentence: '则汉室之隆' },
            { role: '连词，就', meaning: '就', sentence: '则责攸之、祎、允等之慢' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'csb-js-1', type: '判断句', sentence: '此诚危急存亡之秋也', translation: '这确实是危急存亡的关键时刻啊。（“……也”表判断）' },
        { id: 'csb-js-2', type: '判断句', sentence: '此皆良实', translation: '这些都是忠良诚实的人。（语意直接肯定判断）' },
        { id: 'csb-js-3', type: '倒装句', subType: '状语后置', sentence: '苟全性命于乱世', translation: '在乱世中苟且保全性命。（正常语序为“于乱世苟全性命”）' },
        { id: 'csb-js-4', type: '倒装句', subType: '状语后置', sentence: '不求闻达于诸侯', translation: '不谋求在诸侯中扬名做官。（正常语序为“于诸侯不求闻达”）' },
        { id: 'csb-js-5', type: '倒装句', subType: '状语后置', sentence: '受任于败军之际', translation: '在兵败溃退的时候接受重任。（正常语序为“于败军之际受任”）' },
        { id: 'csb-js-6', type: '省略句', sentence: '（陛下）诚宜开张圣听', translation: '（陛下）确实应该广泛听取臣民的意见。' },
        { id: 'csb-js-7', type: '省略句', sentence: '（臣）躬耕于南阳', translation: '（我）在南阳亲自耕种田地。' }
      ],
      gudingJiegou: [
        { id: 'csb-gd-1', structure: '是以', meaning: '固定结构，可译为“因此”', sentence: '是以先帝简拔以遗陛下' }
      ]
    }
  }
];
