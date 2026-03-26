/**
 * Gemini API key for the browser.
 * Priority: import.meta.env.VITE_GEMINI_API_KEY → process.env.GEMINI_API_KEY (Vite `define`).
 * Placeholder values (e.g. your_key_here) are ignored.
 */
const PLACEHOLDERS = new Set([
  '',
  'your_key_here',
  'YOUR_KEY_HERE',
  'MY_GEMINI_API_KEY',
  'xxx',
  'changeme',
]);

function normalize(key: string | undefined): string {
  if (key == null) return '';
  const t = String(key).trim();
  if (!t) return '';
  if (PLACEHOLDERS.has(t.toLowerCase())) return '';
  return t;
}

export function getGeminiApiKey(): string {
  const fromVite = normalize(import.meta.env.VITE_GEMINI_API_KEY);
  if (fromVite) return fromVite;
  const fromDefine = typeof process !== 'undefined' ? normalize(process.env.GEMINI_API_KEY) : '';
  return fromDefine;
}

export function isGeminiConfigured(): boolean {
  return getGeminiApiKey().length > 0;
}
