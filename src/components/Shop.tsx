import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { PRODUCT, PRODUCTS, inr, suggestedSize, type Product } from '@/data'
import { useStore } from '@/bag'
import { GarmentArt } from '@/components/Art'
import { cn } from '@/lib/utils'

type Filter = 'all' | 'basic' | 'artist'
const TABS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'basic', label: 'Basics' },
  { id: 'artist', label: 'Artist drops' },
]

function showShop(f: Filter) {
  window.dispatchEvent(new CustomEvent('naap-filter', { detail: f }))
  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
}

export function Categories() {
  const tiles = [
    { f: 'basic' as Filter, title: 'The basics', sub: 'Heavyweight tees and shorts, from ₹549', product: PRODUCT.heavy, colour: 0, bg: 'bg-[#ececea] text-ink', btn: 'bg-ink text-white group-hover:bg-black' },
    { f: 'artist' as Filter, title: 'Artist drops', sub: 'Indian art, printed to order, ₹799', product: PRODUCT.warli, colour: 0, bg: 'bg-amber text-ink', btn: 'bg-ink text-white group-hover:bg-black' },
  ]
  return (
    <section aria-label="Shop by category" className="grid gap-[3px] bg-cream min-[760px]:grid-cols-2">
      {tiles.map((t) => (
        <button key={t.f} onClick={() => showShop(t.f)} className={cn('group relative h-[clamp(380px,46vw,600px)] overflow-hidden text-left', t.bg)}>
          <GarmentArt product={t.product} colour={t.colour} shadow={false} className="absolute right-[-8%] top-[40%] h-[74%] w-auto -translate-y-1/2 transition-transform duration-700 group-hover:scale-[1.04] min-[760px]:top-1/2 min-[760px]:h-[92%]" />
          <span className="absolute bottom-[clamp(24px,4vw,48px)] left-[clamp(20px,4vw,48px)] grid justify-items-start gap-3">
            <span className="title text-[clamp(34px,3.6vw,52px)]">{t.title}</span>
            <span className="max-w-[24ch] text-[15px] opacity-80">{t.sub}</span>
            <span className={cn('pill-btn mt-1', t.btn)}>Shop now</span>
          </span>
        </button>
      ))}
    </section>
  )
}

function Card({ product }: { product: Product }) {
  const { add, naapId, openTryOn } = useStore()
  const mine = suggestedSize(product, naapId)
  const [colour, setColour] = useState(0)
  const [open, setOpen] = useState(false)
  const wearable = product.fit !== 'shorts'
  const range = `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`

  return (
    <article id={`t-${product.id}`} className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f1f1ee]">
        <GarmentArt product={product} colour={colour} className="absolute inset-0 m-auto h-[90%] w-[90%] transition-transform duration-500 group-hover:scale-[1.04]" />
        {product.kind === 'artist' && <span className="absolute left-0 top-3 bg-ink px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-cream max-[899px]:hidden">Artist drop</span>}
        {wearable && (
          <button onClick={() => openTryOn(product.id, colour)} aria-label={`Try on ${product.name}`} className="absolute right-1.5 top-1.5 h-11 bg-paper/90 px-3 text-[12px] font-semibold uppercase tracking-[0.1em] transition-opacity hover:bg-paper min-[900px]:opacity-0 min-[900px]:focus-visible:opacity-100 min-[900px]:group-hover:opacity-100">
            Try on
          </button>
        )}
        {open && (
          <div className="absolute inset-x-0 bottom-0 bg-paper/95 p-3 backdrop-blur-sm">
            <p className="mb-2 flex justify-between text-[12px] font-semibold uppercase tracking-[0.1em]">
              <span>Select size</span>
              {mine && <span className="text-copper-text">NAAP ID: {mine}</span>}
            </p>
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={`Add ${product.name} in size`}>
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    add(product.id, s, colour)
                    setOpen(false)
                  }}
                  className={cn('h-11 border bg-white text-[13px] font-semibold hover:border-ink hover:bg-ink hover:text-cream', s === mine ? 'border-amber ring-1 ring-amber' : 'border-line')}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-medium leading-snug">{product.name}</h3>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2">
            <span className="font-head text-[18px] text-ink">{inr(product.price)}</span>
            {product.colours.length > 1 && (
              <span className="flex" role="radiogroup" aria-label="Colour">
                {product.colours.map((c, i) => (
                  <button key={c.name} role="radio" aria-checked={colour === i} aria-label={c.name} onClick={() => setColour(i)} className="grid h-11 w-11 place-items-center">
                    <i className={cn('h-[18px] w-[18px] rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.2)]', colour === i && 'ring-1 ring-ink ring-offset-2 ring-offset-cream')} style={{ background: c.hex }} />
                  </button>
                ))}
              </span>
            )}
          </div>
          <p className="text-[13px] text-stone">
            Sizes {range}
            {mine && <span className="font-medium text-copper-text"> · Your size {mine}</span>}
          </p>
          <p className="mt-0.5 text-[13px] text-stone max-[899px]:hidden">{product.blurb}</p>
        </div>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close sizes' : `Add ${product.name} to bag`} className="grid h-11 w-11 shrink-0 place-items-center border border-ink/20 transition-colors hover:bg-ink hover:text-cream">
          {open ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>
    </article>
  )
}

export function Shop() {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = PRODUCTS.filter((p) => filter === 'all' || p.kind === filter)

  useEffect(() => {
    const onFilter = (e: Event) => setFilter((e as CustomEvent<Filter>).detail)
    const onHash = () => {
      if (location.hash === '#drops') setFilter('artist')
    }
    window.addEventListener('naap-filter', onFilter)
    window.addEventListener('hashchange', onHash)
    onHash()
    return () => {
      window.removeEventListener('naap-filter', onFilter)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  return (
    <section id="shop" className="bg-cream pb-[clamp(56px,7vw,96px)] pt-[clamp(48px,6vw,80px)]">
      <div className="mx-auto max-w-[1440px] px-[max(3vw,16px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="title">The launch range</h2>
          <p className="text-[15px] text-stone">₹549 to ₹799, in sizes from XS to 5XL.</p>
        </div>
        <div role="tablist" aria-label="Filter products" className="mt-6 flex gap-7 border-b border-line">
          {TABS.map((t) => {
            const n = PRODUCTS.filter((p) => t.id === 'all' || p.kind === t.id).length
            return (
              <button
                key={t.id}
                id={t.id === 'artist' ? 'drops' : undefined}
                role="tab"
                aria-selected={filter === t.id}
                onClick={() => setFilter(t.id)}
                className={cn('-mb-px min-h-11 border-b-2 text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors', filter === t.id ? 'border-ink text-ink' : 'border-transparent text-stone hover:text-ink')}
              >
                {t.label} <span className="font-normal text-stone">({n})</span>
              </button>
            )
          })}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 min-[900px]:grid-cols-3 min-[900px]:gap-x-4">
          {shown.map((p) => <Card key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
