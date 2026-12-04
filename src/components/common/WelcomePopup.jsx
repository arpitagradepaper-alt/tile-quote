import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, animate } from 'framer-motion'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import './WelcomePopup.css'

const ONCE_PER_SESSION = true
const KEY = 'tq-welcome'
const DELAY = 700
const DUR = 5400

const FEATURES = [
  [
    <Icon name="call" />,
    'No missed calls',
    '24/7 AI call answering, even when your team is busy.'
  ],
  [
    <Icon name="doc" />,
    'Faster quotations',
    'Branded PDF quotations, ready to share on WhatsApp.'
  ],
  [
    <Icon name="chart" />,
    'Owner control',
    'Track leads, quotations and team performance in one place.'
  ]
]

function seen() {
  try { return sessionStorage.getItem(KEY) === '1' } catch (e) { return false }
}

function mark() {
  try { sessionStorage.setItem(KEY, '1') } catch (e) {}
}

function useCount(to, delay, dur, ease = 'easeOut') {
  const [n, setN] = useState(0)

  useEffect(() => {
    let c
    const t = setTimeout(() => {
      c = animate(0, to, {
        duration: dur,
        ease,
        onUpdate: v => setN(Math.round(v))
      })
    }, delay * 1000)

    return () => {
      clearTimeout(t)
      if (c) c.stop()
    }
  }, [])

  return n
}

const pop = d => ({
  initial: { opacity: 0, y: 14, scale: 0.92 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay: d, type: 'spring', stiffness: 260, damping: 20 }
})

function Wave() {
  return (
    <span className="wp-wave">
      {[0, 1, 2, 3, 4].map(k => (
        <motion.i
          key={k}
          animate={{ scaleY: [0.3, 1, 0.4, 0.9, 0.3] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: k * 0.12
          }}
        />
      ))}
    </span>
  )
}

