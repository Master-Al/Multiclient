export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function apiFetch<T>(path: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  headers.set('Content-Type', 'application/json');
  if (typeof window !== 'undefined') {
    const host = window.location.host.split(':')[0];
    let tenantSlug = '';
    if (host.includes('.') && !host.startsWith('platform.')) {
      tenantSlug = host.split('.')[0];
    } else {
      const parts = window.location.pathname.split('/').filter(Boolean);
      if (parts.length > 0 && parts[0] !== 'platform' && parts[0] !== 'auth') {
        tenantSlug = parts[0];
      }
    }
    if (tenantSlug) {
      headers.set('x-tenant-slug', tenantSlug);
    }
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Request failed');
  }

  return (await res.json()) as T;
}
