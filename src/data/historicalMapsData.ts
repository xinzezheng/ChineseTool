// 历史版图数据集：国内各历史时期版图与国外历史事件中形成的帝国版图
// 所有地图来源权威历史地图集网（https://www.dituji.com/），采用高清原版地图

import imgChinaModern from '../assets/images/dituji/map_china_modern.jpg';
import imgQing from '../assets/images/dituji/map_qing_dynasty.jpg';
import imgMing from '../assets/images/dituji/map_ming_dynasty.jpg';
import imgYuan from '../assets/images/dituji/map_yuan_dynasty.jpg';
import imgTang from '../assets/images/dituji/map_tang_dynasty.jpg';
import imgQin from '../assets/images/dituji/map_qin_dynasty.jpg';
import imgXiaShangZhou from '../assets/images/dituji/map_xia_shang_zhou.jpg';
import imgRome from '../assets/images/dituji/map_roman_empire.jpg';
import imgAlexander from '../assets/images/dituji/map_alexander_empire.jpg';
import imgArab from '../assets/images/dituji/map_arab_empire.jpg';
import imgPersian from '../assets/images/dituji/map_persian_empire.jpg';
import imgByzantine from '../assets/images/dituji/map_byzantine_empire.jpg';
import imgWestRoman from '../assets/images/dituji/map_west_roman_empire.jpg';
import imgCharlemagne from '../assets/images/dituji/map_charlemagne_empire.jpg';
import imgOttoman from '../assets/images/dituji/map_ottoman_empire.jpg';

export interface MapBoundaryMarker {
  name: string;
  type: 'capital' | 'frontier' | 'checkpoint' | 'water';
  direction?: string;
  geoEntity: string; // 历史地理实体名称
  modernLocation: string; // 今对应省市与区域
  note: string; // 考点注解
}

export interface OfficialTerritoryExtent {
  fullOfficialText: string; // 官方标准完整表述（大字重点展示）
  cardinalPoints?: {
    east?: string;
    west?: string;
    north?: string;
    south?: string;
    northeast?: string;
    northwest?: string;
    southeast?: string;
    southwest?: string;
  };
  continentsCrossed?: string; // 国外帝国跨越洲际
  scopeSummary?: string;
}

export interface HistoricalMapEntry {
  id: string;
  name: string;
  era: string;
  periodTime: string;
  capital: string;
  category: 'domestic' | 'international';
  formingEvent?: string; // 标志性形成历史事件
  officialTerritoryExtent: OfficialTerritoryExtent; // 覆盖的地区（官方标准权威表述）
  coreFeatures: string[];
  significance: string;
  color: string;
  atlasImage: string; // 真实历史地图图片
  markers: MapBoundaryMarker[];
}

