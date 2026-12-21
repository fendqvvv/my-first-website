import { Check } from 'lucide-react'
import Img from './Img'
import Reveal from './Reveal'
import { CONFIG } from '../data'

const POINTS = [
  'Пространство в стиле лофт с вниманием к деталям',
  'Барберы с опытом от 6 лет',
  'Без навязывания и честная консультация',
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-surface scroll-mt-20">
      <div className="container-x grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <Reveal>
          <span className="eyebrow">О барбершопе</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
            Место, где стрижка — это ритуал
          </h2>
          <p className="text-cream/70 mt-4 leading-relaxed">
            GENTLEMAN ROSE — это спокойная мужская атмосфера, тёплый свет и звук ножниц. Мы не
            торопимся: каждая стрижка начинается с разговора и заканчивается укладкой, от которой
            хочется выйти на улицу по-другому.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-cream/85">
                <span className="mt-0.5 grid place-items-center w-5 h-5 rounded-full bg-gold/15 text-gold">
                  <Check size={13} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#team" className="btn btn-outline mt-8">
            Познакомьтесь с командой
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-[2rem] overflow-hidden border border-line shadow-card">
            <Img
              src="/images/interior-1.webp"
              alt="Интерьер барбершопа GENTLEMAN ROSE"
              zoom
              className="aspect-[4/5]"
              position="center"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/40 to-transparent" />
            <div className="absolute bottom-5 left-5 bg-ink/70 backdrop-blur px-4 py-2 rounded-xl text-cream text-sm border border-line">
              {CONFIG.city}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
