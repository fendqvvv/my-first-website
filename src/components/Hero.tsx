import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, Scissors } from 'lucide-react'
import Img from './Img'
import { CONFIG } from '../data'

const STATS = [
  { value: '10+', label: 'лет мастерства' },
  { value: '5000+', label: 'довольных клиентов' },
  { value: '4', label: 'барбера' },
]

export default function Hero({ onBook }: { onBook: (s?: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-ink winter-glow pt-24 pb-12"
    >
      <motion.div className="pointer-events-none absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-gold/15 blur-3xl" style={{ y: glowY }} />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="container-x relative grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <motion.div style={{ opacity: fade }}>
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-ink/45 px-3.5 py-2 text-[10px] font-semibold tracking-[0.24em] text-gold shadow-[0_5px_22px_rgba(0,0,0,.18)]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#a14b50] shadow-[0_0_8px_rgba(161,75,80,.65)]" />
            NEW YEAR · NEW STYLE
          </motion.div>
          <motion.span
            className="eyebrow block mt-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {CONFIG.city} · Barbershop
          </motion.span>

          <h1
            className="font-serif text-cream leading-[0.95] mt-4 text-balance"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 5.6rem)' }}
          >
            GENTLEMAN
            <br />
            <span className="text-gold">ROSE</span>
          </h1>

          <motion.p
            className="mt-5 max-w-md text-cream/75 text-lg leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Премиальный мужской барбершоп. Точные линии, горячее полотно и атмосфера, в которой
            хочется задержаться.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <button onClick={() => onBook()} className="btn btn-primary">
              Записаться к барберу <ArrowRight size={16} />
            </button>
            <a href="#services" className="btn btn-outline">
              Посмотреть прайс
            </a>
          </motion.div>

          <div className="mt-10 flex gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-2xl text-cream">{s.value}</div>
                <div className="text-xs text-muted mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="relative rounded-[2rem] overflow-hidden border border-gold/20 shadow-card">
            <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-10 h-24 w-28 opacity-60" style={{ background: 'radial-gradient(ellipse at 100% 0%, rgba(48,91,63,.34), transparent 70%)' }} />
            <Img
              src="/images/hero.webp"
              alt="Молодой мужчина с современной текстурной стрижкой в барбершопе"
              eager
              zoom
              className="aspect-[4/5] sm:aspect-[5/6]"
              position="center 30%"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-cream">
              <span className="flex items-center gap-2 text-sm">
                <Scissors size={16} className="text-gold" /> Мужская стрижка · 600 ₽
              </span>
              <span className="text-xs text-cream/70">{CONFIG.hours}</span>
            </div>
          </div>
          <div className="absolute -z-10 -bottom-6 -left-6 w-40 h-40 rounded-3xl border border-gold/30" />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-muted text-xs tracking-[0.3em]"
        style={{ opacity: fade }}
      >
        ↓ ПРОКРУТИТЕ
      </motion.div>
    </section>
  )
}
