import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Scissors, MessageCircle } from 'lucide-react'
import { SERVICES, TEAM, CONFIG, DEMO_BADGE } from '../data'

function todayISO() {
  // Use the visitor's local calendar date rather than UTC, which can
  // shift the minimum date by one day around midnight.
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 10)
}

export default function ServiceModal({
  booking,
  onClose,
}: {
  booking: string | null
  onClose: () => void
}) {
  const [sel, setSel] = useState(SERVICES[0].id)
  const [barber, setBarber] = useState('any')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (booking === null) return

    // Every new booking starts clean; never show details from a previous visitor.
    setSel(SERVICES.some((s) => s.id === booking) ? booking : SERVICES[0].id)
    setBarber('any')
    setDate('')
    setTime('')
    setName('')
    setPhone('')
  }, [booking])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = booking !== null ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [booking, onClose])

  const chosen = SERVICES.find((s) => s.id === sel) ?? SERVICES[0]
  const barberName =
    barber === 'any' ? 'Любой мастер' : TEAM.find((t) => t.id === barber)?.name ?? 'Любой мастер'

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const msg =
      `Здравствуйте! Хочу записаться в ${CONFIG.brand}.\n\n` +
      `Услуга: ${chosen.name}\n` +
      `Барбер: ${barberName}\n` +
      `Дата: ${date || '—'}\n` +
      `Время: ${time || '—'}\n` +
      (name.trim() ? `Имя: ${name.trim()}\n` : '') +
      (phone.trim() ? `Телефон: ${phone.trim()}\n` : '') +
      `\nПодскажите, пожалуйста, есть ли свободное время?`
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener'
    )
    onClose()
  }

  return (
    <AnimatePresence>
      {booking !== null && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-ink/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-[95] grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.div
              className="card w-full max-w-md p-6 max-h-[92vh] overflow-y-auto no-scrollbar"
              initial={{ scale: 0.96, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-cream font-serif text-xl">
                  <Scissors className="text-gold" size={20} /> Запись
                </div>
                <button
                  onClick={onClose}
                  aria-label="Закрыть"
                  className="p-2 text-muted hover:text-cream transition-colors"
                >
                  <X size={22} />
                </button>
              </div>
              <p className="text-[11px] text-muted mt-1">{DEMO_BADGE}</p>

              <form onSubmit={submit} className="mt-5 grid grid-cols-1 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted">Услуга</label>
                  <select value={sel} onChange={(e) => setSel(e.target.value)} className="input mt-1.5">
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.free ? 'Бесплатно' : `${s.from ? 'от ' : ''}${s.price.toLocaleString('ru-RU')} ₽`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted">Барбер</label>
                  <select value={barber} onChange={(e) => setBarber(e.target.value)} className="input mt-1.5">
                    <option value="any">Любой мастер</option>
                    {TEAM.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} — {t.role}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted">Дата</label>
                    <input
                      type="date"
                      min={todayISO()}
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="input mt-1.5 [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted">Время</label>
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="input mt-1.5 [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted">Имя</label>
                  <input
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Как к вам обращаться?"
                    className="input mt-1.5"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted">Телефон</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 ..."
                    className="input mt-1.5"
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full mt-2">
                  <MessageCircle size={18} /> Записаться в WhatsApp
                </button>
              </form>
              <p className="text-[11px] text-muted text-center mt-3 leading-relaxed">
                Откроется чат с готовым сообщением. Номер тестовый — замените на реальный в
                конфигурации проекта.
              </p>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
