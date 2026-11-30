/**
 * Image URL helpers. Unsplash URLs get responsive srcsets (auto WebP/AVIF, sized crops).
 * Local images (e.g. '/photos/hero.jpg' in public/) pass through untouched, so replacing
 * a placeholder is just a matter of dropping your own file in public/ and changing the path.
 */
export const isUnsplash = (src = '') => src.includes('images.unsplash.com');

export function imageUrl(src, { w = 1200, h, q = 72 } = {}) {
  if (!isUnsplash(src)) return src;
  const sep = src.includes('?') ? '&' : '?';
  return `${src}${sep}auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`;
}

export const DEFAULT_WIDTHS = [480, 768, 1080, 1440, 1920, 2400];

export function imageSrcSet(src, widths = DEFAULT_WIDTHS, q) {
  if (!isUnsplash(src)) return undefined;
  return widths.map((w) => `${imageUrl(src, { w, q })} ${w}w`).join(', ');
}
