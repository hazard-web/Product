import { useEffect, useState } from 'react'
import { Menu, Ruler, ShoppingBag } from 'lucide-react'
import { useStore } from '@/bag'
import { Logo } from '@/components/Art'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const OFFERS = ['Free first exchange', 'Cash on delivery', 'XS to 5XL in every design', 'A new artist drop every month', 'Try it on before you buy']
const LINKS = [
  { id: 'shop', label: 'Shop' },
  { id: 'drops', label: 'Artist drops' },
  { id: 'fit', label: 'The fit' },
  { id: 'tryon', label: 'Try-on' },
]

export function OfferBar() {
  return (
    <div className="marquee bg-ink py-2.5 text-cream" aria-label={OFFERS.join(', ')}>
      <div className="marquee-track" aria-hidden="true">
        {[...OFFERS, ...OFFERS, ...OFFERS].map((o, i) => (
          <span key={i} className="whitespace-nowrap px-6 text-[12px] font-semibold uppercase tracking-[0.14em]">
            {o}
            <b className="pl-12 font-normal text-amber">✦</b>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Header({ dark, active }: { dark: boolean; active: string }) {
  const { count, setOpen, pulse } = useStore()
  const [bump, setBump] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    if (!pulse) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 500)
    return () => clearTimeout(t)
  }, [pulse])

  return (
    <header className={cn('sticky top-0 z-40 border-b transition-colors duration-500', dark ? 'border-seam bg-ink text-cream' : 'border-line bg-cream text-ink')}>
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-[max(3vw,16px)]">
        <nav aria-label="Main" className="flex items-center">
          <button onClick={() => setMenu(true)} aria-label="Open menu" className="-ml-2.5 grid h-11 w-11 place-items-center min-[900px]:hidden"><Menu className="h-5 w-5" /></button>
          <div className="hidden gap-7 min-[900px]:flex">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={cn('py-2 text-[13px] font-semibold uppercase tracking-[0.1em] underline-offset-[8px] hover:underline', active === l.id && 'underline decoration-amber decoration-2')}>
                {l.label}
              </a>
            ))}
          </div>
        </nav>
        <a href="#home" aria-label="NAAP home" className="justify-self-center"><Logo /></a>
        <div className="flex items-center justify-end gap-1">
          <a href="#size" className="flex h-11 items-center gap-2 px-2.5 text-[13px] font-semibold uppercase tracking-[0.1em]" aria-label="NAAP ID size finder">
            <Ruler className="h-5 w-5" />
            <span className="hidden min-[900px]:inline">NAAP ID</span>
          </a>
          <button onClick={() => setOpen(true)} aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`} className="relative grid h-11 w-11 place-items-center">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className={cn('absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-amber px-1 text-[11px] font-bold text-ink transition-transform duration-300', bump && 'scale-125')}>{count}</span>}
          </button>
        </div>
      </div>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[min(320px,86vw)] border-line bg-cream p-0">
          <div className="flex h-16 items-center border-b border-line px-5"><Logo /></div>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Sections of the NAAP store</SheetDescription>
          <nav className="grid px-5 py-3">
            {[...LINKS, { id: 'size', label: 'NAAP ID size finder' }].map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setMenu(false)} className="border-b border-line py-4 text-[15px] font-semibold uppercase tracking-[0.08em]">{l.label}</a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
