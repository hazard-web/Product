import { clamp, reducedMotion } from './motion'

export type FilmHandle = {
  id: string
  section: HTMLElement
  render: (p: number) => void
  fit?: () => void
  bars: () => HTMLElement[]
  onStep: (step: number) => void
  cur: number
  target: number
  last: number
  step: number
  dirty: boolean
}

const films = new Map<string, FilmHandle>()
const frameListeners = new Set<() => void>()
let running = false

function tick() {
  const rm = reducedMotion()
  let moving = false
  for (const f of films.values()) {
    const r = f.section.getBoundingClientRect()
    f.target = clamp(-r.top / (r.height - innerHeight))
    const d = f.target - f.cur
    f.cur = rm || Math.abs(d) < 0.0004 ? f.target : f.cur + d * 0.14
    if (f.cur !== f.target) moving = true
    const visible = r.bottom > 0 && r.top < innerHeight
    if (visible && (f.dirty || f.last !== f.cur)) {
      f.last = f.cur
      f.dirty = false
      f.render(f.cur)
      f.bars().forEach((b, i) => (b.style.transform = `scaleX(${clamp(f.cur * 3 - i).toFixed(3)})`))
      const s = Math.min(2, Math.floor(f.cur * 3))
      if (s !== f.step) {
        f.step = s
        f.onStep(s)
      }
    }
  }
  frameListeners.forEach((fn) => fn())
  if (moving) requestAnimationFrame(tick)
  else running = false
}

export function kick() {
  if (!running) {
    running = true
    requestAnimationFrame(tick)
  }
}

export function refit() {
  films.forEach((f) => {
    f.fit?.()
    f.dirty = true
  })
  kick()
}

export function registerFilm(f: Omit<FilmHandle, 'cur' | 'target' | 'last' | 'step' | 'dirty'>) {
  const h: FilmHandle = { ...f, cur: 0, target: 0, last: -1, step: 0, dirty: true }
  films.set(f.id, h)
  kick()
  return () => {
    films.delete(f.id)
  }
}

export const filmProgress = (id: string) => films.get(id)?.cur ?? 0

export function onFrame(fn: () => void) {
  frameListeners.add(fn)
  return () => {
    frameListeners.delete(fn)
  }
}

export function scrollToStep(id: string, step: number) {
  const f = films.get(id)
  if (!f) return
  const top = f.section.offsetTop + ((step + 0.55) / 3) * (f.section.offsetHeight - innerHeight)
  scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

let started = false
export function startEngine() {
  if (started) return
  started = true
  addEventListener('scroll', kick, { passive: true })
  let t: number | undefined
  new ResizeObserver(() => {
    clearTimeout(t)
    t = window.setTimeout(refit, 60)
  }).observe(document.body)
}
