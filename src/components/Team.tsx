import Img from './Img'
import Reveal from './Reveal'
import { TEAM } from '../data'

export default function Team({ onBook }: { onBook: () => void }) {
  return (
    <section id="team" className="py-20 md:py-28 bg-surface scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Команда</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
            Наши барберы
          </h2>
          <p className="text-muted mt-3 max-w-md">
            Мастера с характером и рукой. Выберите своего барбера при записи.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM.map((m, i) => (
            <Reveal key={m.id} delay={Math.min(i * 0.06, 0.3)}>
              <article className="card overflow-hidden group hover:border-gold/60 transition-colors duration-300">
                <Img src={m.image} alt={m.name} zoom className="aspect-[3/4]" position="center 20%" />
                <div className="p-5">
                  <h3 className="font-serif text-lg text-cream">{m.name}</h3>
                  <div className="text-xs uppercase tracking-widest text-gold mt-1">{m.role}</div>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{m.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 text-center">
            <button onClick={onBook} className="btn btn-primary">
              Записаться к барберу
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
