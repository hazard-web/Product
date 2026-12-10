import { useEffect, useRef, useState, type ReactNode } from 'react'
import { registerFilm, scrollToStep } from '@/lib/engine'
import { setupFit } from '@/films/fit'
import { setupTryOn } from '@/films/tryon'
import { FIT_STEPS, TRY_STEPS } from '@/data'
import { useStore } from '@/bag'
import { cn } from '@/lib/utils'

type Setup = (svg: SVGSVGElement, card: HTMLElement) => { render: (p: number) => void; fit?: () => void }

function Film({ id, label, drawingLabel, steps, setup, dark, children }: {
  id: string
  label: string
  drawingLabel: string
  steps: { title: string; text: string }[]
  setup: Setup
  dark?: boolean
  children: ReactNode
}) {
  const section = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLElement | null)[]>([])
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!section.current || !svg.current || !card.current) return
    const film = setup(svg.current, card.current)
    return registerFilm({
      id,
      section: section.current,
      render: film.render,
      fit: film.fit,
      bars: () => bars.current.filter((b): b is HTMLElement => !!b),
      onStep: setStep,
    })
  }, [id, setup])

  return (
    <section id={id} ref={section} className="film" aria-label={label}>
      <div className="film-pin">
        <svg ref={svg} className="film-svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label={drawingLabel} />
        <span className={cn('cue film-cue', dark ? 'text-dust' : 'text-stone')}><i />Scroll to discover</span>
        <div ref={card} className="film-card">
          <div key={step} className="step-in">
            <p className="font-head text-[44px] font-bold leading-none text-amber">{step + 1}</p>
            <h3 className="font-head mt-2 text-[clamp(24px,2.3vw,30px)] uppercase">{steps[step].title}</h3>
            <p className="mt-2 text-[15px] text-dust min-[900px]:text-base">{steps[step].text}</p>
          </div>
          {children}
          <div className="mt-2 flex gap-2" role="group" aria-label="Steps">
            {steps.map((s, i) => (
              <button key={s.title} className="bar" aria-label={`Go to step ${i + 1}, ${s.title}`} onClick={() => scrollToStep(id, i)}>
                <i ref={(el) => { bars.current[i] = el }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function flash(id: string) {
  setTimeout(() => {
    const t = document.getElementById(`t-${id}`)
    if (!t) return
    t.classList.remove('tile-flash')
    void t.offsetWidth
    t.classList.add('tile-flash')
  }, 700)
}

export function FitFilm() {
  return (
    <Film
      id="fit"
      label="How the heavyweight tee is made to fit"
      drawingLabel="A tee pattern is measured, graded into eight sizes from S to 5XL, then cut in black cotton and finished with a NAAP label"
      steps={FIT_STEPS}
      setup={setupFit}
    >
      <a href="#shop" onClick={() => flash('heavy')} className="pill-btn mt-4 w-full bg-amber text-ink hover:bg-[#f5b85a]">See the heavyweight tee, ₹699</a>
    </Film>
  )
}

export function TryOnFilm() {
  const { openTryOn } = useStore()
  return (
    <Film
      id="tryon"
      label="Virtual try-on"
      drawingLabel="On a phone, a shopper uploads a photo, picks a design and size, and sees the tee on themselves"
      steps={TRY_STEPS}
      setup={setupTryOn}
      dark
    >
      <button onClick={() => openTryOn()} className="pill-btn mt-4 w-full bg-amber text-ink hover:bg-[#f5b85a]">Try it on your photo</button>
    </Film>
  )
}
