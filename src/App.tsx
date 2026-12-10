import { useEffect, useRef, useState } from 'react'
import { StoreProvider } from '@/bag'
import { GarmentDefs } from '@/components/Art'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { FitFilm, TryOnFilm } from '@/components/Films'
import { SizeFinder } from '@/components/SizeFinder'
import { Shop } from '@/components/Shop'
import { Footer, Join, Why } from '@/components/Closing'
import { BagSheet } from '@/components/BagSheet'
import { TryOn } from '@/components/TryOn'
import { Toaster } from '@/components/ui/sonner'
import { kick, onFrame, startEngine } from '@/lib/engine'

const ZONES: [string, string, (day: boolean) => boolean][] = [
  ['home', 'home', (day) => !day],
  ['fit', 'fit', () => false],
  ['tryon', 'tryon', () => true],
  ['size', 'size', () => false],
  ['shop', 'shop', () => false],
  ['why', 'shop', () => true],
  ['join', 'shop', () => false],
  ['foot', 'shop', () => true],
]

export default function App() {
  const [day, setDay] = useState(false)
  const [bar, setBar] = useState({ inverted: true, active: 'home' })
  const dayRef = useRef(day)
  dayRef.current = day

  useEffect(() => {
    startEngine()
    const stop = onFrame(() => {
      for (const [id, nav, dark] of ZONES) {
        const r = document.getElementById(id)?.getBoundingClientRect()
        if (r && r.top <= 40 && r.bottom > 40) {
          const inverted = dark(dayRef.current)
          setBar((b) => (b.inverted === inverted && b.active === nav ? b : { inverted, active: nav }))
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
      <Header inverted={bar.inverted} active={bar.active} />
      <main>
        <Hero day={day} onDay={setDay} />
        <FitFilm />
        <TryOnFilm />
        <SizeFinder />
        <Shop />
        <Why />
        <Join />
      </main>
      <Footer />
      <BagSheet />
      <TryOn />
      <Toaster position="bottom-center" toastOptions={{ classNames: { toast: '!rounded-full !bg-ink !text-cream !border-0 !justify-center' } }} />
    </StoreProvider>
  )
}