// 国内不同历史时期的版图数据
export const DOMESTIC_HISTORICAL_MAPS: HistoricalMapEntry[] = [
  {
    id: 'cn-qing',
    name: '清朝极盛疆域版图',
    era: '清朝时期',
    periodTime: '1644年—1912年（乾隆极盛期）',
    capital: '北京',
    category: 'domestic',
    formingEvent: '康乾盛世，平定准噶尔部与大小和卓叛乱，统一台湾并设立台湾府',
    officialTerritoryExtent: {
      fullOfficialText:
        '西跨葱岭，西北达巴尔喀什湖，北接西伯利亚，东北至黑龙江以北的外兴安岭和库页岛，东临太平洋，东南到台湾及其附属岛屿包括钓鱼岛、赤尾屿等，南至南海诸岛，西南达喜马拉雅山脉。幅员辽阔，面积超过1300万平方公里。',
      cardinalPoints: {
        west: '西跨葱岭（今帕米尔高原一带）',
        northwest: '西北达巴尔喀什湖',
        north: '北接西伯利亚',
        northeast: '东北至黑龙江以北的外兴安岭和库页岛',
        east: '东临太平洋',
        southeast: '东南到台湾及其附属岛屿，包括钓鱼岛、赤尾屿等',
        south: '南至南海诸岛（曾母暗沙等岛礁）',
        southwest: '西南达喜马拉雅山脉',
      },
    },
    coreFeatures: [
      '设置军机处（雍正），君主集权达到顶峰；实行八股取士与文字狱禁锢思想；',
      '1684年设台湾府，隶属福建省；1885年台湾正式建省；',
      '雍正五年（1727年）设驻藏大臣，乾隆确立“金瓶掣签”制度管辖达赖与班禅转世；',
      '平定准噶尔及大小和卓叛乱，1762年设置“伊犁将军”，统辖新疆全境军政事务；',
      '实行闭关锁国政策，严格限制对外贸易，仅限广州“十三行”一口通商。',
    ],
    significance: '幅员辽阔，巩固了多民族国家的空前大一统，彻底奠定了现代中国疆域版图的基础。',
    color: '#8A5A2B',
    atlasImage: imgQing,
    markers: [
      { name: '北京（京师都城）', type: 'capital', direction: '都城', geoEntity: '北京顺天府', modernLocation: '北京市', note: '全国政治决策中枢与军机处所在地' },
      { name: '葱岭（西至）', type: 'frontier', direction: '西至', geoEntity: '帕米尔高原', modernLocation: '新疆西部与中亚交界', note: '西跨葱岭，设立卡伦哨所严密巡防' },
      { name: '巴尔喀什湖（西北达）', type: 'frontier', direction: '西北', geoEntity: '巴尔喀什湖北岸', modernLocation: '哈萨克斯坦东南部', note: '乾隆平定准噶尔部后西北实际驻防控制线' },
      { name: '西伯利亚（北接）', type: 'frontier', direction: '北至', geoEntity: '萨彦岭与贝加尔湖以南', modernLocation: '俄罗斯西伯利亚边境', note: '《恰克图条约》划定中俄中段边界' },
      { name: '外兴安岭与库页岛（东北至）', type: 'frontier', direction: '东北', geoEntity: '外兴安岭至库页岛（库叶）', modernLocation: '黑龙江以北及库页岛', note: '《尼布楚条约》明确划定为中国神圣领土' },
      { name: '太平洋（东临）', type: 'frontier', direction: '东至', geoEntity: '东海、黄海与太平洋海域', modernLocation: '中国东部沿海', note: '沿海设海防总兵严管海疆' },
      { name: '台湾府与钓鱼岛（东南到）', type: 'frontier', direction: '东南', geoEntity: '台湾府（台南/台北）', modernLocation: '台湾省及其附属岛屿', note: '1684年设府隶属福建，1885年正式建省' },
      { name: '南海诸岛（南至）', type: 'frontier', direction: '南至', geoEntity: '东沙、西沙、中沙、南沙诸岛', modernLocation: '中国南海海域至曾母暗沙', note: '中国历代水师巡航海疆之南端' },
      { name: '喜马拉雅山脉（西南达）', type: 'frontier', direction: '西南', geoEntity: '喜马拉雅山脉南麓', modernLocation: '西藏南部边境', note: '驻藏大臣驻守拉萨，反击廓尔喀入侵' },
    ],
  },
  {
    id: 'cn-tang',
    name: '唐朝极盛版图',
    era: '唐朝时期',
    periodTime: '618年—907年（唐高宗至玄宗开元盛世）',
    capital: '长安（今陕西西安）',
    category: 'domestic',
    formingEvent: '贞观之治与开元盛世，设立安西都护府与北庭都护府，击败东西突厥',
    officialTerritoryExtent: {
      fullOfficialText:
        '东至朝鲜半岛（设安东都护府）、东包日本海，西逾葱岭、达咸海（设安西与北庭都护府管辖西域），北抵贝加尔湖以北，南达南海诸岛。疆域远迈汉代，是当时世界上最为繁荣强盛的大帝国。',
      cardinalPoints: {
        east: '东至安东（朝鲜半岛北部与日本海）',
        west: '西逾葱岭、达咸海（设安西都护府与北庭都护府）',
        north: '北抵贝加尔湖以北（瀚海都督府）',
        south: '南达南海诸岛',
      },
    },
    coreFeatures: [
      '贞观之治（唐太宗）与开元盛世（唐玄宗），制度完备，经济高度繁荣；',
      '完善三省六部制与科举制，创立殿试与武举；',
      '设立安西都护府（唐太宗）与北庭都护府（武则天），统辖西域天山南北；',
      '唐太宗被尊为“天可汗”，实行开明的民族政策，文成公主入藏嫁给松赞干布；',
      '长安成为国际性大都会，鉴真东渡日本，玄奘西行天竺取经。',
    ],
    significance: '唐朝是中国封建社会的高峰，国力空前强大，奠定了开放包容的盛唐文明。',
    color: '#8C2E22',
    atlasImage: imgTang,
    markers: [
      { name: '长安（帝都）', type: 'capital', direction: '都城', geoEntity: '长安城', modernLocation: '陕西省西安市', note: '百万人口的世界级大都会与丝绸之路东方起点' },
      { name: '安西都护府（龟兹）', type: 'frontier', direction: '西至', geoEntity: '龟兹（今新疆库车）', modernLocation: '新疆库车市', note: '唐太宗设，管辖天山以南西域安西四镇' },
      { name: '北庭都护府（庭州）', type: 'frontier', direction: '西北', geoEntity: '庭州（今新疆吉木萨尔）', modernLocation: '新疆昌吉州', note: '武则天设，管辖天山以北阿尔泰山以南' },
      { name: '瀚海都督府（贝加尔湖）', type: 'frontier', direction: '北至', geoEntity: '贝加尔湖一带', modernLocation: '贝加尔湖以北', note: '唐朝北境羁縻府州管辖大漠以北' },
      { name: '安东都护府（辽东）', type: 'frontier', direction: '东至', geoEntity: '平壤/辽东', modernLocation: '辽宁辽阳/朝鲜半岛西北', note: '管辖辽东半岛与朝鲜半岛北部' },
    ],
  },
  {
    id: 'cn-yuan',
    name: '元朝大一统疆域',
    era: '元朝时期',
    periodTime: '1271年—1368年（忽必烈定国号至元顺帝）',
    capital: '大都（今北京）',
    category: 'domestic',
    formingEvent: '忽必烈定国号为元，1279年消灭南宋残部，完成全国大一统',
    officialTerritoryExtent: {
      fullOfficialText:
        '“北逾阴山，西极流沙，东尽辽左，南越海表”。东临太平洋，西抵中亚，北包西伯利亚贝加尔湖，南括南海。中央设宣政院掌管全国佛教与西藏军政事务，设立澎湖巡检司管辖台湾，是中国古代版图最大的朝代。',
      cardinalPoints: {
        east: '东尽辽东、临太平洋',
        west: '西极流沙（抵中亚伊犁河与额尔齐斯河）',
        north: '北逾阴山、直包贝加尔湖及西伯利亚',
        south: '南越海表、包南海诸岛',
        southwest: '设宣政院直辖西藏全境（西藏正式列入国家版图）',
        southeast: '设澎湖巡检司管辖澎湖和琉球（台湾）',
      },
    },
    coreFeatures: [
      '创立行省制度：中书省直辖“腹里”，全国分设十个行中书省，省制开端；',
      '中央设立“宣政院”，掌管全国佛教与西藏军政事务，西藏正式列入中国版图；',
      '设立“澎湖巡检司”，管辖澎湖和琉球（台湾），中央政府首次在台湾正式建制；',
      '开辟规模空前的海运与运河漕运，回族在长期民族交融中正式形成。',
    ],
    significance: '中国历史上版图最辽阔的朝代，奠定了近代省制和西藏、台湾归属中央的法理格局。',
    color: '#047857',
    atlasImage: imgYuan,
    markers: [
      { name: '大都（元朝都城）', type: 'capital', direction: '都城', geoEntity: '大都路', modernLocation: '北京市', note: '全国政治中心与中书省腹里' },
      { name: '宣政院辖地（西藏）', type: 'frontier', direction: '西南', geoEntity: '乌思藏等处宣慰司', modernLocation: '西藏自治区', note: '中央政府正式行使对西藏的主权管辖' },
      { name: '澎湖巡检司（台湾）', type: 'frontier', direction: '东南', geoEntity: '澎湖屿', modernLocation: '台湾省澎湖列岛', note: '中央政府首次在台湾地区正式建立行政管辖机构' },
      { name: '岭北行省（西伯利亚）', type: 'frontier', direction: '北至', geoEntity: '和林总管府', modernLocation: '蒙古高原及贝加尔湖以北', note: '横跨欧亚大草原与北冰洋边缘' },
      { name: '辽阳行省（辽东东北）', type: 'frontier', direction: '东北', geoEntity: '辽阳路', modernLocation: '中国东北至库页岛', note: '管辖黑龙江流域及外东北' },
    ],
  },
  {
    id: 'cn-ming',
    name: '明朝极盛疆域版图',
    era: '明朝时期',
    periodTime: '1368年—1644年（永乐极盛期）',
    capital: '北京（明成祖迁都）/ 南京（初都）',
    category: 'domestic',
    formingEvent: '朱元璋建立明朝，明成祖迁都北京并五次亲征漠北，设立奴儿干都司',
    officialTerritoryExtent: {
      fullOfficialText:
        '东临东海、黄海，西据嘉峪关、哈密，东北抵外兴安岭并设奴儿干都司，西南达云南、缅甸边缘，北筑九边重镇与万里长城。',
      cardinalPoints: {
        east: '东临黄海、东海、太平洋',
        west: '西据嘉峪关与哈密卫',
        north: '北依万里长城防御蒙古各部',
        northeast: '东北达外兴安岭（设奴儿干都司管辖黑龙江流域）',
        south: '南抵南海诸岛',
        southwest: '西南达云南、西藏边缘（设乌思藏都司）',
      },
    },
    coreFeatures: [
      '明太祖废除丞相制度与中书省，六部直接对皇帝负责；设立锦衣卫强化专制；',
      '明成祖迁都北京，“天子守国门”；五次亲征漠北，肃清边患；',
      '设立“奴儿干都司”，建立永宁寺碑，管辖黑龙江、乌苏里江流域及库页岛；',
      '郑和七下西洋（1405-1433），开创世界航海史壮举，增进中外友好往来；',
      '戚继光抗倭肃清东南沿海倭寇；修筑全长万余里的明长城。',
    ],
    significance: '强化了中央集权皇权专制，巩固了多民族国家疆域与东南海防。',
    color: '#B45309',
    atlasImage: imgMing,
    markers: [
      { name: '北京（京师都城）', type: 'capital', direction: '都城', geoEntity: '顺天府', modernLocation: '北京市', note: '明成祖迁都北京，确立天子守国门战略格局' },
      { name: '南京（留都）', type: 'capital', direction: '留都', geoEntity: '应天府', modernLocation: '江苏省南京市', note: '明太祖建国初都与江南经济核心' },
      { name: '奴儿干都司（黑龙江口）', type: 'frontier', direction: '东北', geoEntity: '特林（今俄罗斯特林）', modernLocation: '黑龙江入海口附近', note: '明朝在东北设立的最高军政管理机构，立永宁寺碑' },
      { name: '嘉峪关（明长城西端）', type: 'checkpoint', direction: '西至', geoEntity: '嘉峪关', modernLocation: '甘肃省嘉峪关市', note: '明代万里长城最西端关隘' },
      { name: '山海关（天下第一关）', type: 'checkpoint', direction: '东关', geoEntity: '山海关', modernLocation: '河北省秦皇岛市', note: '控扼东北与中原咽喉' },
    ],
  },
  {
    id: 'cn-qin',
    name: '秦朝疆域（中国首个大一统封建帝国）',
    era: '秦朝时期',
    periodTime: '公元前221年—公元前207年',
    capital: '咸阳（今陕西咸阳）',
    category: 'domestic',
    formingEvent: '秦王嬴政灭六国统一全国，创立皇帝制与郡县制',
    officialTerritoryExtent: {
      fullOfficialText:
        '东至东海，西到陇西，北至长城一带，南达南海。是中国历史上第一个统一的多民族中央集权封建国家。',
      cardinalPoints: {
        east: '东至东海',
        west: '西到陇西（今甘肃临洮一带）',
        north: '北至长城一带（西起临洮，东到辽东）',
        south: '南达南海（象郡、桂林郡、南海郡）',
      },
    },
    coreFeatures: [
      '创立皇帝制度与三公九卿制，开创中央集权专制；',
      '废分封、立郡县，全国分设36郡，由朝廷直辖；',
      '蒙恬北击匈奴，修筑西起临洮、东到辽东的万里长城；',
      '开凿灵渠，平定岭南，设桂林、南海、象郡；统一文字、货币、度量衡。',
    ],
    significance: '奠定了中国两千余年政治制度的基本框架，促成中华大一统思想根深蒂固。',
    color: '#8C2E22',
    atlasImage: imgQin,
    markers: [
      { name: '咸阳（帝都）', type: 'capital', direction: '都城', geoEntity: '咸阳宫', modernLocation: '陕西省咸阳市', note: '秦朝政治军事枢纽' },
      { name: '临洮（长城西端）', type: 'checkpoint', direction: '西至', geoEntity: '临洮县', modernLocation: '甘肃省定西市临洮县', note: '秦万里长城西起起点' },
      { name: '辽东（长城东端）', type: 'checkpoint', direction: '东至', geoEntity: '辽东郡', modernLocation: '辽宁省东部', note: '秦长城东抵辽东' },
      { name: '南海郡（广州）', type: 'frontier', direction: '南至', geoEntity: '番禺', modernLocation: '广东省广州市', note: '秦平定岭南百越后所设郡治' },
      { name: '灵渠（水系枢纽）', type: 'water', direction: '要塞', geoEntity: '灵渠', modernLocation: '广西兴安县', note: '沟通长江水系与珠江水系' },
    ],
  },
  {
    id: 'cn-xia-shang-zhou',
    name: '夏商西周疆域',
    era: '先秦先夏时期',
    periodTime: '约公元前2070年—公元前771年',
    capital: '阳城（夏）/ 殷（商）/ 镐京（西周）',
    category: 'domestic',
    formingEvent: '武王伐纣建立西周，推行分封制与宗法制',
    officialTerritoryExtent: {
      fullOfficialText:
        '东临大海，西起岐山陇右，北逾燕山，南抵淮河与长江中游。以黄河中下游中原地区为华夏文明核心区。',
      cardinalPoints: {
        east: '东临大海（齐鲁滨海之地）',
        west: '西起岐山陇西（周原王畿与秦宗邑）',
        north: '北逾燕山（燕国分封之地）',
        south: '南抵淮河与长江中游（汉水流域与百濮）',
      },
    },
    coreFeatures: [
      '夏朝建立标志早期国家产生，“家天下”世袭制取代“公天下”禅让制；',
      '商朝青铜铸造业高度繁荣（司母戊鼎），创造中国已知最早成熟汉字——甲骨文；',
      '西周实行分封制，“封建亲戚，以藩屏周”，推行宗法制与周礼。',
    ],
    significance: '奠定中华早期文明中原核心区与华夏认同之基石。',
    color: '#8A5A2B',
    atlasImage: imgXiaShangZhou,
    markers: [
      { name: '镐京（周都）', type: 'capital', direction: '都城', geoEntity: '镐京', modernLocation: '陕西省西安市西', note: '西周宗周王畿所在' },
      { name: '殷墟（商晚期都城）', type: 'capital', direction: '都城', geoEntity: '殷', modernLocation: '河南省安阳市', note: '商王盘庚迁殷之地，出土大量甲骨文与青铜器' },
      { name: '齐国（临淄）', type: 'frontier', direction: '东至', geoEntity: '营丘/临淄', modernLocation: '山东省淄博市', note: '封姜尚于齐，滨海东境重镇' },
      { name: '燕国（蓟城）', type: 'frontier', direction: '北至', geoEntity: '蓟城', modernLocation: '北京市房山区琉璃河', note: '召公奭封地，防御北方游牧族' },
    ],
  },
  {
    id: 'cn-prc',
    name: '中华人民共和国版图',
    era: '现代时期',
    periodTime: '1949年10月1日至今',
    capital: '北京',
    category: 'domestic',
    formingEvent: '开国大典宣告中央人民政府成立，实现国家独立与人民当家作主',
    officialTerritoryExtent: {
      fullOfficialText:
        '陆地面积约960万平方公里，海洋国土约300万平方公里。东至黑龙江与乌苏里江主航道中心线汇合处，西至帕米尔高原，北至黑龙江省漠河以北黑龙江主航道中心线，南至南沙群岛曾母暗沙。',
      cardinalPoints: {
        east: '东至黑龙江与乌苏里江主航道中心线交汇处（约东经135°）',
        west: '西至新疆乌恰县以西帕米尔高原（约东经73°）',
        north: '北至黑龙江省漠河以北黑龙江主航道中心线（约北纬53°）',
        south: '南至海南省南沙群岛曾母暗沙（约北纬4°）',
      },
    },
    coreFeatures: [
      '开国大典宣告中央人民政府成立，彻底结束半殖民地半封建社会屈辱历史；',
      '确立人民代表大会制度为根本政治制度，中国共产党领导的多党合作和政治协商制度；',
      '民族区域自治制度与“一国两制”（成功实现香港、澳门平稳回归祖国）；',
      '改革开放走中国特色社会主义道路，经济总量与综合国力稳居世界前列。',
    ],
    significance: '国家统一、主权独立、民族团结，拥有不可分割的神圣领土。',
    color: '#DC2626',
    atlasImage: imgChinaModern,
    markers: [
      { name: '北京（首都）', type: 'capital', direction: '都城', geoEntity: '北京市', modernLocation: '北京市', note: '全国政治、文化、国际交往与科技创新中心' },
      { name: '曾母暗沙（南至）', type: 'frontier', direction: '南至', geoEntity: '南沙群岛曾母暗沙', modernLocation: '海南省三沙市', note: '祖国领土的最南端，北纬3°58′' },
      { name: '黑瞎子岛（东至）', type: 'frontier', direction: '东至', geoEntity: '黑龙江与乌苏里江汇流处', modernLocation: '黑龙江省抚远市', note: '祖国领土的最东端，最早迎来朝阳' },
      { name: '帕米尔高原（西至）', type: 'frontier', direction: '西至', geoEntity: '帕米尔高原乌恰县', modernLocation: '新疆克孜勒苏柯尔克孜自治州', note: '祖国领土的最西端，东经73°40′' },
      { name: '漠河县黑龙江心（北至）', type: 'frontier', direction: '北至', geoEntity: '北极村主航道中心线', modernLocation: '黑龙江省大兴安岭地区漠河市', note: '祖国领土的最北端，北纬53°33′' },
    ],
  },
];

