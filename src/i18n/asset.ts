// Works on localhost, on the custom domain and under a sub-path (import.meta.env.BASE_URL).
// Full URLs (http/https/data) are left alone; "/img/x.webp" and "img/x.webp" both resolve.
const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
export const asset = (p: string) => (/^(https?:|data:|\/\/)/.test(p) ? p : base + p.replace(/^\/+/, ''));
// absolute URL for og:image etc. (domain in production, localhost in dev)
export const absAsset = (p: string, site?: URL) => (/^(https?:|data:)/.test(p) ? p : new URL(asset(p), site ?? 'http://localhost:4321').href);
