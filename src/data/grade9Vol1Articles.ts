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
  }
];
