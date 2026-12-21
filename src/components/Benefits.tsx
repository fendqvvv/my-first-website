import { Sparkles, ShieldCheck, CalendarCheck, Award, type LucideIcon } from 'lucide-react'
import Reveal from './Reveal'
import { BENEFITS } from '../data'

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  ShieldCheck,
  CalendarCheck,
  Award,
}

export default function Benefits() {
  return (
    <section className="py-20 md:py-24 bg-surface scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Почему мы</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
            Что вы получаете
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((b, i) => {
            const Icon = ICONS[b.icon] ?? Sparkles
            return (
              <Reveal key={b.title} delay={Math.min(i * 0.06, 0.3)}>
                <div className="card p-6 h-full hover:border-gold/50 transition-colors duration-300">
                  <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gold/12 text-gold mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-lg text-cream">{b.title}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
