import { useEffect, useRef, useState } from 'react'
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

const ZONES: [string, string, (day: boolean) => boolean][] = [
  ['home', '', (day) => !day],
  ['categories', 'shop', () => false],
  ['shop', 'shop', () => false],
  ['fit', 'fit', () => false],
  ['size', '', () => false],
  ['tryon', 'tryon', () => true],
  ['why', '', () => false],
  ['join', '', () => false],
  ['foot', '', () => true],
]

export default function App() {
  const [day, setDay] = useState(false)
  const [bar, setBar] = useState({ dark: true, active: '' })
  const dayRef = useRef(day)
  dayRef.current = day

  useEffect(() => {
    startEngine()
    const stop = onFrame(() => {
      for (const [id, nav, dark] of ZONES) {
        const r = document.getElementById(id)?.getBoundingClientRect()
        if (r && r.top <= 72 && r.bottom > 72) {
          const d = dark(dayRef.current)
          setBar((b) => (b.dark === d && b.active === nav ? b : { dark: d, active: nav }))
          return
        }
      }
    })
    kick()
    return () => {
      stop()
    }
  }, [])

  useEffect(() => kick(), [day])

  return (
    <StoreProvider>
      <GarmentDefs />
      <OfferBar />
      <Header dark={bar.dark} active={bar.active} />
      <main>
        <Hero day={day} onDay={setDay} />
        <div id="categories"><Categories /></div>
        <Shop />
        <FitFilm />
        <SizeFinder />
        <TryOnFilm />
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
