interface Props {
  name: string
  widths: number[]
  sizes: string
  alt: string
  ratio: string
  priority?: boolean
  dark?: boolean
  className?: string
  /** fill the parent box instead of locking the aspect ratio */
  fill?: boolean
}

// Responsive WebP with locked aspect ratio and a shimmer skeleton behind it (CLS stays 0).
export default function Picture({ name, widths, sizes, alt, ratio, priority, dark, className = '', fill }: Props) {
  const srcSet = widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')
  const [rw, rh] = ratio.split('/').map((n) => Number(n.trim()))
  const w = widths[widths.length - 1]
  return (
    <picture className={`block overflow-hidden ${dark ? 'skeleton-dark' : 'skeleton'} ${className}`} style={fill ? undefined : { aspectRatio: ratio }}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={`/img/${name}-${widths[1] ?? widths[0]}.webp`}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={w}
        height={Math.round((w * rh) / rw)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className="block h-full w-full object-cover"
      />
    </picture>
  )
}
