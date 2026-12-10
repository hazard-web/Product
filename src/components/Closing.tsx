import { useState, type FormEvent } from 'react'
import { Logo } from '@/components/Art'
import { cn } from '@/lib/utils'

const STATS = [
  { big: 'XS–5XL', text: 'across the range, with no separate plus-size section' },
  { big: '₹549–₹799', text: 'for every piece, close to value-brand prices' },
  { big: 'Monthly', text: 'a new design collection from regional Indian artists' },
  { big: '1 free', text: 'exchange on your first order if the size is wrong' },
]

export function Why() {
  return (
    <section id="why" className="band bg-ink text-cream">
      <div className="mx-auto max-w-[1240px]">
        <p className="eyebrow text-amber">Why NAAP</p>
        <h2 className="font-head mt-3 max-w-[760px] text-[clamp(36px,4.6vw,56px)]">Fit first, every size, Indian design</h2>
        <div className="mt-10 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 min-[1000px]:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.big} className="rounded-[18px] border border-seam bg-coal p-6">
              <p className="font-head whitespace-nowrap text-[clamp(38px,3.6vw,48px)] font-bold leading-none text-amber">{s.big}</p>
              <p className="mt-3 text-[15px] text-dust">{s.text}</p>
            </div>
          ))}
        </div>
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
    <section id="join" className="band bg-amber text-ink">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 min-[860px]:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="eyebrow">Drops on WhatsApp</p>
          <h2 className="font-head mt-3 text-[clamp(36px,4.6vw,56px)]">Join your city’s drop group</h2>
          <p className="mt-3 max-w-[46ch] text-[17px] text-ink/75">Each city has its own WhatsApp group. New artist drops, restocks and college fest stalls show up there first.</p>
        </div>
        {done ? (
          <div role="status" className="rounded-[20px] bg-paper p-6">
            <p className="font-head text-[28px]">You’re on the list for {city}.</p>
            <p className="mt-2 text-stone">The group invite comes to +91 {phone.replace(/\D/g, '').slice(-10)} on WhatsApp.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-3 rounded-[20px] bg-paper p-6">
            <div className="grid gap-3 min-[480px]:grid-cols-2">
              <div className="grid gap-1.5">
                <label htmlFor="join-phone" className="text-sm font-medium">Mobile number</label>
                <div className="flex h-12 items-center rounded-xl border bg-white focus-within:ring-2 focus-within:ring-amber">
                  <span className="pl-3 text-stone">+91</span>
                  <input id="join-phone" type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(e) => { setPhone(e.target.value); setErr('') }} className="h-full w-full rounded-xl bg-transparent px-2 text-base outline-none" />
                </div>
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="join-city" className="text-sm font-medium">City</label>
                <select id="join-city" value={city} onChange={(e) => { setCity(e.target.value); setErr('') }} className={cn('h-12 rounded-xl border bg-white px-3 text-base', !city && 'text-stone')}>
                  <option value="">Choose a city</option>
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" className="pill-btn bg-ink text-cream hover:bg-black">Join the group</button>
            <p className="min-h-[1.4em] text-sm text-[#9a2a1c]" aria-live="polite">{err}</p>
          </form>
        )}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="foot" className="band bg-ink text-[15px] text-dust">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-8 min-[761px]:grid-cols-[1.4fr_1fr_1fr]">
        <div className="col-span-2 min-[761px]:col-span-1">
          <a href="#home" className="text-cream"><Logo /></a>
          <p className="font-head mt-4 text-[24px] text-cream">Clothes that fit India.</p>
          <p className="mt-2 max-w-[38ch]">Naap means measurement. Every piece is cut for Indian bodies, in every size.</p>
        </div>
        <nav aria-label="Shop links" className="grid content-start gap-2">
          <h4 className="font-head mb-1 text-[17px] text-cream">Shop</h4>
          <a href="#t-heavy" className="hover:text-cream hover:underline">Heavyweight tee</a>
          <a href="#t-boxy" className="hover:text-cream hover:underline">Women’s boxy tee</a>
          <a href="#t-shorts" className="hover:text-cream hover:underline">Lounge shorts</a>
          <a href="#drops" className="hover:text-cream hover:underline">Artist drops</a>
        </nav>
        <nav aria-label="Help" className="grid content-start gap-2">
          <h4 className="font-head mb-1 text-[17px] text-cream">Help</h4>
          <a href="#size" className="hover:text-cream hover:underline">NAAP ID size finder</a>
          <a href="#tryon" className="hover:text-cream hover:underline">Virtual try-on</a>
          <span>Free first exchange</span>
          <span>Cash on delivery</span>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1240px] flex-wrap justify-between gap-3 border-t border-seam pt-5 text-sm">
        <span>© 2026 NAAP</span>
        <a href="#home" className="hover:text-cream hover:underline">Back to top</a>
      </div>
    </footer>
  )
}
