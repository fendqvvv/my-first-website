import { useState } from 'react'

interface ImgProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  eager?: boolean
  zoom?: boolean
  position?: string
  natural?: boolean
}

export default function Img({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  zoom = false,
  position = 'center',
  natural = false,
}: ImgProps) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`img-wrap ${zoom ? 'zoom' : ''} ${natural ? '' : 'h-full'} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        style={natural ? { objectFit: 'cover', height: 'auto' } : { objectPosition: position }}
        className={`${loaded ? 'loaded' : ''} ${imgClassName}`}
      />
    </div>
  )
}
