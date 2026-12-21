import type { CSSProperties } from 'react'

const FLAKES = Array.from({ length: 24 }, (_, index) => index)

/** Decorative, pointer-transparent snowfall with a reduced-motion/mobile budget. */
export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((index) => {
        const style = {
          left: `${(index * 61 + 7) % 97}%`,
          '--size': `${10 + (index % 5) * 1.5}px`,
          '--duration': `${15 + (index * 7) % 17}s`,
          '--delay': `-${(index * 5) % 24}s`,
          '--drift': `${index % 2 ? 28 : -24}px`,
        } as CSSProperties
        return <span className="snowflake" style={style} key={index}>❄</span>
      })}
    </div>
  )
}
