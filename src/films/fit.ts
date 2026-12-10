import { aimCamera, back, ease, lerp, seg, svgEl, type Box } from '@/lib/motion'
import { OT_OUTLINE } from '@/svg-defs'

const INK = '#17140f'
const COPPER = '#a8561b'
const AMBER = '#f0a83a'

const GRADES = [
  { size: 'S', sx: 0.88, sy: 0.95 },
  { size: 'M', sx: 0.94, sy: 0.975 },
  { size: 'L', sx: 1, sy: 1 },
  { size: 'XL', sx: 1.07, sy: 1.02 },
  { size: '2XL', sx: 1.14, sy: 1.04 },
  { size: '3XL', sx: 1.22, sy: 1.06 },
  { size: '4XL', sx: 1.3, sy: 1.08 },
  { size: '5XL', sx: 1.38, sy: 1.1 },
]

const MEASURE: Box = { x: 340, y: 150, w: 560, h: 540 }
const NEST: Box = { x: 280, y: 150, w: 640, h: 600 }
const DONE: Box = { x: 370, y: 90, w: 460, h: 590 }
const lerpBox = (a: Box, b: Box, t: number): Box => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) })

const arrow = (x1: number, y1: number, x2: number, y2: number) => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = (x: number, y: number, d: number) => `M${(x + 10 * Math.cos(a + d)).toFixed(1)},${(y + 10 * Math.sin(a + d)).toFixed(1)}L${x},${y}L${(x + 10 * Math.cos(a - d)).toFixed(1)},${(y + 10 * Math.sin(a - d)).toFixed(1)}`
  return `M${x1},${y1}L${x2},${y2}${h(x1, y1, 0.5)}${h(x2, y2, Math.PI + 0.5)}`
}

