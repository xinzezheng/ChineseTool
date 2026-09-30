export interface PoemLinePair {
  id: string;
  frontText?: string; // 前句（若留空则自动画等长下划线）
  backText?: string; // 后句（若留空则自动画等长下划线）
  punctuation?: string; // 句末标点，默认“。”
}

export interface PoemEntry {
  id: string;
  orderNumber: number; // 序号（如 1、2、3...）
  title: string; // 诗歌名（如：观沧海）
  dynasty?: string; // 朝代（如：汉、唐、宋）
  author: string; // 作者（如：曹操）
  pairs: PoemLinePair[];
}

export interface WenyanSentenceItem {
  id: string;
  frontText: string; // 前半句
  backText?: string; // 后半句
  punctuation?: string; // 句末标点
  isBlankFront?: boolean; // 前句是否挖空下划线
  isBlankBack?: boolean; // 后句是否挖空下划线
}

export interface WenyanPassage {
  id: string;
  title: string; // 标题（如：三峡）
  dynasty?: string; // 朝代（如：南北朝）
  author?: string; // 作者（如：郦道元）
  content: string; // 完整正文内容
  customLineHeight?: number; // 自定义行高（默认 3.2rem）
  sentenceList?: WenyanSentenceItem[]; // 单独句子列表（支持前句后句单独删除）
}

