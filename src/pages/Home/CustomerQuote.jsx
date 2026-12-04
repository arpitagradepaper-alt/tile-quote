import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import './CustomerQuote.css'

const RUPEE = '\u20B9'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path fill="currentColor" d="M16 3a13 13 0 0 0-11 19.9L3.3 29l6.3-1.7A13 13 0 1 0 16 3Zm0 23.1a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.3-.5A10.1 10.1 0 1 1 16 26.1Zm5.5-7.5c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2l-1 1.1c-.2.2-.3.2-.6.1a8.4 8.4 0 0 1-2.5-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1-1.1 2.5s1.1 2.9 1.3 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4Z" />
    </svg>
  )
}

function Svg({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

const CheckIcon = () => <Svg><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
const CrossIcon = () => <Svg><path d="M6 6l12 12M18 6L6 18" /></Svg>
const SendIcon = () => <Svg><path d="M3 11.5L21 3l-8.5 18-2-7.5L3 11.5z" /></Svg>
const DoneIcon = () => <Svg><path d="M2.5 12.5l4.5 4.5L15 8M10 14l3 3L21.5 8" /></Svg>
const EyeIcon = () => <Svg><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Svg>
const BookIcon = () => <Svg><path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4V4zM9 9h6M9 13h6" /></Svg>
const PaperIcon = () => <Svg><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" /></Svg>
const BellIcon = () => <Svg><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4" /></Svg>

function Tick({ kind }) {
  const color = kind === 'blue' ? '#53bdeb' : '#8696a0'
  return (
    <svg className="cq-tick" viewBox="0 0 18 12" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 6.5l3.5 3.5L11 2" />
      {kind !== 'single' && <path d="M7.2 9.9l.6.6L14.5 2" />}
    </svg>
  )
}

const painChat = [
  { from: 'them', text: 'Did you send the quote? I cannot find it.', time: '03:10 PM' },
  { from: 'them', text: 'The photo is blurry. Please send it again.', time: '03:12 PM' },
  { from: 'me', text: 'Give me a minute, let me check...', time: '03:40 PM' },
  { from: 'them', text: 'What was the rate for the 800x800 tile?', time: 'Next day' }
]

const statuses = [
  { label: 'Sent', time: '12:41 PM', icon: <SendIcon /> },
  { label: 'Delivered', time: '12:41 PM', icon: <DoneIcon /> },
  { label: 'Opened', time: '12:43 PM', icon: <EyeIcon /> },
  { label: 'Read', time: '12:45 PM', icon: <BookIcon /> }
]

const paperRows = [
  ['Vitrified 800x800, Ivory Gloss', '420 sq ft', '21,000'],
  ['Wall tile 300x600, Matt', '180 sq ft', '6,840'],
  ['Adhesive and grout', '12 bags', '5,760']
]

function Paper() {
  return (
    <div className="cq-paper">
      <div className="cq-paper-head">
        <div><b>Sharma Tiles</b><small>Tiles and Marble</small></div>
        <div className="r"><b>QUOTATION</b><small>#TQ-1042 - 04 Dec 2026</small></div>
      </div>
      <div className="cq-paper-cust">
        <small>Prepared for</small>
        <b>Rahul Sharma</b>
      </div>
      <div className="cq-prow cq-phead"><span>Item</span><span>Qty</span><span>Amount</span></div>
      {paperRows.map(r => (
        <div className="cq-prow" key={r[0]}>
          <span>{r[0]}</span><span>{r[1]}</span><span>{RUPEE} {r[2]}</span>
        </div>
      ))}
      <div className="cq-paper-sum">
        <div><span>Subtotal</span><span>{RUPEE} 33,600</span></div>
        <div><span>GST 18%</span><span>{RUPEE} 6,048</span></div>
        <div className="cq-ptotal"><span>Total</span><span>{RUPEE} 39,648</span></div>
      </div>
    </div>
  )
}

function BeforeLayer({ active }) {
  return (
    <div className={`cq-layer cq-before ${active ? 'on' : ''}`} id="cq-pane-before" role="tabpanel" aria-labelledby="cq-tab-before" aria-hidden={!active}>

      <div className="cq-col">
        <div className="cq-scrap">
          <b className="cq-hand-title">Quote for Rahul</b>
          <p>800x800 ivory 420 sqft x 50 = 21000</p>
          <p>wall tile 180 sqft x 38 = 6840</p>
          <p>adhesive ?? approx 5000</p>
          <p className="cq-hand-total"><s>38k</s> total ~ 40k</p>
          <span className="cq-stain" />
        </div>

        <div className="cq-photo-msg">
          <div className="cq-photo"><i /><i /><i /></div>
          <div className="cq-photo-info"><b>IMG_2041.jpg</b><small>Photo of paper quote</small></div>
          <span className="cq-pm-time">03:09 PM <Tick kind="single" /></span>
        </div>
      </div>

      <div className="cq-col sec">
        <div className="cq-chatbox">
          {painChat.map(m => (
            <div className={`cq-msg ${m.from}`} key={m.text}>
              <p>{m.text}</p>
              <small>{m.time}</small>
            </div>
          ))}
        </div>
        <div className="cq-pains">
          <span><CrossIcon /> Blurry photos</span>
          <span><CrossIcon /> No read status</span>
          <span><CrossIcon /> Follow-ups forgotten</span>
        </div>
      </div>
    </div>
  )
}

function AfterLayer({ active }) {
  return (
    <div className={`cq-layer cq-after ${active ? 'on' : ''}`} id="cq-pane-after" role="tabpanel" aria-labelledby="cq-tab-after" aria-hidden={!active}>

      <div className="cq-col sec">
        <div className="cq-chatbox">
          <div className="cq-msg me">
            <div className="cq-pdf">
              <div className="cq-pdf-thumb"><i /><i /><i /><i /><b /></div>
              <div className="cq-pdf-meta">
                <span>PDF</span>
                <div><b>Quotation-TQ-1042.pdf</b><small>1 page - 182 KB</small></div>
              </div>
            </div>
            <p>Hi Rahul, your tile quotation is ready. Please check the attached PDF.</p>
            <small>12:41 PM <Tick kind="blue" /></small>
          </div>
          <div className="cq-msg them">
            <p>Thanks! The rate looks good. Please confirm the order.</p>
            <small>12:52 PM</small>
          </div>
        </div>
        <div className="cq-pains good">
          <span><CheckIcon /> Clean PDF</span>
          <span><CheckIcon /> Read status</span>
          <span><CheckIcon /> Quick reply</span>
        </div>
      </div>

      <div className="cq-col">
        <Paper />
        <div className="cq-status">
          {statuses.map(s => (
            <div key={s.label}>
              <span>{s.icon}</span>
              <b>{s.label}</b>
              <small>{s.time}</small>
            </div>
          ))}
        </div>
        <div className="cq-reminder"><BellIcon /> Follow-up reminder set for tomorrow, 11 AM</div>
      </div>
    </div>
  )
}

const benefits = [
  { icon: <SendIcon />, title: 'Sent in one tap', text: 'Share a clean PDF quotation on WhatsApp in seconds.' },
  { icon: <EyeIcon />, title: 'Know when it is read', text: 'See delivered, opened and read, so you never guess.' },
  { icon: <BellIcon />, title: 'Follow up on time', text: 'Reminders bring you back while interest is high.' }
]

const captions = {
  before: 'The old way: handwritten notes, blurry photos and no idea who has seen them.',
  after: 'The Tile Quote way: a clean PDF, live read receipts and a reminder to follow up.'
}

export default function CustomerQuote() {
  const sectionRef = useRef(null)
  const touched = useRef(false)
  const played = useRef(false)
  const beforeBtn = useRef(null)
  const afterBtn = useRef(null)
  const inView = useInView(sectionRef, { margin: '-20% 0px -20% 0px' })
  const [mode, setMode] = useState('before')

  const choose = next => {
    touched.current = true
    setMode(next)
  }

  const onKey = e => {
    let next = null
    if (e.key === 'ArrowLeft' || e.key === 'Home') next = 'before'
    if (e.key === 'ArrowRight' || e.key === 'End') next = 'after'
    if (!next) return
    e.preventDefault()
    choose(next)
    ;(next === 'before' ? beforeBtn : afterBtn).current?.focus()
  }

  // play the story once: start on "Paper quote", glide to "Tile Quote"
  useEffect(() => {
    if (!inView || played.current || touched.current) return
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(() => {
      played.current = true
      if (!touched.current) setMode('after')
    }, reduce ? 1200 : 2600)
    return () => clearTimeout(id)
  }, [inView])

  return (
    <section className="cq-section" ref={sectionRef}>
      <div className="cq-head">
        <span className="cq-eyebrow"><WhatsAppIcon /> WHATSAPP QUOTATION SHARING</span>
        <h2>From your showroom <span className="gt">to their phone.</span></h2>
        <p>
          Stop sending blurry photos of paper quotes. Share a clean PDF on WhatsApp
          and see exactly when your customer opens and reads it.
        </p>
      </div>

      <div className="cq-switch-wrap">
        <div className="cq-switch" data-mode={mode} role="tablist" aria-label="Compare paper quote with Tile Quote" onKeyDown={onKey}>
          <span className="cq-thumb" aria-hidden="true" />
          <button
            ref={beforeBtn}
            id="cq-tab-before"
            type="button"
            role="tab"
            className="cq-opt"
            aria-selected={mode === 'before'}
            aria-controls="cq-pane-before"
            tabIndex={mode === 'before' ? 0 : -1}
            onClick={() => choose('before')}
          >
            <PaperIcon /> Paper quote
          </button>
          <button
            ref={afterBtn}
            id="cq-tab-after"
            type="button"
            role="tab"
            className="cq-opt"
            aria-selected={mode === 'after'}
            aria-controls="cq-pane-after"
            tabIndex={mode === 'after' ? 0 : -1}
            onClick={() => choose('after')}
          >
            <WhatsAppIcon /> Tile Quote
          </button>
        </div>
        <p className="cq-caption" key={mode} aria-live="polite">{captions[mode]}</p>
      </div>

      <div className={`cq-box ${mode}`}>
        <BeforeLayer active={mode === 'before'} />
        <AfterLayer active={mode === 'after'} />
      </div>

      <div className="cq-benefits">
        {benefits.map(b => (
          <div className="cq-benefit" key={b.title}>
            <span>{b.icon}</span>
            <div><b>{b.title}</b><small>{b.text}</small></div>
          </div>
        ))}
      </div>
    </section>
  )
}
