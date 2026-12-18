import { ChevronDown } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { sizes } from './content'

type Field = 'name' | 'email' | 'brand' | 'size'
const EMPTY: Record<Field, string> = { name: '', email: '', brand: '', size: '' }

const check: Record<Field, (v: string) => string | null> = {
  name: (v) => (v.trim() ? null : 'Add your name.'),
  email: (v) => (!v.trim() ? 'Add your work email.' : /^\S+@\S+\.\S{2,}$/.test(v.trim()) ? null : 'Use a full address, like name@company.com.'),
  brand: (v) => (v.trim() ? null : 'Add the name of your restaurant brand.'),
  size: (v) => (v ? null : 'Choose how many locations you have.'),
}
const ORDER: Field[] = ['name', 'email', 'brand', 'size']

export function DemoForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'offline' | 'sent'>('idle')
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const timer = useRef<number>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => { if (state === 'sent') done.current?.focus() }, [state])

  const change = (f: Field, v: string) => {
    setValues((now) => ({ ...now, [f]: v }))
    if (errors[f] && !check[f](v)) setErrors((now) => ({ ...now, [f]: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    const found: Partial<Record<Field, string>> = {}
    for (const f of ORDER) { const m = check[f](values[f]); if (m) found[f] = m }
    setErrors(found)
    const first = ORDER.find((f) => found[f])
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return }
    if (!navigator.onLine) { setState('offline'); return }
    setState('sending')
    // Prototype: nothing leaves this page.
    timer.current = window.setTimeout(() => setState('sent'), 700)
  }

  if (state === 'sent')
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-2xl border border-line bg-soft p-6 outline-none">
        <h3 className="h3">Thanks, {values.name.trim().split(/\s+/)[0]}</h3>
        <p className="mt-1 break-words text-sub">We’ll write to {values.email.trim()} to find a time for your demo.</p>
      </div>
    )

  const props = (f: Field) => ({
    id: f, name: f, value: values[f], 'aria-invalid': !!errors[f], 'aria-describedby': errors[f] ? `${f}-error` : undefined,
    className: `h-12 w-full appearance-none rounded-[10px] border bg-white px-4 ${errors[f] ? 'border-error' : 'border-field'}`,
  })
  const wrap = (f: Field, label: string, input: React.ReactNode) => (
    <div>
      <label htmlFor={f} className="mb-1.5 block font-medium">{label}</label>
      {input}
      {errors[f] && <p id={`${f}-error`} className="mt-1 text-error">{errors[f]}</p>}
    </div>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5">
      {wrap('name', 'Your name', <input {...props('name')} autoComplete="name" onChange={(e) => change('name', e.target.value)} />)}
      {wrap('email', 'Work email', <input {...props('email')} type="email" autoComplete="email" onChange={(e) => change('email', e.target.value)} />)}
      {wrap('brand', 'Restaurant brand', <input {...props('brand')} autoComplete="organization" onChange={(e) => change('brand', e.target.value)} />)}
      {wrap('size', 'Number of locations', (
        <div className="relative">
          <select {...props('size')} onChange={(e) => change('size', e.target.value)} style={{ color: values.size ? undefined : 'var(--color-sub)' }}>
            <option value="" disabled>Choose a range</option>
            {sizes.map((s) => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown size={20} aria-hidden className="pointer-events-none absolute right-4 top-3.5 text-sub" />
        </div>
      ))}
      {state === 'offline' && <p role="alert" className="text-error">You’re offline. Your details are still here, so try again once you’re connected.</p>}
      <button type="submit" aria-disabled={state === 'sending'} className="h-12 rounded-[10px] bg-brand px-6 font-medium transition-colors hover:bg-brand-dark sm:w-44 sm:justify-self-start">
        {state === 'sending' ? 'Sending…' : 'Schedule a demo'}
      </button>
    </form>
  )
}
