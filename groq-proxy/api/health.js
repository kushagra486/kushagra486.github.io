// Deep health check used by Helm. Reports only whether the Groq key is configured, never its value.
module.exports = function handler(req, res) {
  const ok = !!process.env.GROQ_API_KEY;
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ ok, checks: { groqKey: ok } });
};
