import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu as MenuIcon, X, Phone, MessageCircle, Mail, Instagram, Scissors } from 'lucide-react'
import { CONFIG, NAV_LINKS } from '../data'

export default function Navbar({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-line/70' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex items-center justify-between py-3.5 text-cream">
        <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-2 font-serif text-lg tracking-wide">
          <Scissors className="text-gold" size={20} />
          GENTLEMAN <span className="text-gold">ROSE</span>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative transition-colors ${
                active === l.href ? 'text-gold' : 'text-cream/80 hover:text-cream'
              }`}
            >
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-gold"
                />
              )}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button onClick={onBook} className="btn btn-primary">
            Запись
          </button>
        </div>

        <button
          className="lg:hidden p-2 text-cream hover:text-gold transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Открыть меню"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[90] bg-ink/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="glass fixed top-0 right-0 z-[110] h-screen w-full max-w-sm border-l border-line flex flex-col overflow-y-auto no-scrollbar lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-line">
                <span className="font-serif text-xl text-cream">
                  Меню
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Закрыть"
                  className="p-2 text-cream hover:text-gold transition-colors"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex flex-col px-6 py-2">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`py-3.5 text-lg border-b border-line/60 transition-colors ${
                      active === l.href ? 'text-gold' : 'text-cream hover:text-gold'
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>

              <div className="px-6 mt-3">
                <button
                  onClick={() => {
                    setOpen(false)
                    onBook()
                  }}
                  className="btn btn-primary w-full"
                >
                  Записаться
                </button>
              </div>

              <div className="mt-auto px-6 py-6 border-t border-line space-y-4">
                <div className="grid grid-cols-4 gap-2">
                  <a
                    href={`tel:${CONFIG.whatsappNumber}`}
                    className="flex flex-col items-center gap-1 text-cream hover:text-gold transition-colors text-[11px]"
                  >
                    <Phone size={18} className="text-gold" /> Позвонить
                  </a>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 text-cream hover:text-gold transition-colors text-[11px]"
                  >
                    <MessageCircle size={18} className="text-gold" /> WhatsApp
                  </a>
                  <a
                    href={`mailto:${CONFIG.email}`}
                    className="flex flex-col items-center gap-1 text-cream hover:text-gold transition-colors text-[11px]"
                  >
                    <Mail size={18} className="text-gold" /> Email
                  </a>
                  <a
                    href={CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 text-cream hover:text-gold transition-colors text-[11px]"
                  >
                    <Instagram size={18} className="text-gold" /> Instagram
                  </a>
                </div>
                <p className="text-xs text-cream/80 text-center leading-relaxed">
                  {CONFIG.city}, {CONFIG.address.street}
                  <br />
                  {CONFIG.hours}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
