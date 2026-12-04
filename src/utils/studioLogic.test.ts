import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveRouteKey,
  computeArticleThemeVars,
  computeMenuThemeVars,
  interpolateParallaxVar,
  scaleSvgPath,
  calculateBrandShowcaseIndex,
} from './studioLogic';

test('resolveRouteKey maps all wonjyou.studio paths accurately', () => {
  assert.equal(resolveRouteKey('/'), 'home');
  assert.equal(resolveRouteKey('/about/'), 'about');
  assert.equal(resolveRouteKey('/about'), 'about');
  assert.equal(resolveRouteKey('/services/'), 'services');
  assert.equal(resolveRouteKey('/mentorship/'), 'mentorship');
  assert.equal(resolveRouteKey('/terms/'), 'terms');
  assert.equal(resolveRouteKey('/privacy/'), 'privacy');
});

test('computeArticleThemeVars returns exact theme variable overrides', () => {
  const warm = computeArticleThemeVars('warm-sand');
  assert.equal(warm.bg, 'rgb(254, 233, 206)');
  assert.equal(warm.sunsetOrange, 'rgb(239, 81, 67)');
  assert.equal(warm.darkGrey, 'rgb(255, 243, 226)');

  const coral = computeArticleThemeVars('coral-red');
  assert.equal(coral.bg, 'rgb(239, 81, 67)');

  const dark = computeArticleThemeVars('almost-black');
  assert.equal(dark.bg, undefined);
});

test('computeMenuThemeVars returns exact menu/header color inversion tokens (module 77327)', () => {
  const warmMenu = computeMenuThemeVars('warm-sand');
  assert.equal(warmMenu.peachCream, 'rgb(10, 10, 10)');
  assert.equal(warmMenu.bgNav, 'rgb(254, 233, 206)');
  assert.equal(warmMenu.lineCAlmostBlack, 'rgba(0, 0, 0, 0.1)');
  assert.equal(warmMenu.darkGrey, 'rgba(0, 0, 0, 0.15)');
  assert.equal(warmMenu.cActiveNav, 'rgba(5, 5, 5, 1)');
  assert.equal(warmMenu.cP, undefined);

  const coralMenu = computeMenuThemeVars('coral-red');
  assert.equal(coralMenu.bgNav, 'rgb(239, 81, 67)');
  assert.equal(coralMenu.darkGrey, 'rgba(255, 255, 255, 0.3)');
  assert.equal(coralMenu.lineCAlmostBlack, 'rgba(255, 255, 255, 0.1)');
  assert.equal(coralMenu.cP, 'rgb(254, 233, 206)');
  assert.equal(coralMenu.cActiveNav, undefined);

  const darkMenu = computeMenuThemeVars('almost-black');
  assert.equal(darkMenu.peachCream, undefined);
  assert.equal(darkMenu.bgNav, undefined);
});

test('interpolateParallaxVar interpolates curtain offset (--p-footer, --p-ex, --p-why, --p-belief)', () => {
  assert.equal(interpolateParallaxVar(-500, 0), -500);
  assert.equal(interpolateParallaxVar(-500, 0.5), -250);
  assert.equal(interpolateParallaxVar(-500, 1), 0);
  assert.equal(interpolateParallaxVar(-800, 1), 0);
});

test('scaleSvgPath scales numeric coordinates accurately', () => {
  assert.equal(scaleSvgPath('M 10 20 L 30 40', 0.5), 'M 5 10 L 15 20');
});

test('calculateBrandShowcaseIndex maps progress [0..1] to item index', () => {
  assert.equal(calculateBrandShowcaseIndex(0, 15), 0);
  assert.equal(calculateBrandShowcaseIndex(0.5, 15), 7);
  assert.equal(calculateBrandShowcaseIndex(1, 15), 14);
});
