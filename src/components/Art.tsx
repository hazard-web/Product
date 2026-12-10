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
      {shadow && <ellipse cx={300} cy={product.span[1] + 26} rx={150} ry={12} fill="#111111" opacity={0.1} />}
      <g className="garment" style={{ color: product.colours[colour].hex }}>
        <use href={`#${product.art}`} />
      </g>
    </svg>
  )
}

export function Logo({ className, hindi = true }: { className?: string; hindi?: boolean }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <span style={{ display: 'inline-grid', justifyItems: 'start', gap: 3 }}>
        <span className="font-head text-[26px] font-bold leading-none tracking-[0.04em]">NAAP</span>
        <svg viewBox="0 0 40 6" width="40" height="6" aria-hidden="true"><rect width="40" height="6" rx="1.5" fill="#f0a83a" /><path d="M6 0v3M12 0v2M18 0v3M24 0v2M30 0v3" stroke="#111" strokeWidth="1" /></svg>
      </span>
      {hindi && <span lang="hi" className="border-l border-black/15 pl-2.5 text-[14px] font-medium leading-none opacity-60">नाप</span>}
    </span>
  )
}
