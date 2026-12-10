const INK = '#111111'
const CREAM = '#ffffff'
const AMBER = '#f0a83a'
const COPPER = '#c17a44'

const MIRROR = 'matrix(-1 0 0 1 600 0)'
const half = (id: string, d: string, extra = '') =>
  `<g id="${id}"><path d="${d}" fill="currentColor"/><path d="${d}" fill="url(#shL)"/>${extra}</g>`
const pair = (id: string, halfId: string, extra = '') => `<g id="${id}"><use href="#${halfId}"/><use href="#${halfId}" transform="${MIRROR}"/>${extra}</g>`

export const OT_HALF = 'M300,168 Q278,166 262,138 L170,160 Q150,166 140,190 L104,300 L162,322 L176,272 L176,560 Q238,566 300,566 Z'
export const OT_OUTLINE = 'M262,138 Q280,166 300,168 Q320,166 338,138 L430,160 Q450,166 460,190 L496,300 L438,322 L424,272 L424,560 Q362,566 300,566 Q238,566 176,560 L176,272 L162,322 L104,300 L140,190 Q150,166 170,160 Z'
const TEE_HALF = 'M300,170 Q280,168 258,140 L190,158 L136,232 L172,258 L206,228 L210,470 Q255,474 300,474 Z'
const WB_HALF = 'M300,166 Q280,164 262,140 L184,156 Q160,164 150,186 L120,262 L172,282 L190,246 L192,448 Q246,454 300,454 Z'
const LS_LEG = 'M206,198 H300 V292 L290,408 H194 L190,300 Q192,240 206,198 Z'

const line = (d: string, op = 0.18, w = 2, dash = '') =>
  `<path d="${d}" fill="none" stroke="#000" stroke-opacity="${op}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

function warli() {
  let s = `<circle cx="70" cy="78" r="11" fill="none" stroke="${CREAM}" stroke-width="2"/><circle cx="70" cy="78" r="3" fill="${CREAM}"/>`
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    const x = 70 + 50 * Math.cos(a)
    const y = 78 + 50 * Math.sin(a)
    const deg = (a * 180) / Math.PI + 90
    s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})" fill="${CREAM}" stroke="${CREAM}" stroke-width="1.6" stroke-linecap="round"><circle cy="-15" r="3.6" stroke="none"/><path d="M-6,-10 L6,-10 L0,-2 Z M0,-2 L-6,6 L6,6 Z" stroke="none"/><path d="M-12,-8 L12,-8 M-3,6 L-6,13 M3,6 L6,13" fill="none"/></g>`
  }
  return `<g id="pr-warli">${s}<path d="M20,142 Q70,128 120,142" fill="none" stroke="${CREAM}" stroke-width="2" stroke-dasharray="2 4"/></g>`
}

function fish() {
  const one = `<path d="M0,0 Q36,-26 74,0 Q36,26 0,0 Z" fill="${AMBER}" stroke="${INK}" stroke-width="2"/><path d="M74,0 L94,-15 L90,0 L94,15 Z" fill="${COPPER}" stroke="${INK}" stroke-width="2"/><circle cx="14" cy="-3" r="3.4" fill="${INK}"/>${[26, 36, 46, 56].map((x) => `<path d="M${x},-15 Q${x + 5},0 ${x},15" fill="none" stroke="${INK}" stroke-width="1.4"/>`).join('')}`
  return `<g id="pr-fish"><rect x="2" y="2" width="136" height="146" fill="none" stroke="${INK}" stroke-width="2.4"/><rect x="9" y="9" width="122" height="132" fill="none" stroke="${COPPER}" stroke-width="1.6" stroke-dasharray="5 3"/><g transform="translate(22 54)">${one}</g><g transform="translate(118 98) rotate(180)">${one}</g></g>`
}

