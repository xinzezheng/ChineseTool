// 中文拼音首字母映射表与首字母提取工具
// 支持初中全部古诗文标题、作者与词句的精准首字母快速模糊匹配

const PINYIN_GROUPS: [string, string][] = [
  ['a', '啊阿爱安暗按奥八'],
  ['b', '八把白百拜班半包保报北备背被本笔必碧变标表别病并伯波博薄布步不部兵冰炳壁别伯'],
  ['c', '擦才材采彩菜参残操曹草侧策层茶差拆长常场唱超朝潮臣尘陈晨称成城承乘重赤池持出初除楚处春纯辞磁从村存错承沧沧仓此从从翠崔次'],
  ['d', '达大带代待丹单淡当党导到道得德的登灯等低底地第弟典点电殿雕吊定订东冬懂动都督度渡端段断队对多夺朵杜丁'],
  ['e', '阿俄鹅额恶饿恩儿而尔耳二峨'],
  ['f', '发法翻凡烦反范方防房访放非飞分份风封丰峰逢福抚父府腐复赋副富妇夫讽甫'],
  ['g', '该改概干甘敢感刚纲钢高搞告戈哥歌革格各根更工公功共构沟古骨故顾瓜官关管观光广归贵国果过龟国过固关'],
  ['h', '哈海孩海害焊汉汗行毫好号浩呵荷河合何和黑痕很红后候厚呼忽狐胡湖弧虎互华华画话怀淮坏欢还环黄荒皇挥辉回会婚活获火浩鹤'],
  ['j', '击机积基及吉级极即急集及几济纪记技际季既济继家加架假价间简见件建渐江将姜焦交教阶皆接节解界今金津进近禁京经精敬景静境酒久九酒旧救居局举句具巨绝军君兼蒹雎'],
  ['k', '开看康考靠科棵可渴克刻客空孔恐口苦快阔跨客'],
  ['l', '拉啦来蓝浪老劳落牢乐雷累类冷礼李里理立利丽历例连联良梁量粮两亮聊廖列劣林临陵灵令领流留六龙楼漏露芦卢鲁陆路旅绿轮罗洛零落郦莲狼柳濂亮'],
  ['m', '妈麻马买卖麦满慢忙盲茂茅毛矛贸美每妹门们蒙萌猛梦密蜜面妙灭民名明鸣命摩摸磨莫默墨目木牧暮幕穆眉'],
  ['n', '拿哪那南难囊脑闹能呢内嫩能泥年念鸟牛农奴努女暖纳'],
  ['o', '欧偶藕'],
  ['p', '爬怕拍排派盘旁泡袍跑朋棚蓬膨批皮疲皮篇片偏骗漂票漂贫品乒平评坡泼颇婆破迫粕仆普朴谱判甫坡'],
  ['q', '七妻期其奇骑旗起岂气弃汽迁千前钱潜浅枪强抢墙桥乔巧切且亲侵秦青清情轻请庆秋丘求球区屈去取曲圈全缺雀雀群歧弃权齐'],
  ['r', '染燃然壤让热人仁认忍任日如入儒肉软弱若润'],
  ['s', '三伞散桑扫色森僧杀沙山闪商赏上尚少舍射社设申身深神甚生声升省师师诗十石时识实食始史使士世事试市室视收手守首受授售兽寿受书抒输熟数术束树双谁水睡顺思司私死四似送宋苏速宿素岁算碎随岁遂孙所塞竦守说适'],
  ['t', '他它她塔踏台太态泰太阳谈潭坦唐糖躺套特疼梯踢提题体天填田条铁听厅停庭通同铜统痛投头图涂土团推退吞托脱亭潼'],
  ['w', '挖哇瓦袜歪外弯湾完玩顽晚万王网往忘望卫未位味畏为唯维尾委伟委魏问稳翁窝卧握五午武侮舞物勿务雾闻湾屋'],
  ['x', '夕西吸希昔析西悉细下夏先仙纤显险现线相香乡湘想向象像项萧小晓孝肖效谢心辛新信星行幸性休修秀需徐许绪续宣悬选学雪寻逊训醉席峡'],
  ['y', '呀压押鸦鸭牙芽雅亚烟严言岩炎沿研盐眼演厌燕扬阳羊洋养样邀腰咬要药耀野也夜一衣医依仪宜疑以已尾矣乙意义议易异役役音阴引隐印英应鹰迎影硬永用优忧幽游友右幼有于余鱼渔雨与语玉遇元原园员圆远月岳越跃云运匀韵益洋雁易淹言弈'],
  ['z', '杂灾再在载早藻造则择泽责贼怎曾增赠渣闸炸宅寨战占站张章长涨掌障招昭照者这真针镇阵争征正政证整之支只知直至制治志致中忠终钟种众重洲舟周宙州洲朱珠主竹逐著祝筑抓专转庄装壮状追准捉卓浊资子自字宗综总走租足祖阻组钻左作坐座作醉邹']
];

// 构建字符查拼音字典
const CHAR_TO_PINYIN: Record<string, string> = {};
PINYIN_GROUPS.forEach(([letter, chars]) => {
  for (let i = 0; i < chars.length; i++) {
    CHAR_TO_PINYIN[chars[i]] = letter;
  }
});

// 获取单个字符的首字母
export function getCharPinyinInitial(ch: string): string {
  if (!ch) return '';
  if (/[a-zA-Z]/.test(ch)) return ch.toLowerCase();
  if (CHAR_TO_PINYIN[ch]) return CHAR_TO_PINYIN[ch];

  try {
    const pinyinLetters = 'abcdefghjklmnopqrstwxyz';
    const bounds = '啊芭擦搭蛾发噶哈击喀垃妈拿哦啪期然撒塌挖昔压匝';
    for (let i = 0; i < bounds.length - 1; i++) {
      if (ch.localeCompare(bounds[i], 'zh-Hans-CN') >= 0 && ch.localeCompare(bounds[i + 1], 'zh-Hans-CN') < 0) {
        return pinyinLetters[i] || '';
      }
    }
  } catch {
    // 忽略
  }
  return '';
}

// 提取整句或标题的所有拼音首字母
export function getPinyinInitials(text: string): string {
  if (!text) return '';
  const clean = text.replace(/[《》·\s，。、？！；：“”‘’（）\(\)\-]/g, '');
  let initials = '';
  for (let i = 0; i < clean.length; i++) {
    const init = getCharPinyinInitial(clean[i]);
    if (init) {
      initials += init;
    }
  }
  return initials.toLowerCase();
}

// 文本及拼音首字母模糊匹配
export function matchesPinyinOrText(text: string, query: string): boolean {
  if (!query) return true;
  if (!text) return false;
  const q = query.trim().toLowerCase();
  const lower = text.toLowerCase();

  // 1. 中文或英文直接包含
  if (lower.includes(q)) return true;

  // 2. 拼音首字母包含
  const initials = getPinyinInitials(text);
  if (initials.includes(q)) return true;

  return false;
}
