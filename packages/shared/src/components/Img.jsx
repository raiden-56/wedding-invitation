import { useState } from 'react';
import { imageSrcSet, imageUrl } from '../utils/image.js';

/**
 * Responsive, lazy image. Fades in once decoded.
 * `priority` loads eagerly with high fetch priority (use for the hero only).
 */
export function Img({
  src,
  alt = '',
  sizes = '100vw',
  widths,
  quality,
  priority = false,
  className = '',
  fade = true,
  style,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={imageUrl(src, { w: 1440, q: quality })}
      srcSet={imageSrcSet(src, widths, quality)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      draggable={false}
      className={className}
      style={{
        ...(fade ? { opacity: loaded ? 1 : 0, transition: 'opacity 900ms ease' } : null),
        ...style,
      }}
      {...rest}
    />
  );
}
