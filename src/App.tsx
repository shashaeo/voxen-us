import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './App.css'
import { HeroLattice } from './components/HeroLattice'
import { SignupModal } from './components/SignupModal'

type Intent = 'trial' | 'demo' | 'buy'

const domains = [
  {
    name: 'Healthcare',
    copy: 'Fill empty appointment slots. Confirm labs after hours. Answer every patient call without a night nurse on the phones.',
    meta: 'Clinics · Dental · Specialty care',
  },
  {
    name: 'Financial services & insurance',
    copy: 'Qualify loan and policy leads at midnight. Chase renewals before competitors dial. Keep compliance in the script.',
    meta: 'Banks · Lenders · Agencies',
  },
  {
    name: 'Home services & local',
    copy: 'Book jobs while intent is hot. Capture every missed call from Google and LSA. Dispatch-ready notes in the CRM.',
    meta: 'HVAC · Plumbing · Roofing · Solar',
  },
  {
    name: 'Real estate',
    copy: 'Speed-to-lead on new listings. Schedule showings same day. Follow up in English or Spanish without dropping the ball.',
    meta: 'Brokerages · Property mgmt · PropTech',
  },
  {
    name: 'Logistics & e-commerce',
    copy: 'Defuse delivery exceptions before tickets explode. Keep customers informed. Keep ops managers off the phone.',
    meta: '3PLs · DTC brands · Marketplaces',
  },
  {
    name: 'Your vertical, next',
    copy: 'Legal intake, hospitality, automotive service, education enrollment — we train on your SOPs and ship this week.',
    meta: 'Custom playbooks on request',
  },
]

const outcomes = [
  {
    quote:
      'We replaced two overnight dialers with one Growth plan. Qualified leads are up and payroll is down.',
    name: 'Jordan Hale',
    role: 'VP Growth, consumer lender · Austin',
  },
  {
    quote:
      'Patients book in Spanish at 11pm. Our front desk used to miss half of those. They don’t anymore.',
    name: 'Dr. Maya Ortiz',
    role: 'COO, multi-site clinic · Miami',
  },
  {
    quote:
      'Black Friday used to mean overtime chaos. Voxen absorbed the spike. We watched the dashboard.',
    name: 'Chris Nguyen',
    role: 'Founder, DTC brand · Los Angeles',
  },
]

const sizes = [
  {
    title: 'Startups',
    copy: 'Ship a 24×7 line before you can afford another salary. Prove the channel. Then scale the fleet.',
    points: ['Live in a day', 'From $49/mo', 'Founder-ready scripts'],
  },
  {
    title: 'Growth companies',
    copy: 'Cover every region and language without a 200-seat contact center. Keep conversion high when volume spikes.',
    points: ['Multi-number routing', 'HubSpot / Salesforce / Zendesk', 'Campaign-ready concurrency'],
  },
  {
    title: 'Enterprise',
    copy: 'SSO, audit trails, BAAs, and capacity you can take to the board and security review.',
    points: ['SLA & VPC options', 'Security reviews', 'Named solution architect'],
  },
]

