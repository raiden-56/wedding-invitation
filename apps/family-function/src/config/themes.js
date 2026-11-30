/**
 * Occasion themes — colours, fonts, decorations, opening animation and music.
 * Each colour becomes a CSS variable, so every component restyles automatically.
 */
export const themes = {
  housewarming: {
    label: 'Housewarming',
    colors: { bg: '#fbf5ec', surface: '#ffffff', primary: '#9e3d22', accent: '#e8b04b', text: '#3d2a1e', muted: '#7a6352', soft: '#f3e3c8' },
    fonts: { display: '"Marcellus", serif', script: '"Great Vibes", cursive', body: '"Jost", sans-serif' },
    decor: 'toran',
    opening: 'doors',
    floaters: { kind: 'petals', colors: ['#e8b04b', '#f29d38', '#9e3d22'] },
    melody: 'lullaby',
  },
  engagement: {
    label: 'Engagement',
    colors: { bg: '#fff8f5', surface: '#ffffff', primary: '#b77a6f', accent: '#d6b16c', text: '#4a3433', muted: '#8c716d', soft: '#f6e2dc' },
    fonts: { display: '"Cormorant Garamond", serif', script: '"Great Vibes", cursive', body: '"Jost", sans-serif' },
    decor: 'rings',
    opening: 'envelope',
    floaters: { kind: 'petals', colors: ['#f2c9c1', '#e8b0a5', '#d6b16c'] },
    melody: 'lullaby',
  },
  wedding: {
    label: 'Wedding',
    colors: { bg: '#fbf7f0', surface: '#ffffff', primary: '#8c6a2f', accent: '#c8a96a', text: '#2e241c', muted: '#7a6857', soft: '#efe5d3' },
    fonts: { display: '"Cormorant Garamond", serif', script: '"Great Vibes", cursive', body: '"Jost", sans-serif' },
    decor: 'floral',
    opening: 'envelope',
    floaters: { kind: 'petals', colors: ['#f3dfc3', '#e9c9a3', '#c8a96a'] },
    melody: 'lullaby',
  },
  birthday: {
    label: 'Birthday',
    colors: { bg: '#fffaf3', surface: '#ffffff', primary: '#e2536b', accent: '#f6b93b', text: '#2f2a44', muted: '#6c6685', soft: '#fde7ec' },
    fonts: { display: '"Marcellus", serif', script: '"Great Vibes", cursive', body: '"Jost", sans-serif' },
    decor: 'balloons',
    opening: 'gift',
    floaters: { kind: 'balloons', colors: ['#e2536b', '#f6b93b', '#5ab9ea', '#9b7be3'] },
    melody: 'birthday',
  },
  babyshower: {
    label: 'Baby Shower',
    colors: { bg: '#fff9f6', surface: '#ffffff', primary: '#d88aa5', accent: '#7fa9cf', text: '#5a4a63', muted: '#8a7b92', soft: '#e9f2fb' },
    fonts: { display: '"Cormorant Garamond", serif', script: '"Great Vibes", cursive', body: '"Jost", sans-serif' },
    decor: 'baby',
    opening: 'envelope',
    floaters: { kind: 'stars', colors: ['#f8d5e0', '#cfe4f5', '#d9ccf0'] },
    melody: 'lullaby',
  },
  naming: {
    label: 'Naming Ceremony',
    colors: { bg: '#fffbf2', surface: '#ffffff', primary: '#b8862e', accent: '#f2b45a', text: '#4b3a26', muted: '#7d6a4f', soft: '#f6e7b8' },
    fonts: { display: '"Marcellus", serif', script: '"Great Vibes", cursive', body: '"Jost", sans-serif' },
    decor: 'cradle',
    opening: 'doors',
    floaters: { kind: 'stars', colors: ['#e2c27a', '#f6e7b8', '#f7d1ba'] },
    melody: 'lullaby',
  },
};

/** Applies a theme's colours and fonts as CSS variables on <html>. */
export function applyTheme(theme) {
  const root = document.documentElement;
  Object.entries(theme.colors).forEach(([k, v]) => root.style.setProperty(`--c-${k}`, v));
  Object.entries(theme.fonts).forEach(([k, v]) => root.style.setProperty(`--f-${k}`, v));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.colors.bg);
}
