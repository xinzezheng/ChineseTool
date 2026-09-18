import { Article } from '../types';

export const GRADE8_VOL1_ARTICLES: Article[] = [
  // 1. 《三峡》郦道元
  {
    id: 'g8-v1-01',
    title: '三峡',
    author: '郦道元',
    dynasty: '北魏',
    grade: 'grade8',
    volume: 'vol1',
    genre: '山水游记',
    intro: '《三峡》节选自北魏地理学家郦道元的《水经注·江水》。作者以清丽雄浑的笔调，描绘了长江三峡四季壮丽秀拔的自然山水景象，展示了夏水的迅猛湍急，春冬的清荣峻茂，秋天的林寒涧肃，情景交融，回味无穷。',
    paragraphs: [
      '自三峡七百里中，两岸连山，略无阙处。重岩叠嶂，隐天蔽日，自非亭午夜分，不见曦月。',
      '至于夏水襄陵，沿溯阻绝。或王命急宣，有时朝发白帝，暮到江陵，其间千二百里，虽乘奔御风，不以疾也。',
      '春冬之时，则素湍绿潭，回清倒影，绝𪩘多生怪柏，悬泉瀑布，飞漱其间，清荣峻茂，良多趣味。',
      '每至晴初霜旦，林寒涧肃，常有高猿长啸，属引凄异，空谷传响，哀转久绝。故渔者歌曰：“巴东三峡巫峡长，猿鸣三声泪沾裳。”'
    ],
    sentencePairs: [
      {
        id: 'sx-1',
        original: '自三峡七百里中，两岸连山，略无阙处。',
        translation: '在七百里长的三峡当中，两岸重重叠叠都是相连的高山，完全没有中断缺口的地方。',
        annotations: [
          { keyword: '自', category: 'yiciDuoyi', explanation: '介词，在。' },
          { keyword: '阙', category: 'tongjia', explanation: '同“缺”，空隙、缺口。' }
        ]
      },
      {
        id: 'sx-2',
        original: '重岩叠嶂，隐天蔽日，自非亭午夜分，不见曦月。',
        translation: '重重叠叠的岩石和峰峦把天空和太阳都遮蔽了。如果不是正午和半夜，连太阳和月亮都看不见。',
        annotations: [
          { keyword: '自', category: 'yiciDuoyi', explanation: '连词，假如，如果。' }
        ]
      },
      {
        id: 'sx-3',
        original: '至于夏水襄陵，沿溯阻绝。',
        translation: '到了夏天江水漫上山陵的时候，顺流而下和逆流而上的航道都被阻断隔绝了。',
        annotations: [
          { keyword: '至于', category: 'gujin', explanation: '古义：到了；今义：连词，表示另提一事。' },
          { keyword: '绝', category: 'yiciDuoyi', explanation: '动词，断绝。' }
        ]
      },
      {
        id: 'sx-4',
        original: '或王命急宣，有时朝发白帝，暮到江陵，其间千二百里，虽乘奔御风，不以疾也。',
        translation: '有时皇帝的命令需要急速传达，早晨从白帝城出发，傍晚就到了江陵，这中间相距一千二百多里，即使骑着奔驰的骏马驾着长风，也没有这么快。',
        annotations: [
          { keyword: '或', category: 'gujin', explanation: '古义：有时；今义：或者。' },
          { keyword: '奔', category: 'cileiHuoyong', explanation: '动词作名词，飞奔的马。' },
          { keyword: '虽', category: 'gujin', explanation: '古义：即使；今义：虽然。' }
        ]
      },
      {
        id: 'sx-5',
        original: '春冬之时，则素湍绿潭，回清倒影，绝𪩘多生怪柏，悬泉瀑布，飞漱其间，清荣峻茂，良多趣味。',
        translation: '在春冬两个季节，则是雪白的急流和碧绿的深潭，回旋的清波倒映着各种景物的影子。极高的山峰上大多生长着姿态奇特的柏树，悬挂的泉水瀑布飞流冲荡在其中，水清、树荣、山高、草茂，实在有许多趣味。',
        annotations: [
          { keyword: '绝', category: 'yiciDuoyi', explanation: '形容词，极高的。' },
          { keyword: '清', category: 'cileiHuoyong', explanation: '形容词作名词，清波。' },
          { keyword: '清荣峻茂', category: 'teshuJushi', explanation: '省略句，分别省略了主语水、树、山、草。' }
        ]
      },
      {
        id: 'sx-6',
        original: '每至晴初霜旦，林寒涧肃，常有高猿长啸，属引凄异，空谷传响，哀转久绝。',
        translation: '每到秋雨初晴或降霜的早晨，树林山涧一片清凉萧瑟，常常有高处的猿猴放声长叫，声音连续不断，凄凉怪异，空旷的山谷传来回声，悲哀婉转很久才消失。',
        annotations: [
          { keyword: '空谷', category: 'cileiHuoyong', explanation: '名词作状语，从空旷的山谷。' },
          { keyword: '绝', category: 'yiciDuoyi', explanation: '动词，消失。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        {
          id: 'sx-tj-1',
          char: '阙',
          originalChar: '缺',
          meaning: '空隙、缺口',
          sentence: '两岸连山，略无阙处'
        }
      ],
      gujin: [
        {
          id: 'sx-gj-1',
          word: '或',
          ancientMeaning: '有时',
          modernMeaning: '或者',
          sentence: '或王命急宣'
        },
        {
          id: 'sx-gj-2',
          word: '虽',
          ancientMeaning: '即使',
          modernMeaning: '虽然',
          sentence: '虽乘奔御风，不以疾也'
        },
        {
          id: 'sx-gj-3',
          word: '至于',
          ancientMeaning: '动词“至”和介词“于”，意为“到了”',
          modernMeaning: '连词，表示另提一事',
          sentence: '至于夏水襄陵'
        }
      ],
      yiciDuoyi: [
        {
          id: 'sx-yc-1',
          word: '自',
          meanings: [
            { meaning: '介词，在', sentence: '自三峡七百里中', isCurrentArticle: true },
            { meaning: '连词，假如，如果', sentence: '自非亭午夜分', isCurrentArticle: true }
          ]
        },
        {
          id: 'sx-yc-2',
          word: '绝',
          meanings: [
            { meaning: '动词，断绝', sentence: '沿溯阻绝', isCurrentArticle: true },
            { meaning: '形容词，极高的', sentence: '绝𪩘多生怪柏', isCurrentArticle: true },
            { meaning: '动词，消失', sentence: '哀转久绝', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        {
          id: 'sx-ch-1',
          word: '奔',
          type: '动词作名词',
          usageMeaning: '飞奔的马',
          sentence: '虽乘奔御风'
        },
        {
          id: 'sx-ch-2',
          word: '清',
          type: '形容词作名词',
          usageMeaning: '清波',
          sentence: '回清倒影'
        },
        {
          id: 'sx-ch-3',
          word: '空谷',
          type: '名词作状语',
          usageMeaning: '从空旷的山谷',
          sentence: '空谷传响'
        }
      ],
      wenyanXuci: [
        {
          id: 'sx-xc-1',
          word: '自',
          functions: [
            { role: '介词', meaning: '在', sentence: '自三峡七百里中' },
            { role: '连词', meaning: '如果', sentence: '自非亭午夜分' }
          ]
        },
        {
          id: 'sx-xc-2',
          word: '虽',
          functions: [
            { role: '连词', meaning: '即使', sentence: '虽乘奔御风' }
          ]
        },
        {
          id: 'sx-xc-3',
          word: '其',
          functions: [
            { role: '代词', meaning: '这，这里面', sentence: '其间千二百里' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'sx-ts-1',
          type: '省略句',
          subType: '承前主语省略',
          sentence: '清荣峻茂',
          translation: '水清、树荣、山高、草茂',
          analysis: '分别省略了主语“水、树、山、草”。'
        },
        {
          id: 'sx-ts-2',
          type: '省略句',
          subType: '介词省略',
          sentence: '有时朝发白帝',
          translation: '有时早晨从白帝城出发',
          analysis: '“白帝”前省略了介词“于”，意为“从白帝城”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'sx-gd-1',
          structure: '本文无固定结构',
          sentence: '—',
          meaning: '本文暂无文言固定句式结构考点。'
        }
      ],
      shengciZhuyin: [
        { id: 'sx-zy-1', word: '郦道元', pinyin: 'lì' },
        { id: 'sx-zy-2', word: '略无阙处', pinyin: 'quē', note: '通“缺”' },
        { id: 'sx-zy-3', word: '重岩叠嶂', pinyin: 'zhàng' },
        { id: 'sx-zy-4', word: '曦月', pinyin: 'xī' },
        { id: 'sx-zy-5', word: '襄陵', pinyin: 'xiāng' },
        { id: 'sx-zy-6', word: '沿溯阻绝', pinyin: 'sù' },
        { id: 'sx-zy-7', word: '素湍绿潭', pinyin: 'tuān' },
        { id: 'sx-zy-8', word: '绝巘', pinyin: 'yǎn' },
        { id: 'sx-zy-9', word: '飞漱其间', pinyin: 'shù' },
        { id: 'sx-zy-10', word: '属引凄异', pinyin: 'zhǔ' },
        { id: 'sx-zy-11', word: '哀转久绝', pinyin: 'zhuǎn' },
        { id: 'sx-zy-12', word: '林寒涧肃', pinyin: 'jiàn' }
      ]
    }
  },

  // 2. 短文二篇（《答谢中书书》《记承天寺夜游》）
  {
    id: 'g8-v1-02',
    title: '短文二篇（答谢中书书、记承天寺夜游）',
    author: '陶弘景、苏轼',
    dynasty: '南朝齐梁 / 宋代',
    grade: 'grade8',
    volume: 'vol1',
    genre: '山水游记',
    intro: '本课包含两篇清新空灵的文言名篇。《答谢中书书》是陶弘景写给谢中书的信，描绘了宛如仙境的山川自然美景；《记承天寺夜游》是苏轼被贬黄州时所作，以月夜漫步抒发旷达超然的情怀与“闲人”自许的幽微心境。',
    paragraphs: [
      '【答谢中书书】山川之美，古来共谈。高峰入云，清流见底。两岸石壁，五色交辉。青林翠竹，四时俱备。晓雾将歇，猿鸟乱鸣；夕日欲颓，沉鳞竞跃。实是欲界之仙都。自康乐以来，未复有能与其奇者。',
      '【记承天寺夜游】元丰六年十月十二日夜，解衣欲睡，月色入户，欣然起行。念无与为乐者，遂至承天寺寻张怀民。怀民亦未寝，相与步于中庭。庭下如积水空明，水中藻、荇交横，盖竹柏影也。何夜无月？何处无竹柏？但少闲人如吾两人者耳。'
    ],
    sentencePairs: [
      {
        id: 'dw-1',
        original: '山川之美，古来共谈。',
        translation: '山河的美丽，自古以来人们都在共同谈论称赞。',
        annotations: [
          { keyword: '谈', category: 'gujin', explanation: '古义：称赞；今义：谈论。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '助词，的。' }
        ]
      },
      {
        id: 'dw-2',
        original: '两岸石壁，五色交辉。青林翠竹，四时俱备。',
        translation: '两岸的石壁色彩斑斓，交相辉映。青葱的树林和翠绿的竹子，一年四季常青。',
        annotations: [
          { keyword: '辉', category: 'cileiHuoyong', explanation: '名词作动词，辉映。' },
          { keyword: '四时', category: 'gujin', explanation: '古义：季节；今义：时间。' }
        ]
      },
      {
        id: 'dw-3',
        original: '晓雾将歇，猿鸟乱鸣；夕日欲颓，沉鳞竞跃。实是欲界之仙都。',
        translation: '清晨的薄雾将要消散，猿鸟此起彼伏地鸣叫；太阳快要落山了，潜游水中的鱼儿竞相跃出水面。这里实在是人间的仙境啊。',
        annotations: [
          { keyword: '歇', category: 'gujin', explanation: '古义：消散；今义：休息。' },
          { keyword: '颓', category: 'gujin', explanation: '古义：坠落；今义：消沉、委靡。' },
          { keyword: '实是欲界之仙都', category: 'teshuJushi', explanation: '判断句，通过语意表判断。' }
        ]
      },
      {
        id: 'dw-4',
        original: '自康乐以来，未复有能与其奇者。',
        translation: '自从谢灵运以来，再也没有人能够欣赏这种奇丽的风光了。',
        annotations: [
          { keyword: '与', category: 'yiciDuoyi', explanation: '参与，这里指欣赏。' }
        ]
      },
      {
        id: 'dw-5',
        original: '元丰六年十月十二日夜，解衣欲睡，月色入户，欣然起行。',
        translation: '元丰六年十月十二日的夜晚，我脱了衣服准备睡觉，月光照进门窗，我高兴地起来散步。',
        annotations: [
          { keyword: '户', category: 'gujin', explanation: '古义：窗（门户）；今义：住户、人家。' }
        ]
      },
      {
        id: 'dw-6',
        original: '念无与为乐者，遂至承天寺寻张怀民。怀民亦未寝，相与步于中庭。',
        translation: '想到没有可以共同游乐的人，于是到承天寺寻找张怀民。张怀民也还没有睡，我们一同在庭院中漫步。',
        annotations: [
          { keyword: '念', category: 'gujin', explanation: '古义：考虑，想到；今义：纪念，思念。' },
          { keyword: '中庭', category: 'gujin', explanation: '古义：院子里；今义：庭子中间。' },
          { keyword: '步', category: 'cileiHuoyong', explanation: '名词作动词，散步。' },
          { keyword: '相与步于中庭', category: 'teshuJushi', explanation: '倒装句，状语后置，正常语序为“相与于中庭步”。' }
        ]
      },
      {
        id: 'dw-7',
        original: '庭下如积水空明，水中藻、荇交横，盖竹柏影也。',
        translation: '庭院中的月光宛如积水般澄澈空明，水中有像水藻、荇菜交错纵横的倒影，原来是竹子和柏树的影子啊。',
        annotations: [
          { keyword: '盖', category: 'gujin', explanation: '古义：原来是，表推测原因；今义：器物上的盖子。' }
        ]
      },
      {
        id: 'dw-8',
        original: '何夜无月？何处无竹柏？但少闲人如吾两人者耳。',
        translation: '哪一夜没有月光？哪里没有竹柏？只是缺少像我们两个这样的清闲之人罢了。',
        annotations: [
          { keyword: '闲人', category: 'gujin', explanation: '古义：不追名逐利能从容留连于光景之人；今义：与事无关的人。' },
          { keyword: '但……耳', category: 'gudingJiegou', explanation: '固定结构，可译为“只是……罢了”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [],
      gujin: [
        { id: 'dw-gj-1', word: '四时', ancientMeaning: '季节', modernMeaning: '时间', sentence: '四时俱备' },
        { id: 'dw-gj-2', word: '歇', ancientMeaning: '消散', modernMeaning: '休息', sentence: '晓雾将歇' },
        { id: 'dw-gj-3', word: '颓', ancientMeaning: '坠落', modernMeaning: '消沉、委靡', sentence: '夕日欲颓' },
        { id: 'dw-gj-4', word: '谈', ancientMeaning: '称赞', modernMeaning: '谈论', sentence: '古来共谈' },
        { id: 'dw-gj-5', word: '但', ancientMeaning: '只是，只', modernMeaning: '但是，表转折的连词', sentence: '但少闲人如吾两人者耳' },
        { id: 'dw-gj-6', word: '耳', ancientMeaning: '助词，相当于“而已”“罢了”', modernMeaning: '名词，耳朵', sentence: '但少闲人如吾两人者耳' },
        { id: 'dw-gj-7', word: '闲人', ancientMeaning: '不追名逐利能从容留连于光景之人', modernMeaning: '与事无关的人', sentence: '但少闲人如吾两人者耳' },
        { id: 'dw-gj-8', word: '户', ancientMeaning: '窗（门户）', modernMeaning: '住户、人家', sentence: '月色入户' },
        { id: 'dw-gj-9', word: '念', ancientMeaning: '考虑，想到', modernMeaning: '纪念，思念', sentence: '念无与为乐者' },
        { id: 'dw-gj-10', word: '盖', ancientMeaning: '原来是，表推测原因', modernMeaning: '器物上遮盖的东西', sentence: '盖竹柏影也' },
        { id: 'dw-gj-11', word: '中庭', ancientMeaning: '院子里', modernMeaning: '庭子中间', sentence: '相与步于中庭' }
      ],
      yiciDuoyi: [
        {
          id: 'dw-yc-1',
          word: '与',
          meanings: [
            { meaning: '参与，这里指欣赏', sentence: '未复有能与其奇者（答谢中书书）', isCurrentArticle: true },
            { meaning: '介词，和、一起', sentence: '念无与为乐者（记承天寺夜游）', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'dw-ch-1', word: '辉', type: '名词作动词', usageMeaning: '辉映', sentence: '五色交辉' },
        { id: 'dw-ch-2', word: '步', type: '名词作动词', usageMeaning: '散步', sentence: '相与步于中庭' }
      ],
      wenyanXuci: [
        {
          id: 'dw-xc-1',
          word: '之',
          functions: [{ role: '助词', meaning: '的', sentence: '山川之美' }]
        },
        {
          id: 'dw-xc-2',
          word: '盖',
          functions: [{ role: '副词', meaning: '原来是', sentence: '盖竹柏影也' }]
        },
        {
          id: 'dw-xc-3',
          word: '耳',
          functions: [{ role: '语气词', meaning: '罢了', sentence: '但少闲人如吾两人者耳' }]
        }
      ],
      teshuJushi: [
        {
          id: 'dw-ts-1',
          type: '判断句',
          subType: '语意判断',
          sentence: '实是欲界之仙都',
          translation: '这里实在是人间的仙都。',
          analysis: '通过“实是”等语意表示判断。'
        },
        {
          id: 'dw-ts-2',
          type: '倒装句',
          subType: '状语后置',
          sentence: '相与步于中庭',
          translation: '一同在庭院中漫步',
          analysis: '状语后置，正常语序为“相与于中庭步”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'dw-gd-1',
          structure: '但……耳',
          sentence: '但少闲人如吾两人者耳',
          meaning: '固定结构，可译为“只是……罢了”。'
        }
      ],
      shengciZhuyin: [
        { id: 'dw-zy-1', word: '陶弘景', pinyin: 'hóng' },
        { id: 'dw-zy-2', word: '五色交辉', pinyin: 'huī' },
        { id: 'dw-zy-3', word: '晓雾将歇', pinyin: 'xiē' },
        { id: 'dw-zy-4', word: '夕日欲颓', pinyin: 'tuí' },
        { id: 'dw-zy-5', word: '沉鳞竞跃', pinyin: 'lín' },
        { id: 'dw-zy-6', word: '未复有能与其奇者', pinyin: 'yù', note: '参与，欣赏' },
        { id: 'dw-zy-7', word: '遂至承天寺', pinyin: 'suì' },
        { id: 'dw-zy-8', word: '藻荇交横', pinyin: 'zǎo xìng' },
        { id: 'dw-zy-9', word: '竹柏影', pinyin: 'bǎi' },
        { id: 'dw-zy-10', word: '相与步于中庭', pinyin: 'yǔ' }
      ]
    }
  },

  // 3. 《与朱元思书》吴均
  {
    id: 'g8-v1-03',
    title: '与朱元思书',
    author: '吴均',
    dynasty: '南朝梁',
    grade: 'grade8',
    volume: 'vol1',
    genre: '传记书信',
    intro: '南朝骈文名家吴均寄给友人朱元思的书信，以精练而富于表现力的骈文句式，描摹富春江“奇山异水，天下独绝”的胜景，寄寓了寄情山水、淡泊名利的超然心志。',
    paragraphs: [
      '风烟俱净，天山共色。从流飘荡，任意东西。自富阳至桐庐一百许里，奇山异水，天下独绝。',
      '水皆缥碧，千丈见底。游鱼细石，直视无碍。急湍甚箭，猛浪若奔。',
      '夹岸高山，皆生寒树，负势竞上，互相轩邈，争高直指，千百成峰。泉水激石，泠泠作响；好鸟相鸣，嘤嘤成韵。蝉则千转不穷，猿则百叫无绝。鸢飞戾天者，望峰息心；经纶世务者，窥谷忘反。横柯上蔽，在昼犹昏；疏条交映，有时见日。'
    ],
    sentencePairs: [
      {
        id: 'zys-1',
        original: '风烟俱净，天山共色。从流飘荡，任意东西。',
        translation: '烟雾都消散尽净，天空和群山是一样的颜色。（乘船）顺着江流漂流荡漾，听任船只向东或向西漂去。',
        annotations: [
          { keyword: '净', category: 'cileiHuoyong', explanation: '形容词用作动词，消散、散净。' },
          { keyword: '东西', category: 'cileiHuoyong', explanation: '名词作动词，向东或向西。' },
          { keyword: '（船）从流飘荡', category: 'teshuJushi', explanation: '省略句，省略主语“船”。' }
        ]
      },
      {
        id: 'zys-2',
        original: '自富阳至桐庐一百许里，奇山异水，天下独绝。',
        translation: '从富阳到桐庐一百来里水路，奇异的山水，天下独一无二。',
        annotations: [
          { keyword: '许', category: 'gujin', explanation: '古义：附在整数词之后表示约数；今义：或许、应允等。' },
          { keyword: '绝', category: 'yiciDuoyi', explanation: '副词/形容词，到了极点。' }
        ]
      },
      {
        id: 'zys-3',
        original: '水皆缥碧，千丈见底。游鱼细石，直视无碍。急湍甚箭，猛浪若奔。',
        translation: '江水都是青白色，千丈深也能看到底。游动的鱼和细小的碎石，直接看去毫无阻碍。湍急的江流比箭还要快，奔腾的巨浪就像飞奔的骏马。',
        annotations: [
          { keyword: '奔', category: 'cileiHuoyong', explanation: '动词用作名词，飞奔的马。' },
          { keyword: '甚箭', category: 'teshuJushi', explanation: '省略句，即“急湍甚（于）箭”，省略介词“于”。' }
        ]
      },
      {
        id: 'zys-4',
        original: '夹岸高山，皆生寒树，负势竞上，互相轩邈，争高直指，千百成峰。',
        translation: '江岸两边的高山，都生长着常绿苍翠的树木，山峦凭依着高峻的地势争相向上，仿佛互相竞相往高处和远处伸展，争着向高处笔直指向，形成了千百座山峰。',
        annotations: [
          { keyword: '上', category: 'cileiHuoyong', explanation: '名词用作动词，向上。' },
          { keyword: '轩邈', category: 'cileiHuoyong', explanation: '形容词用作动词，往高处或往远处伸展。' }
        ]
      },
      {
        id: 'zys-5',
        original: '鸢飞戾天者，望峰息心；经纶世务者，窥谷忘反。',
        translation: '极力追求名利飞黄腾达的人，看到这些雄奇的山峰就会平息热衷功名利禄的心；治理政务繁忙的人，看到这幽深的山谷也会流连忘返。',
        annotations: [
          { keyword: '戾', category: 'gujin', explanation: '古义：至，到达；今义：罪恶、乖张。' },
          { keyword: '息', category: 'cileiHuoyong', explanation: '使动用法，使……平息。' },
          { keyword: '经纶', category: 'gujin', explanation: '古义：筹划、治理；今义：管理政治的才能。' },
          { keyword: '反', category: 'tongjia', explanation: '同“返”，返回。' },
          { keyword: '鸢飞戾天者', category: 'teshuJushi', explanation: '倒装句，后置定语，即“飞戾天之鸢者”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'zys-tj-1', char: '转', originalChar: '啭', meaning: '鸟鸣声', sentence: '蝉则千转不穷' },
        { id: 'zys-tj-2', char: '反', originalChar: '返', meaning: '返回', sentence: '窥谷忘反' }
      ],
      gujin: [
        { id: 'zys-gj-1', word: '许', ancientMeaning: '附在整数词之后表示约数', modernMeaning: '或许、应允、赞许等', sentence: '自富阳至桐庐一百许里' },
        { id: 'zys-gj-2', word: '奔', ancientMeaning: '飞奔的马', modernMeaning: '奔跑，飞奔', sentence: '猛浪若奔' },
        { id: 'zys-gj-3', word: '经纶', ancientMeaning: '筹划、治理', modernMeaning: '规划、管理政治的才能', sentence: '经纶世务者' },
        { id: 'zys-gj-4', word: '戾', ancientMeaning: '至，到达', modernMeaning: '罪恶，乖张', sentence: '鸢飞戾天者' }
      ],
      yiciDuoyi: [
        {
          id: 'zys-yc-1',
          word: '绝',
          meanings: [
            { meaning: '到极点', sentence: '奇山异水，天下独绝', isCurrentArticle: true },
            { meaning: '断，停', sentence: '猿则百叫无绝', isCurrentArticle: true }
          ]
        },
        {
          id: 'zys-yc-2',
          word: '上',
          meanings: [
            { meaning: '向上', sentence: '负势竞上', isCurrentArticle: true },
            { meaning: '在上面', sentence: '横柯上蔽', isCurrentArticle: true }
          ]
        },
        {
          id: 'zys-yc-3',
          word: '无',
          meanings: [
            { meaning: '没有', sentence: '直视无碍', isCurrentArticle: true },
            { meaning: '不', sentence: '猿则百叫无绝', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'zys-ch-1', word: '东西', type: '名词作动词', usageMeaning: '向东或向西', sentence: '任意东西' },
        { id: 'zys-ch-2', word: '奔', type: '动词用作名词', usageMeaning: '飞奔的马', sentence: '猛浪若奔' },
        { id: 'zys-ch-3', word: '上', type: '名词用作动词', usageMeaning: '向上', sentence: '负势竞上' },
        { id: 'zys-ch-4', word: '轩邈', type: '形容词用作动词', usageMeaning: '往高处或往远处伸展', sentence: '互相轩邈' },
        { id: 'zys-ch-5', word: '息', type: '动词使动用法', usageMeaning: '使……平息', sentence: '望峰息心' },
        { id: 'zys-ch-6', word: '上', type: '名词作状语', usageMeaning: '在上面', sentence: '横柯上蔽' },
        { id: 'zys-ch-7', word: '净', type: '形容词用作动词', usageMeaning: '消散、散净', sentence: '风烟俱净' }
      ],
      wenyanXuci: [
        {
          id: 'zys-xc-1',
          word: '之',
          functions: [{ role: '结构助词', meaning: '的（鸢飞戾天者中）', sentence: '天下独绝（无之）；鸢飞戾天者' }]
        }
      ],
      teshuJushi: [
        {
          id: 'zys-ts-1',
          type: '省略句',
          subType: '省略主语与介词',
          sentence: '（船）从流飘荡，任意东西 / 急湍甚（于）箭',
          translation: '船只顺流飘荡；急流比箭还要快',
          analysis: '前者省略主语“船”，后者省略介词“于”。'
        },
        {
          id: 'zys-ts-2',
          type: '倒装句',
          subType: '定语后置',
          sentence: '鸢飞戾天者',
          translation: '飞到天上追求名利的人',
          analysis: '后置定语，正常语序应为“飞戾天之鸢者”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'zys-gd-1',
          structure: '本文无固定结构',
          sentence: '—',
          meaning: '本课无典型文言固定结构。'
        }
      ],
      shengciZhuyin: [
        { id: 'zys-zy-1', word: '缥碧', pinyin: 'piǎo' },
        { id: 'zys-zy-2', word: '急湍甚箭', pinyin: 'tuān' },
        { id: 'zys-zy-3', word: '泠泠作响', pinyin: 'líng' },
        { id: 'zys-zy-4', word: '嘤嘤成韵', pinyin: 'yīng' },
        { id: 'zys-zy-5', word: '鸢飞戾天', pinyin: 'yuān lì' },
        { id: 'zys-zy-6', word: '轩邈', pinyin: 'xuān miǎo' },
        { id: 'zys-zy-7', word: '经纶世务', pinyin: 'lún' },
        { id: 'zys-zy-8', word: '横柯上蔽', pinyin: 'kē' },
        { id: 'zys-zy-9', word: '千转不穷', pinyin: 'zhuàn', note: '通“啭”' },
        { id: 'zys-zy-10', word: '窥谷忘反', pinyin: 'kuī' }
      ]
    }
  },

  // 4. 《孟子》三章
  {
    id: 'g8-v1-04',
    title: '孟子三章',
    author: '孟子及其弟子',
    dynasty: '战国',
    grade: 'grade8',
    volume: 'vol1',
    genre: '诸子散文',
    intro: '《孟子》三章包括《得道多助，失道寡助》《富贵不能淫》《生于忧患，死于安乐》。通过层层递进的逻辑推演与精炼有力的排比论辩，集中阐述了“人和为贵”、仁政王道、大丈夫立身气节与忧患磨砺铸就大器的人生哲理。',
    paragraphs: [
      '【得道多助，失道寡助】天时不如地利，地利不如人和。三里之城，七里之郭，环而攻之而不胜。夫环而攻之，必有得天时者矣，然而不胜者，是天时不如地利也。城非不高也，池非不深也，兵革非不坚利也，米粟非不多也，委而去之，是地利不如人和也。故曰：域民不以封疆之界，固国不以山溪之险，威天下不以兵革之利。得道者多助，失道者寡助。寡助之至，亲戚畔之；多助之至，天下顺之。以天下之所顺，攻亲戚之所畔，故君子有不战，战必胜矣。',
      '【富贵不能淫】景春曰：“公孙衍、张仪岂不诚大丈夫哉？一怒而诸侯惧，安居而天下熄。”孟子曰：“是焉得为大丈夫乎？子未学礼乎？丈夫之冠也，父命之；女子之嫁也，母命之，往送之门，戒之曰：‘往之女家，必敬必戒，无违夫子！’以顺为正者，妾妇之道也。居天下之广居，立天下之正位，行天下之大道。得志，与民由之；不得志，独行其道。富贵不能淫，贫贱不能移，威武不能屈。此之谓大丈夫。”',
      '【生于忧患，死于安乐】舜发于畎亩之中，傅说举于版筑之间，胶鬲举于鱼盐之中，管夷吾举于士，孙叔敖举于海，百里奚举于市。故天将降大任于是人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为，所以动心忍性，曾益其所不能。人恒过，然后能改；困于心，衡于虑，而后作；征于色，发于声，而后喻。入则无法家拂士，出则无敌国外患者，国恒亡。然后知生于忧患而死于安乐也。'
    ],
    sentencePairs: [
      {
        id: 'mz-1',
        original: '天时不如地利，地利不如人和。',
        translation: '有利于作战的天气时令比不上有利于作战的地理形势，有利于作战的地理形势比不上众人团结一心。',
        annotations: [
          { keyword: '利', category: 'yiciDuoyi', explanation: '有利的条件。' }
        ]
      },
      {
        id: 'mz-2',
        original: '城非不高也，池非不深也，兵革非不坚利也，米粟非不多也，委而去之，是地利不如人和也。',
        translation: '城墙并不是不高，护城河并不是不深，兵器铠甲并不是不坚硬锋利，粮食并不是不多，守城者却弃城而逃，这是因为有利于作战的地理形势比不上众人团结一心。',
        annotations: [
          { keyword: '池', category: 'gujin', explanation: '古义：护城河；今义：池塘。' },
          { keyword: '兵革', category: 'gujin', explanation: '古义：兵器和铠甲；今义：士兵。' }
        ]
      },
      {
        id: 'mz-3',
        original: '故曰：域民不以封疆之界，固国不以山溪之险，威天下不以兵革之利。',
        translation: '所以说：使人民定居下来不迁到别处不能靠划定疆界，巩固国防不能靠山川的险阻，威慑天下不能靠兵器铠甲的坚利。',
        annotations: [
          { keyword: '域', category: 'cileiHuoyong', explanation: '名词作动词，限制。' },
          { keyword: '以', category: 'wenyanXuci', explanation: '凭借。' }
        ]
      },
      {
        id: 'mz-4',
        original: '寡助之至，亲戚畔之；多助之至，天下顺之。',
        translation: '帮助他的人少到了极点，内外亲属都会背叛他；帮助他的人多到了极点，天下的人都会顺从他。',
        annotations: [
          { keyword: '畔', category: 'tongjia', explanation: '同“叛”，背叛。' }
        ]
      },
      {
        id: 'mz-5',
        original: '公孙衍、张仪岂不诚大丈夫哉？',
        translation: '公孙衍、张仪难道不是真正的大丈夫吗？',
        annotations: [
          { keyword: '岂……哉', category: 'gudingJiegou', explanation: '固定结构，表反问，译为“难道不是……吗”。' },
          { keyword: '大丈夫', category: 'gujin', explanation: '古义：有志气、有作为的男子；今义：女子的配偶。' }
        ]
      },
      {
        id: 'mz-6',
        original: '往之女家，必敬必戒，无违夫子！',
        translation: '到了你的夫家，一定要恭敬，一定要谨慎，不要违背丈夫！',
        annotations: [
          { keyword: '女', category: 'tongjia', explanation: '同“汝”，你。' }
        ]
      },
      {
        id: 'mz-7',
        original: '富贵不能淫，贫贱不能移，威武不能屈。此之谓大丈夫。',
        translation: '富贵不能使他的心惑乱，贫贱不能使他的志向动摇，威武不能使他的节操屈服。这样的人才称得上大丈夫。',
        annotations: [
          { keyword: '淫', category: 'cileiHuoyong', explanation: '使动用法，使……迷惑。' },
          { keyword: '移', category: 'cileiHuoyong', explanation: '使动用法，使……动摇。' },
          { keyword: '屈', category: 'cileiHuoyong', explanation: '使动用法，使……屈服。' },
          { keyword: '此之谓大丈夫也', category: 'teshuJushi', explanation: '倒装句，宾语前置，正常语序为“此谓之大丈夫”。' }
        ]
      },
      {
        id: 'mz-8',
        original: '舜发于畎亩之中，傅说举于版筑之间，胶鬲举于鱼盐之中，管夷吾举于士……',
        translation: '舜从田野耕作之中被任用，傅说从筑墙的劳作之中被举拔，胶鬲从贩卖鱼盐中被起用，管夷吾从狱官手中获释被任用……',
        annotations: [
          { keyword: '发', category: 'gujin', explanation: '古义：被任用；今义：发送。' },
          { keyword: '举', category: 'gujin', explanation: '古义：被举拔；今义：举起。' },
          { keyword: '士', category: 'gujin', explanation: '古义：狱官；今义：男子，阶层。' },
          { keyword: '舜发于畎亩之中', category: 'teshuJushi', explanation: '被动句兼倒装句（状语后置）。' }
        ]
      },
      {
        id: 'mz-9',
        original: '故天将降大任于是人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为，所以动心忍性，曾益其所不能。',
        translation: '所以上天将要下达重大责任给这样的人，一定要先使他的内心痛苦，使他的筋骨劳累，使他忍受饥饿之苦，使他身受贫困之苦，使他做事受到阻挠扰乱，用这些来使他的心惊动，使他的性格坚忍起来，增加他所不具备的才能。',
        annotations: [
          { keyword: '苦', category: 'cileiHuoyong', explanation: '形容词使动用法，使……痛苦。' },
          { keyword: '曾', category: 'tongjia', explanation: '同“增”，增加。' },
          { keyword: '所以', category: 'gujin', explanation: '古义：用来……；今义：表因果连词。' }
        ]
      },
      {
        id: 'mz-10',
        original: '困于心，衡于虑，而后作；征于色，发于声，而后喻。入则无法家拂士，出则无敌国外患者，国恒亡。',
        translation: '内心困惑，思虑堵塞，然后才能奋起有所作为；脸色显露出来，声音抒发出来，然后才能被人了解。在国内如果没有守法度的大臣和辅佐的贤士，在国外如果没有势均力敌的国家和外部祸患，国家常常会灭亡。',
        annotations: [
          { keyword: '衡', category: 'tongjia', explanation: '同“横”，梗塞，不顺。' },
          { keyword: '拂', category: 'tongjia', explanation: '同“弼”，辅佐。' },
          { keyword: '入/出', category: 'cileiHuoyong', explanation: '名词作状语，在国内 / 在国外。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'mz-tj-1', char: '畔', originalChar: '叛', meaning: '背叛', sentence: '亲戚畔之' },
        { id: 'mz-tj-2', char: '女', originalChar: '汝', meaning: '你', sentence: '往之女家' },
        { id: 'mz-tj-3', char: '曾', originalChar: '增', meaning: '增加', sentence: '曾益其所不能' },
        { id: 'mz-tj-4', char: '衡', originalChar: '横', meaning: '梗塞，不顺', sentence: '衡于虑' },
        { id: 'mz-tj-5', char: '拂', originalChar: '弼', meaning: '辅佐', sentence: '入则无法家拂士' }
      ],
      gujin: [
        { id: 'mz-gj-1', word: '郭', ancientMeaning: '外城', modernMeaning: '姓氏', sentence: '七里之郭' },
        { id: 'mz-gj-2', word: '池', ancientMeaning: '护城河', modernMeaning: '池塘', sentence: '池非不深也' },
        { id: 'mz-gj-3', word: '兵革', ancientMeaning: '兵器铠甲', modernMeaning: '士兵', sentence: '兵革非不坚利也' },
        { id: 'mz-gj-4', word: '大丈夫', ancientMeaning: '有志气有作为的男子', modernMeaning: '女子的配偶', sentence: '公孙衍、张仪岂不诚大丈夫哉' },
        { id: 'mz-gj-5', word: '发', ancientMeaning: '被任用', modernMeaning: '发送、送出', sentence: '舜发于畎亩之中' },
        { id: 'mz-gj-6', word: '举', ancientMeaning: '被举用', modernMeaning: '举起', sentence: '傅说举于版筑之间' },
        { id: 'mz-gj-7', word: '士', ancientMeaning: '狱官', modernMeaning: '男子，士人', sentence: '管夷吾举于士' },
        { id: 'mz-gj-8', word: '是', ancientMeaning: '指示代词，这', modernMeaning: '判断词', sentence: '故天将降大任于是人也' },
        { id: 'mz-gj-9', word: '所以', ancientMeaning: '用来……', modernMeaning: '因果连词', sentence: '所以动心忍性' },
        { id: 'mz-gj-10', word: '征', ancientMeaning: '征验、表现', modernMeaning: '出征', sentence: '征于色' },
        { id: 'mz-gj-11', word: '喻', ancientMeaning: '了解、明白', modernMeaning: '比喻', sentence: '而后喻' },
        { id: 'mz-gj-12', word: '入 / 出', ancientMeaning: '在国内 / 在国外', modernMeaning: '进去 / 出去', sentence: '入则无法家拂士，出则无敌国外患' },
        { id: 'mz-gj-13', word: '然后', ancientMeaning: '这样以后', modernMeaning: '承接连词', sentence: '然后知生于忧患而死于安乐也' }
      ],
      yiciDuoyi: [
        {
          id: 'mz-yc-1',
          word: '利',
          meanings: [
            { meaning: '名词，有利的条件', sentence: '天时不如地利', isCurrentArticle: true },
            { meaning: '形容词，锐利', sentence: '兵革非不坚利也', isCurrentArticle: true }
          ]
        },
        {
          id: 'mz-yc-2',
          word: '居',
          meanings: [
            { meaning: '动词，居住', sentence: '居天下之广居（前一个居）', isCurrentArticle: true },
            { meaning: '名词，住宅', sentence: '居天下之广居（后一个居）', isCurrentArticle: true }
          ]
        },
        {
          id: 'mz-yc-3',
          word: '戒',
          meanings: [
            { meaning: '动词，告诫', sentence: '戒之曰', isCurrentArticle: true },
            { meaning: '形容词，谨慎', sentence: '必敬必戒', isCurrentArticle: true }
          ]
        },
        {
          id: 'mz-yc-4',
          word: '发',
          meanings: [
            { meaning: '被起用', sentence: '舜发于畎亩之中', isCurrentArticle: true },
            { meaning: '流露，显露', sentence: '发于声', isCurrentArticle: true }
          ]
        },
        {
          id: 'mz-yc-5',
          word: '于',
          meanings: [
            { meaning: '从', sentence: '舜发于畎亩之中', isCurrentArticle: true },
            { meaning: '给', sentence: '故天将降大任于是人也', isCurrentArticle: true },
            { meaning: '在', sentence: '困于心', isCurrentArticle: true },
            { meaning: '由于', sentence: '生于忧患', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'mz-ch-1', word: '域', type: '名词作动词', usageMeaning: '限制', sentence: '域民不以封疆之界' },
        { id: 'mz-ch-2', word: '冠', type: '名词作动词', usageMeaning: '行冠礼', sentence: '丈夫之冠也' },
        { id: 'mz-ch-3', word: '淫', type: '动词使动用法', usageMeaning: '使……迷惑', sentence: '富贵不能淫' },
        { id: 'mz-ch-4', word: '移', type: '动词使动用法', usageMeaning: '使……动摇', sentence: '贫贱不能移' },
        { id: 'mz-ch-5', word: '屈', type: '动词使动用法', usageMeaning: '使……屈服', sentence: '威武不能屈' },
        { id: 'mz-ch-6', word: '苦', type: '形容词使动用法', usageMeaning: '使……痛苦', sentence: '必先苦其心志' },
        { id: 'mz-ch-7', word: '劳', type: '形容词使动用法', usageMeaning: '使……劳累', sentence: '劳其筋骨' },
        { id: 'mz-ch-8', word: '饿', type: '形容词使动用法', usageMeaning: '使……饥饿', sentence: '饿其体肤' },
        { id: 'mz-ch-9', word: '空乏', type: '形容词使动用法', usageMeaning: '使……处于贫困之中', sentence: '空乏其身' },
        { id: 'mz-ch-10', word: '乱', type: '形容词使动用法', usageMeaning: '使……受到扰乱', sentence: '行拂乱其所为' },
        { id: 'mz-ch-11', word: '动/忍', type: '动词使动用法', usageMeaning: '使……受到震撼 / 使……坚忍', sentence: '所以动心忍性' },
        { id: 'mz-ch-12', word: '生/死', type: '动词使动用法', usageMeaning: '使……生存 / 使……死亡', sentence: '生于忧患，死于安乐' },
        { id: 'mz-ch-13', word: '入/出', type: '名词作状语', usageMeaning: '在国内 / 在国外', sentence: '入则无法家拂士，出则无敌国外患' }
      ],
      wenyanXuci: [
        {
          id: 'mz-xc-1',
          word: '之',
          functions: [
            { role: '助词', meaning: '的', sentence: '三里之城' },
            { role: '代词', meaning: '代城池', sentence: '环而攻之' },
            { role: '代词', meaning: '代他', sentence: '亲戚畔之' },
            { role: '动词', meaning: '到……去', sentence: '往送之门' }
          ]
        },
        {
          id: 'mz-xc-2',
          word: '以',
          functions: [
            { role: '介词', meaning: '凭借', sentence: '不以封疆之界' },
            { role: '介词', meaning: '把', sentence: '以顺为正者' }
          ]
        },
        {
          id: 'mz-xc-3',
          word: '而',
          functions: [
            { role: '连词', meaning: '表承接', sentence: '而后作' },
            { role: '连词', meaning: '表并列', sentence: '生于忧患而死于安乐也' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'mz-ts-1',
          type: '判断句',
          subType: '……也 表判断',
          sentence: '是天时不如地利也 / 此之谓大丈夫也 / 以顺为正者，妾妇之道也',
          translation: '这是天时比不上地利；这就是称之为大丈夫的人；把顺从作为正理的，是妇人之道。',
          analysis: '通过“……也”或“……者，……也”表示肯定的判断。'
        },
        {
          id: 'mz-ts-2',
          type: '倒装句',
          subType: '宾语前置与状语后置',
          sentence: '此之谓大丈夫也（宾语前置） / 舜发于畎亩之中（状语后置）',
          translation: '这就称之为大丈夫；舜从田间劳作中被起用',
          analysis: '“此之谓”即“谓之此”；“发于畎亩之中”即“于畎亩之中发”。'
        },
        {
          id: 'mz-ts-3',
          type: '被动句',
          subType: '意念被动',
          sentence: '舜发于畎亩之中，傅说举于版筑之间',
          translation: '舜被起用，傅说被举拔',
          analysis: '“发”意为“被任用”，“举”意为“被选拔”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'mz-gd-1',
          structure: '岂……哉',
          sentence: '公孙衍、张仪岂不诚大丈夫哉',
          meaning: '固定结构，表反问，可译为“难道不是……吗”。'
        }
      ],
      shengciZhuyin: [
        { id: 'mz-zy-1', word: '七里之郭', pinyin: 'guō' },
        { id: 'mz-zy-2', word: '池非不深也', pinyin: 'chí' },
        { id: 'mz-zy-3', word: '兵革非不坚利也', pinyin: 'gé' },
        { id: 'mz-zy-4', word: '米粟', pinyin: 'sù' },
        { id: 'mz-zy-5', word: '亲戚畔之', pinyin: 'pàn', note: '通“叛”' },
        { id: 'mz-zy-6', word: '公孙衍', pinyin: 'yǎn' },
        { id: 'mz-zy-7', word: '张仪', pinyin: 'yí' },
        { id: 'mz-zy-8', word: '岂不诚大丈夫哉', pinyin: 'zāi' },
        { id: 'mz-zy-9', word: '天下熄', pinyin: 'xī' },
        { id: 'mz-zy-10', word: '丈夫之冠也', pinyin: 'guàn' },
        { id: 'mz-zy-11', word: '往之女家', pinyin: 'rǔ', note: '通“汝”' },
        { id: 'mz-zy-12', word: '淫', pinyin: 'yín' },
        { id: 'mz-zy-13', word: '移', pinyin: 'yí' },
        { id: 'mz-zy-14', word: '屈', pinyin: 'qū' },
        { id: 'mz-zy-15', word: '舜发于畎亩之中', pinyin: 'shùn quǎn' },
        { id: 'mz-zy-16', word: '傅说举于版筑之间', pinyin: 'yuè' },
        { id: 'mz-zy-17', word: '胶鬲', pinyin: 'gé' },
        { id: 'mz-zy-18', word: '管夷吾', pinyin: 'yí' },
        { id: 'mz-zy-19', word: '百里奚', pinyin: 'xī' },
        { id: 'mz-zy-20', word: '曾益其所不能', pinyin: 'zēng', note: '通“增”' },
        { id: 'mz-zy-21', word: '衡于虑', pinyin: 'héng', note: '通“横”' },
        { id: 'mz-zy-22', word: '法家拂士', pinyin: 'bì', note: '通“弼”' },
        { id: 'mz-zy-23', word: '畎亩', pinyin: 'quǎn' }
      ]
    }
  },

  // 5. 《愚公移山》《列子》
  {
    id: 'g8-v1-05',
    title: '愚公移山',
    author: '列子',
    dynasty: '战国',
    grade: 'grade8',
    volume: 'vol1',
    genre: '哲理寓言',
    intro: '《愚公移山》选自《列子·汤问》。记叙了九十高龄的愚公下定决心率领子孙挖平阻碍出行的太行、王屋二山的故事，通过愚公与智叟的对比，生动形象地表现了中国古代劳动人民改造自然、坚持不懈、百折不挠的顽强意志。',
    paragraphs: [
      '太行、王屋二山，方七百里，高万仞，本在冀州之南，河阳之北。',
      '北山愚公者，年且九十，面山而居。惩山北之塞，出入之迂也，聚室而谋曰：“吾与汝毕力平险，指通豫南，达于汉阴，可乎？”杂然相许。其妻献疑曰：“以君之力，曾不能损魁父之丘，如太行、王屋何？且焉置土石？”杂曰：“投诸渤海之北，隐土之北。”遂率子孙荷担者三夫，叩石垦壤，箕畚运于渤海之尾。邻人京城氏之孀妻有遗男，始龀，跳往助之。寒暑易节，始一反焉。',
      '河曲智叟笑而止之曰：“甚矣，汝之不惠！以残年余力，曾不能毁山之一毛，其如土石何？”北山愚公长息曰：“汝心之固，固不可彻，曾不若孀妻弱子。虽我之死，有子存焉。子又生孙，孙又生子；子又有子，子又有孙；子子孙孙无穷匮也，而山不加增，何苦而不平？”河曲智叟亡以应。',
      '操蛇之神闻之，惧其不已也，告之于帝。帝感其诚，命夸娥氏二子负二山，一厝朔东，一厝雍南。自此，冀之南，汉之阴，无陇断焉。'
    ],
    sentencePairs: [
      {
        id: 'yg-1',
        original: '太行、王屋二山，方七百里，高万仞，本在冀州之南，河阳之北。',
        translation: '太行、王屋两座大山，方圆七百里，高几万丈，本来在冀州的南面、黄河北岸。',
        annotations: [
          { keyword: '阳', category: 'gujin', explanation: '古义：水的北面，山的南面；今义：太阳。' }
        ]
      },
      {
        id: 'yg-2',
        original: '北山愚公者，年且九十，面山而居。惩山北之塞，出入之迂也。',
        translation: '北山愚公，年纪将近九十岁，面对大山居住。他苦于大山北面道路阻塞，出来进去绕远。',
        annotations: [
          { keyword: '且', category: 'yiciDuoyi', explanation: '副词，将近。' },
          { keyword: '面', category: 'cileiHuoyong', explanation: '名词作动词，面对，向着。' },
          { keyword: '惩', category: 'gujin', explanation: '古义：苦于；今义：惩罚。' }
        ]
      },
      {
        id: 'yg-3',
        original: '以君之力，曾不能损魁父之丘，如太行、王屋何？且焉置土石？',
        translation: '凭你的力气，连魁父这样的小土丘都不能削平，能把太行、王屋怎么样呢？况且把泥土和石头放在哪里？',
        annotations: [
          { keyword: '如……何', category: 'gudingJiegou', explanation: '固定结构，表示“把……怎么样”。' },
          { keyword: '焉', category: 'yiciDuoyi', explanation: '疑问代词，哪里。' }
        ]
      },
      {
        id: 'yg-4',
        original: '遂率子孙荷担者三夫，叩石垦壤，箕畚运于渤海之尾。寒暑易节，始一反焉。',
        translation: '于是率领挑担子的子孙三个人，凿石挖土，用箕畚装运土石到渤海边上。冬夏换季，才往返一次。',
        annotations: [
          { keyword: '荷', category: 'gujin', explanation: '古义：肩负、挑；今义：荷花。' },
          { keyword: '箕畚', category: 'cileiHuoyong', explanation: '名词作状语，用箕畚装运。' },
          { keyword: '反', category: 'tongjia', explanation: '同“返”，往返。' }
        ]
      },
      {
        id: 'yg-5',
        original: '河曲智叟笑而止之曰：“甚矣，汝之不惠！”',
        translation: '河湾上的智叟笑着劝阻愚公说：“你太不聪明了！”',
        annotations: [
          { keyword: '惠', category: 'tongjia', explanation: '同“慧”，聪明。' },
          { keyword: '甚矣，汝之不惠', category: 'teshuJushi', explanation: '倒装句，主谓倒装，正常语序为“汝之不惠甚矣”。' }
        ]
      },
      {
        id: 'yg-6',
        original: '虽我之死，有子存焉……子子孙孙无穷匮也，而山不加增，何苦而不平？河曲智叟亡以应。',
        translation: '即使我死了，还有儿子活着……子子孙孙是没有穷尽的，可是山不会再增高，愁什么挖不平呢？河湾上的智叟无话可答。',
        annotations: [
          { keyword: '虽', category: 'gujin', explanation: '古义：即使；今义：虽然。' },
          { keyword: '亡', category: 'tongjia', explanation: '同“无”，没有。' }
        ]
      },
      {
        id: 'yg-7',
        original: '帝感其诚，命夸娥氏二子负二山，一厝朔东，一厝雍南。',
        translation: '天帝被他的诚心感动，便命令夸娥氏的两个儿子背走了两座山，一座放在朔方东部，一座放在雍州南部。',
        annotations: [
          { keyword: '帝感其诚', category: 'teshuJushi', explanation: '被动句，“感”表被动，意为“被……感动”。' },
          { keyword: '厝', category: 'tongjia', explanation: '同“措”，放置。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'yg-tj-1', char: '反', originalChar: '返', meaning: '往返', sentence: '始一反焉' },
        { id: 'yg-tj-2', char: '惠', originalChar: '慧', meaning: '聪明', sentence: '汝之不惠' },
        { id: 'yg-tj-3', char: '亡', originalChar: '无', meaning: '没有', sentence: '河曲智叟亡以应' },
        { id: 'yg-tj-4', char: '厝', originalChar: '措', meaning: '放置', sentence: '一厝朔东' },
        { id: 'yg-tj-5', char: '陇', originalChar: '垄', meaning: '高地', sentence: '无陇断焉' },
        { id: 'yg-tj-6', char: '指', originalChar: '直', meaning: '一直', sentence: '指通豫南' }
      ],
      gujin: [
        { id: 'yg-gj-1', word: '阳', ancientMeaning: '山的南面，水的北面', modernMeaning: '太阳', sentence: '河阳之北' },
        { id: 'yg-gj-2', word: '惩', ancientMeaning: '苦于', modernMeaning: '惩罚', sentence: '惩山北之塞' },
        { id: 'yg-gj-3', word: '阴', ancientMeaning: '山的北面，水的南面', modernMeaning: '阴天', sentence: '达于汉阴' },
        { id: 'yg-gj-4', word: '荷', ancientMeaning: '肩负、扛', modernMeaning: '荷花', sentence: '遂率子孙荷担者三夫' },
        { id: 'yg-gj-5', word: '毛', ancientMeaning: '草木', modernMeaning: '毛发', sentence: '曾不能毁山之一毛' },
        { id: 'yg-gj-6', word: '诸', ancientMeaning: '“之于”的合音', modernMeaning: '各个，许多', sentence: '投诸渤海之北' },
        { id: 'yg-gj-7', word: '虽', ancientMeaning: '即使', modernMeaning: '虽然', sentence: '虽我之死' },
        { id: 'yg-gj-8', word: '已', ancientMeaning: '停止', modernMeaning: '已经', sentence: '惧其不已也' },
        { id: 'yg-gj-9', word: '息', ancientMeaning: '叹气', modernMeaning: '休息', sentence: '北山愚公长息' }
      ],
      yiciDuoyi: [
        {
          id: 'yg-yc-1',
          word: '且',
          meanings: [
            { meaning: '将近', sentence: '年且九十', isCurrentArticle: true },
            { meaning: '况且', sentence: '且焉置土石', isCurrentArticle: true }
          ]
        },
        {
          id: 'yg-yc-2',
          word: '焉',
          meanings: [
            { meaning: '疑问代词，哪里', sentence: '且焉置土石', isCurrentArticle: true },
            { meaning: '语气词', sentence: '始一反焉', isCurrentArticle: true }
          ]
        },
        {
          id: 'yg-yc-3',
          word: '而',
          meanings: [
            { meaning: '表修饰', sentence: '面山而居', isCurrentArticle: true },
            { meaning: '表转折', sentence: '而山不加增', isCurrentArticle: true }
          ]
        },
        {
          id: 'yg-yc-4',
          word: '其',
          meanings: [
            { meaning: '代词，他的', sentence: '其妻献疑', isCurrentArticle: true },
            { meaning: '助词，加强反问语气', sentence: '其如土石何', isCurrentArticle: true },
            { meaning: '代词，他', sentence: '惧其不已也', isCurrentArticle: true }
          ]
        },
        {
          id: 'yg-yc-5',
          word: '之',
          meanings: [
            { meaning: '助词，的', sentence: '以君之力', isCurrentArticle: true },
            { meaning: '助词，取消句子独立性', sentence: '虽我之死', isCurrentArticle: true },
            { meaning: '代词，代这件事', sentence: '告之于帝', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'yg-ch-1', word: '面', type: '名词作动词', usageMeaning: '向着，面对', sentence: '面山而居' },
        { id: 'yg-ch-2', word: '箕畚', type: '名词作状语', usageMeaning: '用箕畚装土石', sentence: '箕畚运于渤海之尾' }
      ],
      wenyanXuci: [
        {
          id: 'yg-xc-1',
          word: '且 / 焉 / 而 / 其 / 之',
          functions: [
            { role: '多功能虚词', meaning: '参见一词多义辨析', sentence: '年且九十 / 且焉置土石 / 面山而居 / 告之于帝' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'yg-ts-1',
          type: '倒装句',
          subType: '主谓倒装',
          sentence: '甚矣，汝之不惠',
          translation: '你太不聪明了',
          analysis: '正常语序应为“汝之不惠甚矣”。'
        },
        {
          id: 'yg-ts-2',
          type: '被动句',
          subType: '意念被动',
          sentence: '帝感其诚',
          translation: '天帝被他的诚心感动',
          analysis: '“感”表被动，意为“被……所感动”。'
        },
        {
          id: 'yg-ts-3',
          type: '省略句',
          subType: '主语省略',
          sentence: '杂然相许',
          translation: '大家纷纷表示赞同',
          analysis: '省略了主语“众人/家人”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'yg-gd-1',
          structure: '如……何',
          sentence: '如太行、王屋何？',
          meaning: '固定结构，表示“把……怎么样”。'
        }
      ],
      shengciZhuyin: [
        { id: 'yg-zy-1', word: '万仞', pinyin: 'rèn' },
        { id: 'yg-zy-2', word: '冀州', pinyin: 'jì' },
        { id: 'yg-zy-3', word: '豫南', pinyin: 'yù' },
        { id: 'yg-zy-4', word: '山北之塞', pinyin: 'sè' },
        { id: 'yg-zy-5', word: '迂', pinyin: 'yū' },
        { id: 'yg-zy-6', word: '魁父', pinyin: 'kuí fǔ' },
        { id: 'yg-zy-7', word: '荷担者三夫', pinyin: 'hè' },
        { id: 'yg-zy-8', word: '叩石垦壤', pinyin: 'kòu kěn rǎng' },
        { id: 'yg-zy-9', word: '箕畚', pinyin: 'jī běn' },
        { id: 'yg-zy-10', word: '孀妻', pinyin: 'shuāng' },
        { id: 'yg-zy-11', word: '始龀', pinyin: 'chèn' },
        { id: 'yg-zy-12', word: '穷匮', pinyin: 'kuì' },
        { id: 'yg-zy-13', word: '亡以应', pinyin: 'wú', note: '通“无”' },
        { id: 'yg-zy-14', word: '一厝朔东', pinyin: 'cuò shuò' },
        { id: 'yg-zy-15', word: '陇断', pinyin: 'lǒng', note: '通“垄”' }
      ]
    }
  },

  // 6. 《周亚夫军细柳》司马迁
  {
    id: 'g8-v1-06',
    title: '周亚夫军细柳',
    author: '司马迁',
    dynasty: '西汉',
    grade: 'grade8',
    volume: 'vol1',
    genre: '叙事名篇',
    intro: '选自司马迁《史记·绛侯周勃世家》。通过汉文帝劳军细柳营与其他军营截然不同的严明军纪和将领风范对比，生动刻画了西汉名将周亚夫恪尽职守、刚正不阿、治军严谨的“真将军”崇高风范。',
    paragraphs: [
      '文帝之后六年，匈奴大入边。乃以宗正刘礼为将军，军霸上；祝兹侯徐厉为将军，军棘门；以河内守亚夫为将军，军细柳：以备胡。',
      '上自劳军。至霸上及棘门军，直驰入，将以下骑送迎。已而之细柳军，军士吏被甲，锐兵刃，彀弓弩，持满。天子先驱至，不得入。先驱曰：“天子且至！”军门都尉曰：“将军令曰：‘军中闻将军令，不闻天子之诏。’”居无何，上至，又不得入。于是上乃使使持节诏将军：“吾欲入劳军。”亚夫乃传言开壁门。壁门士吏谓从属车骑曰：“将军约，军中不得驱驰。”于是天子乃按辔徐行。至营，将军亚夫持兵揖曰：“介胄之士不拜，请以军礼见。”天子为动，改容式车。使人称谢：“皇帝敬劳将军。”成礼而去。',
      '既出军门，群臣皆惊。文帝曰：“嗟乎，此真将军矣！曩者霸上、棘门军，若儿戏耳，其将固可袭而虏也。至于亚夫，可得而犯邪！”称善者久之。'
    ],
    sentencePairs: [
      {
        id: 'zyf-1',
        original: '文帝之后六年，匈奴大入边。乃以宗正刘礼为将军，军霸上；祝兹侯徐厉为将军，军棘门；以河内守亚夫为将军，军细柳：以备胡。',
        translation: '汉文帝后元六年，匈奴大规模侵入边境。于是朝廷任命宗正刘礼为将军，驻军在霸上；祝兹侯徐厉为将军，驻军在棘门；任命河内郡太守周亚夫为将军，驻军在细柳：用来防备匈奴侵扰。',
        annotations: [
          { keyword: '军', category: 'cileiHuoyong', explanation: '名词作动词，驻军。' },
          { keyword: '以', category: 'wenyanXuci', explanation: '用来。' }
        ]
      },
      {
        id: 'zyf-2',
        original: '已而之细柳军，军士吏被甲，锐兵刃，彀弓弩，持满。天子先驱至，不得入。',
        translation: '不久天子到了细柳营，只见官兵都披着铠甲，拿出了锋利的武器，拉满弓弩。天子的前导开路官到达，进不去营门。',
        annotations: [
          { keyword: '之', category: 'yiciDuoyi', explanation: '动词，到，往。' },
          { keyword: '被', category: 'tongjia', explanation: '同“披”，穿着。' },
          { keyword: '先驱', category: 'gujin', explanation: '古义：先行引导的人员；今义：走在前面引导。' }
        ]
      },
      {
        id: 'zyf-3',
        original: '军中闻将军令，不闻天子之诏。居无何，上至，又不得入。',
        translation: '在军营中只听从将军的军令，不听天子的诏令。过了不久，皇上驾到，又不能进营。',
        annotations: [
          { keyword: '闻', category: 'gujin', explanation: '古义：听从；今义：用鼻子闻。' },
          { keyword: '居', category: 'gujin', explanation: '古义：经过；今义：居住，居所。' }
        ]
      },
      {
        id: 'zyf-4',
        original: '壁门士吏谓从属车骑曰：“将军约，军中不得驱驰。”于是天子乃按辔徐行。',
        translation: '营门官兵对皇上的随从车马说：“将军规定，军营之中不能骑马飞奔。”于是天子勒住缰绳，放慢步子缓行。',
        annotations: [
          { keyword: '约', category: 'gujin', explanation: '古义：规定；今义：大约，大概。' },
          { keyword: '壁', category: 'gujin', explanation: '古义：营垒；今义：墙壁。' }
        ]
      },
      {
        id: 'zyf-5',
        original: '将军亚夫持兵揖曰：“介胄之士不拜，请以军礼见。”天子为动，改容式车。',
        translation: '将军周亚夫手持兵器拱手行礼说：“身穿铠甲头戴头盔的军人不便下拜，请允许我以军礼参见。”天子为之动容，脸上的神色变得庄重，扶着车前横木向将士致敬。',
        annotations: [
          { keyword: '兵', category: 'gujin', explanation: '古义：兵器；今义：士兵。' },
          { keyword: '介胄', category: 'cileiHuoyong', explanation: '名词作动词，披甲戴盔。' },
          { keyword: '天子为动', category: 'teshuJushi', explanation: '被动句，“为”表被动。' },
          { keyword: '式', category: 'tongjia', explanation: '同“轼”，车前横木，用作动词，扶轼。' }
        ]
      },
      {
        id: 'zyf-6',
        original: '文帝曰：“嗟乎，此真将军矣！……至于亚夫，可得而犯邪！”',
        translation: '文帝说：“哎呀，这才是真正的将军啊！……至于周亚夫，哪里能被侵犯呢！”',
        annotations: [
          { keyword: '邪', category: 'tongjia', explanation: '同“耶”，句末语气词，相当于“吗”。' },
          { keyword: '此真将军矣', category: 'teshuJushi', explanation: '判断句。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'zyf-tj-1', char: '被', originalChar: '披', meaning: '穿着', sentence: '军士吏被甲' },
        { id: 'zyf-tj-2', char: '式', originalChar: '轼', meaning: '车前横木，用作动词扶轼', sentence: '改容式车' },
        { id: 'zyf-tj-3', char: '邪', originalChar: '耶', meaning: '句末疑问语气词，可译为“吗”', sentence: '可得而犯邪' }
      ],
      gujin: [
        { id: 'zyf-gj-1', word: '军', ancientMeaning: '驻军', modernMeaning: '军队', sentence: '军霸上' },
        { id: 'zyf-gj-2', word: '先驱', ancientMeaning: '先行引导的人员', modernMeaning: '走在前面引导者', sentence: '天子先驱至' },
        { id: 'zyf-gj-3', word: '节', ancientMeaning: '符节，皇帝调兵凭证', modernMeaning: '物体分节', sentence: '持节诏将军' },
        { id: 'zyf-gj-4', word: '闻', ancientMeaning: '听从', modernMeaning: '嗅觉闻到', sentence: '军中闻将军令' },
        { id: 'zyf-gj-5', word: '壁', ancientMeaning: '营垒', modernMeaning: '墙壁', sentence: '壁门士吏' },
        { id: 'zyf-gj-6', word: '居', ancientMeaning: '经过', modernMeaning: '居住', sentence: '居无何' },
        { id: 'zyf-gj-7', word: '兵', ancientMeaning: '兵器', modernMeaning: '士兵', sentence: '将军亚夫持兵揖' },
        { id: 'zyf-gj-8', word: '约', ancientMeaning: '规定', modernMeaning: '大约，大概', sentence: '将军约' },
        { id: 'zyf-gj-9', word: '谢', ancientMeaning: '告知', modernMeaning: '感谢', sentence: '使人称谢' }
      ],
      yiciDuoyi: [
        {
          id: 'zyf-yc-1',
          word: '军',
          meanings: [
            { meaning: '驻军，动词', sentence: '周亚夫军细柳', isCurrentArticle: true },
            { meaning: '军营，名词', sentence: '至霸上及棘门军', isCurrentArticle: true },
            { meaning: '军队，名词', sentence: '上自劳军', isCurrentArticle: true }
          ]
        },
        {
          id: 'zyf-yc-2',
          word: '之',
          meanings: [
            { meaning: '到，往', sentence: '已而之细柳军', isCurrentArticle: true },
            { meaning: '的', sentence: '不闻天子之诏', isCurrentArticle: true },
            { meaning: '补足音节，不译', sentence: '称善者久之', isCurrentArticle: true }
          ]
        },
        {
          id: 'zyf-yc-3',
          word: '以',
          meanings: [
            { meaning: '任命', sentence: '乃以宗正刘礼为将军', isCurrentArticle: true },
            { meaning: '用来', sentence: '以备胡', isCurrentArticle: true },
            { meaning: '用', sentence: '以军礼见', isCurrentArticle: true }
          ]
        },
        {
          id: 'zyf-yc-4',
          word: '为',
          meanings: [
            { meaning: '被', sentence: '天子为动', isCurrentArticle: true },
            { meaning: '作为，做', sentence: '以河内守亚夫为将军', isCurrentArticle: true }
          ]
        },
        {
          id: 'zyf-yc-5',
          word: '乃',
          meanings: [
            { meaning: '于是，就', sentence: '于是上乃使使持节', isCurrentArticle: true },
            { meaning: '才', sentence: '亚夫乃传言开壁门', isCurrentArticle: true }
          ]
        },
        {
          id: 'zyf-yc-6',
          word: '使',
          meanings: [
            { meaning: '第一个使为派遣，第二个使为使臣', sentence: '上乃使使持节诏将军', isCurrentArticle: true },
            { meaning: '派', sentence: '使人称谢', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'zyf-ch-1', word: '军', type: '名词作动词', usageMeaning: '驻军', sentence: '周亚夫军细柳' },
        { id: 'zyf-ch-2', word: '介胄', type: '名词作动词', usageMeaning: '披甲戴盔', sentence: '介胄之士不拜' }
      ],
      wenyanXuci: [
        {
          id: 'zyf-xc-1',
          word: '之 / 以 / 为 / 乃',
          functions: [
            { role: '多功能文言实虚词', meaning: '参见一词多义详辨', sentence: '已而之细柳军 / 以备胡 / 天子为动 / 乃按辔徐行' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'zyf-ts-1',
          type: '判断句',
          subType: '……矣表判断',
          sentence: '此真将军矣！ / 其将固可袭而虏也。',
          translation: '这才是真正的将军啊！；他们的将军必可被袭击俘虏。',
          analysis: '通过“此……矣”表达断定。'
        },
        {
          id: 'zyf-ts-2',
          type: '被动句',
          subType: '“为”表被动',
          sentence: '天子为动',
          translation: '天子为之感动动容',
          analysis: '“为”表被动，意为“被……所触动”。'
        },
        {
          id: 'zyf-ts-3',
          type: '省略句',
          subType: '主语介词省略',
          sentence: '已而之细柳军 / 乃以宗正刘礼为将军',
          translation: '不久（文帝）到了细柳营；于是任命宗正刘礼为将军',
          analysis: '承前省略了主语“天子/朝廷”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'zyf-gd-1',
          structure: '本文无固定结构',
          sentence: '—',
          meaning: '本课无典型文言固定结构。'
        }
      ],
      shengciZhuyin: [
        { id: 'zyf-zy-1', word: '周亚夫', pinyin: 'yà' },
        { id: 'zyf-zy-2', word: '绛侯', pinyin: 'jiàng' },
        { id: 'zyf-zy-3', word: '棘门', pinyin: 'jí' },
        { id: 'zyf-zy-4', word: '都尉', pinyin: 'dū' },
        { id: 'zyf-zy-5', word: '彀弓弩', pinyin: 'gòu nǔ' },
        { id: 'zyf-zy-6', word: '按辔', pinyin: 'pèi' },
        { id: 'zyf-zy-7', word: '持兵揖', pinyin: 'yī' },
        { id: 'zyf-zy-8', word: '介胄之士', pinyin: 'zhòu' },
        { id: 'zyf-zy-9', word: '曩者', pinyin: 'nǎng' },
        { id: 'zyf-zy-10', word: '被甲', pinyin: 'pī', note: '通“披”' },
        { id: 'zyf-zy-11', word: '式车', pinyin: 'shì', note: '通“轼”' },
        { id: 'zyf-zy-12', word: '可得而犯邪', pinyin: 'yé', note: '通“耶”' }
      ]
    }
  }
];
