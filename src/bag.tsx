import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { PRODUCT, type NaapId } from './data'

export type Line = { key: string; id: string; size: string; colour: number; qty: number }

type Store = {
  lines: Line[]
  count: number
  subtotal: number
  open: boolean
  setOpen: (v: boolean) => void
  add: (id: string, size: string, colour: number) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  pulse: number
  naapId: NaapId | null
  saveNaapId: (v: NaapId | null) => void
  tryOn: { open: boolean; id: string; colour: number }
  openTryOn: (id?: string, colour?: number) => void
  closeTryOn: () => void
}

const StoreContext = createContext<Store | null>(null)

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v))
  } catch {
    return
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(() => read<Line[]>('naap-bag', []).filter((l) => PRODUCT[l.id] && l.qty > 0))
  const [open, setOpen] = useState(false)
  const [pulse, setPulse] = useState(0)
  const [naapId, setNaapId] = useState<NaapId | null>(() => read<NaapId | null>('naap-id', null))
  const [tryOn, setTryOn] = useState({ open: false, id: 'warli', colour: 0 })

  useEffect(() => write('naap-bag', lines), [lines])

  const add = useCallback((id: string, size: string, colour: number) => {
    const key = `${id}|${size}|${colour}`
    setLines((prev) => {
      const hit = prev.find((l) => l.key === key)
      return hit ? prev.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...prev, { key, id, size, colour, qty: 1 }]
    })
    setPulse((n) => n + 1)
    const p = PRODUCT[id]
    toast(`Added ${p.name}${p.colours.length > 1 ? `, ${p.colours[colour].name}` : ''}, size ${size}`)
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => (qty < 1 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const saveNaapId = useCallback((v: NaapId | null) => {
    setNaapId(v)
    write('naap-id', v)
  }, [])

  const openTryOn = useCallback((id?: string, colour?: number) => setTryOn((t) => ({ open: true, id: id ?? t.id, colour: colour ?? (id ? 0 : t.colour) })), [])
  const closeTryOn = useCallback(() => setTryOn((t) => ({ ...t, open: false })), [])

  const value = useMemo<Store>(() => {
    const count = lines.reduce((a, l) => a + l.qty, 0)
    const subtotal = lines.reduce((a, l) => a + l.qty * PRODUCT[l.id].price, 0)
    return { lines, count, subtotal, open, setOpen, add, setQty, clear, pulse, naapId, saveNaapId, tryOn, openTryOn, closeTryOn }
  }, [lines, open, add, setQty, clear, pulse, naapId, saveNaapId, tryOn, openTryOn, closeTryOn])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const s = useContext(StoreContext)
  if (!s) throw new Error('useStore needs StoreProvider')
  return s
}
