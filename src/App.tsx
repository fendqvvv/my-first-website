import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Team from './components/Team'
import Gallery from './components/Gallery'
import Benefits from './components/Benefits'
import Booking from './components/Booking'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import ServiceModal from './components/ServiceModal'
import Snowfall from './components/Snowfall'

export default function App() {
  // booking === null  -> closed
  // booking === 'default' -> open with default service
  // booking === <serviceId> -> open with that service preselected
  const [booking, setBooking] = useState<string | null>(null)
  const openBook = (id?: string) => setBooking(id ?? 'default')

  return (
    <>
      <Snowfall />
      <Navbar onBook={() => openBook()} />
      <main>
        <Hero onBook={openBook} />
        <About />
        <Services onBook={openBook} />
        <Team onBook={() => openBook()} />
        <Gallery />
        <Benefits />
        <Booking onBook={() => openBook()} />
        <Contacts onBook={openBook} />
      </main>
      <Footer />
      <ServiceModal booking={booking} onClose={() => setBooking(null)} />
    </>
  )
}
