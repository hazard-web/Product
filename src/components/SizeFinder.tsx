import { useState } from 'react'
import { ALL_SIZES, sizeFor, type Build, type NaapId } from '@/data'
import { useStore } from '@/bag'
import { cn } from '@/lib/utils'

const BUILDS: { id: Build; label: string }[] = [
  { id: 'slim', label: 'Slim' },
  { id: 'regular', label: 'Regular' },
  { id: 'broad', label: 'Broad' },
]

function Slider({ id, label, unit, min, max, value, onChange }: { id: string; label: string; unit: string; min: number; max: number; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-[15px] font-medium">{label}</label>
        <span className="flex items-baseline gap-1">
          <input
            type="number"
            aria-label={`${label} in ${unit}`}
            min={min}
            max={max}
            value={value}
            onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || min)))}
            className="h-10 w-[72px] rounded-[2px] border bg-white px-2 text-right text-base font-semibold"
          />
          <span className="text-sm text-stone">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="naap-range"
        style={{ ['--fill' as string]: `${((value - min) / (max - min)) * 100}%` }}
      />
    </div>
  )
}

export function SizeFinder() {
  const { naapId, saveNaapId } = useStore()
  const [v, setV] = useState<NaapId>(naapId ?? { height: 170, weight: 68, build: 'regular' })
  const [saved, setSaved] = useState(!!naapId)
  const r = sizeFor(v)
  const set = (patch: Partial<NaapId>) => {
    setV((p) => ({ ...p, ...patch }))
    setSaved(false)
  }
  const pos = (ALL_SIZES.indexOf(r.tee) / (ALL_SIZES.length - 1)) * 100

  return (
    <section id="size" className="band border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 min-[900px]:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-copper-text">NAAP ID</p>
          <h2 className="title mt-3">Find your size before you shop</h2>
          <p className="mt-4 max-w-[46ch] text-[17px] text-stone">Tell us your height, weight and build. NAAP ID picks your size in every product and remembers it, so the right size is ready on every page.</p>
          <p className="mt-4 max-w-[46ch] text-[17px] text-stone">Every review shows the buyer’s height and size, so you can see how it fits someone like you.</p>
        </div>
        <div className="rounded-[4px] border bg-paper p-[clamp(18px,3vw,32px)]">
          <div className="grid gap-5">
            <Slider id="nid-h" label="Height" unit="cm" min={140} max={200} value={v.height} onChange={(height) => set({ height })} />
            <Slider id="nid-w" label="Weight" unit="kg" min={35} max={150} value={v.weight} onChange={(weight) => set({ weight })} />
            <fieldset>
              <legend className="mb-2 text-[15px] font-medium">Build</legend>
              <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Build">
                {BUILDS.map((b) => (
                  <button key={b.id} role="radio" aria-checked={v.build === b.id} onClick={() => set({ build: b.id })} className={cn('chip w-full', v.build === b.id ? 'border-ink bg-ink text-cream' : 'bg-white hover:bg-cream')}>
                    {b.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3" aria-live="polite">
            {[
              ['Heavyweight tee', r.tee],
              ["Women's boxy tee", r.women],
              ['Lounge shorts', r.shorts],
            ].map(([label, size]) => (
              <div key={label} className="rounded-[2px] border border-line bg-[#efe6d6] px-3 py-4 text-center text-ink">
                <p className="font-head text-[clamp(34px,4vw,48px)] font-bold leading-none text-copper-text">{size}</p>
                <p className="mt-2 text-[13px] leading-snug text-stone">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6" aria-hidden="true">
            <div className="relative h-2 rounded-full bg-line">
              <span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-amber shadow transition-[left] duration-500" style={{ left: `${pos}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-[13px] text-stone">
              {ALL_SIZES.map((s) => <span key={s} className={cn(s === r.tee && 'font-bold text-ink')}>{s}</span>)}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                saveNaapId(v)
                setSaved(true)
              }}
              className="pill-btn bg-ink text-cream hover:bg-black"
            >
              {saved ? 'NAAP ID saved' : 'Save my NAAP ID'}
            </button>
            <p className="text-sm text-stone">{saved ? 'Your sizes are picked across the shop.' : 'Saved only on this device.'}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
