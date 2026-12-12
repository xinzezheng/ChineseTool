import { Article } from '../types';

export const GRADE9_VOL1_ARTICLES: Article[] = [
  // 1. 《岳阳楼记》范仲淹
  {
    id: 'g9-v1-01',
    title: '岳阳楼记',
    author: '范仲淹',
    dynasty: '北宋',
    grade: 'grade9',
    volume: 'vol1',
    genre: '散文楼记',
    intro: '《岳阳楼记》是北宋文学家、政治家范仲淹应好友滕子京之请所作的名篇。文章超越了单纯登临揽胜的格局，借对洞庭湖阴晴万千气象的描绘与迁客骚人悲喜览物之情的对比，提出了“先天下之忧而忧，后天下之乐而乐”的高尚政治抱负与人格理想。',
    paragraphs: [
      '庆历四年春，滕子京谪守巴陵郡。越明年，政通人和，百废具兴，乃重修岳阳楼，增其旧制，刻唐贤今人诗赋于其上，属予作文以记之。',
      '予观夫巴陵胜状，在洞庭一湖。衔远山，吞长江，浩浩汤汤，横无际涯，朝晖夕阴，气象万千，此则岳阳楼之大观也，前人之述备矣。然则北通巫峡，南极潇湘，迁客骚人，多会于此，览物之情，得无异乎？',
      '若夫淫雨霏霏，连月不开，阴风怒号，浊浪排空，日星隐曜，山岳潜形，商旅不行，樯倾楫摧，薄暮冥冥，虎啸猿啼。登斯楼也，则有去国怀乡，忧谗畏讥，满目萧然，感极而悲者矣。',
      '至若春和景明，波澜不惊，上下天光，一碧万顷，沙鸥翔集，锦鳞游泳，岸芷汀兰，郁郁青青。而或长烟一空，皓月千里，浮光跃金，静影沉璧，渔歌互答，此乐何极！登斯楼也，则有心旷神怡，宠辱偕忘，把酒临风，其喜洋洋者矣。',
      '嗟夫！予尝求古仁人之心，或异二者之为，何哉？不以物喜，不以己悲，居庙堂之高则忧其民，处江湖之远则忧其君。是进亦忧，退亦忧。然则何时而乐耶？其必曰“先天下之忧而忧，后天下之乐而乐”乎！噫！微斯人，吾谁与归？时六年九月十五日。'
    ],
    sentencePairs: [
      {
        id: 'yyl-1',
        original: '庆历四年春，滕子京谪守巴陵郡。',
        translation: '庆历四年的春天，滕子京降职被贬到巴陵郡做太守。',
        annotations: [
          { keyword: '谪', category: 'shengciZhuyin', explanation: 'zhé，降职贬官。' },
          { keyword: '守', category: 'cileiHuoyong', explanation: '名词作动词，做太守。' }
        ]
      },
      {
        id: 'yyl-2',
        original: '越明年，政通人和，百废具兴，乃重修岳阳楼，增其旧制，刻唐贤今人诗赋于其上，属予作文以记之。',
        translation: '到了第二年，政事顺利，百姓和乐，所有荒废的事业都兴办起来了。于是重新修建岳阳楼，扩大它旧有的规模，在上面刻上唐代名家和当代人的诗赋，嘱托我写篇文章来记述这件事情。',
        annotations: [
          { keyword: '通', category: 'yiciDuoyi', explanation: '政事顺利。' },
          { keyword: '和', category: 'yiciDuoyi', explanation: '和乐。' },
          { keyword: '具', category: 'tongjia', explanation: '同“俱”，全、皆。' },
          { keyword: '属', category: 'tongjia', explanation: 'zhǔ，同“嘱”，嘱托。' }
        ]
      },
      {
        id: 'yyl-3',
        original: '予观夫巴陵胜状，在洞庭一湖。衔远山，吞长江，浩浩汤汤，横无际涯，朝晖夕阴，气象万千，此则岳阳楼之大观也，前人之述备矣。',
        translation: '我看那巴陵郡的美好胜景，全在洞庭湖上。它连接着远处的群山，吞吐着长江的流水，浩浩荡荡，无边无际；早晨阳光明媚，傍晚暮色昏暗，气象千变万化，这就是岳阳楼的雄伟壮丽景象，前人的记述已经很详尽了。',
        annotations: [
          { keyword: '夫', category: 'gujin', explanation: '古义：那，指示代词；今义：丈夫。' },
          { keyword: '汤汤', category: 'shengciZhuyin', explanation: 'shāng shāng，水流浩大的样子。' },
          { keyword: '横', category: 'gujin', explanation: '古义：广远；今义：与“竖”相对。' },
          { keyword: '气象', category: 'gujin', explanation: '古义：景象；今义：大气物理现象。' },
          { keyword: '备', category: 'gujin', explanation: '古义：详尽；今义：准备。' }
        ]
      },
      {
        id: 'yyl-4',
        original: '然则北通巫峡，南极潇湘，迁客骚人，多会于此，览物之情，得无异乎？',
        translation: '既然这样，那么北面通向巫峡，南面直达潇水和湘江，降职远调的官员和失意的诗人，大多在这里聚会，他们观赏自然景物的心情，能够没有差异吗？',
        annotations: [
          { keyword: '然则', category: 'gudingJiegou', explanation: '固定结构，既然这样，那么。' },
          { keyword: '北/南', category: 'cileiHuoyong', explanation: '名词作状语，向北、向南。' },
          { keyword: '极', category: 'yiciDuoyi', explanation: '动词，至，到达。' }
        ]
      },
      {
        id: 'yyl-5',
        original: '若夫淫雨霏霏，连月不开，阴风怒号，浊浪排空，日星隐曜，山岳潜形，商旅不行，樯倾楫摧，薄暮冥冥，虎啸猿啼。',
        translation: '像那连绵的阴雨细密地下着，几个月都不放晴，阴冷的风怒吼着，浑浊的波浪冲向天空，太阳和星星隐藏起光辉，山岳隐没了形体，商人和旅客无法通行，桅杆倾斜、船桨折断，傍晚天色昏暗，听到老虎长啸、猿猴啼叫。',
        annotations: [
          { keyword: '淫', category: 'shengciZhuyin', explanation: 'yín，过多，连绵。' },
          { keyword: '霏', category: 'shengciZhuyin', explanation: 'fēi，雨雪纷飞的样子。' },
          { keyword: '浊', category: 'shengciZhuyin', explanation: 'zhuó，浑浊。' },
          { keyword: '曜', category: 'shengciZhuyin', explanation: 'yào，光芒、日星。' },
          { keyword: '樯/楫', category: 'shengciZhuyin', explanation: 'qiáng jí，桅杆与船桨。' },
          { keyword: '空', category: 'yiciDuoyi', explanation: '名词，天空。' }
        ]
      },
      {
        id: 'yyl-6',
        original: '登斯楼也，则有去国怀乡，忧谗畏讥，满目萧然，感极而悲者矣。',
        translation: '这时登上这座岳阳楼，就会产生离开国都、怀念家乡，担心谗言、害怕讥讽的心情，满眼萧条凄凉，感慨到了极点而十分悲伤啊。',
        annotations: [
          { keyword: '去国', category: 'gujin', explanation: '“去”古义为离开；“国”古义为国都。' },
          { keyword: '谗/讥', category: 'cileiHuoyong', explanation: '动词作名词，谗言、讥讽的话。' },
          { keyword: '极', category: 'yiciDuoyi', explanation: '名词，极点。' }
        ]
      },
      {
        id: 'yyl-7',
        original: '至若春和景明，波澜不惊，上下天光，一碧万顷，沙鸥翔集，锦鳞游泳，岸芷汀兰，郁郁青青。',
        translation: '到了春天和煦、阳光明媚的时候，湖面平静没有波澜，天色湖光相接，一片碧绿广阔无边。沙鸥时而飞翔时而停歇，美丽的鱼儿自由游动，岸上的白芷和小洲上的兰花，香气浓郁、草木青翠。',
        annotations: [
          { keyword: '芷/汀', category: 'shengciZhuyin', explanation: 'zhǐ tīng，香草与小洲。' },
          { keyword: '和', category: 'yiciDuoyi', explanation: '和煦。' }
        ]
      },
      {
        id: 'yyl-8',
        original: '而或长烟一空，皓月千里，浮光跃金，静影沉璧，渔歌互答，此乐何极！登斯楼也，则有心旷神怡，宠辱偕忘，把酒临风，其喜洋洋者矣。',
        translation: '有时大片烟雾完全消散，皎洁的月光普照千里，浮动的月光如同闪跃的金子，静静的月影宛如沉下的白玉璧，渔民的歌声相互应答，这种快乐哪有穷尽！这时登上这座楼，就会感到胸怀开阔、精神爽快，光荣和屈辱一并忘却，端着酒杯面对清风，充满欣喜洋洋之情啊。',
        annotations: [
          { keyword: '或', category: 'yiciDuoyi', explanation: '有时。' },
          { keyword: '一空', category: 'yiciDuoyi', explanation: '消散。' },
          { keyword: '偕', category: 'shengciZhuyin', explanation: 'xié，一同、一并。' },
          { keyword: '极', category: 'yiciDuoyi', explanation: '动词，穷尽。' }
        ]
      },
      {
        id: 'yyl-9',
        original: '嗟夫！予尝求古仁人之心，或异二者之为，何哉？不以物喜，不以己悲，居庙堂之高则忧其民，处江湖之远则忧其君。',
        translation: '唉！我曾经探求过古代品德高尚之人的心思，或许不同于以上两种表现，这是为什么呢？他们不因外物好坏和自己得失而或喜或悲。在朝廷做高官就担忧老百姓，退处民间远离朝廷就担忧国君。',
        annotations: [
          { keyword: '嗟', category: 'shengciZhuyin', explanation: 'jiē，感叹声。' },
          { keyword: '或', category: 'yiciDuoyi', explanation: '或许。' },
          { keyword: '以', category: 'wenyanXuci', explanation: '介词，因为。' }
        ]
      },
      {
        id: 'yyl-10',
        original: '是进亦忧，退亦忧。然则何时而乐耶？其必曰“先天下之忧而忧，后天下之乐而乐”乎！噫！微斯人，吾谁与归？',
        translation: '这样在朝做官也担忧，退居民间也担忧。既然这样，那么什么时候才快乐呢？他们一定会说“在天下人忧虑之前先忧虑，在天下人快乐之后才快乐”吧！唉！如果没有这样的人，我同谁一道呢？',
        annotations: [
          { keyword: '微', category: 'gujin', explanation: '古义：如果没有；今义：细小。' },
          { keyword: '先/后', category: 'cileiHuoyong', explanation: '名词作状语，在……之前、在……之后。' },
          { keyword: '吾谁与归', category: 'teshuJushi', explanation: '宾语前置，正常语序为“吾与谁归”。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'yyl-zy-1', word: '谪', pinyin: 'zhé', note: '滕子京谪守巴陵郡：降职贬官' },
        { id: 'yyl-zy-2', word: '属', pinyin: 'zhǔ', note: '属予作文以记之：通“嘱”，嘱托' },
        { id: 'yyl-zy-3', word: '浩浩汤汤', pinyin: 'shāng shāng', note: '水流浩荡貌' },
        { id: 'yyl-zy-4', word: '淫雨霏霏', pinyin: 'yín fēi', note: '淫 yín，霏 fēi' },
        { id: 'yyl-zy-5', word: '浊', pinyin: 'zhuó', note: '浊浪排空：浑浊' },
        { id: 'yyl-zy-6', word: '曜', pinyin: 'yào', note: '日星隐曜：光芒' },
        { id: 'yyl-zy-7', word: '樯倾楫摧', pinyin: 'qiáng jí', note: '樯 qiáng（桅杆），楫 jí（船桨）' },
        { id: 'yyl-zy-8', word: '岸芷汀兰', pinyin: 'zhǐ tīng', note: '芷 zhǐ，汀 tīng' },
        { id: 'yyl-zy-9', word: '偕', pinyin: 'xié', note: '宠辱偕忘：一起、一同' },
        { id: 'yyl-zy-10', word: '嗟夫', pinyin: 'jiē', note: '叹词' }
      ],
      tongjia: [
        { id: 'yyl-tj-1', char: '属', originalChar: '嘱', meaning: '嘱托', sentence: '属予作文以记之' },
        { id: 'yyl-tj-2', char: '具', originalChar: '俱', meaning: '全、皆', sentence: '百废具兴' }
      ],
      gujin: [
        { id: 'yyl-gj-1', word: '去国', ancientMeaning: '离开国都（去：离开；国：国都）', modernMeaning: '前往国家', sentence: '去国怀乡' },
        { id: 'yyl-gj-2', word: '气象', ancientMeaning: '景象', modernMeaning: '大气的物理现象', sentence: '气象万千' },
        { id: 'yyl-gj-3', word: '微', ancientMeaning: '如果没有', modernMeaning: '细小', sentence: '微斯人，吾谁与归' },
        { id: 'yyl-gj-4', word: '夫', ancientMeaning: '那（指示代词）', modernMeaning: '丈夫', sentence: '予观夫巴陵胜状' },
        { id: 'yyl-gj-5', word: '备', ancientMeaning: '详尽', modernMeaning: '准备', sentence: '前人之述备矣' },
        { id: 'yyl-gj-6', word: '横', ancientMeaning: '广远', modernMeaning: '与“竖”相对', sentence: '横无际涯' }
      ],
      yiciDuoyi: [
        {
          id: 'yyl-yc-1',
          word: '观',
          meanings: [
            { meaning: '看', sentence: '予观夫巴陵胜状', isCurrentArticle: true },
            { meaning: '景象', sentence: '此则岳阳楼之大观也', isCurrentArticle: true }
          ]
        },
        {
          id: 'yyl-yc-2',
          word: '极',
          meanings: [
            { meaning: '至，到达', sentence: '北通巫峡，南极潇湘', isCurrentArticle: true },
            { meaning: '极点', sentence: '感极而悲者矣', isCurrentArticle: true },
            { meaning: '穷尽', sentence: '渔歌互答，此乐何极', isCurrentArticle: true }
          ]
        },
        {
          id: 'yyl-yc-3',
          word: '或',
          meanings: [
            { meaning: '有时', sentence: '而或长烟一空', isCurrentArticle: true },
            { meaning: '或许', sentence: '或异二者之为', isCurrentArticle: true }
          ]
        },
        {
          id: 'yyl-yc-4',
          word: '空',
          meanings: [
            { meaning: '天空', sentence: '浊浪排空', isCurrentArticle: true },
            { meaning: '消散', sentence: '长烟一空', isCurrentArticle: true }
          ]
        },
        {
          id: 'yyl-yc-5',
          word: '通',
          meanings: [
            { meaning: '通向', sentence: '北通巫峡', isCurrentArticle: true },
            { meaning: '顺利', sentence: '政通人和', isCurrentArticle: true }
          ]
        },
        {
          id: 'yyl-yc-6',
          word: '和',
          meanings: [
            { meaning: '和乐', sentence: '政通人和', isCurrentArticle: true },
            { meaning: '和煦', sentence: '至若春和景明', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'yyl-cl-1', word: '北/南', type: '名词作状语', usageMeaning: '向北、向南', sentence: '北通巫峡，南极潇湘' },
        { id: 'yyl-cl-2', word: '先/后', type: '名词作状语', usageMeaning: '在……之前、在……之后', sentence: '先天下之忧而忧，后天下之乐而乐' },
        { id: 'yyl-cl-3', word: '守', type: '名词作动词', usageMeaning: '做太守', sentence: '滕子京谪守巴陵郡' },
        { id: 'yyl-cl-4', word: '谗/讥', type: '动词作名词', usageMeaning: '谗言、讥讽的话', sentence: '忧谗畏讥' },
        { id: 'yyl-cl-5', word: '通', type: '动词作名词', usageMeaning: '通向的地方', sentence: '然则北通巫峡' }
      ],
      wenyanXuci: [
        {
          id: 'yyl-xc-1',
          word: '之',
          functions: [
            { role: '助词，的', meaning: '结构助词', sentence: '前人之述备矣 / 览物之情' },
            { role: '助词，的', meaning: '后置定语标志或结构助词', sentence: '先天下之忧而忧' }
          ]
        },
        {
          id: 'yyl-xc-2',
          word: '以',
          functions: [
            { role: '介词，因为', meaning: '表示原因', sentence: '不以物喜，不以己悲' },
            { role: '连词，来', meaning: '表目的', sentence: '属予作文以记之' }
          ]
        },
        {
          id: 'yyl-xc-3',
          word: '则',
          functions: [
            { role: '副词，就是', meaning: '加强判断', sentence: '此则岳阳楼之大观也' },
            { role: '连词，那么', meaning: '表示承接', sentence: '然则北通巫峡' }
          ]
        },
        {
          id: 'yyl-xc-4',
          word: '而',
          functions: [
            { role: '连词，表承接', meaning: '顺接', sentence: '感极而悲者矣' },
            { role: '连词，表转折', meaning: '然而、转折', sentence: '而或长烟一空' }
          ]
        },
        {
          id: 'yyl-xc-5',
          word: '其',
          functions: [
            { role: '代词，那', meaning: '指示代词', sentence: '其喜洋洋者矣' },
            { role: '副词，大概', meaning: '表揣测', sentence: '其必曰“先天下之忧而忧”' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'yyl-js-1', type: '判断句', sentence: '此则岳阳楼之大观也', translation: '这就是岳阳楼的雄伟壮丽景象。（“则……也”表判断）' },
        { id: 'yyl-js-2', type: '倒装句', subType: '宾语前置', sentence: '微斯人，吾谁与归？', translation: '如果没有这样的人，我同谁一道呢？（正常语序为“吾与谁归”）' },
        { id: 'yyl-js-3', type: '倒装句', subType: '状语后置', sentence: '刻唐贤今人诗赋于其上', translation: '在上面刻上唐代名家和当代人的诗赋。（正常语序为“于其上刻唐贤今人诗赋”）' },
        { id: 'yyl-js-4', type: '省略句', sentence: '（予）属予作文以记之', translation: '（滕子京）嘱托我写篇文章来记述它。' },
        { id: 'yyl-js-5', type: '省略句', sentence: '（滕子京）谪守巴陵郡', translation: '（滕子京）降职被贬到巴陵郡做太守。' }
      ],
      gudingJiegou: [
        { id: 'yyl-gd-1', structure: '然则', meaning: '固定结构，可译为“既然这样，那么”', sentence: '然则北通巫峡，南极潇湘' }
      ]
    }
  },

  // 2. 《醉翁亭记》欧阳修
  {
    id: 'g9-v1-02',
    title: '醉翁亭记',
    author: '欧阳修',
    dynasty: '北宋',
    grade: 'grade9',
    volume: 'vol1',
    genre: '山水游记',
    intro: '《醉翁亭记》是欧阳修被贬滁州知州时写的一篇名作。文章以醉翁亭为核心，描摹了滁州秀丽的山水风光、朝暮四时的变幻美景以及太守与民同乐的祥和图景，寄托了作者寄情山水、随遇而安、与民同乐的旷达胸襟。',
    paragraphs: [
      '环滁皆山也。其西南诸峰，林壑尤美，望之蔚然而深秀者，琅琊也。山行六七里，渐闻水声潺潺，而泻出于两峰之间者，酿泉也。峰回路转，有亭翼然临于泉上者，醉翁亭也。作亭者谁？山之僧智仙也。名之者谁？太守自谓也。太守与客来饮于此，饮少辄醉，而年又最高，故自号曰醉翁也。醉翁之意不在酒，在乎山水之间也。山水之乐，得之心而寓之酒也。',
      '若夫日出而林霏开，云归而岩穴暝，晦明变化者，山间之朝暮也。野芳发而幽香，佳木秀而繁阴，风霜高洁，水落而石出者，山间之四时也。朝而往，暮而归，四时之景不同，而乐亦无穷也。',
      '至于负者歌于途，行者休于树，前者呼，后者应，伛偻提携，往来而不绝者，滁人游也。临溪而渔，溪深而鱼肥。酿泉为酒，泉香而酒洌；山肴野蔌，杂然而前陈者，太守宴也。宴酣之乐，非丝非竹，射者中，弈者胜，觥筹交错，起坐而喧哗者，众宾欢也。苍颜白发，颓然乎其间者，太守醉也。',
      '已而夕阳在山，人影散乱，太守归而宾客从也。树林阴翳，鸣声上下，游人去而禽鸟乐也。然而禽鸟知山林之乐，而不知人之乐；人知从太守游而乐，而不知太守之乐其乐也。醉能同其乐，醒能述以文者，太守也。太守谓谁？庐陵欧阳修也。'
    ],
    sentencePairs: [
      {
        id: 'zwt-1',
        original: '环滁皆山也。其西南诸峰，林壑尤美，望之蔚然而深秀者，琅琊也。',
        translation: '滁州城四周都是山。它西南方向的各个山峰，树林和山谷尤其优美，远远望去树木茂密并且幽深秀丽的，是琅琊山。',
        annotations: [
          { keyword: '滁', category: 'shengciZhuyin', explanation: 'chú，滁州。' },
          { keyword: '壑', category: 'shengciZhuyin', explanation: 'hè，山谷。' },
          { keyword: '琅琊', category: 'shengciZhuyin', explanation: 'láng yá，山名。' },
          { keyword: '秀', category: 'yiciDuoyi', explanation: '秀丽。' }
        ]
      },
      {
        id: 'zwt-2',
        original: '山行六七里，渐闻水声潺潺，而泻出于两峰之间者，酿泉也。',
        translation: '沿着山路走六七里，渐渐听到潺潺的水声，从两座山峰之间倾泻而出的，是酿泉。',
        annotations: [
          { keyword: '山行', category: 'cileiHuoyong', explanation: '“山”名词作状语，沿着山路。' },
          { keyword: '潺潺', category: 'shengciZhuyin', explanation: 'chán，水声。' },
          { keyword: '酿泉', category: 'shengciZhuyin', explanation: 'niàng，泉水名。' }
        ]
      },
      {
        id: 'zwt-3',
        original: '峰回路转，有亭翼然临于泉上者，醉翁亭也。作亭者谁？山之僧智仙也。名之者谁？太守自谓也。',
        translation: '山势回环，山路转弯，有一座亭子像鸟张开翅膀一样高踞在泉水之上的，是醉翁亭。修建亭子的人是谁？是山里的和尚智仙。给它命名的人是谁？是太守用自己的别号称呼它的。',
        annotations: [
          { keyword: '翼然', category: 'cileiHuoyong', explanation: '“翼”名词作状语，像鸟张开翅膀一样。' },
          { keyword: '名', category: 'cileiHuoyong', explanation: '名词作动词，命名。' },
          { keyword: '谓', category: 'yiciDuoyi', explanation: '动词，命名。' }
        ]
      },
      {
        id: 'zwt-4',
        original: '太守与客来饮于此，饮少辄醉，而年又最高，故自号曰醉翁也。醉翁之意不在酒，在乎山水之间也。山水之乐，得之心而寓之酒也。',
        translation: '太守同宾客来到这里饮酒，喝得少却总是醉，而年纪又是最大，所以给自己起号叫醉翁。醉翁的情趣不在于酒，而在于山水之间啊。欣赏山水的乐趣，领会在心里寄托在酒上。',
        annotations: [
          { keyword: '辄', category: 'shengciZhuyin', explanation: 'zhé，就。' },
          { keyword: '号', category: 'cileiHuoyong', explanation: '名词作动词，取号。' },
          { keyword: '意', category: 'gujin', explanation: '古义：意趣、情趣；今义：意思、意义。' },
          { keyword: '在乎', category: 'gudingJiegou', explanation: '固定结构，在于。' }
        ]
      },
      {
        id: 'zwt-5',
        original: '若夫日出而林霏开，云归而岩穴暝，晦明变化者，山间之朝暮也。野芳发而幽香，佳木秀而繁阴，风霜高洁，水落而石出者，山间之四时也。',
        translation: '像那太阳出来树林里的雾气散开，云雾聚拢山谷洞穴就昏暗了，阴暗明朗变化莫测的，是山间的早晨和傍晚。野花开放散发出清幽的香气，美好的树木枝叶繁茂形成浓密的绿荫，风霜高洁，水落下去石头显露出来的，是山间的四季。',
        annotations: [
          { keyword: '芳', category: 'gujin', explanation: '古义：花；今义：芳香。' },
          { keyword: '秀', category: 'gujin', explanation: '古义：茂盛；今义：清秀。' },
          { keyword: '归', category: 'yiciDuoyi', explanation: '聚拢。' }
        ]
      },
      {
        id: 'zwt-6',
        original: '临溪而渔，溪深而鱼肥。酿泉为酒，泉香而酒洌；山肴野蔌，杂然而前陈者，太守宴也。',
        translation: '来到溪边捕鱼，溪水深鱼儿肥。用酿泉的泉水酿酒，泉水香甜酒水清澈；山中的野味和野菜，杂乱地陈列在面前的，是太守的宴席。',
        annotations: [
          { keyword: '临', category: 'yiciDuoyi', explanation: '靠近。' }
        ]
      },
      {
        id: 'zwt-7',
        original: '宴酣之乐，非丝非竹，射者中，弈者胜，觥筹交错，起坐而喧哗者，众宾欢也。苍颜白发，颓然乎其间者，太守醉也。',
        translation: '尽情宴饮的乐趣，不在于管弦乐器，投壶的射中了，下棋的获胜了，酒杯和酒筹交互错杂，站起坐下大声喧哗的，是众宾客欢乐的场面。面容苍老、满头白发，醉倒在众人中间的，是太守喝醉了。',
        annotations: [
          { keyword: '丝/竹', category: 'gujin', explanation: '古义：弦乐器和管乐器；今义：丝线与竹子。' },
          { keyword: '弈', category: 'shengciZhuyin', explanation: 'yì，下棋。' },
          { keyword: '觥筹', category: 'shengciZhuyin', explanation: 'gōng chóu，酒杯与酒筹。' },
          { keyword: '颓然', category: 'shengciZhuyin', explanation: 'tuí，醉倒的样子。' }
        ]
      },
      {
        id: 'zwt-8',
        original: '然而禽鸟知山林之乐，而不知人之乐；人知从太守游而乐，而不知太守之乐其乐也。醉能同其乐，醒能述以文者，太守也。太守谓谁？庐陵欧阳修也。',
        translation: '然而鸟儿只知道山林的乐趣，却不知道游人的乐趣；游人只知道跟着太守游玩而快乐，却不知道太守以他们的快乐为快乐啊。醉了能同大家一起欢乐，醒来能用文章记述这乐事的人，是太守。太守是谁？就是庐陵欧阳修啊。',
        annotations: [
          { keyword: '乐其乐', category: 'cileiHuoyong', explanation: '前“乐”为形容词意动用法，以……为乐。' },
          { keyword: '阴翳', category: 'shengciZhuyin', explanation: 'yì，枝叶繁茂遮蔽。' },
          { keyword: '谓', category: 'yiciDuoyi', explanation: '是，为。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'zwt-zy-1', word: '环滁皆山也', pinyin: 'chú', note: '滁 chú 州' },
        { id: 'zwt-zy-2', word: '林壑尤美', pinyin: 'hè', note: '山沟、山谷' },
        { id: 'zwt-zy-3', word: '琅琊也', pinyin: 'láng yá', note: '琅 láng 琊 yá 山' },
        { id: 'zwt-zy-4', word: '水声潺潺', pinyin: 'chán', note: '水流声' },
        { id: 'zwt-zy-5', word: '酿泉', pinyin: 'niàng', note: '泉名' },
        { id: 'zwt-zy-6', word: '饮少辄醉', pinyin: 'zhé', note: '辄 zhé：就' },
        { id: 'zwt-zy-7', word: '弈者胜', pinyin: 'yì', note: '弈 yì：下棋' },
        { id: 'zwt-zy-8', word: '觥筹交错', pinyin: 'gōng chóu', note: '觥 gōng（酒杯），筹 chóu（酒筹）' },
        { id: 'zwt-zy-9', word: '树林阴翳', pinyin: 'yì', note: '翳 yì：遮蔽' },
        { id: 'zwt-zy-10', word: '颓然乎其间者', pinyin: 'tuí', note: '颓 tuí：醉倒的样子（醉倒在众人中间）' }
      ],
      tongjia: [],
      gujin: [
        { id: 'zwt-gj-1', word: '意', ancientMeaning: '意趣、情趣', modernMeaning: '意思、意义', sentence: '醉翁之意不在酒' },
        { id: 'zwt-gj-2', word: '芳', ancientMeaning: '花', modernMeaning: '芳香', sentence: '野芳发而幽香' },
        { id: 'zwt-gj-3', word: '秀', ancientMeaning: '茂盛', modernMeaning: '清秀', sentence: '佳木秀而繁阴' },
        { id: 'zwt-gj-4', word: '颓然', ancientMeaning: '醉倒的样子', modernMeaning: '颓废的样子', sentence: '颓然乎其间者' },
        { id: 'zwt-gj-5', word: '丝/竹', ancientMeaning: '弦乐器、管乐器', modernMeaning: '丝线、竹子', sentence: '非丝非竹' }
      ],
      yiciDuoyi: [
        {
          id: 'zwt-yc-1',
          word: '乐',
          meanings: [
            { meaning: '以……为乐 / 乐趣', sentence: '不知太守之乐其乐', isCurrentArticle: true },
            { meaning: '乐趣', sentence: '山水之乐', isCurrentArticle: true }
          ]
        },
        {
          id: 'zwt-yc-2',
          word: '归',
          meanings: [
            { meaning: '回去', sentence: '太守归而宾客从也', isCurrentArticle: true },
            { meaning: '聚拢', sentence: '云归而岩穴暝', isCurrentArticle: true },
            { meaning: '归依', sentence: '微斯人，吾谁与归（《岳阳楼记》）', isCurrentArticle: false }
          ]
        },
        {
          id: 'zwt-yc-3',
          word: '谓',
          meanings: [
            { meaning: '命名', sentence: '太守自谓也', isCurrentArticle: true },
            { meaning: '是，为', sentence: '太守谓谁', isCurrentArticle: true }
          ]
        },
        {
          id: 'zwt-yc-4',
          word: '秀',
          meanings: [
            { meaning: '秀丽', sentence: '蔚然而深秀者', isCurrentArticle: true },
            { meaning: '植物开花结实、茂盛', sentence: '佳木秀而繁阴', isCurrentArticle: true }
          ]
        },
        {
          id: 'zwt-yc-5',
          word: '临',
          meanings: [
            { meaning: '居高面下', sentence: '有亭翼然临于泉上者', isCurrentArticle: true },
            { meaning: '靠近', sentence: '临溪而渔', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'zwt-cl-1', word: '山', type: '名词作状语', usageMeaning: '沿着山路', sentence: '山行六七里' },
        { id: 'zwt-cl-2', word: '翼', type: '名词作状语', usageMeaning: '像鸟张开翅膀一样', sentence: '有亭翼然临于泉上者' },
        { id: 'zwt-cl-3', word: '名', type: '名词作动词', usageMeaning: '命名', sentence: '名之者谁' },
        { id: 'zwt-cl-4', word: '号', type: '名词作动词', usageMeaning: '取号', sentence: '故自号曰醉翁也' },
        { id: 'zwt-cl-5', word: '乐', type: '形容词意动用法', usageMeaning: '以……为乐', sentence: '不知太守之乐其乐' }
      ],
      wenyanXuci: [
        {
          id: 'zwt-xc-1',
          word: '而',
          functions: [
            { role: '连词，表承接', meaning: '顺承连接', sentence: '渐闻水声潺潺，而泻出于两峰之间者' },
            { role: '连词，表递进', meaning: '并且、而且', sentence: '饮少辄醉，而年又最高' },
            { role: '连词，表承接', meaning: '顺承连接', sentence: '游人去而禽鸟乐也' }
          ]
        },
        {
          id: 'zwt-xc-2',
          word: '也',
          functions: [
            { role: '语气助词，表陈述', meaning: '用于句末加强陈述语气', sentence: '环滁皆山也' },
            { role: '语气助词，表判断', meaning: '用于判断句句末', sentence: '山之僧智仙也' },
            { role: '语气助词，无实义', meaning: '舒缓语气', sentence: '在乎山水之间也' }
          ]
        },
        {
          id: 'zwt-xc-3',
          word: '之',
          functions: [
            { role: '助词，凑足音节', meaning: '无实义', sentence: '望之蔚然而深秀者' },
            { role: '助词，的', meaning: '结构助词', sentence: '山水之乐' },
            { role: '助词，取消独立性', meaning: '主谓之间取消独立性', sentence: '不知太守之乐其乐' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'zwt-js-1', type: '判断句', sentence: '环滁皆山也', translation: '滁州城四周都是山。（句末“也”表判断）' },
        { id: 'zwt-js-2', type: '判断句', sentence: '望之蔚然而深秀者，琅琊也', translation: '远远望去树木茂密并且幽深秀丽的，是琅琊山。（“……者，……也”表判断）' },
        { id: 'zwt-js-3', type: '倒装句', subType: '状语后置', sentence: '有亭翼然临于泉上者', translation: '有一座亭子像鸟张开翅膀一样高踞在泉水之上的。（正常语序为“有亭翼然于泉上临者”）' },
        { id: 'zwt-js-4', type: '倒装句', subType: '省略介词', sentence: '得之心而寓之酒也', translation: '领会在心里寄托在酒上。（省略介词“于”，应为“得之于心而寓之于酒也”）' },
        { id: 'zwt-js-5', type: '省略句', sentence: '（太守）饮少辄醉', translation: '（太守）喝得少却总是醉。' },
        { id: 'zwt-js-6', type: '省略句', sentence: '（太守）自号曰醉翁也', translation: '（太守）给自己起号叫醉翁。' }
      ],
      gudingJiegou: [
        { id: 'zwt-gd-1', structure: '在乎', meaning: '固定结构，可译为“在于”', sentence: '在乎山水之间也' }
      ]
    }
  },

  // 3. 《湖心亭看雪》张岱
  {
    id: 'g9-v1-03',
    title: '湖心亭看雪',
    author: '张岱',
    dynasty: '明末清初',
    grade: 'grade9',
    volume: 'vol1',
    genre: '白描小品',
    intro: '《湖心亭看雪》是明末清初文学家张岱的代表作。文章运用白描手法，勾勒出西湖大雪后奇寒幽绝的雪景与湖心亭偶遇知音的奇遇，字里行间流露出超凡脱俗的情趣以及深沉的故国之思。',
    paragraphs: [
      '崇祯五年十二月，余住西湖。大雪三日，湖中人鸟声俱绝。是日更定矣，余拏一小舟，拥毳衣炉火，独往湖心亭看雪。雾凇沆砀，天与云与山与水，上下一白，湖上影子，惟长堤一痕、湖心亭一点、与余舟一芥、舟中人两三粒而已。',
      '到亭上，有两人铺毡对坐，一童子烧酒炉正沸。见余大喜曰：“湖中焉得更有此人！”拉余同饮。余强饮三大白而别。问其姓氏，是金陵人，客此。及下船，舟子喃喃曰：“莫说相公痴，更有痴似相公者。”'
    ],
    sentencePairs: [
      {
        id: 'hxt-1',
        original: '崇祯五年十二月，余住西湖。大雪三日，湖中人鸟声俱绝。',
        translation: '崇祯五年十二月，我住在西湖。接连下了三天大雪，西湖中人和飞鸟的声音都消失了。',
        annotations: [
          { keyword: '崇祯', category: 'shengciZhuyin', explanation: 'zhēn，明思宗年号。' },
          { keyword: '余', category: 'gujin', explanation: '古义：我；今义：剩下。' },
          { keyword: '大雪', category: 'cileiHuoyong', explanation: '名词作动词，下大雪。' }
        ]
      },
      {
        id: 'hxt-2',
        original: '是日更定矣，余拏一小舟，拥毳衣炉火，独往湖心亭看雪。',
        translation: '这一天初更以后，我撑着一只小船，裹着细毛皮衣、带着火炉，独自前往湖心亭看雪。',
        annotations: [
          { keyword: '是', category: 'gujin', explanation: '古义：这；今义：判断动词。' },
          { keyword: '更定', category: 'gujin', explanation: '古义：古代夜间计时单位，更定指初更以后；今义：更加。' },
          { keyword: '拏', category: 'tongjia', explanation: 'ná，同“桡”，撑船。' },
          { keyword: '毳衣', category: 'shengciZhuyin', explanation: 'cuì，细毛皮衣。' }
        ]
      },
      {
        id: 'hxt-3',
        original: '雾凇沆砀，天与云与山与水，上下一白，湖上影子，惟长堤一痕、湖心亭一点、与余舟一芥、舟中人两三粒而已。',
        translation: '湖面上冰花弥漫，水气凝华成一片白茫茫，天与云与山与水，上下全是一片雪白。湖上的影子，只有像一条痕迹的长堤、像一个点的湖心亭、像一粒草籽般的小船，以及船中两三个像米粒般的人罢了。',
        annotations: [
          { keyword: '雾凇沆砀', category: 'shengciZhuyin', explanation: 'sōng hàng dàng，白汽凝华弥漫貌。' },
          { keyword: '芥', category: 'shengciZhuyin', explanation: 'jiè，小草、草芥。' },
          { keyword: '一', category: 'yiciDuoyi', explanation: '全，一片。' }
        ]
      },
      {
        id: 'hxt-4',
        original: '到亭上，有两人铺毡对坐，一童子烧酒炉正沸。见余大喜曰：“湖中焉得更有此人！”拉余同饮。',
        translation: '到了湖心亭上，看见有两个人铺着毛毡相对而坐，一个童子正在把酒炉烧得滚沸。他们看见我，非常高兴地说：“在湖中哪能还碰上这样有闲情逸致的人！”拉着我一同饮酒。',
        annotations: [
          { keyword: '铺毡', category: 'shengciZhuyin', explanation: 'zhān，毛毡。' },
          { keyword: '焉得', category: 'gudingJiegou', explanation: '固定结构，哪能。' },
          { keyword: '更', category: 'yiciDuoyi', explanation: '副词，还。' }
        ]
      },
      {
        id: 'hxt-5',
        original: '余强饮三大白而别。问其姓氏，是金陵人，客此。及下船，舟子喃喃曰：“莫说相公痴，更有痴似相公者。”',
        translation: '我尽力喝了三大杯酒然后告别。问他们的姓名，原来是金陵人，客居在此。等到了下船的时候，船夫轻声自言自语道：“不要说相公痴，还有比相公更痴的人呢！”',
        annotations: [
          { keyword: '客', category: 'cileiHuoyong', explanation: '名词作动词，客居。' },
          { keyword: '喃喃', category: 'shengciZhuyin', explanation: 'nán，低语声。' },
          { keyword: '痴', category: 'shengciZhuyin', explanation: 'chī，痴迷、情痴。' }
        ]
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'hxt-zy-1', word: '崇祯五年', pinyin: 'zhēn', note: '明思宗年号' },
        { id: 'hxt-zy-2', word: '拏一小舟', pinyin: 'ná', note: '撑船' },
        { id: 'hxt-zy-3', word: '毳衣炉火', pinyin: 'cuì', note: '细毛皮衣' },
        { id: 'hxt-zy-4', word: '雾凇沆砀', pinyin: 'sōng hàng dàng', note: '凇 sōng，沆 hàng，砀 dàng' },
        { id: 'hxt-zy-5', word: '一芥', pinyin: 'jiè', note: '小草，比喻微小' },
        { id: 'hxt-zy-6', word: '铺毡对坐', pinyin: 'zhān', note: '毛毡' },
        { id: 'hxt-zy-7', word: '喃喃', pinyin: 'nán', note: '低语声' },
        { id: 'hxt-zy-8', word: '痴', pinyin: 'chī', note: '入迷、执着' }
      ],
      tongjia: [
        { id: 'hxt-tj-1', char: '拏', originalChar: '桡', meaning: '撑（船）', sentence: '余拏一小舟' }
      ],
      gujin: [
        { id: 'hxt-gj-1', word: '余', ancientMeaning: '我', modernMeaning: '剩下', sentence: '余住西湖' },
        { id: 'hxt-gj-2', word: '是', ancientMeaning: '这', modernMeaning: '判断动词', sentence: '是日更定' },
        { id: 'hxt-gj-3', word: '更', ancientMeaning: '古代夜间计时单位', modernMeaning: '更加', sentence: '是日更定' },
        { id: 'hxt-gj-4', word: '焉', ancientMeaning: '哪里', modernMeaning: '语气词', sentence: '湖中焉得更有此人' }
      ],
      yiciDuoyi: [
        {
          id: 'hxt-yc-1',
          word: '一',
          meanings: [
            { meaning: '全', sentence: '上下一白', isCurrentArticle: true },
            { meaning: '数词，一', sentence: '长堤一痕', isCurrentArticle: true }
          ]
        },
        {
          id: 'hxt-yc-2',
          word: '更',
          meanings: [
            { meaning: '古代夜间计时单位', sentence: '是日更定', isCurrentArticle: true },
            { meaning: '副词，还', sentence: '湖中焉得更有此人', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'hxt-cl-1', word: '雪', type: '名词作动词', usageMeaning: '下雪', sentence: '大雪三日' },
        { id: 'hxt-cl-2', word: '客', type: '名词作动词', usageMeaning: '客居', sentence: '客此' }
      ],
      wenyanXuci: [
        {
          id: 'hxt-xc-1',
          word: '而',
          functions: [
            { role: '连词，表承接', meaning: '顺承连接', sentence: '余强饮三大白而别' }
          ]
        },
        {
          id: 'hxt-xc-2',
          word: '于',
          functions: [
            { role: '介词，在', meaning: '引出地点', sentence: '余住西湖（省略“于”） / 相与步于中庭（《记承天寺夜游》）' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'hxt-js-1', type: '判断句', sentence: '是金陵人', translation: '是金陵人。（通过语意表肯定判断）' },
        { id: 'hxt-js-2', type: '倒装句/省略句', subType: '省略主语', sentence: '问其姓氏，是金陵人，客此', translation: '问他们的姓名，原来是金陵人，客居在此。（省略主语“余”与“两人”）' },
        { id: 'hxt-js-3', type: '省略句', sentence: '余拏一小舟', translation: '我撑着一只小船。' }
      ],
      gudingJiegou: [
        { id: 'hxt-gd-1', structure: '焉得', meaning: '固定结构，可译为“哪能”', sentence: '湖中焉得更有此人' }
      ]
    }
  },

  // 4. 《曹刿论战》——《左传》
  {
    id: 'g9-v1-04',
    title: '曹刿论战',
    author: '左丘明（《左传》）',
    dynasty: '先秦',
    grade: 'grade9',
    volume: 'vol1',
    genre: '历史散文',
    intro: '本文通过记述弱鲁战胜强齐的长勺之战，以及曹刿战前论战、战后论胜的言行，表现曹刿卓越的政治远见和军事才能，说明只有取信于民、运用正确的战略战术并掌握作战时机，才能取得战争胜利的道理。',
    paragraphs: [
      '十年春，齐师伐我。公将战，曹刿请见。其乡人曰：“肉食者谋之，又何间焉？”刿曰：“肉食者鄙，未能远谋。”乃入见。问：“何以战？”公曰：“衣食所安，弗敢专也，必以分人。”对曰：“小惠未徧，民弗从也。”公曰：“牺牲玉帛，弗敢加也，必以信。”对曰：“小信未孚，神弗福也。”公曰：“小大之狱，虽不能察，必以情。”对曰：“忠之属也。可以一战。战则请从。”',
      '公与之乘，战于长勺。公将鼓之。刿曰：“未可。”齐人三鼓。刿曰：“可矣。”齐师败绩。公将驰之。刿曰：“未可。”下视其辙，登轼而望之，曰：“可矣。”遂逐齐师。',
      '既克，公问其故。对曰：“夫战，勇气也。一鼓作气，再而衰，三而竭。彼竭我盈，故克之。夫大国，难测也，惧有伏焉。吾视其辙乱，望其旗靡，故逐之。”'
    ],
    sentencePairs: [
      {
        id: 'g9v1-cglz-1',
        original: '十年春，齐师伐我。公将战，曹刿请见。其乡人曰：“肉食者谋之，又何间焉？”',
        translation: '鲁庄公十年的春天，齐国军队攻打鲁国。庄公准备迎战，曹刿请求进见。他的同乡说：“大官们自会谋划这事，你又何必参与呢？”'
      },
      {
        id: 'g9v1-cglz-2',
        original: '刿曰：“肉食者鄙，未能远谋。”乃入见。问：“何以战？”',
        translation: '曹刿说：“当权者目光短浅，不能深谋远虑。”于是入朝进见。曹刿问：“您凭什么作战？”'
      },
      {
        id: 'g9v1-cglz-3',
        original: '公曰：“衣食所安，弗敢专也，必以分人。”对曰：“小惠未徧，民弗从也。”',
        translation: '庄公说：“衣食这类安身养生的东西，我不敢独自专享，一定把它分给身边的人。”曹刿回答：“这种小恩小惠未能遍及百姓，老百姓是不会听从您的。”'
      },
      {
        id: 'g9v1-cglz-4',
        original: '公曰：“牺牲玉帛，弗敢加也，必以信。”对曰：“小信未孚，神弗福也。”',
        translation: '庄公说：“祭祀用的牛羊猪和玉器丝帛，我不敢虚夸数目，一定做到诚信。”曹刿说：“这是小信用，未能使神灵信服，神明是不会赐福保佑您的。”'
      },
      {
        id: 'g9v1-cglz-5',
        original: '公曰：“小大之狱，虽不能察，必以情。”对曰：“忠之属也。可以一战。战则请从。”',
        translation: '庄公说：“大大小小的诉讼案件，即使不能一一明察，也一定按照诚心来处理。”曹刿说：“这是尽了本职的一类事情。可以凭这个打一仗。作战时请允许我跟随前去。”'
      },
      {
        id: 'g9v1-cglz-6',
        original: '公与之乘，战于长勺。公将鼓之。刿曰：“未可。”齐人三鼓。刿曰：“可矣。”齐师败绩。公将驰之。刿曰：“未可。”下视其辙，登轼而望之，曰：“可矣。”遂逐齐师。',
        translation: '庄公与曹刿同乘一辆战车，在长勺同齐军作战。庄公刚要击鼓进军。曹刿说：“还不行。”齐军擂了三次战鼓。曹刿说：“可以击鼓了。”齐军大败。庄公准备驱车追击。曹刿说：“还不行。”他下车观察齐军车轮印，又登上车前横木瞭望齐军，说：“可以追击了。”于是追击齐军。'
      },
      {
        id: 'g9v1-cglz-7',
        original: '既克，公问其故。对曰：“夫战，勇气也。一鼓作气，再而衰，三而竭。彼竭我盈，故克之。夫大国，难测也，惧有伏焉。吾视其辙乱，望其旗靡，故逐之。”',
        translation: '战胜以后，庄公问取胜的原因。曹刿回答：“作战，靠的是勇气。第一次击鼓能够鼓起士气，第二次击鼓士气减弱，第三次击鼓士气已经穷尽了。敌人士气穷尽而我方士气旺盛，所以战胜了他们。大国难以揣测，担心那里有埋伏。我看到他们的车轮印混乱，望见他们的旗帜倒下了，所以追击他们。”'
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'g9v1-cglz-zy-1', word: '曹刿', pinyin: 'guì' },
        { id: 'g9v1-cglz-zy-2', word: '又何间焉', pinyin: 'jiàn' },
        { id: 'g9v1-cglz-zy-3', word: '肉食者鄙', pinyin: 'bǐ' },
        { id: 'g9v1-cglz-zy-4', word: '小惠未徧', pinyin: 'biàn', note: '同“遍”' },
        { id: 'g9v1-cglz-zy-5', word: '牺牲玉帛', pinyin: 'bó' },
        { id: 'g9v1-cglz-zy-6', word: '弗敢加也', pinyin: 'fú' },
        { id: 'g9v1-cglz-zy-7', word: '小信未孚', pinyin: 'fú' },
        { id: 'g9v1-cglz-zy-8', word: '下视其辙', pinyin: 'zhé' },
        { id: 'g9v1-cglz-zy-9', word: '登轼而望', pinyin: 'shì' },
        { id: 'g9v1-cglz-zy-10', word: '彼竭我盈', pinyin: 'jié' },
        { id: 'g9v1-cglz-zy-11', word: '望其旗靡', pinyin: 'mǐ' }
      ],
      tongjia: [
        { id: 'g9v1-cglz-tj-1', char: '徧', originalChar: '遍', meaning: '遍及、普遍', sentence: '小惠未徧' }
      ],
      gujin: [
        { id: 'g9v1-cglz-gj-1', word: '狱', ancientMeaning: '诉讼案件', modernMeaning: '监狱', sentence: '小大之狱' },
        { id: 'g9v1-cglz-gj-2', word: '牺牲', ancientMeaning: '祭祀用的纯色全体牲畜', modernMeaning: '为正义舍弃利益', sentence: '牺牲玉帛' },
        { id: 'g9v1-cglz-gj-3', word: '可以', ancientMeaning: '可以凭借', modernMeaning: '能够、许可', sentence: '可以一战' },
        { id: 'g9v1-cglz-gj-4', word: '肉食者', ancientMeaning: '居高位、享厚禄的人', modernMeaning: '吃肉的人', sentence: '肉食者' },
        { id: 'g9v1-cglz-gj-5', word: '间', ancientMeaning: '参与', modernMeaning: '间隔、中间', sentence: '又何间焉' },
        { id: 'g9v1-cglz-gj-6', word: '情', ancientMeaning: '诚心、实情', modernMeaning: '感情', sentence: '必以情' }
      ],
      yiciDuoyi: [
        {
          id: 'g9v1-cglz-yc-1',
          word: '故',
          meanings: [
            { meaning: '原因、缘故', sentence: '公问其故', isCurrentArticle: true },
            { meaning: '所以、因此', sentence: '故逐之', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-cglz-yc-2',
          word: '以',
          meanings: [
            { meaning: '凭借', sentence: '何以战', isCurrentArticle: true },
            { meaning: '把', sentence: '必以分人', isCurrentArticle: true },
            { meaning: '按照', sentence: '必以情', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-cglz-yc-3',
          word: '之',
          meanings: [
            { meaning: '助词，的', sentence: '小大之狱', isCurrentArticle: true },
            { meaning: '音节助词，无实义', sentence: '公将鼓之', isCurrentArticle: true },
            { meaning: '代词，代这件事', sentence: '肉食者谋之', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'g9v1-cglz-cl-1', word: '福', type: '名词作动词', usageMeaning: '赐福、保佑', sentence: '神弗福也' },
        { id: 'g9v1-cglz-cl-2', word: '鼓', type: '名词作动词', usageMeaning: '击鼓进军', sentence: '公将鼓之' }
      ],
      wenyanXuci: [
        {
          id: 'g9v1-cglz-xc-1',
          word: '其',
          functions: [
            { role: '代词，他的', meaning: '他的', sentence: '其乡人曰' },
            { role: '代词，其中的', meaning: '其中的', sentence: '公问其故' }
          ]
        },
        {
          id: 'g9v1-cglz-xc-2',
          word: '焉',
          functions: [
            { role: '兼词，于此', meaning: '兼词，于此，可译为“呢”', sentence: '又何间焉' }
          ]
        },
        {
          id: 'g9v1-cglz-xc-3',
          word: '弗',
          functions: [
            { role: '副词，不', meaning: '不', sentence: '弗敢专也' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'g9v1-cglz-js-1', type: '判断句', sentence: '夫战，勇气也；忠之属也。', analysis: '判断句' },
        { id: 'g9v1-cglz-js-2', type: '倒装句', subType: '宾语前置', sentence: '何以战？', analysis: '正常语序为“以何战”' },
        { id: 'g9v1-cglz-js-3', type: '倒装句', subType: '状语后置', sentence: '战于长勺。', analysis: '状语后置' },
        { id: 'g9v1-cglz-js-4', type: '省略句', sentence: '必以分人', analysis: '“以”后省略宾语“之”' },
        { id: 'g9v1-cglz-js-5', type: '省略句', sentence: '再而衰', analysis: '“再”后省略动词“鼓”' }
      ],
      gudingJiegou: [
        { id: 'g9v1-cglz-gd-1', structure: '何以', meaning: '可译为“凭什么”“依靠什么”', sentence: '何以战' }
      ]
    }
  },

  // 5. 《邹忌讽齐王纳谏》——《战国策》
  {
    id: 'g9-v1-05',
    title: '邹忌讽齐王纳谏',
    author: '刘向辑录（《战国策》）',
    dynasty: '战国 / 西汉',
    grade: 'grade9',
    volume: 'vol1',
    genre: '讽喻散文',
    intro: '本文通过记叙邹忌以家庭琐事设喻，委婉劝谏齐威王广开言路、修明政治，以及齐威王纳谏后齐国大治的故事，说明国君必须广泛采纳批评建议、兴利除弊，才可以兴国的道理，同时表现邹忌善于进谏的智慧和齐威王勇于纳谏的开明。',
    paragraphs: [
      '邹忌修八尺有余，而形貌昳丽。朝服衣冠，窥镜，谓其妻曰：“我孰与城北徐公美？”其妻曰：“君美甚，徐公何能及君也？”城北徐公，齐国之美丽者也。忌不自信，而复问其妾曰：“吾孰与徐公美？”妾曰：“徐公何能及君也？”旦日，客从外来，与坐谈，问之客曰：“吾与徐公孰美？”客曰：“徐公不若君之美也。”明日，徐公来，孰视之，自以为不如；窥镜而自视，又弗如远甚。暮寝而思之，曰：“吾妻之美我者，私我也；妾之美我者，畏我也；客之美我者，欲有求于我也。”',
      '于是入朝见威王，曰：“臣诚知不如徐公美。臣之妻私臣，臣之妾畏臣，臣之客欲有求于臣，皆以美于徐公。今齐地方千里，百二十城，宫妇左右莫不私王，朝廷之臣莫不畏王，四境之内莫不有求于王：由此观之，王之蔽甚矣。”',
      '王曰：“善。”乃下令：“群臣吏民能面刺寡人之过者，受上赏；上书谏寡人者，受中赏；能谤讥于市朝，闻寡人之耳者，受下赏。”令初下，群臣进谏，门庭若市；数月之后，时时而间进；期年之后，虽欲言，无可进者。燕、赵、韩、魏闻之，皆朝于齐。此所谓战胜于朝廷。'
    ],
    sentencePairs: [
      {
        id: 'g9v1-zjf-1',
        original: '邹忌修八尺有余，而形貌昳丽。朝服衣冠，窥镜，谓其妻曰：“我孰与城北徐公美？”',
        translation: '邹忌身高八尺多，容貌光彩美丽。早晨穿戴好衣帽，照着镜子，对他的妻子说：“我与城北徐公相比，哪一个美？”'
      },
      {
        id: 'g9v1-zjf-2',
        original: '明日，徐公来，孰视之，自以为不如；窥镜而自视，又弗如远甚。',
        translation: '第二天，徐公来了，邹忌仔细地端详他，自己觉得不如徐公美；照着镜子看看自己，更觉得远远不如。'
      },
      {
        id: 'g9v1-zjf-3',
        original: '暮寝而思之，曰：“吾妻之美我者，私我也；妾之美我者，畏我也；客之美我者，欲有求于我也。”',
        translation: '晚上躺在床上思考这件事情，说：“我妻子认为我美，是偏爱我；妾认为我美，是害怕我；客人认为我美，是想有求于我。”'
      },
      {
        id: 'g9v1-zjf-4',
        original: '由此观之，王之蔽甚矣。',
        translation: '由此看来，大王您所受的蒙蔽很深啦。'
      },
      {
        id: 'g9v1-zjf-5',
        original: '令初下，群臣进谏，门庭若市；数月之后，时时而间进；期年之后，虽欲言，无可进者。燕、赵、韩、魏闻之，皆朝于齐。',
        translation: '命令刚下达，群臣都来进谏，门前、院内像集市一样；几个月以后，还偶尔有人进谏；满一年以后，即使有人想说，也没有什么可进谏的了。燕、赵、韩、魏等国听说了这件事，都到齐国朝见。'
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'g9v1-zjf-zy-1', word: '昳丽', pinyin: 'yì' },
        { id: 'g9v1-zjf-zy-2', word: '窥镜', pinyin: 'kuī' },
        { id: 'g9v1-zjf-zy-3', word: '孰视之', pinyin: 'shú' },
        { id: 'g9v1-zjf-zy-4', word: '期年', pinyin: 'jī' },
        { id: 'g9v1-zjf-zy-5', word: '间进', pinyin: 'jiàn' },
        { id: 'g9v1-zjf-zy-6', word: '谤讥', pinyin: 'bàng jī' },
        { id: 'g9v1-zjf-zy-7', word: '市朝', pinyin: 'cháo' },
        { id: 'g9v1-zjf-zy-8', word: '朝服衣冠', pinyin: 'zhāo guān' },
        { id: 'g9v1-zjf-zy-9', word: '弗如远甚', pinyin: 'fú' },
        { id: 'g9v1-zjf-zy-10', word: '暮寝', pinyin: 'qǐn' }
      ],
      tongjia: [
        { id: 'g9v1-zjf-tj-1', char: '孰', originalChar: '熟', meaning: '仔细', sentence: '孰视之' }
      ],
      gujin: [
        { id: 'g9v1-zjf-gj-1', word: '讽', ancientMeaning: '用委婉的话暗示、劝告', modernMeaning: '讽刺、嘲笑', sentence: '讽齐王纳谏' },
        { id: 'g9v1-zjf-gj-2', word: '修', ancientMeaning: '长，这里指身高', modernMeaning: '修理', sentence: '邹忌修八尺有余' },
        { id: 'g9v1-zjf-gj-3', word: '明日', ancientMeaning: '第二天', modernMeaning: '将要到来的下一天', sentence: '明日徐公来' },
        { id: 'g9v1-zjf-gj-4', word: '私 / 左右', ancientMeaning: '私：偏爱；左右：君主身边的近臣', modernMeaning: '私：自私；左右：方位词', sentence: '宫妇左右莫不私王' },
        { id: 'g9v1-zjf-gj-5', word: '地方', ancientMeaning: '土地方圆', modernMeaning: '地点、处所', sentence: '今齐地方千里' },
        { id: 'g9v1-zjf-gj-6', word: '刺', ancientMeaning: '指责', modernMeaning: '用尖的东西进入或穿过', sentence: '能面刺寡人之过者' },
        { id: 'g9v1-zjf-gj-7', word: '谤讥', ancientMeaning: '公开指责、议论', modernMeaning: '诽谤、讥讽', sentence: '谤讥于市朝' }
      ],
      yiciDuoyi: [
        {
          id: 'g9v1-zjf-yc-1',
          word: '之',
          meanings: [
            { meaning: '助词，取消句子独立性', sentence: '徐公不若君之美也', isCurrentArticle: true },
            { meaning: '代词，指这种情况', sentence: '由此观之', isCurrentArticle: true },
            { meaning: '助词，的', sentence: '闻寡人之耳者', isCurrentArticle: true },
            { meaning: '代词，指齐国政治清明的情况', sentence: '燕、赵、韩、魏闻之', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-zjf-yc-2',
          word: '于',
          meanings: [
            { meaning: '比', sentence: '皆以美于徐公', isCurrentArticle: true },
            { meaning: '向', sentence: '欲有求于我也', isCurrentArticle: true },
            { meaning: '在', sentence: '能谤讥于市朝', isCurrentArticle: true },
            { meaning: '到', sentence: '皆朝于齐', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-zjf-yc-3',
          word: '朝',
          meanings: [
            { meaning: 'zhāo，早晨', sentence: '朝服衣冠', isCurrentArticle: true },
            { meaning: 'cháo，朝廷', sentence: '于是入朝见威王', isCurrentArticle: true },
            { meaning: 'cháo，朝见', sentence: '皆朝于齐', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'g9v1-zjf-cl-1', word: '服', type: '名词作动词', usageMeaning: '穿戴', sentence: '朝服衣冠' },
        { id: 'g9v1-zjf-cl-2', word: '美', type: '形容词的意动用法', usageMeaning: '认为……美', sentence: '吾妻之美我者' },
        { id: 'g9v1-zjf-cl-3', word: '面', type: '名词作状语', usageMeaning: '当面', sentence: '能面刺寡人之过者' },
        { id: 'g9v1-zjf-cl-4', word: '闻', type: '动词的使动用法', usageMeaning: '使……听到', sentence: '闻寡人之耳者' },
        { id: 'g9v1-zjf-cl-5', word: '私', type: '形容词作动词', usageMeaning: '偏爱', sentence: '臣之妻私臣' },
        { id: 'g9v1-zjf-cl-6', word: '暮', type: '名词作状语', usageMeaning: '在晚上', sentence: '暮寝而思之' }
      ],
      wenyanXuci: [
        {
          id: 'g9v1-zjf-xc-1',
          word: '而',
          functions: [
            { role: '连词，表并列', meaning: '表并列', sentence: '而形貌昳丽' },
            { role: '连词，表承接/修饰', meaning: '表承接/修饰', sentence: '暮寝而思之' },
            { role: '连词，表修饰', meaning: '表修饰', sentence: '时时而间进' }
          ]
        },
        {
          id: 'g9v1-zjf-xc-2',
          word: '莫',
          functions: [
            { role: '无定代词，没有谁', meaning: '没有谁', sentence: '宫妇左右莫不私王' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'g9v1-zjf-js-1', type: '判断句', sentence: '城北徐公，齐国之美丽者也；此所谓战胜于朝廷。', analysis: '判断句' },
        { id: 'g9v1-zjf-js-2', type: '倒装句', subType: '宾语前置', sentence: '忌不自信', analysis: '正常语序为“忌不信自”' },
        { id: 'g9v1-zjf-js-3', type: '倒装句', subType: '状语后置', sentence: '此所谓战胜于朝廷；能谤讥于市朝。', analysis: '状语后置' },
        { id: 'g9v1-zjf-js-4', type: '省略句', sentence: '（邹忌）朝服衣冠；（邹忌）窥镜。', analysis: '省略主语“邹忌”' }
      ],
      gudingJiegou: [
        { id: 'g9v1-zjf-gd-1', structure: '孰与', meaning: '表比较，可译为“与……相比，谁更……”', sentence: '我孰与城北徐公美？' }
      ]
    }
  },

  // 6. 《陈涉世家》——司马迁
  {
    id: 'g9-v1-06',
    title: '陈涉世家',
    author: '司马迁',
    dynasty: '西汉',
    grade: 'grade9',
    volume: 'vol1',
    genre: '历史纪传',
    intro: '本文记叙陈胜、吴广发动大泽乡起义的全过程，揭示起义的根本原因是“天下苦秦久矣”，直接原因是“失期，法皆斩”，表现陈胜少时胸怀大志、不甘平庸的抱负，以及起义军“王侯将相宁有种乎”的反抗精神，展现我国历史上第一次大规模农民起义的壮阔图景。',
    paragraphs: [
      '陈胜者，阳城人也，字涉。吴广者，阳夏人也，字叔。陈涉少时，尝与人佣耕，辍耕之垄上，怅恨久之，曰：“苟富贵，无相忘。”佣者笑而应曰：“若为佣耕，何富贵也？”陈涉太息曰：“嗟乎！燕雀安知鸿鹄之志哉！”',
      '二世元年七月，发闾左適戍渔阳九百人，屯大泽乡。陈胜、吴广皆次当行，为屯长。会天大雨，道不通，度已失期。失期，法皆斩。陈胜、吴广乃谋曰：“今亡亦死，举大计亦死；等死，死国可乎？”陈胜曰：“天下苦秦久矣。吾闻二世少子也，不当立，当立者乃公子扶苏。扶苏以数谏故，上使外将兵。今或闻无罪，二世杀之。百姓多闻其贤，未知其死也。项燕为楚将，数有功，爱士卒，楚人怜之，或以为死，或以为亡。今诚以吾众诈自称公子扶苏、项燕，为天下唱，宜多应者。”吴广以为然。乃行卜。卜者知其指意，曰：“足下事皆成，有功。然足下卜之鬼乎？”陈胜、吴广喜，念鬼，曰：“此教我先威众耳。”乃丹书帛曰“大楚兴，陈胜王”，置人所罾鱼腹中。卒买鱼烹食，得鱼腹中书，固以怪之矣。又间令吴广之次所旁丛祠中，夜篝火，狐鸣呼曰：“大楚兴，陈胜王。”卒皆夜惊恐。旦日，卒中往往语，皆指目陈胜。',
      '吴广素爱人，士卒多为用者。将尉醉，广故数言欲亡，忿恚尉，令辱之，以激怒其众。尉果笞广。尉剑挺，广起，夺而杀尉。陈胜佐之，并杀两尉。召令徒属曰：“公等遇雨，皆已失期，失期当斩。藉第令毋斩，而戍死者固十六七。且壮士不死即已，死即举大名耳，王侯将相宁有种乎！”徒属皆曰：“敬受命。”乃诈称公子扶苏、项燕，从民欲也。袒右，称大楚。为坛而盟，祭以尉首。陈胜自立为将军，吴广为都尉。攻大泽乡，收而攻蕲。蕲下，乃令符离人葛婴将兵徇蕲以东，攻铚、酂、苦、柘、谯皆下之。行收兵。比至陈，车六七百乘，骑千余，卒数万人。'
    ],
    sentencePairs: [
      {
        id: 'g9v1-cssj-1',
        original: '陈胜者，阳城人也，字涉。吴广者，阳夏人也，字叔。',
        translation: '陈胜是阳城人，字涉。吴广是阳夏人，字叔。'
      },
      {
        id: 'g9v1-cssj-2',
        original: '陈涉少时，尝与人佣耕，辍耕之垄上，怅恨久之，曰：“苟富贵，无相忘。”',
        translation: '陈涉年轻时曾受雇给人耕地，停止耕作走到田埂上，惆怅叹息了很久，说：“如果有谁富贵了，不要互相忘记。”'
      },
      {
        id: 'g9v1-cssj-3',
        original: '陈涉太息曰：“嗟乎！燕雀安知鸿鹄之志哉！”',
        translation: '陈涉长叹说：“唉！燕雀怎么能知道鸿鹄的远大志向呢！”'
      },
      {
        id: 'g9v1-cssj-4',
        original: '会天大雨，道不通，度已失期。失期，法皆斩。',
        translation: '恰逢天下大雨，道路不通，估计已经误了期限。误了期限，按照法律都要斩首。'
      },
      {
        id: 'g9v1-cssj-5',
        original: '陈胜曰：“天下苦秦久矣。”',
        translation: '陈胜说：“天下百姓苦于秦朝的统治已经很久了。”'
      },
      {
        id: 'g9v1-cssj-6',
        original: '且壮士不死即已，死即举大名耳，王侯将相宁有种乎！',
        translation: '况且壮士不死便罢，要死就干出一番大事业，王侯将相难道是天生的贵种吗！'
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'g9v1-cssj-zy-1', word: '阳夏', pinyin: 'jiǎ' },
        { id: 'g9v1-cssj-zy-2', word: '辍耕', pinyin: 'chuò' },
        { id: 'g9v1-cssj-zy-3', word: '鸿鹄', pinyin: 'hú' },
        { id: 'g9v1-cssj-zy-4', word: '闾左', pinyin: 'lǘ' },
        { id: 'g9v1-cssj-zy-5', word: '適戍', pinyin: 'zhé shù' },
        { id: 'g9v1-cssj-zy-6', word: '当行', pinyin: 'háng' },
        { id: 'g9v1-cssj-zy-7', word: '度已失期', pinyin: 'duó' },
        { id: 'g9v1-cssj-zy-8', word: '数谏', pinyin: 'shuò' },
        { id: 'g9v1-cssj-zy-9', word: '罾', pinyin: 'zēng' },
        { id: 'g9v1-cssj-zy-10', word: '间令', pinyin: 'jiàn' },
        { id: 'g9v1-cssj-zy-11', word: '篝火', pinyin: 'gōu' },
        { id: 'g9v1-cssj-zy-12', word: '忿恚', pinyin: 'fèn huì' },
        { id: 'g9v1-cssj-zy-13', word: '社稷', pinyin: 'jì' },
        { id: 'g9v1-cssj-zy-14', word: '被坚执锐', pinyin: 'pī' },
        { id: 'g9v1-cssj-zy-15', word: '骑千余', pinyin: 'jì' },
        { id: 'g9v1-cssj-zy-16', word: '车六七百乘', pinyin: 'shèng' },
        { id: 'g9v1-cssj-zy-17', word: '谯', pinyin: 'qiáo' }
      ],
      tongjia: [
        { id: 'g9v1-cssj-tj-1', char: '適', originalChar: '谪', meaning: '发配、流放', sentence: '適戍渔阳' },
        { id: 'g9v1-cssj-tj-2', char: '唱', originalChar: '倡', meaning: '倡导、发起', sentence: '为天下唱' },
        { id: 'g9v1-cssj-tj-3', char: '指', originalChar: '旨', meaning: '意图', sentence: '卜者知其指意' },
        { id: 'g9v1-cssj-tj-4', char: '以', originalChar: '已', meaning: '已经', sentence: '固以怪之矣' },
        { id: 'g9v1-cssj-tj-5', char: '被', originalChar: '披', meaning: '穿着', sentence: '身被坚执锐' }
      ],
      gujin: [
        { id: 'g9v1-cssj-gj-1', word: '会', ancientMeaning: '适逢、恰巧遇到', modernMeaning: '会议、集会', sentence: '会天大雨' },
        { id: 'g9v1-cssj-gj-2', word: '亡', ancientMeaning: '逃跑', modernMeaning: '死亡', sentence: '今亡亦死' },
        { id: 'g9v1-cssj-gj-3', word: '等', ancientMeaning: '同样', modernMeaning: '等待', sentence: '等死' },
        { id: 'g9v1-cssj-gj-4', word: '怜', ancientMeaning: '爱戴', modernMeaning: '怜悯', sentence: '楚人怜之' },
        { id: 'g9v1-cssj-gj-5', word: '往往', ancientMeaning: '到处', modernMeaning: '常常', sentence: '卒中往往语' },
        { id: 'g9v1-cssj-gj-6', word: '间', ancientMeaning: '暗中', modernMeaning: '间隔', sentence: '又间令吴广' },
        { id: 'g9v1-cssj-gj-7', word: '比', ancientMeaning: '等到', modernMeaning: '比较', sentence: '比至陈' },
        { id: 'g9v1-cssj-gj-8', word: '身', ancientMeaning: '亲自', modernMeaning: '身体', sentence: '将军身被坚执锐' },
        { id: 'g9v1-cssj-gj-9', word: '度', ancientMeaning: '估计', modernMeaning: '度过、程度', sentence: '度已失期' }
      ],
      yiciDuoyi: [
        {
          id: 'g9v1-cssj-yc-1',
          word: '之',
          meanings: [
            { meaning: '动词，去、往', sentence: '辍耕之垄上', isCurrentArticle: true },
            { meaning: '音节助词，无实义', sentence: '怅恨久之', isCurrentArticle: true },
            { meaning: '助词，的', sentence: '鸿鹄之志', isCurrentArticle: true },
            { meaning: '代词，代扶苏', sentence: '二世杀之', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-cssj-yc-2',
          word: '以',
          meanings: [
            { meaning: '因为', sentence: '扶苏以数谏故', isCurrentArticle: true },
            { meaning: '把', sentence: '今诚以吾众诈自称', isCurrentArticle: true },
            { meaning: '同“已”', sentence: '固以怪之矣', isCurrentArticle: true },
            { meaning: '用', sentence: '祭以尉首', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-cssj-yc-3',
          word: '为',
          meanings: [
            { meaning: '向、替', sentence: '为天下唱', isCurrentArticle: true },
            { meaning: '被', sentence: '士卒多为用者', isCurrentArticle: true },
            { meaning: '做、当', sentence: '乃立为王', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-cssj-yc-4',
          word: '故',
          meanings: [
            { meaning: '故意', sentence: '广故数言欲亡', isCurrentArticle: true },
            { meaning: '缘故', sentence: '扶苏以数谏故', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-cssj-yc-5',
          word: '数',
          meanings: [
            { meaning: 'shuò，屡次', sentence: '广故数言欲亡', isCurrentArticle: true },
            { meaning: 'shù，几', sentence: '卒数万人', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'g9v1-cssj-cl-1', word: '法', type: '名词作状语', usageMeaning: '按照法律', sentence: '失期，法皆斩' },
        { id: 'g9v1-cssj-cl-2', word: '丹 / 王', type: '名词作状语 / 名词作动词', usageMeaning: '“丹”用朱砂；“王”称王', sentence: '乃丹书帛曰“陈胜王”' },
        { id: 'g9v1-cssj-cl-3', word: '罾', type: '名词作动词', usageMeaning: '用网捕', sentence: '置人所罾鱼腹中' },
        { id: 'g9v1-cssj-cl-4', word: '怪', type: '形容词的意动用法', usageMeaning: '以……为怪', sentence: '固以怪之矣' },
        { id: 'g9v1-cssj-cl-5', word: '夜 / 篝', type: '名词作状语 / 名词作动词', usageMeaning: '“夜”在夜里；“篝”用笼子罩', sentence: '夜篝火' },
        { id: 'g9v1-cssj-cl-6', word: '狐', type: '名词作状语', usageMeaning: '像狐狸一样', sentence: '狐鸣呼曰' },
        { id: 'g9v1-cssj-cl-7', word: '忿恚', type: '动词的使动用法', usageMeaning: '使……恼怒', sentence: '忿恚尉' },
        { id: 'g9v1-cssj-cl-8', word: '坚 / 锐', type: '形容词作名词', usageMeaning: '铁甲、武器', sentence: '身被坚执锐' },
        { id: 'g9v1-cssj-cl-9', word: '指 / 目', type: '名词作动词', usageMeaning: '指指点点、以目示意', sentence: '皆指目陈胜' },
        { id: 'g9v1-cssj-cl-10', word: '苦', type: '形容词的意动用法', usageMeaning: '以……为苦', sentence: '天下苦秦久矣' },
        { id: 'g9v1-cssj-cl-11', word: '笞', type: '名词作动词', usageMeaning: '用鞭、杖或竹板打', sentence: '尉果笞广' }
      ],
      wenyanXuci: [
        {
          id: 'g9v1-cssj-xc-1',
          word: '而',
          functions: [
            { role: '连词，表修饰', meaning: '表修饰', sentence: '佣者笑而应曰' },
            { role: '连词，表转折', meaning: '表转折', sentence: '而戍死者固十六七' }
          ]
        },
        {
          id: 'g9v1-cssj-xc-2',
          word: '乃',
          functions: [
            { role: '副词，于是、就', meaning: '于是、就', sentence: '陈胜、吴广乃谋曰' },
            { role: '副词，是', meaning: '是', sentence: '当立者乃公子扶苏' }
          ]
        },
        {
          id: 'g9v1-cssj-xc-3',
          word: '其',
          functions: [
            { role: '代词，他的', meaning: '代词，他的', sentence: '百姓多闻其贤' },
            { role: '代词，他的', meaning: '代词，他的', sentence: '卜者知其指意' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'g9v1-cssj-js-1', type: '判断句', sentence: '①陈胜者，阳城人也；②当立者乃公子扶苏；③此教我先威众耳。', analysis: '判断句' },
        { id: 'g9v1-cssj-js-2', type: '被动句', sentence: '士卒多为用者。', analysis: '被动句' },
        { id: 'g9v1-cssj-js-3', type: '倒装句', subType: '状语后置', sentence: '祭以尉首。', analysis: '状语后置' },
        { id: 'g9v1-cssj-js-4', type: '省略句', sentence: '（陈胜）尝与人佣耕；（陈胜）辍耕之垄上。', analysis: '省略主语“陈胜”' }
      ],
      gudingJiegou: []
    }
  },

  // 7. 《出师表》——诸葛亮
  {
    id: 'g9-v1-07',
    title: '出师表',
    author: '诸葛亮',
    dynasty: '三国·蜀汉',
    grade: 'grade9',
    volume: 'vol1',
    genre: '奏议散文',
    intro: '本文是诸葛亮出师北伐前给后主刘禅上的表文，劝勉刘禅广开言路、严明赏罚、亲贤远佞，以修明政治、兴复汉室；同时回顾自身经历，表达报答先帝知遇之恩的真挚感情和“北定中原”、忠贞不二的决心。',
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
        id: 'g9v1-csb-1',
        original: '先帝创业未半而中道崩殂，今天下三分，益州疲弊，此诚危急存亡之秋也。',
        translation: '先帝开创帝业还未完成一半，就在半途逝世了。现在天下分裂为三国，蜀汉民力疲惫财力困窘，这确实是危急存亡的关键时刻啊。'
      },
      {
        id: 'g9v1-csb-2',
        original: '诚宜开张圣听，以光先帝遗德，恢弘志士之气。',
        translation: '陛下确实应该广泛听取意见，发扬光大先帝遗留下来的美德，发扬志士们的勇气。'
      },
      {
        id: 'g9v1-csb-3',
        original: '侍中、侍郎郭攸之、费祎、董允等，此皆良实，志虑忠纯，是以先帝简拔以遗陛下。',
        translation: '侍中郭攸之、费祎，侍郎董允等人，这都是忠良诚实的人，志向心思忠诚纯正，因此先帝选拔出来留给陛下。'
      },
      {
        id: 'g9v1-csb-4',
        original: '亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。',
        translation: '亲近贤臣，远避小人，这是西汉之所以能够兴盛的原因；亲近小人，疏远贤臣，这是后汉之所以衰败的原因。'
      },
      {
        id: 'g9v1-csb-5',
        original: '臣本布衣，躬耕于南阳，苟全性命于乱世，不求闻达于诸侯。',
        translation: '我本来是平民，在南阳亲自耕种，在乱世间只求保全性命，不希求诸侯知道我而获得显贵。'
      },
      {
        id: 'g9v1-csb-6',
        original: '先帝知臣谨慎，故临崩寄臣以大事也。',
        translation: '先帝深知我做事谨慎，所以在临终前把国家大事托付给我了。'
      },
      {
        id: 'g9v1-csb-7',
        original: '受任于败军之际，奉命于危难之间，尔来二十有一年矣。',
        translation: '在兵败溃退的时候接受重任，在危急患难的关头奉命出使，从那时到现在已经有二十一年了。'
      },
      {
        id: 'g9v1-csb-8',
        original: '当奖率三军，北定中原，庶竭驽钝，攘除奸凶，兴复汉室，还于旧都。此臣所以报先帝而忠陛下之职分也。',
        translation: '应当激励率领全军将士，向北平定中原，希望竭尽我平庸的才能，铲除奸邪凶恶的敌人，复兴汉室，迁回旧都洛阳。这就是我用来报答先帝并效忠陛下的职责本分啊。'
      }
    ],
    knowledge: {
      shengciZhuyin: [
        { id: 'g9v1-csb-zy-1', word: '崩殂', pinyin: 'cú' },
        { id: 'g9v1-csb-zy-2', word: '疲弊', pinyin: 'bì' },
        { id: 'g9v1-csb-zy-3', word: '恢弘', pinyin: 'hóng' },
        { id: 'g9v1-csb-zy-4', word: '妄自菲薄', pinyin: 'fěi bó' },
        { id: 'g9v1-csb-zy-5', word: '陟罚臧否', pinyin: 'zhì pǐ' },
        { id: 'g9v1-csb-zy-6', word: '费祎', pinyin: 'yī' },
        { id: 'g9v1-csb-zy-7', word: '以遗陛下', pinyin: 'wèi' },
        { id: 'g9v1-csb-zy-8', word: '裨补阙漏', pinyin: 'bì quē' },
        { id: 'g9v1-csb-zy-9', word: '性行淑均', pinyin: 'xíng' },
        { id: 'g9v1-csb-zy-10', word: '行阵', pinyin: 'háng' },
        { id: 'g9v1-csb-zy-11', word: '桓灵', pinyin: 'huán' },
        { id: 'g9v1-csb-zy-12', word: '猥自枉屈', pinyin: 'wěi' },
        { id: 'g9v1-csb-zy-13', word: '夙夜', pinyin: 'sù' },
        { id: 'g9v1-csb-zy-14', word: '渡泸', pinyin: 'lú' },
        { id: 'g9v1-csb-zy-15', word: '驽钝', pinyin: 'nú' },
        { id: 'g9v1-csb-zy-16', word: '攘除', pinyin: 'rǎng' },
        { id: 'g9v1-csb-zy-17', word: '斟酌', pinyin: 'zhēn' },
        { id: 'g9v1-csb-zy-18', word: '以彰其咎', pinyin: 'jiù' },
        { id: 'g9v1-csb-zy-19', word: '咨诹', pinyin: 'zōu' }
      ],
      tongjia: [
        { id: 'g9v1-csb-tj-1', char: '阙', originalChar: '缺', meaning: '缺失、疏漏', sentence: '裨补阙漏' },
        { id: 'g9v1-csb-tj-2', char: '有', originalChar: '又', meaning: '用于整数与零数之间', sentence: '尔来二十有一年矣' }
      ],
      gujin: [
        { id: 'g9v1-csb-gj-1', word: '卑鄙', ancientMeaning: '身份低微、见识短浅', modernMeaning: '品行恶劣', sentence: '先帝不以臣卑鄙' },
        { id: 'g9v1-csb-gj-2', word: '开张', ancientMeaning: '扩大', modernMeaning: '店铺开业', sentence: '诚宜开张圣听' },
        { id: 'g9v1-csb-gj-3', word: '义', ancientMeaning: '适宜、恰当', modernMeaning: '正义、意义', sentence: '引喻失义' },
        { id: 'g9v1-csb-gj-4', word: '秋', ancientMeaning: '时候', modernMeaning: '秋季', sentence: '此诚危急存亡之秋也' },
        { id: 'g9v1-csb-gj-5', word: '痛恨', ancientMeaning: '痛心遗憾', modernMeaning: '深切憎恨', sentence: '未尝不叹息痛恨于桓、灵也' },
        { id: 'g9v1-csb-gj-6', word: '布衣', ancientMeaning: '平民', modernMeaning: '粗布衣服', sentence: '臣本布衣' },
        { id: 'g9v1-csb-gj-7', word: '感激', ancientMeaning: '感奋激发', modernMeaning: '因对方好意而感谢', sentence: '由是感激' }
      ],
      yiciDuoyi: [
        {
          id: 'g9v1-csb-yc-1',
          word: '遗',
          meanings: [
            { meaning: '遗留', sentence: '以光先帝遗德', isCurrentArticle: true },
            { meaning: '给予', sentence: '以遗陛下', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-csb-yc-2',
          word: '效',
          meanings: [
            { meaning: '成效', sentence: '恐托付不效', isCurrentArticle: true },
            { meaning: '任务', sentence: '讨贼兴复之效', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-csb-yc-3',
          word: '所以',
          meanings: [
            { meaning: '……的原因', sentence: '此先汉所以兴隆也', isCurrentArticle: true },
            { meaning: '用来……的', sentence: '此臣所以报先帝而忠陛下之职分也', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-csb-yc-4',
          word: '于',
          meanings: [
            { meaning: '在', sentence: '躬耕于南阳', isCurrentArticle: true },
            { meaning: '在', sentence: '不求闻达于诸侯', isCurrentArticle: true },
            { meaning: '到', sentence: '还于旧都', isCurrentArticle: true }
          ]
        },
        {
          id: 'g9v1-csb-yc-5',
          word: '以',
          meanings: [
            { meaning: '来', sentence: '以光先帝遗德', isCurrentArticle: true },
            { meaning: '以致', sentence: '以塞忠谏之路也', isCurrentArticle: true },
            { meaning: '因为', sentence: '先帝不以臣卑鄙', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'g9v1-csb-cl-1', word: '光', type: '名词作动词', usageMeaning: '发扬光大', sentence: '以光先帝遗德' },
        { id: 'g9v1-csb-cl-2', word: '恢弘', type: '形容词作动词', usageMeaning: '发扬扩大', sentence: '恢弘志士之气' },
        { id: 'g9v1-csb-cl-3', word: '亲 / 远', type: '形容词作动词', usageMeaning: '亲近、疏远', sentence: '亲贤臣，远小人' },
        { id: 'g9v1-csb-cl-4', word: '良实', type: '形容词作名词', usageMeaning: '忠良诚实的人', sentence: '此皆良实' },
        { id: 'g9v1-csb-cl-5', word: '奸凶', type: '形容词作名词', usageMeaning: '奸邪凶恶的人', sentence: '攘除奸凶' },
        { id: 'g9v1-csb-cl-6', word: '北', type: '名词作状语', usageMeaning: '向北', sentence: '北定中原' }
      ],
      wenyanXuci: [
        {
          id: 'g9v1-csb-xc-1',
          word: '之',
          functions: [
            { role: '助词，的', meaning: '助词，的', sentence: '危急存亡之秋' },
            { role: '代词，代贤臣', meaning: '代词，代贤臣', sentence: '愿陛下亲之信之' }
          ]
        },
        {
          id: 'g9v1-csb-xc-2',
          word: '而',
          functions: [
            { role: '连词，表并列', meaning: '表并列', sentence: '报先帝而忠陛下' },
            { role: '连词，表修饰', meaning: '表修饰', sentence: '可计日而待也' }
          ]
        },
        {
          id: 'g9v1-csb-xc-3',
          word: '则',
          functions: [
            { role: '连词，那么', meaning: '那么', sentence: '则汉室之隆' },
            { role: '连词，就', meaning: '就', sentence: '则责攸之、祎、允等之慢' }
          ]
        },
        {
          id: 'g9v1-csb-xc-4',
          word: '以',
          functions: [
            { role: '见一词多义', meaning: '“以”字用法见一词多义', sentence: '以光先帝遗德 / 以塞忠谏之路也 / 先帝不以臣卑鄙' }
          ]
        }
      ],
      teshuJushi: [
        { id: 'g9v1-csb-js-1', type: '判断句', sentence: '①此诚危急存亡之秋也；②此悉贞良死节之臣。', analysis: '判断句' },
        { id: 'g9v1-csb-js-2', type: '倒装句', subType: '状语后置', sentence: '①苟全性命于乱世；②故临崩寄臣以大事也；③受任于败军之际，奉命于危难之间。', analysis: '状语后置' },
        { id: 'g9v1-csb-js-3', type: '倒装句', subType: '宾语前置', sentence: '是以先帝简拔以遗陛下', analysis: '“是以”即“以是”' },
        { id: 'g9v1-csb-js-4', type: '省略句', sentence: '（陛下）诚宜开张圣听；（臣）躬耕于南阳。', analysis: '分别省略主语“陛下”“臣”' }
      ],
      gudingJiegou: [
        { id: 'g9v1-csb-gd-1', structure: '是以', meaning: '可译为“因此”', sentence: '是以先帝简拔以遗陛下' },
        { id: 'g9v1-csb-gd-2', structure: '所以', meaning: '……的原因', sentence: '此先汉所以兴隆也' },
        { id: 'g9v1-csb-gd-3', structure: '所以', meaning: '用来……的', sentence: '此臣所以报先帝而忠陛下之职分也' }
      ]
    }
  }
];
