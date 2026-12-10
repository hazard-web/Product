import { useState, type FormEvent } from 'react'
import { Banknote, RefreshCw, Ruler, ScanFace } from 'lucide-react'
import { Logo } from '@/components/Art'
import { cn } from '@/lib/utils'

const PROMISES = [
  { icon: Ruler, title: 'XS to 5XL', text: 'Every design in every size, no separate plus range' },
  { icon: ScanFace, title: 'Try it on first', text: 'See the tee on your own photo before you pay' },
  { icon: RefreshCw, title: 'Free first exchange', text: 'Wrong size on your first order? Swap it free' },
  { icon: Banknote, title: 'Cash on delivery', text: 'Or pay by UPI or card for free delivery' },
]

export function Promises() {
  return (
    <section id="why" aria-label="Why NAAP" className="border-y border-line bg-cream">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 min-[1000px]:grid-cols-4">
        {PROMISES.map((p, i) => (
          <div key={p.title} className={cn('flex gap-4 px-[max(3vw,16px)] py-8', i % 2 === 1 && 'border-l border-line', i >= 2 && 'max-[999px]:border-t max-[999px]:border-line', i === 2 && 'min-[1000px]:border-l')}>
            <p.icon className="mt-0.5 h-6 w-6 shrink-0 text-copper" aria-hidden="true" />
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em]">{p.title}</p>
              <p className="mt-1 text-[14px] text-stone">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const CITIES = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Hyderabad', 'Jaipur', 'Lucknow', 'Indore', 'Kolkata', 'Chandigarh', 'Other']

export function Join() {
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)

  function submit(e: FormEvent) {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '').slice(-10)
    if (!/^[6-9]\d{9}$/.test(digits)) return setErr('Enter a 10-digit mobile number.')
    if (!city) return setErr('Choose your city.')
    setErr('')
    setDone(true)
  }

  return (
    <section id="join" className="band bg-mist text-ink">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 min-[860px]:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="title">Join your city’s drop group</h2>
          <p className="mt-3 max-w-[46ch] text-[16px] text-ink/75">New artist drops, restocks and college fest stalls show up in your city’s WhatsApp group first.</p>
        </div>
        {done ? (
          <p role="status" className="text-[18px] font-medium">You’re on the list for {city}. The invite comes to +91 {phone.replace(/\D/g, '').slice(-10)} on WhatsApp.</p>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-2">
            <div className="grid gap-2 min-[560px]:grid-cols-[1.2fr_1fr_auto]">
              <label htmlFor="join-phone" className="sr-only">Mobile number</label>
              <div className="flex h-12 items-center border border-ink/30 bg-paper focus-within:border-ink">
                <span className="pl-3 text-stone">+91</span>
                <input id="join-phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="Mobile number" value={phone} onChange={(e) => { setPhone(e.target.value); setErr('') }} className="h-full w-full bg-transparent px-2 text-base outline-none placeholder:text-stone" />
              </div>
              <label htmlFor="join-city" className="sr-only">City</label>
              <select id="join-city" value={city} onChange={(e) => { setCity(e.target.value); setErr('') }} className={cn('h-12 border border-ink/30 bg-paper px-3 text-base', !city && 'text-stone')}>
                <option value="">City</option>
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <button type="submit" className="pill-btn bg-ink text-cream hover:bg-black">Join</button>
            </div>
            <p className="min-h-[1.4em] text-sm text-[#7a1f12]" aria-live="polite">{err}</p>
          </form>
        )}
      </div>
    </section>
  )
}

export function Footer() {
  const head = 'mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink'
  const link = 'flex min-h-11 items-center hover:text-ink hover:underline min-[900px]:min-h-9'
  return (
    <footer id="foot" className="border-t border-line bg-white px-[max(3vw,16px)] pb-8 pt-[clamp(48px,6vw,80px)] text-[14px] text-stone">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 min-[860px]:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 min-[860px]:col-span-1">
          <a href="#home" className="inline-flex min-h-11 items-center text-ink"><Logo /></a>
          <p className="mt-4 max-w-[34ch]">Clothes that fit India. Naap means measurement, and every piece is cut for Indian bodies, in every size.</p>
        </div>
        <nav aria-label="Shop links" className="grid content-start">
          <p className={head}>Shop</p>
          <a href="#t-heavy" className={link}>Heavyweight tee</a>
          <a href="#t-boxy" className={link}>Women’s boxy tee</a>
          <a href="#t-shorts" className={link}>Lounge shorts</a>
          <a href="#drops" className={link}>Artist drops</a>
        </nav>
        <nav aria-label="Fit links" className="grid content-start">
          <p className={head}>Fit</p>
          <a href="#size" className={link}>NAAP ID size finder</a>
          <a href="#tryon" className={link}>Virtual try-on</a>
          <a href="#fit" className={link}>How it’s made</a>
        </nav>
        <div className="grid content-start">
          <p className={head}>Help</p>
          <span className="py-1">Free first exchange</span>
          <span className="py-1">Cash on delivery</span>
          <span className="py-1">Delivery across India</span>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1440px] flex-wrap justify-between gap-3 border-t border-[#dededa] pt-5 text-[13px]">
        <span>© 2026 NAAP</span>
        <a href="#home" className="-my-3 inline-flex min-h-11 items-center hover:text-ink hover:underline">Back to top</a>
      </div>
    </footer>
  )
}
