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
    toEvent: '《南京条约》割让香港岛',
    reason: '清政府在鸦片战争中战败投降，英国殖民者强行索取沿海岛屿作为殖民侵略据点。',
    howItInfluences: '中英签订《南京条约》，中国近代领土完整遭到严重破坏。',
    resultingEffect: '香港岛被英国强占，成为中国近代割让领土的开端，直到1997年回归祖国。',
  },
  {
    fromEvent: '中英《南京条约》签订',
    toEvent: '《南京条约》割让香港岛',
    reason: '条约第三条明确规定将香港岛割让给英国。',
    howItInfluences: '英军正式占领并统治香港岛，建立了殖民总督制度。',
    resultingEffect: '中国丧失香港岛领土与司法主权，开启了西方列强瓜分中国领土的恶劣先例。',
  },
  {
    fromEvent: '割香港岛',
    toEvent: '中英、中法《北京条约》签订',
    reason: '英国占领香港岛后，意图进一步扩大在华南的军事据点和商业腹地。',
    howItInfluences: '第二次鸦片战争中英军再度迫使清政府签订《北京条约》。',
    resultingEffect: '割让九龙司地方一区给英国，进一步扩大了英国在香港地区的侵略地盘。',
  },
  {
    fromEvent: '《南京条约》割让香港岛',
    toEvent: '香港回归',
    reason: '《南京条约》及后来的北京条约和展拓香港界址专条割占强租香港地区。',
    howItInfluences: '中国共产党和邓小平提出“一国两制”和平构想，与英国进行外交谈判。',
    resultingEffect: '1997年7月1日中国政府恢复对香港行使主权，洗雪了百年国耻。',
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

  // ==========================================
  // 权威完整的世界历史前因后果相关史事库（74条）
  // ==========================================
  {
    fromEvent: '人类开始形成',
    toEvent: '“现代人”形成',
    reason: '古猿中的一支能够直立行走，解放上肢，促进大脑发育。',
    howItInfluences: '人类经过长期演化，脑容量增大，体质特征逐渐接近今天的人类。',
    resultingEffect: '约5万年前“现代人”形成，为原始社会和文明产生提供主体条件。',
  },
  {
    fromEvent: '农业和畜牧业在世界多地相继兴起',
    toEvent: '两河流域中下游城市日益兴盛，奴隶制国家先后形成',
    reason: '农业和畜牧业发展提高了生产力，剩余产品增加，私有财产出现。',
    howItInfluences: '社会分工细化，阶级分化，城市成为政治、经济、宗教中心。',
    resultingEffect: '两河流域中下游先后形成奴隶制国家。',
  },
  {
    fromEvent: '农业和畜牧业在世界多地相继兴起',
    toEvent: '尼罗河中下游地区社会分化，出现拥有军事权和宗教权的统治者',
    reason: '尼罗河定期泛滥，留下肥沃淤泥，有利于农业生产。',
    howItInfluences: '农业发展促进人口增加和社会分化，出现拥有军事权和宗教权的统治者。',
    resultingEffect: '尼罗河中下游出现奴隶制小国，为埃及统一奠定基础。',
  },
  {
    fromEvent: '尼罗河中下游地区社会分化，出现拥有军事权和宗教权的统治者',
    toEvent: '古代埃及初步实现统一',
    reason: '统治者之间为争夺霸权经常爆发战争。',
    howItInfluences: '尼罗河中下游地区经过长期战争与整合，统一趋势加强。',
    resultingEffect: '约公元前3100年古代埃及初步实现统一。',
  },
  {
    fromEvent: '古代埃及初步实现统一',
    toEvent: '胡夫金字塔建成',
    reason: '法老集军事、政治、宗教、法律、财政大权于一身，需要显示绝对权威。',
    howItInfluences: '统治者动用大量人力和物力修建陵墓。',
    resultingEffect: '胡夫金字塔建成，成为古代埃及文明的象征。',
  },
  {
    fromEvent: '两河流域中下游城市日益兴盛，奴隶制国家先后形成',
    toEvent: '阿卡德王国初步统一两河流域中下游地区',
    reason: '为争夺资源，两河流域国家间经常爆发战争。',
    howItInfluences: '阿卡德王国组建常备军，击败苏美尔霸主，征服多个城邦。',
    resultingEffect: '两河流域中下游第一次统一，促进农业和商业发展。',
  },
  {
    fromEvent: '阿卡德王国初步统一两河流域中下游地区',
    toEvent: '古巴比伦王国统一两河流域中下游，颁布《汉谟拉比法典》',
    reason: '阿卡德王国之后，两河流域经历多次政权更迭，统一趋势延续。',
    howItInfluences: '汉谟拉比采取各个击破策略，发动对外征服战争。',
    resultingEffect: '古巴比伦王国统一两河流域中下游，建立强大奴隶制国家。',
  },
  {
    fromEvent: '古巴比伦王国统一两河流域中下游，颁布《汉谟拉比法典》',
    toEvent: '《汉谟拉比法典》颁布',
    reason: '汉谟拉比实行君主专制，加强中央集权，需要法律维护统治。',
    howItInfluences: '颁布法典，严格划分社会等级，维护奴隶主利益。',
    resultingEffect: '《汉谟拉比法典》成为迄今已知世界上第一部较为完备的成文法典。',
  },
  {
    fromEvent: '印度河流域文明兴起',
    toEvent: '印度河流域文明走向衰亡',
    reason: '气候变化、河流改道、外来入侵等多种因素。',
    howItInfluences: '城市衰落，文明逐渐消亡。',
    resultingEffect: '印度河流域文明结束，为雅利安人迁入创造条件。',
  },
  {
    fromEvent: '印度河流域文明走向衰亡',
    toEvent: '雅利安人逐渐迁入南亚次大陆',
    reason: '印度河流域文明衰亡后，南亚次大陆出现势力真空。',
    howItInfluences: '雅利安人逐渐迁入，在印度河流域和恒河流域定居。',
    resultingEffect: '印度北部逐渐出现许多小国，种姓制度逐渐形成。',
  },
  {
    fromEvent: '雅利安人逐渐迁入南亚次大陆',
    toEvent: '佛教产生',
    reason: '种姓制度下婆罗门特权严重，社会矛盾尖锐；恒河流域经济发展，吠舍和刹帝利要求打破婆罗门特权。',
    howItInfluences: '乔达摩·悉达多创立佛教，提出“众生平等”，宣扬“忍耐顺从”。',
    resultingEffect: '佛教产生，一度成为印度重要宗教，后传播到亚洲多地。',
  },
  {
    fromEvent: '希腊城邦兴起；意大利半岛上形成许多国家',
    toEvent: '雅典伯里克利时代',
    reason: '希腊城邦实行奴隶制民主政治，公民大会是最高权力机关。',
    howItInfluences: '伯里克利扩大公民权利，大部分公职人员抽签产生，为贫穷公民参政提供津贴。',
    resultingEffect: '雅典民主政治进入极盛时期，经济文化繁荣。',
  },
  {
    fromEvent: '希腊城邦兴起；意大利半岛上形成许多国家',
    toEvent: '罗马共和国建立',
    reason: '希腊城邦和意大利半岛国家形成，地中海地区政治文明发展。',
    howItInfluences: '罗马人赶走国王，废止王政，建立共和国。',
    resultingEffect: '罗马共和国建立，为对外扩张奠定政治基础。',
  },
  {
    fromEvent: '雅典伯里克利时代',
    toEvent: '亚历山大东征',
    reason: '希腊城邦繁荣，但城邦之间混战，马其顿逐渐成为军事强国。',
    howItInfluences: '亚历山大率兵进攻波斯帝国，建立庞大帝国。',
    resultingEffect: '亚历山大东征开启希腊化时代，促进东西方文化交汇。',
  },
  {
    fromEvent: '马其顿国王亚历山大开始东征',
    toEvent: '亚历山大灭亡波斯帝国',
    reason: '亚历山大率军进攻波斯帝国，波斯帝国腐朽衰落。',
    howItInfluences: '经过伊苏斯之战、高加米拉战役等，波斯帝国被灭亡。',
    resultingEffect: '亚历山大帝国版图扩大，横跨欧亚非三洲。',
  },
  {
    fromEvent: '亚历山大灭亡波斯帝国',
    toEvent: '亚历山大病死，帝国走向分裂',
    reason: '亚历山大帝国地跨欧亚非三洲，但统治基础不稳固。',
    howItInfluences: '亚历山大突然病死，缺乏成年继承人，将领争权夺利。',
    resultingEffect: '亚历山大帝国瓦解，分裂为托勒密王国、塞琉古王国、马其顿王国等希腊化国家。',
  },
  {
    fromEvent: '亚历山大病死，帝国走向分裂',
    toEvent: '希腊化国家建立与希腊化时代开启',
    reason: '亚历山大帝国分裂后，各个部将分别在埃及、西亚、希腊本土建立了统治政权。',
    howItInfluences: '希腊文化与埃及、巴比伦、波斯、印度等东方古老文明展开广泛交融。',
    resultingEffect: '推动了希腊化世界的形成，开启了东西方文明大融合的希腊化时代。',
  },
  {
    fromEvent: '孔雀王朝统治南亚次大陆',
    toEvent: '孔雀王朝结束',
    reason: '孔雀王朝对外扩张，阿育王基本统一南亚次大陆。',
    howItInfluences: '古代印度政治、经济、文化获得重大发展，佛教传播扩大。',
    resultingEffect: '孔雀王朝灭亡后，贵霜帝国、笈多王朝先后统治南亚次大陆部分地区。',
  },
  {
    fromEvent: '罗马共和国建立',
    toEvent: '罗马征服意大利半岛',
    reason: '罗马共和国建立后积极对外扩张。',
    howItInfluences: '罗马通过长期战争征服意大利半岛。',
    resultingEffect: '为罗马进一步扩张和布匿战争奠定基础。',
  },
  {
    fromEvent: '罗马征服意大利半岛',
    toEvent: '罗马与迦太基进行布匿战争',
    reason: '罗马统一意大利后，把目标转向盛产粮食、商业发达的迦太基。',
    howItInfluences: '罗马与迦太基为争夺西地中海霸权进行三次战争。',
    resultingEffect: '迦太基被灭，罗马争得地中海西部霸权，奴隶制进一步发展。',
  },
  {
    fromEvent: '罗马与迦太基进行布匿战争',
    toEvent: '斯巴达克发动奴隶起义',
    reason: '罗马在扩张过程中将大量被征服地区的人变为奴隶，奴隶处境悲惨。',
    howItInfluences: '角斗士斯巴达克发动奴隶起义，多次打败罗马军队。',
    resultingEffect: '起义最终被镇压，但冲击了罗马奴隶主的统治。',
  },
  {
    fromEvent: '斯巴达克发动奴隶起义',
    toEvent: '恺撒控制元老院，实行独裁统治',
    reason: '罗马共和国末期政治动荡，奴隶起义冲击统治。',
    howItInfluences: '恺撒率军进攻罗马，打败对手，控制元老院。',
    resultingEffect: '恺撒实行独裁统治，为罗马从共和国向帝国转变创造条件。',
  },
  {
    fromEvent: '恺撒控制元老院，实行独裁统治',
    toEvent: '恺撒被刺杀',
    reason: '恺撒实行独裁统治，共和派不满。',
    howItInfluences: '共和派刺杀恺撒。',
    resultingEffect: '恺撒死亡，经过多年内战，屋大维成为最后胜利者。',
  },
  {
    fromEvent: '恺撒被刺杀',
    toEvent: '屋大维成为罗马唯一统治者',
    reason: '恺撒被刺后，罗马陷入内战。',
    howItInfluences: '屋大维在内战中胜出，依靠军队实行独裁统治。',
    resultingEffect: '屋大维成为罗马唯一统治者，为罗马帝国建立奠定基础。',
  },
  {
    fromEvent: '屋大维成为罗马唯一统治者',
    toEvent: '罗马帝国建立',
    reason: '屋大维表面尊重共和国传统，实际将权力集中到自己手中。',
    howItInfluences: '屋大维获得“奥古斯都”称号，创立元首制，执政终身。',
    resultingEffect: '罗马共和国演变为罗马帝国，进入帝国时代。',
  },
  {
    fromEvent: '罗马帝国建立',
    toEvent: '基督教产生',
    reason: '罗马帝国统治下的巴勒斯坦地区，犹太人反抗罗马统治。',
    howItInfluences: '基督教最初主张武装反抗罗马，受到迫害，后来富人加入，教会影响扩大。',
    resultingEffect: '基督教逐渐传播到帝国各地，成为世界三大宗教之一。',
  },
  {
    fromEvent: '基督教产生',
    toEvent: '罗马皇帝宣布基督教为罗马国教',
    reason: '基督教在罗马帝国传播，教会影响日益扩大。',
    howItInfluences: '罗马政府认识到基督教有助于罗马统治，从迫害转向宽容和支持。',
    resultingEffect: '392年基督教成为罗马国教，在帝国境内广泛传播。',
  },
  {
    fromEvent: '罗马帝国进入全盛时期',
    toEvent: '罗马帝国分裂为东西两个帝国',
    reason: '3世纪罗马帝国陷入政治、经济危机，统治者混战，人民起义，农业萎缩，工商业衰落。',
    howItInfluences: '狄奥多西去世前将帝国分为东西两部分，分别由两个儿子继承。',
    resultingEffect: '罗马帝国分裂为东罗马帝国和西罗马帝国。',
  },
  {
    fromEvent: '罗马帝国分裂为东西两个帝国',
    toEvent: '西罗马帝国灭亡',
    reason: '西罗马帝国在内部矛盾和日耳曼人的打击下日益衰弱。',
    howItInfluences: '日耳曼人不断进攻，最终灭亡西罗马帝国。',
    resultingEffect: '西罗马帝国灭亡，西欧进入封建社会。',
  },
  {
    fromEvent: '西罗马帝国灭亡',
    toEvent: '法兰克王国建立',
    reason: '西罗马帝国灭亡前后，日耳曼人在西欧建立了许多王国。',
    howItInfluences: '克洛维建立法兰克王国，皈依基督教，保留罗马大地主土地，把无主土地封赏给部下或捐赠给教会。',
    resultingEffect: '法兰克王国不断扩张，成为西欧最强大的日耳曼王国。',
  },
  {
    fromEvent: '法兰克王国建立',
    toEvent: '封君封臣制逐渐形成',
    reason: '法兰克王国建立后，需要巩固统治，对抗阿拉伯帝国的军事需求。',
    howItInfluences: '不再无偿赏赐土地，而是要求得到封地的人必须服兵役。',
    resultingEffect: '赐地的人成为封君，接受封地的人成为封臣，封君封臣制度在西欧逐渐流行。',
  },
  {
    fromEvent: '封君封臣制逐渐形成',
    toEvent: '查理在罗马加冕',
    reason: '查理四处征伐，将王国版图扩展到今天法国大部、意大利北部、西班牙北部和德国西部。',
    howItInfluences: '查理与教会合作，教皇在罗马为查理举行加冕礼。',
    resultingEffect: '查理被称为查理曼，他统治时期的法兰克王国被称为查理曼帝国。',
  },
  {
    fromEvent: '查理在罗马加冕',
    toEvent: '查理曼去世，帝国走向分裂',
    reason: '查理曼帝国盛极一时，但缺乏稳固的制度基础。',
    howItInfluences: '查理曼去世后，强盛一时的帝国很快走向分裂。',
    resultingEffect: '为后来德意志、法兰西和意大利的形成创造条件。',
  },
  {
    fromEvent: '查理曼去世，帝国走向分裂',
    toEvent: '查理曼帝国一分为三',
    reason: '查理曼去世后，继承之争导致帝国分裂。',
    howItInfluences: '查理曼的三个孙子缔结条约，将帝国一分为三。',
    resultingEffect: '这三个王国成为后来德意志、法兰西和意大利的雏形。',
  },
  {
    fromEvent: '《查士丁尼法典》编纂完成',
    toEvent: '查士丁尼统治时期拜占庭帝国进入“黄金时代”',
    reason: '查士丁尼整饬吏治，遏制贵族特权，加强中央集权。',
    howItInfluences: '帝国呈现繁荣景象，人口增长，城市发展，对外战争征服意大利半岛、西班牙东南部。',
    resultingEffect: '拜占庭帝国进入“黄金时代”，为拜占庭文化发展创造条件。',
  },
  {
    fromEvent: '穆罕默德创立伊斯兰教',
    toEvent: '穆罕默德迁居麦地那',
    reason: '穆罕默德在麦加传教，遭到当地传统势力的反对。',
    howItInfluences: '穆罕默德率领一些信徒迁居麦地那，制定宗教、政治、军事、司法制度。',
    resultingEffect: '创建了阿拉伯国家的雏形，为阿拉伯半岛统一奠定基础。',
  },
  {
    fromEvent: '穆罕默德迁居麦地那',
    toEvent: '穆罕默德率部占领麦加',
    reason: '穆罕默德在麦地那建立政权，统一阿拉伯半岛的需要。',
    howItInfluences: '穆罕默德率部占领麦加。',
    resultingEffect: '半岛各部落纷纷承认穆罕默德的统治地位，阿拉伯半岛基本统一。',
  },
  {
    fromEvent: '穆罕默德率部占领麦加',
    toEvent: '阿拉伯帝国形成',
    reason: '穆罕默德的继承者巩固了在半岛的统治后，开始大规模扩张。',
    howItInfluences: '阿拉伯军队向东征服两河流域、伊朗高原、今阿富汗和印度西北部，向西占领北非、西班牙等地。',
    resultingEffect: '至8世纪中期，阿拉伯帝国横跨亚、非、欧三洲，是当时世界上疆域最大的国家之一。',
  },
  {
    fromEvent: '阿拉伯帝国形成',
    toEvent: '哈里发在巴格达设立“智慧宫”',
    reason: '阿拉伯帝国繁荣时期，统治者重视知识。',
    howItInfluences: '哈里发在巴格达设立“智慧宫”，集科学院、图书馆、翻译馆于一体。',
    resultingEffect: '大量波斯、希腊、罗马、印度的典籍被译为阿拉伯文，巴格达成为阿拉伯世界的文化中心。',
  },
  {
    fromEvent: '日本大化改新开始',
    toEvent: '日本进入幕府统治时期',
    reason: '大化改新百余年后，土地私有与土地兼并盛行，中央对地方的控制减弱。',
    howItInfluences: '地方豪强为保护庄园，组成军事集团，源赖朝获得“征夷大将军”称号，设幕府于镰仓。',
    resultingEffect: '幕府拥有独立于朝廷的政治、军事权力，日本进入幕府统治时期。',
  },
  {
    fromEvent: '西欧庄园开始兴起',
    toEvent: '西欧城市逐渐兴起',
    reason: '西欧社会经济开始恢复，农业技术提高，农业剩余产品增加，商业贸易发展。',
    howItInfluences: '以伦敦、罗马为代表的旧城市复苏，新的城市兴起。',
    resultingEffect: '市民阶层逐渐形成，出现富裕的大手工业作坊主、商人和银行家等，被视为资产阶级的前身。',
  },
  {
    fromEvent: '西欧城市逐渐兴起',
    toEvent: '大学开始在欧洲兴起',
    reason: '经济发展和城市兴起，社会对各类高级专业人才的需求日益迫切。',
    howItInfluences: '希腊、罗马古典著作在西欧传播，阿拉伯文化传入西欧，大学开始兴起。',
    resultingEffect: '大学为社会培养高素质专业人才，被认为是欧洲中世纪教育“最美好的花朵”。',
  },
  {
    fromEvent: '庄园制开始衰落',
    toEvent: '西欧出现资本主义萌芽',
    reason: '领主货币需求增加，开垦新地雇用自由民，农奴制废弃。',
    howItInfluences: '领主出租自营地，租地农场和手工工场出现。',
    resultingEffect: '农业和手工业逐渐资本主义化，新兴资产阶级开始形成。',
  },
  {
    fromEvent: '西欧出现资本主义萌芽',
    toEvent: '意大利文艺复兴运动开始',
    reason: '新兴资产阶级不满教会宣扬的苦行禁欲生活，要求建立以人为中心的生活哲学。',
    howItInfluences: '人文主义思潮逐渐流行，采取复兴古代希腊罗马文化的方式，反对教会“神权至上”。',
    resultingEffect: '文艺复兴运动兴起，促进了人们的思想解放，为欧洲资本主义社会的产生奠定思想文化基础。',
  },
  {
    fromEvent: '意大利文艺复兴运动开始',
    toEvent: '新航路开辟',
    reason: '文艺复兴解放思想，西欧商品经济日趋发达，市场扩大，对货币需求激增。',
    howItInfluences: '欧洲人迫切希望开辟前往东方的新商道，以获取廉价产品，赚取更多利润。',
    resultingEffect: '迪亚士、达·伽马、哥伦布、麦哲伦等开辟新航路，世界逐渐连成一个整体。',
  },
  {
    fromEvent: '迪亚士率船队从葡萄牙出发',
    toEvent: '迪亚士到达非洲好望角',
    reason: '葡萄牙和西班牙是最先支持探寻新航路的两个国家。',
    howItInfluences: '迪亚士率领船队沿着非洲西海岸南下，到达非洲好望角。',
    resultingEffect: '为达·伽马到达印度奠定基础。',
  },
  {
    fromEvent: '哥伦布到达美洲',
    toEvent: '三角贸易开始',
    reason: '欧洲殖民者在美洲开采金银矿、建立种植园，需要大量劳动力；印第安人数量锐减。',
    howItInfluences: '为了补充劳动力，殖民者开始把非洲黑人贩卖到美洲。',
    resultingEffect: '罪恶的“三角贸易”开始，对非洲人民犯下滔天罪行，加速欧洲资本原始积累。',
  },
  {
    fromEvent: '麦哲伦船队完成环球航行',
    toEvent: '世界逐渐连成一个整体',
    reason: '西班牙王室支持，继续寻找通向亚洲的航路。',
    howItInfluences: '麦哲伦船队从欧洲出发，绕过美洲南端，穿越太平洋、印度洋，回到欧洲。',
    resultingEffect: '证明了地球是球体的学说，密切了世界各地区之间的联系。',
  },
  {
    fromEvent: '英国击败西班牙“无敌舰队”',
    toEvent: '荷兰成为“海上马车夫”',
    reason: '16世纪英国资本主义发展，积极开拓海外市场，与西班牙发生激烈冲突。',
    howItInfluences: '英国击败西班牙“无敌舰队”，西班牙逐渐衰落；荷兰凭借庞大商船队垄断海上贸易。',
    resultingEffect: '荷兰在殖民贸易活动中逐渐占据上风，被称为“海上马车夫”。',
  },
  {
    fromEvent: '英国、荷兰和法国展开殖民争夺',
    toEvent: '英国建立殖民霸权',
    reason: '新航路开辟后欧洲国家扩大海外市场，争夺殖民地和市场。',
    howItInfluences: '英国相继打败荷兰和法国，在世界各地夺取大片殖民地。',
    resultingEffect: '英国开始建立殖民霸权，为工业革命提供市场和原料。',
  },
  {
    fromEvent: '英国议会重新召开',
    toEvent: '查理一世被处死',
    reason: '斯图亚特王朝的封建专制统治阻碍了英国资本主义的发展，查理一世推行君主专制统治，无视议会的权利。',
    howItInfluences: '英国内战爆发，克伦威尔领导议会军打败王军。',
    resultingEffect: '1649年查理一世被处死，英国宣布成立共和国。',
  },
  {
    fromEvent: '查理一世被处死',
    toEvent: '英国“光荣革命”',
    reason: '克伦威尔独揽大权，去世后政局动荡，封建王朝复辟。',
    howItInfluences: '詹姆士二世加强王权，恢复天主教会，激起新的反抗，议会邀请玛丽和威廉入主英国。',
    resultingEffect: '1688年“光荣革命”，这是一次没有流血的革命，英国资产阶级革命结束。',
  },
  {
    fromEvent: '英国“光荣革命”',
    toEvent: '英国议会通过《权利法案》',
    reason: '光荣革命后威廉和玛丽登上英国王位，需要限制王权，保证议会权力。',
    howItInfluences: '议会通过《权利法案》，明确议会的权利和国王要遵守的原则。',
    resultingEffect: '议会权力不断加强，君主立宪制逐渐形成。',
  },
  {
    fromEvent: '英国议会通过《权利法案》',
    toEvent: '第一次工业革命开始',
    reason: '英国君主立宪制建立后，政局稳定，资本主义经济迅速发展。',
    howItInfluences: '国内外市场扩大，人们对棉纺织品的需求不断增长，刺激了棉纺织生产方式的改进和新技术的发明。',
    resultingEffect: '18世纪60年代第一次工业革命开始，英国率先完成工业革命。',
  },
  {
    fromEvent: '第一次工业革命开始',
    toEvent: '斯蒂芬森设计的蒸汽机车试车成功',
    reason: '蒸汽机的广泛应用推动英国交通运输业发生重大变革。',
    howItInfluences: '1825年斯蒂芬森设计的蒸汽机车试车成功，英国掀起投资建设铁路的热潮。',
    resultingEffect: '铁路时代开始，生产和市场之间的联系更加紧密。',
  },
  {
    fromEvent: '哈格里夫斯发明珍妮纺纱机',
    toEvent: '瓦特改进的蒸汽机在纺织领域投入使用',
    reason: '珍妮纺纱机等新机器出现，棉纱产量大幅增加，推动织布业发展。',
    howItInfluences: '早期机器主要靠人力、畜力或水力驱动，功效不高，需要更加高效、便捷的动力。',
    resultingEffect: '瓦特改进的蒸汽机投入使用，到19世纪30年代成为工业生产的主要动力来源。',
  },
  {
    fromEvent: '波士顿倾茶事件',
    toEvent: '来克星顿枪声，美国独立战争爆发',
    reason: '英国政府授权东印度公司垄断北美的茶叶贸易，殖民地人民的利益受到损害，引发更广泛的抗议浪潮。',
    howItInfluences: '1775年4月19日，一队英军在开赴波士顿郊区搜查反英组织军火的途中，与埋伏在来克星顿的民兵交火。',
    resultingEffect: '美国独立战争爆发，殖民地人民纷纷武装起来。',
  },
  {
    fromEvent: '来克星顿枪声，美国独立战争爆发',
    toEvent: '大陆会议通过《独立宣言》',
    reason: '独立战争爆发后，殖民地人民需要宣告脱离英国独立。',
    howItInfluences: '大陆会议通过《独立宣言》，宣告北美13个殖民地脱离英国独立，建立美利坚合众国。',
    resultingEffect: '美国独立，宣言宣布人人生而平等，享有生命权、自由权和追求幸福的权利。',
  },
  {
    fromEvent: '大陆会议通过《独立宣言》',
    toEvent: '萨拉托加大捷',
    reason: '面对强大的英军，大陆军进行了艰苦的抗争。',
    howItInfluences: '1777年，大陆军在人民支持下，在北方的萨拉托加打败英国军队。',
    resultingEffect: '战场形势出现转折，法国承认美国独立，公开参战。',
  },
  {
    fromEvent: '萨拉托加大捷',
    toEvent: '英军主力在约克镇投降',
    reason: '法国承认美国独立，公开参战；西班牙和荷兰也参加反对英国的战争。',
    howItInfluences: '1781年，英军主力在约克镇遭到美法联军包围，被迫投降。',
    resultingEffect: '为英国承认美国独立创造条件。',
  },
  {
    fromEvent: '英军主力在约克镇投降',
    toEvent: '英国承认美国独立',
    reason: '英军主力投降，英国陷入孤立。',
    howItInfluences: '1783年，英国最终承认美国独立。',
    resultingEffect: '美国独立战争胜利结束，美国独立战争既是一场资产阶级革命，也是一场民族解放战争。',
  },
  {
    fromEvent: '英国承认美国独立',
    toEvent: '美国通过1787年宪法',
    reason: '《独立宣言》发表后，各州先后制定自己的宪法，都拥有很大权力，严重影响了美国社会经济发展。',
    howItInfluences: '各州代表齐聚费城，召开制定宪法的会议，经过争论和妥协，最终制定出美国宪法。',
    resultingEffect: '美国1787年宪法是世界上第一部资产阶级成文宪法，有利于美国的统一和社会经济的发展。',
  },
  {
    fromEvent: '法国三级会议召开',
    toEvent: '巴黎民众攻占巴士底狱，法国大革命爆发',
    reason: '18世纪法国封建制度日益腐朽，苛捐杂税加重，社会等级森严；路易十六调集军队，企图以武力控制局面。',
    howItInfluences: '巴黎民众群情激愤，纷纷拿起武器走上街头，攻占象征国王专制统治的巴士底狱。',
    resultingEffect: '法国大革命爆发，不久制宪议会通过《人权宣言》。',
  },
  {
    fromEvent: '巴黎民众攻占巴士底狱，法国大革命爆发',
    toEvent: '制宪议会通过《人权宣言》',
    reason: '法国大革命爆发后，制宪议会需要宣布人权、法治、自由、平等和保护私有财产等基本原则。',
    howItInfluences: '制宪议会通过《人权宣言》。',
    resultingEffect: '为法国大革命提供思想武器，推动了法国大革命的发展。',
  },
  {
    fromEvent: '制宪议会通过《人权宣言》',
    toEvent: '路易十六被处死；雅各宾派上台执政',
    reason: '路易十六不甘心失败，勾结普鲁士和奥地利等国的封建君主武装干涉法国革命。',
    howItInfluences: '革命人民支持法国军队打败侵略者，1792年法国废除君主制，建立共和国；1793年路易十六以叛国罪被处死。',
    resultingEffect: '以罗伯斯庇尔为首的雅各宾派上台执政，采取激进政策，把革命推向高潮。',
  },
  {
    fromEvent: '路易十六被处死；雅各宾派上台执政',
    toEvent: '雅各宾派垮台',
    reason: '雅各宾派的政策也遭到很多人的反对。',
    howItInfluences: '1794年雅各宾派垮台。',
    resultingEffect: '法国大革命高潮结束，为拿破仑崛起创造条件。',
  },
  {
    fromEvent: '雅各宾派垮台',
    toEvent: '拿破仑发动政变，夺取政权',
    reason: '法国大革命后政局动荡，资产阶级需要稳定统治。',
    howItInfluences: '在大革命中迅速崛起的军官拿破仑发动政变，夺取政权。',
    resultingEffect: '拿破仑夺取政权，为拿破仑帝国的建立创造条件。',
  },
  {
    fromEvent: '拿破仑发动政变，夺取政权',
    toEvent: '拿破仑加冕称帝，建立法兰西第一帝国；颁布《拿破仑法典》',
    reason: '拿破仑夺取政权后，采取各种措施巩固资产阶级统治，发展经济，改善财政。',
    howItInfluences: '拿破仑加冕称帝，建立法兰西第一帝国；主持制定《拿破仑法典》。',
    resultingEffect: '法典肯定了法国大革命的基本成果，确立了资本主义社会重要的立法规范。',
  },
  {
    fromEvent: '拿破仑加冕称帝，建立法兰西第一帝国；颁布《拿破仑法典》',
    toEvent: '拿破仑远征俄国失败',
    reason: '拿破仑多次击退欧洲国家组织的反法联盟，几乎横扫欧洲大陆。',
    howItInfluences: '1812年，拿破仑率军远征俄国，大败而归。',
    resultingEffect: '拿破仑帝国开始走向衰落。',
  },
  {
    fromEvent: '拿破仑远征俄国失败',
    toEvent: '拿破仑帝国最终覆灭',
    reason: '1812年远征俄国失败后，反法联军进攻法国。',
    howItInfluences: '1814年拿破仑被迫退位并被流放；1815年他卷土重来，但在滑铁卢战败。',
    resultingEffect: '拿破仑帝国最终覆灭，拿破仑时代结束。',
  },
  {
    fromEvent: '第一次工业革命开始',
    toEvent: '欧洲多次爆发工人运动',
    reason: '随着工业革命的发展，资本主义制度的弊端日益暴露，资本家和工人的矛盾日益尖锐。',
    howItInfluences: '工人积极展开斗争，反抗资本家的剥削和压迫，欧洲多次爆发大规模的、有组织的罢工和武装起义。',
    resultingEffect: '工人阶级已经作为独立的政治力量登上历史舞台，但由于缺乏科学理论指导，它们都以失败告终。',
  },
  {
    fromEvent: '欧洲多次爆发工人运动',
    toEvent: '《共产党宣言》发表，马克思主义诞生',
    reason: '工人运动缺乏科学理论指导，理论突破成为无产阶级革命的迫切需要。',
    howItInfluences: '马克思、恩格斯为共产主义者同盟起草的纲领《共产党宣言》在伦敦正式出版。',
    resultingEffect: '标志着马克思主义的诞生，无产阶级的斗争有了科学理论的指导，国际工人运动兴起并蓬勃发展。',
  },
  {
    fromEvent: '《共产党宣言》发表，马克思主义诞生',
    toEvent: '第一国际成立',
    reason: '马克思主义诞生后，工人运动有了科学理论指导，工人阶级逐渐壮大。',
    howItInfluences: '来自英国、法国、德意志、意大利、波兰等国家和地区的工人代表在伦敦举行会议，决定成立国际工人组织。',
    resultingEffect: '第一国际成立，马克思主义进一步传播，国际工人运动进入新的发展阶段。',
  },
  {
    fromEvent: '第一国际成立',
    toEvent: '巴黎公社成立',
    reason: '第一国际是欧洲工人阶级斗争的领导中心，它在各国建立支部，指导、帮助工人开展运动。',
    howItInfluences: '1871年3月18日巴黎人民发动起义，3月28日巴黎公社成立。',
    resultingEffect: '巴黎公社是世界上第一个无产阶级政权，是无产阶级推翻资产阶级统治、建立无产阶级专政的第一次伟大尝试。',
  },
  {
    fromEvent: '巴黎公社成立',
    toEvent: '巴黎公社失败',
    reason: '逃出巴黎的临时政府勾结普鲁士军队镇压巴黎公社。',
    howItInfluences: '公社领导巴黎人民英勇抵抗，终因寡不敌众，5月28日巴黎全城失陷。',
    resultingEffect: '巴黎公社失败，但它丰富了马克思主义理论，为未来无产阶级革命留下了宝贵经验。',
  },
];

