/* ============================================================================
   GENTLEMAN ROSE — единая конфигурация сайта
   ----------------------------------------------------------------------------
   ВСЕ ДЕМО-ДАННЫЕ ВЫНЕСЕНЫ СЮДА.
   Номер WhatsApp и адрес ниже — ТЕСТОВЫЕ, не являются реальными контактами
   барбершопа. Замените их на настоящие перед запуском в production.
   ========================================================================== */

export const CONFIG = {
  brand: 'GENTLEMAN ROSE',
  city: 'Санкт-Петербург',

  /* ── ДЕМО: тестовый номер WhatsApp (не реальный контакт) ──────────────── */
  isDemo: true,
  whatsappNumber: '79990000000', // только цифры, без + и пробелов
  phoneDisplay: '+7 999 000-00-00',
  email: 'hello@gentleman-rose.ru',
  instagram: 'https://instagram.com/gentleman.rose',

  /* ── ДЕМО: тестовый адрес в Санкт-Петербурге (не реальный адрес) ──────── */
  address: {
    street: 'Невский пр., 12',
    note: 'Вход со двора · тестовый адрес для демонстрации',
    // координаты центра СПб — используются для карты
    coords: [30.335098, 59.93428] as [number, number],
  },

  hours: 'Ежедневно 10:00 – 22:00',
}

export const DEMO_BADGE = 'Демо-версия · контакты и адрес тестовые'

/* ── Услуги (прайс-лист) ─────────────────────────────────────────────────
   Цены фиксированные, не меняйте самостоятельно.
   from:true  → отображается «от N ₽»
   free:true  → «Бесплатно» (выделено как бонус)
   duration:'—' → строка с временем не выводится
*/
export interface Service {
  id: string
  name: string
  price: number
  duration: string
  description: string
  image: string
  from?: boolean
  free?: boolean
  badge?: string
}

export const SERVICES: Service[] = [
  {
    id: 'haircut',
    name: 'Мужская стрижка',
    price: 600,
    duration: '45 мин',
    description: 'Современная стрижка с текстурой, объёмом и укладкой под ваш тип лица.',
    image: '/images/s-haircut.webp',
    badge: 'Хит',
  },
  {
    id: 'edge',
    name: 'Окантовка',
    price: 200,
    duration: '15 мин',
    description: 'Чёткая линия роста волос и шеи. Быстрый свежий вид между визитами.',
    image: '/images/s-edge.webp',
  },
  {
    id: 'wax',
    name: 'Воск',
    price: 200,
    from: true,
    duration: '10 мин',
    description: 'Профессиональная укладка воском или матовой пастой на выбор.',
    image: '/images/s-wax.webp',
  },
  {
    id: 'beard',
    name: 'Борода',
    price: 600,
    duration: '30 мин',
    description: 'Коррекция и оформление бороды горячим полотном.',
    image: '/images/beard-1.webp',
  },
  {
    id: 'henna',
    name: 'Хна',
    price: 700,
    from: true,
    duration: '40 мин',
    description: 'Натуральная хна для бороды или волос — цвет, уход и плотность.',
    image: '/images/s-henna.webp',
  },
  {
    id: 'perm',
    name: 'Химическая завивка',
    price: 10000,
    duration: '2–3 ч',
    description: 'Текстура и объём для прямых волос. Стойкий естественный результат.',
    image: '/images/s-perm.webp',
  },
  {
    id: 'keratin',
    name: 'Кератин',
    price: 5000,
    duration: '2 ч',
    description: 'Выпрямление и питание для здорового блеска и послушных волос.',
    image: '/images/s-keratin.webp',
  },
  {
    id: 'wash',
    name: 'Мытьё головы',
    price: 0,
    free: true,
    duration: '10 мин',
    description: 'Релаксирующее мытьё с массажем — в подарок к любой услуге.',
    image: '/images/interior-2.webp',
    badge: 'Бонус',
  },
]

/* ── Команда барберов ──────────────────────────────────────────────────── */
export interface Barber {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

export const TEAM: Barber[] = [
  {
    id: 'artem',
    name: 'Артём',
    role: 'Барбер-стилист',
    bio: 'Специализация: текстурные стрижки, fringe и современные fade. Чувствует форму.',
    image: '/images/team-1.webp',
  },
  {
    id: 'maksim',
    name: 'Максим',
    role: 'Мастер бороды',
    bio: 'Оформление бороды горячим полотном, уход и коррекция формы под лицо.',
    image: '/images/team-2.webp',
  },
  {
    id: 'igor',
    name: 'Игорь',
    role: 'Топ-барбер',
    bio: 'Объём, long flow и аккуратная линия. Любит натуральную текстуру.',
    image: '/images/team-3.webp',
  },
  {
    id: 'dmitry',
    name: 'Дмитрий',
    role: 'Барбер-универсал',
    bio: 'Стрижки, бритьё и детские причёски. Работает с любым типом волос.',
    image: '/images/team-4.webp',
  },
]

/* ── Галерея работ ─────────────────────────────────────────────────────── */
export interface GalleryItem {
  image: string
  title: string
  tag: string
}

export const GALLERY: GalleryItem[] = [
  { image: '/images/g-fringe1.webp', title: 'Textured fringe', tag: 'Текстура' },
  { image: '/images/g-crop1.webp', title: 'Modern crop', tag: 'Короткая' },
  { image: '/images/g-flow1.webp', title: 'Middle part flow', tag: 'Flow' },
  { image: '/images/g-flow2.webp', title: 'Modern flow', tag: 'Средняя длина' },
  { image: '/images/g-lowfade.webp', title: 'Low fade', tag: 'Fade' },
  { image: '/images/g-fluffy1.webp', title: 'Fluffy texture', tag: 'Объём' },
  { image: '/images/g-longflow.webp', title: 'Long hair classic', tag: 'Удлинённая' },
  { image: '/images/g-fade2.webp', title: 'Taper fade', tag: 'Fade' },
]

/* ── Преимущества ──────────────────────────────────────────────────────── */
export interface Benefit {
  icon: string // lucide icon name handled in component
  title: string
  text: string
}

export const BENEFITS: Benefit[] = [
  {
    icon: 'Sparkles',
    title: 'Премиальная косметика',
    text: 'Работаем только с проверенными брендами и профессиональными средствами.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Стерильность',
    text: 'Одноразовые материалы, дезинфекция и стерилизация после каждого клиента.',
  },
  {
    icon: 'CalendarCheck',
    title: 'Запись онлайн',
    text: 'Запишитесь к барберу за минуту прямо из сайта через WhatsApp.',
  },
  {
    icon: 'Award',
    title: 'Опыт и мастерство',
    text: 'Более 10 лет практики и сотни довольных постоянных клиентов.',
  },
]

export const NAV_LINKS = [
  { href: '#home', label: 'Главная' },
  { href: '#about', label: 'О нас' },
  { href: '#services', label: 'Услуги' },
  { href: '#team', label: 'Команда' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#contact', label: 'Контакты' },
]
