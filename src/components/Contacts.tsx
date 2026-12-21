import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import { CONFIG, DEMO_BADGE } from '../data'

const [lon, lat] = CONFIG.address.coords
const MAP_EMBED = `https://yandex.ru/map-widget/v1/?ll=${lon},${lat}&z=16&mode=search&text=GENTLEMAN%20ROSE`
const MAP_OPEN = `https://yandex.ru/maps/?ll=${lon},${lat}&z=17&text=GENTLEMAN%20ROSE`

export default function Contacts({ onBook }: { onBook: (s?: string) => void }) {
  return (
    <section id="contact" className="py-20 md:py-28 bg-surface scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Контакты</span>
          <h2 className="font-serif text-3xl md:text-4xl text-cream mt-3 text-balance">
            Как нас найти
          </h2>
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-2 gap-10 items-stretch">
          <Reveal className="space-y-5">
            <a href={`tel:${CONFIG.whatsappNumber}`} className="flex gap-4 items-start group">
              <Phone className="text-gold mt-1 shrink-0" size={22} />
              <span>
                <span className="block text-cream text-lg">{CONFIG.phoneDisplay}</span>
                <span className="text-xs text-muted">Телефон</span>
              </span>
            </a>
            <a
              href={`https://wa.me/${CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 items-start group"
            >
              <MessageCircle className="text-gold mt-1 shrink-0" size={22} />
              <span>
                <span className="block text-cream text-lg">WhatsApp</span>
                <span className="text-xs text-muted">Быстрая запись · {DEMO_BADGE.toLowerCase()}</span>
              </span>
            </a>
            <a href={`mailto:${CONFIG.email}`} className="flex gap-4 items-start group">
              <Mail className="text-gold mt-1 shrink-0" size={22} />
              <span>
                <span className="block text-cream text-lg">{CONFIG.email}</span>
                <span className="text-xs text-muted">Почта</span>
              </span>
            </a>
            <div className="flex gap-4 items-start">
              <MapPin className="text-gold mt-1 shrink-0" size={22} />
              <span>
                <span className="block text-cream text-lg">
                  {CONFIG.city}, {CONFIG.address.street}
                </span>
                <span className="text-xs text-muted">{CONFIG.address.note}</span>
              </span>
            </div>
            <div className="flex gap-4 items-start">
              <Clock className="text-gold mt-1 shrink-0" size={22} />
              <span>
                <span className="block text-cream text-lg">{CONFIG.hours}</span>
                <span className="text-xs text-muted">Часы работы</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => onBook()} className="btn btn-primary">
                Записаться к барберу
              </button>
              <a
                href={MAP_OPEN}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Открыть в Яндекс Картах <ExternalLink size={15} />
              </a>
              <a
                href={CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card overflow-hidden h-full min-h-[320px]">
              <iframe
                title="Карта — GENTLEMAN ROSE (демо-адрес)"
                src={MAP_EMBED}
                loading="lazy"
                className="w-full h-72 md:h-full min-h-[320px] border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-xs text-muted mt-3 flex items-center gap-1.5">
              <MapPin size={13} className="text-gold" /> {DEMO_BADGE}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
