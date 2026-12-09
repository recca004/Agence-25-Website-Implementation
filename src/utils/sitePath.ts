// Keep logical application routes independent of the Vite deployment prefix.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//') || !base) return path;
  return `${base}${path}`;
}

export function stripSiteBase(pathname: string): string {
  if (!base) return pathname;
  if (pathname === base) return '/';
  if (pathname.startsWith(base + '/')) return pathname.slice(base.length);
  return pathname;
}
