export interface CausalityRelation {
  fromEvent: string; // 前因事件
  toEvent: string;   // 后果事件
  reason: string;    // 原因
  howItInfluences: string; // 怎么影响
  resultingEffect: string; // 导致后果
}

export interface CausalityQueryResult {
  causes: {
    fromEvent: string;
    reason: string;
    howItInfluences: string;
    resultingEffect: string;
  }[]; // 本事件是由哪些前因引起的
  effects: {
    toEvent: string;
    reason: string;
    howItInfluences: string;
    resultingEffect: string;
  }[]; // 本事件导致了哪些后续事件
}

// 权威完整的中国历史前因后果相关史事库
export const CAUSALITY_RELATIONS: CausalityRelation[] = [
  {
    fromEvent: '虎门销烟',
    toEvent: '鸦片战争',
    reason: '虎门销烟打击了英国鸦片贸易，英国鸦片贩子和政府利益受损。',
    howItInfluences: '英国以“保护通商”为借口，发动侵华战争。',
    resultingEffect: '鸦片战争爆发，中国战败，开始沦为半殖民地半封建社会。',
  },
  {
    fromEvent: '鸦片战争',
    toEvent: '《南京条约》',
    reason: '清政府在鸦片战争中战败，无力继续抵抗。',
    howItInfluences: '英国强迫清政府签订条约，规定割地、赔款、五口通商、协定关税。',
    resultingEffect: '中国丧失领土、关税等主权，开始沦为半殖民地半封建社会。',
  },
  {
    fromEvent: '鸦片战争',
    toEvent: '太平天国运动',
    reason: '战后赔款转嫁到农民身上，五口通商使外国商品涌入，冲击传统手工业。',
    howItInfluences: '农民负担加重，失业增多，社会矛盾激化。',
    resultingEffect: '洪秀全领导太平天国运动，1851年金田起义。',
  },
  {
    fromEvent: '鸦片战争',
    toEvent: '第二次鸦片战争',
    reason: '列强不满足《南京条约》取得的权益，要求进一步打开中国市场。',
    howItInfluences: '英法以“修约”被拒为借口，发动新的侵略战争。',
    resultingEffect: '第二次鸦片战争爆发，中国半殖民地化程度进一步加深。',
  },
  {
    fromEvent: '太平天国运动',
    toEvent: '第二次鸦片战争',
    reason: '太平天国运动削弱了清朝统治，清政府无力同时应对内外压力。',
    howItInfluences: '列强趁清朝内乱之机，加紧侵略。',
    resultingEffect: '第二次鸦片战争爆发，列强扩大侵略权益。',
  },
  {
    fromEvent: '第二次鸦片战争',
    toEvent: '《天津条约》',
    reason: '中国在第二次鸦片战争中战败。',
    howItInfluences: '清政府被迫与英法美俄签订《天津条约》。',
    resultingEffect: '外国公使进驻北京，增开十处通商口岸，外国商船可在长江各口岸自由航行。',
  },
  {
    fromEvent: '第二次鸦片战争',
    toEvent: '《北京条约》',
    reason: '英法联军攻占北京，火烧圆明园，清政府彻底屈服。',
    howItInfluences: '清政府被迫签订《北京条约》。',
    resultingEffect: '割九龙司地方一区给英国，增开天津为商埠，赔款增加，半殖民地化程度进一步加深。',
  },
  {
    fromEvent: '第二次鸦片战争',
    toEvent: '洋务运动',
    reason: '内忧（太平天国）外患（英法侵略）双重打击，清政府统治危机加深。',
    howItInfluences: '洋务派主张学习西方先进技术，强兵富国，维护清朝统治。',
    resultingEffect: '19世纪60—90年代洋务运动兴起，创办军事工业、民用工业，建立新式海陆军。',
  },
  {
    fromEvent: '洋务运动',
    toEvent: '甲午中日战争',
    reason: '洋务运动未使中国真正富强，北洋舰队存在严重问题。',
    howItInfluences: '日本明治维新后国力增强，制定“大陆政策”，侵略中国。',
    resultingEffect: '甲午中日战争爆发，中国战败，北洋舰队全军覆没，洋务运动破产。',
  },
  {
    fromEvent: '甲午中日战争',
    toEvent: '《马关条约》',
    reason: '中国在甲午中日战争中战败。',
    howItInfluences: '日本强迫清政府签订《马关条约》。',
    resultingEffect: '割辽东半岛、台湾全岛及所有附属各岛屿、澎湖列岛给日本，赔款2亿两白银，允许日本在通商口岸开设工厂，大大加深中国半殖民地化程度。',
  },
  {
    fromEvent: '甲午中日战争',
    toEvent: '兴中会成立',
    reason: '甲午战败，民族危机空前严重，孙中山认识到必须推翻清朝。',
    howItInfluences: '孙中山在檀香山创立兴中会，提出“振兴中华”。',
    resultingEffect: '中国第一个资产阶级革命团体成立，为同盟会成立奠定基础。',
  },
  {
    fromEvent: '《马关条约》',
    toEvent: '公车上书',
    reason: '《马关条约》签订，民族危机空前加深。',
    howItInfluences: '康有为、梁启超联合各省举人上书光绪帝，请求变法。',
    resultingEffect: '拉开维新变法运动的序幕。',
  },
  {
    fromEvent: '公车上书',
    toEvent: '百日维新',
    reason: '公车上书后维新思想广泛传播，光绪帝决心变法。',
    howItInfluences: '1898年光绪帝颁布变法诏令，实行百日维新。',
    resultingEffect: '百日维新失败，但促进了思想启蒙。',
  },
  {
    fromEvent: '百日维新失败',
    toEvent: '义和团运动',
    reason: '变法失败，民族危机加深，帝国主义侵略加剧。',
    howItInfluences: '农民反帝情绪高涨，义和团提出“扶清灭洋”。',
    resultingEffect: '义和团运动兴起，沉重打击帝国主义瓜分中国的野心。',
  },
  {
    fromEvent: '义和团运动',
    toEvent: '八国联军侵华',
    reason: '义和团运动高涨，列强在华利益受到冲击。',
    howItInfluences: '列强借口镇压义和团，组织八国联军侵华。',
    resultingEffect: '八国联军攻占天津、北京，清政府战败。',
  },
  {
    fromEvent: '八国联军侵华',
    toEvent: '《辛丑条约》',
    reason: '清政府战败，被迫求和。',
    howItInfluences: '列强强迫清政府签订《辛丑条约》。',
    resultingEffect: '赔款4.5亿两白银，划定使馆界，拆毁大沽炮台，禁止中国人民反帝，中国完全沦为半殖民地半封建社会。',
  },
  {
    fromEvent: '《辛丑条约》',
    toEvent: '辛亥革命',
    reason: '清政府成为“洋人的朝廷”，民族危机加深，革命形势成熟。',
    howItInfluences: '资产阶级革命派发动武昌起义，各省纷纷响应。',
    resultingEffect: '辛亥革命爆发，推翻清朝统治，结束君主专制制度。',
  },
  {
    fromEvent: '兴中会成立',
    toEvent: '中国同盟会成立',
    reason: '兴中会成立后革命团体纷纷建立，需要统一领导。',
    howItInfluences: '孙中山联合兴中会、华兴会、光复会等，成立中国同盟会。',
    resultingEffect: '中国第一个全国规模的资产阶级革命政党成立，推动全国革命运动发展。',
  },
  {
    fromEvent: '中国同盟会成立',
    toEvent: '武昌起义',
    reason: '同盟会推动革命思想传播，湖北新军革命党人积极活动。',
    howItInfluences: '1911年10月10日武昌起义爆发，各省纷纷响应。',
    resultingEffect: '清朝统治崩溃，中华民国成立。',
  },
  {
    fromEvent: '武昌起义',
    toEvent: '中华民国临时政府成立',
    reason: '武昌起义后各省独立，需要建立统一政权。',
    howItInfluences: '1912年1月1日孙中山在南京就任临时大总统，中华民国临时政府成立。',
    resultingEffect: '中国历史上第一个资产阶级共和国建立。',
  },
  {
    fromEvent: '中华民国临时政府成立',
    toEvent: '清帝退位',
    reason: '革命压力下，清政府无力维持统治。',
    howItInfluences: '1912年2月12日清帝退位，清朝灭亡。',
    resultingEffect: '结束了中国两千多年的封建帝制。',
  },
  {
    fromEvent: '清帝退位',
    toEvent: '袁世凯就任临时大总统',
    reason: '孙中山辞职，袁世凯掌握北洋军权。',
    howItInfluences: '1912年3月袁世凯在北京就任临时大总统。',
    resultingEffect: '辛亥革命果实被袁世凯窃取，北洋军阀统治开始。',
  },
  {
    fromEvent: '袁世凯就任临时大总统',
    toEvent: '二次革命',
    reason: '袁世凯专制独裁，刺杀宋教仁，镇压国民党。',
    howItInfluences: '孙中山、黄兴发动二次革命。',
    resultingEffect: '二次革命失败，孙中山被迫流亡海外。',
  },
  {
    fromEvent: '二次革命',
    toEvent: '护国战争',
    reason: '袁世凯复辟帝制，激起全国反对。',
    howItInfluences: '蔡锷在云南发动护国战争。',
    resultingEffect: '袁世凯被迫取消帝制，不久死去。',
  },
  {
    fromEvent: '护国战争',
    toEvent: '军阀割据',
    reason: '袁世凯死后，北洋军阀分裂。',
    howItInfluences: '各派军阀割据混战。',
    resultingEffect: '中国陷入分裂动乱，人民遭受深重灾难。',
  },
  {
    fromEvent: '新文化运动',
    toEvent: '五四运动',
    reason: '新文化运动解放思想，传播民主与科学。',
    howItInfluences: '先进知识分子和青年学生思想觉醒，巴黎和会外交失败后爆发五四运动。',
    resultingEffect: '五四运动爆发，中国新民主主义革命开始。',
  },
  {
    fromEvent: '五四运动',
    toEvent: '中共一大',
    reason: '五四运动促进马克思主义传播，工人运动发展。',
    howItInfluences: '各地共产党早期组织建立，1921年召开中共一大。',
    resultingEffect: '中国共产党成立，中国革命面貌焕然一新。',
  },
  {
    fromEvent: '中共一大',
    toEvent: '中共二大',
    reason: '中共一大后需要制定符合国情的革命纲领。',
    howItInfluences: '1922年中共二大制定民主革命纲领。',
    resultingEffect: '为中国革命指明方向。',
  },
  {
    fromEvent: '中共二大',
    toEvent: '中共三大',
    reason: '二大提出民主革命纲领，需要联合力量。',
    howItInfluences: '1923年中共三大决定与国民党合作。',
    resultingEffect: '为国共第一次合作奠定基础。',
  },
  {
    fromEvent: '中共三大',
    toEvent: '国民党一大',
    reason: '中共三大决定与国民党合作。',
    howItInfluences: '1924年国民党一大召开，把旧三民主义发展为新三民主义。',
    resultingEffect: '国共第一次合作正式建立。',
  },
  {
    fromEvent: '国民党一大',
    toEvent: '黄埔军校',
    reason: '国共合作需要培养军事人才。',
    howItInfluences: '1924年孙中山创办黄埔军校，蒋介石任校长，周恩来任政治部主任。',
    resultingEffect: '培养大批军事政治人才，为北伐战争奠定基础。',
  },
  {
    fromEvent: '黄埔军校',
    toEvent: '北伐战争',
    reason: '黄埔军校培养军事人才，国民革命需要推翻北洋军阀。',
    howItInfluences: '1926年北伐战争开始，北伐军势如破竹。',
    resultingEffect: '基本推翻北洋军阀统治。',
  },
  {
    fromEvent: '北伐战争',
    toEvent: '四一二反革命政变',
    reason: '北伐胜利进军中，蒋介石勾结帝国主义和大地主大资产阶级。',
    howItInfluences: '1927年4月12日蒋介石在上海发动反革命政变。',
    resultingEffect: '国共合作破裂，国民革命失败。',
  },
  {
    fromEvent: '四一二反革命政变',
    toEvent: '南京国民政府成立',
    reason: '蒋介石叛变革命后需要建立自己的政权。',
    howItInfluences: '1927年4月18日蒋介石在南京成立国民政府。',
    resultingEffect: '中国进入国民党统治时期。',
  },
  {
    fromEvent: '四一二反革命政变',
    toEvent: '南昌起义',
    reason: '国民党屠杀共产党人，中共决定武装反抗。',
    howItInfluences: '1927年8月1日周恩来、贺龙等发动南昌起义。',
    resultingEffect: '打响了武装反抗国民党反动统治的第一枪，是中共独立领导武装斗争的开始。',
  },
  {
    fromEvent: '南昌起义',
    toEvent: '八七会议',
    reason: '南昌起义后需要总结经验，确定下一步方针。',
    howItInfluences: '1927年8月7日中共中央在汉口召开八七会议。',
    resultingEffect: '确定土地革命和武装反抗国民党反动统治的总方针。',
  },
  {
    fromEvent: '八七会议',
    toEvent: '秋收起义',
    reason: '八七会议决定发动武装起义。',
    howItInfluences: '1927年9月毛泽东领导秋收起义。',
    resultingEffect: '进攻长沙受挫后转向农村，创建井冈山革命根据地。',
  },
  {
    fromEvent: '秋收起义',
    toEvent: '井冈山革命根据地',
    reason: '秋收起义进攻长沙受挫，城市敌人力量强大。',
    howItInfluences: '毛泽东决定向农村进军，创建井冈山革命根据地。',
    resultingEffect: '中国第一个农村革命根据地建立，开辟了农村包围城市的道路。',
  },
  {
    fromEvent: '井冈山革命根据地',
    toEvent: '井冈山会师',
    reason: '井冈山根据地发展壮大，需要汇合更多革命力量。',
    howItInfluences: '1928年4月毛泽东、朱德在井冈山会师。',
    resultingEffect: '成立中国工农红军第四军，壮大了革命武装力量。',
  },
  {
    fromEvent: '井冈山会师',
    toEvent: '古田会议',
    reason: '红四军壮大后，内部思想需要统一。',
    howItInfluences: '1929年12月古田会议召开，确立思想建党、政治建军原则。',
    resultingEffect: '为红军建设指明方向，是人民军队建设的重要里程碑。',
  },
  {
    fromEvent: '九一八事变',
    toEvent: '西安事变',
    reason: '日本侵华加剧，蒋介石坚持“剿共”，张学良、杨虎城要求停止内战、联共抗日。',
    howItInfluences: '1936年12月12日张学良、杨虎城发动西安事变，扣押蒋介石。',
    resultingEffect: '西安事变和平解决，抗日民族统一战线初步形成。',
  },
  {
    fromEvent: '西安事变',
    toEvent: '七七事变',
    reason: '西安事变和平解决后，抗日民族统一战线初步形成，但日本全面侵华野心未变。',
    howItInfluences: '1937年7月7日日军进攻卢沟桥，七七事变爆发。',
    resultingEffect: '中国全民族抗战开始。',
  },
  {
    fromEvent: '七七事变',
    toEvent: '淞沪会战',
    reason: '日本全面侵华，企图速战速决。',
    howItInfluences: '1937年8月13日日军进攻上海，淞沪会战爆发。',
    resultingEffect: '粉碎了日本“三个月灭亡中国”的企图。',
  },
  {
    fromEvent: '淞沪会战',
    toEvent: '南京大屠杀',
    reason: '上海失陷后，日军进攻南京。',
    howItInfluences: '1937年12月13日日军攻陷南京，制造大屠杀。',
    resultingEffect: '屠杀中国军民30万人以上，暴露日本侵略者的凶残。',
  },
  {
    fromEvent: '平型关大捷',
    toEvent: '百团大战',
    reason: '共产党领导的抗日武装不断壮大，需要在华北打击日军。',
    howItInfluences: '1940年彭德怀指挥百团大战，破袭日军交通线。',
    resultingEffect: '提高了共产党和八路军的威望，坚定了抗战信心。',
  },
  {
    fromEvent: '台儿庄战役',
    toEvent: '武汉会战',
    reason: '台儿庄战役后，日军进攻武汉。',
    howItInfluences: '1938年6月武汉会战爆发。',
    resultingEffect: '武汉失陷，抗日战争进入相持阶段。',
  },
  {
    fromEvent: '武汉会战',
    toEvent: '第三次长沙会战',
    reason: '抗战进入相持阶段，日军进攻长沙。',
    howItInfluences: '1941年12月第三次长沙会战爆发。',
    resultingEffect: '中国军队取胜，在国内外产生积极影响。',
  },
  {
    fromEvent: '百团大战',
    toEvent: '中共七大',
    reason: '共产党力量发展壮大，需要总结经验、统一思想。',
    howItInfluences: '1945年4月中共七大在延安召开。',
    resultingEffect: '确立毛泽东思想为党的指导思想，为抗战胜利准备条件。',
  },
  {
    fromEvent: '中共七大',
    toEvent: '日本投降',
    reason: '中共七大统一了全党思想，为抗战胜利准备条件。',
    howItInfluences: '1945年8月日本宣布无条件投降。',
    resultingEffect: '抗日战争胜利，台湾回归祖国。',
  },
  {
    fromEvent: '日本投降',
    toEvent: '重庆谈判',
    reason: '抗战胜利后，蒋介石阴谋发动内战，但需要时间准备。',
    howItInfluences: '1945年8月毛泽东赴重庆谈判。',
    resultingEffect: '签署“双十协定”，中共在政治上赢得主动。',
  },
  {
    fromEvent: '重庆谈判',
    toEvent: '政治协商会议',
    reason: '重庆谈判后需要进一步协商建国问题。',
    howItInfluences: '1946年1月政治协商会议在重庆召开。',
    resultingEffect: '通过和平建国纲领，有利于和平民主。',
  },
  {
    fromEvent: '政治协商会议',
    toEvent: '全面内战爆发',
    reason: '蒋介石撕毁“双十协定”和政协决议。',
    howItInfluences: '1946年6月蒋介石进攻中原解放区。',
    resultingEffect: '全面内战爆发。',
  },
  {
    fromEvent: '全面内战爆发',
    toEvent: '刘邓大军挺进大别山',
    reason: '解放战争需要转入战略反攻。',
    howItInfluences: '1947年6月刘伯承、邓小平率军挺进大别山。',
    resultingEffect: '揭开战略反攻序幕。',
  },
  {
    fromEvent: '刘邓大军挺进大别山',
    toEvent: '三大战役',
    reason: '战略反攻推动战略决战时机成熟。',
    howItInfluences: '1948年9月—1949年1月三大战役展开。',
    resultingEffect: '歼灭国民党军队主力，为解放全中国奠定基础。',
  },
  {
    fromEvent: '解放区土地改革',
    toEvent: '三大战役',
    reason: '土地改革激发农民革命和生产积极性。',
    howItInfluences: '农民踊跃参军支前，保障战役胜利。',
    resultingEffect: '三大战役取得胜利，国民党主力被消灭。',
  },
  {
    fromEvent: '三大战役',
    toEvent: '渡江战役',
    reason: '三大战役后国民党主力被消灭，但国民党企图划江而治。',
    howItInfluences: '1949年4月渡江战役爆发。',
    resultingEffect: '南京解放，国民党统治覆灭。',
  },
  {
    fromEvent: '渡江战役',
    toEvent: '南京解放',
    reason: '渡江战役中人民解放军突破长江防线。',
    howItInfluences: '1949年4月23日南京解放。',
    resultingEffect: '国民党反动统治覆灭。',
  },
  {
    fromEvent: '南京解放',
    toEvent: '政协一届',
    reason: '国民党统治覆灭，需要筹备新中国成立。',
    howItInfluences: '1949年9月政协一届全体会议在北平召开。',
    resultingEffect: '通过《共同纲领》，为新中国成立作准备。',
  },
  {
    fromEvent: '政协一届',
    toEvent: '开国大典',
    reason: '政协一届通过《共同纲领》，选举中央人民政府委员会。',
    howItInfluences: '1949年10月1日开国大典举行。',
    resultingEffect: '中华人民共和国成立，中国历史进入新纪元。',
  },
  {
    fromEvent: '开国大典',
    toEvent: '土地改革',
    reason: '新中国成立后，封建土地制度阻碍农村发展。',
    howItInfluences: '1950年颁布《中华人民共和国土地改革法》。',
    resultingEffect: '废除封建土地制度，农民成为土地主人，巩固新生政权。',
  },
  {
    fromEvent: '开国大典',
    toEvent: '抗美援朝',
    reason: '美国侵略朝鲜，威胁中国安全。',
    howItInfluences: '1950年10月中国人民志愿军入朝作战。',
    resultingEffect: '抗美援朝胜利，提高中国国际地位，为国内建设赢得和平环境。',
  },
  {
    fromEvent: '开国大典',
    toEvent: '西藏和平解放',
    reason: '新中国成立后，西藏地方政府派代表谈判。',
    howItInfluences: '1951年西藏和平解放。',
    resultingEffect: '祖国大陆获得统一，各族人民实现大团结。',
  },
  {
    fromEvent: '土地改革',
    toEvent: '一五计划',
    reason: '土地改革解放农村生产力，为工业化准备条件。',
    howItInfluences: '1953年开始第一个五年计划。',
    resultingEffect: '开始改变工业落后面貌，为社会主义工业化奠定初步基础。',
  },
  {
    fromEvent: '抗美援朝',
    toEvent: '一五计划',
    reason: '抗美援朝胜利赢得和平环境。',
    howItInfluences: '为国内经济建设创造条件。',
    resultingEffect: '一五计划顺利开展。',
  },
  {
    fromEvent: '一五计划',
    toEvent: '三大改造',
    reason: '工业化推动社会主义改造。',
    howItInfluences: '1953—1956年对农业、手工业、资本主义工商业进行社会主义改造。',
    resultingEffect: '社会主义制度基本建立。',
  },
  {
    fromEvent: '三大改造',
    toEvent: '中共八大',
    reason: '社会主义制度建立后需要分析国内主要矛盾。',
    howItInfluences: '1956年中共八大召开。',
    resultingEffect: '正确分析国内主要矛盾，为社会主义建设指明方向。',
  },
  {
    fromEvent: '和平共处五项原则',
    toEvent: '日内瓦会议',
    reason: '和平共处五项原则提出后，中国外交有了指导原则。',
    howItInfluences: '1954年周恩来参加日内瓦会议。',
    resultingEffect: '提高了中国国际地位。',
  },
  {
    fromEvent: '日内瓦会议',
    toEvent: '万隆会议',
    reason: '日内瓦会议后中国外交发展。',
    howItInfluences: '1955年周恩来参加万隆会议，提出“求同存异”。',
    resultingEffect: '促进了亚非国家团结合作。',
  },
  {
    fromEvent: '一届人大',
    toEvent: '中共八大',
    reason: '人民代表大会制度确立，政权巩固。',
    howItInfluences: '1956年中共八大召开。',
    resultingEffect: '为社会主义建设指明方向。',
  },
  {
    fromEvent: '中共八大',
    toEvent: '大跃进和人民公社化运动',
    reason: '八大正确路线被偏离，急于求成。',
    howItInfluences: '1958年发动大跃进和人民公社化运动。',
    resultingEffect: '国民经济严重困难。',
  },
  {
    fromEvent: '大跃进和人民公社化运动',
    toEvent: '调整国民经济“八字方针”',
    reason: '大跃进造成经济困难。',
    howItInfluences: '1961年提出调整、巩固、充实、提高方针。',
    resultingEffect: '国民经济恢复发展。',
  },
  {
    fromEvent: '调整国民经济“八字方针”',
    toEvent: '第一颗原子弹爆炸成功',
    reason: '经济恢复为科技发展提供条件。',
    howItInfluences: '1964年第一颗原子弹爆炸成功。',
    resultingEffect: '提高中国国际地位，增强国防实力。',
  },
  {
    fromEvent: '第一颗原子弹爆炸成功',
    toEvent: '第一颗氢弹爆炸成功',
    reason: '核武器技术积累。',
    howItInfluences: '1967年第一颗氢弹爆炸成功。',
    resultingEffect: '增强国防实力。',
  },
  {
    fromEvent: '第一颗氢弹爆炸成功',
    toEvent: '东方红一号发射成功',
    reason: '科技积累推动航天发展。',
    howItInfluences: '1970年东方红一号发射成功。',
    resultingEffect: '中国进入航天时代。',
  },
  {
    fromEvent: '文化大革命',
    toEvent: '粉碎“四人帮”',
    reason: '文化大革命内乱持续十年。',
    howItInfluences: '1976年10月粉碎“四人帮”。',
    resultingEffect: '文化大革命结束。',
  },
  {
    fromEvent: '恢复联合国合法席位',
    toEvent: '尼克松访华',
    reason: '中国国际地位提高。',
    howItInfluences: '1972年尼克松访华。',
    resultingEffect: '中美关系开始正常化，打开中国外交新局面。',
  },
  {
    fromEvent: '尼克松访华',
    toEvent: '中日建交',
    reason: '中美关系正常化推动。',
    howItInfluences: '1972年中日建交。',
    resultingEffect: '中国外交新局面进一步打开。',
  },
  {
    fromEvent: '粉碎“四人帮”',
    toEvent: '中共十一届三中全会',
    reason: '文化大革命结束，需要纠正错误。',
    howItInfluences: '1978年12月十一届三中全会召开。',
    resultingEffect: '实行改革开放，中国历史伟大转折。',
  },
  {
    fromEvent: '中共十一届三中全会',
    toEvent: '小岗村包产到户',
    reason: '改革开放推动农村改革。',
    howItInfluences: '1978年安徽凤阳小岗村实行分田包产到户。',
    resultingEffect: '拉开农村改革序幕，推动家庭联产承包责任制推广。',
  },
  {
    fromEvent: '小岗村包产到户',
    toEvent: '城市经济体制改革',
    reason: '农村改革成功推动城市改革。',
    howItInfluences: '1984年城市经济体制改革全面展开。',
    resultingEffect: '增强企业活力，推动经济发展。',
  },
  {
    fromEvent: '中共十一届三中全会',
    toEvent: '经济特区建立',
    reason: '对外开放推动设立经济特区。',
    howItInfluences: '1980年深圳、珠海、汕头、厦门设立经济特区。',
    resultingEffect: '推动中国经济发展，成为改革开放重要窗口。',
  },
  {
    fromEvent: '中美建交',
    toEvent: '经济特区建立',
    reason: '外交环境改善。',
    howItInfluences: '为对外开放创造有利条件。',
    resultingEffect: '推动经济特区设立和发展。',
  },
  {
    fromEvent: '经济特区建立',
    toEvent: '沿海开放城市',
    reason: '经济特区成功。',
    howItInfluences: '1984年开放沿海城市。',
    resultingEffect: '开放扩大。',
  },
  {
    fromEvent: '沿海开放城市',
    toEvent: '沿海经济开放区',
    reason: '对外开放扩大。',
    howItInfluences: '1985年设立沿海经济开放区。',
    resultingEffect: '形成多层次开放格局。',
  },
  {
    fromEvent: '中共十二大',
    toEvent: '城市经济体制改革',
    reason: '提出建设有中国特色的社会主义。',
    howItInfluences: '推动城市经济体制改革。',
    resultingEffect: '增强企业活力，推动经济发展。',
  },
  {
    fromEvent: '中英联合声明',
    toEvent: '香港回归',
    reason: '中英联合声明确认中国1997年恢复对香港行使主权。',
    howItInfluences: '1997年7月1日香港回归。',
    resultingEffect: '洗雪百年国耻，推进祖国统一。',
  },
  {
    fromEvent: '中葡联合声明',
    toEvent: '澳门回归',
    reason: '中葡联合声明确认中国1999年恢复对澳门行使主权。',
    howItInfluences: '1999年12月20日澳门回归。',
    resultingEffect: '推进祖国统一。',
  },
  {
    fromEvent: '中共十三大',
    toEvent: '邓小平南方谈话',
    reason: '初级阶段理论推动改革开放深入。',
    howItInfluences: '1992年邓小平南方谈话，中共十四大提出建立社会主义市场经济体制。',
    resultingEffect: '推动改革开放进入新阶段。',
  },
  {
    fromEvent: '邓小平南方谈话',
    toEvent: '浦东开发开放',
    reason: '推动开放深化。',
    howItInfluences: '1990年上海浦东开发开放。',
    resultingEffect: '浦东成为开放龙头，推动长江三角洲经济发展。',
  },
  {
    fromEvent: '香港回归',
    toEvent: '中共十五大',
    reason: '统一大业推进。',
    howItInfluences: '1997年中共十五大召开。',
    resultingEffect: '确立邓小平理论为党的指导思想。',
  },
  {
    fromEvent: '澳门回归',
    toEvent: '加入世贸组织(WTO)',
    reason: '开放深化。',
    howItInfluences: '2001年中国加入世界贸易组织。',
    resultingEffect: '中国融入世界经济，推动经济发展。',
  },
  {
    fromEvent: '加入世贸组织(WTO)',
    toEvent: '上海合作组织成立',
    reason: '国际合作加强。',
    howItInfluences: '2001年上海合作组织成立。',
    resultingEffect: '促进地区和平稳定。',
  },
  {
    fromEvent: '上海合作组织成立',
    toEvent: '中共十六大',
    reason: '外交成果推动。',
    howItInfluences: '2002年中共十六大召开。',
    resultingEffect: '提出全面建设小康社会。',
  },
  {
    fromEvent: '神舟五号成功发射',
    toEvent: '中共十七大',
    reason: '科技成就推动。',
    howItInfluences: '2007年中共十七大召开。',
    resultingEffect: '提出科学发展观。',
  },
  {
    fromEvent: '北京奥运会',
    toEvent: '中共十八大',
    reason: '国际地位提高。',
    howItInfluences: '2012年中共十八大召开。',
    resultingEffect: '提出全面建成小康社会。',
  },
  {
    fromEvent: '中共十八大',
    toEvent: '一带一路倡议提出',
    reason: '综合国力增强。',
    howItInfluences: '2013年提出“一带一路”倡议。',
    resultingEffect: '推动国际合作，促进沿线国家共同发展。',
  },
  {
    fromEvent: '一带一路倡议提出',
    toEvent: '中共十九大',
    reason: '国际合作推动。',
    howItInfluences: '2017年中共十九大召开。',
    resultingEffect: '确立习近平新时代中国特色社会主义思想。',
  },
  {
    fromEvent: '中共十九大',
    toEvent: '全面建成小康社会',
    reason: '指引目标实现。',
    howItInfluences: '2021年全面建成小康社会。',
    resultingEffect: '开启全面建设社会主义现代化国家新征程。',
  },
  {
    fromEvent: '全面建成小康社会',
    toEvent: '中共二十大',
    reason: '开启新征程。',
    howItInfluences: '2022年中共二十大召开。',
    resultingEffect: '提出中国式现代化，指引中国未来发展。',
  },
];