// 庞大的语文必背古诗数据库（预留知识点，支持在默写表中一键搜索选用）
export const POETRY_DATABASE: PoemEntry[] = [
  {
    id: 'db-poem-1',
    orderNumber: 1,
    title: '观沧海',
    dynasty: '汉',
    author: '曹操',
    pairs: [
      { id: 'p1-1', frontText: '东临碣石', backText: '以观沧海。', punctuation: '。' },
      { id: 'p1-2', frontText: '水何澹澹', backText: '山岛竦峙。', punctuation: '。' },
      { id: 'p1-3', frontText: '树木丛生', backText: '百草丰茂。', punctuation: '。' },
      { id: 'p1-4', frontText: '秋风萧瑟', backText: '洪波涌起。', punctuation: '。' },
      { id: 'p1-5', frontText: '日月之行', backText: '若出其中；', punctuation: '；' },
      { id: 'p1-6', frontText: '星汉灿烂', backText: '若出其里。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-2',
    orderNumber: 2,
    title: '闻王昌龄左迁龙标遥有此寄',
    dynasty: '唐',
    author: '李白',
    pairs: [
      { id: 'p2-1', frontText: '杨花落尽子规啼', backText: '闻道龙标过五溪。', punctuation: '。' },
      { id: 'p2-2', frontText: '我寄愁心与明月', backText: '随君直到夜郎西。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-3',
    orderNumber: 3,
    title: '次北固山下',
    dynasty: '唐',
    author: '王湾',
    pairs: [
      { id: 'p3-1', frontText: '客路青山外', backText: '行舟绿水前。', punctuation: '。' },
      { id: 'p3-2', frontText: '潮平两岸阔', backText: '风正一帆悬。', punctuation: '。' },
      { id: 'p3-3', frontText: '海日生残夜', backText: '江春入旧年。', punctuation: '。' },
      { id: 'p3-4', frontText: '乡书何处达？', backText: '归雁洛阳边。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-4',
    orderNumber: 4,
    title: '天净沙·秋思',
    dynasty: '元',
    author: '马致远',
    pairs: [
      { id: 'p4-1', frontText: '枯藤老树昏鸦', backText: '小桥流水人家，', punctuation: '，' },
      { id: 'p4-2', frontText: '古道西风瘦马', backText: '夕阳西下，', punctuation: '，' },
      { id: 'p4-3', frontText: '断肠人', backText: '在天涯。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-5',
    orderNumber: 5,
    title: '钱塘湖春行',
    dynasty: '唐',
    author: '白居易',
    pairs: [
      { id: 'p5-1', frontText: '孤山寺北贾亭西', backText: '水面初平云脚低。', punctuation: '。' },
      { id: 'p5-2', frontText: '几处早莺争暖树', backText: '谁家新燕啄春泥。', punctuation: '。' },
      { id: 'p5-3', frontText: '乱花渐欲迷人眼', backText: '浅草才能没马蹄。', punctuation: '。' },
      { id: 'p5-4', frontText: '最爱湖东行不足', backText: '绿杨阴里白沙堤。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-6',
    orderNumber: 6,
    title: '江南逢李龟年',
    dynasty: '唐',
    author: '杜甫',
    pairs: [
      { id: 'p6-1', frontText: '岐王宅里寻常见', backText: '崔九堂前几度闻。', punctuation: '。' },
      { id: 'p6-2', frontText: '正是江南好风景', backText: '落花时节又逢君。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-7',
    orderNumber: 7,
    title: '秋词（其一）',
    dynasty: '唐',
    author: '刘禹锡',
    pairs: [
      { id: 'p7-1', frontText: '自古逢秋悲寂寥', backText: '我言秋日胜春朝。', punctuation: '。' },
      { id: 'p7-2', frontText: '晴空一鹤排云上', backText: '便引诗情到碧霄。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-8',
    orderNumber: 8,
    title: '十一月四日风雨大作（其二）',
    dynasty: '宋',
    author: '陆游',
    pairs: [
      { id: 'p8-1', frontText: '僵卧孤村不自哀', backText: '尚思为国戍轮台。', punctuation: '。' },
      { id: 'p8-2', frontText: '夜阑卧听风吹雨', backText: '铁马冰河入梦来。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-9',
    orderNumber: 9,
    title: '木兰诗',
    dynasty: '北朝民歌',
    author: '《乐府诗集》',
    pairs: [
      { id: 'p9-1', frontText: '唧唧复唧唧', backText: '木兰当户织。', punctuation: '。' },
      { id: 'p9-2', frontText: '不闻机杼声', backText: '唯闻女叹息。', punctuation: '。' },
      { id: 'p9-3', frontText: '愿为市鞍马', backText: '从此替爷征。', punctuation: '。' },
      { id: 'p9-4', frontText: '万里赴戎机', backText: '关山度若飞。', punctuation: '。' },
      { id: 'p9-5', frontText: '朔气传金柝', backText: '寒光照铁衣。', punctuation: '。' },
      { id: 'p9-6', frontText: '将军百战死', backText: '壮士十年归。', punctuation: '。' },
      { id: 'p9-7', frontText: '雄兔脚扑朔', backText: '雌兔眼迷离；', punctuation: '；' },
      { id: 'p9-8', frontText: '双兔傍地走', backText: '安能辨我是雄雌？', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-10',
    orderNumber: 10,
    title: '登幽州台歌',
    dynasty: '唐',
    author: '陈子昂',
    pairs: [
      { id: 'p10-1', frontText: '前不见古人', backText: '后不见来者。', punctuation: '。' },
      { id: 'p10-2', frontText: '念天地之悠悠', backText: '独怆然而涕下！', punctuation: '！' },
    ],
  },
  {
    id: 'db-poem-11',
    orderNumber: 11,
    title: '望岳',
    dynasty: '唐',
    author: '杜甫',
    pairs: [
      { id: 'p11-1', frontText: '岱宗夫如何？', backText: '齐鲁青未了。', punctuation: '。' },
      { id: 'p11-2', frontText: '造化钟神秀', backText: '阴阳割昏晓。', punctuation: '。' },
      { id: 'p11-3', frontText: '荡胸生曾云', backText: '决眦入归鸟。', punctuation: '。' },
      { id: 'p11-4', frontText: '会当凌绝顶', backText: '一览众山小。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-12',
    orderNumber: 12,
    title: '登飞来峰',
    dynasty: '宋',
    author: '王安石',
    pairs: [
      { id: 'p12-1', frontText: '飞来山上千寻塔', backText: '闻说鸡鸣见日升。', punctuation: '。' },
      { id: 'p12-2', frontText: '不畏浮云遮望眼', backText: '自缘身在最高层。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-13',
    orderNumber: 13,
    title: '游山西村',
    dynasty: '宋',
    author: '陆游',
    pairs: [
      { id: 'p13-1', frontText: '莫笑农家腊酒浑', backText: '丰年留客足鸡豚。', punctuation: '。' },
      { id: 'p13-2', frontText: '山重水复疑无路', backText: '柳暗花明又一村。', punctuation: '。' },
      { id: 'p13-3', frontText: '箫鼓追随春社近', backText: '衣冠简朴古风存。', punctuation: '。' },
      { id: 'p13-4', frontText: '从今若许闲乘月', backText: '拄杖无时夜叩门。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-14',
    orderNumber: 14,
    title: '己亥杂诗（其五）',
    dynasty: '清',
    author: '龚自珍',
    pairs: [
      { id: 'p14-1', frontText: '浩荡离愁白日斜', backText: '吟鞭东指即天涯。', punctuation: '。' },
      { id: 'p14-2', frontText: '落红不是无情物', backText: '化作春泥更护花。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-15',
    orderNumber: 15,
    title: '泊秦淮',
    dynasty: '唐',
    author: '杜牧',
    pairs: [
      { id: 'p15-1', frontText: '烟笼寒水月笼沙', backText: '夜泊秦淮近酒家。', punctuation: '。' },
      { id: 'p15-2', frontText: '商女不知亡国恨', backText: '隔江犹唱后庭花。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-16',
    orderNumber: 16,
    title: '酬乐天扬州初逢席上见赠',
    dynasty: '唐',
    author: '刘禹锡',
    pairs: [
      { id: 'p16-1', frontText: '巴山楚水凄凉地', backText: '二十三年弃置身。', punctuation: '。' },
      { id: 'p16-2', frontText: '怀旧空吟闻笛赋', backText: '到乡翻似烂柯人。', punctuation: '。' },
      { id: 'p16-3', frontText: '沉舟侧畔千帆过', backText: '病树前头万木春。', punctuation: '。' },
      { id: 'p16-4', frontText: '今日听君歌一曲', backText: '暂凭杯酒长精神。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-17',
    orderNumber: 17,
    title: '赤壁',
    dynasty: '唐',
    author: '杜牧',
    pairs: [
      { id: 'p17-1', frontText: '折戟沉沙铁未销', backText: '自将磨洗认前朝。', punctuation: '。' },
      { id: 'p17-2', frontText: '东风不与周郎便', backText: '铜雀春深锁二乔。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-18',
    orderNumber: 18,
    title: '过零丁洋',
    dynasty: '宋',
    author: '文天祥',
    pairs: [
      { id: 'p18-1', frontText: '辛苦遭逢起一经', backText: '干戈寥落四周星。', punctuation: '。' },
      { id: 'p18-2', frontText: '山河破碎风飘絮', backText: '身世浮沉雨打萍。', punctuation: '。' },
      { id: 'p18-3', frontText: '惶恐滩头说惶恐', backText: '零丁洋里叹零丁。', punctuation: '。' },
      { id: 'p18-4', frontText: '人生自古谁无死？', backText: '留取丹心照汗青。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-19',
    orderNumber: 19,
    title: '水调歌头（明月几时有）',
    dynasty: '宋',
    author: '苏轼',
    pairs: [
      { id: 'p19-1', frontText: '明月几时有？', backText: '把酒问青天。', punctuation: '。' },
      { id: 'p19-2', frontText: '不知天上宫阙', backText: '今夕是何年。', punctuation: '。' },
      { id: 'p19-3', frontText: '我欲乘风归去', backText: '又恐琼楼玉宇，高处不胜寒。', punctuation: '。' },
      { id: 'p19-4', frontText: '人有悲欢离合', backText: '月有阴晴圆缺，此事古难全。', punctuation: '。' },
      { id: 'p19-5', frontText: '但愿人长久', backText: '千里共婵娟。', punctuation: '。' },
    ],
  },
  {
    id: 'db-poem-20',
    orderNumber: 20,
    title: '行路难（其一）',
    dynasty: '唐',
    author: '李白',
    pairs: [
      { id: 'p20-1', frontText: '金樽清酒斗十千', backText: '玉盘珍羞直万钱。', punctuation: '。' },
      { id: 'p20-2', frontText: '停杯投箸不能食', backText: '拔剑四顾心茫然。', punctuation: '。' },
      { id: 'p20-3', frontText: '欲渡黄河冰塞川', backText: '将登太行雪满山。', punctuation: '。' },
      { id: 'p20-4', frontText: '闲来垂钓碧溪上', backText: '忽复乘舟梦日边。', punctuation: '。' },
      { id: 'p20-5', frontText: '长风破浪会有时', backText: '直挂云帆济沧海。', punctuation: '。' },
    ],
  },
];

// 庞大的语文必背文言文数据库（预留知识点，支持在默写表中一键搜索选用，并切分单独分句）
export const WENYAN_DATABASE: WenyanPassage[] = [
  {
    id: 'db-wenyan-sanxia',
    title: '三峡',
    dynasty: '南北朝',
    author: '郦道元',
    customLineHeight: 3.2,
    content: `自三峡七百里中，两岸连山，略无阙处。重岩叠嶂，隐天蔽日，自非亭午夜分，不见曦月。
至于夏水襄陵，沿溯阻绝。或王命急宣，有时朝发白帝，暮到江陵，其间千二百里，虽乘奔御风，不以疾也。
春冬之时，则素湍绿潭，回清倒影，绝𪩘多生怪柏，悬泉瀑布，飞漱其间，清荣峻茂，良多趣味。
每至晴初霜旦，林寒涧肃，常有高猿长啸，属引凄异，空谷传响，哀转久绝。故渔者歌曰：“巴东三峡巫峡长，猿鸣三声泪沾裳。”`,
    sentenceList: [
      { id: 'sx-1', frontText: '自三峡七百里中', backText: '两岸连山，略无阙处。', punctuation: '。' },
      { id: 'sx-2', frontText: '重岩叠嶂', backText: '隐天蔽日，自非亭午夜分，不见曦月。', punctuation: '。' },
      { id: 'sx-3', frontText: '至于夏水襄陵', backText: '沿溯阻绝。', punctuation: '。' },
      { id: 'sx-4', frontText: '或王命急宣，有时朝发白帝', backText: '暮到江陵，其间千二百里。', punctuation: '。' },
      { id: 'sx-5', frontText: '虽乘奔御风', backText: '不以疾也。', punctuation: '。' },
      { id: 'sx-6', frontText: '春冬之时，则素湍绿潭', backText: '回清倒影。', punctuation: '。' },
      { id: 'sx-7', frontText: '绝𪩘多生怪柏', backText: '悬泉瀑布，飞漱其间。', punctuation: '。' },
      { id: 'sx-8', frontText: '清荣峻茂', backText: '良多趣味。', punctuation: '。' },
      { id: 'sx-9', frontText: '每至晴初霜旦', backText: '林寒涧肃。', punctuation: '。' },
      { id: 'sx-10', frontText: '常有高猿长啸', backText: '属引凄异，空谷传响，哀转久绝。', punctuation: '。' },
      { id: 'sx-11', frontText: '故渔者歌曰：“巴东三峡巫峡长', backText: '猿鸣三声泪沾裳。”', punctuation: '。' },
    ],
  },
  {
    id: 'db-wenyan-loushiming',
    title: '陋室铭',
    dynasty: '唐',
    author: '刘禹锡',
    customLineHeight: 3.2,
    content: `山不在高，有仙则名。水不在深，有龙则灵。斯是陋室，惟吾德馨。苔痕上阶绿，草色入帘青。谈笑有鸿儒，往来无白丁。可以调素琴，阅金经。无丝竹之乱耳，无案牍之劳形。南阳诸葛庐，西蜀子云亭。孔子云：何陋之有？`,
    sentenceList: [
      { id: 'lsm-1', frontText: '山不在高', backText: '有仙则名。', punctuation: '。' },
      { id: 'lsm-2', frontText: '水不在深', backText: '有龙则灵。', punctuation: '。' },
      { id: 'lsm-3', frontText: '斯是陋室', backText: '惟吾德馨。', punctuation: '。' },
      { id: 'lsm-4', frontText: '苔痕上阶绿', backText: '草色入帘青。', punctuation: '。' },
      { id: 'lsm-5', frontText: '谈笑有鸿儒', backText: '往来无白丁。', punctuation: '。' },
      { id: 'lsm-6', frontText: '可以调素琴', backText: '阅金经。', punctuation: '。' },
      { id: 'lsm-7', frontText: '无丝竹之乱耳', backText: '无案牍之劳形。', punctuation: '。' },
      { id: 'lsm-8', frontText: '南阳诸葛庐', backText: '西蜀子云亭。孔子云：何陋之有？', punctuation: '？' },
    ],
  },
  {
    id: 'db-wenyan-ailianshuo',
    title: '爱莲说',
    dynasty: '宋',
    author: '周敦颐',
    customLineHeight: 3.2,
    content: `水陆草木之花，可爱者甚蕃。晋陶渊明独爱菊。自李唐来，世人甚爱牡丹。予独爱莲之出淤泥而不染，濯清涟而不妖，中通外直，不蔓不枝，香远益清，亭亭净植，可远观而不可亵玩焉。
予谓菊，花之隐逸者也；牡丹，花之富贵者也；莲，花之君子者也。噫！菊之爱，陶后鲜有闻。莲之爱，同予者何人？牡丹之爱，宜乎众矣！`,
    sentenceList: [
      { id: 'als-1', frontText: '水陆草木之花', backText: '可爱者甚蕃。', punctuation: '。' },
      { id: 'als-2', frontText: '晋陶渊明独爱菊', backText: '自李唐来，世人甚爱牡丹。', punctuation: '。' },
      { id: 'als-3', frontText: '予独爱莲之出淤泥而不染', backText: '濯清涟而不妖。', punctuation: '。' },
      { id: 'als-4', frontText: '中通外直，不蔓不枝', backText: '香远益清，亭亭净植。', punctuation: '。' },
      { id: 'als-5', frontText: '可远观', backText: '而不可亵玩焉。', punctuation: '。' },
      { id: 'als-6', frontText: '予谓菊，花之隐逸者也', backText: '牡丹，花之富贵者也；莲，花之君子者也。', punctuation: '。' },
      { id: 'als-7', frontText: '菊之爱，陶后鲜有闻', backText: '莲之爱，同予者何人？牡丹之爱，宜乎众矣！', punctuation: '！' },
    ],
  },
  {
    id: 'db-wenyan-taohuayuanji',
    title: '桃花源记',
    dynasty: '晋',
    author: '陶渊明',
    customLineHeight: 3.2,
    content: `晋太元中，武陵人捕鱼为业。缘溪行，忘路之远近。忽逢桃花林，夹岸数百步，中无杂树，芳草鲜美，落英缤纷。渔人甚异之，复前行，欲穷其林。
林尽水源，便得一山，山有小口，仿佛若有光。便舍船，从口入。初极狭，才通人。复行数十步，豁然开朗。土地平旷，屋舍俨然，有良田、美池、桑竹之属。阡陌交通，鸡犬相闻。其中往来种作，男女衣着，悉如外人。黄发垂髫，并怡然自乐。`,
    sentenceList: [
      { id: 'thy-1', frontText: '晋太元中', backText: '武陵人捕鱼为业。', punctuation: '。' },
      { id: 'thy-2', frontText: '忽逢桃花林，夹岸数百步', backText: '中无杂树，芳草鲜美，落英缤纷。', punctuation: '。' },
      { id: 'thy-3', frontText: '初极狭，才通人', backText: '复行数十步，豁然开朗。', punctuation: '。' },
      { id: 'thy-4', frontText: '土地平旷，屋舍俨然', backText: '有良田、美池、桑竹之属。', punctuation: '。' },
      { id: 'thy-5', frontText: '阡陌交通', backText: '鸡犬相闻。', punctuation: '。' },
      { id: 'thy-6', frontText: '黄发垂髫', backText: '并怡然自乐。', punctuation: '。' },
    ],
  },
  {
    id: 'db-wenyan-daxiezongshushu',
    title: '答谢中书书',
    dynasty: '南北朝',
    author: '陶弘景',
    customLineHeight: 3.2,
    content: `山川之美，古来共谈。高峰入云，清流见底。两岸石壁，五色交辉。青林翠竹，四时俱备。晓雾将歇，猿鸟乱鸣；夕日欲颓，沉鳞竞跃。实是欲界之仙都。自康乐以来，未复有能与其奇者。`,
    sentenceList: [
      { id: 'dxz-1', frontText: '山川之美', backText: '古来共谈。', punctuation: '。' },
      { id: 'dxz-2', frontText: '高峰入云', backText: '清流见底。', punctuation: '。' },
      { id: 'dxz-3', frontText: '两岸石壁，五色交辉', backText: '青林翠竹，四时俱备。', punctuation: '。' },
      { id: 'dxz-4', frontText: '晓雾将歇，猿鸟乱鸣', backText: '夕日欲颓，沉鳞竞跃。', punctuation: '。' },
      { id: 'dxz-5', frontText: '实是欲界之仙都', backText: '自康乐以来，未复有能与其奇者。', punctuation: '。' },
    ],
  },
  {
    id: 'db-wenyan-chengtian',
    title: '记承天寺夜游',
    dynasty: '宋',
    author: '苏轼',
    customLineHeight: 3.2,
    content: `元丰六年十月十二日夜，解衣欲睡，月色入户，欣然起行。念无与为乐者，遂至承天寺寻张怀民。怀民亦未寝，相与步于中庭。庭下如积水空明，水中藻、荇交横，盖竹柏影也。何夜无月？何处无竹柏？但少闲人如吾两人者耳。`,
    sentenceList: [
      { id: 'cts-1', frontText: '解衣欲睡，月色入户', backText: '欣然起行。', punctuation: '。' },
      { id: 'cts-2', frontText: '念无与为乐者', backText: '遂至承天寺寻张怀民。', punctuation: '。' },
      { id: 'cts-3', frontText: '怀民亦未寝', backText: '相与步于中庭。', punctuation: '。' },
      { id: 'cts-4', frontText: '庭下如积水空明', backText: '水中藻、荇交横，盖竹柏影也。', punctuation: '。' },
      { id: 'cts-5', frontText: '何夜无月？何处无竹柏？', backText: '但少闲人如吾两人者耳。', punctuation: '。' },
    ],
  },
  {
    id: 'db-wenyan-yueyanglou',
    title: '岳阳楼记',
    dynasty: '宋',
    author: '范仲淹',
    customLineHeight: 3.2,
    content: `予观夫巴陵胜状，在洞庭一湖。衔远山，吞长江，浩浩汤汤，横无际涯，朝晖夕阴，气象万千，此则岳阳楼之大观也，前人之述备矣。
至若春和景明，波澜不惊，上下天光，一碧万顷，沙鸥翔集，锦鳞游泳，岸芷汀兰，郁郁青青。
嗟夫！予尝求古仁人之心，或异二者之为，何哉？不以物喜，不以己悲，居庙堂之高则忧其民，处江湖之远则忧其君。是进亦忧，退亦忧。然则何时而乐耶？其必曰“先天下之忧而忧，后天下之乐而乐”乎！噫！微斯人，吾谁与归？`,
    sentenceList: [
      { id: 'yyl-1', frontText: '衔远山，吞长江', backText: '浩浩汤汤，横无际涯。', punctuation: '。' },
      { id: 'yyl-2', frontText: '朝晖夕阴', backText: '气象万千，此则岳阳楼之大观也。', punctuation: '。' },
      { id: 'yyl-3', frontText: '至若春和景明，波澜不惊', backText: '上下天光，一碧万顷。', punctuation: '。' },
      { id: 'yyl-4', frontText: '沙鸥翔集，锦鳞游泳', backText: '岸芷汀兰，郁郁青青。', punctuation: '。' },
      { id: 'yyl-5', frontText: '不以物喜', backText: '不以己悲。', punctuation: '。' },
      { id: 'yyl-6', frontText: '居庙堂之高则忧其民', backText: '处江湖之远则忧其君。', punctuation: '。' },
      { id: 'yyl-7', frontText: '先天下之忧而忧', backText: '后天下之乐而乐。', punctuation: '！' },
      { id: 'yyl-8', frontText: '微斯人', backText: '吾谁与归？', punctuation: '？' },
    ],
  },
];
