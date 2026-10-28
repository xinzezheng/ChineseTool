// 初中英语 5 个学期 Unit 1 ~ Unit 8 核心词汇短语库
// 严格按照原 txt 数据完整导入存储

export interface WordEntry {
  word: string;
  pos: string;
  meaning: string;
}

export interface UnitData {
  unitNumber: number;
  unitName: string;
  words: WordEntry[];
}

export interface SemesterData {
  id: string;
  name: string;
  fullName: string;
  units: UnitData[];
}

export const JUNIOR_ENGLISH_VOCAB: SemesterData[] = [
  {
    "id": "7A",
    "name": "七上",
    "fullName": "七年级上册",
    "units": [
      {
        "unitNumber": 1,
        "unitName": "Unit 1",
        "words": [
          {
            "word": "guitar",
            "pos": "n.",
            "meaning": "吉他"
          },
          {
            "word": "honest",
            "pos": "adj.",
            "meaning": "诚实的"
          },
          {
            "word": "patient",
            "pos": "adj.",
            "meaning": "有耐心的"
          },
          {
            "word": "improve",
            "pos": "v.",
            "meaning": "改进；改善"
          },
          {
            "word": "confident",
            "pos": "adj.",
            "meaning": "自信的；有自信心的"
          },
          {
            "word": "courage",
            "pos": "n.",
            "meaning": "勇气；胆量"
          },
          {
            "word": "friendship",
            "pos": "n.",
            "meaning": "友谊；朋友关系"
          },
          {
            "word": "trust",
            "pos": "n.",
            "meaning": "信任；信赖"
          },
          {
            "word": "survey",
            "pos": "n.",
            "meaning": "调查"
          },
          {
            "word": "personal",
            "pos": "adj.",
            "meaning": "个性的"
          },
          {
            "word": "quality",
            "pos": "n.",
            "meaning": "品质；品德"
          },
          {
            "word": "caring",
            "pos": "adj.",
            "meaning": "关心他人的；体贴人的"
          },
          {
            "word": "describe",
            "pos": "v.",
            "meaning": "描述；形容"
          },
          {
            "word": "appearance",
            "pos": "n.",
            "meaning": "外貌"
          },
          {
            "word": "straight",
            "pos": "adj.",
            "meaning": "直的"
          },
          {
            "word": "dark",
            "pos": "adj.",
            "meaning": "褐色的；乌黑的"
          },
          {
            "word": "same",
            "pos": "adj.",
            "meaning": "同一的；相同的"
          },
          {
            "word": "basic",
            "pos": "adj.",
            "meaning": "基本的；基础的"
          },
          {
            "word": "thought",
            "pos": "n.",
            "meaning": "想法"
          },
          {
            "word": "glad",
            "pos": "adj.",
            "meaning": "高兴的；愉快的"
          },
          {
            "word": "rise",
            "pos": "v.",
            "meaning": "上升"
          },
          {
            "word": "end",
            "pos": "n.",
            "meaning": "结局"
          },
          {
            "word": "heart",
            "pos": "n.",
            "meaning": "心"
          },
          {
            "word": "be good at",
            "pos": "短语",
            "meaning": "擅长..."
          },
          {
            "word": "turn to somebody for help",
            "pos": "短语",
            "meaning": "求助于某人"
          },
          {
            "word": "after school",
            "pos": "短语",
            "meaning": "放学后"
          },
          {
            "word": "be willing to do something",
            "pos": "短语",
            "meaning": "愿意做某事"
          },
          {
            "word": "medium height",
            "pos": "短语",
            "meaning": "中等身高"
          },
          {
            "word": "modern dance",
            "pos": "短语",
            "meaning": "现代舞"
          },
          {
            "word": "watch over",
            "pos": "短语",
            "meaning": "照管；监督"
          },
          {
            "word": "rise into",
            "pos": "短语",
            "meaning": "上升到"
          },
          {
            "word": "cry out",
            "pos": "短语",
            "meaning": "大叫；叫喊"
          },
          {
            "word": "cry oneself to sleep",
            "pos": "短语",
            "meaning": "哭着入睡"
          },
          {
            "word": "wake up",
            "pos": "短语",
            "meaning": "醒；醒来"
          },
          {
            "word": "come and go",
            "pos": "短语",
            "meaning": "来去"
          },
          {
            "word": "take somebody's place",
            "pos": "短语",
            "meaning": "替代某人"
          },
          {
            "word": "come along",
            "pos": "短语",
            "meaning": "出现"
          }
        ]
      },
      {
        "unitNumber": 2,
        "unitName": "Unit 2",
        "words": [
          {
            "word": "geography",
            "pos": "n.",
            "meaning": "地理（学）"
          },
          {
            "word": "corner",
            "pos": "n.",
            "meaning": "角；墙角"
          },
          {
            "word": "activity",
            "pos": "n.",
            "meaning": "活动"
          },
          {
            "word": "club",
            "pos": "n.",
            "meaning": "社团"
          },
          {
            "word": "practise",
            "pos": "v.",
            "meaning": "练习；训练"
          },
          {
            "word": "solve",
            "pos": "v.",
            "meaning": "解答"
          },
          {
            "word": "develop",
            "pos": "v.",
            "meaning": "培养；发展"
          },
          {
            "word": "skill",
            "pos": "n.",
            "meaning": "技术；技能"
          },
          {
            "word": "teen",
            "pos": "adj.",
            "meaning": "青少年的"
          },
          {
            "word": "magazine",
            "pos": "n.",
            "meaning": "杂志"
          },
          {
            "word": "teenager",
            "pos": "n.",
            "meaning": "(13至19岁之间的)青少年"
          },
          {
            "word": "greeting",
            "pos": "n.",
            "meaning": "问候；招呼"
          },
          {
            "word": "grade",
            "pos": "n.",
            "meaning": "年级"
          },
          {
            "word": "energy",
            "pos": "n.",
            "meaning": "精力；活力"
          },
          {
            "word": "drama",
            "pos": "n.",
            "meaning": "戏；剧"
          },
          {
            "word": "sincerely",
            "pos": "adv.",
            "meaning": "真诚地；诚实地"
          },
          {
            "word": "do the dishes",
            "pos": "短语",
            "meaning": "洗碗"
          },
          {
            "word": "junior high school",
            "pos": "短语",
            "meaning": "初级中学"
          },
          {
            "word": "take part in",
            "pos": "短语",
            "meaning": "参与"
          },
          {
            "word": "look forward to",
            "pos": "短语",
            "meaning": "期待；盼望"
          },
          {
            "word": "daily life",
            "pos": "短语",
            "meaning": "日常生活"
          },
          {
            "word": "go to bed",
            "pos": "短语",
            "meaning": "去睡觉"
          },
          {
            "word": "get up",
            "pos": "短语",
            "meaning": "起床"
          },
          {
            "word": "on foot",
            "pos": "短语",
            "meaning": "步行"
          },
          {
            "word": "full of energy",
            "pos": "短语",
            "meaning": "充满活力"
          },
          {
            "word": "get... ready for",
            "pos": "短语",
            "meaning": "准备好"
          },
          {
            "word": "put on",
            "pos": "短语",
            "meaning": "举办；上演"
          }
        ]
      },
      {
        "unitNumber": 3,
        "unitName": "Unit 3",
        "words": [
          {
            "word": "footprint",
            "pos": "n.",
            "meaning": "脚印；足迹"
          },
          {
            "word": "wet",
            "pos": "adj.",
            "meaning": "潮湿的"
          },
          {
            "word": "deep",
            "pos": "adj.",
            "meaning": "深的"
          },
          {
            "word": "sandy",
            "pos": "adj.",
            "meaning": "铺满沙子的；含沙的"
          },
          {
            "word": "kick",
            "pos": "v.",
            "meaning": "踢；踹"
          },
          {
            "word": "town",
            "pos": "n.",
            "meaning": "镇；市镇"
          },
          {
            "word": "feature",
            "pos": "n.",
            "meaning": "特色；特征"
          },
          {
            "word": "south",
            "pos": "n.",
            "meaning": "南；南方"
          },
          {
            "word": "diary",
            "pos": "n.",
            "meaning": "日记；日记簿"
          },
          {
            "word": "project",
            "pos": "n.",
            "meaning": "课题"
          },
          {
            "word": "poster",
            "pos": "n.",
            "meaning": "海报"
          },
          {
            "word": "realize",
            "pos": "v.",
            "meaning": "意识到"
          },
          {
            "word": "luckily",
            "pos": "adv.",
            "meaning": "幸运地；幸好"
          },
          {
            "word": "just",
            "pos": "adv.",
            "meaning": "恰好"
          },
          {
            "word": "presentation",
            "pos": "n.",
            "meaning": "演示"
          },
          {
            "word": "mood",
            "pos": "n.",
            "meaning": "情绪；心情"
          },
          {
            "word": "mind",
            "pos": "v.",
            "meaning": "介意"
          },
          {
            "word": "pack",
            "pos": "v.",
            "meaning": "(把……)打包"
          },
          {
            "word": "celebrate",
            "pos": "v.",
            "meaning": "庆祝；庆贺"
          },
          {
            "word": "success",
            "pos": "n.",
            "meaning": "成功"
          },
          {
            "word": "rocky",
            "pos": "adj.",
            "meaning": "困难的"
          },
          {
            "word": "clear",
            "pos": "adj.",
            "meaning": "晴朗的"
          },
          {
            "word": "loudly",
            "pos": "adv.",
            "meaning": "喧闹地；响亮地"
          },
          {
            "word": "thunder",
            "pos": "n.",
            "meaning": "雷"
          },
          {
            "word": "lightning",
            "pos": "n.",
            "meaning": "闪电"
          },
          {
            "word": "fresh",
            "pos": "adj.",
            "meaning": "新鲜的"
          },
          {
            "word": "gather",
            "pos": "v.",
            "meaning": "采集(植物、水果等)"
          },
          {
            "word": "peaceful",
            "pos": "adj.",
            "meaning": "安静的；宁静的"
          },
          {
            "word": "snake",
            "pos": "n.",
            "meaning": "蛇"
          },
          {
            "word": "through",
            "pos": "prep.",
            "meaning": "自始至终；从头到尾"
          },
          {
            "word": "part",
            "pos": "n.",
            "meaning": "区域；地区"
          },
          {
            "word": "article",
            "pos": "n.",
            "meaning": "文章"
          },
          {
            "word": "reason",
            "pos": "n.",
            "meaning": "原因；理由"
          },
          {
            "word": "alive",
            "pos": "adj.",
            "meaning": "有生气；有活力"
          },
          {
            "word": "sandcastle",
            "pos": "n.",
            "meaning": "沙堡"
          },
          {
            "word": "follow",
            "pos": "v.",
            "meaning": "按......方式发展"
          },
          {
            "word": "divide",
            "pos": "v.",
            "meaning": "（使）分开"
          },
          {
            "word": "decide",
            "pos": "v.",
            "meaning": "对......作出抉择；决定"
          },
          {
            "word": "crop",
            "pos": "n.",
            "meaning": "庄稼；作物"
          },
          {
            "word": "culture",
            "pos": "n.",
            "meaning": "文化；文明"
          },
          {
            "word": "local",
            "pos": "adj.",
            "meaning": "地方的；当地的"
          },
          {
            "word": "tradition",
            "pos": "n.",
            "meaning": "传统"
          },
          {
            "word": "continue",
            "pos": "v.",
            "meaning": "持续；继续存在"
          },
          {
            "word": "have picnics",
            "pos": "短语",
            "meaning": "野餐"
          },
          {
            "word": "work one's land",
            "pos": "短语",
            "meaning": "耕种土地"
          },
          {
            "word": "take a trip",
            "pos": "短语",
            "meaning": "去旅行"
          },
          {
            "word": "solar term",
            "pos": "短语",
            "meaning": "节气"
          },
          {
            "word": "in fact",
            "pos": "短语",
            "meaning": "事实上"
          },
          {
            "word": "be divided into",
            "pos": "短语",
            "meaning": "被划分成"
          },
          {
            "word": "be based on",
            "pos": "短语",
            "meaning": "基于"
          },
          {
            "word": "play an important part in",
            "pos": "短语",
            "meaning": "在......上发挥重要作用"
          }
        ]
      },
      {
        "unitNumber": 4,
        "unitName": "Unit 4",
        "words": [
          {
            "word": "system",
            "pos": "n.",
            "meaning": "系统"
          },
          {
            "word": "file",
            "pos": "n.",
            "meaning": "档案"
          },
          {
            "word": "amazing",
            "pos": "adj.",
            "meaning": "令人大为惊奇的"
          },
          {
            "word": "planet",
            "pos": "n.",
            "meaning": "行星"
          },
          {
            "word": "billion",
            "pos": "num.",
            "meaning": "十亿"
          },
          {
            "word": "cover",
            "pos": "v.",
            "meaning": "盖；覆盖"
          },
          {
            "word": "area",
            "pos": "n.",
            "meaning": "地区；地域"
          },
          {
            "word": "freezing",
            "pos": "adj.",
            "meaning": "极冷的"
          },
          {
            "word": "north",
            "pos": "n.",
            "meaning": "北；北方"
          },
          {
            "word": "pole",
            "pos": "n.",
            "meaning": "（行星的）极；地极"
          },
          {
            "word": "desert",
            "pos": "n.",
            "meaning": "沙漠；荒漠"
          },
          {
            "word": "metre",
            "pos": "n.",
            "meaning": "米"
          },
          {
            "word": "reach",
            "pos": "v.",
            "meaning": "足够达到"
          },
          {
            "word": "grain",
            "pos": "n.",
            "meaning": "谷粒"
          },
          {
            "word": "wide",
            "pos": "adj.",
            "meaning": "宽的；宽阔的"
          },
          {
            "word": "whale",
            "pos": "n.",
            "meaning": "鲸"
          },
          {
            "word": "butterfly",
            "pos": "n.",
            "meaning": "蝴蝶"
          },
          {
            "word": "provide",
            "pos": "v.",
            "meaning": "提供；供应"
          },
          {
            "word": "support",
            "pos": "v.",
            "meaning": "支持；维持"
          },
          {
            "word": "explore",
            "pos": "v.",
            "meaning": "探索"
          },
          {
            "word": "disappear",
            "pos": "v.",
            "meaning": "消失；不见"
          },
          {
            "word": "plastic",
            "pos": "n.",
            "meaning": "塑料"
          },
          {
            "word": "pollution",
            "pos": "n.",
            "meaning": "污染"
          },
          {
            "word": "protect",
            "pos": "v.",
            "meaning": "保护"
          },
          {
            "word": "chemical",
            "pos": "n.",
            "meaning": "化学制品；化学品"
          },
          {
            "word": "groundwater",
            "pos": "n.",
            "meaning": "地下水"
          },
          {
            "word": "burn",
            "pos": "v.",
            "meaning": "燃烧；烧"
          },
          {
            "word": "oil",
            "pos": "n.",
            "meaning": "石油；原油"
          },
          {
            "word": "gas",
            "pos": "n.",
            "meaning": "天然气"
          },
          {
            "word": "harmful",
            "pos": "adj.",
            "meaning": "有害的"
          },
          {
            "word": "website",
            "pos": "n.",
            "meaning": "网站"
          },
          {
            "word": "own",
            "pos": "adj.",
            "meaning": "自己的；本人的"
          },
          {
            "word": "however",
            "pos": "adv.",
            "meaning": "然而；不过"
          },
          {
            "word": "solar system",
            "pos": "短语",
            "meaning": "太阳系"
          },
          {
            "word": "fact file",
            "pos": "短语",
            "meaning": "事实档案"
          },
          {
            "word": "be covered by",
            "pos": "短语",
            "meaning": "被......覆盖"
          },
          {
            "word": "as far as we know",
            "pos": "短语",
            "meaning": "据我们所知"
          },
          {
            "word": "sea level",
            "pos": "短语",
            "meaning": "海平面"
          },
          {
            "word": "what's more",
            "pos": "短语",
            "meaning": "更重要的是"
          },
          {
            "word": "provide...with...",
            "pos": "",
            "meaning": "提供；供应；给予"
          },
          {
            "word": "take care of",
            "pos": "短语",
            "meaning": "照顾；照料"
          },
          {
            "word": "plastic pollution",
            "pos": "短语",
            "meaning": "塑料污染"
          },
          {
            "word": "cut down",
            "pos": "短语",
            "meaning": "砍倒"
          },
          {
            "word": "hundreds of",
            "pos": "短语",
            "meaning": "数以百计"
          },
          {
            "word": "blow away",
            "pos": "短语",
            "meaning": "吹走"
          }
        ]
      },
      {
        "unitNumber": 5,
        "unitName": "Unit 5",
        "words": [
          {
            "word": "spacesuit",
            "pos": "n.",
            "meaning": "航天服；宇航服"
          },
          {
            "word": "collect",
            "pos": "v.",
            "meaning": "收集；采集"
          },
          {
            "word": "leave",
            "pos": "v.",
            "meaning": "离开"
          },
          {
            "word": "kilometre",
            "pos": "n.",
            "meaning": "千米；公里"
          },
          {
            "word": "weak",
            "pos": "adj.",
            "meaning": "虚弱的；无力的"
          },
          {
            "word": "tie",
            "pos": "v.",
            "meaning": "（用线、绳等）拴"
          },
          {
            "word": "low",
            "pos": "adj.",
            "meaning": "低于通常(或平均)数量(或水平、价值)的"
          },
          {
            "word": "weigh",
            "pos": "v.",
            "meaning": "有......重；重"
          },
          {
            "word": "breathe",
            "pos": "v.",
            "meaning": "呼吸"
          },
          {
            "word": "facility",
            "pos": "n.",
            "meaning": "设施；设备"
          },
          {
            "word": "adventure",
            "pos": "n.",
            "meaning": "冒险；冒险经历；奇遇"
          },
          {
            "word": "move",
            "pos": "v.",
            "meaning": "向某方向移动"
          },
          {
            "word": "experiment",
            "pos": "n.",
            "meaning": "实验；试验"
          },
          {
            "word": "prepare",
            "pos": "v.",
            "meaning": "使做好准备；把......预备好"
          },
          {
            "word": "dream",
            "pos": "n.",
            "meaning": "梦想；理想 v. 做梦；梦见"
          },
          {
            "word": "chance",
            "pos": "n.",
            "meaning": "机会；机遇"
          },
          {
            "word": "send",
            "pos": "v.",
            "meaning": "邮寄；发送"
          },
          {
            "word": "introduction",
            "pos": "n.",
            "meaning": "序言；引言"
          },
          {
            "word": "view",
            "pos": "n.",
            "meaning": "景色；风景"
          },
          {
            "word": "someday",
            "pos": "adv.",
            "meaning": "总有一天；有朝一日"
          },
          {
            "word": "experience",
            "pos": "n.",
            "meaning": "经历；阅历"
          },
          {
            "word": "lander",
            "pos": "n.",
            "meaning": "着陆器"
          },
          {
            "word": "island",
            "pos": "n.",
            "meaning": "岛"
          },
          {
            "word": "ancient",
            "pos": "adj.",
            "meaning": "古老的；很老的"
          },
          {
            "word": "poem",
            "pos": "n.",
            "meaning": "诗"
          },
          {
            "word": "express",
            "pos": "v.",
            "meaning": "表示；表达；表露"
          },
          {
            "word": "determination",
            "pos": "n.",
            "meaning": "决心；坚毅；坚定"
          },
          {
            "word": "universe",
            "pos": "n.",
            "meaning": "宇宙"
          },
          {
            "word": "already",
            "pos": "adv.",
            "meaning": "已经；早已"
          },
          {
            "word": "century",
            "pos": "n.",
            "meaning": "世纪"
          },
          {
            "word": "neighbour",
            "pos": "n.",
            "meaning": "邻居"
          },
          {
            "word": "circle",
            "pos": "v.",
            "meaning": "环行"
          },
          {
            "word": "surface",
            "pos": "n.",
            "meaning": "表面；表层；面"
          },
          {
            "word": "release",
            "pos": "v.",
            "meaning": "放开；松开；使自由移动"
          },
          {
            "word": "kilogram",
            "pos": "n.",
            "meaning": "千克；公斤"
          },
          {
            "word": "programme",
            "pos": "n.",
            "meaning": "计划；方案"
          },
          {
            "word": "space station",
            "pos": "短语",
            "meaning": "空间站"
          },
          {
            "word": "do exercise",
            "pos": "短语",
            "meaning": "锻炼；运动"
          },
          {
            "word": "take photos",
            "pos": "短语",
            "meaning": "拍照"
          },
          {
            "word": "get into orbit",
            "pos": "短语",
            "meaning": "进入轨道"
          },
          {
            "word": "thousands of",
            "pos": "短语",
            "meaning": "数以千计；成千上万"
          }
        ]
      },
      {
        "unitNumber": 6,
        "unitName": "Unit 6",
        "words": [
          {
            "word": "guide",
            "pos": "n.",
            "meaning": "指南；手册"
          },
          {
            "word": "east",
            "pos": "n.",
            "meaning": "东；东方 adv. 朝东"
          },
          {
            "word": "west",
            "pos": "n.",
            "meaning": "西；西方 adv. 朝西"
          },
          {
            "word": "mix",
            "pos": "n.",
            "meaning": "混合；结合"
          },
          {
            "word": "western",
            "pos": "adj.",
            "meaning": "西方的；西方国家的"
          },
          {
            "word": "style",
            "pos": "n.",
            "meaning": "风格"
          },
          {
            "word": "popular",
            "pos": "adj.",
            "meaning": "大众喜爱的；广泛欢迎的"
          },
          {
            "word": "site",
            "pos": "n.",
            "meaning": "（建筑物、城镇等的）地点"
          },
          {
            "word": "across",
            "pos": "prep.",
            "meaning": "在......对面；在......对过"
          },
          {
            "word": "adult",
            "pos": "n.",
            "meaning": "成年人"
          },
          {
            "word": "senior",
            "pos": "n.",
            "meaning": "老年人；长者"
          },
          {
            "word": "customer",
            "pos": "n.",
            "meaning": "顾客；主顾；客户"
          },
          {
            "word": "design",
            "pos": "n.",
            "meaning": "设计"
          },
          {
            "word": "else",
            "pos": "adv.",
            "meaning": "其他的；别的"
          },
          {
            "word": "suggestion",
            "pos": "n.",
            "meaning": "建议；提议"
          },
          {
            "word": "tip",
            "pos": "n.",
            "meaning": "指点；实用的提示"
          },
          {
            "word": "historic",
            "pos": "adj.",
            "meaning": "历史上著名（或重要的）；可名垂青史的"
          },
          {
            "word": "list",
            "pos": "n.",
            "meaning": "名单；目录"
          },
          {
            "word": "landscape",
            "pos": "n.",
            "meaning": "风景；景色"
          },
          {
            "word": "memory",
            "pos": "n.",
            "meaning": "回忆；记忆"
          },
          {
            "word": "general",
            "pos": "n.",
            "meaning": "将军"
          },
          {
            "word": "sight",
            "pos": "n.",
            "meaning": "看见"
          },
          {
            "word": "almost",
            "pos": "adv.",
            "meaning": "几乎；差不多"
          },
          {
            "word": "become",
            "pos": "v.",
            "meaning": "开始变得；变成"
          },
          {
            "word": "gateway",
            "pos": "n.",
            "meaning": "（通往其他地区的门户）"
          },
          {
            "word": "influence",
            "pos": "v.",
            "meaning": "影响；对......起作用"
          },
          {
            "word": "artwork",
            "pos": "n.",
            "meaning": "艺术作品"
          },
          {
            "word": "painting",
            "pos": "n.",
            "meaning": "绘画"
          },
          {
            "word": "scene",
            "pos": "n.",
            "meaning": "场面；情景"
          },
          {
            "word": "wife",
            "pos": "n.",
            "meaning": "妻子"
          },
          {
            "word": "stone",
            "pos": "n.",
            "meaning": "石头；石料"
          },
          {
            "word": "reflection",
            "pos": "n.",
            "meaning": "映像；映照出的影像"
          },
          {
            "word": "tourist spot",
            "pos": "短语",
            "meaning": "旅游景点"
          },
          {
            "word": "light up",
            "pos": "短语",
            "meaning": "点亮；照亮"
          },
          {
            "word": "in the centre of",
            "pos": "短语",
            "meaning": "在......的中心"
          },
          {
            "word": "be interested in",
            "pos": "短语",
            "meaning": "对......有兴趣"
          },
          {
            "word": "historic site",
            "pos": "短语",
            "meaning": "古迹；历史遗迹"
          },
          {
            "word": "in memory of",
            "pos": "短语",
            "meaning": "作为对......的纪念"
          }
        ]
      },
      {
        "unitNumber": 7,
        "unitName": "Unit 7",
        "words": [
          {
            "word": "literature",
            "pos": "n.",
            "meaning": "文学；文学作品"
          },
          {
            "word": "act",
            "pos": "v.",
            "meaning": "扮演(戏剧、电影中的角色)"
          },
          {
            "word": "appreciate",
            "pos": "v.",
            "meaning": "欣赏；赏识"
          },
          {
            "word": "join",
            "pos": "v.",
            "meaning": "成为......的一员；参加"
          },
          {
            "word": "definitely",
            "pos": "adv.",
            "meaning": "肯定；没问题；当然；确实"
          },
          {
            "word": "fair",
            "pos": "n.",
            "meaning": "集市"
          },
          {
            "word": "rocket",
            "pos": "n.",
            "meaning": "火箭"
          },
          {
            "word": "launch",
            "pos": "v.",
            "meaning": "发射"
          },
          {
            "word": "shout",
            "pos": "v.",
            "meaning": "大声说；叫"
          },
          {
            "word": "power",
            "pos": "n.",
            "meaning": "力量；能量"
          },
          {
            "word": "moment",
            "pos": "n.",
            "meaning": "片刻；瞬间"
          },
          {
            "word": "member",
            "pos": "n.",
            "meaning": "成员"
          },
          {
            "word": "shape",
            "pos": "n.",
            "meaning": "形状；外形"
          },
          {
            "word": "hike",
            "pos": "v.",
            "meaning": "去......远足；做徒步旅行"
          },
          {
            "word": "recently",
            "pos": "adv.",
            "meaning": "不久前；最近"
          },
          {
            "word": "attend",
            "pos": "v.",
            "meaning": "出席；参加"
          },
          {
            "word": "charity",
            "pos": "n.",
            "meaning": "慈善机构(或组织)"
          },
          {
            "word": "sale",
            "pos": "n.",
            "meaning": "出售；销售"
          },
          {
            "word": "snack",
            "pos": "n.",
            "meaning": "点心；小吃"
          },
          {
            "word": "decorate",
            "pos": "v.",
            "meaning": "装饰；装潢"
          },
          {
            "word": "difference",
            "pos": "n.",
            "meaning": "差别；差异"
          },
          {
            "word": "compete",
            "pos": "v.",
            "meaning": "参加比赛(或竞赛)"
          },
          {
            "word": "event",
            "pos": "n.",
            "meaning": "公开活动；社交场合"
          },
          {
            "word": "spoon",
            "pos": "n.",
            "meaning": "勺；匙"
          },
          {
            "word": "annual",
            "pos": "adj.",
            "meaning": "每年的；一年一次的"
          },
          {
            "word": "fantastic",
            "pos": "adj.",
            "meaning": "极好的；了不起的"
          },
          {
            "word": "dollar",
            "pos": "n.",
            "meaning": "元(美国、加拿大、澳大利亚等国的货币单位)"
          },
          {
            "word": "pie",
            "pos": "n.",
            "meaning": "果馅饼；果馅派"
          },
          {
            "word": "equipment",
            "pos": "n.",
            "meaning": "设备；器材"
          },
          {
            "word": "clubs fair",
            "pos": "短语",
            "meaning": "社团招募展"
          },
          {
            "word": "solar power",
            "pos": "短语",
            "meaning": "太阳能"
          },
          {
            "word": "of course",
            "pos": "短语",
            "meaning": "当然"
          },
          {
            "word": "remote control",
            "pos": "短语",
            "meaning": "遥控器"
          },
          {
            "word": "turn around",
            "pos": "短语",
            "meaning": "转身"
          },
          {
            "word": "make a difference",
            "pos": "短语",
            "meaning": "有作用；有影响"
          },
          {
            "word": "primary school",
            "pos": "短语",
            "meaning": "小学"
          },
          {
            "word": "fall off",
            "pos": "短语",
            "meaning": "掉落"
          }
        ]
      },
      {
        "unitNumber": 8,
        "unitName": "Unit 8",
        "words": [
          {
            "word": "ring",
            "pos": "n.",
            "meaning": "环状物；圈形的东西"
          },
          {
            "word": "collection",
            "pos": "n.",
            "meaning": "(常指同类的)收集物"
          },
          {
            "word": "own",
            "pos": "v.",
            "meaning": "拥有；有"
          },
          {
            "word": "valuable",
            "pos": "adj.",
            "meaning": "贵重的"
          },
          {
            "word": "handle",
            "pos": "v.",
            "meaning": "(用手)触"
          },
          {
            "word": "glove",
            "pos": "n.",
            "meaning": "(分手指的)手套"
          },
          {
            "word": "add",
            "pos": "v.",
            "meaning": "增加；添加"
          },
          {
            "word": "envelope",
            "pos": "n.",
            "meaning": "信封"
          },
          {
            "word": "absolutely",
            "pos": "adv.",
            "meaning": "极其"
          },
          {
            "word": "seem",
            "pos": "v.",
            "meaning": "好像；似乎"
          },
          {
            "word": "impossible",
            "pos": "adj.",
            "meaning": "不可能的"
          },
          {
            "word": "single",
            "pos": "adj.",
            "meaning": "单个的"
          },
          {
            "word": "nail",
            "pos": "n.",
            "meaning": "钉；钉子"
          },
          {
            "word": "explain",
            "pos": "v.",
            "meaning": "解释；说明"
          },
          {
            "word": "bit",
            "pos": "n.",
            "meaning": "一部分"
          },
          {
            "word": "similar",
            "pos": "adj.",
            "meaning": "相像的；类似的"
          },
          {
            "word": "coin",
            "pos": "n.",
            "meaning": "(一枚)硬币"
          },
          {
            "word": "soft",
            "pos": "adj.",
            "meaning": "软的"
          },
          {
            "word": "sticker",
            "pos": "n.",
            "meaning": "贴纸"
          },
          {
            "word": "waste",
            "pos": "n.",
            "meaning": "白费；糟蹋"
          },
          {
            "word": "item",
            "pos": "n.",
            "meaning": "一件商品(或物品)"
          },
          {
            "word": "result",
            "pos": "n.",
            "meaning": "后果；结果"
          },
          {
            "word": "wrapper",
            "pos": "n.",
            "meaning": "包装纸"
          },
          {
            "word": "bar",
            "pos": "n.",
            "meaning": "(长方形)条"
          },
          {
            "word": "include",
            "pos": "v.",
            "meaning": "包括；包含"
          },
          {
            "word": "size",
            "pos": "n.",
            "meaning": "大小"
          },
          {
            "word": "pattern",
            "pos": "n.",
            "meaning": "图案；花样"
          },
          {
            "word": "produce",
            "pos": "v.",
            "meaning": "生产；制造"
          },
          {
            "word": "attract",
            "pos": "v.",
            "meaning": "吸引；招引"
          },
          {
            "word": "insect",
            "pos": "n.",
            "meaning": "昆虫"
          },
          {
            "word": "object",
            "pos": "n.",
            "meaning": "物体；物品"
          },
          {
            "word": "flat",
            "pos": "adj.",
            "meaning": "平滑的"
          },
          {
            "word": "language",
            "pos": "n.",
            "meaning": "语言"
          },
          {
            "word": "treasure",
            "pos": "n.",
            "meaning": "珍宝；宝物"
          },
          {
            "word": "unlock",
            "pos": "v.",
            "meaning": "发现；揭示"
          },
          {
            "word": "real",
            "pos": "adj.",
            "meaning": "真的"
          },
          {
            "word": "add...to...",
            "pos": "",
            "meaning": "把......添加到......"
          },
          {
            "word": "soft drink",
            "pos": "短语",
            "meaning": "软饮料(不含酒精)"
          },
          {
            "word": "a waste of time",
            "pos": "短语",
            "meaning": "浪费时间"
          },
          {
            "word": "pocket money",
            "pos": "短语",
            "meaning": "(父母给孩子的)零花钱"
          },
          {
            "word": "all over the world",
            "pos": "短语",
            "meaning": "全世界"
          }
        ]
      }
    ]
  },
  {
    "id": "7B",
    "name": "七下",
    "fullName": "七年级下册",
    "units": [
      {
        "unitNumber": 1,
        "unitName": "Unit 1",
        "words": [
          {
            "word": "advice",
            "pos": "n.",
            "meaning": "建议"
          },
          {
            "word": "encourage",
            "pos": "v.",
            "meaning": "鼓励；激励"
          },
          {
            "word": "retire",
            "pos": "v.",
            "meaning": "（令）退职；（使）退休"
          },
          {
            "word": "cheerful",
            "pos": "adj.",
            "meaning": "快乐的；高兴的"
          },
          {
            "word": "community",
            "pos": "n.",
            "meaning": "社区"
          },
          {
            "word": "medical",
            "pos": "adj.",
            "meaning": "医学的；医疗的"
          },
          {
            "word": "fried",
            "pos": "adj.",
            "meaning": "油炸的；油煎的；油炒的"
          },
          {
            "word": "wherever",
            "pos": "conj.",
            "meaning": "各处；处处"
          },
          {
            "word": "future",
            "pos": "n.",
            "meaning": "将来；未来"
          },
          {
            "word": "soon",
            "pos": "adv.",
            "meaning": "很快；马上；不久"
          },
          {
            "word": "smart",
            "pos": "adj.",
            "meaning": "聪明的；机敏的"
          },
          {
            "word": "attention",
            "pos": "n.",
            "meaning": "专心；注意力"
          },
          {
            "word": "seldom",
            "pos": "adv.",
            "meaning": "不常；很少；难得"
          },
          {
            "word": "bored",
            "pos": "adj.",
            "meaning": "（对某人/事物）厌倦的；烦闷的"
          },
          {
            "word": "strict",
            "pos": "adj.",
            "meaning": "要求严格的；严厉的"
          },
          {
            "word": "relative",
            "pos": "n.",
            "meaning": "亲戚；亲属"
          },
          {
            "word": "uniform",
            "pos": "n.",
            "meaning": "制服；校服"
          },
          {
            "word": "personality",
            "pos": "n.",
            "meaning": "性格；个性"
          },
          {
            "word": "characteristic",
            "pos": "n.",
            "meaning": "特点；品质"
          },
          {
            "word": "topic",
            "pos": "n.",
            "meaning": "话题；标题"
          },
          {
            "word": "active",
            "pos": "adj.",
            "meaning": "忙碌的；活跃的"
          },
          {
            "word": "smartphone",
            "pos": "n.",
            "meaning": "智能手机"
          },
          {
            "word": "wisely",
            "pos": "adv.",
            "meaning": "聪明地；明智地"
          },
          {
            "word": "competition",
            "pos": "n.",
            "meaning": "比赛；竞赛"
          },
          {
            "word": "shower",
            "pos": "n.",
            "meaning": "淋浴"
          },
          {
            "word": "online",
            "pos": "adj.",
            "meaning": "在线的"
          },
          {
            "word": "site",
            "pos": "n.",
            "meaning": "建筑工地"
          },
          {
            "word": "narrow",
            "pos": "adj.",
            "meaning": "狭窄的；窄小的"
          },
          {
            "word": "superman",
            "pos": "n.",
            "meaning": "超人"
          },
          {
            "word": "give up",
            "pos": "短语",
            "meaning": "认输；放弃"
          },
          {
            "word": "used to",
            "pos": "短语",
            "meaning": "曾经"
          },
          {
            "word": "in the future",
            "pos": "短语",
            "meaning": "在未来"
          },
          {
            "word": "be strict about",
            "pos": "短语",
            "meaning": "对......要求严格"
          },
          {
            "word": "be worried about",
            "pos": "短语",
            "meaning": "担心"
          }
        ]
      },
      {
        "unitNumber": 2,
        "unitName": "Unit 2",
        "words": [
          {
            "word": "wine",
            "pos": "n.",
            "meaning": "葡萄酒"
          },
          {
            "word": "match",
            "pos": "v.",
            "meaning": "配对"
          },
          {
            "word": "rich",
            "pos": "adj.",
            "meaning": "丰富多彩的"
          },
          {
            "word": "lie",
            "pos": "v.",
            "meaning": "位于；坐落在"
          },
          {
            "word": "café",
            "pos": "n.",
            "meaning": "咖啡馆；小餐馆"
          },
          {
            "word": "excellent",
            "pos": "adj.",
            "meaning": "优秀的；极好的"
          },
          {
            "word": "coast",
            "pos": "n.",
            "meaning": "海岸；海滨"
          },
          {
            "word": "perfect",
            "pos": "adj.",
            "meaning": "正合适"
          },
          {
            "word": "mostly",
            "pos": "adv.",
            "meaning": "主要地；通常"
          },
          {
            "word": "receive",
            "pos": "v.",
            "meaning": "接待；招待"
          },
          {
            "word": "key",
            "pos": "adj.",
            "meaning": "主要的；关键的"
          },
          {
            "word": "remain",
            "pos": "v.",
            "meaning": "仍然是；保持不变"
          },
          {
            "word": "lift",
            "pos": "n.",
            "meaning": "电梯；升降机"
          },
          {
            "word": "step",
            "pos": "n.",
            "meaning": "台阶"
          },
          {
            "word": "stair",
            "pos": "n.",
            "meaning": "楼梯"
          },
          {
            "word": "motorcycle",
            "pos": "n.",
            "meaning": "摩托车"
          },
          {
            "word": "sightseeing",
            "pos": "n.",
            "meaning": "观光；游览"
          },
          {
            "word": "imagine",
            "pos": "v.",
            "meaning": "想象；设想"
          },
          {
            "word": "destination",
            "pos": "n.",
            "meaning": "目的地；终点"
          },
          {
            "word": "address",
            "pos": "n.",
            "meaning": "住址；地址"
          },
          {
            "word": "government",
            "pos": "n.",
            "meaning": "政府"
          },
          {
            "word": "unique",
            "pos": "adj.",
            "meaning": "独特的；罕见的"
          },
          {
            "word": "endangered",
            "pos": "adj.",
            "meaning": "濒危的"
          },
          {
            "word": "stretch",
            "pos": "v.",
            "meaning": "延伸；绵延"
          },
          {
            "word": "huge",
            "pos": "adj.",
            "meaning": "巨大的；极多的"
          },
          {
            "word": "wild",
            "pos": "adj.",
            "meaning": "野的；野生的 n. 自然环境；野生状态"
          },
          {
            "word": "discover",
            "pos": "v.",
            "meaning": "了解到；查明"
          },
          {
            "word": "volcano",
            "pos": "n.",
            "meaning": "火山"
          },
          {
            "word": "range",
            "pos": "n.",
            "meaning": "山脉"
          },
          {
            "word": "snowmobile",
            "pos": "n.",
            "meaning": "雪地机动车"
          },
          {
            "word": "wolf",
            "pos": "n.",
            "meaning": "狼"
          },
          {
            "word": "department store",
            "pos": "短语",
            "meaning": "百货商店"
          },
          {
            "word": "prefer to",
            "pos": "短语",
            "meaning": "更喜欢"
          },
          {
            "word": "by hand",
            "pos": "短语",
            "meaning": "用手工"
          },
          {
            "word": "go sightseeing",
            "pos": "短语",
            "meaning": "去观光"
          },
          {
            "word": "go on a trip",
            "pos": "短语",
            "meaning": "去旅行"
          },
          {
            "word": "set up",
            "pos": "短语",
            "meaning": "建立"
          },
          {
            "word": "giant panda",
            "pos": "短语",
            "meaning": "大熊猫"
          },
          {
            "word": "in the wild",
            "pos": "短语",
            "meaning": "在野外"
          },
          {
            "word": "all year round",
            "pos": "短语",
            "meaning": "全年"
          },
          {
            "word": "golden monkey",
            "pos": "短语",
            "meaning": "金丝猴"
          },
          {
            "word": "go hiking",
            "pos": "短语",
            "meaning": "去远足"
          },
          {
            "word": "hot spring",
            "pos": "短语",
            "meaning": "温泉"
          }
        ]
      },
      {
        "unitNumber": 3,
        "unitName": "Unit 3",
        "words": [
          {
            "word": "branch",
            "pos": "n.",
            "meaning": "树枝"
          },
          {
            "word": "root",
            "pos": "n.",
            "meaning": "根；根茎"
          },
          {
            "word": "silent",
            "pos": "adj.",
            "meaning": "不说话的"
          },
          {
            "word": "overlook",
            "pos": "v.",
            "meaning": "忽略；未注意到"
          },
          {
            "word": "human",
            "pos": "n.",
            "meaning": "人"
          },
          {
            "word": "oxygen",
            "pos": "n.",
            "meaning": "氧；氧气"
          },
          {
            "word": "create",
            "pos": "v.",
            "meaning": "创造"
          },
          {
            "word": "environment",
            "pos": "n.",
            "meaning": "自然环境"
          },
          {
            "word": "convenient",
            "pos": "adj.",
            "meaning": "便利的；方便的"
          },
          {
            "word": "furniture",
            "pos": "n.",
            "meaning": "（可移动的）家具"
          },
          {
            "word": "wood",
            "pos": "n.",
            "meaning": "木；木头"
          },
          {
            "word": "treat",
            "pos": "v.",
            "meaning": "以......态度对待；以......方式对待"
          },
          {
            "word": "communicate",
            "pos": "v.",
            "meaning": "交流；沟通"
          },
          {
            "word": "species",
            "pos": "n.",
            "meaning": "种；物种"
          },
          {
            "word": "product",
            "pos": "n.",
            "meaning": "产品；制品"
          },
          {
            "word": "side",
            "pos": "n.",
            "meaning": "一面"
          },
          {
            "word": "borrow",
            "pos": "v.",
            "meaning": "借；借用"
          },
          {
            "word": "dig",
            "pos": "v.",
            "meaning": "掘（地）；凿（洞）；挖（土）"
          },
          {
            "word": "hole",
            "pos": "n.",
            "meaning": "洞；孔；坑"
          },
          {
            "word": "stick",
            "pos": "n.",
            "meaning": "根；条"
          },
          {
            "word": "accident",
            "pos": "n.",
            "meaning": "意外；偶然的事"
          },
          {
            "word": "knowledge",
            "pos": "n.",
            "meaning": "知识；学问"
          },
          {
            "word": "character",
            "pos": "n.",
            "meaning": "文字"
          },
          {
            "word": "spread",
            "pos": "v.",
            "meaning": "传播"
          },
          {
            "word": "translation",
            "pos": "n.",
            "meaning": "译文"
          },
          {
            "word": "take in",
            "pos": "短语",
            "meaning": "吸收；摄入"
          },
          {
            "word": "greenhouse gas",
            "pos": "短语",
            "meaning": "温室气体"
          },
          {
            "word": "to begin with",
            "pos": "短语",
            "meaning": "首先；第一点"
          },
          {
            "word": "come from",
            "pos": "短语",
            "meaning": "来自"
          },
          {
            "word": "look around",
            "pos": "短语",
            "meaning": "环视；环顾；四下察看"
          },
          {
            "word": "be made of",
            "pos": "短语",
            "meaning": "由......制成"
          },
          {
            "word": "for example",
            "pos": "短语",
            "meaning": "例如；譬如"
          },
          {
            "word": "communicate with",
            "pos": "短语",
            "meaning": "与......沟通"
          },
          {
            "word": "call on",
            "pos": "短语",
            "meaning": "号召；动员；要求"
          },
          {
            "word": "according to",
            "pos": "短语",
            "meaning": "据（......所说）按（......所报道）"
          },
          {
            "word": "by accident",
            "pos": "短语",
            "meaning": "偶然；意外地"
          }
        ]
      },
      {
        "unitNumber": 4,
        "unitName": "Unit 4",
        "words": [
          {
            "word": "dolphin",
            "pos": "n.",
            "meaning": "海豚"
          },
          {
            "word": "hen",
            "pos": "n.",
            "meaning": "母鸡"
          },
          {
            "word": "blind",
            "pos": "adj.",
            "meaning": "瞎的；失明的"
          },
          {
            "word": "wool",
            "pos": "n.",
            "meaning": "（羊等的）毛"
          },
          {
            "word": "sir",
            "pos": "n.",
            "meaning": "先生"
          },
          {
            "word": "receptionist",
            "pos": "n.",
            "meaning": "接待员"
          },
          {
            "word": "allow",
            "pos": "v.",
            "meaning": "允许进入（或出去、通过）"
          },
          {
            "word": "apologize",
            "pos": "v.",
            "meaning": "道歉"
          },
          {
            "word": "asleep",
            "pos": "adj.",
            "meaning": "睡着"
          },
          {
            "word": "smoke",
            "pos": "n.",
            "meaning": "烟"
          },
          {
            "word": "fireman",
            "pos": "n.",
            "meaning": "消防队员"
          },
          {
            "word": "type",
            "pos": "n.",
            "meaning": "类型；种类"
          },
          {
            "word": "search-and-rescue",
            "pos": "n.",
            "meaning": "搜索救援"
          },
          {
            "word": "service",
            "pos": "n.",
            "meaning": "服务"
          },
          {
            "word": "disaster",
            "pos": "n.",
            "meaning": "灾难；灾害"
          },
          {
            "word": "guest",
            "pos": "n.",
            "meaning": "旅客；房客"
          },
          {
            "word": "team",
            "pos": "n.",
            "meaning": "组；班"
          },
          {
            "word": "transport",
            "pos": "v.",
            "meaning": "运输；运送"
          },
          {
            "word": "guard",
            "pos": "v.",
            "meaning": "守卫；保卫"
          },
          {
            "word": "honey",
            "pos": "n.",
            "meaning": "蜂蜜"
          },
          {
            "word": "material",
            "pos": "n.",
            "meaning": "材料；原料"
          },
          {
            "word": "either",
            "pos": "adv.",
            "meaning": "也"
          },
          {
            "word": "shark",
            "pos": "n.",
            "meaning": "鲨鱼"
          },
          {
            "word": "scared",
            "pos": "adj.",
            "meaning": "害怕；恐惧"
          },
          {
            "word": "grey",
            "pos": "adj.",
            "meaning": "灰色的"
          },
          {
            "word": "somewhere",
            "pos": "adv.",
            "meaning": "在某处；到某处"
          },
          {
            "word": "probably",
            "pos": "adv.",
            "meaning": "很可能；大概"
          },
          {
            "word": "source",
            "pos": "n.",
            "meaning": "来源；出处"
          },
          {
            "word": "sometime",
            "pos": "adv.",
            "meaning": "在某时"
          },
          {
            "word": "extinct",
            "pos": "adj.",
            "meaning": "已灭绝的；绝种的"
          },
          {
            "word": "effort",
            "pos": "n.",
            "meaning": "艰难的尝试；试图"
          },
          {
            "word": "lead",
            "pos": "",
            "meaning": "(somebody)to 带着(某人)到"
          },
          {
            "word": "fall asleep",
            "pos": "短语",
            "meaning": "入睡；睡着"
          },
          {
            "word": "get down",
            "pos": "短语",
            "meaning": "俯身；趴下；跪下"
          },
          {
            "word": "fire engine",
            "pos": "短语",
            "meaning": "消防车"
          }
        ]
      },
      {
        "unitNumber": 5,
        "unitName": "Unit 5",
        "words": [
          {
            "word": "everyday",
            "pos": "adj.",
            "meaning": "每天的；日常的"
          },
          {
            "word": "form",
            "pos": "n.",
            "meaning": "类型；种类"
          },
          {
            "word": "journey",
            "pos": "n.",
            "meaning": "（尤指长途）旅行"
          },
          {
            "word": "drop",
            "pos": "n.",
            "meaning": "滴；水珠"
          },
          {
            "word": "tap",
            "pos": "n.",
            "meaning": "水龙头"
          },
          {
            "word": "voice",
            "pos": "n.",
            "meaning": "说话声"
          },
          {
            "word": "eventually",
            "pos": "adv.",
            "meaning": "最后；终于"
          },
          {
            "word": "pipe",
            "pos": "n.",
            "meaning": "管子；管道"
          },
          {
            "word": "return",
            "pos": "v.",
            "meaning": "回去；返回"
          },
          {
            "word": "rush",
            "pos": "v.",
            "meaning": "迅速移动"
          },
          {
            "word": "bath",
            "pos": "n.",
            "meaning": "洗澡；洗浴"
          },
          {
            "word": "salt",
            "pos": "adj.",
            "meaning": "含盐的；咸的"
          },
          {
            "word": "brain",
            "pos": "n.",
            "meaning": "脑"
          },
          {
            "word": "fix",
            "pos": "v.",
            "meaning": "修理"
          },
          {
            "word": "public",
            "pos": "adj.",
            "meaning": "公共的；公开的"
          },
          {
            "word": "population",
            "pos": "n.",
            "meaning": "人口"
          },
          {
            "word": "agriculture",
            "pos": "n.",
            "meaning": "农业"
          },
          {
            "word": "trade",
            "pos": "n.",
            "meaning": "贸易；买卖"
          },
          {
            "word": "industry",
            "pos": "n.",
            "meaning": "工业；生产制造"
          },
          {
            "word": "role",
            "pos": "n.",
            "meaning": "角色"
          },
          {
            "word": "goods",
            "pos": "n.",
            "meaning": "商品；货品"
          },
          {
            "word": "overseas",
            "pos": "adv.",
            "meaning": "在国外；向海外"
          },
          {
            "word": "global",
            "pos": "adj.",
            "meaning": "全球的；全世界的"
          },
          {
            "word": "income",
            "pos": "n.",
            "meaning": "收入；收益；所得"
          },
          {
            "word": "nearly",
            "pos": "adv.",
            "meaning": "几乎；差不多；将近"
          },
          {
            "word": "business",
            "pos": "n.",
            "meaning": "买卖；生意"
          },
          {
            "word": "leisure",
            "pos": "n.",
            "meaning": "闲暇；空闲；休闲"
          },
          {
            "word": "throughout",
            "pos": "prep.",
            "meaning": "自始至终；贯穿整个时期"
          },
          {
            "word": "duty",
            "pos": "n.",
            "meaning": "责任；义务"
          },
          {
            "word": "a bit",
            "pos": "短语",
            "meaning": "有点儿；稍微"
          },
          {
            "word": "at once",
            "pos": "短语",
            "meaning": "立即；马上"
          },
          {
            "word": "drinking water",
            "pos": "短语",
            "meaning": "饮用水"
          },
          {
            "word": "play a role in...",
            "pos": "短语",
            "meaning": "在...起作用"
          },
          {
            "word": "steam engine",
            "pos": "短语",
            "meaning": "蒸汽机"
          },
          {
            "word": "as a result",
            "pos": "短语",
            "meaning": "作为结果；因此"
          },
          {
            "word": "make sure",
            "pos": "短语",
            "meaning": "确保；设法保证"
          }
        ]
      },
      {
        "unitNumber": 6,
        "unitName": "Unit 6",
        "words": [
          {
            "word": "battery",
            "pos": "n.",
            "meaning": "电池"
          },
          {
            "word": "electricity",
            "pos": "n.",
            "meaning": "电；电能"
          },
          {
            "word": "switch-off",
            "pos": "adj.",
            "meaning": "关闭（电灯、机器等的）"
          },
          {
            "word": "task",
            "pos": "n.",
            "meaning": "任务；活动"
          },
          {
            "word": "while",
            "pos": "n.",
            "meaning": "一段时间；一会儿"
          },
          {
            "word": "tablet",
            "pos": "n.",
            "meaning": "平板电脑"
          },
          {
            "word": "fridge",
            "pos": "n.",
            "meaning": "冰箱"
          },
          {
            "word": "yogurt",
            "pos": "n.",
            "meaning": "酸奶"
          },
          {
            "word": "apartment",
            "pos": "n.",
            "meaning": "公寓套房"
          },
          {
            "word": "household",
            "pos": "adj.",
            "meaning": "家庭的"
          },
          {
            "word": "against",
            "pos": "prep.",
            "meaning": "紧靠；碰；撞"
          },
          {
            "word": "speed",
            "pos": "n.",
            "meaning": "速度；速率"
          },
          {
            "word": "safety",
            "pos": "n.",
            "meaning": "安全；平安"
          },
          {
            "word": "instruction",
            "pos": "n.",
            "meaning": "用法说明；操作指南"
          },
          {
            "word": "connect",
            "pos": "v.",
            "meaning": "（使）连接"
          },
          {
            "word": "device",
            "pos": "n.",
            "meaning": "装置；设备"
          },
          {
            "word": "rule",
            "pos": "n.",
            "meaning": "规则；条例"
          },
          {
            "word": "climate",
            "pos": "n.",
            "meaning": "气候"
          },
          {
            "word": "amount",
            "pos": "n.",
            "meaning": "数量；数额"
          },
          {
            "word": "power",
            "pos": "v.",
            "meaning": "驱动；推动（机器或车辆）"
          },
          {
            "word": "television set",
            "pos": "n.",
            "meaning": "电视机"
          },
          {
            "word": "landmark",
            "pos": "n.",
            "meaning": "地标"
          },
          {
            "word": "have something in common",
            "pos": "短语",
            "meaning": "有相同的特征（或特点等）"
          },
          {
            "word": "lightbulb",
            "pos": "",
            "meaning": "电灯泡"
          },
          {
            "word": "air conditioner",
            "pos": "短语",
            "meaning": "空调机；空调设备"
          },
          {
            "word": "video game",
            "pos": "短语",
            "meaning": "电子游戏"
          },
          {
            "word": "run out of",
            "pos": "短语",
            "meaning": "用完；耗尽"
          },
          {
            "word": "go bad",
            "pos": "短语",
            "meaning": "变质"
          },
          {
            "word": "electric car",
            "pos": "短语",
            "meaning": "电动汽车"
          },
          {
            "word": "electrical appliance",
            "pos": "短语",
            "meaning": "电器"
          },
          {
            "word": "care about",
            "pos": "短语",
            "meaning": "关注；担忧"
          },
          {
            "word": "climate change",
            "pos": "短语",
            "meaning": "气候变化"
          },
          {
            "word": "join in",
            "pos": "短语",
            "meaning": "参加；加入"
          }
        ]
      },
      {
        "unitNumber": 7,
        "unitName": "Unit 7",
        "words": [
          {
            "word": "contribution",
            "pos": "n.",
            "meaning": "贡献"
          },
          {
            "word": "hero",
            "pos": "n.",
            "meaning": "英雄"
          },
          {
            "word": "pioneer",
            "pos": "n.",
            "meaning": "先锋；先驱"
          },
          {
            "word": "technology",
            "pos": "n.",
            "meaning": "科技"
          },
          {
            "word": "receive",
            "pos": "v.",
            "meaning": "拿到；接到；收到"
          },
          {
            "word": "engineering",
            "pos": "n.",
            "meaning": "工程学"
          },
          {
            "word": "award",
            "pos": "v.",
            "meaning": "授予；奖励 n. 奖"
          },
          {
            "word": "education",
            "pos": "n.",
            "meaning": "教育"
          },
          {
            "word": "spend",
            "pos": "v.",
            "meaning": "花（时间）；度过"
          }
        ]
      },
      {
        "unitNumber": 8,
        "unitName": "Unit 8",
        "words": []
      }
    ]
  },
  {
    "id": "8A",
    "name": "八上",
    "fullName": "八年级上册",
    "units": [
      {
        "unitNumber": 1,
        "unitName": "Unit 1",
        "words": [
          {
            "word": "dinosaur",
            "pos": "n.",
            "meaning": "恐龙"
          },
          {
            "word": "intelligent",
            "pos": "adj.",
            "meaning": "有才智的；聪明的"
          },
          {
            "word": "talented",
            "pos": "adj.",
            "meaning": "有才能的；天才的"
          },
          {
            "word": "artistic",
            "pos": "adj.",
            "meaning": "有艺术天赋的；（尤指）有美术才能的"
          },
          {
            "word": "perhaps",
            "pos": "adv.",
            "meaning": "可能；大概；也许"
          },
          {
            "word": "notebook",
            "pos": "n.",
            "meaning": "笔记本"
          },
          {
            "word": "vehicle",
            "pos": "n.",
            "meaning": "交通工具；车辆"
          },
          {
            "word": "prehistoric",
            "pos": "adj.",
            "meaning": "史前的"
          },
          {
            "word": "completely",
            "pos": "adv.",
            "meaning": "完全地；彻底地"
          },
          {
            "word": "original",
            "pos": "adj.",
            "meaning": "原来的；起初的"
          },
          {
            "word": "birth",
            "pos": "n.",
            "meaning": "出生"
          },
          {
            "word": "suffering",
            "pos": "n.",
            "meaning": "苦难；疼痛"
          },
          {
            "word": "artist",
            "pos": "n.",
            "meaning": "艺术家；（尤指）画家"
          },
          {
            "word": "death",
            "pos": "n.",
            "meaning": "死；死亡"
          },
          {
            "word": "whole",
            "pos": "adj.",
            "meaning": "全部的；所有的"
          },
          {
            "word": "piece",
            "pos": "n.",
            "meaning": "一首，一篇（作品）"
          },
          {
            "word": "editor",
            "pos": "n.",
            "meaning": "（书籍的）编辑"
          },
          {
            "word": "organize",
            "pos": "v.",
            "meaning": "安排；组织"
          },
          {
            "word": "order",
            "pos": "n.",
            "meaning": "顺序"
          },
          {
            "word": "record",
            "pos": "v.",
            "meaning": "记录"
          },
          {
            "word": "general education",
            "pos": "短语",
            "meaning": "通识教育"
          },
          {
            "word": "go back a long way",
            "pos": "短语",
            "meaning": "历史悠久"
          },
          {
            "word": "be similar to",
            "pos": "短语",
            "meaning": "与......相似"
          },
          {
            "word": "alphabetical order",
            "pos": "短语",
            "meaning": "字母顺序"
          },
          {
            "word": "play an important role",
            "pos": "短语",
            "meaning": "起到重要作用"
          }
        ]
      },
      {
        "unitNumber": 2,
        "unitName": "Unit 2",
        "words": [
          {
            "word": "flight",
            "pos": "n.",
            "meaning": "（尤指乘飞机的）航程"
          },
          {
            "word": "schedule",
            "pos": "n.",
            "meaning": "日程安排"
          },
          {
            "word": "everywhere",
            "pos": "adv.",
            "meaning": "到处；各个地方"
          },
          {
            "word": "challenge",
            "pos": "v.",
            "meaning": "向（某人）挑战"
          },
          {
            "word": "prize",
            "pos": "n.",
            "meaning": "奖赏；奖励"
          },
          {
            "word": "promise",
            "pos": "v.",
            "meaning": "承诺；保证"
          },
          {
            "word": "chessboard",
            "pos": "n.",
            "meaning": "国际象棋棋盘"
          },
          {
            "word": "silver",
            "pos": "n.",
            "meaning": "银"
          },
          {
            "word": "reply",
            "pos": "v.",
            "meaning": "回复；答复"
          },
          {
            "word": "hesitation",
            "pos": "n.",
            "meaning": "犹豫"
          },
          {
            "word": "wonder",
            "pos": "v.",
            "meaning": "想知道；琢磨"
          },
          {
            "word": "agree",
            "pos": "v.",
            "meaning": "同意；赞成"
          },
          {
            "word": "per cent",
            "pos": "n.",
            "meaning": "百分之......"
          },
          {
            "word": "currently",
            "pos": "adv.",
            "meaning": "目前；当前"
          },
          {
            "word": "check",
            "pos": "v.",
            "meaning": "检查；核查"
          },
          {
            "word": "budget",
            "pos": "n.",
            "meaning": "预算"
          },
          {
            "word": "province",
            "pos": "n.",
            "meaning": "省份"
          },
          {
            "word": "sharply",
            "pos": "adv.",
            "meaning": "急剧地；突然大幅度地"
          },
          {
            "word": "count",
            "pos": "v.",
            "meaning": "计算（或清点）总数"
          },
          {
            "word": "system",
            "pos": "n.",
            "meaning": "系统"
          },
          {
            "word": "symbol",
            "pos": "n.",
            "meaning": "符号；记号"
          },
          {
            "word": "represent",
            "pos": "v.",
            "meaning": "代表"
          },
          {
            "word": "exactly",
            "pos": "adv.",
            "meaning": "准确地；确切地"
          },
          {
            "word": "die out",
            "pos": "短语",
            "meaning": "灭绝"
          },
          {
            "word": "a type of",
            "pos": "短语",
            "meaning": "一种"
          },
          {
            "word": "be related to",
            "pos": "短语",
            "meaning": "与......属于同一种类"
          },
          {
            "word": "flight schedule",
            "pos": "短语",
            "meaning": "航班时刻表"
          },
          {
            "word": "price tag",
            "pos": "短语",
            "meaning": "价格标签"
          },
          {
            "word": "for a moment",
            "pos": "短语",
            "meaning": "片刻；一会儿"
          },
          {
            "word": "without hesitation",
            "pos": "短语",
            "meaning": "毫不犹豫"
          },
          {
            "word": "go up",
            "pos": "短语",
            "meaning": "上升"
          },
          {
            "word": "go down",
            "pos": "短语",
            "meaning": "下降"
          },
          {
            "word": "write down",
            "pos": "短语",
            "meaning": "写下；记下"
          },
          {
            "word": "instead of",
            "pos": "短语",
            "meaning": "代替；作为......的替换"
          }
        ]
      },
      {
        "unitNumber": 3,
        "unitName": "Unit 3",
        "words": [
          {
            "word": "network",
            "pos": "n.",
            "meaning": "网络"
          },
          {
            "word": "flood",
            "pos": "n.",
            "meaning": "洪水；水灾"
          },
          {
            "word": "multimedia",
            "pos": "n.",
            "meaning": "多媒体"
          },
          {
            "word": "expert",
            "pos": "n.",
            "meaning": "专家"
          },
          {
            "word": "mobile",
            "pos": "adj.",
            "meaning": "可移动的"
          },
          {
            "word": "payment",
            "pos": "n.",
            "meaning": "付款；支付"
          },
          {
            "word": "warn",
            "pos": "v.",
            "meaning": "提醒注意；警告"
          },
          {
            "word": "treatment",
            "pos": "n.",
            "meaning": "治疗；疗法"
          },
          {
            "word": "data",
            "pos": "n.",
            "meaning": "数据"
          },
          {
            "word": "company",
            "pos": "n.",
            "meaning": "公司"
          },
          {
            "word": "traffic",
            "pos": "n.",
            "meaning": "路上行驶的车辆；交通"
          },
          {
            "word": "flow",
            "pos": "v.",
            "meaning": "（人或事物）涌流；流动"
          },
          {
            "word": "smoothly",
            "pos": "adv.",
            "meaning": "平稳地；连续而流畅地"
          },
          {
            "word": "laptop",
            "pos": "n.",
            "meaning": "笔记本电脑"
          },
          {
            "word": "screen",
            "pos": "n.",
            "meaning": "屏幕"
          },
          {
            "word": "weight",
            "pos": "n.",
            "meaning": "重量"
          },
          {
            "word": "digital",
            "pos": "adj.",
            "meaning": "数码的"
          },
          {
            "word": "social",
            "pos": "adj.",
            "meaning": "社交的"
          },
          {
            "word": "message",
            "pos": "n.",
            "meaning": "（书面或口头的）信息"
          },
          {
            "word": "interview",
            "pos": "v.",
            "meaning": "采访"
          },
          {
            "word": "positive",
            "pos": "adj.",
            "meaning": "正面的"
          },
          {
            "word": "negative",
            "pos": "adj.",
            "meaning": "消极的"
          },
          {
            "word": "effect",
            "pos": "n.",
            "meaning": "影响"
          },
          {
            "word": "opinion",
            "pos": "n.",
            "meaning": "意见；看法"
          },
          {
            "word": "novel",
            "pos": "n.",
            "meaning": "（长篇）小说"
          },
          {
            "word": "comment",
            "pos": "n.",
            "meaning": "评论"
          },
          {
            "word": "basis",
            "pos": "n.",
            "meaning": "基础"
          },
          {
            "word": "microprocessor",
            "pos": "n.",
            "meaning": "微处理器"
          },
          {
            "word": "microchip",
            "pos": "n.",
            "meaning": "微芯片；芯片"
          },
          {
            "word": "major",
            "pos": "adj.",
            "meaning": "主要的；重要的"
          },
          {
            "word": "breakthrough",
            "pos": "n.",
            "meaning": "突破；重大进展"
          },
          {
            "word": "electronic",
            "pos": "adj.",
            "meaning": "电子的"
          },
          {
            "word": "software",
            "pos": "n.",
            "meaning": "软件"
          },
          {
            "word": "app",
            "pos": "n.",
            "meaning": "应用程序；应用软件"
          },
          {
            "word": "era",
            "pos": "n.",
            "meaning": "时代；纪元"
          },
          {
            "word": "download",
            "pos": "v.",
            "meaning": "下载"
          },
          {
            "word": "tiny",
            "pos": "adj.",
            "meaning": "微小的"
          },
          {
            "word": "connect to",
            "pos": "短语",
            "meaning": "连接"
          },
          {
            "word": "bring big changes to",
            "pos": "短语",
            "meaning": "给......带来重大变化"
          },
          {
            "word": "mobile payment",
            "pos": "短语",
            "meaning": "移动支付"
          },
          {
            "word": "take...for example",
            "pos": "短语",
            "meaning": "以......为例"
          },
          {
            "word": "rubbish bin",
            "pos": "短语",
            "meaning": "垃圾箱"
          },
          {
            "word": "social media",
            "pos": "短语",
            "meaning": "社交媒体"
          },
          {
            "word": "in person",
            "pos": "短语",
            "meaning": "亲自；亲身"
          },
          {
            "word": "the general public",
            "pos": "短语",
            "meaning": "公众；大众"
          }
        ]
      },
      {
        "unitNumber": 4,
        "unitName": "Unit 4",
        "words": [
          {
            "word": "balloon",
            "pos": "n.",
            "meaning": "气球"
          },
          {
            "word": "expect",
            "pos": "v.",
            "meaning": "期待；盼望"
          },
          {
            "word": "situation",
            "pos": "n.",
            "meaning": "情况"
          },
          {
            "word": "accept",
            "pos": "v.",
            "meaning": "接受"
          },
          {
            "word": "adaptation",
            "pos": "n.",
            "meaning": "适应"
          },
          {
            "word": "Beijing opera",
            "pos": "短语",
            "meaning": "京剧"
          },
          {
            "word": "host family",
            "pos": "短语",
            "meaning": "寄宿家庭"
          },
          {
            "word": "snake its way",
            "pos": "短语",
            "meaning": "蜿蜒"
          },
          {
            "word": "culture shock",
            "pos": "短语",
            "meaning": "文化冲击"
          },
          {
            "word": "deal with",
            "pos": "短语",
            "meaning": "解决；处理"
          },
          {
            "word": "feel at home",
            "pos": "短语",
            "meaning": "感到舒适自在"
          }
        ]
      },
      {
        "unitNumber": 5,
        "unitName": "Unit 5",
        "words": []
      },
      {
        "unitNumber": 6,
        "unitName": "Unit 6",
        "words": [
          {
            "word": "author",
            "pos": "n.",
            "meaning": "作者；作家"
          },
          {
            "word": "remains",
            "pos": "n.",
            "meaning": "遗迹；遗址"
          },
          {
            "word": "locate",
            "pos": "v.",
            "meaning": "把......安置在（或建造于）"
          },
          {
            "word": "soldier",
            "pos": "n.",
            "meaning": "士兵"
          },
          {
            "word": "captain",
            "pos": "n.",
            "meaning": "首领；领导者"
          },
          {
            "word": "empty",
            "pos": "adj.",
            "meaning": "空的"
          },
          {
            "word": "victory",
            "pos": "n.",
            "meaning": "胜利；成功"
          },
          {
            "word": "joke",
            "pos": "n.",
            "meaning": "笑话；玩笑"
          },
          {
            "word": "midnight",
            "pos": "n.",
            "meaning": "午夜"
          },
          {
            "word": "except",
            "pos": "prep.",
            "meaning": "除......之外"
          },
          {
            "word": "hide",
            "pos": "v.",
            "meaning": "藏；隐蔽"
          },
          {
            "word": "secretly",
            "pos": "adv.",
            "meaning": "秘密地"
          },
          {
            "word": "enter",
            "pos": "v.",
            "meaning": "进来；进入"
          },
          {
            "word": "succeed",
            "pos": "v.",
            "meaning": "达到目的；成功"
          },
          {
            "word": "trick",
            "pos": "n.",
            "meaning": "诡计"
          },
          {
            "word": "fight",
            "pos": "v.",
            "meaning": "打仗；战斗"
          },
          {
            "word": "beat",
            "pos": "v.",
            "meaning": "打败(某人) v. 敲打"
          },
          {
            "word": "pretend",
            "pos": "v.",
            "meaning": "假装；佯装"
          },
          {
            "word": "enemy",
            "pos": "n.",
            "meaning": "敌人"
          },
          {
            "word": "fail",
            "pos": "v.",
            "meaning": "失败；未能(做到)"
          },
          {
            "word": "therefore",
            "pos": "adv.",
            "meaning": "因此；所以"
          },
          {
            "word": "within",
            "pos": "prep.",
            "meaning": "在(某段时间)之内"
          },
          {
            "word": "fill",
            "pos": "v.",
            "meaning": "(使)充满；(使)装满"
          },
          {
            "word": "towards",
            "pos": "prep.",
            "meaning": "向；朝"
          },
          {
            "word": "attack",
            "pos": "n.",
            "meaning": "袭击；攻击"
          },
          {
            "word": "fog",
            "pos": "n.",
            "meaning": "雾"
          },
          {
            "word": "make jokes about",
            "pos": "短语",
            "meaning": "开......的玩笑"
          },
          {
            "word": "succeed in",
            "pos": "短语",
            "meaning": "在......方面成功"
          },
          {
            "word": "be tired of",
            "pos": "短语",
            "meaning": "厌烦"
          },
          {
            "word": "go on board",
            "pos": "短语",
            "meaning": "上船"
          },
          {
            "word": "be jealous of",
            "pos": "短语",
            "meaning": "嫉妒"
          },
          {
            "word": "be full of",
            "pos": "短语",
            "meaning": "装满；充满"
          }
        ]
      },
      {
        "unitNumber": 7,
        "unitName": "Unit 7",
        "words": [
          {
            "word": "regularly",
            "pos": "adv.",
            "meaning": "有规律地"
          },
          {
            "word": "repeat",
            "pos": "v.",
            "meaning": "重复"
          },
          {
            "word": "note",
            "pos": "n.",
            "meaning": "笔记；记录"
          },
          {
            "word": "visual",
            "pos": "adj.",
            "meaning": "视觉的"
          },
          {
            "word": "mentally",
            "pos": "adv.",
            "meaning": "精神上"
          },
          {
            "word": "link",
            "pos": "v.",
            "meaning": "联系；相联系"
          },
          {
            "word": "list",
            "pos": "n.",
            "meaning": "清单"
          },
          {
            "word": "especially",
            "pos": "adv.",
            "meaning": "尤其"
          },
          {
            "word": "diet",
            "pos": "n.",
            "meaning": "日常饮食"
          },
          {
            "word": "maintain",
            "pos": "v.",
            "meaning": "维持；保持"
          },
          {
            "word": "nut",
            "pos": "n.",
            "meaning": "坚果"
          },
          {
            "word": "relax",
            "pos": "v.",
            "meaning": "放松；休息"
          },
          {
            "word": "stressed",
            "pos": "adj.",
            "meaning": "心力交瘁的；焦虑不安的"
          },
          {
            "word": "tend",
            "pos": "v.",
            "meaning": "往往会；常常就"
          },
          {
            "word": "normal",
            "pos": "adj.",
            "meaning": "正常的"
          },
          {
            "word": "loss",
            "pos": "n.",
            "meaning": "丧失；损失"
          },
          {
            "word": "fork",
            "pos": "n.",
            "meaning": "餐叉"
          },
          {
            "word": "onion",
            "pos": "n.",
            "meaning": "洋葱"
          },
          {
            "word": "ant",
            "pos": "n.",
            "meaning": "蚂蚁"
          },
          {
            "word": "context",
            "pos": "n.",
            "meaning": "上下文；语境"
          },
          {
            "word": "image",
            "pos": "n.",
            "meaning": "图像"
          },
          {
            "word": "sense",
            "pos": "n.",
            "meaning": "感觉官能(即视、听、嗅、味、触五觉)"
          }
        ]
      },
      {
        "unitNumber": 8,
        "unitName": "Unit 8",
        "words": []
      }
    ]
  },
  {
    "id": "8B",
    "name": "八下",
    "fullName": "八年级下册",
    "units": [
      {
        "unitNumber": 1,
        "unitName": "Unit 1",
        "words": [
          {
            "word": "elderly",
            "pos": "adj.",
            "meaning": "上了年纪的"
          },
          {
            "word": "offer",
            "pos": "v.",
            "meaning": "主动提出"
          },
          {
            "word": "serious",
            "pos": "adj.",
            "meaning": "严重的"
          },
          {
            "word": "disease",
            "pos": "n.",
            "meaning": "病；疾病"
          },
          {
            "word": "cancer",
            "pos": "n.",
            "meaning": "癌；癌症"
          },
          {
            "word": "spirits",
            "pos": "n.",
            "meaning": "[pl.]情绪；心境"
          },
          {
            "word": "pain",
            "pos": "n.",
            "meaning": "痛苦；苦恼"
          },
          {
            "word": "belong",
            "pos": "v.",
            "meaning": "适应；合得来"
          },
          {
            "word": "spare",
            "pos": "adj.",
            "meaning": "空闲的；空余的"
          },
          {
            "word": "volunteer",
            "pos": "v.",
            "meaning": "自愿做"
          },
          {
            "word": "joy",
            "pos": "n.",
            "meaning": "高兴；愉快；喜悦"
          },
          {
            "word": "lose",
            "pos": "v.",
            "meaning": "丧失；失去"
          },
          {
            "word": "raise",
            "pos": "v.",
            "meaning": "筹募"
          },
          {
            "word": "pound",
            "pos": "n.",
            "meaning": "英镑"
          },
          {
            "word": "structure",
            "pos": "n.",
            "meaning": "结构"
          },
          {
            "word": "permission",
            "pos": "n.",
            "meaning": "准许；许可"
          },
          {
            "word": "arrange",
            "pos": "v.",
            "meaning": "排列；布置"
          },
          {
            "word": "donate",
            "pos": "v.",
            "meaning": "捐赠；赠送"
          },
          {
            "word": "mighty",
            "pos": "adj.",
            "meaning": "巨大的；非凡的"
          },
          {
            "word": "pleasant",
            "pos": "adj.",
            "meaning": "令人愉快的；宜人的"
          },
          {
            "word": "ease",
            "pos": "v.",
            "meaning": "减轻；缓解"
          },
          {
            "word": "ache",
            "pos": "v.",
            "meaning": "疼痛；隐痛"
          },
          {
            "word": "voluntary work",
            "pos": "短语",
            "meaning": "志愿工作"
          },
          {
            "word": "disabled people",
            "pos": "短语",
            "meaning": "残障人士"
          },
          {
            "word": "look after",
            "pos": "短语",
            "meaning": "照料；照顾"
          },
          {
            "word": "suffer from",
            "pos": "短语",
            "meaning": "遭受；患...病"
          },
          {
            "word": "cheer somebody up",
            "pos": "短语",
            "meaning": "（使）高兴起来"
          },
          {
            "word": "raise one's spirits",
            "pos": "短语",
            "meaning": "使某人振奋"
          },
          {
            "word": "in low spirits",
            "pos": "短语",
            "meaning": "情绪低落"
          },
          {
            "word": "in order to",
            "pos": "短语",
            "meaning": "目的是；为了"
          },
          {
            "word": "in need",
            "pos": "短语",
            "meaning": "在危难中；在穷困中的"
          },
          {
            "word": "flower arranging",
            "pos": "短语",
            "meaning": "插花"
          },
          {
            "word": "tidy up",
            "pos": "短语",
            "meaning": "收拾；整理"
          },
          {
            "word": "in vain",
            "pos": "短语",
            "meaning": "枉费心机；徒劳无益"
          }
        ]
      },
      {
        "unitNumber": 2,
        "unitName": "Unit 2",
        "words": [
          {
            "word": "shake",
            "pos": "v.",
            "meaning": "摇动；抖动"
          },
          {
            "word": "clap",
            "pos": "v.",
            "meaning": "鼓掌；拍手"
          },
          {
            "word": "madam",
            "pos": "n.",
            "meaning": "夫人；女士"
          },
          {
            "word": "boss",
            "pos": "n.",
            "meaning": "老板"
          },
          {
            "word": "expression",
            "pos": "n.",
            "meaning": "表情；神色"
          },
          {
            "word": "impression",
            "pos": "n.",
            "meaning": "印象"
          },
          {
            "word": "hold",
            "pos": "v.",
            "meaning": "使保持(在某位置)"
          },
          {
            "word": "observe",
            "pos": "v.",
            "meaning": "注意到；观察到"
          },
          {
            "word": "remind",
            "pos": "v.",
            "meaning": "提醒；使想起"
          },
          {
            "word": "ballet",
            "pos": "n.",
            "meaning": "芭蕾舞"
          },
          {
            "word": "emphasize",
            "pos": "v.",
            "meaning": "强调"
          },
          {
            "word": "nod",
            "pos": "v.",
            "meaning": "点头"
          },
          {
            "word": "meaning",
            "pos": "n.",
            "meaning": "意义；意思"
          },
          {
            "word": "immediately",
            "pos": "adv.",
            "meaning": "立即；马上；立刻"
          },
          {
            "word": "shy",
            "pos": "adj.",
            "meaning": "羞怯的；腼腆的"
          },
          {
            "word": "case",
            "pos": "n.",
            "meaning": "具体情况；事例"
          },
          {
            "word": "direct",
            "pos": "adj.",
            "meaning": "直接的"
          },
          {
            "word": "truly",
            "pos": "adv.",
            "meaning": "真诚地"
          },
          {
            "word": "suppose",
            "pos": "v.",
            "meaning": "假定；假设"
          },
          {
            "word": "behaviour",
            "pos": "n.",
            "meaning": "行为；举止"
          },
          {
            "word": "uncomfortable",
            "pos": "adj.",
            "meaning": "不自在的"
          }
        ]
      },
      {
        "unitNumber": 3,
        "unitName": "Unit 3",
        "words": []
      },
      {
        "unitNumber": 4,
        "unitName": "Unit 4",
        "words": [
          {
            "word": "unfortunately",
            "pos": "adv.",
            "meaning": "不幸地；遗憾地"
          },
          {
            "word": "graduate",
            "pos": "v.",
            "meaning": "毕业"
          },
          {
            "word": "limit",
            "pos": "v.",
            "meaning": "限量；减量"
          },
          {
            "word": "temperature",
            "pos": "n.",
            "meaning": "温度"
          },
          {
            "word": "preserve",
            "pos": "v.",
            "meaning": "维持......的原状；保存"
          },
          {
            "word": "in one sitting",
            "pos": "短语",
            "meaning": "一口气的工夫"
          },
          {
            "word": "in the mood",
            "pos": "短语",
            "meaning": "有心情"
          },
          {
            "word": "pass along",
            "pos": "短语",
            "meaning": "向前行；沿......而过"
          },
          {
            "word": "be at one with ...",
            "pos": "短语",
            "meaning": "完全一致；是......的一部分"
          },
          {
            "word": "next to",
            "pos": "短语",
            "meaning": "紧邻；在......近旁"
          },
          {
            "word": "at last",
            "pos": "短语",
            "meaning": "最后；终于"
          },
          {
            "word": "all walks of life",
            "pos": "短语",
            "meaning": "各行各业；各界人士"
          },
          {
            "word": "all the time",
            "pos": "短语",
            "meaning": "一直；始终"
          },
          {
            "word": "make up one's mind",
            "pos": "短语",
            "meaning": "下定决心"
          }
        ]
      },
      {
        "unitNumber": 5,
        "unitName": "Unit 5",
        "words": [
          {
            "word": "recognize",
            "pos": "v.",
            "meaning": "认出；辨别出"
          },
          {
            "word": "mirror",
            "pos": "n.",
            "meaning": "镜子"
          },
          {
            "word": "gun",
            "pos": "n.",
            "meaning": "枪；炮"
          },
          {
            "word": "handsome",
            "pos": "adj.",
            "meaning": "英俊的；漂亮的"
          },
          {
            "word": "force",
            "pos": "v.",
            "meaning": "强迫；迫使"
          },
          {
            "word": "corn",
            "pos": "n.",
            "meaning": "谷物；谷粒"
          },
          {
            "word": "direction",
            "pos": "n.",
            "meaning": "方向；方位"
          },
          {
            "word": "progress",
            "pos": "n.",
            "meaning": "前进；行进"
          },
          {
            "word": "value",
            "pos": "v.",
            "meaning": "重视；珍视"
          },
          {
            "word": "official",
            "pos": "adj.",
            "meaning": "官方的"
          },
          {
            "word": "throw",
            "pos": "v.",
            "meaning": "抛；扔"
          },
          {
            "word": "law",
            "pos": "n.",
            "meaning": "法律；法规"
          },
          {
            "word": "punish",
            "pos": "v.",
            "meaning": "处罚；惩罚"
          },
          {
            "word": "blog",
            "pos": "n.",
            "meaning": "博客"
          },
          {
            "word": "typical",
            "pos": "adj.",
            "meaning": "典型的；有代表性的"
          },
          {
            "word": "thirsty",
            "pos": "adj.",
            "meaning": "渴的；口渴的"
          },
          {
            "word": "sore",
            "pos": "adj.",
            "meaning": "疼痛的；酸痛的"
          },
          {
            "word": "red-crowned crane",
            "pos": "短语",
            "meaning": "丹顶鹤"
          },
          {
            "word": "polar bear",
            "pos": "短语",
            "meaning": "北极熊"
          },
          {
            "word": "more than enough",
            "pos": "短语",
            "meaning": "绰绰有余"
          },
          {
            "word": "shoot dead",
            "pos": "短语",
            "meaning": "枪杀；击毙"
          },
          {
            "word": "make use of",
            "pos": "短语",
            "meaning": "使用；利用"
          },
          {
            "word": "without a care in the world",
            "pos": "短语",
            "meaning": "无忧无虑"
          },
          {
            "word": "ought to",
            "pos": "短语",
            "meaning": "应该；应当"
          },
          {
            "word": "up to",
            "pos": "短语",
            "meaning": "到达(某数量、程度等)；至多有"
          },
          {
            "word": "nature reserve",
            "pos": "短语",
            "meaning": "自然保护区"
          },
          {
            "word": "day and night",
            "pos": "短语",
            "meaning": "夜以继日"
          },
          {
            "word": "go missing",
            "pos": "短语",
            "meaning": "失踪；不见"
          },
          {
            "word": "look for",
            "pos": "短语",
            "meaning": "寻找"
          },
          {
            "word": "lose one's life",
            "pos": "短语",
            "meaning": "牺牲生命；丧命"
          }
        ]
      },
      {
        "unitNumber": 6,
        "unitName": "Unit 6",
        "words": [
          {
            "word": "stage",
            "pos": "n.",
            "meaning": "舞台"
          },
          {
            "word": "clue",
            "pos": "n.",
            "meaning": "线索；提示"
          },
          {
            "word": "promote",
            "pos": "v.",
            "meaning": "促进；推动"
          },
          {
            "word": "abroad",
            "pos": "adv.",
            "meaning": "在国外；到国外"
          },
          {
            "word": "costume",
            "pos": "n.",
            "meaning": "戏装；装扮用服装"
          },
          {
            "word": "opportunity",
            "pos": "n.",
            "meaning": "机会"
          },
          {
            "word": "acquire",
            "pos": "v.",
            "meaning": "获得；得到"
          },
          {
            "word": "sheet",
            "pos": "n.",
            "meaning": "一张(通常指标准尺寸的纸)"
          },
          {
            "word": "conclusion",
            "pos": "n.",
            "meaning": "结束；结尾"
          },
          {
            "word": "poetry",
            "pos": "n.",
            "meaning": "诗歌"
          },
          {
            "word": "concerned",
            "pos": "adj.",
            "meaning": "关切的；关注的"
          },
          {
            "word": "creative",
            "pos": "adj.",
            "meaning": "创造(性)的；创作的"
          },
          {
            "word": "pleasure",
            "pos": "n.",
            "meaning": "高兴；快乐"
          },
          {
            "word": "rosy",
            "pos": "adj.",
            "meaning": "粉红色的"
          },
          {
            "word": "youth",
            "pos": "n.",
            "meaning": "年轻；青春"
          },
          {
            "word": "worth",
            "pos": "adj.",
            "meaning": "有......价值"
          },
          {
            "word": "Christmas",
            "pos": "n.",
            "meaning": "圣诞节"
          },
          {
            "word": "eve",
            "pos": "n.",
            "meaning": "前夜；前夕"
          },
          {
            "word": "spelling bee",
            "pos": "短语",
            "meaning": "拼写比赛"
          },
          {
            "word": "treasure hunt",
            "pos": "短语",
            "meaning": "寻宝游戏"
          },
          {
            "word": "cultural exchange",
            "pos": "短语",
            "meaning": "文化交流"
          },
          {
            "word": "technological development",
            "pos": "短语",
            "meaning": "技术发展"
          },
          {
            "word": "no wonder",
            "pos": "短语",
            "meaning": "难怪"
          },
          {
            "word": "high-speed train",
            "pos": "短语",
            "meaning": "高铁"
          },
          {
            "word": "pass by",
            "pos": "短语",
            "meaning": "通过；经过(......旁边)"
          },
          {
            "word": "go by",
            "pos": "短语",
            "meaning": "(时间)流逝；过去"
          }
        ]
      },
      {
        "unitNumber": 7,
        "unitName": "Unit 7",
        "words": [
          {
            "word": "beef",
            "pos": "n.",
            "meaning": "牛肉"
          },
          {
            "word": "seafood",
            "pos": "n.",
            "meaning": "海鲜"
          },
          {
            "word": "afford",
            "pos": "v.",
            "meaning": "承担得起(后果)"
          },
          {
            "word": "mistake",
            "pos": "n.",
            "meaning": "错误；失误"
          },
          {
            "word": "stick",
            "pos": "v.",
            "meaning": "粘；贴"
          },
          {
            "word": "hit",
            "pos": "v.",
            "meaning": "碰撞；撞击"
          },
          {
            "word": "muscle",
            "pos": "n.",
            "meaning": "肌肉"
          },
          {
            "word": "gym",
            "pos": "n.",
            "meaning": "健身房"
          },
          {
            "word": "satellite",
            "pos": "n.",
            "meaning": "人造卫星"
          },
          {
            "word": "destroy",
            "pos": "v.",
            "meaning": "摧毁"
          },
          {
            "word": "average",
            "pos": "adj.",
            "meaning": "平均的"
          },
          {
            "word": "probable",
            "pos": "adj.",
            "meaning": "很可能发生(或存在等)的"
          },
          {
            "word": "select",
            "pos": "v.",
            "meaning": "挑选；选拔"
          },
          {
            "word": "spaceflight",
            "pos": "n.",
            "meaning": "航天；宇宙飞行"
          },
          {
            "word": "serve",
            "pos": "v.",
            "meaning": "为......工作；服务"
          },
          {
            "word": "deliver",
            "pos": "v.",
            "meaning": "传送；运载"
          },
          {
            "word": "fuel",
            "pos": "n.",
            "meaning": "燃料"
          },
          {
            "word": "supplies",
            "pos": "n.",
            "meaning": "[pl.]补给；补给品"
          },
          {
            "word": "point",
            "pos": "n.",
            "meaning": "时刻；阶段"
          },
          {
            "word": "lab",
            "pos": "n.",
            "meaning": "实验室"
          },
          {
            "word": "take off",
            "pos": "短语",
            "meaning": "起飞"
          },
          {
            "word": "for a while",
            "pos": "短语",
            "meaning": "一段时间"
          },
          {
            "word": "turn out",
            "pos": "短语",
            "meaning": "证明是；结果是"
          },
          {
            "word": "cannot afford to",
            "pos": "短语",
            "meaning": "承担不起(后果)"
          },
          {
            "word": "by mistake",
            "pos": "短语",
            "meaning": "错误地；无意中"
          },
          {
            "word": "daily routine",
            "pos": "短语",
            "meaning": "日常生活；日常工作"
          },
          {
            "word": "space junk",
            "pos": "短语",
            "meaning": "太空垃圾"
          },
          {
            "word": "naked eye",
            "pos": "短语",
            "meaning": "肉眼"
          }
        ]
      },
      {
        "unitNumber": 8,
        "unitName": "Unit 8",
        "words": [
          {
            "word": "mention",
            "pos": "v.",
            "meaning": "提到；说到"
          },
          {
            "word": "tonight",
            "pos": "adv.",
            "meaning": "在今夜；在今晚"
          },
          {
            "word": "frightened",
            "pos": "adj.",
            "meaning": "受惊的；害怕的"
          },
          {
            "word": "throat",
            "pos": "n.",
            "meaning": "咽喉；喉咙"
          },
          {
            "word": "cough",
            "pos": "v.",
            "meaning": "咳嗽"
          },
          {
            "word": "fear",
            "pos": "n.",
            "meaning": "害怕；惧怕"
          },
          {
            "word": "creature",
            "pos": "n.",
            "meaning": "生物"
          },
          {
            "word": "ugly",
            "pos": "adj.",
            "meaning": "丑陋的；难看的"
          },
          {
            "word": "crazy",
            "pos": "adj.",
            "meaning": "不理智的；疯狂的"
          },
          {
            "word": "refuse",
            "pos": "v.",
            "meaning": "拒绝；回绝"
          },
          {
            "word": "emergency",
            "pos": "n.",
            "meaning": "紧急情况"
          },
          {
            "word": "camera",
            "pos": "n.",
            "meaning": "照相机"
          },
          {
            "word": "tent",
            "pos": "n.",
            "meaning": "帐篷"
          },
          {
            "word": "unnecessary",
            "pos": "adj.",
            "meaning": "不需要的；不必要的；多余的"
          },
          {
            "word": "whether",
            "pos": "conj.",
            "meaning": "是否"
          },
          {
            "word": "backward",
            "pos": "adv.",
            "meaning": "朝反方向；倒着"
          },
          {
            "word": "disappoint",
            "pos": "v.",
            "meaning": "使失望"
          },
          {
            "word": "argue",
            "pos": "v.",
            "meaning": "争吵；争辩"
          },
          {
            "word": "keep quiet",
            "pos": "短语",
            "meaning": "保持安静"
          },
          {
            "word": "because of",
            "pos": "短语",
            "meaning": "因为；由于"
          },
          {
            "word": "in fear",
            "pos": "短语",
            "meaning": "恐惧地"
          },
          {
            "word": "landing site",
            "pos": "短语",
            "meaning": "着陆位置；登陆地带"
          },
          {
            "word": "agree with",
            "pos": "短语",
            "meaning": "同意；和......意见一致"
          },
          {
            "word": "disagree with",
            "pos": "短语",
            "meaning": "不同意；不一致"
          },
          {
            "word": "move about",
            "pos": "短语",
            "meaning": "四处走动"
          },
          {
            "word": "in all directions",
            "pos": "短语",
            "meaning": "向四面八方"
          },
          {
            "word": "speed up",
            "pos": "短语",
            "meaning": "加速"
          }
        ]
      }
    ]
  },
  {
    "id": "9A",
    "name": "九上",
    "fullName": "九年级上册",
    "units": [
      {
        "unitNumber": 1,
        "unitName": "Unit 1",
        "words": [
          {
            "word": "outstanding",
            "pos": "adj.",
            "meaning": "优秀的；杰出的"
          },
          {
            "word": "old-fashioned",
            "pos": "adj.",
            "meaning": "陈旧的；过时的"
          },
          {
            "word": "classical",
            "pos": "adj.",
            "meaning": "古典的；经典的"
          },
          {
            "word": "ordinary",
            "pos": "adj.",
            "meaning": "普通的；平凡的"
          },
          {
            "word": "lamp",
            "pos": "n.",
            "meaning": "灯"
          },
          {
            "word": "poet",
            "pos": "n.",
            "meaning": "诗人"
          },
          {
            "word": "convinced",
            "pos": "adj.",
            "meaning": "坚信的；确信的"
          },
          {
            "word": "philosopher",
            "pos": "n.",
            "meaning": "哲学家"
          },
          {
            "word": "dramatist",
            "pos": "n.",
            "meaning": "剧作家"
          },
          {
            "word": "judgement",
            "pos": "n.",
            "meaning": "看法；意见；评价"
          },
          {
            "word": "evaluation",
            "pos": "n.",
            "meaning": "评价；评估"
          },
          {
            "word": "consider",
            "pos": "v.",
            "meaning": "认为；觉得"
          },
          {
            "word": "background",
            "pos": "n.",
            "meaning": "背景"
          },
          {
            "word": "significant",
            "pos": "adj.",
            "meaning": "有重大意义的；显著的"
          },
          {
            "word": "milestone",
            "pos": "n.",
            "meaning": "重要事件；里程碑"
          },
          {
            "word": "manage",
            "pos": "v.",
            "meaning": "完成（困难的事）"
          },
          {
            "word": "impact",
            "pos": "n.",
            "meaning": "巨大影响；强大作用"
          },
          {
            "word": "truth",
            "pos": "n.",
            "meaning": "真理"
          },
          {
            "word": "concentrated",
            "pos": "adj.",
            "meaning": "全神贯注的；全力以赴的"
          },
          {
            "word": "belief",
            "pos": "n.",
            "meaning": "相信"
          },
          {
            "word": "with something in mind",
            "pos": "短语",
            "meaning": "考虑到..."
          },
          {
            "word": "in addition to",
            "pos": "短语",
            "meaning": "除...之外"
          },
          {
            "word": "be fond of",
            "pos": "短语",
            "meaning": "喜爱"
          },
          {
            "word": "reach for",
            "pos": "短语",
            "meaning": "伸手去拿"
          },
          {
            "word": "fight for",
            "pos": "短语",
            "meaning": "为...作斗争"
          }
        ]
      },
      {
        "unitNumber": 2,
        "unitName": "Unit 2",
        "words": [
          {
            "word": "firm",
            "pos": "adj.",
            "meaning": "牢固的；坚硬的"
          },
          {
            "word": "ignorance",
            "pos": "n.",
            "meaning": "无知"
          },
          {
            "word": "application",
            "pos": "n.",
            "meaning": "（尤指理论、发现等的）应用"
          },
          {
            "word": "fancy",
            "pos": "adj.",
            "meaning": "精致的；绚丽的"
          },
          {
            "word": "satisfied",
            "pos": "adj.",
            "meaning": "满意的；满足的"
          },
          {
            "word": "prince",
            "pos": "n.",
            "meaning": "王子"
          },
          {
            "word": "displace",
            "pos": "v.",
            "meaning": "排出；挤出；取代；替代"
          },
          {
            "word": "fool",
            "pos": "v.",
            "meaning": "欺骗；愚弄"
          },
          {
            "word": "prison",
            "pos": "n.",
            "meaning": "监狱；牢狱"
          },
          {
            "word": "wire",
            "pos": "n.",
            "meaning": "金属丝；电线"
          },
          {
            "word": "prove",
            "pos": "v.",
            "meaning": "证明；证实"
          },
          {
            "word": "hardly",
            "pos": "adv.",
            "meaning": "几乎不；几乎没有"
          },
          {
            "word": "balanced",
            "pos": "adj.",
            "meaning": "保持(或显示)平衡的"
          },
          {
            "word": "reject",
            "pos": "v.",
            "meaning": "拒绝接受；不予考虑"
          },
          {
            "word": "thus",
            "pos": "adv.",
            "meaning": "因此；如此"
          },
          {
            "word": "be satisfied with",
            "pos": "短语",
            "meaning": "对...感到满足"
          },
          {
            "word": "fill... with",
            "pos": "短语",
            "meaning": "充满；装满"
          },
          {
            "word": "run over",
            "pos": "短语",
            "meaning": "溢出"
          },
          {
            "word": "go straight to",
            "pos": "短语",
            "meaning": "直奔"
          },
          {
            "word": "lightning rod",
            "pos": "短语",
            "meaning": "避雷针"
          }
        ]
      },
      {
        "unitNumber": 3,
        "unitName": "Unit 3",
        "words": [
          {
            "word": "indeed",
            "pos": "adv.",
            "meaning": "确实(强调肯定的陈述或答复)"
          },
          {
            "word": "match",
            "pos": "n.",
            "meaning": "火柴"
          },
          {
            "word": "shame",
            "pos": "n.",
            "meaning": "令人惋惜的事；让人遗憾的事"
          },
          {
            "word": "remove",
            "pos": "v.",
            "meaning": "去掉"
          },
          {
            "word": "lower",
            "pos": "v.",
            "meaning": "把...放低"
          },
          {
            "word": "practice",
            "pos": "n.",
            "meaning": "实践；实际行动"
          },
          {
            "word": "decision",
            "pos": "n.",
            "meaning": "决定"
          },
          {
            "word": "cheat",
            "pos": "v.",
            "meaning": "欺骗；蒙骗"
          },
          {
            "word": "strengthen",
            "pos": "v.",
            "meaning": "加强；增强；巩固"
          },
          {
            "word": "fold",
            "pos": "v.",
            "meaning": "折叠"
          },
          {
            "word": "repetition",
            "pos": "n.",
            "meaning": "重复"
          },
          {
            "word": "pardon",
            "pos": "exclamation",
            "meaning": "(用于请求别人重复某事)请再说一遍"
          },
          {
            "word": "vacation",
            "pos": "n.",
            "meaning": "假期"
          },
          {
            "word": "somehow",
            "pos": "adv.",
            "meaning": "不知为什么"
          },
          {
            "word": "awkward",
            "pos": "adj.",
            "meaning": "令人尴尬的"
          },
          {
            "word": "laughter",
            "pos": "n.",
            "meaning": "笑；笑声"
          },
          {
            "word": "tear",
            "pos": "n.",
            "meaning": "眼泪"
          },
          {
            "word": "with admiration",
            "pos": "短语",
            "meaning": "钦佩地；赞赏地"
          },
          {
            "word": "right and wrong",
            "pos": "短语",
            "meaning": "是非"
          },
          {
            "word": "fresh in one's memory",
            "pos": "短语",
            "meaning": "记忆犹新"
          },
          {
            "word": "bed sheet",
            "pos": "短语",
            "meaning": "床单"
          }
        ]
      },
      {
        "unitNumber": 4,
        "unitName": "Unit 4",
        "words": [
          {
            "word": "manage",
            "pos": "v.",
            "meaning": "明智地使用(金钱、时间、信息等)"
          },
          {
            "word": "pressure",
            "pos": "n.",
            "meaning": "心理压力；紧张"
          },
          {
            "word": "addicted",
            "pos": "adj.",
            "meaning": "上瘾的"
          },
          {
            "word": "bullying",
            "pos": "n.",
            "meaning": "霸凌；仗势作恶"
          },
          {
            "word": "charge",
            "pos": "n.",
            "meaning": "职责；责任"
          },
          {
            "word": "awful",
            "pos": "adj.",
            "meaning": "很坏的；极讨厌的"
          },
          {
            "word": "focus",
            "pos": "v.",
            "meaning": "集中(注意力)"
          },
          {
            "word": "affect",
            "pos": "v.",
            "meaning": "影响"
          },
          {
            "word": "hate",
            "pos": "v.",
            "meaning": "厌恶；讨厌"
          },
          {
            "word": "embarrassed",
            "pos": "adj.",
            "meaning": "窘迫的；尴尬的"
          },
          {
            "word": "mad",
            "pos": "adj.",
            "meaning": "很生气"
          },
          {
            "word": "mess",
            "pos": "v.",
            "meaning": "弄脏；弄乱"
          },
          {
            "word": "radio",
            "pos": "n.",
            "meaning": "广播"
          },
          {
            "word": "ashamed",
            "pos": "adj.",
            "meaning": "惭愧；羞愧"
          },
          {
            "word": "respond",
            "pos": "v.",
            "meaning": "（口头或书面）回答"
          },
          {
            "word": "sympathy",
            "pos": "n.",
            "meaning": "同情"
          },
          {
            "word": "section",
            "pos": "n.",
            "meaning": "部分"
          },
          {
            "word": "newspaper",
            "pos": "n.",
            "meaning": "报纸"
          },
          {
            "word": "operate",
            "pos": "v.",
            "meaning": "运营；管理"
          },
          {
            "word": "helpline",
            "pos": "n.",
            "meaning": "服务热线(提供咨询和信息的电话)"
          },
          {
            "word": "click",
            "pos": "n.",
            "meaning": "（对鼠标的）点击"
          },
          {
            "word": "get addicted to",
            "pos": "短语",
            "meaning": "对...上瘾；沉溺于..."
          },
          {
            "word": "be in charge of",
            "pos": "短语",
            "meaning": "负责"
          },
          {
            "word": "focus on",
            "pos": "短语",
            "meaning": "集中"
          },
          {
            "word": "drive somebody mad",
            "pos": "短语",
            "meaning": "使某人发狂"
          },
          {
            "word": "mess something up",
            "pos": "短语",
            "meaning": "弄脏；弄乱"
          },
          {
            "word": "hit it off with somebody",
            "pos": "短语",
            "meaning": "和某人投缘"
          },
          {
            "word": "fall out with somebody",
            "pos": "短语",
            "meaning": "与某人闹翻"
          },
          {
            "word": "feel ashamed of",
            "pos": "短语",
            "meaning": "感到羞耻"
          },
          {
            "word": "advice column",
            "pos": "短语",
            "meaning": "(报纸或杂志的)答问专栏"
          },
          {
            "word": "agony aunt",
            "pos": "短语",
            "meaning": "(报纸或杂志的)答问专栏作者"
          }
        ]
      },
      {
        "unitNumber": 5,
        "unitName": "Unit 5",
        "words": [
          {
            "word": "director",
            "pos": "n.",
            "meaning": "（电影、戏剧等的)导演"
          },
          {
            "word": "studio",
            "pos": "n.",
            "meaning": "（广播、电视的）演播室"
          },
          {
            "word": "contestant",
            "pos": "n.",
            "meaning": "比赛者；竞争者"
          },
          {
            "word": "upon",
            "pos": "prep.",
            "meaning": "(同on) 在...上"
          },
          {
            "word": "zone",
            "pos": "n.",
            "meaning": "区域"
          },
          {
            "word": "outdoors",
            "pos": "adv.",
            "meaning": "在户外；在野外"
          },
          {
            "word": "conduct",
            "pos": "v.",
            "meaning": "实施"
          },
          {
            "word": "concert",
            "pos": "n.",
            "meaning": "音乐会；演奏会"
          },
          {
            "word": "gain",
            "pos": "v.",
            "meaning": "获得"
          },
          {
            "word": "recommendation",
            "pos": "n.",
            "meaning": "推荐；介绍"
          },
          {
            "word": "plot",
            "pos": "n.",
            "meaning": "故事情节"
          },
          {
            "word": "calm",
            "pos": "v.",
            "meaning": "使平静"
          },
          {
            "word": "snowboarding",
            "pos": "n.",
            "meaning": "滑雪板运动"
          },
          {
            "word": "challenging",
            "pos": "adj.",
            "meaning": "挑战性的；考验能力的"
          },
          {
            "word": "aim",
            "pos": "n.",
            "meaning": "目的；目标"
          },
          {
            "word": "various",
            "pos": "adj.",
            "meaning": "各种不同的；各种各样的"
          },
          {
            "word": "lighting operator",
            "pos": "短语",
            "meaning": "灯光师"
          },
          {
            "word": "make-up artist",
            "pos": "短语",
            "meaning": "化妆师"
          },
          {
            "word": "sound operator",
            "pos": "短语",
            "meaning": "音响师"
          },
          {
            "word": "quiz show",
            "pos": "短语",
            "meaning": "智力竞赛节目"
          },
          {
            "word": "reality show",
            "pos": "短语",
            "meaning": "真人秀节目"
          },
          {
            "word": "talent show",
            "pos": "短语",
            "meaning": "才艺表演"
          },
          {
            "word": "talk show",
            "pos": "短语",
            "meaning": "脱口秀"
          },
          {
            "word": "travel show",
            "pos": "短语",
            "meaning": "旅游节目"
          },
          {
            "word": "TV drama",
            "pos": "短语",
            "meaning": "电视连续剧"
          },
          {
            "word": "shine down upon somebody",
            "pos": "短语",
            "meaning": "照在某人身上"
          },
          {
            "word": "pass out",
            "pos": "短语",
            "meaning": "昏迷；失去知觉"
          },
          {
            "word": "time zone",
            "pos": "短语",
            "meaning": "时区"
          },
          {
            "word": "hang out",
            "pos": "短语",
            "meaning": "常去某处"
          },
          {
            "word": "film review",
            "pos": "短语",
            "meaning": "影评"
          },
          {
            "word": "board game",
            "pos": "短语",
            "meaning": "棋类游戏"
          }
        ]
      },
      {
        "unitNumber": 6,
        "unitName": "Unit 6",
        "words": [
          {
            "word": "boil",
            "pos": "v.",
            "meaning": "用沸水煮(或烫洗)"
          },
          {
            "word": "biscuit",
            "pos": "n.",
            "meaning": "饼干"
          },
          {
            "word": "score",
            "pos": "n.",
            "meaning": "分数；得分"
          },
          {
            "word": "tofu",
            "pos": "n.",
            "meaning": "豆腐"
          },
          {
            "word": "stuff",
            "pos": "n.",
            "meaning": "东西"
          },
          {
            "word": "overweight",
            "pos": "adj.",
            "meaning": "超重的"
          },
          {
            "word": "sugary",
            "pos": "adj.",
            "meaning": "含糖的"
          },
          {
            "word": "menu",
            "pos": "n.",
            "meaning": "菜单"
          },
          {
            "word": "cucumber",
            "pos": "n.",
            "meaning": "黄瓜"
          },
          {
            "word": "carrot",
            "pos": "n.",
            "meaning": "胡萝卜"
          },
          {
            "word": "cabbage",
            "pos": "n.",
            "meaning": "甘蓝；卷心菜"
          },
          {
            "word": "preference",
            "pos": "n.",
            "meaning": "偏爱；爱好"
          },
          {
            "word": "waiter",
            "pos": "n.",
            "meaning": "服务员"
          },
          {
            "word": "sweat",
            "pos": "n.",
            "meaning": "汗水"
          },
          {
            "word": "soil",
            "pos": "n.",
            "meaning": "土壤"
          },
          {
            "word": "welcoming",
            "pos": "adj.",
            "meaning": "令人感到惬意的"
          },
          {
            "word": "gentle",
            "pos": "adj.",
            "meaning": "温和的"
          },
          {
            "word": "whisper",
            "pos": "v.",
            "meaning": "低语；私语"
          },
          {
            "word": "tend",
            "pos": "v.",
            "meaning": "照料；照管"
          },
          {
            "word": "fizzy drink",
            "pos": "短语",
            "meaning": "起泡饮料"
          },
          {
            "word": "fried food",
            "pos": "短语",
            "meaning": "油炸食品"
          },
          {
            "word": "a balanced diet",
            "pos": "短语",
            "meaning": "均衡的饮食"
          },
          {
            "word": "in general",
            "pos": "短语",
            "meaning": "通常；大体上"
          },
          {
            "word": "dairy product",
            "pos": "短语",
            "meaning": "乳制品"
          },
          {
            "word": "get through",
            "pos": "短语",
            "meaning": "度过；通过"
          },
          {
            "word": "would rather",
            "pos": "短语",
            "meaning": "宁愿；更喜欢"
          },
          {
            "word": "remind somebody of...",
            "pos": "短语",
            "meaning": "使某人想起(类似的人、地方、事物等)"
          }
        ]
      },
      {
        "unitNumber": 7,
        "unitName": "Unit 7",
        "words": [
          {
            "word": "associate",
            "pos": "v.",
            "meaning": "联系"
          },
          {
            "word": "humour",
            "pos": "n.",
            "meaning": "幽默；幽默感"
          },
          {
            "word": "fence",
            "pos": "n.",
            "meaning": "栅栏；篱笆"
          },
          {
            "word": "sink",
            "pos": "v.",
            "meaning": "下沉；下陷"
          },
          {
            "word": "yard",
            "pos": "n.",
            "meaning": "码(长度单位，等于0.9144米)"
          },
          {
            "word": "survey",
            "pos": "v.",
            "meaning": "查看；审视"
          },
          {
            "word": "aloud",
            "pos": "adv.",
            "meaning": "大声地"
          },
          {
            "word": "pity",
            "pos": "n.",
            "meaning": "遗憾；可惜"
          },
          {
            "word": "gentleman",
            "pos": "n.",
            "meaning": "彬彬有礼的人；有教养的人"
          },
          {
            "word": "concern",
            "pos": "n.",
            "meaning": "担心；忧虑"
          },
          {
            "word": "sort",
            "pos": "n.",
            "meaning": "种类；类别"
          },
          {
            "word": "spring",
            "pos": "n.",
            "meaning": "活力；朝气"
          },
          {
            "word": "bet",
            "pos": "v.",
            "meaning": "打赌"
          },
          {
            "word": "afterwards",
            "pos": "adv.",
            "meaning": "后来"
          },
          {
            "word": "brief",
            "pos": "adj.",
            "meaning": "简洁的；简单的"
          },
          {
            "word": "journalist",
            "pos": "n.",
            "meaning": "新闻记者"
          },
          {
            "word": "pilot",
            "pos": "n.",
            "meaning": "领航员；引水员"
          },
          {
            "word": "failure",
            "pos": "n.",
            "meaning": "失败"
          },
          {
            "word": "regard",
            "pos": "v.",
            "meaning": "把......视为；看待"
          },
          {
            "word": "first-person point of view",
            "pos": "短语",
            "meaning": "第一人称视角"
          },
          {
            "word": "pickup",
            "pos": "",
            "meaning": "捡起；重新开始"
          },
          {
            "word": "carry on with something",
            "pos": "短语",
            "meaning": "继续做某事；坚持干某事"
          },
          {
            "word": "go on",
            "pos": "短语",
            "meaning": "继续下去；持续"
          },
          {
            "word": "be particular about",
            "pos": "短语",
            "meaning": "讲究；挑剔"
          },
          {
            "word": "get tired",
            "pos": "短语",
            "meaning": "变得疲倦"
          },
          {
            "word": "with a spring in one's step",
            "pos": "短语",
            "meaning": "迈着轻快的步伐"
          },
          {
            "word": "public speaker",
            "pos": "短语",
            "meaning": "发言人；演讲者"
          },
          {
            "word": "make a fortune",
            "pos": "短语",
            "meaning": "发财；赚大钱"
          },
          {
            "word": "pay... back",
            "pos": "短语",
            "meaning": "(向某人)还钱"
          }
        ]
      },
      {
        "unitNumber": 8,
        "unitName": "Unit 8",
        "words": [
          {
            "word": "wallet",
            "pos": "n.",
            "meaning": "钱包"
          },
          {
            "word": "possession",
            "pos": "n.",
            "meaning": "私人物品；个人财产"
          },
          {
            "word": "knee",
            "pos": "n.",
            "meaning": "膝；膝盖"
          },
          {
            "word": "scarf",
            "pos": "n.",
            "meaning": "围巾"
          },
          {
            "word": "cash",
            "pos": "n.",
            "meaning": "现金"
          },
          {
            "word": "scissors",
            "pos": "n.",
            "meaning": "[pl.] 剪刀"
          },
          {
            "word": "chain",
            "pos": "n.",
            "meaning": "链子"
          },
          {
            "word": "display",
            "pos": "n.",
            "meaning": "陈列；展览"
          },
          {
            "word": "shelf",
            "pos": "n.",
            "meaning": "架子；搁板"
          },
          {
            "word": "bill",
            "pos": "n.",
            "meaning": "账单"
          },
          {
            "word": "handmade",
            "pos": "adj.",
            "meaning": "手工制作的"
          },
          {
            "word": "mutton",
            "pos": "n.",
            "meaning": "羊肉"
          },
          {
            "word": "oven",
            "pos": "n.",
            "meaning": "烤箱"
          },
          {
            "word": "lie",
            "pos": "v.",
            "meaning": "平放"
          },
          {
            "word": "analysis",
            "pos": "n.",
            "meaning": "(对事物的)分析"
          },
          {
            "word": "conditions",
            "pos": "n.",
            "meaning": "(居住、工作或做事情的)环境"
          },
          {
            "word": "selfless",
            "pos": "adj.",
            "meaning": "无私的"
          },
          {
            "word": "poverty",
            "pos": "n.",
            "meaning": "贫困"
          },
          {
            "word": "handwritten",
            "pos": "adj.",
            "meaning": "手写的"
          },
          {
            "word": "degree",
            "pos": "n.",
            "meaning": "度(温度单位)"
          },
          {
            "word": "flu",
            "pos": "n.",
            "meaning": "流感"
          },
          {
            "word": "pale",
            "pos": "adj.",
            "meaning": "苍白的"
          },
          {
            "word": "earn",
            "pos": "v.",
            "meaning": "挣得；赚得"
          },
          {
            "word": "upstairs",
            "pos": "adv.",
            "meaning": "在(或向)楼上"
          },
          {
            "word": "freeze",
            "pos": "v.",
            "meaning": "(使)冻结；结冰"
          },
          {
            "word": "porridge",
            "pos": "n.",
            "meaning": "粥"
          },
          {
            "word": "pass something down",
            "pos": "短语",
            "meaning": "使......世代相传"
          },
          {
            "word": "fix one's eyes on",
            "pos": "短语",
            "meaning": "凝视(某人)"
          },
          {
            "word": "a set of",
            "pos": "短语",
            "meaning": "一套；一副；一组"
          },
          {
            "word": "take away",
            "pos": "短语",
            "meaning": "带走；记住"
          },
          {
            "word": "photo album",
            "pos": "短语",
            "meaning": "相册"
          },
          {
            "word": "turn out",
            "pos": "短语",
            "meaning": "结果是"
          },
          {
            "word": "ivy vine",
            "pos": "短语",
            "meaning": "常青藤"
          }
        ]
      }
    ]
  }
];
