import Navbar from './components/Navbar'
import FlightPlane from './components/FlightPlane'
import Hero from './components/Hero'
import LearnSection from './components/LearnSection'
import StyleSection from './components/StyleSection'
import InfoSection from './components/InfoSection'
import IncludesSection from './components/IncludesSection'
import PricingSection from './components/PricingSection'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import BackgroundAudio from './components/BackgroundAudio'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <a
        href="#contenido"
        className="sr-only z-[70] rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>

      <Navbar />
      <FlightPlane />

      <main id="contenido">
        <Hero />
        <LearnSection />
        <StyleSection />
        <InfoSection />
        <IncludesSection />
        <PricingSection />
        <CtaSection />
      </main>

      <Footer />
      <BackgroundAudio />
      <WhatsAppFloat />
    </div>
  )
}
