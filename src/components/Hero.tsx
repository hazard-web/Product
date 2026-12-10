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
    <svg viewBox="0 0 180 20" className="tape mt-3 block h-[20px] w-[180px]" aria-hidden="true">
      <rect width="180" height="20" rx="3" fill="#f0a83a" />
      <g stroke="#17140f" strokeWidth="1.2">{ticks}</g>
      <rect x="166" y="3" width="10" height="14" rx="1.5" fill="#c9c1b0" />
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
    <section id="home" aria-label="NAAP" className={cn('hero relative flex min-h-[calc(100svh-100px)] flex-col overflow-hidden pt-[clamp(16px,4vh,40px)]', day && 'day')}>
      <div className="hero-glow" />

      <div className="relative mx-auto grid w-full max-w-[1240px] items-end gap-x-14 gap-y-4 px-[max(5vw,16px)] pt-2 min-[900px]:pt-4 min-[900px]:grid-cols-[auto_minmax(0,1fr)]">
        <div>
          <p className="eyebrow">A new artist drop every month</p>
          <h1 className="font-head mt-3 text-[clamp(64px,min(12vw,15vh),150px)] font-bold leading-[.86]">NAAP</h1>
          <Tape />
          <p className="soft mt-2 text-[15px]"><span lang="hi" className="font-medium">नाप</span> means measurement</p>
        </div>
        <div className="pb-1">
          <p className="font-head text-[clamp(30px,3.2vw,44px)]">Clothes that fit India.</p>
          <p className="soft mt-2 max-w-[50ch] text-[16px] min-[600px]:text-[17px]">Youth fashion built on Indian bodies and Indian artists, with virtual try-on, in every size from XS to 5XL.</p>
          <div className="mt-4 flex flex-wrap gap-2.5 min-[600px]:mt-5 min-[600px]:gap-3">
            <a href="#shop" className="pill-btn bg-amber text-ink hover:bg-[#f5b85a] max-[600px]:px-4">Shop now</a>
            <a href="#size" className={cn('pill-btn border max-[600px]:px-4', day ? 'border-ink/25 text-ink hover:bg-ink/5' : 'border-cream/30 text-cream hover:bg-cream/10')}>Find my size</a>
          </div>
        </div>
      </div>

      <div className="relative mt-[clamp(20px,4vh,40px)]">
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
                {g.size === mine && <i className="ml-1.5 inline-block h-2 w-2 rounded-full bg-copper" aria-hidden="true" />}
              </span>
            </button>
          ))}
        </div>
        <div className="mx-auto mt-3 flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-[max(5vw,16px)]">
          <p className="soft text-[15px]">
            <span className="strong font-semibold">{HEAVY.name}, {HEAVY.colours[colour].name.toLowerCase()}.</span> Same cut and same price, {inr(HEAVY.price)}, from S to 5XL.
            {mine ? ` Your NAAP ID size is ${mine}.` : ''}
          </p>
          <button onClick={() => add(HEAVY.id, size, colour)} className="pill-btn bg-amber text-ink hover:bg-[#f5b85a]">Add size {size} to bag</button>
        </div>
      </div>

      <div className="relative mx-auto mt-auto flex w-full max-w-[1240px] items-center justify-between gap-3 px-[max(5vw,16px)] pb-5 pt-5 text-sm">
        <span className="cue soft max-[600px]:hidden"><i />Scroll to discover</span>
        <label className={cn('ml-auto flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[2px] px-4 text-[12px] font-semibold uppercase tracking-[0.1em]', day ? 'glass-light text-ink' : 'glass-dark text-cream')}>
          Day
          <Switch checked={!day} onCheckedChange={(v) => onDay(!v)} aria-label="Night view" className="data-[state=checked]:bg-amber data-[state=unchecked]:bg-[#d8cdb9]" />
          Night
        </label>
      </div>
    </section>
  )
}