// 清理字符串标点与括号，便于匹配
function normalizeTitle(title: string): string {
  return title
    .replace(/[《》\(\)（）\s·\-—]/g, '')
    .toLowerCase();
}

// 灵活匹配前因后果
export function getEventCausality(eventTitle: string): CausalityQueryResult {
  const norm = normalizeTitle(eventTitle);
  const causes: CausalityQueryResult['causes'] = [];
  const effects: CausalityQueryResult['effects'] = [];

  CAUSALITY_RELATIONS.forEach((rel) => {
    const fromNorm = normalizeTitle(rel.fromEvent);
    const toNorm = normalizeTitle(rel.toEvent);

    // 检查是否是本事件的“前因”（即本事件是 toEvent）
    if (
      norm.includes(toNorm) ||
      toNorm.includes(norm) ||
      norm.startsWith(toNorm.slice(0, 4)) ||
      toNorm.startsWith(norm.slice(0, 4))
    ) {
      // 避免重复添加
      if (!causes.some((c) => c.fromEvent === rel.fromEvent && c.resultingEffect === rel.resultingEffect)) {
        causes.push({
          fromEvent: rel.fromEvent,
          reason: rel.reason,
          howItInfluences: rel.howItInfluences,
          resultingEffect: rel.resultingEffect,
        });
      }
    }

    // 检查是否是本事件的“后果”（即本事件是 fromEvent）
    if (
      norm.includes(fromNorm) ||
      fromNorm.includes(norm) ||
      norm.startsWith(fromNorm.slice(0, 4)) ||
      fromNorm.startsWith(norm.slice(0, 4))
    ) {
      // 避免重复添加
      if (!effects.some((e) => e.toEvent === rel.toEvent && e.resultingEffect === rel.resultingEffect)) {
        effects.push({
          toEvent: rel.toEvent,
          reason: rel.reason,
          howItInfluences: rel.howItInfluences,
          resultingEffect: rel.resultingEffect,
        });
      }
    }
  });

  return { causes, effects };
}
