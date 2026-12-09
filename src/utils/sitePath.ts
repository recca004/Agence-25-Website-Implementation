// Keep logical application routes independent of the Vite deployment prefix.
export function getSiteBase(): string {
  const rawBase = import.meta.env?.BASE_URL || '/';
  if (rawBase === '/') return '/';
  const withLeading = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function sitePath(path: string): string {
  if (!path) return getSiteBase();
  if (/^(https?:|mailto:|tel:)/.test(path) || path.startsWith('//')) return path;

  const base = getSiteBase();
  const baseNoTrailing = base === '/' ? '' : base.slice(0, -1);

  if (path.startsWith('#')) {
    return baseNoTrailing ? `${base}/${path}`.replace('//', '/') : `/${path}`;
  }

  if (!path.startsWith('/')) return path;
  if (!baseNoTrailing) return path;
  if (path === baseNoTrailing || path.startsWith(`${baseNoTrailing}/`)) {
    return path;
  }
  return `${baseNoTrailing}${path}`;
}

export function stripSiteBase(pathname: string): string {
  const base = getSiteBase();
  if (base === '/') return pathname || '/';
  const baseNoTrailing = base.slice(0, -1);
  if (!pathname || pathname === baseNoTrailing || pathname === base) return '/';
  if (pathname.startsWith(`${baseNoTrailing}/`)) {
    return pathname.slice(baseNoTrailing.length);
  }
  return pathname || '/';
}
