export default function ResponsiveImage({
  src,
  avif,
  alt = '',
  className = '',
  style,
  width,
  height,
  sizes = '100vw',
  loading = 'lazy',
  decoding = 'async',
  objectPosition = 'center center',
}) {
  return (
    <picture>
      {avif ? <source srcSet={avif} type="image/avif" /> : null}
      {src?.endsWith('.webp') ? <source srcSet={src} type="image/webp" /> : null}
      <img
        src={src}
        alt={alt}
        className={`media-cover ${className}`}
        style={{ objectPosition, ...style }}
        width={width}
        height={height}
        sizes={sizes}
        loading={loading}
        decoding={decoding}
        draggable={false}
      />
    </picture>
  )
}
