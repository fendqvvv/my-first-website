import { ArrowRight, Clock } from 'lucide-react'
import Img from './Img'
import Reveal from './Reveal'
import { SERVICES } from '../data'

export default function Services({ onBook }: { onBook: (id: string) => void }) {
  return (
    <section id="services" className="py-20 md:py-28 bg-ink scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Услуги</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
            Меню мастера
          </h2>
          <p className="text-muted mt-3 max-w-md">
            Прозрачные цены и понятный список услуг. Запишитесь на удобное время в один клик.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={Math.min(i * 0.06, 0.3)}>
              <article className={`card group overflow-hidden flex flex-col transition-all duration-300 h-full ${s.free ? 'border-gold/70 bg-gold/[0.08]' : 'hover:border-gold/60 hover:-translate-y-1'}`}>
                <div className="relative">
                  <Img
                    src={s.image}
                    alt={s.name}
                    zoom
                    className="aspect-[4/3]"
                    position="center 25%"
                  />
                  {s.badge && (
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest bg-gold text-ink px-2.5 py-1 rounded-full">
                      {s.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-serif text-xl text-cream leading-snug break-words">{s.name}</h3>
                  <p className="text-sm text-muted mt-2 flex-1 leading-relaxed">{s.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted mt-4">
                    <Clock size={14} /> {s.duration}
                  </div>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-line">
                    <span className={`font-serif text-xl whitespace-nowrap ${s.free ? 'text-gold' : 'text-gold'}`}>{s.free ? 'Бесплатно' : `${s.from ? 'от ' : ''}${s.price.toLocaleString('ru-RU')} ₽`}</span>
                    <button onClick={() => onBook(s.id)} className="btn btn-primary text-xs py-2.5">
                      Выбрать услугу <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
