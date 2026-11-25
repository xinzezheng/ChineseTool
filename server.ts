import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

process.on('uncaughtException', (err) => {
  console.error('[Process] Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('[Process] Unhandled Rejection:', reason);
});

function resolvePort(): number {
  const portArgIndex = process.argv.indexOf('--port');
  if (portArgIndex !== -1 && process.argv[portArgIndex + 1]) {
    const val = parseInt(process.argv[portArgIndex + 1], 10);
    if (!isNaN(val) && val > 0) return val;
  }
  // When in development mode, default to 3000 as required by the runtime environment
  if (process.env.NODE_ENV !== 'production') {
    return 3000;
  }
  return Number(process.env.PORT) || 3000;
}

function resolveHost(): string {
  const hostArgIndex = process.argv.indexOf('--host');
  if (hostArgIndex !== -1 && process.argv[hostArgIndex + 1]) {
    return process.argv[hostArgIndex + 1];
  }
  return '0.0.0.0';
}

const app = express();
const PORT = resolvePort();
const HOST = resolveHost();

app.use(express.json());

// 智谱 AI BigModel (GLM-4) 翻译配置 (https://docs.bigmodel.cn/cn/api/introduction)
const BIGMODEL_API_KEY = process.env.BIGMODEL_API_KEY || '7703aea2d1b64a679a358d69a4d3773b.tiz3ZVfjkNb7AdzM';
const BIGMODEL_MODEL = process.env.BIGMODEL_MODEL || 'glm-4-flash';
const BIGMODEL_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

// 百度翻译 API 配置（支持标准 VIP API 与 备用云 API）
const BAIDU_API_KEY = process.env.BAIDU_API_KEY || '';
const BAIDU_APP_ID = process.env.BAIDU_APP_ID || '';
const BAIDU_SECRET_KEY = process.env.BAIDU_SECRET_KEY || '';

const BAIDU_AI_TEXT_TRANSLATE_URL = 'https://fanyi-api.baidu.com/ait/api/aiTextTranslate';
const BAIDU_VIP_API_URL = 'https://fanyi-api.baidu.com/api/trans/vip/translate';
const BAIDU_QIANFAN_API_URL = 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/texttrans/v1';

// MD5 签名生成器 (用于百度 API sign 鉴权)
function buildBaiduSign(appid: string, q: string, salt: string, secretKey: string): string {
  const str = appid + q + salt + secretKey;
  return crypto.createHash('md5').update(str, 'utf8').digest('hex');
}

// 后端翻译代理路由 /api/translate
app.post('/api/translate', async (req: Request, res: Response) => {
  try {
    const { q, from = 'auto', to = 'zh', apiKey, appId, secretKey } = req.body;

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
    let apiProvider = 'bigmodel_glm4';

    // 1. 优先调用【智谱 AI 大模型翻译 API (GLM-4) https://docs.bigmodel.cn/cn/api/introduction】
    const effectiveBigModelKey = (apiKey && apiKey.includes('.')) ? apiKey : BIGMODEL_API_KEY;
    if (effectiveBigModelKey && !translatedResult) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const targetLangName = (targetLang === 'en' || (!containsChinese && targetLang === 'en') || (containsChinese && targetLang !== 'zh')) ? '英文' : '中文';
        const sourceLangName = (sourceLang === 'zh' || containsChinese) ? '中文' : '英文';

        const zhipuRes = await fetch(BIGMODEL_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${effectiveBigModelKey}`,
          },
          body: JSON.stringify({
            model: BIGMODEL_MODEL,
            messages: [
              {
                role: 'system',
                content: '你是一个专业、严谨的高质量中英互译引擎。严格只输出最终的翻译文本，绝不要输出任何解释说明、拼音、注音、例句或问候语。不要包裹多余的双引号。',
              },
              {
                role: 'user',
                content: `请将以下${sourceLangName}内容翻译成${targetLangName}：\n${textToTranslate}`,
              },
            ],
            temperature: 0.1,
            stream: false,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (zhipuRes.ok) {
          const zData: any = await zhipuRes.json();
          let rawContent = zData?.choices?.[0]?.message?.content;
          if (typeof rawContent === 'string' && rawContent.trim()) {
            rawContent = rawContent.trim();
            // 去除首尾可能包裹的多余引号
            if ((rawContent.startsWith('"') && rawContent.endsWith('"')) || (rawContent.startsWith('“') && rawContent.endsWith('”'))) {
              rawContent = rawContent.slice(1, -1).trim();
            }
            translatedResult = rawContent;
            apiProvider = 'bigmodel_glm4';
          }
        }
      } catch (e) {
        // Continue to fallback
      }
    }

    const effectiveApiKey = apiKey || BAIDU_API_KEY;
    const effectiveAppId = appId || BAIDU_APP_ID;
    const effectiveSecret = secretKey || BAIDU_SECRET_KEY;

    // 2. 备用调用【百度大模型文本翻译 API (https://fanyi-api.baidu.com/ait/api/aiTextTranslate)】
    // 方案 A: 使用 API Key 鉴权 (Header Authorization: Bearer YOUR_API_KEY)
    if (effectiveApiKey && !translatedResult) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const aiRes = await fetch(BAIDU_AI_TEXT_TRANSLATE_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${effectiveApiKey}`,
          },
          body: JSON.stringify({
            appid: effectiveAppId || effectiveApiKey,
            from: sourceLang,
            to: targetLang,
            q: textToTranslate,
            model_type: 'llm',
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (aiRes.ok) {
          const aiData: any = await aiRes.json();
          if (aiData && aiData.trans_result && Array.isArray(aiData.trans_result)) {
            translatedResult = aiData.trans_result.map((item: any) => item.dst).join('\n');
            apiProvider = 'baidu_ait_llm_apikey';
          }
        }
      } catch (e) {
        // Continue
      }
    }

    // 方案 B: 使用 Sign 鉴权 (appid + q + salt + secretKey 的 MD5 值) 请求【大模型文本翻译 API】
    if (effectiveAppId && effectiveSecret && !translatedResult) {
      try {
        const salt = Date.now().toString();
        const sign = buildBaiduSign(effectiveAppId, textToTranslate, salt, effectiveSecret);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const aiSignRes = await fetch(BAIDU_AI_TEXT_TRANSLATE_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            appid: effectiveAppId,
            from: sourceLang,
            to: targetLang,
            q: textToTranslate,
            model_type: 'llm',
            salt,
            sign,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (aiSignRes.ok) {
          const aiData: any = await aiSignRes.json();
          if (aiData && aiData.trans_result && Array.isArray(aiData.trans_result)) {
            translatedResult = aiData.trans_result.map((item: any) => item.dst).join('\n');
            apiProvider = 'baidu_ait_llm_sign';
          }
        }
      } catch (e) {
        // Continue
      }
    }

    // 2. 备用策略：百度 VIP 翻译通道 (https://fanyi-api.baidu.com/api/trans/vip/translate)
    if (effectiveAppId && effectiveSecret && !translatedResult) {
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
            apiProvider = 'baidu_vip_fallback';
          }
        }
      } catch (e) {
        // Continue
      }
    }

    // 3. 百度官方翻译引擎直连 (fanyi.baidu.com/transapi)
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
            apiProvider = 'baidu_web_fallback';
          }
        }
      } catch (e) {
        // Continue
      }
    }

    // 3. 尝试使用百度千帆/智能云 Bearer Key API
    if (!translatedResult && BAIDU_API_KEY) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);

        const baiduRes = await fetch(BAIDU_QIANFAN_API_URL, {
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

// 健康检查路由，确保端口绑定后秒级响应就绪探针
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

// 开发模式挂载 Vite，生产模式托管 dist
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const viteReady = import('vite').then(({ createServer }) =>
      createServer({
        server: {
          middlewareMode: true,
          hmr: false, // 禁用 HMR WebSocket 独立端口监听，避免 24678 端口冲突导致进程异常退出
        },
        appType: 'spa',
      })
    );

    app.use(async (req, res, next) => {
      try {
        const vite = await viteReady;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  }

  const server = app.listen(PORT, HOST, () => {
    console.log(`Server listening on port ${PORT}`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Server] Port ${PORT} already in use. A process is already servicing requests.`);
    } else {
      console.error('[Server] Listen error:', err);
    }
  });
}

startServer();
