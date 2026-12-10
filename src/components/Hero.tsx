import { useEffect, useState, type CSSProperties } from 'react'
import { GRADES, PRODUCT, inr, suggestedSize } from '@/data'
import { useStore } from '@/bag'
import { cn } from '@/lib/utils'

const HEAVY = PRODUCT.heavy
const LAST = GRADES.length - 1

export function Hero() {
  const { naapId, add } = useStore()
  const mine = suggestedSize(HEAVY, naapId)
  const [i, setI] = useState(() => Math.max(0, GRADES.findIndex((g) => g.size === (mine ?? 'L'))))
  const g = GRADES[i]

  useEffect(() => {
    if (!mine) return
    const k = GRADES.findIndex((x) => x.size === mine)
    if (k >= 0) setI(k)
  }, [mine])

  return (
    <section id="home" aria-label="NAAP" className="hero-tape grid bg-mist text-ink min-[900px]:min-h-[calc(100svh-98px)] min-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[1200px]:grid-cols-[560px_minmax(0,1fr)]">
      <div className="flex flex-col justify-center px-[max(5vw,20px)] pb-2 pt-10 min-[900px]:py-12 min-[900px]:pl-[clamp(40px,5.5vw,80px)] min-[900px]:pr-10">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-copper-text min-[900px]:text-[13px]">A new artist drop every month</p>
        <h1 id="hero-mark" className="hero-mark font-head mt-3 font-bold min-[900px]:mt-3.5">NAAP</h1>
        <span className="mt-4 block h-[7px] w-24 rounded-full bg-amber min-[900px]:mt-5" aria-hidden="true" />
        <p className="mt-4 text-[16px] font-semibold min-[900px]:text-[17px]">
          <span lang="hi" className="font-bold text-copper-text">नाप</span> means measurement
        </p>
        <h2 className="font-head mt-5 text-[clamp(30px,3.2vw,42px)] font-semibold leading-[1.05]">Clothes that fit India.</h2>
        <p className="mt-3.5 max-w-[40ch] text-[16px] leading-relaxed text-stone min-[900px]:text-[17px]">Youth fashion built on Indian bodies and Indian artists, with virtual try-on, in every size from XS to 5XL.</p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href="#shop" className="pill-btn bg-ink text-white hover:bg-black">Shop now</a>
          <a href="#size" className="pill-btn border border-ink text-ink hover:bg-white">Find my size</a>
        </div>
      </div>

      <div className="flex flex-col justify-center px-[max(5vw,20px)] pb-8 pt-6 min-[900px]:py-10 min-[900px]:pl-10 min-[900px]:pr-[clamp(32px,5.5vw,80px)]">
        <div className="relative" style={{ height: 'calc(var(--tee-base) * 1.45)' }}>
          <div className="absolute inset-x-0 top-[calc(var(--tee-base)*0.045)] h-[5px] rounded-full bg-[#9a9a96]" aria-hidden="true" />
          <div className="absolute inset-y-0 left-0 right-[min(110px,30%)] flex justify-center min-[1200px]:right-[240px]">
            <svg viewBox="20 40 560 580" className="tape-tee h-full w-auto overflow-visible" role="img" aria-label={`Black heavyweight oversized tee in size ${g.size}`}>
              <use href="#hanger" />
              <g style={{ color: HEAVY.colours[0].hex, transform: `scale(${g.sx}, ${g.sy})`, transformOrigin: '300px 138px', transition: 'transform 0.5s cubic-bezier(0.3, 1.3, 0.5, 1)' }}>
                <use href="#ot" />
              </g>
            </svg>
          </div>
          <div className="absolute right-0 top-[calc(var(--tee-base)*0.18)] grid max-w-[110px] justify-items-end gap-1 text-right min-[1200px]:max-w-none">
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-stone">Your pick</span>
            <span className="font-head text-[44px] font-bold leading-none min-[900px]:text-[64px]" aria-live="polite">{g.size}</span>
            <span className="text-[13px] text-stone min-[900px]:text-[14px]">{HEAVY.name}, {inr(HEAVY.price)}</span>
            {mine && <span className="text-[12px] font-semibold text-copper-text">{g.size === mine ? 'Your NAAP ID size' : `NAAP ID: ${mine}`}</span>}
            <button onClick={() => add(HEAVY.id, g.size, 0)} aria-label={`Add ${g.size} to bag, ${HEAVY.name}`} className="pill-btn mt-2 min-h-11 border border-ink px-4 text-[12px] text-ink hover:bg-ink hover:text-white">
              <span>Add {g.size}<span className="hidden min-[900px]:inline"> to bag</span></span>
            </button>
          </div>
        </div>

        <div className="tape-strip relative mt-9 h-16" style={{ '--p': i / LAST } as CSSProperties}>
          <span className="absolute -top-[18px] h-0 w-0 -translate-x-[9px] border-x-[9px] border-t-[12px] border-x-transparent border-t-ink transition-[left] duration-500" style={{ left: 'calc(var(--tape-pad) + var(--p) * (100% - 2 * var(--tape-pad)))', transitionTimingFunction: 'cubic-bezier(0.3, 1.3, 0.5, 1)' }} aria-hidden="true" />
          <div className="tape-body absolute inset-0 rounded-[4px]" aria-hidden="true" />
          <div className="absolute bottom-[2px] top-[18px]" style={{ left: 'var(--tape-pad)', right: 'var(--tape-pad)' }} role="radiogroup" aria-label="Heavyweight Oversized Tee size">
            {GRADES.map((x, k) => (
              <button
                key={x.size}
                role="radio"
                aria-checked={k === i}
                aria-label={`Size ${x.size}${x.size === mine ? ', your NAAP ID size' : ''}`}
                onClick={() => setI(k)}
                className={cn('font-head absolute top-0 h-11 min-w-[44px] -translate-x-1/2 rounded-[2px] px-1.5 text-[15px] font-semibold transition-colors min-[900px]:min-w-[52px] min-[900px]:px-2.5 min-[900px]:text-[18px]', k === i ? 'bg-ink text-white' : 'text-ink hover:bg-ink/10')}
                style={{ left: `${(k / LAST) * 100}%` }}
              >
                {x.size}
                {x.size === mine && k !== i && <i className="absolute -top-1 right-0 h-2 w-2 rounded-full bg-ink" aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 text-[13px] text-stone">Tap a size on the tape. The tee grows with it; the hanger and the price stay the same.</p>
      </div>
    </section>
  )
}
