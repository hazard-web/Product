import { useEffect, useState } from 'react'
import { Menu, Ruler, ShoppingBag } from 'lucide-react'
import { useStore } from '@/bag'
import { Logo } from '@/components/Art'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const OFFERS = ['Free first exchange', 'Cash on delivery', 'XS to 5XL in every design', 'A new artist drop every month', 'Try it on before you buy']
const LINKS = [
  { id: 'fit', label: 'The fit' },
  { id: 'tryon', label: 'Try-on' },
  { id: 'shop', label: 'Shop' },
  { id: 'drops', label: 'Artist drops' },
]

export function OfferBar() {
  return (
    <aside aria-label="Store offers" className="border-b border-line bg-mist text-ink">
      <div className="hidden h-[34px] items-center justify-center gap-6 text-[12px] font-semibold uppercase tracking-[0.12em] min-[900px]:flex">
        {OFFERS.slice(0, 4).map((o, i) => (
          <span key={o} className={cn('flex items-center gap-6', i === 3 && 'max-[1099px]:hidden')}>
            {i > 0 && <b className="font-normal text-amber" aria-hidden="true">✦</b>}
            {o}
          </span>
        ))}
      </div>
      <p className="sr-only min-[900px]:hidden">{OFFERS.join('. ')}</p>
      <div className="marquee py-2 min-[900px]:hidden" aria-hidden="true">
        <div className="marquee-track">
          {[...OFFERS, ...OFFERS, ...OFFERS].map((o, i) => (
            <span key={i} className="whitespace-nowrap px-6 text-[12px] font-semibold uppercase tracking-[0.12em]">
              {o}
              <b className="pl-12 font-normal text-amber">✦</b>
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}

export function Header({ active, showLogo = true }: { active: string; showLogo?: boolean }) {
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
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 text-ink backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-[max(3vw,16px)]">
        <div className="flex items-center">
          <button onClick={() => setMenu(true)} aria-label="Open menu" className="-ml-2.5 grid h-11 w-11 place-items-center min-[960px]:hidden"><Menu className="h-5 w-5" /></button>
          <a href="#home" aria-hidden={!showLogo} tabIndex={showLogo ? undefined : -1} className={cn('hidden transition-opacity duration-300 min-[960px]:inline-flex', !showLogo && 'pointer-events-none opacity-0')}><Logo /></a>
        </div>
        <div className="justify-self-center">
          <a href="#home" aria-hidden={!showLogo} tabIndex={showLogo ? undefined : -1} className={cn('inline-flex min-h-11 items-center transition-opacity duration-300 min-[960px]:hidden', !showLogo && 'pointer-events-none opacity-0')}><Logo hindi={false} /></a>
          <nav aria-label="Main" className="hidden items-center gap-1 min-[960px]:flex">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={cn('relative px-4 py-5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-ink', active === l.id ? 'text-ink' : 'text-stone')}>
                {l.label}
                <span className={cn('absolute inset-x-4 bottom-[14px] h-[2px] origin-left bg-amber transition-transform duration-300', active === l.id ? 'scale-x-100' : 'scale-x-0')} />
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center justify-end gap-1">
          <a href="#size" className="flex h-11 min-w-11 items-center justify-center gap-2 px-2.5 text-[12px] font-semibold uppercase tracking-[0.12em]" aria-label="Find my size with NAAP ID">
            <Ruler className="h-[18px] w-[18px]" />
            <span className="hidden min-[960px]:inline">Find my size</span>
          </a>
          <button onClick={() => setOpen(true)} aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`} className="relative grid h-11 w-11 place-items-center">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className={cn('absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[12px] font-bold text-white transition-transform duration-300', bump && 'scale-125')}>{count}</span>}
          </button>
        </div>
      </div>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[min(320px,86vw)] border-line bg-white p-0">
          <div className="flex h-16 items-center border-b border-line px-5"><Logo /></div>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Sections of the NAAP store</SheetDescription>
          <nav className="grid px-5 py-3">
            {[...LINKS, { id: 'size', label: 'Find my size' }].map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setMenu(false)} className="border-b border-line py-4 text-[14px] font-semibold uppercase tracking-[0.1em]">{l.label}</a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