function SceneCall() {
  const [ans, setAns] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAns(true), 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="wp-sc wp-sc-call">
      <motion.div className="wp-tag" {...pop(0)}>
        <Icon name="lunch" /> Lunch time &middot; 1:20 PM &middot; staff busy
      </motion.div>

      <div className={'wp-call' + (ans ? ' on' : '')}>
        <div className="wp-av">R</div>

        <div className="wp-ci">
          <b>Rakesh Gupta</b>
          <small>
            {ans ? 'AI Agent on call · 00:07' : 'Incoming call…'}
          </small>
        </div>

        {ans ? (
          <Wave />
        ) : (
          <span className="wp-ringwrap">
            <motion.span
              className="wp-ringp"
              animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
              transition={{ repeat: Infinity, duration: 0.9 }}
            />
            <i />
          </span>
        )}
      </div>

      <motion.div className="wp-b" {...pop(2)}>
        I need tiles for my 2 bedrooms.
      </motion.div>

      <motion.div className="wp-b ai" {...pop(2.9)}>
        <em>AI Agent</em>
        Sure! May I have your name and budget?
      </motion.div>

      <motion.div className="wp-ok" {...pop(3.8)}>
        &#10003;&#10003; Lead sent to Amit (salesman) on WhatsApp
      </motion.div>

      {/* Complete customer lead card */}
      <motion.div
        {...pop(4.5)}
        style={{
          marginTop: 12,
          padding: '13px 14px',
          borderRadius: 13,
          background: '#ffffff',
          border: '1px solid #dcece5',
          boxShadow: '0 5px 18px rgba(0,0,0,0.07)',
          color: '#183b30',
          fontSize: 12
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10
        }}>
          <b style={{ fontSize: 13 }}>New Customer Lead</b>
          <span style={{
            background: '#e4f7ec',
            color: '#16834d',
            padding: '4px 8px',
            borderRadius: 20,
            fontSize: 10,
            fontWeight: 700
          }}>
            NEW LEAD
          </span>
        </div>

        <div style={{ marginBottom: 9 }}>
          <small style={{ color: '#82918a' }}>Customer</small>
          <div style={{ fontWeight: 700, marginTop: 3 }}>
            Rakesh Gupta
          </div>
        </div>

        <div style={{ marginBottom: 9 }}>
          <small style={{ color: '#82918a' }}>Requirement</small>
          <div style={{ fontWeight: 600, marginTop: 3 }}>
            Bedroom floor tiles
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10
        }}>
          <div>
            <small style={{ color: '#82918a' }}>Area</small>
            <div style={{ fontWeight: 700, marginTop: 3 }}>
              450 sq ft
            </div>
          </div>

          <div>
            <small style={{ color: '#82918a' }}>Budget</small>
            <div style={{
              fontWeight: 800,
              color: '#16834d',
              marginTop: 3
            }}>
              ₹50,000
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function SceneQuote() {
  const sec = useCount(30, 0.2, 3, 'linear')
  const total = useCount(48620, 1.9, 1.5)

  return (
    <div className="wp-sc">
      <div className="wp-h">
        <b>New quotation</b>
        <span className="wp-timer">
          <Icon name="timer" /> 00:{String(sec).padStart(2, '0')}
        </span>
      </div>

      <motion.div className="wp-row" {...pop(0.4)}>
        <div>
          <b>Living room · 12 × 14 ft</b>
          <small>Marble White</small>
        </div>
        <em>12 boxes</em>
      </motion.div>

      <motion.div className="wp-row" {...pop(0.9)}>
        <div>
          <b>Bedroom · 10 × 11 ft</b>
          <small>Rustic Grey</small>
        </div>
        <em>8 boxes</em>
      </motion.div>

      <motion.div className="wp-tags" {...pop(1.5)}>
        <span>Discount 5%</span>
        <span>GST 18%</span>
      </motion.div>

      <motion.div className="wp-total" {...pop(1.8)}>
        <span>Quote total</span>
        <b>₹ {total.toLocaleString('en-IN')}</b>
      </motion.div>

      <motion.div className="wp-pdf" {...pop(3.2)}>
        <i>PDF</i>
        <div>
          <b>Quotation Q-0001.pdf</b>
          <small>Customer name · products · discount</small>
        </div>
      </motion.div>

      <motion.div
        className="wp-btn"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, scale: [1, 1, 0.95, 1] }}
        transition={{
          delay: 3.7,
          duration: 1.1,
          times: [0, 0.5, 0.75, 1]
        }}
      >
        Share on WhatsApp
        <motion.span
          className="wp-ripple"
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 6, opacity: 0 }}
          transition={{ delay: 4.3, duration: 0.8 }}
        />
      </motion.div>
    </div>
  )
}

function SceneOwner() {
  const a = useCount(24, 0.4, 1.4)
  const b = useCount(18, 0.5, 1.4)
  const c = useCount(7, 0.6, 1.4)

  const men = [
    ['Amit', 9, '100%'],
    ['Neha', 8, '88%'],
    ['Rahul', 7, '74%']
  ]

  return (
    <div className="wp-sc">
      <div className="wp-h">
        <b>Owner dashboard</b>
        <span className="wp-timer">Admin</span>
      </div>

      <div className="wp-kpis">
        {[['Leads today', a], ['Quotes sent', b], ['Orders won', c]].map(([t, v], k) => (
          <motion.div key={t} {...pop(0.2 + k * 0.15)}>
            <b>{v}</b>
            <small>{t}</small>
          </motion.div>
        ))}
      </div>

      <div className="wp-men">
        <small>Leads by salesman</small>
        {men.map(([n, v, w], k) => (
          <div key={n} className="wp-man">
            <span>{n}</span>
            <div className="wp-meter">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: w }}
                transition={{ delay: 1 + k * 0.2, duration: 0.9 }}
              />
            </div>
            <em>{v}</em>
          </div>
        ))}
      </div>

      <motion.div className="wp-feed" {...pop(2.6)}>
        <i><Icon name="call" /></i>
        <div>
          <b>New lead from AI call</b>
          <small>Assigned to Neha · just now</small>
        </div>
      </motion.div>

      <motion.div className="wp-feed" {...pop(3.4)}>
        <i><Icon name="doc" /></i>
        <div>
          <b>Quote sent on WhatsApp</b>
          <small>Sharma Residence · ₹48,620</small>
        </div>
      </motion.div>
    </div>
  )
}

