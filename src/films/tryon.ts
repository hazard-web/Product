import { aimCamera, back, ease, lerp, seg } from '@/lib/motion'

const INK = '#111111'
const COAL = '#1f1f1f'
const CREAM = '#ffffff'
const AMBER = '#f0a83a'

const CHIPS = [
  { x: 300, y: 210, t: 'XS to 5XL', depth: 0.8 },
  { x: 920, y: 170, t: 'Before you pay', depth: 1.2 },
  { x: 950, y: 560, t: 'NAAP ID: L', depth: 0.9 },
  { x: 270, y: 590, t: '₹549 to ₹799', depth: 1.4 },
]
const THUMBS = [
  { art: 'art-warli', base: '#1d1b17' },
  { art: 'art-horn', base: '#efe9dc' },
  { art: 'art-peacock', base: '#1d1b17' },
  { art: 'art-chai', base: '#efe9dc' },
]
const SIZES = ['S', 'M', 'L', 'XL', '2XL']
const PHONE_R = 764 // right edge of the drawn phone

export function setupTryOn(svg: SVGSVGElement, card: HTMLElement) {
  svg.innerHTML = `<defs><radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="600" cy="400" r="420"><stop offset="0" stop-color="${AMBER}" stop-opacity=".26"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient><clipPath id="photoClip"><rect x="470" y="128" width="260" height="356" rx="16"/></clipPath></defs>
<rect x="-4000" y="-4000" width="9200" height="9000" fill="#f4f4f1"/>
<circle cx="600" cy="400" r="420" fill="url(#glow)"/>
<g data-k="chips" font-family="'DM Sans',sans-serif" font-size="17" font-weight="500">${CHIPS.map((c) => `<g><rect x="${-(c.t.length * 4.6 + 22)}" y="-20" width="${c.t.length * 9.2 + 44}" height="40" rx="20" fill="#ffffff" stroke="#e7e7e4"/><text text-anchor="middle" y="6" fill="${INK}">${c.t}</text></g>`).join('')}</g>
<rect x="436" y="56" width="328" height="668" rx="48" fill="${COAL}" stroke="#333333" stroke-width="2"/>
<rect x="452" y="72" width="296" height="636" rx="36" fill="${CREAM}"/>
<rect x="566" y="84" width="68" height="18" rx="9" fill="${COAL}"/>
<text x="474" y="118" font-family="Oswald,sans-serif" font-weight="700" font-size="20" fill="${INK}">NAAP</text>
<g data-k="dots">${[0, 1, 2].map((i) => `<circle cx="${700 + i * 14}" cy="112" r="4.5" fill="${INK}" fill-opacity=".2"/>`).join('')}</g>
<rect x="470" y="128" width="260" height="356" rx="16" fill="#ececea"/>
<g clip-path="url(#photoClip)">
  <g data-k="person" opacity="0" transform="translate(390 152) scale(.7)"><use href="#person"/><g style="color:#9a948a"><use href="#tee"/></g><g data-k="newtee" style="color:#1d1b17" opacity="0"><use href="#art-warli"/></g></g>
  <rect data-k="scan" x="470" y="128" width="260" height="4" fill="${AMBER}" opacity="0"/>
</g>
<g data-k="upload"><rect x="486" y="144" width="228" height="324" rx="12" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="8 6"/><path d="M600,268 V318 M582,286 L600,268 L618,286 M572,330 H628" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><text x="600" y="362" text-anchor="middle" font-family="'DM Sans',sans-serif" font-size="16" font-weight="500" fill="${INK}">Upload a photo</text></g>
<g data-k="pick" opacity="0">
  ${THUMBS.map((t, i) => `<g transform="translate(${474 + i * 64} 498)"><rect width="56" height="56" rx="10" fill="#ffffff" stroke="${i === 0 ? AMBER : '#e2e2de'}" stroke-width="${i === 0 ? 3 : 1.5}"/><svg x="4" y="4" width="48" height="48" viewBox="120 120 360 380"><g style="color:${t.base}"><use href="#${t.art}"/></g></svg></g>`).join('')}
  ${SIZES.map((s, i) => `<g transform="translate(${474 + i * 52} 570)"><rect width="46" height="32" rx="16" fill="${s === 'L' ? AMBER : 'none'}" stroke="${s === 'L' ? AMBER : '#d0d0cc'}" stroke-width="1.5"/><text x="23" y="21" text-anchor="middle" font-family="'DM Sans',sans-serif" font-size="14" font-weight="600" fill="${INK}">${s}</text></g>`).join('')}
  <text x="474" y="626" font-family="'DM Sans',sans-serif" font-size="14" fill="${INK}" fill-opacity=".7">NAAP ID suggests L</text>
</g>
<g data-k="buy" opacity="0"><rect x="474" y="644" width="252" height="44" rx="22" fill="${INK}"/><text x="600" y="672" text-anchor="middle" font-family="'DM Sans',sans-serif" font-size="16" font-weight="600" fill="${CREAM}">Add to bag, ₹799</text></g>
<g data-k="check" opacity="0"><circle cx="704" cy="152" r="16" fill="${AMBER}"/><path d="M696,152 l6,6 l11,-12" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`

  const q = <T extends Element>(k: string) => svg.querySelector(`[data-k="${k}"]`) as unknown as T
  const chips = [...q<SVGGElement>('chips').children] as SVGGElement[]
  const dots = [...q<SVGGElement>('dots').children] as SVGCircleElement[]
  const person = q<SVGGElement>('person')
  const newtee = q<SVGGElement>('newtee')
  const scan = q<SVGRectElement>('scan')
  const upload = q<SVGGElement>('upload')
  const pick = q<SVGGElement>('pick')
  const buy = q<SVGGElement>('buy')
  const check = q<SVGGElement>('check')

  // Size each label to its real text width (after the web font loads), so the pill always fits the words.
  let half: number[] = []
  const sizeChips = () => {
    half = chips.map((g) => {
      const w = Math.ceil((g.querySelector('text') as SVGTextContentElement).getComputedTextLength()) + 44
      const r = g.querySelector('rect') as SVGRectElement
      r.setAttribute('x', String(-w / 2))
      r.setAttribute('width', String(w))
      return w / 2
    })
  }
  document.fonts?.ready.then(() => { half = [] })

  function render(p: number) {
    const z = ease(seg(p, 0, 1)) * 0.08
    aimCamera(svg, card, { x: 360 + z * 240, y: 40 + z * 360, w: 480 * (1 - z), h: 720 * (1 - z) })
    // Phones have no room beside the handset, so the floating labels only show on wider screens.
    const wide = (svg.clientWidth || innerWidth) >= 600
    if (wide && !half.length) sizeChips()
    const vb = svg.viewBox.baseVal
    const k = vb.width / (svg.clientWidth || innerWidth)
    const cardL = vb.x + card.offsetLeft * k
    const cardT = vb.y + card.offsetTop * k
    chips.forEach((g, i) => {
      if (!wide) {
        g.style.opacity = '0'
        return
      }
      const c = CHIPS[i]
      const hw = half[i] ?? 70
      let y = c.y + (p - 0.5) * -160 * c.depth
      let x = Math.min(Math.max(c.x, vb.x + hw + 16), vb.x + vb.width - hw - 16)
      // Keep clear of the step card in the corner: slide left if there is room beside the phone, otherwise sit above the card.
      if (x + hw > cardL - 16 && y + 20 > cardT - 16) {
        if (cardL - 16 - 2 * hw >= PHONE_R + 16) x = cardL - 16 - hw
        else y = cardT - 36
      }
      g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
      g.style.opacity = String(seg(p, 0.05 + i * 0.05, 0.15 + i * 0.05))
    })
    const step = Math.min(2, Math.floor(p * 3))
    dots.forEach((d, i) => {
      d.setAttribute('fill', i <= step ? AMBER : INK)
      d.setAttribute('fill-opacity', i <= step ? '1' : '.2')
    })
    upload.style.opacity = String(1 - seg(p, 0.12, 0.18))
    const sc = seg(p, 0.12, 0.28)
    scan.style.opacity = String(sc > 0 && sc < 1 ? 1 : 0)
    scan.setAttribute('y', lerp(128, 480, sc).toFixed(1))
    person.style.opacity = String(seg(p, 0.12, 0.24))
    const pk = ease(seg(p, 0.36, 0.46))
    pick.style.opacity = String(pk)
    pick.setAttribute('transform', `translate(0 ${((1 - pk) * 30).toFixed(1)})`)
    const t = seg(p, 0.7, 0.84)
    newtee.style.opacity = String(seg(p, 0.7, 0.72))
    newtee.setAttribute('transform', `translate(0 ${(-700 * (1 - back(t))).toFixed(1)})`)
    buy.style.opacity = String(seg(p, 0.84, 0.9))
    const ck = back(seg(p, 0.86, 0.92))
    check.style.opacity = String(seg(p, 0.86, 0.88))
    check.setAttribute('transform', `translate(704 152) scale(${ck.toFixed(3)}) translate(-704 -152)`)
  }

  return { render }
}
