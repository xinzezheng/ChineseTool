import crypto from 'crypto';

const BAIDU_API_KEY = process.env.BAIDU_API_KEY || 'd0Fy_daqv38tupokb0ptl8bug';
const BAIDU_APP_ID = process.env.BAIDU_APP_ID || '';
const BAIDU_SECRET_KEY = process.env.BAIDU_SECRET_KEY || '';

const BAIDU_VIP_API_URL = 'https://fanyi-api.baidu.com/api/trans/vip/translate';
const BAIDU_LLM_API_URL = 'https://fanyi-api.baidu.com/api/trans/vip/llmtranslate';
const BAIDU_API_URL = 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/texttrans/v1';

// MD5 签名生成器 (用于百度 VIP 通用文本翻译接口)
function buildBaiduSign(appid: string, q: string, salt: string, secretKey: string): string {
  const str = appid + q + salt + secretKey;
  return crypto.createHash('md5').update(str, 'utf8').digest('hex');
}

// Netlify Serverless Function Handler
export const handler = async (event: any) => {
  // 处理 CORS 预检请求
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Method Not Allowed' }),
    };
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const { q, from = 'auto', to = 'zh', apiKey, appId, secretKey } = body;

    if (!q || typeof q !== 'string' || !q.trim()) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ success: false, message: 'Missing text parameter "q"' }),
      };
    }

    const textToTranslate = q.trim();
    const containsChinese = /[\u4e00-\u9fa5]/.test(textToTranslate);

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

    const effectiveApiKey = apiKey || BAIDU_API_KEY;
    const effectiveAppId = appId || BAIDU_APP_ID;
    const effectiveSecret = secretKey || BAIDU_SECRET_KEY;

    // 1. 优先使用用户在百度翻译开放平台申请的【大模型文本翻译 API Key】
    if (effectiveApiKey && !translatedResult) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        // 策略 A: 百度大模型翻译 API Bearer 鉴权
        const llmRes = await fetch(BAIDU_LLM_API_URL, {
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

      // 策略 B: 百度千帆大模型 ApiKey 鉴权
      if (!translatedResult) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 2500);

          const qianfanRes = await fetch(BAIDU_API_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${effectiveApiKey}`,
            },
            body: JSON.stringify({
              from: sourceLang,
              to: targetLang,
              q: textToTranslate,
            }),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (qianfanRes.ok) {
            const data: any = await qianfanRes.json();
            if (data && !data.error_code) {
              if (data.result?.trans_result?.[0]?.dst) {
                translatedResult = data.result.trans_result.map((item: any) => item.dst).join('\n');
                apiProvider = 'baidu_qianfan';
              } else if (data.trans_result?.[0]?.dst) {
                translatedResult = data.trans_result.map((item: any) => item.dst).join('\n');
                apiProvider = 'baidu_qianfan';
              } else if (typeof data.result === 'string') {
                translatedResult = data.result;
                apiProvider = 'baidu_qianfan';
              }
            }
          }
        } catch (e) {
          // continue
        }
      }
    }

    // 2. 若配置了标准百度通用 API (App ID + Secret Key)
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
            apiProvider = 'baidu_vip_official';
          }
        }
      } catch (e) {
        // continue
      }
    }

    // 3. 百度官方即时翻译引擎 (网络直连)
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
        // continue
      }
    }

    // 4. 高质量备用翻译 API 兜底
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

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: JSON.stringify({
        success: true,
        provider: apiProvider,
        translatedText: translatedResult,
        sourceText: textToTranslate,
        sourceLang,
        targetLang,
      }),
    };
  } catch (error: any) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        message: error.message || 'Internal Server Error',
      }),
    };
  }
};