const features = [
  {
    title: 'Callers stay on the line',
    copy: 'Natural turn-taking. Regional US accents. Spanish that doesn’t sound like a textbook. Brand voice you control.',
  },
  {
    title: 'Runs your playbook, not a generic script',
    copy: 'Upload FAQs, rate cards, CRM fields, and SOPs. The agent follows policy — and escalates with context.',
  },
  {
    title: 'Sits on the channels US teams already use',
    copy: '+1 numbers, SIP trunks, SMS follow-ups. HubSpot and Salesforce sync. Invoices in USD.',
  },
  {
    title: 'You see every dollar of ROI',
    copy: 'Listen to calls, score outcomes, push wins into your pipeline. No black box. No “trust us.”',
  },
]

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/mo',
    badge: '',
    desc: 'Prove it on one line. Plug your first missed-call leak.',
    features: [
      '1 production agent',
      '1,000 voice minutes',
      'English',
      'Overage $0.07/min',
      'USD invoicing',
      'Go live in a day',
    ],
    featured: false,
    intent: 'trial' as Intent,
    cta: 'Start free — then Starter',
  },
  {
    name: 'Growth',
    price: '$149',
    period: '/mo',
    badge: 'Most teams buy this',
    desc: 'Less than one CSR seat. 8,000 minutes. English + Spanish. 24×7.',
    features: [
      '8 agents',
      '8,000 minutes',
      'English + Spanish + more',
      'Overage $0.045/min',
      'CRM + A/B testing',
      'Priority support',
    ],
    featured: true,
    intent: 'buy' as Intent,
    cta: 'Get Growth now',
  },
  {
    name: 'Business',
    price: '$499',
    period: '/mo',
    badge: '',
    desc: 'When volume, HIPAA options, and SLA are non-negotiable.',
    features: [
      '25 agents',
      '25,000 minutes',
      'Overage $0.03/min',
      'BAA / HIPAA-ready options',
      'Custom tones',
      'Success manager',
    ],
    featured: false,
    intent: 'buy' as Intent,
    cta: 'Get Business',
  },
]

const faqs = [
  {
    q: 'Will this actually replace people on my floor?',
    a: 'For outbound reminders, inbound qualification, booking, and after-hours coverage — yes, most teams start by replacing 1–3 seats. Humans stay for exceptions and high-touch deals. Voxen handles the volume that burns salary.',
  },
  {
    q: 'How fast can we go live?',
    a: 'Connect a +1 number, pick a vertical template, upload your script — most teams take their first production call in 1–3 days. Trial includes 200 minutes so you can hear it before you buy.',
  },
  {
    q: 'What does it cost?',
    a: 'Starter $49/mo (1,000 min), Growth $149/mo (8,000 min), Business $499/mo (25,000 min). Overage is published. Annual = pay 10, get 12. Enterprise from ~$0.02/min at volume.',
  },
  {
    q: 'Do you support Spanish and other languages?',
    a: 'Yes — English and Spanish are first-class on Growth+, with additional languages available for your markets. Accents and code-switching are tuned for real US callers.',
  },
  {
    q: 'Are you HIPAA / SOC 2 ready?',
    a: 'Business and Enterprise support BAA workflows and enterprise security reviews. Starter is for non-PHI use cases; upgrade when compliance is required.',
  },
]

const languages = [
  'English',
  'Spanish',
  'French',
  'Portuguese',
  'Mandarin',
  'Cantonese',
  'Korean',
  'Vietnamese',
  'Tagalog',
  'Arabic',
  'Haitian Creole',
  'Russian',
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13c0-3.866 3.134-7 7-7s7 3.134 7 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M8 13c0-2.209 1.791-4 4-4s4 1.791 4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="12" cy="17" r="1.6" fill="currentColor" />
    </svg>
  )
}