// 国外由重大历史事件形成的帝国版图
export const INTERNATIONAL_EMPIRE_MAPS: HistoricalMapEntry[] = [
  {
    id: 'world-roman',
    name: '罗马帝国全盛版图',
    era: '世界古代帝国',
    periodTime: '公元前27年—公元476年（图拉真皇帝极盛期）',
    capital: '罗马（古罗马帝国都城，今意大利首都罗马）',
    category: 'international',
    formingEvent: '屋大维首创“元首制”建立帝国，经长期对外扩张使地中海成为帝国内湖',
    officialTerritoryExtent: {
      fullOfficialText:
        '横跨欧洲、亚洲、非洲三大洲，地中海成为帝国的“内湖”（四周海岸线皆在帝国疆界之内）。西起大西洋（西班牙与不列颠），东达幼发拉底河上游，北跨莱茵河与多瑙河，南达北非撒哈拉沙漠。',
      continentsCrossed: '地跨欧洲、亚洲、非洲三大洲',
      scopeSummary: '西起大西洋（不列颠、西班牙），东抵幼发拉底河，北跨莱茵河与多瑙河，南达北非撒哈拉沙漠；地中海成为帝国内陆海域。',
    },
    coreFeatures: [
      '屋大维首创“元首制”，公元前27年罗马共和国演变为罗马帝国；',
      '2世纪图拉真在位时版图达到最大，地中海成为罗马帝国的内湖；',
      '罗马法体系完善：从《十二铜表法》到查士丁尼《罗马民法大全》，奠定近代欧洲大陆法系基础；',
      '修建遍及全境的高规格罗马大道，大型高架引水渠与圆形大剧场等建筑技术卓越；',
      '4世纪末帝国正式分裂为西罗马帝国与东罗马帝国（拜占庭帝国）。',
    ],
    significance: '古代西方规模最大的奴隶制大帝国，罗马法与古典文化奠定了近代西方文明基石。',
    color: '#8C2E22',
    atlasImage: imgRome,
    markers: [
      { name: '罗马城（帝国都城）', type: 'capital', direction: '都城', geoEntity: '罗马城', modernLocation: '意大利首都罗马', note: '帝国政治与元老院决策中枢，有“条条大路通罗马”之称' },
      { name: '不列颠行省（西北界）', type: 'frontier', direction: '西北', geoEntity: '哈德良长城', modernLocation: '英国英格兰与苏格兰交界处', note: '罗马帝国在不列颠尼亚行省北部的边境防御长城' },
      { name: '幼发拉底河（东界）', type: 'frontier', direction: '东至', geoEntity: '美索不达米亚幼发拉底河流域', modernLocation: '伊拉克与叙利亚境内', note: '抵御安息帝国的东部核心防线' },
      { name: '埃及亚历山大行省（南界）', type: 'frontier', direction: '南至', geoEntity: '尼罗河流域与亚历山大城', modernLocation: '埃及北部地中海沿岸', note: '帝国至关重要的富庶粮仓与海上商贸中枢' },
      { name: '地中海（帝国内湖）', type: 'water', direction: '内湖', geoEntity: '地中海', modernLocation: '欧洲、非洲与亚洲之间广阔海域', note: '四周皆被帝国行省环抱，成为帝国疆界之内的内陆水域' },
    ],
  },
  {
    id: 'world-alexander',
    name: '亚历山大帝国版图',
    era: '世界古代帝国',
    periodTime: '公元前334年—公元前323年',
    capital: '巴比伦（东征新都，今伊拉克境内）/ 佩拉（发祥地故都，今希腊境内）',
    category: 'international',
    formingEvent: '亚历山大大帝率军东征灭亡波斯帝国，建立地跨欧亚非三洲的大帝国',
    officialTerritoryExtent: {
      fullOfficialText:
        '地跨欧洲、亚洲、非洲三大洲的庞大军事帝国。西起希腊和马其顿，东到印度河流域，北抵中亚帕米尔高原边缘，南达埃及，定都巴比伦。',
      continentsCrossed: '地跨欧洲、亚洲、非洲三大洲',
      scopeSummary: '西起希腊和马其顿，东到印度河流域，北抵中亚，南达埃及。',
    },
    coreFeatures: [
      '公元前334年亚历山大率军东征，在伊苏斯战役中大败波斯军队；',
      '占领埃及并建立亚历山大港，随后攻入波斯腹地灭亡波斯帝国；',
      '建立横跨欧亚非三大洲的庞大帝国，定都巴比伦；',
      '大力推广希腊文化，促进了东西方经济文化大交汇，开启了“希腊化时代”。',
    ],
    significance: '人类历史上最早的地跨欧亚非三洲的庞大军事帝国之一，开启了波澜壮阔的希腊化时代。',
    color: '#8A5A2B',
    atlasImage: imgAlexander,
    markers: [
      { name: '巴比伦（帝国新都）', type: 'capital', direction: '都城', geoEntity: '美索不达米亚巴比伦城', modernLocation: '伊拉克巴格达以南', note: '亚历山大大帝东征指挥大本营与新定都城' },
      { name: '佩拉（发祥地故都）', type: 'frontier', direction: '西至', geoEntity: '佩拉古城', modernLocation: '希腊北部马其顿大区', note: '马其顿王国的起源发祥地与最初王都' },
      { name: '印度河流域（东界）', type: 'frontier', direction: '东至', geoEntity: '印度河中下游流域', modernLocation: '巴基斯坦与印度北部地区', note: '帝国远征军向东行军所达到的最东端边界' },
      { name: '亚历山大港（埃及南界）', type: 'frontier', direction: '南至', geoEntity: '埃及亚历山大港', modernLocation: '埃及地中海沿岸', note: '希腊化科学文化中心，建有世界著名的古代大灯塔与图书馆' },
    ],
  },
  {
    id: 'world-arab',
    name: '阿拉伯帝国极盛版图',
    era: '世界中世纪帝国',
    periodTime: '632年—1258年（阿拔斯王朝极盛期）',
    capital: '巴格达（阿拔斯王朝都城）/ 大马士革（倭马亚王朝都城）',
    category: 'international',
    formingEvent: '穆罕默德创立伊斯兰教，阿拉伯半岛统一后对外扩张形成横跨三洲的大帝国',
    officialTerritoryExtent: {
      fullOfficialText:
        '地跨亚洲、欧洲、非洲三大洲的大帝国。东起印度河流域与帕米尔高原，西临大西洋（伊比利亚半岛），南包阿拉伯海，北抵黑海、高加索山脉和咸海，定都巴格达。',
      continentsCrossed: '地跨亚洲、欧洲、非洲三大洲',
      scopeSummary: '东起印度河流域与帕米尔高原，西临大西洋（西班牙伊比利亚半岛），南包阿拉伯海，北抵黑海和咸海。',
    },
    coreFeatures: [
      '7世纪初穆罕默德在麦加创立伊斯兰教，在麦地那建立穆斯林公社；',
      '经过对外扩张，8世纪中期成为地跨亚欧非三大洲的庞大帝国（中国古代史称“大食”）；',
      '在巴格达设立“智慧宫”，翻译保存古希腊、罗马与东方经典著作，掀起阿拉伯百年翻译运动；',
      '沟通东西方文化交流：改造并传播阿拉伯数字，将中国造纸术、指南针、火药西传，传播医学名著《医学集成》《医典》。',
    ],
    significance: '充当了东西方文明交流的崇高桥梁，保存并光大了世界古代科学与哲学思想财富。',
    color: '#047857',
    atlasImage: imgArab,
    markers: [
      { name: '巴格达（帝国都城）', type: 'capital', direction: '都城', geoEntity: '巴格达城', modernLocation: '伊拉克首都巴格达', note: '阿拔斯王朝都城，设立智慧宫，为百年翻译运动学术中心' },
      { name: '麦加（宗教圣城）', type: 'capital', direction: '要塞', geoEntity: '麦加城', modernLocation: '沙特阿拉伯麦加', note: '伊斯兰教第一大圣地，克尔白古寺所在地' },
      { name: '科尔多瓦（欧洲西界）', type: 'frontier', direction: '西至', geoEntity: '安达卢西亚科尔多瓦古城', modernLocation: '西班牙南部', note: '后倭马亚王朝都城，为帝国在欧洲大西洋沿岸的重要学术与商业重镇' },
      { name: '印度河流域（东界）', type: 'frontier', direction: '东至', geoEntity: '印度河流域辛德地区', modernLocation: '巴基斯坦东南部', note: '帝国疆界东抵印度河流域与帕米尔高原边缘' },
    ],
  },
  {
    id: 'world-byzantine',
    name: '拜占庭帝国疆域版图',
    era: '世界中世纪帝国',
    periodTime: '395年—1453年（查士丁尼一世极盛期）',
    capital: '君士坦丁堡（今土耳其伊斯坦布尔）',
    category: 'international',
    formingEvent: '罗马帝国分裂为西罗马帝国与东罗马帝国，查士丁尼大帝对外征服重塑地中海霸权',
    officialTerritoryExtent: {
      fullOfficialText:
        '地跨欧洲、亚洲、非洲三大洲的千年帝国。囊括希腊、巴尔干半岛、小亚细亚半岛、叙利亚、巴勒斯坦、埃及以及北非和意大利南部地中海沿岸，定都君士坦丁堡。',
      continentsCrossed: '地跨欧洲、亚洲、非洲三大洲',
      scopeSummary: '囊括巴尔干半岛、小亚细亚半岛、叙利亚、巴勒斯坦、埃及及北非沿岸，掌控博斯普鲁斯海峡与黑海咽喉。',
    },
    coreFeatures: [
      '6世纪查士丁尼一世在位时，组织编纂《查士丁尼法典》，系统汇编为《罗马民法大全》，奠定近代欧洲民法基础；',
      '建造圣索菲亚大教堂，展现拜占庭圆顶穹顶与精美马赛克镶嵌艺术的极高成就；',
      '地处欧亚交界博斯普鲁斯海峡，牢牢掌控东西方黄金商道枢纽；',
      '1453年被奥斯曼帝国苏丹穆罕默德二世率军攻陷灭亡。',
    ],
    significance: '保存了大量古希腊罗马古典文化，对东欧斯拉夫文化及西欧文艺复兴产生了深远历史影响。',
    color: '#7C3AED',
    atlasImage: imgByzantine,
    markers: [
      { name: '君士坦丁堡（帝国都城）', type: 'capital', direction: '都城', geoEntity: '君士坦丁堡（古称拜占庭）', modernLocation: '土耳其伊斯坦布尔', note: '控扼黑海与地中海出海口海峡要冲，建有举世闻名的圣索菲亚大教堂' },
      { name: '小亚细亚（核心腹地）', type: 'frontier', direction: '东至', geoEntity: '安纳托利亚高原', modernLocation: '土耳其亚洲部分', note: '拜占庭帝国长期稳定的兵源基地与主要赋税粮饷来源' },
      { name: '拉文纳（意大利西督府）', type: 'frontier', direction: '西至', geoEntity: '拉文纳总督区', modernLocation: '意大利东北部', note: '查士丁尼收复西罗马故土后的总督常驻地' },
      { name: '埃及亚历山大（南部粮仓）', type: 'frontier', direction: '南至', geoEntity: '尼罗河三角洲与亚历山大城', modernLocation: '埃及北部', note: '帝国粮食储备基地与地中海东部商业贸易枢纽' },
    ],
  },
  {
    id: 'world-persian',
    name: '波斯帝国疆域版图',
    era: '世界古代帝国',
    periodTime: '公元前550年—公元前330年（大流士一世极盛期）',
    capital: '波斯波利斯（礼仪朝觐之都）/ 苏萨（日常行政军政中枢）',
    category: 'international',
    formingEvent: '居鲁士二世建立王朝，大流士一世进行全面改革，确立行省制与波斯御道',
    officialTerritoryExtent: {
      fullOfficialText:
        '人类历史上第一个地跨亚洲、非洲、欧洲三大洲的世界帝国。东起印度河流域，西至巴尔干半岛色雷斯和尼罗河流域，北达高加索，南抵波斯湾和印度洋，建有贯通各地的波斯御道。',
      continentsCrossed: '人类首个地跨亚洲、非洲、欧洲三大洲的世界帝国',
      scopeSummary: '东起印度河流域，西至巴尔干半岛与尼罗河流域，北达高加索，南抵波斯湾。',
    },
    coreFeatures: [
      '居鲁士二世建立阿契美尼德王朝，灭亡新巴比伦帝国；',
      '大流士一世在全国确立行省制与军区制，铸造全境流通的统一金币大流克；',
      '修建著名的“波斯御道”，由苏萨直达小亚细亚萨狄斯，全长达两千余公里；',
      '发动希波战争（著名战役包括马拉松战役、温泉关战役、萨拉米斯海战），后被亚历山大大帝灭亡。',
    ],
    significance: '首创行省制与帝国驿道网络，加速了亚非欧多民族与东西方文明的大交融。',
    color: '#D97706',
    atlasImage: imgPersian,
    markers: [
      { name: '波斯波利斯（典礼之都）', type: 'capital', direction: '都城', geoEntity: '波斯波利斯宫殿遗址', modernLocation: '伊朗设拉子东北', note: '大流士一世营建的万国来朝新年大典礼之都' },
      { name: '苏萨（行政都城）', type: 'capital', direction: '都城', geoEntity: '苏萨古城', modernLocation: '伊朗西南部胡齐斯坦省', note: '波斯帝国中央常设的军政日常管理中枢' },
      { name: '印度河流域（东界）', type: 'frontier', direction: '东至', geoEntity: '印度河流域', modernLocation: '巴基斯坦境内旁遮普地区', note: '波斯帝国最东端行省，物产丰饶，贡献大量金砂税款' },
      { name: '色雷斯（欧洲西界）', type: 'frontier', direction: '西至', geoEntity: '巴尔干半岛色雷斯', modernLocation: '希腊与保加利亚交界一带', note: '大流士一世率军远征欧洲所达到的巴尔干半岛北部疆界' },
      { name: '埃及孟菲斯（非洲南界）', type: 'frontier', direction: '南至', geoEntity: '尼罗河下游孟菲斯古城', modernLocation: '埃及开罗以南', note: '冈比西斯二世征服埃及全境后所设的重要行省中心' },
    ],
  },
  {
    id: 'world-west-roman',
    name: '西罗马帝国疆域与崩溃',
    era: '世界古代/中世纪早期',
    periodTime: '395年—476年（狄奥多西一世分裂至罗慕路斯退位）',
    capital: '拉文纳 / 米兰 / 罗马（意大利境内）',
    category: 'international',
    formingEvent: '395年罗马帝国正式分裂为东、西两部分，西罗马帝国定都米兰、拉文纳',
    officialTerritoryExtent: {
      fullOfficialText:
        '涵盖西欧与西北非广大区域。包括意大利本土、高卢（今法国、比利时及瑞士西部）、西班牙（伊比利亚半岛）、不列颠尼亚南部以及北非西部（今摩洛哥、阿尔及利亚与突尼斯沿海）。476年西罗马帝国灭亡，标志西欧奴隶社会结束与封建时代开启。',
      continentsCrossed: '地跨欧洲、非洲两大洲',
      scopeSummary: '涵盖意大利、高卢、西班牙、不列颠南部及北非沿岸，地中海西部区域。',
    },
    coreFeatures: [
      '395年罗马皇帝狄奥多西一世临终将帝国分给两个儿子，西罗马帝国正式独立；',
      '帝国晚期面临日耳曼人大迁徙与日耳曼诸部落（西哥特、汪达尔、法兰克等）的大规模内侵；',
      '410年西哥特首领阿拉里克攻陷罗马城掠劫三天，455年汪达尔人再次洗劫罗马城；',
      '476年日耳曼人雇佣军首领奥多亚克废黜西罗马末代皇帝罗慕路斯·奥古斯都，西罗马帝国彻底灭亡。',
    ],
    significance: '476年西罗马帝国灭亡是欧洲古代史与中世纪史的分界线，标志着西欧奴隶社会的终结和中世纪封建时代的开启。',
    color: '#991B1B',
    atlasImage: imgWestRoman,
    markers: [
      { name: '拉文纳（帝国末都）', type: 'capital', direction: '都城', geoEntity: '拉文纳要塞', modernLocation: '意大利东北部亚得里亚海沿岸', note: '西罗马帝国晚期凭借沼泽天险设立的防御都城' },
      { name: '罗马城（千年故都）', type: 'capital', direction: '故都', geoEntity: '罗马城', modernLocation: '意大利首都罗马', note: '帝国名义上的精神故都与元老院所在地，曾遭西哥特与汪达尔洗劫' },
      { name: '高卢行省（西欧核心）', type: 'frontier', direction: '北至', geoEntity: '高卢（卢格敦等）', modernLocation: '法国、比利时境内', note: '法兰克人与勃艮第人内迁定居并建立封建王国的区域' },
      { name: '伊斯帕尼亚（伊比利亚）', type: 'frontier', direction: '西至', geoEntity: '塔拉科西班牙', modernLocation: '西班牙与葡萄牙', note: '西哥特王国建立的主要根据地' },
      { name: '迦太基（北非要塞）', type: 'frontier', direction: '南至', geoEntity: '迦太基', modernLocation: '突尼斯首都突尼斯附近', note: '被汪达尔人攻占建立汪达尔-阿兰王国，切断西罗马粮食海上供给' },
    ],
  },
  {
    id: 'world-charlemagne',
    name: '查理曼帝国（查理帝国）版图',
    era: '世界中世纪帝国',
    periodTime: '768年—843年（查理大帝统治至凡尔登条约）',
    capital: '亚琛（帝国核心王宫，今德国北莱茵-威斯特法伦州亚琛）',
    category: 'international',
    formingEvent: '法兰克王国查理大帝四处征伐完成大一统，公元800年教皇利奥三世加冕其为“罗马人的皇帝”',
    officialTerritoryExtent: {
      fullOfficialText:
        '西欧中世纪版图最大的封建帝国。版图西起大西洋，东至易北河和多瑙河下游，北抵北海与波罗的海沿岸，南达意大利中部（比利牛斯山脉以南至罗马以北），几乎囊括了西欧除不列颠和伊比利亚南部以外的全部基督教领土。',
      continentsCrossed: '统治几乎整个西欧与中欧大陆',
      scopeSummary: '西起大西洋，东至易北河和多瑙河，北抵北海，南达意大利中部，涵盖今法、德、意主体领土。',
    },
    coreFeatures: [
      '查理大帝对外进行50多次战役，征服萨克森人、伦巴第人，控制西欧绝大部分领土；',
      '实行“采邑制”改革发展封建等级制度（“我的附庸的附庸不是我的附庸”）；',
      '推行“什一税”扶持教会，公元800年圣诞节罗马教皇利奥三世为查理加冕为“罗马人的皇帝”；',
      '大力兴办教会学校与文化，保护古典学术，开创了中世纪著名的“加洛林文艺复兴”；',
      '843年查理曼的三个孙子缔结《凡尔登条约》，帝国一分为三，奠定了德意志、法兰西、意大利三个近代欧洲国家的雏形。',
    ],
    significance: '西欧中世纪大一统封建大帝国的巅峰，《凡尔登条约》奠定了现代法兰西、德意志和意大利三国地理版图格局。',
    color: '#2563EB',
    atlasImage: imgCharlemagne,
    markers: [
      { name: '亚琛（帝国大王宫）', type: 'capital', direction: '都城', geoEntity: '亚琛宫殿与大教堂', modernLocation: '德国西部北威州亚琛市', note: '查理大帝长居与处理政务的核心宫廷，加洛林文艺复兴学术中心' },
      { name: '罗马城（教皇加冕地）', type: 'capital', direction: '圣城', geoEntity: '圣彼得大教堂（旧址）', modernLocation: '意大利罗马梵蒂冈', note: '公元800年教皇利奥三世为查理曼加冕为“罗马人的皇帝”' },
      { name: '西法兰克（大西洋西界）', type: 'frontier', direction: '西至', geoEntity: '塞纳河与卢瓦尔河流域', modernLocation: '法国大部地区', note: '秃头查理分得之地，后演进发展为法兰西王国' },
      { name: '东法兰克（易北河东界）', type: 'frontier', direction: '东至', geoEntity: '莱茵河以东至易北河', modernLocation: '德国大部地区', note: '日耳曼人路易分得之地，后演进发展为德意志王国/神圣罗马帝国' },
      { name: '中法兰克（南北狭长走廊）', type: 'frontier', direction: '中至', geoEntity: '洛林至北意大利', modernLocation: '荷兰、比利时、瑞士与意大利北部', note: '长子洛泰尔继承帝号与中狭长领地，后演进为意大利雏形' },
    ],
  },
  {
    id: 'world-ottoman',
    name: '奥斯曼帝国极盛版图',
    era: '世界中世纪/近代早期',
    periodTime: '1299年—1922年（16-17世纪苏莱曼大帝极盛期）',
    capital: '伊斯坦布尔（原拜占庭帝国都城君士坦丁堡）',
    category: 'international',
    formingEvent: '1453年攻陷君士坦丁堡灭亡拜占庭帝国，经苏莱曼一世扩张成为地跨欧亚非三洲的庞大帝国',
    officialTerritoryExtent: {
      fullOfficialText:
        '地跨欧洲、亚洲、非洲三大洲的军事封建大帝国。东临里海与波斯湾，西抵阿尔及利亚（直达直布罗陀海峡附近），北控巴尔干半岛、黑海北岸及匈牙利平原（兵临维也纳城下），南包红海、尼罗河流域及阿拉伯半岛。垄断欧亚陆路交通商道，直接促成了欧洲新航路的开辟。',
      continentsCrossed: '地跨欧洲、亚洲、非洲三大洲',
      scopeSummary: '东临里海和波斯湾，西达阿尔及利亚，北至黑海与匈牙利，南包红海和埃及，完全控制地中海与黑海要冲。',
    },
    coreFeatures: [
      '1453年奥斯曼苏丹穆罕默德二世攻破君士坦丁堡，灭亡延续千年的拜占庭帝国，改名伊斯坦布尔并迁都；',
      '16世纪苏莱曼一世（“苏莱曼大帝”）在位时期，国力达于极盛，颁布帝国法典，海军横行地中海；',
      '帝国牢牢控制了东西方陆路与地中海传统商路枢纽，对过往商旅征收沉重过境税；',
      '奥斯曼帝国的商路阻隔与高额关税，成为西欧国家迫切探索通往东方新航路（开辟新航路）的核心经济动因；',
      '一战中加入同盟国参战失败，1922年帝国解体，凯末尔领导土耳其革命建立现代土耳其共和国。',
    ],
    significance: '中世纪与近代地跨欧亚非三洲的伊斯兰大帝国，对拜占庭的灭亡与欧洲新航路的开辟具有决定性历史影响。',
    color: '#059669',
    atlasImage: imgOttoman,
    markers: [
      { name: '伊斯坦布尔（帝国都城）', type: 'capital', direction: '都城', geoEntity: '君士坦丁堡 / 伊斯坦布尔', modernLocation: '土耳其伊斯坦布尔', note: '控扼黑海与地中海海峡黄金要冲，托普卡帕宫与苏莱曼尼耶清真寺所在地' },
      { name: '维也纳前线（欧洲北界）', type: 'frontier', direction: '北至', geoEntity: '奥地利维也纳城下', modernLocation: '奥地利首都维也纳', note: '1529年与1683年两次围攻维也纳，为帝国向欧洲腹地扩张的极限' },
      { name: '美索不达米亚（亚洲东界）', type: 'frontier', direction: '东至', geoEntity: '巴格达与巴士拉', modernLocation: '伊拉克境内及波斯湾北端', note: '夺取两河流域平原，控制波斯湾印度洋商路' },
      { name: '埃及开罗与亚历山大（非洲南界）', type: 'frontier', direction: '南至', geoEntity: '开罗与苏伊士海峡', modernLocation: '埃及全境及红海沿岸', note: '征服马穆鲁克王朝，垄断红海至印度洋海运路线' },
      { name: '阿尔及尔（大西洋西界）', type: 'frontier', direction: '西至', geoEntity: '阿尔及尔要塞', modernLocation: '阿尔及利亚北部沿海', note: '帝国在西地中海的重要海防省份与舰队基地' },
    ],
  },
];
