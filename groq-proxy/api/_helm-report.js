// Helm reporter (CommonJS build). No dependencies. Never throws, never waits more than ~1.5 s,
// does nothing unless HELM_KEY is set, and never sends prompts, replies or API keys.
const HELM_URL = 'https://helm-kushagra486s-projects.vercel.app';
const APP = 'Portfolio site';

async function post(body) {
  const k = process.env.HELM_KEY;
  if (!k) return;
  try {
    await fetch(HELM_URL + '/api/report', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-helm-key': k },
      body: JSON.stringify(Object.assign({ app: APP }, body)),
      signal: AbortSignal.timeout(1500)
    });
  } catch (e) { /* reporting must never break the app */ }
}

const reportUsage = (u) => post(Object.assign({ kind: 'usage' }, u));
const reportError = (err, ctx) => post({ kind: 'error', message: err && err.message ? err.message : String(err), stack: err && err.stack, route: ctx && ctx.route });

// Wrap one LLM call (returns a fetch Response); the response is returned untouched.
async function trackChat(service, model, keyName, call) {
  const t0 = Date.now();
  try {
    const res = await call();
    const body = await res.clone().json().catch(() => null);
    await reportUsage({
      service, model: (body && body.model) || model, keyName,
      tokensIn: body && body.usage && body.usage.prompt_tokens,
      tokensOut: body && body.usage && body.usage.completion_tokens,
      ok: res.ok, latencyMs: Date.now() - t0
    });
    return res;
  } catch (e) {
    await reportUsage({ service, model, keyName, ok: false, latencyMs: Date.now() - t0, error: e && e.message });
    throw e;
  }
}

module.exports = { reportUsage, reportError, trackChat };
