export type RouteKey = 'home' | 'about' | 'services' | 'mentorship' | 'terms' | 'privacy';

export function resolveRouteKey(pathname: string): RouteKey {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  if (clean === '/about') return 'about';
  if (clean === '/services') return 'services';
  if (clean === '/mentorship') return 'mentorship';
  if (clean === '/terms') return 'terms';
  if (clean === '/privacy') return 'privacy';
  return 'home';
}

export interface ThemeTokens {
  bg?: string;
  sunsetOrange?: string;
  darkGrey?: string;
}

export function computeArticleThemeVars(theme: string): ThemeTokens {
  if (theme === 'warm-sand') {
    return {
      bg: 'rgb(254, 233, 206)',
      sunsetOrange: 'rgb(239, 81, 67)',
      darkGrey: 'rgb(255, 243, 226)',
    };
  }
  if (theme === 'coral-red') {
    return {
      bg: 'rgb(239, 81, 67)',
    };
  }
  return {};
}

export interface MenuThemeTokens {
  peachCream?: string;
  bgNav?: string;
  lineCAlmostBlack?: string;
  darkGrey?: string;
  cActiveNav?: string;
  cP?: string;
}

/**
 * Exact implementation of module 77327 (changeMenuColor) from 6291-e0759e01d921bc78.js
 * Applied to both <header class="styles_header__I7JDT"> and the top-left W logo wrapper.
 */
export function computeMenuThemeVars(menuTheme: string): MenuThemeTokens {
  if (menuTheme === 'warm-sand') {
    return {
      peachCream: 'rgb(10, 10, 10)',
      bgNav: 'rgb(254, 233, 206)',
      lineCAlmostBlack: 'rgba(0, 0, 0, 0.1)',
      darkGrey: 'rgba(0, 0, 0, 0.15)',
      cActiveNav: 'rgba(5, 5, 5, 1)',
    };
  }
  if (menuTheme === 'coral-red') {
    return {
      bgNav: 'rgb(239, 81, 67)',
      darkGrey: 'rgba(255, 255, 255, 0.3)',
      lineCAlmostBlack: 'rgba(255, 255, 255, 0.1)',
      cP: 'rgb(254, 233, 206)',
    };
  }
  return {};
}

/**
 * Exact implementation of module 68304 curtain parallax variable interpolation
 * (--p-footer, --p-ex, --p-why, --p-belief from negative offset to 0).
 */
export function interpolateParallaxVar(startVal: number, progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const val = Math.round(startVal * (1 - clamped));
  return Object.is(val, -0) ? 0 : val;
}

export function scaleSvgPath(pathData: string, scaleFactor: number): string {
  return pathData.replace(/-?\d*\.?\d+/g, (match) => {
    const val = parseFloat(match);
    return isNaN(val) ? match : (val * scaleFactor).toString();
  });
}

export function calculateBrandShowcaseIndex(progress: number, totalItems: number): number {
  if (totalItems <= 1) return 0;
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.floor(clamped * (totalItems - 1));
}
