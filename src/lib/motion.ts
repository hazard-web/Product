export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
export const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
export const back = (t: number) => 1 + 2.6 * (t - 1) ** 3 + 1.6 * (t - 1) ** 2
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const rgb = (h: string) => (h.match(/\w\w/g) ?? []).map((x) => parseInt(x, 16))
export const mixHex = (a: string, b: string, t: number) => {
  const A = rgb(a)
  const B = rgb(b)
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const NS = 'http://www.w3.org/2000/svg'
export function svgEl<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element) {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, String(attrs[k]))
  if (parent) parent.appendChild(e)
  return e
}

export type Box = { x: number; y: number; w: number; h: number }

function freeArea(svg: SVGSVGElement, card: HTMLElement | null) {
  const W = svg.clientWidth || innerWidth
  const H = svg.clientHeight || innerHeight
  if (W >= 900) return { W, H, x: 24, y: 92, w: W - 330, h: H - 130 }
  const top = card ? card.offsetTop : H * 0.6
  // Leave room under the header for the Skip to shop button.
  return { W, H, x: 12, y: 136, w: W - 24, h: Math.max(150, top - 150) }
}

export function aimCamera(svg: SVGSVGElement, card: HTMLElement | null, b: Box) {
  const a = freeArea(svg, card)
  const s = Math.min(a.w / b.w, a.h / b.h)
  const x = b.x + b.w / 2 - (a.x + a.w / 2) / s
  const y = b.y + b.h / 2 - (a.y + a.h / 2) / s
  svg.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${(a.W / s).toFixed(1)} ${(a.H / s).toFixed(1)}`)
}

export function pinkedSquare(s: number) {
  const pts: [number, number][] = []
  const n = 8
  const d = s * 0.05
  const q = s / (2 * n)
  for (let i = 0; i <= 2 * n; i++) pts.push([i * q, i % 2 ? d : 0])
  for (let i = 1; i <= 2 * n; i++) pts.push([i % 2 ? s - d : s, i * q])
  for (let i = 1; i <= 2 * n; i++) pts.push([s - i * q, i % 2 ? s - d : s])
  for (let i = 1; i < 2 * n; i++) pts.push([i % 2 ? d : 0, s - i * q])
  return pts.map((v) => v[0].toFixed(1) + ',' + v[1].toFixed(1)).join(' ')
}
