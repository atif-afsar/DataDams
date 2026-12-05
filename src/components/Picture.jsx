import { imageUrl } from '../lib/images.js'

/* Renders a site image only if its file exists in src/assets/images/. */
export default function Picture({ name, alt, className = '', ratio = '16 / 9', eager = false }) {
  const src = imageUrl(name)
  if (!src) return null
  return (
    <figure className={`pic ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </figure>
  )
}