export function setupFit(svg: SVGSVGElement, card: HTMLElement) {
  let ticks = ''
  let nums = ''
  for (let i = 0; i <= 90; i++) {
    const x = 160 + i * 10
    ticks += `M${x},716v${i % 10 ? (i % 5 ? 8 : 13) : 18}`
    if (i % 10 === 0 && i) nums += `<text x="${x}" y="748" text-anchor="middle" font-size="13" font-family="Oswald,sans-serif" fill="${INK}">${i}</text>`
  }
  svg.innerHTML = `<defs><pattern id="paper" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.4" fill="${INK}" fill-opacity=".18"/></pattern><radialGradient id="studio" gradientUnits="userSpaceOnUse" cx="600" cy="380" r="640"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#efe6d6"/></radialGradient></defs>
<rect x="-4000" y="-4000" width="9200" height="9000" fill="#f6f0e4"/>
<rect data-k="paper" x="-4000" y="-4000" width="9200" height="9000" fill="url(#paper)"/>
<rect data-k="studio" x="-4000" y="-4000" width="9200" height="9000" fill="url(#studio)" opacity="0"/>
<g data-k="tape" transform="rotate(-2 600 730)"><rect x="140" y="712" width="940" height="48" rx="4" fill="${AMBER}"/><path d="${ticks}" stroke="${INK}" stroke-width="1.3"/>${nums}</g>
<ellipse data-k="floor" cx="600" cy="660" rx="230" ry="18" fill="${INK}" opacity="0"/>
<g data-k="tee" transform="translate(300 60)">
  <use data-k="hanger" href="#hanger" opacity="0"/>
  <g data-k="nest"></g>
  <g data-k="body" opacity="0"><path d="${OT_OUTLINE}" fill="url(#jersey)"/><g style="color:transparent"><use href="#ot"/></g></g>
  <path data-k="base" d="${OT_OUTLINE}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
  <g data-k="measure" opacity="0" fill="none" stroke="${COPPER}" stroke-width="1.8">
    <path d="${arrow(180, 300, 420, 300)}"/>
    <path d="${arrow(530, 138, 530, 566)}"/><path d="M500,138H540M500,566H540" stroke-dasharray="3 3"/>
    <path d="${arrow(172, 150, 430, 150)}" transform="translate(0 -28)"/>
    <path d="${arrow(146, 172, 104, 290)}" transform="translate(-22 -6)"/>
    <g fill="${COPPER}" stroke="none" font-family="Oswald,sans-serif" font-size="22" font-weight="600" text-anchor="middle">
      <text x="300" y="290">Chest</text><text x="300" y="112">Shoulder</text>
      <text x="560" y="358" transform="rotate(90 560 358)">Length</text>
      <text x="86" y="214" transform="rotate(-70 86 214)">Sleeve</text>
    </g>
  </g>
  <path data-k="stitch" fill="none" stroke="${AMBER}" stroke-width="2" stroke-linecap="round"/>
  <g data-k="label" opacity="0"><rect x="180" y="500" width="22" height="46" rx="2" fill="${AMBER}"/><text x="191" y="523" transform="rotate(-90 191 523)" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="13" fill="${INK}">NAAP</text></g>
</g>`

  const q = <T extends Element>(k: string) => svg.querySelector(`[data-k="${k}"]`) as unknown as T
  const paper = q<SVGElement>('paper')
  const studio = q<SVGElement>('studio')
  const tape = q<SVGElement>('tape')
  const floor = q<SVGElement>('floor')
  const hanger = q<SVGElement>('hanger')
  const nest = q<SVGGElement>('nest')
  const body = q<SVGGElement>('body')
  const base = q<SVGPathElement>('base')
  const measure = q<SVGGElement>('measure')
  const stitchEl = q<SVGPathElement>('stitch')
  const label = q<SVGGElement>('label')

  const grades = GRADES.map((g) => {
    const t = `translate(300 138) scale(${g.sx} ${g.sy}) translate(-300 -138)`
    const isL = g.size === 'L'
    const grp = svgEl('g', { opacity: 0 }, nest)
    svgEl('path', { d: OT_OUTLINE, transform: t, fill: 'none', stroke: isL ? INK : COPPER, 'stroke-width': isL ? 2.2 : 1.5, 'stroke-dasharray': isL ? '' : '7 5', 'stroke-linejoin': 'round' }, grp)
    const i = GRADES.indexOf(g)
    const cx = 300 + (424 - 300) * g.sx
    const cy = 138 + (560 - 138) * g.sy
    const lx = 520
    const ly = 336 + i * 30
    svgEl('path', { d: `M${cx.toFixed(1)},${cy.toFixed(1)} L${lx - 8},${ly - 6}`, stroke: isL ? INK : COPPER, 'stroke-width': 1, 'stroke-dasharray': '2 3', fill: 'none' }, grp)
    svgEl('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 2.6, fill: isL ? INK : COPPER }, grp)
    const tx = svgEl('text', { x: lx, y: ly, 'font-family': 'Oswald,sans-serif', 'font-weight': isL ? 700 : 600, 'font-size': 19, fill: isL ? INK : COPPER }, grp)
    tx.textContent = g.size
    return { grp, isL }
  })

  const stitches: string[] = []
  const probe = svgEl('path', {}, nest)
  for (const d of ['M262,146 Q280,172 300,176 Q320,172 338,146', 'M180,548 Q238,554 300,554 Q362,554 420,548', 'M108,290 L165,311', 'M492,290 L435,311', 'M170,162 Q172,216 176,272', 'M430,162 Q428,216 424,272']) {
    probe.setAttribute('d', d)
    const L = probe.getTotalLength()
    for (let s = 0; s < L - 2; s += 10) {
      const a = probe.getPointAtLength(s)
      const b = probe.getPointAtLength(Math.min(s + 5.5, L))
      stitches.push(`M${a.x.toFixed(1)},${a.y.toFixed(1)}L${b.x.toFixed(1)},${b.y.toFixed(1)}`)
    }
  }
  probe.remove()
  let shown = -1

  function render(p: number) {
    const z1 = ease(seg(p, 0.3, 0.42))
    const z2 = ease(seg(p, 0.6, 0.78))
    aimCamera(svg, card, z2 > 0 ? lerpBox(NEST, DONE, z2) : lerpBox(MEASURE, NEST, z1))

    const st = seg(p, 0.62, 0.8)
    paper.style.opacity = String(1 - st)
    studio.style.opacity = String(st)
    tape.style.opacity = String(1 - seg(p, 0.36, 0.5))
    floor.style.opacity = String(0.12 * seg(p, 0.7, 0.88))

    base.style.strokeDashoffset = String(1 - seg(p, -0.04, 0.12))
    base.style.opacity = String(1 - seg(p, 0.36, 0.42))
    measure.style.opacity = String(seg(p, 0.1, 0.18) * (1 - seg(p, 0.33, 0.4)))

    grades.forEach((g, i) => {
      const on = g.isL ? seg(p, 0.36, 0.4) : seg(p, 0.38 + Math.abs(i - 2) * 0.025, 0.42 + Math.abs(i - 2) * 0.025)
      const off = g.isL ? seg(p, 0.7, 0.74) : seg(p, 0.64, 0.7)
      g.grp.style.opacity = String(on * (1 - off))
    })

    const cut = seg(p, 0.68, 0.76)
    body.style.opacity = String(cut)
    const n = Math.round(stitches.length * seg(p, 0.76, 0.9))
    if (n !== shown) {
      stitchEl.setAttribute('d', stitches.slice(0, n).join('') || 'M0,0')
      shown = n
    }
    const l = back(seg(p, 0.86, 0.92))
    label.style.opacity = String(seg(p, 0.86, 0.88))
    label.setAttribute('transform', `translate(191 523) scale(${l.toFixed(3)}) translate(-191 -523)`)
    const h = seg(p, 0.88, 0.98)
    hanger.style.opacity = String(h)
    hanger.setAttribute('transform', `translate(0 ${(-90 * (1 - ease(h))).toFixed(1)})`)
  }

  return { render }
}
