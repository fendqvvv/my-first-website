import { Instagram, MessageCircle, Scissors } from 'lucide-react'
import { CONFIG } from '../data'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-line">
      <div className="container-x py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-cream font-serif text-xl">
          <Scissors className="text-gold" size={20} />
          GENTLEMAN <span className="text-gold">ROSE</span>
        </div>
        <div className="flex gap-3">
          <a
            href={`https://wa.me/${CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-2 rounded-full border border-line text-muted hover:text-gold hover:border-gold transition-colors"
          >
            <MessageCircle size={18} />
          </a>
          <a
            href={CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 rounded-full border border-line text-muted hover:text-gold hover:border-gold transition-colors"
          >
            <Instagram size={18} />
          </a>
        </div>
        <p className="text-xs text-muted text-center md:text-right">
          © {new Date().getFullYear()} GENTLEMAN ROSE. Все права защищены.
          <br />
          Демо-версия сайта — контакты тестовые.
        </p>
      </div>
    </footer>
  )
}