function peacock() {
  let f = ''
  for (let i = -3; i <= 3; i++) {
    f += `<g transform="rotate(${i * 22} 70 122)"><ellipse cx="70" cy="56" rx="14" ry="34" fill="none" stroke="${AMBER}" stroke-width="2.2"/><circle cx="70" cy="38" r="8" fill="${COPPER}"/><circle cx="70" cy="38" r="3.4" fill="${CREAM}"/></g>`
  }
  let dots = ''
  for (let i = 0; i < 9; i++) dots += `<circle cx="${(72 + Math.sin(i) * 4).toFixed(1)}" cy="${(64 + i * 6).toFixed(1)}" r="1.6" fill="${INK}"/>`
  return `<g id="pr-peacock">${f}<path d="M70,128 Q54,110 60,84 Q63,62 72,52 Q80,44 84,52 Q78,60 80,74 Q86,100 80,128 Z" fill="${AMBER}"/>${dots}<path d="M76,50 L72,38 M80,49 L80,36 M84,51 L88,39" stroke="${AMBER}" stroke-width="1.6"/><circle cx="72" cy="37" r="2" fill="${AMBER}"/><circle cx="80" cy="35" r="2" fill="${AMBER}"/><circle cx="88" cy="38" r="2" fill="${AMBER}"/><path d="M40,140 H100" stroke="${CREAM}" stroke-width="2"/></g>`
}

function horn() {
  let scallop = ''
  for (let i = 0; i < 7; i++) scallop += `<path d="M${8 + i * 18},26 a9,9 0 0 1 18,0" fill="${COPPER}"/>`
  return `<g id="pr-horn">${scallop}<rect x="8" y="26" width="126" height="108" rx="10" fill="${AMBER}" stroke="${INK}" stroke-width="2.4"/><text x="71" y="70" text-anchor="middle" font-family="Oswald, 'Arial Narrow', sans-serif" font-weight="700" font-size="36" fill="${INK}">HORN</text><circle cx="71" cy="90" r="13" fill="${INK}"/><text x="71" y="95" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="14" fill="${AMBER}">OK</text><text x="71" y="124" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="600" font-size="17" letter-spacing="3" fill="${INK}">PLEASE</text>${[22, 120].map((x) => `<g fill="${COPPER}"><circle cx="${x}" cy="90" r="5"/><circle cx="${x - 7}" cy="90" r="3"/><circle cx="${x + 7}" cy="90" r="3"/><circle cx="${x}" cy="83" r="3"/><circle cx="${x}" cy="97" r="3"/></g>`).join('')}</g>`
}

function chai() {
  let ridges = ''
  for (let i = 0; i < 6; i++) ridges += `<path d="M${46 + i * 10},62 L${49 + i * 8.4},126" stroke="${INK}" stroke-opacity=".35" stroke-width="1.4"/>`
  return `<g id="pr-chai"><path d="M52,18 q-10,10 0,20 q10,10 0,20 M70,12 q-10,10 0,20 q10,10 0,20 M88,18 q-10,10 0,20 q10,10 0,20" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M40,60 L100,60 L92,130 L48,130 Z" fill="${CREAM}" fill-opacity=".5" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M42,76 L98,76 L92,130 L48,130 Z" fill="${COPPER}"/>${ridges}<text x="70" y="148" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="17" letter-spacing="2" fill="${INK}">CUTTING CHAI</text></g>`
}

function monsoon() {
  let rain = ''
  for (let i = 0; i < 9; i++) rain += `<path d="M${30 + i * 10},${62 + (i % 3) * 6} l-6,16" stroke="${AMBER}" stroke-width="2.2" stroke-linecap="round"/>`
  return `<g id="pr-monsoon"><g fill="${CREAM}"><circle cx="48" cy="40" r="18"/><circle cx="72" cy="30" r="24"/><circle cx="98" cy="42" r="16"/><rect x="30" y="40" width="84" height="18" rx="9"/></g>${rain}<path d="M44,118 L96,118 L88,130 L52,130 Z" fill="${CREAM}"/><path d="M70,96 L70,118 L56,118 Z" fill="${CREAM}"/><path d="M70,100 L84,118 L70,118 Z" fill="${AMBER}"/><path d="M10,136 q15,-8 30,0 t30,0 t30,0 t30,0" fill="none" stroke="${COPPER}" stroke-width="2.6"/></g>`
}

