export type Colour = { name: string; hex: string }
export type Product = {
  id: string
  name: string
  kind: 'basic' | 'artist'
  fit: 'tee' | 'women' | 'shorts'
  price: number
  art: string
  span: [number, number]
  colours: Colour[]
  sizes: string[]
  blurb: string
}

export const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL']
const range = (from: string, to: string) => ALL_SIZES.slice(ALL_SIZES.indexOf(from), ALL_SIZES.indexOf(to) + 1)

const BLACK = { name: 'Black', hex: '#1d1b17' }
const OFF_WHITE = { name: 'Off-white', hex: '#efe9dc' }
const CLAY = { name: 'Clay', hex: '#c17a44' }
const CHARCOAL = { name: 'Charcoal', hex: '#3b3a36' }

const artist = (id: string, name: string, base: Colour, blurb: string): Product => ({
  id, name, kind: 'artist', fit: 'tee', price: 799, art: `art-${id}`, span: [140, 474], colours: [base], sizes: range('S', '3XL'), blurb,
})

export const PRODUCTS: Product[] = [
  { id: 'heavy', name: 'Heavyweight Oversized Tee', kind: 'basic', fit: 'tee', price: 699, art: 'ot', span: [138, 566], colours: [BLACK, OFF_WHITE], sizes: range('S', '5XL'), blurb: '240 GSM cotton, unisex, dropped shoulder. Made in Tiruppur.' },
  { id: 'boxy', name: "Women's Boxy Tee", kind: 'basic', fit: 'women', price: 549, art: 'wb', span: [140, 454], colours: [OFF_WHITE, CLAY], sizes: range('XS', '3XL'), blurb: '220 GSM cotton, cut on a women’s pattern with a short, boxy body.' },
  { id: 'shorts', name: 'Lounge Shorts', kind: 'basic', fit: 'shorts', price: 599, art: 'ls', span: [170, 408], colours: [CHARCOAL], sizes: range('S', '4XL'), blurb: 'Unisex, soft cotton, with a drawstring waist and side pockets.' },
  artist('warli', 'Warli Circle', BLACK, 'A ring of dancers in the Warli style, in off-white on black.'),
  artist('fish', 'Madhubani Fish', OFF_WHITE, 'Two fish in a framed Madhubani-style panel.'),
  artist('peacock', 'Gond Peacock', BLACK, 'A dotted peacock with an open tail, in amber on black.'),
  artist('horn', 'Horn OK Please', OFF_WHITE, 'Truck-art lettering in amber, straight off the highway.'),
  artist('chai', 'Cutting Chai', OFF_WHITE, 'A steaming glass of cutting chai.'),
  artist('monsoon', 'Monsoon Boat', BLACK, 'A paper boat in the first rain of the season.'),
]

export const PRODUCT = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<string, Product>
export const BASICS = PRODUCTS.filter((p) => p.kind === 'basic')
export const ARTIST = PRODUCTS.filter((p) => p.kind === 'artist')

export const FIT_STEPS = [
  { title: 'Measured on Indian bodies', text: 'Every pattern starts from Indian body measurements, so the chest, shoulder and length sit where they should.' },
  { title: 'Every size, S to 5XL', text: 'The heavyweight tee comes in eight sizes. No separate plus range, and no size dropped after a slow season.' },
  { title: 'Cut in 240 GSM cotton', text: 'Made in small batches in Tiruppur from heavyweight cotton, in black and off-white.' },
]

export const TRY_STEPS = [
  { title: 'Upload a photo', text: 'Once, after you log in with your phone number.' },
  { title: 'Pick a design and size', text: 'NAAP ID suggests the right size for your body.' },
  { title: 'See it on you', text: 'Check the fit and the design before you pay.' },
]

export const GRADES = [
  { size: 'S', sx: 0.88, sy: 0.95 },
  { size: 'M', sx: 0.94, sy: 0.975 },
  { size: 'L', sx: 1, sy: 1 },
  { size: 'XL', sx: 1.07, sy: 1.02 },
  { size: '2XL', sx: 1.14, sy: 1.04 },
  { size: '3XL', sx: 1.22, sy: 1.06 },
  { size: '4XL', sx: 1.3, sy: 1.08 },
  { size: '5XL', sx: 1.38, sy: 1.1 },
]

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

export type Build = 'slim' | 'regular' | 'broad'
export type NaapId = { height: number; weight: number; build: Build }

const CHEST = { tee: [92, 98, 104, 110, 116, 124, 132], women: [80, 86, 92, 98, 104, 112] }
const TEE_SIZES = range('S', '5XL')
const WOMEN_SIZES = range('XS', '3XL')
const SHORTS = { cuts: [76, 82, 88, 94, 100, 108], sizes: range('S', '4XL') }

const pick = (v: number, cuts: number[], sizes: string[]) => sizes[cuts.findIndex((c) => v <= c) === -1 ? sizes.length - 1 : cuts.findIndex((c) => v <= c)]

export function sizeFor(id: NaapId) {
  const b = id.build === 'slim' ? -4 : id.build === 'broad' ? 5 : 0
  const chest = 54 + 0.62 * id.weight + 0.05 * (id.height - 165) + b
  const waist = 28 + 0.75 * id.weight + b * 0.8
  return {
    chest: Math.round(chest),
    tee: pick(chest, CHEST.tee, TEE_SIZES),
    women: pick(chest - 6, CHEST.women, WOMEN_SIZES),
    shorts: pick(waist, SHORTS.cuts, SHORTS.sizes),
  }
}

export function suggestedSize(p: Product, id: NaapId | null) {
  if (!id) return null
  const s = sizeFor(id)[p.fit]
  return p.sizes.includes(s) ? s : null
}
