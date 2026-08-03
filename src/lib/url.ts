const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  if (/^(https?:|tel:|mailto:|#)/.test(path)) return path;
  if (base && (path.startsWith(`${base}/`) || path === base)) return path;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}/${clean}`;
}
