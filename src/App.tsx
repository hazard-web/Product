import { useEffect, useState } from 'react'
import { StoreProvider } from '@/bag'
import { GarmentDefs } from '@/components/Art'
import { Header, OfferBar } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { FitFilm, TryOnFilm } from '@/components/Films'
import { SizeFinder } from '@/components/SizeFinder'
import { Categories, Shop } from '@/components/Shop'
import { Footer, Join, Promises } from '@/components/Closing'
import { BagSheet } from '@/components/BagSheet'
import { TryOn } from '@/components/TryOn'
import { Toaster } from '@/components/ui/sonner'
import { kick, onFrame, startEngine } from '@/lib/engine'

const ZONES: [string, string][] = [
  ['home', ''],
  ['fit', 'fit'],
  ['tryon', 'tryon'],
  ['size', ''],
  ['categories', 'shop'],
  ['shop', 'shop'],
  ['why', ''],
  ['join', ''],
  ['foot', ''],
]

export default function App() {
  const [active, setActive] = useState('')
  const [markInView, setMarkInView] = useState(true)

  // The header logo stays hidden while the big hero NAAP is on screen, so the name shows once.
  useEffect(() => {
    const el = document.getElementById('hero-mark')
    if (!el || !('IntersectionObserver' in window)) {
      setMarkInView(false)
      return
    }
    const io = new IntersectionObserver(([e]) => setMarkInView(e.intersectionRatio > 0.4), { rootMargin: '-64px 0px 0px 0px', threshold: [0, 0.4, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    startEngine()
    const stop = onFrame(() => {
      for (const [id, nav] of ZONES) {
        const r = document.getElementById(id)?.getBoundingClientRect()
        if (r && r.top <= 72 && r.bottom > 72) {
          setActive(nav)
          return
        }
      }
    })
    kick()
    return () => {
      stop()
    }
  }, [])

  return (
    <StoreProvider>
      <GarmentDefs />
      <OfferBar />
      <Header active={active} showLogo={!markInView} />
      <main>
        <Hero />
        <FitFilm />
        <TryOnFilm />
        <SizeFinder />
        <div id="categories"><Categories /></div>
        <Shop />
        <Promises />
        <Join />
      </main>
      <Footer />
      <BagSheet />
      <TryOn />
      <Toaster position="bottom-center" toastOptions={{ classNames: { toast: '!rounded-[2px] !bg-ink !text-cream !border-0 !justify-center !uppercase !tracking-[0.08em] !text-[12px] !font-semibold' } }} />
    </StoreProvider>
  )
}
