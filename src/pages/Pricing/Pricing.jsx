import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/common/PageHero.jsx'
import Reveal from '../../components/common/Reveal.jsx'
import Cta from '../../components/common/Cta.jsx'
import './Pricing.css'

const PLANS = [
  {
    name: 'Starter',
    tag: 'For a single small showroom',
    monthly: 999,
    yearly: 9990,
    points: [
      '1 owner + 2 salesperson logins',
      'Unlimited quotations',
      'Branded PDF quotes',
      'Share on WhatsApp',
      'Tally stock import',
      'Discounts and price editing',
      'Android app + web'
    ]
  },
  {
    name: 'Growth',
    tag: 'Quotes + AI call attender',
    monthly: 2999,
    yearly: 29990,
    popular: true,
    points: [
      '1 owner + 5 salesperson logins',
      'Everything in Starter',
      'AI call attender with your own number',
      '200 AI call minutes per month',
      'Call transfer to salesperson',
      'Follow-up reminders',
      'Sales and quote reports'
    ]
  },
  {
    name: 'Pro',
    tag: 'For bigger and multi-branch showrooms',
    monthly: 6999,
    yearly: 69990,
    points: [
      '1 owner + 15 salesperson logins',
      'Everything in Growth',
      'Up to 3 branches',
      '500 AI call minutes per month',
      'Branch-wise reports',
      'Priority support (same day)',
      'Personal onboarding and training'
    ]
  }
]

const ADDONS = [
  ['Extra salesperson login', '499 / user / month', 'Growth: max 5 extra. Pro: max 10 extra.'],
  ['Extra AI call minutes', '12 / minute', 'Growth and Pro. Billed on actual use.'],
  ['Extra branch', '999 / branch / month', 'Pro plan.'],
  ['Extra calling number', '499 / number / month', 'Growth and Pro.'],
  ['Setup and data upload', '4,999 one-time', 'Free on yearly plans.'],
  ['Custom quote template', '1,499 one-time', 'Your own layout, terms and bank details.']
]

const TERMS = [
  'Prices are per showroom and exclusive of 18% GST. A GST invoice is issued for every payment.',
  'Monthly plans are paid in advance each month. Yearly plans are paid in advance for 12 months.',
  'Pay by UPI, bank transfer (NEFT / IMPS) or card.',
  'No lock-in on monthly plans. Cancel any time before your next billing date.',
  'Upgrade or downgrade any time. The change applies from the next billing cycle.',
  'Unused AI call minutes do not carry forward to the next month.',
  'When a call is transferred to a salesperson, minutes are counted on both call legs.',
  'Your quotes, customers and stock data belong to you and can be exported on request.'
]

const FAQ = [
  ['Do I need a separate number for each salesperson?', 'No. One TileQuote number serves your whole showroom and can take several calls at the same time. Repeat customers go to the salesperson who made their quote.'],
  ['What if I need more users later?', 'Add extra logins at \u20B9499 per user per month, or move to a higher plan.'],
  ['We have 20 salespeople. What will it cost?', 'Pro (15 salespeople) \u20B96,999 + 5 extra logins \u00D7 \u20B9499 = \u20B99,494 per month + GST.'],
  ['More than 25 salespeople or more than 3 branches?', 'Enterprise is \u20B911,999 per month for 25 salespeople, 700 AI call minutes, up to 5 branches and a dedicated account manager. Each salesperson above 25 is \u20B9299.']
]

const inr = n => n.toLocaleString('en-IN')

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <>
      <PageHero chip="Subscription plan" sub="Simple monthly plans for every showroom. Prices are per showroom, in Indian Rupees, GST extra.">
        Pick the plan that <span className="ph-y">fits your showroom</span>
      </PageHero>

      <section className="sec pr-sec">
        <div className="pr-toggle" role="group" aria-label="Billing">
          <button className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>Monthly</button>
          <button className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Yearly <small>2 months free</small></button>
        </div>

        <div className="pr-grid">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div className={'pr-card' + (p.popular ? ' pop' : '')}>
                {p.popular && <span className="pr-badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="pr-tag">{p.tag}</p>
                <div className="pr-price">
                  <b>&#8377;{inr(yearly ? p.yearly : p.monthly)}</b>
                  <span>{yearly ? '/ year' : '/ month'}</span>
                </div>
                <p className="pr-note">
                  {yearly
                    ? <>Instead of &#8377;{inr(p.monthly * 12)}. You save &#8377;{inr(p.monthly * 12 - p.yearly)}.</>
                    : <>Or &#8377;{inr(p.yearly)} per year (2 months free).</>}
                </p>
                <ul>{p.points.map(t => <li key={t}>{t}</li>)}</ul>
                <Link to="/contact" className={'btn ' + (p.popular ? '' : 'pr-ghost')}>Start 7-day free trial</Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="pr-ent">
            <div>
              <h3>Enterprise</h3>
              <p>For large showrooms and chains. &#8377;11,999 per month for 25 salespeople, 700 AI call minutes, up to 5 branches and a dedicated account manager. Only &#8377;299 per salesperson above 25.</p>
            </div>
            <Link to="/contact" className="btn pr-ghost">Talk to us</Link>
          </div>
        </Reveal>
        <p className="pr-gst">All prices are per showroom and exclude 18% GST.</p>
      </section>

      <section className="sec pr-sec">
        <Reveal>
          <h2>Add-ons</h2>
          <p className="sub">Add only what you need, any time.</p>
        </Reveal>
        <Reveal>
          <div className="pr-list">
            {ADDONS.map(([n, price, note]) => (
              <div key={n} className="pr-row">
                <b>{n}</b>
                <span className="pr-p">&#8377;{price}</span>
                <span className="pr-n">{note}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="sec pr-sec">
        <Reveal>
          <div className="pr-trial">
            <h2>Try free for 7 days</h2>
            <ul>
              <li>Full access to your chosen plan for 7 days. No card needed.</li>
              <li>Free live demo at your showroom or on video call.</li>
              <li>Pay only if you are happy. No charges during the trial.</li>
            </ul>
            <Link to="/contact" className="btn">Book a free demo</Link>
          </div>
        </Reveal>
      </section>

      <section className="sec pr-sec">
        <Reveal>
          <h2>Terms and payment</h2>
          <p className="sub">Clear and simple.</p>
        </Reveal>
        <Reveal>
          <ul className="pr-terms">{TERMS.map(t => <li key={t}>{t}</li>)}</ul>
        </Reveal>
      </section>

      <section className="sec pr-sec">
        <Reveal>
          <h2>Pricing questions</h2>
          <p className="sub">Quick answers.</p>
        </Reveal>
        <Reveal>
          <div className="pr-faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <Cta />
    </>
  )
}
