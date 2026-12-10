import { useEffect, useState } from 'react'
import { useStore } from '@/bag'
import { Logo } from '@/components/Art'
import { cn } from '@/lib/utils'

const LINKS = [
  { id: 'fit', label: 'The fit' },
  { id: 'tryon', label: 'Try-on' },
  { id: 'size', label: 'NAAP ID' },
  { id: 'shop', label: 'Shop' },
]

export function Header({ inverted, active }: { inverted: boolean; active: string }) {
  const { count, setOpen, pulse } = useStore()
  const [bump, setBump] = useState(false)

  useEffect(() => {
    if (!pulse) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 500)
    return () => clearTimeout(t)
  }, [pulse])

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-[max(3vw,16px)] py-4">
      <a href="#home" aria-label="NAAP home" className={cn('transition-colors duration-500', inverted ? 'text-cream' : 'text-ink')}>
        <Logo />
      </a>
      <nav aria-label="Main" className={cn('flex gap-0.5 rounded-full p-[5px] transition-colors duration-500', inverted ? 'glass-dark' : 'glass-light')}>
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={cn(
              'whitespace-nowrap rounded-full px-4 py-[9px] text-[15px] font-medium transition-colors',
              inverted ? 'text-cream' : 'text-ink',
              active === l.id && (inverted ? 'bg-cream text-ink' : 'bg-ink text-cream'),
              l.id !== 'shop' && 'max-[680px]:hidden',
            )}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <button
        onClick={() => setOpen(true)}
        aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
        className={cn('inline-flex min-h-[46px] items-center gap-2.5 rounded-full pl-5 pr-2 font-semibold transition-colors duration-500', inverted ? 'bg-cream text-ink' : 'bg-ink text-cream')}
      >
        Bag
        <span className={cn('grid h-[30px] min-w-[30px] place-items-center rounded-full bg-amber px-1.5 text-sm text-ink transition-transform duration-300', bump && 'scale-125')}>{count}</span>
      </button>
    </header>
  )
}
