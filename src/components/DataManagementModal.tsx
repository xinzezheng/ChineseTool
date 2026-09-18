import React, { useState } from 'react';
import { Article, GradeType, VolumeType, ArticleGenre, SevenKnowledgeCategories } from '../types';
import { 
  X, 
  Upload, 
  Download, 
  Plus, 
  FileText, 
  Sparkles, 
  Check, 
  AlertCircle,
  Code2,
  Trash2
} from 'lucide-react';
import { GRADE_CONFIGS, VOLUME_CONFIGS } from '../data/defaultArticles';
import { displayBookTitle } from '../utils/format';

interface DataManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onImportArticles: (newArticles: Article[]) => void;
  onAddArticle: (article: Article) => void;
  onResetDefaults: () => void;
}

export const DataManagementModal: React.FC<DataManagementModalProps> = ({
  isOpen,
  onClose,
  articles,
  onImportArticles,
  onAddArticle,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'import' | 'manual' | 'export'>('import');
  const [jsonInput, setJsonInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Manual form state
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [dynasty, setDynasty] = useState('唐代');
  const [grade, setGrade] = useState<GradeType>('grade8');
  const [volume, setVolume] = useState<VolumeType>('vol1');
  const [genre, setGenre] = useState<ArticleGenre>('叙事名篇');
  const [intro, setIntro] = useState('');
  const [paragraphsText, setParagraphsText] = useState('');
  
  // Seven categories quick input
  const [tongjiaInput, setTongjiaInput] = useState('');     // 格式: 字|本字|释义|例句
  const [gujinInput, setGujinInput] = useState('');         // 格式: 词|古义|今义|例句
  const [huoyongInput, setHuoyongInput] = useState('');     // 格式: 词|类型|释义|例句
  const [jushiInput, setJushiInput] = useState('');         // 格式: 类型|例句|译文|解析

  if (!isOpen) return null;

  const handleJsonImport = () => {
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const parsed = JSON.parse(jsonInput);
      const listToImport: Article[] = Array.isArray(parsed) ? parsed : [parsed];

      // Basic validation
      for (const item of listToImport) {
        if (!item.title || !item.grade || !item.volume) {
          throw new Error('导入篇章必须包含 title、grade 和 volume 属性！');
        }
        if (!item.knowledge) {
          item.knowledge = {
            tongjia: [],
            gujin: [],
            yiciDuoyi: [],
            cileiHuoyong: [],
            wenyanXuci: [],
            teshuJushi: [],
            gudingJiegou: [],
            shengciZhuyin: [],
          };
        }
        if (!item.sentencePairs) {
          item.sentencePairs = [];
        }
      }

      onImportArticles(listToImport);
      setSuccessMsg(`成功导入 ${listToImport.length} 篇文言篇章与知识点！`);
      setJsonInput('');
    } catch (err: any) {
      setErrorMsg(err?.message || 'JSON 格式解析失败，请检查语法规范');
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('请填写篇章标题！');
      return;
    }

    const paragraphs = paragraphsText
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);

    // Parse simple 7-categories inputs
    const parsedTongjia = tongjiaInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const parts = line.split('|');
        return {
          id: `custom-tj-${Date.now()}-${idx}`,
          char: parts[0]?.trim() || '',
          originalChar: parts[1]?.trim() || '',
          meaning: parts[2]?.trim() || '',
          sentence: parts[3]?.trim() || '',
        };
      })
      .filter((item) => item.char && item.originalChar);

    const parsedGujin = gujinInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const parts = line.split('|');
        return {
          id: `custom-gj-${Date.now()}-${idx}`,
          word: parts[0]?.trim() || '',
          ancientMeaning: parts[1]?.trim() || '',
          modernMeaning: parts[2]?.trim() || '',
          sentence: parts[3]?.trim() || '',
        };
      })
      .filter((item) => item.word);

    const parsedHuoyong = huoyongInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const parts = line.split('|');
        return {
          id: `custom-ch-${Date.now()}-${idx}`,
          word: parts[0]?.trim() || '',
          type: parts[1]?.trim() || '名词作动词',
          usageMeaning: parts[2]?.trim() || '',
          sentence: parts[3]?.trim() || '',
        };
      })
      .filter((item) => item.word);

    const parsedJushi = jushiInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const parts = line.split('|');
        return {
          id: `custom-ts-${Date.now()}-${idx}`,
          type: (parts[0]?.trim() as any) || '倒装句',
          sentence: parts[1]?.trim() || '',
          translation: parts[2]?.trim() || '',
          analysis: parts[3]?.trim() || '',
        };
      })
      .filter((item) => item.sentence);

    const newArticle: Article = {
      id: `custom-art-${Date.now()}`,
      title,
      author: author || '佚名',
      dynasty: dynasty || '未知',
      grade,
      volume,
      genre,
      intro: intro || '文言名篇精选',
      paragraphs: paragraphs.length > 0 ? paragraphs : [title],
      sentencePairs: paragraphs.map((p, idx) => ({
        id: `sp-${Date.now()}-${idx}`,
        original: p,
        translation: '',
      })),
      knowledge: {
        tongjia: parsedTongjia,
        gujin: parsedGujin,
        yiciDuoyi: [],
        cileiHuoyong: parsedHuoyong,
        wenyanXuci: [],
        teshuJushi: parsedJushi,
        gudingJiegou: [],
        shengciZhuyin: [],
      },
      isCustom: true,
    };

    onAddArticle(newArticle);
    setSuccessMsg(`篇章《${title}》已成功收录！`);
    setTitle('');
    setIntro('');
    setParagraphsText('');
    setTongjiaInput('');
    setGujinInput('');
    setHuoyongInput('');
    setJushiInput('');
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(articles, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `文言雅筑_初中文言知识库备份_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FAF7F2] border border-[#DDD3C4] rounded-xl max-w-3xl w-full shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-[#F4ECE0] px-6 py-4 border-b border-[#DDD3C4] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-md bg-[#A33526] text-white flex items-center justify-center font-classical font-bold text-lg border border-white/40 shadow-xs shrink-0">
              录
            </span>
            <div>
              <h3 className="font-classical font-bold text-lg text-[#2A2622]">
                文言篇章与七大知识分类录入中心
              </h3>
              <p className="text-xs text-[#7A7063] font-serif">
                支持批量粘贴导入或手动录入文言文与通假、古今、多义等七类知识点
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-[#7A7063] hover:text-[#2A2622] p-1 rounded hover:bg-[#EAE0D0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="bg-[#EFE7DA]/60 border-b border-[#DDD3C4] px-6 py-2 flex items-center gap-2">
          <button
            onClick={() => setActiveTab('import')}
            className={`px-3 py-1.5 text-xs font-serif rounded transition-colors ${
              activeTab === 'import'
                ? 'bg-white text-[#2A2622] font-semibold shadow-xs'
                : 'text-[#6E6356] hover:bg-[#E5DAC8]'
            }`}
          >
            批量 JSON 导入
          </button>
          <button
            onClick={() => setActiveTab('manual')}
            className={`px-3 py-1.5 text-xs font-serif rounded transition-colors ${
              activeTab === 'manual'
                ? 'bg-white text-[#2A2622] font-semibold shadow-xs'
                : 'text-[#6E6356] hover:bg-[#E5DAC8]'
            }`}
          >
            快速录入新篇章
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`px-3 py-1.5 text-xs font-serif rounded transition-colors ${
              activeTab === 'export'
                ? 'bg-white text-[#2A2622] font-semibold shadow-xs'
                : 'text-[#6E6356] hover:bg-[#E5DAC8]'
            }`}
          >
            备份与模板导出
          </button>
        </div>

        {/* Notifications */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3 bg-green-50 border border-green-200 rounded text-xs text-green-700 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
          
          {/* TAB 1: JSON Import */}
          {activeTab === 'import' && (
            <div className="space-y-3">
              <div className="bg-[#FAF4EB] border border-[#E9DECD] rounded p-3 text-xs text-[#706456] font-serif leading-relaxed">
                <p className="font-semibold text-[#8A5A2B] mb-1">
                  💡 知识库数据导入说明：
                </p>
                <p>
                  当您准备好具体的篇章与七类文言知识时，可直接在下方文本框中粘贴 JSON 数据（单个篇章对象或篇章数组）。系统将自动合并到现有初中知识库中。
                </p>
              </div>

              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='在此粘贴符合格式的 JSON 数据，例如：
[
  {
    "title": "生于忧患，死于安乐",
    "author": "孟子",
    "dynasty": "战国",
    "grade": "grade9",
    "volume": "vol1",
    "genre": "诸子散文",
    "intro": "...",
    "paragraphs": ["舜发于畎亩之中..."],
    "knowledge": {
      "tongjia": [...],
      "gujin": [...],
      ...
    }
  }
]'
                rows={10}
                className="w-full p-3 font-mono text-xs bg-white border border-[#DBD0BF] rounded-lg focus:outline-none focus:border-[#A33526] text-[#292522]"
              />

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const sample = articles.slice(0, 1);
                    setJsonInput(JSON.stringify(sample, null, 2));
                  }}
                  className="text-xs font-serif text-[#8A5A2B] hover:underline flex items-center gap-1"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  填入《{articles[0]?.title}》七类数据模板示例
                </button>

                <button
                  onClick={handleJsonImport}
                  disabled={!jsonInput.trim()}
                  className="px-4 py-2 text-xs font-serif font-medium bg-[#A33526] hover:bg-[#8F2E21] text-white rounded transition-colors disabled:opacity-50 flex items-center gap-1.5 shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  确认导入到知识库
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Manual Fast Input */}
          {activeTab === 'manual' && (
            <form onSubmit={handleManualSubmit} className="space-y-4 text-xs font-serif">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#665D52] mb-1 font-semibold">篇章名称 *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="如：马说、小石潭记"
                    className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                  />
                </div>
                <div>
                  <label className="block text-[#665D52] mb-1 font-semibold">作者</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="如：韩愈"
                    className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                  />
                </div>
                <div>
                  <label className="block text-[#665D52] mb-1 font-semibold">朝代</label>
                  <input
                    type="text"
                    value={dynasty}
                    onChange={(e) => setDynasty(e.target.value)}
                    placeholder="如：唐代、宋代"
                    className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#665D52] mb-1 font-semibold">年级归属</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value as GradeType)}
                    className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                  >
                    <option value="grade7">七年级 (初一)</option>
                    <option value="grade8">八年级 (初二)</option>
                    <option value="grade9">九年级 (初三)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#665D52] mb-1 font-semibold">分卷</label>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value as VolumeType)}
                    className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                  >
                    <option value="vol1">上册 (秋季卷)</option>
                    <option value="vol2">下册 (春季卷)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#665D52] mb-1 font-semibold">文章体裁</label>
                  <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value as ArticleGenre)}
                    className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                  >
                    <option value="叙事名篇">叙事名篇</option>
                    <option value="山水游记">山水游记</option>
                    <option value="抒怀言志">抒怀言志</option>
                    <option value="乐府民歌">乐府民歌</option>
                    <option value="哲理寓言">哲理寓言</option>
                    <option value="诸子散文">诸子散文</option>
                    <option value="经典诗歌">经典诗歌</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#665D52] mb-1 font-semibold">篇章题解 / 导言</label>
                <input
                  type="text"
                  value={intro}
                  onChange={(e) => setIntro(e.target.value)}
                  placeholder="简述文章作者主旨、创作背景等"
                  className="w-full px-3 py-1.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                />
              </div>

              <div>
                <label className="block text-[#665D52] mb-1 font-semibold">原文正文（换行分段）</label>
                <textarea
                  rows={4}
                  value={paragraphsText}
                  onChange={(e) => setParagraphsText(e.target.value)}
                  placeholder="粘贴文言文正文..."
                  className="w-full p-2.5 bg-white border border-[#DCD1C0] rounded text-xs focus:outline-none focus:border-[#A33526]"
                />
              </div>

              {/* Quick Seven categories inputs */}
              <div className="border-t border-[#E8DFC9] pt-3 space-y-3">
                <p className="font-semibold text-[#8A5A2B]">七类知识快速录入（每行一条，使用“|”竖线分隔）：</p>
                
                <div>
                  <label className="block text-[#706657] mb-0.5">
                    1. 通假字 <span className="text-gray-400 font-normal">格式: 原字|本字|释义|例句</span>
                  </label>
                  <input
                    type="text"
                    value={tongjiaInput}
                    onChange={(e) => setTongjiaInput(e.target.value)}
                    placeholder="食|饲|喂养|食马者不知其能千里而食也"
                    className="w-full px-2.5 py-1 bg-white border border-[#DCD1C0] rounded text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[#706657] mb-0.5">
                    2. 古今异义 <span className="text-gray-400 font-normal">格式: 词语|古义|今义|例句</span>
                  </label>
                  <input
                    type="text"
                    value={gujinInput}
                    onChange={(e) => setGujinInput(e.target.value)}
                    placeholder="安求|怎么、哪里|平安|安求其能千里也"
                    className="w-full px-2.5 py-1 bg-white border border-[#DCD1C0] rounded text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[#706657] mb-0.5">
                    4. 词类活用 <span className="text-gray-400 font-normal">格式: 词语|类型|释义|例句</span>
                  </label>
                  <input
                    type="text"
                    value={huoyongInput}
                    onChange={(e) => setHuoyongInput(e.target.value)}
                    placeholder="策|名词作动词|用鞭子打|策之不以其道"
                    className="w-full px-2.5 py-1 bg-white border border-[#DCD1C0] rounded text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[#706657] mb-0.5">
                    5. 特殊句式 <span className="text-gray-400 font-normal">格式: 句式类型|例句|译文|解析</span>
                  </label>
                  <input
                    type="text"
                    value={jushiInput}
                    onChange={(e) => setJushiInput(e.target.value)}
                    placeholder="倒装句|马之千里者|日行千里的马|定语后置标志"
                    className="w-full px-2.5 py-1 bg-white border border-[#DCD1C0] rounded text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A33526] hover:bg-[#8F2E21] text-white rounded font-serif text-xs font-semibold shadow-sm flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  保存并加入课标库
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: Export & Reset */}
          {activeTab === 'export' && (
            <div className="space-y-4 font-serif text-xs text-[#5E5447]">
              <div className="p-4 bg-white border border-[#E3D9C9] rounded-lg space-y-2">
                <h4 className="font-semibold text-sm text-[#2A2622]">
                  导出当前全部篇章与文言知识
                </h4>
                <p className="text-gray-500">
                  当前库中共有 {articles.length} 篇文言文。点击下方按钮可下载标准 JSON 文件，包含七大知识分类的完整结构。
                </p>
                <button
                  onClick={handleExportJson}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-[#2B5E52] text-white rounded hover:bg-[#20493F] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  导出完整知识库 JSON 文件
                </button>
              </div>

              <div className="p-4 bg-white border border-[#E3D9C9] rounded-lg space-y-2">
                <h4 className="font-semibold text-sm text-[#A33526]">
                  恢复默认课标篇目
                </h4>
                <p className="text-gray-500">
                  若希望清除自定义篇章或重置为初中统编教材经典内置文篇（《桃花源记》《岳阳楼记》《陋室铭》《爱莲说》《三峡》《木兰诗》《出师表》），可点击此项重置。
                </p>
                <button
                  onClick={() => {
                    if (window.confirm('确定要恢复为内置默认文篇库吗？')) {
                      onResetDefaults();
                      setSuccessMsg('已恢复初始默认课标篇章！');
                    }
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-[#F8EFEF] text-[#A33526] border border-[#E4C5C0] rounded hover:bg-[#F2DFDD] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  重置恢复系统默认篇目
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
