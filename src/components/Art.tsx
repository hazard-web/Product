import { GARMENT_DEFS } from '@/svg-defs'
import type { Product } from '@/data'

export function GarmentDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs dangerouslySetInnerHTML={{ __html: GARMENT_DEFS }} />
    </svg>
  )
}

export function GarmentArt({ product, colour, className, shadow = true }: { product: Product; colour: number; className?: string; shadow?: boolean }) {
  const cy = (product.span[0] + product.span[1]) / 2
  return (
    <svg viewBox={`70 ${cy - 330} 460 660`} aria-hidden="true" className={className}>
      {shadow && <ellipse cx={300} cy={product.span[1] + 26} rx={150} ry={12} fill="#17140f" opacity={0.1} />}
      <g className="garment" style={{ color: product.colours[colour].hex }}>
        <use href={`#${product.art}`} />
      </g>
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={className} style={{ display: 'inline-grid', justifyItems: 'start', gap: 3 }}>
      <span className="font-head text-[26px] font-bold leading-none tracking-[0.02em]">NAAP</span>
      <span className="block h-[4px] w-[28px] rounded-full bg-amber" />
    </span>
  )
}
