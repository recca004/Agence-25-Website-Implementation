export type AppRoute = 'home' | 'about' | 'services';

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/services') return 'services';
  return 'home';
}

export function routeToPath(route: AppRoute): string {
  if (route === 'about') return '/about/';
  if (route === 'services') return '/services/';
  return '/';
}