const PRINT_BOX = 'translate(230 226)'
export const PRINTS = ['warli', 'fish', 'peacock', 'horn', 'chai', 'monsoon'] as const

export const GARMENT_DEFS = `
<linearGradient id="shL" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient>
<pattern id="jersey" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#1d1b17"/><rect width="2" height="6" fill="#2a2620"/></pattern>
${half('otH', OT_HALF, line('M170,160 Q172,216 176,272', 0.16) + line('M108,290 L165,311') + line('M262,138 Q280,166 300,168', 0.24, 7) + line('M178,548 Q238,554 300,554', 0.22, 1.6, '4 4'))}
${pair('ot', 'otH')}
${half('teeH', TEE_HALF, line('M258,140 Q280,168 300,170', 0.22, 6) + line('M141,224 L177,250') + line('M212,460 Q256,464 300,464', 0.2, 1.6, '4 4'))}
${pair('tee', 'teeH')}
${half('wbH', WB_HALF, line('M262,140 Q280,164 300,166', 0.22, 6) + line('M124,252 L175,271') + line('M194,438 Q246,444 300,444', 0.2, 1.6, '4 4'))}
${pair('wb', 'wbH')}
<g id="lsH"><path d="${LS_LEG}" fill="currentColor"/><path d="${LS_LEG}" fill="url(#shL)"/><path d="M206,170 H300 V198 H206 Z" fill="currentColor"/><path d="M206,170 H300 V198 H206 Z" fill="#000" fill-opacity=".16"/>${line('M212,206 Q224,232 228,256', 0.22)}${line('M196,396 H289', 0.22, 1.6, '4 4')}</g>
${pair('ls', 'lsH', `<path d="M294,186 q-6,30 -10,52 M306,186 q6,30 10,52" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round"/><circle cx="284" cy="240" r="3.4" fill="${AMBER}"/><circle cx="316" cy="240" r="3.4" fill="${AMBER}"/>`)}
${warli()}${fish()}${peacock()}${horn()}${chai()}${monsoon()}
${PRINTS.map((p) => `<g id="art-${p}"><use href="#tee"/><g transform="${PRINT_BOX}"><use href="#pr-${p}"/></g></g>`).join('')}
<g id="hanger"><path d="M300,94 V76 Q300,52 318,52 Q336,52 336,70 Q336,84 322,88" fill="none" stroke="#8a6b4a" stroke-width="5" stroke-linecap="round"/><path d="M300,92 L178,150 Q166,158 182,160 H418 Q434,158 422,150 Z" fill="#b08a5e"/></g>
<g id="armL"><path d="M140,240 L174,250 Q176,340 178,420 Q180,490 182,580 L150,580 Q146,480 142,420 Q132,320 140,240 Z" fill="#a8714a"/><path d="M140,240 L174,250 Q176,340 178,420 Q180,490 182,580 L150,580 Q146,480 142,420 Q132,320 140,240 Z" fill="url(#shL)"/></g>
<g id="person"><use href="#armL"/><use href="#armL" transform="${MIRROR}"/><rect x="284" y="110" width="32" height="44" fill="#9a6440"/><circle cx="264" cy="88" r="7" fill="#a8714a"/><circle cx="336" cy="88" r="7" fill="#a8714a"/><ellipse cx="300" cy="84" rx="36" ry="42" fill="#a8714a"/><path d="M262,86 Q256,36 300,32 Q346,34 340,86 Q336,62 318,56 Q300,68 278,58 Q266,66 262,86 Z" fill="#1d1712"/><rect x="200" y="470" width="200" height="120" fill="#3d4a63"/></g>
`
