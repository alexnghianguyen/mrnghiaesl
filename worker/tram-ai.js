// Trạm AI của Class hub: chép lời bài nói và chấm nháp bài viết bằng Cloudflare Workers AI (gói miễn phí).
// Cách cài: xem mục "AI helper" trong HUONG-DAN-LOP-ONLINE.md. Cần một binding Workers AI tên là AI.
// Hai dòng dưới đây được Class hub tự điền khi bấm "Copy AI helper code".
const PROJECT_ID = '__PROJECT_ID__';
const TEACHER_EMAIL = '__TEACHER_EMAIL__';

const JWKS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const WHISPER = '@cf/openai/whisper-large-v3-turbo';
const MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/google/gemma-4-26b-a4b-it'];
const MAX_AUDIO = 12 * 1024 * 1024, MAX_PROMPT = 24000;
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
  'Access-Control-Max-Age': '86400',
};
const send = (status, body) => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
const b64url = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const part = s => JSON.parse(new TextDecoder().decode(b64url(s)));

// Chỉ nhận thẻ đăng nhập Firebase thật của đúng tài khoản giáo viên.
async function isTeacher(req) {
  try {
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
    const [h, p, sig] = token.split('.');
    const head = part(h), body = part(p), now = Date.now() / 1000;
    if (head.alg !== 'RS256') return false;
    if (body.aud !== PROJECT_ID || body.iss !== 'https://securetoken.google.com/' + PROJECT_ID) return false;
    if (!(body.exp > now) || !body.sub) return false;
    if (String(body.email || '').toLowerCase() !== TEACHER_EMAIL.toLowerCase()) return false;
    const keys = (await (await fetch(JWKS, { cf: { cacheTtl: 3600, cacheEverything: true } })).json()).keys;
    const jwk = keys.find(k => k.kid === head.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(sig), new TextEncoder().encode(h + '.' + p));
  } catch (e) {
    return false;
  }
}

async function transcribe(req, env) {
  const audio = await req.text(); // base64
  if (!audio || audio.length > MAX_AUDIO) return send(400, { error: 'bad-audio' });
  const r = await env.AI.run(WHISPER, { audio, language: 'en', vad_filter: true, condition_on_previous_text: false });
  return send(200, { text: String((r && r.text) || '').trim() });
}

async function grade(req, env) {
  const { prompt, model } = await req.json();
  if (typeof prompt !== 'string' || !prompt || prompt.length > MAX_PROMPT) return send(400, { error: 'bad-prompt' });
  const id = MODELS.includes(model) ? model : MODELS[0];
  const input = { messages: [{ role: 'user', content: prompt }], temperature: 0.2 };
  if (id.includes('gemma')) Object.assign(input, { max_completion_tokens: 3000, chat_template_kwargs: { enable_thinking: false } });
  else Object.assign(input, { max_tokens: 1200 });
  const r = await env.AI.run(id, input);
  const out = r && (r.response != null ? r.response : r.choices && r.choices[0] && r.choices[0].message.content);
  if (!out) return send(502, { error: 'empty-answer' });
  return send(200, { text: typeof out === 'string' ? out : JSON.stringify(out), model: id });
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (!(await isTeacher(req))) return send(401, { error: 'not-teacher' });
    const path = new URL(req.url).pathname.replace(/\/+$/, '');
    if (!env.AI) return send(500, { error: 'no-ai-binding' });
    try {
      if (req.method === 'GET' && path.endsWith('/ping')) return send(200, { ok: true });
      if (req.method === 'POST' && path.endsWith('/transcribe')) return await transcribe(req, env);
      if (req.method === 'POST' && path.endsWith('/grade')) return await grade(req, env);
      return send(404, { error: 'not-found' });
    } catch (e) {
      const msg = String((e && e.message) || e);
      const limit = /neuron|daily free allocation|\b429\b|quota|4006/i.test(msg);
      return send(limit ? 429 : 502, { error: limit ? 'daily-limit' : 'ai-failed', detail: msg.slice(0, 300) });
    }
  },
};
