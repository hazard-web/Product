import { useEffect, useState } from 'react'
import { ARTIST, BASICS, inr, suggestedSize, type Product } from '@/data'
import { useStore } from '@/bag'
import { GarmentArt } from '@/components/Art'
import { cn } from '@/lib/utils'

function Tile({ product }: { product: Product }) {
  const { add, naapId, openTryOn } = useStore()
  const mine = suggestedSize(product, naapId)
  const [colour, setColour] = useState(0)
  const [size, setSize] = useState<string>(mine ?? (product.sizes.includes('M') ? 'M' : product.sizes[0]))
  const top = product.kind === 'artist' || product.fit !== 'shorts'

  useEffect(() => {
    if (mine) setSize(mine)
  }, [mine])

  return (
    <article id={`t-${product.id}`} className="flex flex-col overflow-hidden rounded-[20px] border bg-paper">
      <div className="relative grid aspect-[1/1.02] place-items-center bg-[#efe6d6]">
        <GarmentArt product={product} colour={colour} className="h-[94%] w-[84%]" />
        {product.kind === 'artist' && <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[13px] font-medium text-cream">Printed after you order</span>}
      </div>
      <div className="grid flex-1 content-start gap-2.5 px-[18px] pb-[18px] pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-head text-[22px]">{product.name}</h3>
          <span className="font-head whitespace-nowrap text-[22px] text-copper-text">{inr(product.price)}</span>
        </div>
        <p className="text-[15px] text-stone">{product.blurb}</p>
        {product.colours.length > 1 && (
          <div className="flex items-center gap-1.5">
            <div className="flex" role="radiogroup" aria-label="Colour">
              {product.colours.map((c, i) => (
                <button key={c.name} role="radio" aria-checked={colour === i} aria-label={c.name} onClick={() => setColour(i)} className="grid h-11 w-11 place-items-center">
                  <i className={cn('h-6 w-6 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.18)]', colour === i && 'ring-2 ring-ink ring-offset-2 ring-offset-paper')} style={{ background: c.hex }} />
                </button>
              ))}
            </div>
            <span className="text-sm text-stone">{product.colours[colour].name}</span>
          </div>
        )}
        <div>
          <div className="mb-1.5 flex justify-between text-[13px] text-stone">
            <span>Size {product.sizes[0]} to {product.sizes[product.sizes.length - 1]}</span>
            {mine ? <span className="font-semibold text-copper-text">NAAP ID: {mine}</span> : naapId ? <span>Your size isn't in this design yet</span> : <a href="#size" className="underline underline-offset-2">Find my size</a>}
          </div>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Size">
            {product.sizes.map((s) => (
              <button
                key={s}
                role="radio"
                aria-checked={size === s}
                onClick={() => setSize(s)}
                className={cn('chip', size === s ? 'border-ink bg-ink text-cream' : 'bg-white hover:bg-cream', s === mine && size !== s && 'border-amber')}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-1 flex flex-wrap gap-2">
          {top && <button onClick={() => openTryOn(product.id, colour)} className="pill-btn flex-[1_1_110px] border border-ink/20 hover:bg-cream">Try it on</button>}
          <button onClick={() => add(product.id, size, colour)} className="pill-btn flex-[1_1_120px] bg-ink text-cream hover:bg-black">Add to bag</button>
        </div>
      </div>
    </article>
  )
}

export function Shop() {
  return (
    <section id="shop" className="band bg-cream pt-0">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-8 max-w-[720px]">
          <p className="eyebrow text-copper-text">Launch range</p>
          <h2 className="font-head mt-3 text-[clamp(36px,4.6vw,56px)]">Three basics, up to 5XL</h2>
          <p className="mt-3 text-[17px] text-stone">Heavyweight cotton, cut for Indian bodies and made in small batches.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 min-[620px]:grid-cols-2 min-[1000px]:grid-cols-3">
          {BASICS.map((p) => <Tile key={p.id} product={p} />)}
        </div>

        <div id="drops" className="mb-8 mt-[clamp(56px,7vw,96px)] max-w-[720px]">
          <p className="eyebrow text-copper-text">Artist drops</p>
          <h2 className="font-head mt-3 text-[clamp(36px,4.6vw,56px)]">Six designs from Indian art</h2>
          <p className="mt-3 text-[17px] text-stone">Each tee is printed after you order, in sizes S to 3XL. A new collection lands every month.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 min-[620px]:grid-cols-2 min-[1000px]:grid-cols-3">
          {ARTIST.map((p) => <Tile key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