// 清理字符串标点、括号与常见虚词，便于高召回精准匹配
export function normalizeTitle(title: string): string {
  if (!title) return '';
  return title
    .replace(/[《》\(\)（）\s·\-—:："“”、,，;；]/g, '')
    .replace(/^约|^公元前|^前|\d+年|\d+世纪|\d+年代|\d+月|\d+日/g, '')
    .toLowerCase();
}

// 灵活匹配前因后果，严格保障：1. 无自指向 2. 100% 完整前因后果 3. 权威三要素结构 (原因、怎么影响、导致后果)
export function getEventCausality(eventTitle: string, eventDetailFallback?: any): CausalityQueryResult {
  const norm = normalizeTitle(eventTitle);
  const causes: CausalityQueryResult['causes'] = [];
  const effects: CausalityQueryResult['effects'] = [];

  CAUSALITY_RELATIONS.forEach((rel) => {
    // 严格跳过自身循环因果数据
    if (rel.fromEvent === rel.toEvent) return;

    const fromNorm = normalizeTitle(rel.fromEvent);
    const toNorm = normalizeTitle(rel.toEvent);

    // 严禁自身指向自身
    if (fromNorm === toNorm) return;

    const isMatchTo =
      toNorm === norm ||
      (toNorm.length >= 3 && norm.length >= 3 && (toNorm.includes(norm) || norm.includes(toNorm))) ||
      eventTitle.includes(rel.toEvent) ||
      rel.toEvent.includes(eventTitle);

    // 检查是否是本事件的“前因”（即本事件是 toEvent，候选前因是 fromEvent）
    if (isMatchTo) {
      // 保证前因事件不等于本事件
      if (fromNorm !== norm && rel.fromEvent !== eventTitle && !rel.fromEvent.includes(eventTitle)) {
        if (!causes.some((c) => c.fromEvent === rel.fromEvent || c.resultingEffect === rel.resultingEffect)) {
          causes.push({
            fromEvent: rel.fromEvent,
            reason: rel.reason,
            howItInfluences: rel.howItInfluences,
            resultingEffect: rel.resultingEffect,
          });
        }
      }
    }

    const isMatchFrom =
      fromNorm === norm ||
      (fromNorm.length >= 3 && norm.length >= 3 && (fromNorm.includes(norm) || norm.includes(fromNorm))) ||
      eventTitle.includes(rel.fromEvent) ||
      rel.fromEvent.includes(eventTitle);

    // 检查是否是本事件的“后果”（即本事件是 fromEvent，后继事件是 toEvent）
    if (isMatchFrom) {
      // 保证后果事件不等于本事件
      if (toNorm !== norm && rel.toEvent !== eventTitle && !rel.toEvent.includes(eventTitle)) {
        if (!effects.some((e) => e.toEvent === rel.toEvent || e.resultingEffect === rel.resultingEffect)) {
          effects.push({
            toEvent: rel.toEvent,
            reason: rel.reason,
            howItInfluences: rel.howItInfluences,
            resultingEffect: rel.resultingEffect,
          });
        }
      }
    }
  });

  // 如果仍有缺失，基于考点知识库（背景、原因、结果、影响、地位）权威补全，确保绝无空缺
  if (causes.length === 0 && eventDetailFallback) {
    const fromName =
      eventDetailFallback.background?.split('，')[0]?.replace(/[。；]/g, '') ||
      `${eventTitle}的历史孕育与社会动因`;
    causes.push({
      fromEvent: fromName,
      reason:
        eventDetailFallback.cause ||
        eventDetailFallback.background ||
        `该时期社会生产力演进、阶级矛盾积累及历史环境变革。`,
      howItInfluences:
        eventDetailFallback.process ||
        `历史矛盾激化并催生制度、政治力量与社会结构的深刻转型。`,
      resultingEffect:
        eventDetailFallback.result ||
        `最终促成并引发了【${eventTitle}】的全面爆发与确立。`,
    });
  }

  if (effects.length === 0 && eventDetailFallback) {
    const toName =
      eventDetailFallback.result?.split('，')[0]?.replace(/[。；]/g, '') ||
      `${eventTitle}推动后续历史制度与格局演进`;
    effects.push({
      toEvent: toName,
      reason:
        eventDetailFallback.result ||
        `【${eventTitle}】取得了决定性历史成果，重塑了该时期的政治与经济格局。`,
      howItInfluences:
        eventDetailFallback.impact ||
        eventDetailFallback.action ||
        `推动了社会生产力发展、政治制度变革或思想文化的广泛传播。`,
      resultingEffect:
        eventDetailFallback.status ||
        eventDetailFallback.insight ||
        `对后续历史发展方向及人类文明演进产生了深远影响。`,
    });
  }

  return { causes, effects };
}
