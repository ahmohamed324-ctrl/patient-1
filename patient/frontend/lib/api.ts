/**
 * Horus — Patient module API client (PHP session cookies).
 * `credentials: 'include'` sends session cookies for same-site requests via the Vite proxy.
 */
const raw = (import.meta.env.VITE_PATIENT_API_BASE as string | undefined)?.replace(/\/$/, '') ?? '/patient/backend/api';

export const patientApiBase = raw;

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const url = path.startsWith('http') ? path : `${raw}${path.startsWith('/') ? path : `/${path}`}`;
  const headers = new Headers(init.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  try {
    return await fetch(url, {
      ...init,
      credentials: 'include',
      headers,
    });
  } catch (e) {
    if (e instanceof TypeError) {
      throw new Error('Cannot reach the server. Start PHP on port 8080 and ensure Vite proxies /patient/backend.');
    }
    throw e;
  }
}

export async function apiJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await apiFetch(path, init);
  const text = await res.text();
  let data: unknown = {};
  if (text) {
    try {
      data = JSON.parse(text) as unknown;
    } catch {
      throw new Error('Invalid JSON from server');
    }
  }
  if (!res.ok) {
    const err = data as { error?: string };
    throw new Error(err?.error || res.statusText || 'Request failed');
  }
  return data as T;
}
