import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Switch } from '@/components/ui/switch'
import { GRADES, PRODUCT, inr, suggestedSize } from '@/data'
import { useStore } from '@/bag'
import { cn } from '@/lib/utils'

const HEAVY = PRODUCT.heavy

function Tape() {
  const ticks = Array.from({ length: 29 }, (_, i) => {
    const x = 4 + i * 6
    const h = i % 5 === 0 ? 10 : 5
    return <path key={i} d={`M${x} 0v${h}`} />
  })
  return (
    <svg viewBox="0 0 180 20" className="tape mx-auto mt-3 block h-[18px] w-[170px]" aria-hidden="true">
      <rect width="180" height="20" rx="3" fill="#f0a83a" />
      <g stroke="#111111" strokeWidth="1.2">{ticks}</g>
      <rect x="166" y="3" width="10" height="14" rx="1.5" fill="#cfcfca" />
    </svg>
  )
}

export function Hero({ day, onDay }: { day: boolean; onDay: (v: boolean) => void }) {
  const { naapId, add } = useStore()
  const mine = suggestedSize(HEAVY, naapId)
  const [size, setSize] = useState(mine ?? 'L')
  const rail = useRef<HTMLDivElement>(null)
  const colour = day ? 0 : 1

  useEffect(() => {
    if (mine) setSize(mine)
  }, [mine])

  function pick(s: string) {
    setSize(s)
    const el = rail.current?.querySelector<HTMLElement>(`[data-size="${s}"]`)
    const r = rail.current
    if (el && r && r.scrollWidth > r.clientWidth) r.scrollTo({ left: el.offsetLeft - r.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' })
  }

  return (
    <section id="home" aria-label="NAAP" className={cn('hero relative flex min-h-[calc(100svh-98px)] flex-col justify-center overflow-hidden', day && 'day')}>
      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col items-center px-[max(5vw,16px)] pt-[clamp(24px,5vh,56px)] text-center">
        <h1 className="font-head text-[clamp(72px,min(11vw,13vh),132px)] font-bold leading-[.85] tracking-[0.03em]">NAAP</h1>
        <Tape />
        <p className="soft mt-2.5 text-[15px] tracking-[0.02em]"><span lang="hi" className="font-semibold">नाप</span> means measurement</p>
        <p className="font-head mt-[clamp(14px,2.4vh,24px)] text-[clamp(24px,2.4vw,34px)] font-medium uppercase tracking-[0.02em]">Clothes that fit India.</p>
        <div className="mt-[clamp(14px,2.4vh,24px)] flex flex-wrap justify-center gap-2.5">
          <a href="#shop" className={cn('pill-btn', day ? 'bg-ink text-white hover:bg-black' : 'bg-white text-ink hover:bg-white/90')}>Shop now</a>
          <a href="#size" className={cn('pill-btn border', day ? 'border-ink/30 bg-white/60 text-ink hover:bg-white' : 'border-white/30 text-white hover:bg-white/10')}>Find my size</a>
        </div>
      </div>

      <div className="relative mt-[clamp(18px,3.6vh,36px)]">
        <div className="rail-bar" aria-hidden="true" />
        <div ref={rail} className="rail" role="radiogroup" aria-label="Heavyweight Oversized Tee sizes">
          {GRADES.map((g, i) => (
            <button
              key={g.size}
              data-size={g.size}
              role="radio"
              aria-checked={size === g.size}
              aria-label={`Size ${g.size}${g.size === mine ? ', your NAAP ID size' : ''}`}
              onClick={() => pick(g.size)}
              className={cn('rail-item', size === g.size && 'on')}
              style={{ '--sx': g.sx, '--i': i } as CSSProperties}
            >
              <span className="drop">
                <span className="sway">
                  <svg viewBox={`${300 - 200 * g.sx} 40 ${400 * g.sx} 600`} className="rail-tee" aria-hidden="true">
                    <use href="#hanger" />
                    <g transform={`translate(300 138) scale(${g.sx} ${g.sy}) translate(-300 -138)`} className="garment" style={{ color: HEAVY.colours[colour].hex }}>
                      <use href="#ot" />
                    </g>
                  </svg>
                </span>
              </span>
              <span className="rail-chip">
                {g.size}
                {g.size === mine && <i className="ml-1.5 inline-block h-2 w-2 rounded-full bg-amber" aria-hidden="true" />}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-center gap-x-6 gap-y-3 px-[max(5vw,16px)] pb-6 pt-[clamp(16px,3vh,28px)] min-[760px]:justify-between">
        <p className="soft text-center text-[14px] min-[760px]:text-left">
          <span className="strong font-semibold">{HEAVY.name}</span>, {inr(HEAVY.price)} in every size.{mine ? ` Your NAAP ID size is ${mine}.` : ''}
          <button onClick={() => add(HEAVY.id, size, colour)} className="link-u strong ml-3 align-baseline">Add {size} to bag</button>
        </p>
        <label className={cn('flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-[2px] px-3.5 text-[11px] font-semibold uppercase tracking-[0.12em]', day ? 'border border-line bg-white/70 text-ink' : 'border border-white/20 text-white')}>
          Day
          <Switch checked={!day} onCheckedChange={(v) => onDay(!v)} aria-label="Night view" className="data-[state=checked]:bg-amber data-[state=unchecked]:bg-[#d6d6d2]" />
          Night
        </label>
      </div>
    </section>
  )
}
