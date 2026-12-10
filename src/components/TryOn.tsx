import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Upload, RotateCcw } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { GarmentArt } from '@/components/Art'
import { PRODUCT, PRODUCTS, inr, suggestedSize } from '@/data'
import { useStore } from '@/bag'
import { clamp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const OPTIONS = PRODUCTS.filter((p) => p.fit !== 'shorts').flatMap((p) => p.colours.map((_, colour) => ({ id: p.id, colour })))
const VIEW_TOP = 26
const VIEW_H = 533.3

function home(id: string) {
  const p = PRODUCT[id]
  const cy = (p.span[0] + p.span[1]) / 2
  return { x: 50, y: ((cy - VIEW_TOP) / VIEW_H) * 100, w: 115 }
}

export function TryOn() {
  const { tryOn, closeTryOn, add, naapId } = useStore()
  const [pick, setPick] = useState({ id: tryOn.id, colour: tryOn.colour })
  const [photo, setPhoto] = useState<string | null>(null)
  const [pos, setPos] = useState(home(tryOn.id))
  const p = PRODUCT[pick.id]
  const mine = suggestedSize(p, naapId)
  const [size, setSize] = useState(mine ?? 'M')
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!tryOn.open) return
    setPick({ id: tryOn.id, colour: tryOn.colour })
    setPos(home(tryOn.id))
  }, [tryOn.open, tryOn.id, tryOn.colour])

  useEffect(() => {
    setSize(mine ?? (p.sizes.includes('M') ? 'M' : p.sizes[0]))
  }, [pick.id, mine, p.sizes])

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo) }, [photo])

  const choose = (id: string, colour: number) => {
    setPick({ id, colour })
    setPos((cur) => ({ ...home(id), x: cur.x, w: cur.w }))
  }

  const scale = Math.round((pos.w / 115) * 100)
  const options = useMemo(() => OPTIONS, [])

  function down(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current
    const r = stage.current?.getBoundingClientRect()
    if (!d || !r) return
    setPos((cur) => ({ ...cur, x: clamp(d.px + ((e.clientX - d.x) / r.width) * 100, 0, 100), y: clamp(d.py + ((e.clientY - d.y) / r.height) * 100, 0, 100) }))
  }
  function key(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 5 : 1
    const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0
    const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0
    if (!dx && !dy) return
    e.preventDefault()
    setPos((cur) => ({ ...cur, x: clamp(cur.x + dx, 0, 100), y: clamp(cur.y + dy, 0, 100) }))
  }

  return (
    <Dialog open={tryOn.open} onOpenChange={(v) => !v && closeTryOn()}>
      <DialogContent className="max-h-[94svh] w-[calc(100%-24px)] max-w-[980px] gap-0 overflow-y-auto rounded-[4px] border-line bg-paper p-0">
        <div className="grid min-[760px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="p-4 min-[760px]:p-6">
            <div ref={stage} className="relative aspect-[3/4] touch-none overflow-hidden rounded-[2px] bg-[#ececea]">
              {photo ? (
                <img src={photo} alt="Your photo" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
              ) : (
                <svg viewBox={`100 ${VIEW_TOP} 400 ${VIEW_H}`} className="absolute inset-0 h-full w-full" role="img" aria-label="Drawn figure to try designs on">
                  <use href="#person" />
                  <g style={{ color: '#9a948a' }}><use href="#tee" /></g>
                </svg>
              )}
              <div
                role="slider"
                tabIndex={0}
                aria-label={`${p.name} position. Drag, or use the arrow keys, to line it up with your shoulders.`}
                aria-valuetext={`${Math.round(pos.x)}% across, ${Math.round(pos.y)}% down`}
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
                onKeyDown={key}
                className="absolute cursor-grab active:cursor-grabbing"
                style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: `${pos.w}%`, aspectRatio: '460 / 660', transform: 'translate(-50%, -50%)' }}
              >
                <GarmentArt product={p} colour={pick.colour} shadow={false} className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,.25)]" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <label htmlFor="tryon-scale" className="shrink-0 whitespace-nowrap text-sm font-medium">Size on photo</label>
              <input id="tryon-scale" type="range" min={50} max={200} value={scale} onChange={(e) => setPos((cur) => ({ ...cur, w: (Number(e.target.value) / 100) * 115 }))} className="naap-range min-w-0 flex-1" style={{ ['--fill' as string]: `${((scale - 50) / 150) * 100}%` }} />
              <button onClick={() => setPos(home(pick.id))} className="grid h-11 w-11 shrink-0 place-items-center rounded-[2px] border bg-white" aria-label="Reset position"><RotateCcw className="h-4 w-4" /></button>
            </div>
          </div>

          <div className="grid content-start gap-5 border-t p-5 min-[760px]:border-l min-[760px]:border-t-0 min-[760px]:p-7">
            <div className="pr-8">
              <DialogTitle className="title text-[32px]">Try it on</DialogTitle>
              <DialogDescription className="mt-1 text-[15px] text-stone">Line the tee up with your shoulders to see the design and fit on you.</DialogDescription>
            </div>

            <div>
              <p className="eyebrow text-copper-text">1 Your photo</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input ref={fileInput} id="tryon-file" type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); e.target.value = '' }} />
                <button onClick={() => fileInput.current?.click()} className="pill-btn bg-ink text-cream hover:bg-black"><Upload className="h-4 w-4" />{photo ? 'Change photo' : 'Upload a photo'}</button>
                {photo && <button onClick={() => setPhoto(null)} className="pill-btn border hover:bg-cream">Remove</button>}
              </div>
              <p className="mt-2 text-[13px] text-stone">Your photo stays in this browser. A straight-on photo from the waist up works best.</p>
            </div>

            <div>
              <p className="eyebrow text-copper-text">2 Pick a design</p>
              <div className="mt-2 grid grid-cols-5 gap-2" role="radiogroup" aria-label="Design">
                {options.map((o) => {
                  const op = PRODUCT[o.id]
                  const on = o.id === pick.id && o.colour === pick.colour
                  return (
                    <button key={`${o.id}-${o.colour}`} role="radio" aria-checked={on} aria-label={`${op.name}${op.colours.length > 1 ? `, ${op.colours[o.colour].name}` : ''}`} onClick={() => choose(o.id, o.colour)} className={cn('aspect-square rounded-[2px] border-2 bg-[#f1f1ee] p-1', on ? 'border-amber' : 'border-transparent hover:border-line')}>
                      <GarmentArt product={op} colour={o.colour} shadow={false} className="h-full w-full" />
                    </button>
                  )
                })}
              </div>
              <p className="mt-2 text-[15px] font-medium">{p.name}{p.colours.length > 1 ? `, ${p.colours[pick.colour].name}` : ''}</p>
            </div>

            <div>
              <p className="eyebrow text-copper-text">3 Your size</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Size">
                {p.sizes.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} onClick={() => setSize(s)} className={cn('chip', size === s ? 'border-ink bg-ink text-cream' : 'bg-white hover:bg-cream', s === mine && size !== s && 'border-amber')}>{s}</button>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-stone">{mine ? `NAAP ID suggests ${mine}.` : naapId ? 'This design doesn’t come in your NAAP ID size yet.' : 'Save your NAAP ID to get a size suggestion.'}</p>
            </div>

            <button onClick={() => { add(pick.id, size, pick.colour); closeTryOn() }} className="pill-btn bg-amber text-ink hover:bg-[#f5b85a]">Add to bag, {inr(p.price)}</button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
