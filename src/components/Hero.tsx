import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

const MARQUEE = ['XS to 5XL in every design', 'Virtual try-on', 'NAAP ID size finder', 'A new artist drop every month', '₹549 to ₹799', 'Free first exchange']
const TAGS = [
  { t: 'XS', style: { left: '4%', top: '16%', '--r': '-10deg', '--dl': '0s' } },
  { t: 'M', style: { right: '8%', top: '8%', '--r': '8deg', '--dl': '-2s' } },
  { t: '2XL', style: { left: '0%', bottom: '22%', '--r': '6deg', '--dl': '-4s' } },
  { t: '5XL', style: { right: '2%', bottom: '28%', '--r': '-6deg', '--dl': '-1s' } },
]

export function Hero({ day, onDay }: { day: boolean; onDay: (v: boolean) => void }) {
  return (
    <section id="home" aria-label="NAAP" className={cn('hero relative flex min-h-[100svh] flex-col overflow-hidden pt-[88px]', day && 'day')}>
      <div className="hero-glow" />
      <div className="relative mx-auto grid w-full max-w-[1240px] flex-1 items-center gap-6 px-[max(5vw,16px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="pt-6 min-[900px]:pt-0">
          <p className="eyebrow">A new artist drop every month</p>
          <h1 className="font-head mt-4 text-[clamp(88px,13vw,184px)] font-bold leading-[.9]">NAAP</h1>
          <span className="mt-4 block h-[7px] w-[96px] rounded-full bg-amber" />
          <p className="font-head mt-5 text-[clamp(30px,3.4vw,46px)] font-semibold">Clothes that fit India.</p>
          <p className="soft mt-3 max-w-[46ch] text-[17px]">Youth fashion built on Indian bodies and Indian artists, with virtual try-on, in every size from XS to 5XL.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#shop" className="pill-btn bg-amber text-ink hover:bg-[#f5b85a]">Shop the launch range</a>
            <a href="#size" className={cn('pill-btn border', day ? 'border-ink/25 text-ink hover:bg-ink/5' : 'border-cream/30 text-cream hover:bg-cream/10')}>Find my size</a>
          </div>
        </div>
        <div className="relative h-[clamp(300px,52vh,560px)]">
          {TAGS.map((t) => (
            <span key={t.t} className="tag" style={t.style as React.CSSProperties}>{t.t}</span>
          ))}
          <div className="bob">
            <svg className="hang hang-night" viewBox="60 30 480 640" role="img" aria-label="Off-white heavyweight oversized tee on a wooden hanger">
              <ellipse cx="300" cy="640" rx="130" ry="10" fill="#000" opacity=".3" />
              <use href="#hanger" />
              <g style={{ color: '#efe9dc' }}><use href="#ot" /></g>
            </svg>
            <svg className="hang hang-day" viewBox="60 30 480 640" role="img" aria-label="Black heavyweight oversized tee on a wooden hanger">
              <ellipse cx="300" cy="640" rx="130" ry="10" fill="#17140f" opacity=".12" />
              <use href="#hanger" />
              <g style={{ color: '#1d1b17' }}><use href="#ot" /></g>
            </svg>
          </div>
        </div>
      </div>

      <div className="marquee relative py-4" aria-label={MARQUEE.join(', ')}>
        <div className="marquee-track" aria-hidden="true">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="font-head whitespace-nowrap px-5 text-[clamp(17px,1.6vw,22px)] font-medium">
              {m}
              <b className="pl-10 text-amber">✦</b>
            </span>
          ))}
        </div>
      </div>

      <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-[max(3vw,16px)] pb-5 pt-1.5 text-sm max-[600px]:grid-cols-[1fr_auto]">
        <span className="cue soft max-[600px]:hidden"><i />Scroll to discover</span>
        <label className={cn('flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full px-4 font-medium', day ? 'glass-light text-ink' : 'glass-dark text-cream')}>
          Day
          <Switch checked={!day} onCheckedChange={(v) => onDay(!v)} aria-label="Night view" className="data-[state=checked]:bg-amber data-[state=unchecked]:bg-[#d8cdb9]" />
          Night
        </label>
        <span className="soft justify-self-end">© 2026 NAAP</span>
      </div>
    </section>
  )
}