const SCENES = [SceneCall, SceneQuote, SceneOwner]

export default function WelcomePopup() {
  const [open, setOpen] = useState(false)
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(true)

  const close = () => setOpen(false)

  useEffect(() => {
    if (ONCE_PER_SESSION && seen()) return

    const t = setTimeout(() => {
      setOpen(true)
      mark()
    }, DELAY)

    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return

    const k = e => {
      if (e.key === 'Escape') close()
    }

    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open || !play) return

    const t = setTimeout(() => {
      setI(v => (v + 1) % FEATURES.length)
    }, DUR)

    return () => clearTimeout(t)
  }, [open, play, i])

  const Scene = SCENES[i]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="wp-back"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="wp-wrap"
            role="dialog"
            aria-modal="true"
            aria-label="Meet the TileQuote AI Agent"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="wp-x"
              aria-label="Close"
              onClick={close}
            >
              &#10005;
            </button>

            <div className="wp-box">
              <span className="wp-handle" />

              <div className="wp-grid">
                <div className="wp-left">
                  <div className="wp-brand">
                    <Logo size={34} />
                    <span className="logo">
                      <b>Tile</b><span>Quote</span>
                    </span>
                  </div>

                  <motion.div
                    className="wp-live"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <i /> <b>AI Agent</b> · Live 24/7
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    Never Miss a Call. <span className="gt">Never Miss a Sale.</span>
                  </motion.h2>

                  <motion.p
                    className="wp-lead"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.6 }}
                  >
                    Let <b>AI Agent</b> answer your customer calls 24/7,
                    deliver leads on <b>WhatsApp</b> and create professional
                    quotations in <b>30 seconds</b>.
                  </motion.p>

                  <div className="wp-fts">
                    {FEATURES.map(([ic, t, desc], k) => (
                      <motion.button
                        key={t}
                        type="button"
                        className={'wp-ft' + (k === i ? ' on' : '')}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + k * 0.12 }}
                        onClick={() => {
                          setI(k)
                          setPlay(true)
                        }}
                      >
                        <i>{ic}</i>
                        <span style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 4,
                          textAlign: 'left',
                          minWidth: 0
                        }}>
                          <b>{t}</b>
                          <small style={{
                            fontSize: 11,
                            lineHeight: 1.45,
                            fontWeight: 400,
                            opacity: 0.8,
                            whiteSpace: 'normal'
                          }}>
                            {desc}
                          </small>
                        </span>

                        {k === i && play && (
                          <motion.span
                            key={'p' + i}
                            className="wp-prog"
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{
                              duration: DUR / 1000,
                              ease: 'linear'
                            }}
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>

                  <motion.div
                    className="wp-cta"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                  >
                    <Link
                      to="/contact"
                      className="btn"
                      onClick={close}
                    >
                      Book a free demo
                    </Link>

                    <button
                      type="button"
                      className="btn ghost"
                      onClick={close}
                    >
                      Maybe later
                    </button>
                  </motion.div>

                  {/* Free trial information */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 }}
                    style={{
                      margin: '12px 0 0',
                      textAlign: 'center',
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'inherit',
                      opacity: 0.85
                    }}
                  >
                    7-Day Free Trial · No commitment
                  </motion.p>
                </div>

                <div className="wp-right">
                  <motion.div
                    className="wp-chip"
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                      ease: 'easeInOut'
                    }}
                  >
                    <i /> <b>AI Agent</b> online
                  </motion.div>

                  <div className="wp-pwrap">
                    <div className="wp-scale">
                      <motion.div
                        className="wp-phone"
                        initial={{ opacity: 0, y: 40, rotate: 4 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{
                          delay: 0.5,
                          type: 'spring',
                          stiffness: 120,
                          damping: 16
                        }}
                      >
                        <div className="wp-notch" />

                        <div className="wp-screen">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -12 }}
                              transition={{ duration: 0.25 }}
                            >
                              <Scene />
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