export default function App() {
  const reduceMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [intent, setIntent] = useState<Intent>('trial')

  const bars = useMemo(() => Array.from({ length: 26 }, (_, i) => 22 + ((i * 37) % 68)), [])
  const stageBars = useMemo(() => Array.from({ length: 40 }, (_, i) => 18 + ((i * 53) % 82)), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openSignup = (next: Intent = 'trial') => {
    setIntent(next)
    setModalOpen(true)
  }

  const motionProps = reduceMotion
    ? {}
    : {
        initial: 'hidden' as const,
        whileInView: 'show' as const,
        viewport: { once: true, amount: 0.25 },
        variants: fadeUp,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <>
      <div className="grain" aria-hidden="true" />

      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Voxen US home">
            <BrandMark className="brand-mark" />
            Voxen
            <span className="brand-india">US</span>
          </a>
          <ul className="nav-links">
            <li>
              <a href="#roi">Why buy</a>
            </li>
            <li>
              <a href="#domains">Industries</a>
            </li>
            <li>
              <a href="#product">Product</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
          </ul>
          <div className="nav-cta">
            <button className="btn btn-ghost" type="button" onClick={() => openSignup('demo')}>
              Book demo
            </button>
            <button className="btn btn-saffron" type="button" onClick={() => openSignup('buy')}>
              Buy · $149
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-brand">
          <div className="hero-plane" aria-hidden="true">
            <HeroLattice />
          </div>
          <div className="hero-content">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero-kicker">Austin HQ · Selling across the US now</p>
              <h1 className="hero-brand" id="hero-brand">
                Vox<span>en</span>
              </h1>
              <p className="hero-headline">Stop losing revenue to missed calls. Buy a voice agent that never sleeps.</p>
              <p className="hero-support">
                Answer, qualify, and close in English and Spanish — for less than one CSR seat. USD
                invoicing. Live this week.
              </p>
              <div className="hero-actions">
                <button className="btn btn-saffron" type="button" onClick={() => openSignup('buy')}>
                  Buy Growth — $149/mo
                </button>
                <button className="btn btn-primary" type="button" onClick={() => openSignup('trial')}>
                  Start 14-day free trial
                </button>
              </div>
              <p className="hero-trust">No card for trial · 200 free minutes · Cancel anytime · +1 ready</p>
            </motion.div>

            <motion.aside
              className="hero-panel"
              aria-label="Sample Austin call"
              initial={reduceMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="panel-top">
                <span className="panel-live">Sample · Austin DID</span>
                <span>English · 0:38</span>
              </div>
              <div className="panel-langs" aria-label="Languages">
                <span>English</span>
                <span>Spanish</span>
              </div>
              <div className="live-bars" aria-hidden="true">
                {bars.map((h, i) => (
                  <span key={i} style={{ height: `${h}%`, animationDelay: `${(i % 8) * 0.08}s` }} />
                ))}
              </div>
              <div className="live-transcript">
                <div className="bubble bubble-agent">
                  <strong>Voxen agent</strong>
                  Hi Jordan — your pre-approval docs are verified. Want me to lock Thursday at 11 for the
                  Austin branch visit and text you the address?
                </div>
                <div className="bubble bubble-caller">
                  <strong>Caller</strong>
                  Thursday works. Send it over and add it to my calendar.
                </div>
              </div>
              <p className="panel-outcome">Outcome → Salesforce opportunity updated · visit booked</p>
            </motion.aside>
          </div>
        </section>

        <section className="proof" aria-label="Why US teams buy Voxen">
          <div className="container proof-inner">
            <div className="proof-stat">
              <strong>$149</strong>
              <span>vs ~$4,500 CSR seat</span>
            </div>
            <div className="proof-stat">
              <strong>1–3 days</strong>
              <span>to first live US call</span>
            </div>
            <div className="proof-stat">
              <strong>24×7</strong>
              <span>coverage · zero night OT</span>
            </div>
            <div className="proof-cities" aria-label="Markets">
              <span>Austin</span>
              <span>New York</span>
              <span>Miami</span>
              <span>Chicago</span>
              <span>Dallas</span>
              <span>Los Angeles</span>
            </div>
          </div>
        </section>

        <section className="section roi" id="roi">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">The buy decision</p>
              <h2 className="section-title">One Growth plan. Less than one salary.</h2>
              <p className="section-copy">
                A fully loaded US phone rep often runs $3,500–$5,500 a month — and still sleeps. Voxen
                Growth runs $149, speaks English and Spanish, and works every holiday weekend.
              </p>
            </motion.div>
            <div className="roi-compare">
              <motion.div className="roi-col" {...motionProps}>
                <p className="roi-label">Human CSR / dialer</p>
                <p className="roi-price">
                  $4,500<span>/mo typ.</span>
                </p>
                <ul>
                  <li>One language, one shift</li>
                  <li>Missed calls after hours</li>
                  <li>Attrition every quarter</li>
                  <li>Training resets quality</li>
                  <li>Weak call-level ROI into CRM</li>
                </ul>
              </motion.div>
              <motion.div className="roi-col roi-col-win" {...motionProps}>
                <p className="roi-label">Voxen Growth</p>
                <p className="roi-price">
                  $149<span>/mo</span>
                </p>
                <ul>
                  <li>English + Spanish, every hour</li>
                  <li>Zero missed after-hours calls</li>
                  <li>Same quality on call 10,000</li>
                  <li>Script changes in minutes</li>
                  <li>Every outcome pushed to CRM</li>
                </ul>
                <button className="btn btn-saffron" type="button" onClick={() => openSignup('buy')}>
                  Buy Growth — save ~$4k/mo
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section outcomes" id="outcomes">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Operators who already bought</p>
              <h2 className="section-title">They stopped debating. They deployed.</h2>
            </motion.div>
            <div className="outcome-rail">
              {outcomes.map((o) => (
                <motion.blockquote key={o.name} className="outcome-quote" {...motionProps}>
                  <p>“{o.quote}”</p>
                  <footer>
                    <strong>{o.name}</strong>
                    <span>{o.role}</span>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="section domains" id="domains">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Built for how America sells</p>
              <h2 className="section-title">Pick your industry. Ship revenue this week.</h2>
              <p className="section-copy">
                Vertical playbooks already know how your callers ask, negotiate, and escalate — you
                don’t start from a blank prompt.
              </p>
            </motion.div>
            <div className="domain-grid">
              {domains.map((d) => (
                <motion.article key={d.name} className="domain-row" {...motionProps}>
                  <h3>{d.name}</h3>
                  <p>{d.copy}</p>
                  <span className="domain-meta">{d.meta}</span>
                </motion.article>
              ))}
            </div>
            <div className="section-cta-row">
              <button className="btn btn-primary" type="button" onClick={() => openSignup('buy')}>
                Buy for my industry
              </button>
            </div>
          </div>
        </section>

        <section className="section sizes" id="sizes">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Every company size</p>
              <h2 className="section-title">Same platform. Right commitment.</h2>
              <p className="section-copy">
                From first hire to national ops — you buy the capacity you need, not a nine-month RFP.
              </p>
            </motion.div>
            <div className="size-rail">
              {sizes.map((s) => (
                <motion.article key={s.title} className="size-item" {...motionProps}>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section languages" id="languages">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Speak the customer’s language</p>
              <h2 className="section-title">One buy. Nationwide reach.</h2>
              <p className="section-copy">
                English and Spanish first — plus the languages your markets actually dial in.
              </p>
            </motion.div>
            <div className="lang-cloud">
              {languages.map((lang) => (
                <span key={lang}>{lang}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section product" id="product">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">What you own when you buy</p>
              <h2 className="section-title">A workforce on the phone — not a demo toy</h2>
              <p className="section-copy">
                Production agents. Real numbers. Measurable pipeline. Built for operators who answer
                to a P&amp;L.
              </p>
            </motion.div>
            <div className="product-layout">
              <ul className="feature-list">
                {features.map((f) => (
                  <motion.li key={f.title} {...motionProps}>
                    <h3>{f.title}</h3>
                    <p>{f.copy}</p>
                  </motion.li>
                ))}
              </ul>
              <motion.div className="product-stage" {...motionProps}>
                <p className="stage-label">Your ops console · after you buy</p>
                <div className="stage-metrics">
                  <div className="metric">
                    <strong>3.8s</strong>
                    <span>avg. first response</span>
                  </div>
                  <div className="metric">
                    <strong>28%</strong>
                    <span>more qualified leads</span>
                  </div>
                  <div className="metric">
                    <strong>0</strong>
                    <span>missed night calls</span>
                  </div>
                  <div className="metric">
                    <strong>$149</strong>
                    <span>Growth plan all-in</span>
                  </div>
                </div>
                <div className="stage-wave-row" aria-hidden="true">
                  {stageBars.map((h, i) => (
                    <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 10) * 0.06}s` }} />
                  ))}
                </div>
                <button
                  className="btn btn-saffron stage-cta"
                  type="button"
                  onClick={() => openSignup('buy')}
                >
                  Deploy my first agent
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section how" id="how">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Path to purchase</p>
              <h2 className="section-title">Buy today. Live this week.</h2>
              <p className="section-copy">Three steps. No six-month transformation theater.</p>
            </motion.div>
            <div className="how-steps">
              <motion.article className="how-step" {...motionProps}>
                <h3>Checkout or trial</h3>
                <p>Start free with 200 minutes — or buy Growth now and skip the queue.</p>
              </motion.article>
              <motion.article className="how-step" {...motionProps}>
                <h3>Connect &amp; train</h3>
                <p>Port a +1 number. Drop in your script. Sync HubSpot or Salesforce in one flow.</p>
              </motion.article>
              <motion.article className="how-step" {...motionProps}>
                <h3>Take revenue calls</h3>
                <p>Go live with handoff, analytics, and learning from every US conversation.</p>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="section pricing" id="pricing">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Simple USD pricing</p>
              <h2 className="section-title">Pick a plan. Own the line tonight.</h2>
              <p className="section-copy">
                Published overage. Clear invoices. Annual = pay for 10 months, get 12. No procurement
                maze for Starter or Growth.
              </p>
            </motion.div>
            <div className="price-grid">
              {plans.map((plan) => (
                <motion.article
                  key={plan.name}
                  className={`price-plan${plan.featured ? ' featured' : ''}`}
                  {...motionProps}
                >
                  {plan.badge ? <span className="plan-badge">{plan.badge}</span> : null}
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-price">
                    {plan.price}
                    {plan.period && <small>{plan.period}</small>}
                  </div>
                  <p className="plan-desc">{plan.desc}</p>
                  <ul className="plan-features">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <button
                    className={`btn ${plan.featured ? 'btn-saffron' : 'btn-primary'}`}
                    type="button"
                    onClick={() => openSignup(plan.intent)}
                  >
                    {plan.cta}
                  </button>
                </motion.article>
              ))}
            </div>
            <p className="price-footnote">
              Prices in USD. Connected minutes, billed by the second. Enterprise from ~$0.02/min at
              100k+ min/mo —{' '}
              <button type="button" className="text-link" onClick={() => openSignup('demo')}>
                talk to sales
              </button>
              .
            </p>
          </div>
        </section>

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Before you buy</p>
              <h2 className="section-title" id="faq-title">
                Objections, answered
              </h2>
              <p className="section-copy">What operators ask in the last meeting before they sign.</p>
            </motion.div>
            <div className="faq-list">
              {faqs.map((item) => (
                <motion.article key={item.q} className="faq-item" {...motionProps}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section final-cta" id="signup">
          <div className="container">
            <motion.div {...motionProps}>
              <p className="section-label">Close the tab with a decision</p>
              <h2 className="section-title">Buy the agent. Keep the revenue.</h2>
              <p className="section-copy">
                Every hour you wait, a competitor answers a call you missed. Start the trial — or skip
                straight to Growth.
              </p>
              <div className="final-actions">
                <button className="btn btn-saffron" type="button" onClick={() => openSignup('buy')}>
                  Buy Growth — $149/mo
                </button>
                <button className="btn btn-light" type="button" onClick={() => openSignup('trial')}>
                  Start free trial
                </button>
              </div>
              <p className="final-note">
                sales@voxen.com · +1 (512) 468-0900 · Austin HQ · USD invoicing
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <a className="brand" href="#top">
              <BrandMark className="brand-mark" />
              Voxen
              <span className="brand-india">US</span>
            </a>
            <p className="footer-blurb">
              The voice agent US businesses buy when missed calls start showing up on the P&amp;L.
            </p>
          </div>
          <ul className="footer-links">
            <li>
              <a href="#roi">Why buy</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <button type="button" onClick={() => openSignup('buy')}>
                Buy now
              </button>
            </li>
            <li>
              <a href="mailto:sales@voxen.com">sales@voxen.com</a>
            </li>
          </ul>
          <div className="footer-meta">
            <span>Austin · Nationwide</span>
            <span>© {new Date().getFullYear()} Voxen Inc.</span>
          </div>
        </div>
      </footer>

      <SignupModal open={modalOpen} onClose={() => setModalOpen(false)} intent={intent} />
    </>
  )
}
