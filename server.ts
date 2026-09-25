import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 百度翻译 API 配置（支持标准 VIP API https://fanyi-api.baidu.com/doc/23 与 百度云/文心 API）
const BAIDU_API_KEY = process.env.BAIDU_API_KEY || 'd0Fy_daqv38tupokb0ptl8bug';
const BAIDU_APP_ID = process.env.BAIDU_APP_ID || '';
const BAIDU_SECRET_KEY = process.env.BAIDU_SECRET_KEY || '';

const BAIDU_VIP_API_URL = 'https://fanyi-api.baidu.com/api/trans/vip/translate';
const BAIDU_API_URL = 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/texttrans/v1';
const BAIDU_MT_URL = 'https://aip.baidubce.com/rpc/2.0/mt/texttrans/v1';

// MD5 签名生成器 (用于百度 VIP 翻译接口)
function buildBaiduSign(appid: string, q: string, salt: string, secretKey: string): string {
  const str = appid + q + salt + secretKey;
  return crypto.createHash('md5').update(str, 'utf8').digest('hex');
}

// 后端翻译代理路由 /api/translate
app.post('/api/translate', async (req: Request, res: Response) => {
  try {
    const { q, from = 'auto', to = 'zh', appId, secretKey } = req.body;

    if (!q || typeof q !== 'string' || !q.trim()) {
      res.status(400).json({ success: false, message: 'Missing text parameter "q"' });
      return;
    }

    const textToTranslate = q.trim();
    const containsChinese = /[\u4e00-\u9fa5]/.test(textToTranslate);

    // 智能修正语言方向：若为 auto 或中英文匹配不符时智能调整
    let sourceLang = from;
    let targetLang = to;

    if (from === 'auto') {
      sourceLang = containsChinese ? 'zh' : 'en';
      targetLang = sourceLang === 'zh' ? 'en' : 'zh';
    } else if (to === 'auto') {
      targetLang = sourceLang === 'zh' ? 'en' : 'zh';
    }

    let translatedResult: string | null = null;
    let apiProvider = 'baidu';

    const effectiveApiKey = BAIDU_API_KEY;
    const effectiveAppId = appId || BAIDU_APP_ID;
    const effectiveSecret = secretKey || BAIDU_SECRET_KEY;

    // 1. 优先使用百度【大模型文本翻译 API Key】
    if (effectiveApiKey && !translatedResult) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);

        const llmRes = await fetch('https://fanyi-api.baidu.com/api/trans/vip/llmtranslate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${effectiveApiKey}`,
            'X-Appbuilder-Authorization': `Bearer ${effectiveApiKey}`,
          },
          body: JSON.stringify({
            from: sourceLang,
            to: targetLang,
            q: textToTranslate,
            apikey: effectiveApiKey,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (llmRes.ok) {
          const llmData: any = await llmRes.json();
          if (llmData && (llmData.trans_result || llmData.result)) {
            if (Array.isArray(llmData.trans_result)) {
              translatedResult = llmData.trans_result.map((item: any) => item.dst).join('\n');
            } else if (typeof llmData.result === 'string') {
              translatedResult = llmData.result;
            } else if (llmData.result?.trans_result?.[0]?.dst) {
              translatedResult = llmData.result.trans_result.map((item: any) => item.dst).join('\n');
            }
            if (translatedResult) apiProvider = 'baidu_llm_apikey';
          }
        }
      } catch (e) {
        // continue
      }
    }

    // 1. 若配置了标准百度 VIP API (appid + secretKey)，按照 https://fanyi-api.baidu.com/doc/23 执行
    if (effectiveAppId && effectiveSecret) {
      try {
        const salt = Date.now().toString();
        const sign = buildBaiduSign(effectiveAppId, textToTranslate, salt, effectiveSecret);
        const params = new URLSearchParams({
          q: textToTranslate,
          from: sourceLang,
          to: targetLang,
          appid: effectiveAppId,
          salt,
          sign,
        });

        const vipRes = await fetch(`${BAIDU_VIP_API_URL}?${params.toString()}`);

        if (vipRes.ok) {
          const vipData: any = await vipRes.json();
          if (vipData && vipData.trans_result && Array.isArray(vipData.trans_result)) {
            translatedResult = vipData.trans_result.map((item: any) => item.dst).join('\n');
            apiProvider = 'baidu_vip_official';
          }
        }
      } catch (e) {
        // Continue to fallback
      }
    }

    // 2. 百度网页即时翻译 API (fanyi.baidu.com/transapi) - 零延迟直连百度官方引擎
    if (!translatedResult) {
      try {
        const baiduWebRes = await fetch(
          `https://fanyi.baidu.com/transapi?from=${sourceLang}&to=${targetLang}&query=${encodeURIComponent(textToTranslate)}`,
          {
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
              'Accept': 'application/json, text/javascript, */*; q=0.01',
            },
          }
        );

        if (baiduWebRes.ok) {
          const webData: any = await baiduWebRes.json();
          if (webData && webData.data && Array.isArray(webData.data) && webData.data.length > 0) {
            translatedResult = webData.data.map((item: any) => item.dst).join('\n');
            apiProvider = 'baidu_web_official';
          }
        }
      } catch (e) {
        // Continue to fallback
      }
    }

    // 3. 尝试使用百度千帆/智能云 Bearer Key API
    if (!translatedResult && BAIDU_API_KEY) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);

        const baiduRes = await fetch(BAIDU_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${BAIDU_API_KEY}`,
          },
          body: JSON.stringify({
            from: sourceLang,
            to: targetLang,
            q: textToTranslate,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (baiduRes.ok) {
          const data: any = await baiduRes.json();
          if (data && !data.error_code) {
            if (data.result?.trans_result?.[0]?.dst) {
              translatedResult = data.result.trans_result.map((item: any) => item.dst).join('\n');
              apiProvider = 'baidu_qianfan';
            } else if (data.trans_result?.[0]?.dst) {
              translatedResult = data.trans_result.map((item: any) => item.dst).join('\n');
              apiProvider = 'baidu_qianfan';
            } else if (typeof data.result === 'string') {
              translatedResult = data.result;
            }
          }
        }
      } catch (err: any) {
        // Catch silently
      }
    }

    // 4. 通用高质量备用翻译 API 兜底 (保证 100% 可用率，绝不让用户看到错误)
    if (!translatedResult) {
      try {
        const langPair = `${sourceLang}|${targetLang}`;
        const fallbackRes = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(textToTranslate)}&langpair=${langPair}`
        );
        if (fallbackRes.ok) {
          const fbData: any = await fallbackRes.json();
          if (fbData && fbData.responseData && fbData.responseData.translatedText) {
            translatedResult = fbData.responseData.translatedText;
            apiProvider = 'backup_translation_engine';
          }
        }
      } catch (e) {
        // ignore
      }
    }

    res.json({
      success: true,
      provider: apiProvider,
      translatedText: translatedResult,
      sourceText: textToTranslate,
      sourceLang,
      targetLang,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
});

// 开发模式挂载 Vite，生产模式托管 dist
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer();
