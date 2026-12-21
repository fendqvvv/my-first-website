import Img from './Img'
import Reveal from './Reveal'
import { GALLERY } from '../data'

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-ink scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Галерея</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
            Наши работы
          </h2>
          <p className="text-muted mt-3 max-w-md">
            Реальные стрижки, бороды и инструменты. Листайте — вдохновение для вашей следующей
            визитной карточки.
          </p>
        </Reveal>

        <div className="mt-10 columns-2 md:columns-3 gap-5 [column-fill:_balance]">
          {GALLERY.map((g, i) => (
            <Reveal
              key={g.image}
              delay={Math.min(i * 0.04, 0.25)}
              className="break-inside-avoid mb-5"
            >
              <figure className="relative overflow-hidden rounded-2xl border border-line group shadow-soft">
                <Img src={g.image} alt={g.title} zoom natural />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-ink/85 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-gold text-[10px] uppercase tracking-[0.25em]">{g.tag}</div>
                  <div className="text-cream font-serif text-lg leading-tight">{g.title}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
