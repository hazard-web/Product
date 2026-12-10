import { useState, type FormEvent } from 'react'
import { ArrowLeft, Minus, Plus } from 'lucide-react'
import { useStore, type Line } from '@/bag'
import { PRODUCT, inr } from '@/data'
import { GarmentArt } from '@/components/Art'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

type View = 'bag' | 'details' | 'placed'
type Fields = { name: string; phone: string; email: string; address: string; city: string; pin: string; pay: string }
type Placed = { number: string; name: string; lines: Line[]; total: number; pay: string; fee: number }

const EMPTY: Fields = { name: '', phone: '', email: '', address: '', city: '', pin: '', pay: 'upi' }
const PAY: Record<string, string> = { upi: 'UPI', card: 'Card', cod: 'Cash on delivery' }
const COD_FEE = 49

function check(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (!f.name.trim()) e.name = 'Enter your full name.'
  if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) e.phone = 'Enter a 10-digit mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter an email address like name@example.com.'
  if (f.address.trim().length < 8) e.address = 'Enter your house, street and area.'
  if (!f.city.trim()) e.city = 'Enter your city.'
  if (!/^\d{6}$/.test(f.pin.trim())) e.pin = 'Enter a 6-digit PIN code.'
  return e
}

function LineRow({ line, editable }: { line: Line; editable: boolean }) {
  const { setQty } = useStore()
  const p = PRODUCT[line.id]
  return (
    <li className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-3.5 border-b py-3.5">
      <div className="grid h-[84px] w-[72px] place-items-center rounded-[2px] bg-[#efe6d6]">
        <GarmentArt product={p} colour={line.colour} shadow={false} className="h-[92%] w-[92%]" />
      </div>
      <div>
        <h3 className="font-head text-[17px]">{p.name}</h3>
        <p className="text-sm text-stone">{p.colours.length > 1 ? `${p.colours[line.colour].name}, ` : ''}size {line.size}{editable ? '' : `, qty ${line.qty}`}</p>
        {editable && (
          <div className="mt-1.5 inline-flex items-center rounded-[2px] border">
            <button className="grid h-10 w-10 place-items-center" aria-label={`One less ${p.name}`} onClick={() => setQty(line.key, line.qty - 1)}><Minus className="h-4 w-4" /></button>
            <span className="min-w-[22px] text-center font-semibold">{line.qty}</span>
            <button className="grid h-10 w-10 place-items-center" aria-label={`One more ${p.name}`} onClick={() => setQty(line.key, line.qty + 1)}><Plus className="h-4 w-4" /></button>
          </div>
        )}
      </div>
      <div className="text-right">
        <span className="whitespace-nowrap font-bold">{inr(p.price * line.qty)}</span>
        {editable && <button className="mt-1.5 block min-h-10 text-sm text-stone underline" onClick={() => setQty(line.key, 0)}>Remove</button>}
      </div>
    </li>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-sm">{label}</Label>
      {children}
      {error && <p id={`${id}-err`} className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

export function BagSheet() {
  const { lines, count, subtotal, open, setOpen, clear } = useStore()
  const [view, setView] = useState<View>('bag')
  const [f, setF] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [placed, setPlaced] = useState<Placed | null>(null)
  const fee = f.pay === 'cod' ? COD_FEE : 0

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }))
    setErrors((p) => ({ ...p, [k]: undefined }))
  }
  const input = (k: keyof Fields) => ({
    id: `co-${k}`,
    value: f[k],
    onChange: set(k),
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `co-${k}-err` : undefined,
    className: 'h-11 rounded-[2px] text-base',
  })

  function placeOrder(e: FormEvent) {
    e.preventDefault()
    const errs = check(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`co-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setPlaced({ number: 'NAAP-' + Math.floor(10000 + Math.random() * 90000), name: f.name.trim().split(' ')[0], lines, total: subtotal + fee, pay: PAY[f.pay], fee })
    clear()
    setF(EMPTY)
    setView('placed')
  }

  function onOpenChange(v: boolean) {
    setOpen(v)
    if (!v && view !== 'details') setTimeout(() => setView('bag'), 300)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-line bg-paper p-0 sm:max-w-[420px]">
        <div className="flex min-h-[72px] items-center gap-2 border-b px-5 pr-14">
          {view === 'details' && (
            <button className="-ml-2 grid h-11 w-11 place-items-center" aria-label="Back to bag" onClick={() => setView('bag')}><ArrowLeft className="h-5 w-5" /></button>
          )}
          <SheetTitle className="title text-[26px]">{view === 'bag' ? 'Your bag' : view === 'details' ? 'Delivery and payment' : 'Order placed'}</SheetTitle>
          <SheetDescription className="sr-only">{view === 'bag' ? `${count} items in your bag` : view === 'details' ? 'Enter delivery details and choose how to pay' : 'Your order summary'}</SheetDescription>
        </div>

        {view === 'bag' && (
          <>
            <div className="bg-[#efe6d6] px-5 py-3.5 text-sm">
              <p>Free delivery when you pay online. Your first exchange is free if the size is wrong.</p>
            </div>
            <ul className="flex-1 overflow-y-auto px-5 py-2">
              {lines.length ? lines.map((l) => <LineRow key={l.key} line={l} editable />) : (
                <li className="grid justify-items-center gap-4 py-12 text-center text-stone">
                  <p>Your bag is empty.</p>
                  <a href="#shop" onClick={() => onOpenChange(false)} className="pill-btn bg-ink text-cream">Browse the drop</a>
                </li>
              )}
            </ul>
            <div className="grid gap-2.5 border-t px-5 pb-6 pt-4">
              <div className="flex justify-between text-lg"><span>Subtotal</span><b>{inr(subtotal)}</b></div>
              <p className="text-[13px] text-stone">Prices include GST. Cash on delivery adds {inr(COD_FEE)}.</p>
              <button className="pill-btn bg-ink text-cream disabled:opacity-40" disabled={!lines.length} onClick={() => setView('details')}>Checkout</button>
            </div>
          </>
        )}

        {view === 'details' && (
          <form onSubmit={placeOrder} noValidate className="flex flex-1 flex-col overflow-hidden">
            <div className="grid flex-1 content-start gap-4 overflow-y-auto px-5 py-5">
              <Field id="co-name" label="Full name" error={errors.name}><Input {...input('name')} autoComplete="name" /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field id="co-phone" label="Mobile number" error={errors.phone}><Input {...input('phone')} type="tel" inputMode="tel" autoComplete="tel" /></Field>
                <Field id="co-pin" label="PIN code" error={errors.pin}><Input {...input('pin')} inputMode="numeric" autoComplete="postal-code" maxLength={6} /></Field>
              </div>
              <Field id="co-email" label="Email" error={errors.email}><Input {...input('email')} type="email" autoComplete="email" /></Field>
              <Field id="co-address" label="Address" error={errors.address}><Textarea {...input('address')} autoComplete="street-address" rows={3} className="rounded-[2px] text-base" /></Field>
              <Field id="co-city" label="City" error={errors.city}><Input {...input('city')} autoComplete="address-level2" /></Field>
              <fieldset className="grid gap-2">
                <legend className="mb-2 text-sm font-medium">Pay with</legend>
                <RadioGroup value={f.pay} onValueChange={(v) => setF((p) => ({ ...p, pay: v }))} className="gap-2">
                  {Object.entries(PAY).map(([k, label]) => (
                    <Label key={k} htmlFor={`pay-${k}`} className={cn('flex min-h-12 cursor-pointer items-center gap-3 rounded-[2px] border px-4 text-[15px] font-normal', f.pay === k && 'border-ink')}>
                      <RadioGroupItem id={`pay-${k}`} value={k} />
                      {label}{k === 'cod' ? <span className="ml-auto text-sm text-stone">+{inr(COD_FEE)}</span> : <span className="ml-auto text-sm text-copper-text">Free delivery</span>}
                    </Label>
                  ))}
                </RadioGroup>
              </fieldset>
            </div>
            <div className="grid gap-2.5 border-t px-5 pb-6 pt-4">
              <div className="flex justify-between"><span>{count} item{count === 1 ? '' : 's'}</span><b>{inr(subtotal)}</b></div>
              <div className="flex justify-between text-sm text-stone"><span>{fee ? 'Cash on delivery fee' : 'Delivery'}</span><span>{fee ? inr(fee) : 'Free'}</span></div>
              <button type="submit" className="pill-btn bg-ink text-cream">Place order, {inr(subtotal + fee)}</button>
            </div>
          </form>
        )}

        {view === 'placed' && placed && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-5 py-6">
              <p className="text-lg">Thanks, {placed.name}. Your order number is <b>{placed.number}</b>. Payment: {placed.pay}.</p>
              <ul className="mt-4">{placed.lines.map((l) => <LineRow key={l.key} line={l} editable={false} />)}</ul>
              <div className="mt-4 flex justify-between text-lg"><span>Total</span><b>{inr(placed.total)}</b></div>
            </div>
            <div className="border-t px-5 pb-6 pt-4">
              <button className="pill-btn w-full bg-ink text-white" onClick={() => onOpenChange(false)}>Continue shopping</button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
