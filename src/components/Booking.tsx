import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function Booking({ onBook }: { onBook: () => void }) {
  return (
    <section className="py-16 md:py-20 bg-ink scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-brownL/60 via-surface to-ink px-8 md:px-14 py-12 md:py-16">
            <div className="pointer-events-none absolute -top-16 -right-10 w-72 h-72 rounded-full bg-gold/15 blur-3xl" />
            <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
              <div>
                <span className="eyebrow">Запись</span>
                <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
                  Готовы к переменам?
                </h2>
                <p className="text-cream/70 mt-3 max-w-md leading-relaxed">
                  Оставьте заявку в WhatsApp — укажите услугу, барбера, дату и время. Мы подтвердим
                  свободный слот в течение дня.
                </p>
              </div>
              <div className="md:justify-self-end">
                <button onClick={onBook} className="btn btn-primary text-base px-8 py-3.5">
                  Записаться к барберу <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
