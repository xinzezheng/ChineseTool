import { Article } from '../types';

export const GRADE8_VOL2_ARTICLES: Article[] = [
  // 1. 《桃花源记》陶渊明
  {
    id: 'g8-v2-01',
    title: '桃花源记',
    author: '陶渊明',
    dynasty: '东晋',
    grade: 'grade8',
    volume: 'vol2',
    genre: '叙事名篇',
    intro: '东晋诗人陶渊明的传世散文名篇。作者虚构了一个宁静祥和、没有赋税战乱、人人自得其乐的“世外桃源”，寄托了对美好大同社会的向往，与当时黑暗战乱的现实形成鲜明对比。',
    paragraphs: [
      '晋太元中，武陵人捕鱼为业。缘溪行，忘路之远近。忽逢桃花林，夹岸数百步，中无杂树，芳草鲜美，落英缤纷。渔人甚异之，复前行，欲穷其林。',
      '林尽水源，便得一山，山有小口，仿佛若有光。便舍船，从口入。初极狭，才通人。复行数十步，豁然开朗。土地平旷，屋舍俨然，有良田、美池、桑竹之属。阡陌交通，鸡犬相闻。其中往来种作，男女衣着，悉如外人。黄发垂髫，并怡然自乐。',
      '见渔人，乃大惊，问所从来。具答之。便要还家，设酒杀鸡作食。村中闻有此人，咸来问讯。自云先世避秦时乱，率妻子邑人来此绝境，不复出焉，遂与外人间隔。问今是何世，乃不知有汉，无论魏晋。此人一一为具言所闻，皆叹惋。余人各复延至其家，皆出酒食。停数日，辞去。此中人语云：“不足为外人道也。”',
      '既出，得其船，便扶向路，处处志之。及郡下，诣太守，说如此。太守即遣人随其往，寻向所志，遂迷，不复得路。南阳刘子骥，高尚士也，闻之，欣然规往。未果，寻病终。后遂无问津者。'
    ],
    sentencePairs: [
      {
        id: 'thy-1',
        original: '晋太元中，武陵人捕鱼为业。缘溪行，忘路之远近。忽逢桃花林，夹岸数百步，中无杂树，芳草鲜美，落英缤纷。',
        translation: '晋朝太元年间，武陵有个人以打鱼为生。有一天他顺着溪水划船，忘记了路程的远近。忽然遇到一片桃花林，紧靠两岸生长数百步，中间没有其他杂树，芬芳的花草鲜嫩美丽，飘落的花瓣繁多杂乱。',
        annotations: [
          { keyword: '鲜美', category: 'gujin', explanation: '古义：鲜艳美丽；今义：食物味道好。' }
        ]
      },
      {
        id: 'thy-2',
        original: '渔人甚异之，复前行，欲穷其林。',
        translation: '渔人对此感到十分惊异，又继续往前划，想要走到这片林子的尽头。',
        annotations: [
          { keyword: '异', category: 'cileiHuoyong', explanation: '形容词的意动用法，对……感到惊异。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '代词，代指所见到的桃花林景象。' }
        ]
      },
      {
        id: 'thy-3',
        original: '土地平旷，屋舍俨然，有良田、美池、桑竹之属。阡陌交通，鸡犬相闻。',
        translation: '这里土地平坦开阔，房屋整整齐齐，有肥沃的田地、美丽的池塘和桑树竹林之类。田间小路交错相通，村落间鸡鸣狗叫之声处处可以听到。',
        annotations: [
          { keyword: '舍', category: 'yiciDuoyi', explanation: '屋舍，名词，房屋。' },
          { keyword: '交通', category: 'gujin', explanation: '古义：交错相通；今义：运输和邮电事业总称。' }
        ]
      },
      {
        id: 'thy-4',
        original: '便要还家，设酒杀鸡作食。村中闻有此人，咸来问讯。',
        translation: '就邀请渔人回到自己家里，摆酒杀鸡做饭来款待他。村里人听说来了这么一个人，都赶来打听消息。',
        annotations: [
          { keyword: '要', category: 'tongjia', explanation: '同“邀”，邀请。' },
          { keyword: '闻', category: 'yiciDuoyi', explanation: '听说。' }
        ]
      },
      {
        id: 'thy-5',
        original: '自云先世避秦时乱，率妻子邑人来此绝境，不复出焉，遂与外人间隔。',
        translation: '他们自己说祖先为了躲避秦时的战乱，率领妻子儿女和乡邻来到这个与世隔绝的地方，不再从这里出去，于是就跟外面的人断绝了往来。',
        annotations: [
          { keyword: '妻子', category: 'gujin', explanation: '古义：妻子和儿女；今义：男子的配偶。' },
          { keyword: '绝境', category: 'gujin', explanation: '古义：与世隔绝的地方；今义：没有出路的境地。' },
          { keyword: '不复', category: 'gudingJiegou', explanation: '固定结构，不再。' }
        ]
      },
      {
        id: 'thy-6',
        original: '问今是何世，乃不知有汉，无论魏晋。',
        translation: '他们问现在是什么朝代，竟然不知道有过汉朝，更不必说魏朝和晋朝了。',
        annotations: [
          { keyword: '无论', category: 'gujin', explanation: '古义：不要说，更不必说；今义：表条件的连词。' }
        ]
      },
      {
        id: 'thy-7',
        original: '此中人语云：“不足为外人道也。”',
        translation: '村里的人嘱咐他说：“这里的情况不值得对外面的人说啊。”',
        annotations: [
          { keyword: '不足', category: 'gujin', explanation: '古义：不值得；今义：不充足。' }
        ]
      },
      {
        id: 'thy-8',
        original: '便扶向路，处处志之。及郡下，诣太守，说如此。寻向所志，遂迷，不复得路。',
        translation: '便顺着原路回去，处处都做了记号。到了郡城，去拜见太守，报告了这些情况。寻找先前所做的记号，终于迷失了方向，再也找不到通往桃源的路了。',
        annotations: [
          { keyword: '志', category: 'yiciDuoyi', explanation: '动词，做标记 / 名词，记号。' },
          { keyword: '寻', category: 'yiciDuoyi', explanation: '寻找 / 随即、不久。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'thy-tj-1', char: '要', originalChar: '邀', meaning: '邀请', sentence: '便要还家' },
        { id: 'thy-tj-2', char: '具', originalChar: '俱', meaning: '详细地', sentence: '具答之' }
      ],
      gujin: [
        { id: 'thy-gj-1', word: '鲜美', ancientMeaning: '鲜艳美丽', modernMeaning: '食物味道好', sentence: '芳草鲜美' },
        { id: 'thy-gj-2', word: '交通', ancientMeaning: '交错相通', modernMeaning: '各种运输和邮电事业的总称', sentence: '阡陌交通' },
        { id: 'thy-gj-3', word: '妻子', ancientMeaning: '妻子和儿女', modernMeaning: '男子的配偶', sentence: '率妻子邑人来此绝境' },
        { id: 'thy-gj-4', word: '绝境', ancientMeaning: '与世隔绝的地方', modernMeaning: '没有出路的境地', sentence: '率妻子邑人来此绝境' },
        { id: 'thy-gj-5', word: '无论', ancientMeaning: '不要说，更不必说', modernMeaning: '连词，表条件关系', sentence: '无论魏晋' },
        { id: 'thy-gj-6', word: '不足', ancientMeaning: '不值得', modernMeaning: '不充足', sentence: '不足为外人道也' }
      ],
      yiciDuoyi: [
        {
          id: 'thy-yc-1',
          word: '舍',
          meanings: [
            { meaning: '舍弃', sentence: '便舍船', isCurrentArticle: true },
            { meaning: '房屋', sentence: '屋舍俨然', isCurrentArticle: true }
          ]
        },
        {
          id: 'thy-yc-2',
          word: '寻',
          meanings: [
            { meaning: '寻找', sentence: '寻向所志', isCurrentArticle: true },
            { meaning: '随即，不久', sentence: '寻病终', isCurrentArticle: true }
          ]
        },
        {
          id: 'thy-yc-3',
          word: '志',
          meanings: [
            { meaning: '动词，做标记', sentence: '处处志之', isCurrentArticle: true },
            { meaning: '名词，做的标记', sentence: '寻向所志', isCurrentArticle: true }
          ]
        },
        {
          id: 'thy-yc-4',
          word: '闻',
          meanings: [
            { meaning: '听见', sentence: '鸡犬相闻', isCurrentArticle: true },
            { meaning: '听说', sentence: '闻有此人', isCurrentArticle: true }
          ]
        },
        {
          id: 'thy-yc-5',
          word: '出',
          meanings: [
            { meaning: '出去', sentence: '不复出焉', isCurrentArticle: true },
            { meaning: '拿出', sentence: '皆出酒食', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'thy-ch-1', word: '异', type: '形容词意动用法', usageMeaning: '对……感到惊异', sentence: '渔人甚异之' }
      ],
      wenyanXuci: [
        {
          id: 'thy-xc-1',
          word: '之',
          functions: [
            { role: '助词', meaning: '的', sentence: '忘路之远近' },
            { role: '代词', meaning: '代所见景象', sentence: '渔人甚异之' },
            { role: '音节助词', meaning: '无实义', sentence: '处处志之' }
          ]
        },
        {
          id: 'thy-xc-2',
          word: '乃',
          functions: [
            { role: '副词', meaning: '于是，就 / 竟然', sentence: '乃大惊 / 乃不知有汉' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'thy-ts-1',
          type: '省略句',
          subType: '主语省略',
          sentence: '（村中人）见渔人，乃大惊 / （渔人）具答之',
          translation: '村中人看见了渔人，感到非常吃惊；渔人详细地回答了他们',
          analysis: '承前省略了主语“村中人”与“渔人”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'thy-gd-1',
          structure: '不复',
          sentence: '不复出焉',
          meaning: '不再。'
        }
      ],
      shengciZhuyin: [
        { id: 'thy-zy-1', word: '晋太元中', pinyin: 'jìn' },
        { id: 'thy-zy-2', word: '缘溪行', pinyin: 'yuán' },
        { id: 'thy-zy-3', word: '落英缤纷', pinyin: 'bīn' },
        { id: 'thy-zy-4', word: '豁然开朗', pinyin: 'huò' },
        { id: 'thy-zy-5', word: '俨然', pinyin: 'yǎn' },
        { id: 'thy-zy-6', word: '阡陌交通', pinyin: 'qiān mò' },
        { id: 'thy-zy-7', word: '黄发垂髫', pinyin: 'tiáo' },
        { id: 'thy-zy-8', word: '便要还家', pinyin: 'yāo', note: '通“邀”' },
        { id: 'thy-zy-9', word: '间隔', pinyin: 'jiàn' },
        { id: 'thy-zy-10', word: '语云', pinyin: 'yù' },
        { id: 'thy-zy-11', word: '诣太守', pinyin: 'yì' },
        { id: 'thy-zy-12', word: '刘子骥', pinyin: 'jì' },
        { id: 'thy-zy-13', word: '无问津者', pinyin: 'jīn' }
      ]
    }
  },

  // 2. 《小石潭记》柳宗元
  {
    id: 'g8-v2-02',
    title: '小石潭记',
    author: '柳宗元',
    dynasty: '唐代',
    grade: 'grade8',
    volume: 'vol2',
    genre: '山水游记',
    intro: '唐代文学家柳宗元“永州八记”中的名篇。作者借发现小石潭的欣喜与潭中游鱼空灵剔透的生机，反衬自身被贬远荒的孤寂与凄凉，“以乐衬悲”，情景高度交融。',
    paragraphs: [
      '从小丘西行百二十步，隔篁竹，闻水声，如鸣珮环，心乐之。伐竹取道，下见小潭，水尤清冽。全石以为底，近岸，卷石底以出，为坻，为屿，为嵁，为岩。青树翠蔓，蒙络摇缀，参差披拂。',
      '潭中鱼可百许头，皆若空游无所依，日光下澈，影布石上。佁然不动，俶尔远逝，往来翕忽，似与游者相乐。',
      '潭西南而望，斗折蛇行，明灭可见。其岸势犬牙差互，不可知其源。',
      '坐潭上，四面竹树环合，寂寥无人，凄神寒骨，悄怆幽邃。以其境过清，不可久居，乃记之而去。',
      '同游者：吴武陵，龚古，余弟宗玄。隶而从者，崔氏二小生，曰恕己，曰奉壹。'
    ],
    sentencePairs: [
      {
        id: 'xst-1',
        original: '从小丘西行百二十步，隔篁竹，闻水声，如鸣珮环，心乐之。',
        translation: '从小土丘向西走一百二十步，隔着竹林，听见流水的声音，好像玉珮和玉环相互碰撞撞击发出的清脆声响，心里为之高兴。',
        annotations: [
          { keyword: '西', category: 'cileiHuoyong', explanation: '名词作状语，向西。' },
          { keyword: '乐', category: 'cileiHuoyong', explanation: '意动用法，以……为乐。' }
        ]
      },
      {
        id: 'xst-2',
        original: '全石以为底，近岸，卷石底以出，为坻，为屿，为嵁，为岩。',
        translation: '潭以整块石头作为潭底，靠近岸边，石底向上弯卷露出水面，形成了水中高地、小岛、不平的岩石和岩峰。',
        annotations: [
          { keyword: '以为', category: 'gujin', explanation: '古义：以之为，把……作为；今义：认为。' },
          { keyword: '全石以为底', category: 'teshuJushi', explanation: '倒装句，宾语前置，正常语序为“以全石为底”。' }
        ]
      },
      {
        id: 'xst-3',
        original: '潭中鱼可百许头，皆若空游无所依，日光下澈，影布石上。',
        translation: '潭中的鱼大约有一百来条，都好像在空中游动没有依托一样，阳光向下直照到潭底，鱼的影子映在水底的石头上。',
        annotations: [
          { keyword: '可', category: 'yiciDuoyi', explanation: '大约。' },
          { keyword: '许', category: 'gujin', explanation: '古义：附在整数词后表示约数；今义：或许、应允。' },
          { keyword: '空', category: 'cileiHuoyong', explanation: '名词作状语，在空中。' },
          { keyword: '澈', category: 'tongjia', explanation: '同“彻”，穿过，透。' }
        ]
      },
      {
        id: 'xst-4',
        original: '潭西南而望，斗折蛇行，明灭可见。其岸势犬牙差互，不可知其源。',
        translation: '向潭的西南方向望去，小溪像北斗星那样曲折，像蛇那样蜿蜒爬行，一段看得见，一段看不清。溪岸的形状像狗的牙齿那样参差不齐，无法知道它的源头在哪里。',
        annotations: [
          { keyword: '斗 / 蛇', category: 'cileiHuoyong', explanation: '名词作状语，像北斗星那样 / 像蛇爬行那样。' },
          { keyword: '犬牙', category: 'cileiHuoyong', explanation: '名词作状语，像狗的牙齿那样。' }
        ]
      },
      {
        id: 'xst-5',
        original: '坐潭上，四面竹树环合，寂寥无人，凄神寒骨，悄怆幽邃。以其境过清，不可久居，乃记之而去。',
        translation: '坐在小潭边，四面竹树环绕合抱，寂静冷落没有别人，使人感到神情凄凉、寒气透骨，幽静深远弥漫着忧伤。因为这里的环境过于凄清，不能长久停留，便记下这里的情景离开了。',
        annotations: [
          { keyword: '凄/寒', category: 'cileiHuoyong', explanation: '形容词使动用法，使……凄凉 / 使……寒冷。' },
          { keyword: '去', category: 'gujin', explanation: '古义：离开；今义：到某地去。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'xst-tj-1', char: '澈', originalChar: '彻', meaning: '穿过，透', sentence: '日光下澈' },
        { id: 'xst-tj-2', char: '见', originalChar: '现', meaning: '出现', sentence: '下见小潭' }
      ],
      gujin: [
        { id: 'xst-gj-1', word: '以为', ancientMeaning: '“以之为”，把……当作', modernMeaning: '认为', sentence: '全石以为底' },
        { id: 'xst-gj-2', word: '去', ancientMeaning: '离开', modernMeaning: '到某地去', sentence: '乃记之而去' },
        { id: 'xst-gj-3', word: '许', ancientMeaning: '附在整数词后表示约数', modernMeaning: '或许、应允', sentence: '潭中鱼可百许头' }
      ],
      yiciDuoyi: [
        {
          id: 'xst-yc-1',
          word: '可',
          meanings: [
            { meaning: '大约', sentence: '潭中鱼可百许头', isCurrentArticle: true },
            { meaning: '可以', sentence: '不可久居', isCurrentArticle: true }
          ]
        },
        {
          id: 'xst-yc-2',
          word: '从',
          meanings: [
            { meaning: '由，自', sentence: '从小丘西行', isCurrentArticle: true },
            { meaning: '跟随', sentence: '隶而从者', isCurrentArticle: true }
          ]
        },
        {
          id: 'xst-yc-3',
          word: '清',
          meanings: [
            { meaning: '清澈', sentence: '水尤清冽', isCurrentArticle: true },
            { meaning: '凄清', sentence: '以其境过清', isCurrentArticle: true }
          ]
        },
        {
          id: 'xst-yc-4',
          word: '以',
          meanings: [
            { meaning: '把', sentence: '全石以为底', isCurrentArticle: true },
            { meaning: '因为', sentence: '以其境过清', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'xst-ch-1', word: '下', type: '名词作状语', usageMeaning: '向下', sentence: '日光下澈' },
        { id: 'xst-ch-2', word: '西', type: '名词作状语', usageMeaning: '向西', sentence: '从小丘西行' },
        { id: 'xst-ch-3', word: '空', type: '名词作状语', usageMeaning: '在空中', sentence: '皆若空游无所依' },
        { id: 'xst-ch-4', word: '斗 / 蛇', type: '名词作状语', usageMeaning: '像北斗星那样 / 像蛇那样', sentence: '斗折蛇行' },
        { id: 'xst-ch-5', word: '犬牙', type: '名词作状语', usageMeaning: '像狗的牙齿那样', sentence: '其岸势犬牙差互' },
        { id: 'xst-ch-6', word: '凄 / 寒', type: '形容词使动用法', usageMeaning: '使……凄凉 / 使……寒冷', sentence: '凄神寒骨' }
      ],
      wenyanXuci: [
        {
          id: 'xst-xc-1',
          word: '以',
          functions: [
            { role: '介词', meaning: '把 / 因为', sentence: '全石以为底 / 以其境过清' }
          ]
        },
        {
          id: 'xst-xc-2',
          word: '其',
          functions: [
            { role: '代词', meaning: '那 / 这', sentence: '其岸势犬牙差互 / 以其境过清' }
          ]
        },
        {
          id: 'xst-xc-3',
          word: '之',
          functions: [
            { role: '代词', meaning: '代小石潭 / 代水声', sentence: '乃记之而去 / 心乐之' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'xst-ts-1',
          type: '倒装句',
          subType: '宾语前置与状语后置',
          sentence: '全石以为底 / 卷石底以出',
          translation: '把整块石头作为潭底；石底翻卷露出水面',
          analysis: '“全石以为底”正常语序为“以全石为底”。'
        },
        {
          id: 'xst-ts-2',
          type: '省略句',
          subType: '主语省略',
          sentence: '（潭）全石以为底 / （鱼）皆若空游无所依',
          translation: '小石潭以整块石头为底；鱼儿都好像在空中游动',
          analysis: '承前省略了主语。'
        }
      ],
      gudingJiegou: [
        {
          id: 'xst-gd-1',
          structure: '本文无固定结构',
          sentence: '—',
          meaning: '本课无典型文言固定句式。'
        }
      ],
      shengciZhuyin: [
        { id: 'xst-zy-1', word: '篁竹', pinyin: 'huáng' },
        { id: 'xst-zy-2', word: '珮环', pinyin: 'pèi' },
        { id: 'xst-zy-3', word: '心乐之', pinyin: 'lè' },
        { id: 'xst-zy-4', word: '为坻', pinyin: 'chí' },
        { id: 'xst-zy-5', word: '为屿', pinyin: 'yǔ' },
        { id: 'xst-zy-6', word: '为嵁', pinyin: 'kān' },
        { id: 'xst-zy-7', word: '摇缀', pinyin: 'zhuì' },
        { id: 'xst-zy-8', word: '参差', pinyin: 'cēn cī' },
        { id: 'xst-zy-9', word: '佁然', pinyin: 'yǐ' },
        { id: 'xst-zy-10', word: '俶尔', pinyin: 'chù' },
        { id: 'xst-zy-11', word: '翕忽', pinyin: 'xī' },
        { id: 'xst-zy-12', word: '斗折', pinyin: 'dǒu zhé' },
        { id: 'xst-zy-13', word: '悄怆幽邃', pinyin: 'qiǎo chuàng suì' },
        { id: 'xst-zy-14', word: '龚古', pinyin: 'gōng' },
        { id: 'xst-zy-15', word: '日光下澈', pinyin: 'chè', note: '通“彻”' }
      ]
    }
  },

  // 3. 《核舟记》魏学洢
  {
    id: 'g8-v2-03',
    title: '核舟记',
    author: '魏学洢',
    dynasty: '明代',
    grade: 'grade8',
    volume: 'vol2',
    genre: '叙事名篇',
    intro: '明末散文名篇。记述了明代微雕艺人王叔远在一枚仅寸许的桃核上雕刻“苏轼泛舟赤壁”微型核舟的绝妙技艺，细致入微地表现了我国古代民间艺人巧夺天工的高超技艺。',
    paragraphs: [
      '明有奇巧人曰王叔远，能以径寸之木，为宫室、器皿、人物，以至鸟兽、木石，罔不因势象形，各具情态。尝贻余核舟一，盖大苏泛赤壁云。',
      '舟首尾长约八分有奇，高可二黍许。中轩敞者为舱，箬篷覆之。旁开小窗，左右各四，共八扇。启窗而观，雕栏相望焉。闭之，则右刻“山高月小，水落石出”，左刻“清风徐来，水波不兴”，石青糁之。',
      '船头坐三人，中峨冠而多髯者为东坡，佛印居右，鲁直居左。苏、黄共阅一手卷。东坡右手执卷端，左手抚鲁直背。鲁直左手执卷末，右手指卷，如有所语。东坡现右足，鲁直现左足，各微侧，其两膝相比者，各隐卷底衣褶中。佛印绝类弥勒，袒胸露乳，矫首昂视，神情与苏、黄不属。卧右膝，诎右臂支船，而竖其左膝，左臂挂念珠倚之——珠可历历数也。',
      '舟尾横卧一楫。楫左右各一人。居右者椎髻仰面，左手倚一衡木，右手攀右趾，若啸呼状。居左者右手执蒲葵扇，左手抚炉，炉上有壶，其人视端容寂，若听茶声然。',
      '通计一舟，为人五；为窗八；为箬篷，为楫，为炉，为壶，为手卷，为念珠各一；对联、题名并篆文，为字共三十有四；而计其长，曾不盈寸。盖简桃核修狭者为之。嘻，技亦灵怪矣哉！'
    ],
    sentencePairs: [
      {
        id: 'hz-1',
        original: '明有奇巧人曰王叔远，能以径寸之木，为宫室、器皿、人物……尝贻余核舟一，盖大苏泛赤壁云。',
        translation: '明代有一个手艺奇妙精巧的人叫王叔远，能用直径一寸的木头，雕刻成宫室、器皿、人物……他曾经赠送给我一只用桃核雕成的小船，刻的原是苏东坡游览赤壁的情景。',
        annotations: [
          { keyword: '奇', category: 'yiciDuoyi', explanation: '奇妙。' },
          { keyword: '为', category: 'yiciDuoyi', explanation: '做，文中指雕刻。' }
        ]
      },
      {
        id: 'hz-2',
        original: '舟首尾长约八分有奇，高可二黍许。中轩敞者为舱，箬篷覆之。',
        translation: '小船从头到尾长约八分多，高约两粒黍子左右。中间高起敞亮的地方是船舱，用箬竹叶做成的船篷覆盖着它。',
        annotations: [
          { keyword: '有', category: 'tongjia', explanation: '同“又”，用来连接整数和零数。' },
          { keyword: '可', category: 'gujin', explanation: '古义：大约；今义：可以。' },
          { keyword: '箬篷', category: 'cileiHuoyong', explanation: '名词作状语，用箬篷。' }
        ]
      },
      {
        id: 'hz-3',
        original: '卧右膝，诎右臂支船，而竖其左膝，左臂挂念珠倚之——珠可历历数也。',
        translation: '放平右膝，弯曲着右臂支撑在船板上，而竖起他的左膝，左臂上挂着一串念珠靠在左膝上——念珠可以清清楚楚地数出来。',
        annotations: [
          { keyword: '诎', category: 'tongjia', explanation: '同“屈”，弯曲。' },
          { keyword: '可', category: 'yiciDuoyi', explanation: '可以。' }
        ]
      },
      {
        id: 'hz-4',
        original: '居右者椎髻仰面，左手倚一衡木，右手攀右趾，若啸呼状。',
        translation: '靠右边的人梳着椎形发髻仰着面，左手倚着一根横木，右手扳着右脚趾，好像在大声呼叫的样子。',
        annotations: [
          { keyword: '椎', category: 'cileiHuoyong', explanation: '名词作动词，梳着椎形发髻。' },
          { keyword: '衡', category: 'tongjia', explanation: '同“横”，横着。' }
        ]
      },
      {
        id: 'hz-5',
        original: '而计其长，曾不盈寸。盖简桃核修狭者为之。嘻，技亦灵怪矣哉！',
        translation: '可是计算它的长度，还不满一寸。原来是挑选长而窄的桃核雕刻而成的。嘻，技艺也真神妙奇怪啊！',
        annotations: [
          { keyword: '曾', category: 'gujin', explanation: '古义：尚，还；今义：曾经。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'hz-tj-1', char: '诎', originalChar: '屈', meaning: '弯曲', sentence: '诎右臂支船' },
        { id: 'hz-tj-2', char: '衡', originalChar: '横', meaning: '横着', sentence: '左手倚一衡木' },
        { id: 'hz-tj-3', char: '有', originalChar: '又', meaning: '用来连接整数和零数', sentence: '舟首尾长约八分有奇' },
        { id: 'hz-tj-4', char: '甫', originalChar: '父', meaning: '男子美称，附于字后', sentence: '虞山王毅叔远甫刻' }
      ],
      gujin: [
        { id: 'hz-gj-1', word: '可', ancientMeaning: '大约', modernMeaning: '表示许可、可能', sentence: '高可二黍许' },
        { id: 'hz-gj-2', word: '曾', ancientMeaning: '尚，还', modernMeaning: '曾经', sentence: '而计其长曾不盈寸' }
      ],
      yiciDuoyi: [
        {
          id: 'hz-yc-1',
          word: '奇',
          meanings: [
            { meaning: '奇妙', sentence: '明有奇巧人曰王叔远', isCurrentArticle: true },
            { meaning: '零数', sentence: '舟首尾长约八分有奇', isCurrentArticle: true }
          ]
        },
        {
          id: 'hz-yc-2',
          word: '为',
          meanings: [
            { meaning: '做，文中指雕刻', sentence: '为宫室、器皿、人物', isCurrentArticle: true },
            { meaning: '是', sentence: '中轩敞者为舱', isCurrentArticle: true }
          ]
        },
        {
          id: 'hz-yc-3',
          word: '可',
          meanings: [
            { meaning: '大约', sentence: '高可二黍许', isCurrentArticle: true },
            { meaning: '可以', sentence: '珠可历历数也', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'hz-ch-1', word: '箬篷', type: '名词作状语', usageMeaning: '用箬篷', sentence: '箬篷覆之' },
        { id: 'hz-ch-2', word: '石青', type: '名词作状语', usageMeaning: '用石青', sentence: '石青糁之' },
        { id: 'hz-ch-3', word: '椎', type: '名词作动词', usageMeaning: '梳着椎形发髻', sentence: '椎髻仰面' }
      ],
      wenyanXuci: [
        {
          id: 'hz-xc-1',
          word: '之',
          functions: [
            { role: '助词', meaning: '的', sentence: '能以径寸之木' },
            { role: '代词', meaning: '代船舱 / 代窗户', sentence: '箬篷覆之 / 闭之' }
          ]
        },
        {
          id: 'hz-xc-2',
          word: '而',
          functions: [
            { role: '连词', meaning: '表并列', sentence: '中峨冠而多髯者为东坡' },
            { role: '连词', meaning: '表转折', sentence: '而计其长曾不盈寸' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'hz-ts-1',
          type: '倒装句',
          subType: '状语与定语后置',
          sentence: '中轩敞者为舱，箬篷覆之 / 其两膝相比者',
          translation: '用箬篷覆盖着它；他们互相靠近的两膝',
          analysis: '“箬篷覆之”即“以箬篷覆之”；“其两膝相比者”为后置定语。'
        },
        {
          id: 'hz-ts-2',
          type: '省略句',
          subType: '主语省略',
          sentence: '（佛印）卧右膝，诎右臂支船 / （舟）为人五',
          translation: '佛印放平右膝；小舟上刻了五个人',
          analysis: '省略了相应的主语。'
        }
      ],
      gudingJiegou: [
        {
          id: 'hz-gd-1',
          structure: '本文无固定结构',
          sentence: '—',
          meaning: '本课无典型固定文言句式。'
        }
      ],
      shengciZhuyin: [
        { id: 'hz-zy-1', word: '魏学洢', pinyin: 'yī' },
        { id: 'hz-zy-2', word: '罔不', pinyin: 'wǎng' },
        { id: 'hz-zy-3', word: '贻余', pinyin: 'yí' },
        { id: 'hz-zy-4', word: '箬篷', pinyin: 'ruò péng' },
        { id: 'hz-zy-5', word: '糁之', pinyin: 'sǎn' },
        { id: 'hz-zy-6', word: '髯', pinyin: 'rán' },
        { id: 'hz-zy-7', word: '衣褶', pinyin: 'zhě' },
        { id: 'hz-zy-8', word: '袒', pinyin: 'tǎn' },
        { id: 'hz-zy-9', word: '黍', pinyin: 'shǔ' },
        { id: 'hz-zy-10', word: '壬戌', pinyin: 'rén xū' },
        { id: 'hz-zy-11', word: '篆章', pinyin: 'zhuàn' },
        { id: 'hz-zy-12', word: '椎髻', pinyin: 'chuí jì' },
        { id: 'hz-zy-13', word: '诎右臂', pinyin: 'qū', note: '通“屈”' },
        { id: 'hz-zy-14', word: '衡木', pinyin: 'héng', note: '通“横”' },
        { id: 'hz-zy-15', word: '甫', pinyin: 'fǔ', note: '通“父”' }
      ]
    }
  },

  // 4. 《庄子》二则（《北冥有鱼》《庄子与惠子游于濠梁之上》）
  {
    id: 'g8-v2-04',
    title: '庄子二则（北冥有鱼、庄子与惠子游于濠梁之上）',
    author: '庄子',
    dynasty: '战国',
    grade: 'grade8',
    volume: 'vol2',
    genre: '诸子散文',
    intro: '战国时期道家学派代表人物庄周的名篇。《北冥有鱼》以天马行空的浪漫神话想象塑造大鹏展翅九万里的雄奇图景；《庄子与惠子游于濠梁之上》则以两人经典的机锋论辩，生动展现了庄子崇尚自然、物我交融的艺术审美心境。',
    paragraphs: [
      '【北冥有鱼】北冥有鱼，其名为鲲。鲲之大，不知其几千里也；化而为鸟，其名为鹏。鹏之背，不知其几千里也；怒而飞，其翼若垂天之云。是鸟也，海运则将徙于南冥。南冥者，天池也。《齐谐》者，志怪者也。《谐》之言曰：“鹏之徙于南冥也，水击三千里，抟扶摇而上者九万里，去以六月息者也。”野马也，尘埃也，生物之以息相吹也。天之苍苍，其正色邪？其远而无所至极邪？其视下也，亦若是则已矣。',
      '【庄子与惠子游于濠梁之上】庄子与惠子游于濠梁之上。庄子曰：“鲦鱼出游从容，是鱼之乐也。”惠子曰：“子非鱼，安知鱼之乐？”庄子曰：“子非我，安知我不知鱼之乐？”惠子曰：“我非子，固不知子矣；子固非鱼也，子之不知鱼之乐，全矣！”庄子曰：“请循其本。子曰‘汝安知鱼乐’云者，既已知吾知之而问我，我知之濠上也。”'
    ],
    sentencePairs: [
      {
        id: 'zz-1',
        original: '北冥有鱼，其名为鲲。鲲之大，不知其几千里也；化而为鸟，其名为鹏。',
        translation: '北海有一条鱼，它的名字叫作鲲。鲲的体积巨大，不知道有几千里；它变化成一只大鸟，名字叫作鹏。',
        annotations: [
          { keyword: '冥', category: 'tongjia', explanation: '同“溟”，海。' }
        ]
      },
      {
        id: 'zz-2',
        original: '怒而飞，其翼若垂天之云。是鸟也，海运则将徙于南冥。南冥者，天池也。',
        translation: '大鹏奋起而飞，它的翅膀像悬挂在天边的云彩。这只鸟，大风吹动海水的时候就要迁徙到南海去了。南海，是天然形成的大水池。',
        annotations: [
          { keyword: '海运', category: 'gujin', explanation: '古义：海水运动，大浪翻滚；今义：海洋运输。' },
          { keyword: '天池', category: 'gujin', explanation: '古义：天然形成的水池；今义：高山湖泊名。' },
          { keyword: '南冥者，天池也', category: 'teshuJushi', explanation: '判断句，“……者，……也”表判断。' }
        ]
      },
      {
        id: 'zz-3',
        original: '《谐》之言曰：“鹏之徙于南冥也，水击三千里，抟扶摇而上者九万里，去以六月息者也。”',
        translation: '《齐谐》里记载说：“大鹏迁徙到南海的时候，翅膀击打水面激起三千里的浪花，乘着旋风盘旋飞至九万里的高空，凭借着六月的大风离开。”',
        annotations: [
          { keyword: '志', category: 'cileiHuoyong', explanation: '名词作动词，记载。' },
          { keyword: '去以六月息者也', category: 'teshuJushi', explanation: '倒装句，状语后置，正常语序为“以六月息去者也”。' }
        ]
      },
      {
        id: 'zz-4',
        original: '庄子曰：“鲦鱼出游从容，是鱼之乐也。”惠子曰：“子非鱼，安知鱼之乐？”',
        translation: '庄子说：“鲦鱼在水里游得多么悠闲自在，这就是鱼儿的快乐啊。”惠子说：“你不是鱼，怎么知道鱼的快乐呢？”',
        annotations: [
          { keyword: '是', category: 'gujin', explanation: '古义：这；今义：判断词。' },
          { keyword: '安', category: 'gujin', explanation: '古义：怎么，哪里；今义：安全。' }
        ]
      },
      {
        id: 'zz-5',
        original: '庄子曰：“请循其本。子曰‘汝安知鱼乐’云者，既已知吾知之而问我，我知之濠上也。”',
        translation: '庄子说：“请回到我们最初的话题上。你说‘你在哪里知道鱼的快乐’等等，既然已经知道我知道鱼快乐才来问我，我是在濠水的桥上知道的啊。”',
        annotations: [
          { keyword: '全', category: 'gujin', explanation: '古义：追溯；今义：全部。' },
          { keyword: '我知之濠上也', category: 'teshuJushi', explanation: '省略句，省略介词“于”，即“我知之（于）濠上也”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'zz-tj-1', char: '冥', originalChar: '溟', meaning: '海', sentence: '北冥有鱼' },
        { id: 'zz-tj-2', char: '邪', originalChar: '耶', meaning: '语气词，呢、吗', sentence: '其正色邪' }
      ],
      gujin: [
        { id: 'zz-gj-1', word: '天池', ancientMeaning: '天然形成的水池', modernMeaning: '高山湖泊名', sentence: '南冥者，天池也' },
        { id: 'zz-gj-2', word: '海运', ancientMeaning: '海水运动', modernMeaning: '海洋上的运输', sentence: '海运则将徙于南冥' },
        { id: 'zz-gj-3', word: '是', ancientMeaning: '这', modernMeaning: '判断词“是”', sentence: '是鱼之乐也' },
        { id: 'zz-gj-4', word: '安', ancientMeaning: '怎么', modernMeaning: '安全、安定', sentence: '子非鱼，安知鱼之乐' },
        { id: 'zz-gj-5', word: '全', ancientMeaning: '追溯，完备', modernMeaning: '全部', sentence: '子之不知鱼之乐，全矣' }
      ],
      yiciDuoyi: [
        {
          id: 'zz-yc-1',
          word: '之',
          meanings: [
            { meaning: '助词，的', sentence: '鹏之背 / 濠梁之上', isCurrentArticle: true },
            { meaning: '代词，代鱼的快乐', sentence: '既已知吾知之而问我', isCurrentArticle: true }
          ]
        },
        {
          id: 'zz-yc-2',
          word: '其',
          meanings: [
            { meaning: '代词，它的', sentence: '其名为鲲', isCurrentArticle: true },
            { meaning: '副词，表推测，大概', sentence: '其正色邪', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'zz-ch-1', word: '水', type: '名词作状语', usageMeaning: '在水面上', sentence: '水击三千里' },
        { id: 'zz-ch-2', word: '志', type: '名词作动词', usageMeaning: '记载', sentence: '《齐谐》者，志怪者也' }
      ],
      wenyanXuci: [
        {
          id: 'zz-xc-1',
          word: '而',
          functions: [
            { role: '连词', meaning: '表修饰', sentence: '怒而飞' },
            { role: '连词', meaning: '表转折', sentence: '既已知吾知之而问我' }
          ]
        },
        {
          id: 'zz-xc-2',
          word: '于',
          functions: [
            { role: '介词', meaning: '在', sentence: '游于濠梁之上' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'zz-ts-1',
          type: '判断句',
          subType: '……者，……也',
          sentence: '南冥者，天池也',
          translation: '南海，是天然形成的大水池',
          analysis: '典型的道家哲学判断句式。'
        },
        {
          id: 'zz-ts-2',
          type: '倒装句',
          subType: '状语后置',
          sentence: '去以六月息者也 / 庄子与惠子游于濠梁之上',
          translation: '凭借六月的大风离开；庄子与惠子在濠梁的桥上游玩',
          analysis: '状语后置，正常语序分别为“以六月息去者也”和“于濠梁之上游”。'
        },
        {
          id: 'zz-ts-3',
          type: '省略句',
          subType: '主语及介词省略',
          sentence: '（鹏）水击三千里 / 我知之（于）濠上也',
          translation: '大鹏击水三千里；我在濠桥上知道的',
          analysis: '省略主语“鹏”与介词“于”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'zz-gd-1',
          structure: '本文无固定结构',
          sentence: '—',
          meaning: '本课无固定句式结构。'
        }
      ],
      shengciZhuyin: [
        { id: 'zz-zy-1', word: '北冥', pinyin: 'míng', note: '通“溟”' },
        { id: 'zz-zy-2', word: '鲲鹏', pinyin: 'kūn' },
        { id: 'zz-zy-3', word: '齐谐', pinyin: 'xié' },
        { id: 'zz-zy-4', word: '抟扶摇', pinyin: 'tuán' },
        { id: 'zz-zy-5', word: '徙', pinyin: 'xǐ' },
        { id: 'zz-zy-6', word: '尘埃', pinyin: 'āi' },
        { id: 'zz-zy-7', word: '正色邪', pinyin: 'yé', note: '通“耶”' },
        { id: 'zz-zy-8', word: '濠梁', pinyin: 'háo' },
        { id: 'zz-zy-9', word: '鲦鱼', pinyin: 'tiáo' },
        { id: 'zz-zy-10', word: '循其本', pinyin: 'xún' },
        { id: 'zz-zy-11', word: '汝', pinyin: 'rǔ' }
      ]
    }
  },

  // 5. 《礼记》二则（《虽有嘉肴》《大道之行也》）
  {
    id: 'g8-v2-05',
    title: '礼记二则（虽有嘉肴、大道之行也）',
    author: '戴圣编纂',
    dynasty: '西汉',
    grade: 'grade8',
    volume: 'vol2',
    genre: '诸子散文',
    intro: '儒家经典《礼记》中的两篇名作。《虽有嘉肴》阐发“教学相长”的教育规律；《大道之行也》则勾勒了儒家天下为公、选贤与能、讲信修睦的“大同社会”崇高政治理想。',
    paragraphs: [
      '【虽有嘉肴】虽有嘉肴，弗食，不知其旨也；虽有至道，弗学，不知其善也。是故学然后知不足，教然后知困。知不足，然后能自反也；知困，然后能自强也。故曰：教学相长也。《兑命》曰“学学半”，其此之谓乎！',
      '【大道之行也】大道之行也，天下为公。选贤与能，讲信修睦。故人不独亲其亲，不独子其子，使老有所终，壮有所用，幼有所长，矜、寡、孤、独、废疾者皆有所养，男有分，女有归。货恶其弃于地也，不必藏于己；力恶其不出于身也，不必为己。是故谋闭而不兴，盗窃乱贼而不作，故外户而不闭。是谓大同。'
    ],
    sentencePairs: [
      {
        id: 'lj-1',
        original: '虽有嘉肴，弗食，不知其旨也；虽有至道，弗学，不知其善也。',
        translation: '即使有美味佳肴，如果不吃，就不知道它的味道甘美；即使有最好的道理，如果不学，就不知道它的好处。',
        annotations: [
          { keyword: '虽', category: 'gujin', explanation: '古义：即使；今义：虽然。' },
          { keyword: '旨', category: 'cileiHuoyong', explanation: '名词作形容词，味美。' },
          { keyword: '至', category: 'gujin', explanation: '古义：最好的；今义：到。' }
        ]
      },
      {
        id: 'lj-2',
        original: '是故学然后知不足，教然后知困。知不足，然后能自反也；知困，然后能自强也。故曰：教学相长也。',
        translation: '因此学习之后才知道自己的欠缺，教学之后才知道自己的困惑。知道了欠缺，然后才能自我反思；知道了困惑，然后才能自我勉励。所以说：教与学是互相促进的。',
        annotations: [
          { keyword: '困', category: 'gujin', explanation: '古义：困惑；今义：困难。' }
        ]
      },
      {
        id: 'lj-3',
        original: '《兑命》曰“学学半”，其此之谓乎！',
        translation: '《兑命》说“教人是学习的一半”，大概说的就是这个道理吧！',
        annotations: [
          { keyword: '兑', category: 'tongjia', explanation: '同“说”，商相傅说。' },
          { keyword: '其……乎', category: 'gudingJiegou', explanation: '固定结构，表推测，可译为“大概……吧”。' },
          { keyword: '其此之谓乎', category: 'teshuJushi', explanation: '倒装句，宾语前置，正常语序为“其谓此乎”。' }
        ]
      },
      {
        id: 'lj-4',
        original: '大道之行也，天下为公。选贤与能，讲信修睦。',
        translation: '在大道施行的时候，天下是公有的。推选贤能的人，讲求诚信，崇尚和睦。',
        annotations: [
          { keyword: '与', category: 'tongjia', explanation: '同“举”，推举。' }
        ]
      },
      {
        id: 'lj-5',
        original: '故人不独亲其亲，不独子其子，使老有所终，壮有所用，幼有所长，矜、寡、孤、独、废疾者皆有所养，男有分，女有归。',
        translation: '因此人们不单奉养自己的父母，不单抚育自己的子女，使老年人有终老的归宿，壮年人能发挥作用，幼童能健康成长，使老而无妻、老而无夫、幼而无父、老而无子以及残疾的人都能得到供养，男子有职务，女子有归宿。',
        annotations: [
          { keyword: '亲/子', category: 'cileiHuoyong', explanation: '动词，以……为亲 / 以……为子。' },
          { keyword: '矜', category: 'tongjia', explanation: '同“鳏”，老而无妻。' },
          { keyword: '独', category: 'gujin', explanation: '古义：老而无子的人；今义：独自。' },
          { keyword: '分', category: 'gujin', explanation: '古义：职业、职务；今义：分开。' }
        ]
      },
      {
        id: 'lj-6',
        original: '是故谋闭而不兴，盗窃乱贼而不作，故外户而不闭。是谓大同。',
        translation: '因此奸邪之谋闭塞而不会发生，盗窃造反害人的事情不会兴起，所以路不拾遗，夜不闭户。这就叫做大同社会。',
        annotations: [
          { keyword: '是谓', category: 'gudingJiegou', explanation: '固定结构，可译为“这就叫做”。' },
          { keyword: '是谓大同', category: 'teshuJushi', explanation: '判断句。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'lj-tj-1', char: '兑', originalChar: '说', meaning: '商朝名相傅说', sentence: '《兑命》曰' },
        { id: 'lj-tj-2', char: '学', originalChar: '敩', meaning: '教导', sentence: '学学半' },
        { id: 'lj-tj-3', char: '与', originalChar: '举', meaning: '推举', sentence: '选贤与能' },
        { id: 'lj-tj-4', char: '矜', originalChar: '鳏', meaning: '老而无妻的人', sentence: '矜、寡、孤、独' }
      ],
      gujin: [
        { id: 'lj-gj-1', word: '虽', ancientMeaning: '即使', modernMeaning: '虽然', sentence: '虽有嘉肴' },
        { id: 'lj-gj-2', word: '至', ancientMeaning: '最好的', modernMeaning: '到', sentence: '虽有至道' },
        { id: 'lj-gj-3', word: '困', ancientMeaning: '困惑', modernMeaning: '困难', sentence: '教然后知困' },
        { id: 'lj-gj-4', word: '独', ancientMeaning: '老而无子的人', modernMeaning: '独自', sentence: '矜、寡、孤、独' },
        { id: 'lj-gj-5', word: '分', ancientMeaning: '职业、职分', modernMeaning: '分开', sentence: '男有分' }
      ],
      yiciDuoyi: [
        {
          id: 'lj-yc-1',
          word: '亲',
          meanings: [
            { meaning: '动词，以……为亲', sentence: '故人不独亲其亲（前一个亲）', isCurrentArticle: true },
            { meaning: '名词，父母亲人', sentence: '故人不独亲其亲（后一个亲）', isCurrentArticle: true }
          ]
        },
        {
          id: 'lj-yc-2',
          word: '子',
          meanings: [
            { meaning: '动词，以……为子', sentence: '不独子其子（前一个子）', isCurrentArticle: true },
            { meaning: '名词，子女', sentence: '不独子其子（后一个子）', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'lj-ch-1', word: '旨', type: '名词作形容词', usageMeaning: '味美', sentence: '不知其旨也' },
        { id: 'lj-ch-2', word: '亲', type: '名词作动词', usageMeaning: '以……为亲', sentence: '故人不独亲其亲' },
        { id: 'lj-ch-3', word: '子', type: '名词作动词', usageMeaning: '以……为子', sentence: '不独子其子' }
      ],
      wenyanXuci: [
        {
          id: 'lj-xc-1',
          word: '之',
          functions: [
            { role: '助词', meaning: '取消句子独立性', sentence: '大道之行也' },
            { role: '助词', meaning: '宾语前置标志', sentence: '其此之谓乎' }
          ]
        },
        {
          id: 'lj-xc-2',
          word: '其',
          functions: [
            { role: '代词', meaning: '它的', sentence: '不知其旨也' },
            { role: '副词', meaning: '大概，表推测', sentence: '其此之谓乎' }
          ]
        },
        {
          id: 'lj-xc-3',
          word: '而',
          functions: [
            { role: '连词', meaning: '表承接', sentence: '学然后知不足 / 谋闭而不兴' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'lj-ts-1',
          type: '倒装句',
          subType: '宾语前置',
          sentence: '其此之谓乎？',
          translation: '大概说的就是这个道理吧！',
          analysis: '宾语前置，“此之谓”正常语序为“谓此”。'
        },
        {
          id: 'lj-ts-2',
          type: '判断句',
          subType: '意念判断',
          sentence: '是谓大同',
          translation: '这就叫做大同社会',
          analysis: '通过语意表示断定。'
        },
        {
          id: 'lj-ts-3',
          type: '省略句',
          subType: '主语省略',
          sentence: '（人）弗食，不知其旨也 / （人）虽有至道，弗学，不知其善也',
          translation: '人如果不吃，就不知道它的味美；人虽然有最好的道理，如果不学，就不知道它的好处',
          analysis: '省略了泛指的主语“人”。'
        }
      ],
      gudingJiegou: [
        {
          id: 'lj-gd-1',
          structure: '其……乎',
          sentence: '其此之谓乎？',
          meaning: '固定结构，表推测，可译为“大概……吧”。'
        },
        {
          id: 'lj-gd-2',
          structure: '是谓',
          sentence: '是谓大同',
          meaning: '可译为“这就叫做”。'
        }
      ],
      shengciZhuyin: [
        { id: 'lj-zy-1', word: '嘉肴', pinyin: 'yáo' },
        { id: 'lj-zy-2', word: '弗食', pinyin: 'fú' },
        { id: 'lj-zy-3', word: '旨', pinyin: 'zhǐ' },
        { id: 'lj-zy-4', word: '自强', pinyin: 'qiǎng' },
        { id: 'lj-zy-5', word: '教学相长', pinyin: 'zhǎng' },
        { id: 'lj-zy-6', word: '兑命', pinyin: 'yuè', note: '通“说”' },
        { id: 'lj-zy-7', word: '学学半', pinyin: 'xiào', note: '通“教”' },
        { id: 'lj-zy-8', word: '长善救失', pinyin: 'zhǎng' },
        { id: 'lj-zy-9', word: '选贤与能', pinyin: 'jǔ', note: '通“举”' },
        { id: 'lj-zy-10', word: '讲信修睦', pinyin: 'mù' },
        { id: 'lj-zy-11', word: '矜', pinyin: 'guān', note: '通“鳏”' },
        { id: 'lj-zy-12', word: '货恶其弃于地也', pinyin: 'wù' },
        { id: 'lj-zy-13', word: '幼有所长', pinyin: 'zhǎng' },
        { id: 'lj-zy-14', word: '男有分', pinyin: 'fèn' },
        { id: 'lj-zy-15', word: '谋闭而不兴', pinyin: 'xīng' }
      ]
    }
  },

  // 6. 《马说》韩愈
  {
    id: 'g8-v2-06',
    title: '马说',
    author: '韩愈',
    dynasty: '唐代',
    grade: 'grade8',
    volume: 'vol2',
    genre: '抒怀言志',
    intro: '唐代文学家韩愈的著名杂文。文章借伯乐相马的典故，以千里马的不遇托物言志，讽刺统治者有眼不识英才、摧残人才的愚妄，抒发了古代怀才不遇的知识分子强烈的愤懑与不平。',
    paragraphs: [
      '世有伯乐，然后有千里马。千里马常有，而伯乐不常有。故虽有名马，祗辱于奴隶人之手，骈死于槽枥之间，不以千里称也。',
      '马之千里者，一食或尽粟一石。食马者不知其能千里而食也。是马也，虽有千里之能，食不饱，力不足，才美不外见，且欲与常马等不可得，安求其能千里也？',
      '策之不以其道，食之不能尽其材，鸣之而不能通其意，执策而临之，曰：“天下无马！”呜呼！其真无马邪？其真不知马也！'
    ],
    sentencePairs: [
      {
        id: 'ms-1',
        original: '世有伯乐，然后有千里马。千里马常有，而伯乐不常有。',
        translation: '世上有了伯乐，然后才会有千里马。千里马经常有，可是伯乐却不经常有。',
        annotations: [
          { keyword: '而', category: 'wenyanXuci', explanation: '转折连词，可是。' }
        ]
      },
      {
        id: 'ms-2',
        original: '故虽有名马，祗辱于奴隶人之手，骈死于槽枥之间，不以千里称也。',
        translation: '所以即使有珍贵的名马，也只能在仆役的手里受屈辱，和普通的马一同死在马厩里，不用千里马的称号称呼它。',
        annotations: [
          { keyword: '祗', category: 'gujin', explanation: '古义：只，仅；今义：恭敬。' },
          { keyword: '之', category: 'wenyanXuci', explanation: '助词，的。' }
        ]
      },
      {
        id: 'ms-3',
        original: '马之千里者，一食或尽粟一石。食马者不知其能千里而食也。',
        translation: '日行千里的马，一顿有时能吃尽一石粮食。喂马的人不懂得要按照它日行千里的能力来喂养它。',
        annotations: [
          { keyword: '马之千里者', category: 'teshuJushi', explanation: '倒装句，定语后置，正常语序为“千里之马”。' },
          { keyword: '或', category: 'gujin', explanation: '古义：有时；今义：或者。' },
          { keyword: '食', category: 'tongjia', explanation: '同“饲”，喂。' },
          { keyword: '千里', category: 'cileiHuoyong', explanation: '名词作动词，日行千里。' }
        ]
      },
      {
        id: 'ms-4',
        original: '是马也，虽有千里之能，食不饱，力不足，才美不外见，且欲与常马等不可得，安求其能千里也？',
        translation: '这样的马，即使有日行千里的才能，吃不饱，力气不足，它的才能和美好素质就不能显现出来，想要跟普通的马一样尚且办不到，怎么能要求它日行千里呢？',
        annotations: [
          { keyword: '是', category: 'gujin', explanation: '古义：这；今义：判断词。' },
          { keyword: '见', category: 'tongjia', explanation: '同“现”，表现，显现。' },
          { keyword: '安', category: 'gujin', explanation: '古义：怎么；今义：安全。' }
        ]
      },
      {
        id: 'ms-5',
        original: '策之不以其道，食之不能尽其材，鸣之而不能通其意，执策而临之，曰：“天下无马！”呜呼！其真无马邪？其真不知马也！',
        translation: '用鞭子驱赶它不按照正确的方法，喂养它不能竭尽它的才能，它叫鸣却不能通晓它的意思，拿着鞭子面对着它，说：“天下没有千里马！”唉！难道真的没有千里马吗？大概是他们真的不懂得识别千里马啊！',
        annotations: [
          { keyword: '策', category: 'gujin', explanation: '古义：用马鞭驱赶；今义：计策、策略。' },
          { keyword: '道', category: 'gujin', explanation: '古义：正确的方法；今义：道路。' },
          { keyword: '材', category: 'tongjia', explanation: '同“才”，才能。' },
          { keyword: '尽', category: 'cileiHuoyong', explanation: '形容词使动用法，使……尽。' },
          { keyword: '邪', category: 'tongjia', explanation: '同“耶”，表示疑问，相当于“吗”。' },
          { keyword: '策之不以其道', category: 'teshuJushi', explanation: '倒装句，状语后置，正常语序为“不以其道策之”。' }
        ]
      }
    ],
    knowledge: {
      tongjia: [
        { id: 'ms-tj-0', char: '祗', originalChar: '只', meaning: '只、仅', sentence: '祗辱于奴隶人之手' },
        { id: 'ms-tj-1', char: '食', originalChar: '饲', meaning: '喂', sentence: '食马者不知其能千里而食也' },
        { id: 'ms-tj-2', char: '见', originalChar: '现', meaning: '表现，显现', sentence: '才美不外见' },
        { id: 'ms-tj-3', char: '材', originalChar: '才', meaning: '才能', sentence: '不能尽其材' },
        { id: 'ms-tj-4', char: '邪', originalChar: '耶', meaning: '表示疑问，相当于“吗”', sentence: '其真无马邪' }
      ],
      gujin: [
        { id: 'ms-gj-1', word: '祗', ancientMeaning: '只，仅', modernMeaning: '恭敬', sentence: '祗辱于奴隶人之手' },
        { id: 'ms-gj-2', word: '或', ancientMeaning: '有时', modernMeaning: '或者', sentence: '一食或尽粟一石' },
        { id: 'ms-gj-3', word: '是', ancientMeaning: '这', modernMeaning: '判断词“是”', sentence: '是马也' },
        { id: 'ms-gj-4', word: '安', ancientMeaning: '怎么', modernMeaning: '安全', sentence: '安求其能千里也' },
        { id: 'ms-gj-5', word: '策', ancientMeaning: '用马鞭驱赶', modernMeaning: '计策、策略', sentence: '策之不以其道' },
        { id: 'ms-gj-6', word: '道', ancientMeaning: '正确的方法', modernMeaning: '道路', sentence: '策之不以其道' }
      ],
      yiciDuoyi: [
        {
          id: 'ms-yc-1',
          word: '食',
          meanings: [
            { meaning: '吃', sentence: '食不饱', isCurrentArticle: true },
            { meaning: '同“饲”，喂', sentence: '食马者', isCurrentArticle: true }
          ]
        },
        {
          id: 'ms-yc-2',
          word: '能',
          meanings: [
            { meaning: '能力', sentence: '虽有千里之能', isCurrentArticle: true },
            { meaning: '能够', sentence: '安求其能千里也', isCurrentArticle: true }
          ]
        },
        {
          id: 'ms-yc-3',
          word: '策',
          meanings: [
            { meaning: '用马鞭驱赶', sentence: '策之不以其道', isCurrentArticle: true },
            { meaning: '马鞭', sentence: '执策而临之', isCurrentArticle: true }
          ]
        },
        {
          id: 'ms-yc-4',
          word: '其',
          meanings: [
            { meaning: '表反问，难道', sentence: '其真无马邪', isCurrentArticle: true },
            { meaning: '表推测，大概', sentence: '其真不知马也', isCurrentArticle: true }
          ]
        }
      ],
      cileiHuoyong: [
        { id: 'ms-ch-1', word: '千里', type: '名词作动词', usageMeaning: '日行千里', sentence: '安求其能千里也' },
        { id: 'ms-ch-2', word: '尽', type: '形容词作动词', usageMeaning: '吃完', sentence: '一食或尽粟一石' },
        { id: 'ms-ch-3', word: '尽', type: '形容词使动用法', usageMeaning: '使……竭尽', sentence: '食之不能尽其材' }
      ],
      wenyanXuci: [
        {
          id: 'ms-xc-1',
          word: '之',
          functions: [
            { role: '助词', meaning: '的', sentence: '祗辱于奴隶人之手' },
            { role: '助词', meaning: '定语后置标志', sentence: '马之千里者' },
            { role: '代词', meaning: '代千里马', sentence: '策之不以其道' },
            { role: '助词', meaning: '凑足音节', sentence: '鸣之而不能通其意' }
          ]
        },
        {
          id: 'ms-xc-2',
          word: '而',
          functions: [
            { role: '连词', meaning: '表转折，可是', sentence: '而伯乐不常有 / 鸣之而不能通其意' }
          ]
        },
        {
          id: 'ms-xc-3',
          word: '以',
          functions: [
            { role: '介词', meaning: '按照', sentence: '策之不以其道' }
          ]
        }
      ],
      teshuJushi: [
        {
          id: 'ms-ts-1',
          type: '倒装句',
          subType: '定语后置与状语后置',
          sentence: '马之千里者 / 策之不以其道',
          translation: '日行千里的马；驱赶它不按照正确的方法',
          analysis: '正常语序分别为“千里之马”与“不以其道策之”。'
        },
        {
          id: 'ms-ts-2',
          type: '省略句',
          subType: '主语省略',
          sentence: '（千里马）祗辱于奴隶人之手 / （食马者）策之不以其道',
          translation: '千里马只辱于奴仆之手；喂马者驱策它不遵循法则',
          analysis: '省略了相应主语。'
        }
      ],
      gudingJiegou: [
        {
          id: 'ms-gd-1',
          structure: '其……邪？其……也！',
          sentence: '其真无马邪？其真不知马也！',
          meaning: '表反问与推测呼应，“难道真的……吗？大概是……吧！”'
        }
      ],
      shengciZhuyin: [
        { id: 'ms-zy-1', word: '祗辱于奴隶人之手', pinyin: 'zhǐ' },
        { id: 'ms-zy-2', word: '骈死', pinyin: 'pián' },
        { id: 'ms-zy-3', word: '槽枥', pinyin: 'cáo lì' },
        { id: 'ms-zy-4', word: '食马者', pinyin: 'sì', note: '通“饲”' },
        { id: 'ms-zy-5', word: '一食或尽粟一石', pinyin: 'sù dàn' },
        { id: 'ms-zy-6', word: '才美不外见', pinyin: 'xiàn', note: '通“现”' },
        { id: 'ms-zy-7', word: '尽粟', pinyin: 'sù' },
        { id: 'ms-zy-8', word: '邪', pinyin: 'yé', note: '通“耶”' },
        { id: 'ms-zy-9', word: '策之不以其道', pinyin: 'cè' }
      ]
    }
  }
];
