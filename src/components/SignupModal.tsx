import { useEffect, useId, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type SignupModalProps = {
  open: boolean
  onClose: () => void
  intent?: 'trial' | 'demo' | 'buy'
}

const titles = {
  trial: 'Start your free trial',
  demo: 'Book a 20-min product demo',
  buy: 'Buy Growth — go live this week',
}

const subtitles = {
  trial: '200 free minutes. No card. Go live on a +1 number and upgrade when you’re ready.',
  demo: 'We’ll walk your script in English + Spanish and show CRM outcomes — Austin team, US business hours.',
  buy: '$149/mo · 8,000 minutes · English + Spanish. USD invoice. Same-day provisioning for most +1 numbers.',
}

export function SignupModal({ open, onClose, intent = 'trial' }: SignupModalProps) {
  const titleId = useId()
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!open) {
      setDone(false)
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close">
              ✕
            </button>

            {done ? (
              <div className="form-success">
                <h3>You&apos;re in.</h3>
                <p>
                  We&apos;ll email workspace access within minutes during US business hours — and a
                  calendar link if you booked a demo.
                </p>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={onClose}
                  style={{ marginTop: '1.25rem' }}
                >
                  Back to Voxen
                </button>
              </div>
            ) : (
              <>
                <h2 id={titleId}>{titles[intent]}</h2>
                <p>{subtitles[intent]}</p>
                <form className="form" onSubmit={submit}>
                  <div className="field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" name="name" required autoComplete="name" placeholder="Alex Rivera" />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Work email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@company.com"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Mobile</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      required
                      autoComplete="organization"
                      placeholder="Rivera Health Group"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="city">Primary market</label>
                    <select id="city" name="city" required defaultValue="">
                      <option value="" disabled>
                        Select metro
                      </option>
                      <option>Austin</option>
                      <option>New York</option>
                      <option>Los Angeles</option>
                      <option>Chicago</option>
                      <option>Dallas</option>
                      <option>Miami</option>
                      <option>San Francisco Bay Area</option>
                      <option>Other US</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="domain">Primary domain</label>
                    <select id="domain" name="domain" required defaultValue="">
                      <option value="" disabled>
                        Select industry
                      </option>
                      <option>Healthcare</option>
                      <option>Financial services / Insurance</option>
                      <option>Home services</option>
                      <option>Real estate</option>
                      <option>Logistics / E-commerce</option>
                      <option>Legal</option>
                      <option>Hospitality</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="size">Company size</label>
                    <select id="size" name="size" required defaultValue="">
                      <option value="" disabled>
                        Select size
                      </option>
                      <option>Startup (1–50)</option>
                      <option>Growth (51–500)</option>
                      <option>Enterprise (500+)</option>
                    </select>
                  </div>
                  <button className="btn btn-saffron" type="submit">
                    {intent === 'buy'
                      ? 'Complete purchase setup'
                      : intent === 'demo'
                        ? 'Book my demo'
                        : 'Start my free trial'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
