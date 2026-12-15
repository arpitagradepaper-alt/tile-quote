import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, animate } from 'framer-motion'
import Icon from './Icon.jsx'
import { CALLS } from '../../data/calls.js'
import './DemoModal.css'

const DUR = 6500
const LINES = CALLS.en.lines
const pad = n => String(n + 1).padStart(2, '0')
const STEPS = [
  ['Customer calls', 'On your own number, any hour'],
  ['AI answers', 'Greets and collects the details'],
  ['Lead on WhatsApp', 'The owner gets it instantly'],
  ['Quote sent', 'PDF shared, follow-ups set']
]

function useCount(to, delay, dur) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let c
    const t = setTimeout(() => {
      c = animate(0, to, { duration: dur, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) })
    }, delay * 1000)
    return () => { clearTimeout(t); if (c) c.stop() }
  }, [])
  return n
}

function SceneCall() {
  const [on, setOn] = useState(false)
  const secs = useCount(6, 2.4, 3.6)
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 2200)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="dm-sc">
      <div className="dm-h"><b>Incoming call</b><em>Your number</em></div>
      <motion.div className="dm-call" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <span className="dm-call-av">RS</span>
        <div className="dm-call-tx"><b>Rahul Sharma</b><small>+91 98XXX XXXXX</small></div>
        <motion.span
          className="dm-call-ic"
          animate={on ? { rotate: 0 } : { rotate: [0, -18, 18, -12, 12, 0] }}
          transition={on ? {} : { repeat: Infinity, duration: 0.9 }}
        >
          <Icon name="call" />
        </motion.span>
      </motion.div>
      <div className="dm-call-st">
        <span>{on ? 'AI Agent answered' : 'Ringing\u2026'}</span>
        <b>{on ? '00:0' + secs : '00:00'}</b>
      </div>
      {on && (
        <div className="dm-wave">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => (
            <motion.i key={k} animate={{ height: [6, 22, 10, 26, 8] }} transition={{ repeat: Infinity, duration: 1.1, delay: k * 0.08 }} />
          ))}
        </div>
      )}
      {on && (
        <motion.div className="dm-ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          The AI Agent is on the call. No enquiry missed.
        </motion.div>
      )}
    </div>
  )
}

// Step 2: plays the real call audio, one line at a time, and shows each line as it is spoken.
function SceneAnswer({ play, muted, onProgress, onDone }) {
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  const audio = useRef(null)
  const timer = useRef(0)
  const playRef = useRef(play)
  const mutedRef = useRef(muted)
  const cbRef = useRef({ onProgress, onDone })
  const chat = useRef(null)
  playRef.current = play
  mutedRef.current = muted
  cbRef.current = { onProgress, onDone }

  useEffect(() => {
    const a = new Audio()
    a.muted = mutedRef.current
    audio.current = a
    let dead = false

    const next = i => {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => start(i + 1), 350)
    }

    const fallback = i => {
      // audio could not play: keep the text moving so the demo still works
      clearTimeout(timer.current)
      timer.current = setTimeout(() => start(i + 1), 2600)
    }

    const start = i => {
      if (dead) return
      if (i >= LINES.length) {
        setDone(true)
        timer.current = setTimeout(() => cbRef.current.onDone(), 2200)
        return
      }
      setN(i + 1)
      cbRef.current.onProgress(i + 1)
      a.onended = () => next(i)
      a.onerror = () => fallback(i)
      a.src = '/audio/en/' + pad(i) + '.mp3'
      if (playRef.current) a.play().catch(() => fallback(i))
    }

    start(0)
    return () => {
      dead = true
      clearTimeout(timer.current)
      a.onended = null
      a.onerror = null
      a.pause()
      a.removeAttribute('src')
    }
  }, [])

  useEffect(() => {
    const a = audio.current
    if (!a) return
    a.muted = muted
  }, [muted])

  useEffect(() => {
    const a = audio.current
    if (!a || !a.src) return
    if (play) { if (!a.ended) a.play().catch(() => {}) } else a.pause()
  }, [play])

  useEffect(() => {
    if (chat.current) chat.current.scrollTop = chat.current.scrollHeight
  }, [n])

  const pop = { initial: { opacity: 0, y: 14, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 } }
  return (
    <div className="dm-sc">
      <div className="dm-h"><b>AI Agent on call</b><em>Live</em></div>
      <div className="dm-chat dm-tall dm-scroll" ref={chat}>
        {LINES.slice(0, n).map((l, i) => (
          <motion.div key={i} className={'dm-b' + (l.who === 'ai' ? '' : ' me')} {...pop}>
            {l.who === 'ai' && <small className="dm-who">AI Agent</small>}
            {l.text}
          </motion.div>
        ))}
      </div>
      {done && (
        <motion.div className="dm-ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          &#10003; Details collected: name, need, area and tile
        </motion.div>
      )}
    </div>
  )
}

function SceneLead() {
  const [sent, setSent] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setSent(true), 2800)
    return () => clearTimeout(t)
  }, [])
  const rows = [
    ['Rahul Sharma', 'Customer', 'New lead', 0.3],
    ['Living room', 'Requirement', '450 sq ft', 0.9],
    ['White marble', 'Preferred tile', 'Marble', 1.5]
  ]
  return (
    <div className="dm-sc">
      <div className="dm-h"><b>New lead from AI call</b><em>WhatsApp</em></div>
      {rows.map(([a, b, c, d]) => (
        <motion.div key={a} className="dm-row" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: d }}>
          <div><b>{a}</b><small>{b}</small></div><em>{c}</em>
        </motion.div>
      ))}
      {sent && (
        <motion.div className="dm-ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          &#10003;&#10003; Lead sent to the owner on WhatsApp
        </motion.div>
      )}
    </div>
  )
}

function SceneQuote() {
  const [sent, setSent] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setSent(true), 2900)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="dm-sc">
      <div className="dm-h"><b>Rahul Sharma</b><em>WhatsApp</em></div>
      <div className="dm-chat">
        <motion.div className="dm-b" initial={{ opacity: 0, y: 16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.3 }}>
          Hello Mr. Sharma, thank you for calling. Your tile quotation is ready.
        </motion.div>
        <motion.div className="dm-b pdf" initial={{ opacity: 0, y: 16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1.1 }}>
          <i>PDF</i>
          <div><b>Quotation Q-0001</b><small>Total &#8377; 48,620 &middot; 20 boxes</small></div>
        </motion.div>
      </div>
      <motion.div className="dm-btn" initial={{ opacity: 0 }} animate={{ opacity: 1, scale: [1, 1, 0.94, 1] }} transition={{ delay: 1.8, duration: 1.2, times: [0, 0.5, 0.7, 1] }}>
        Share on WhatsApp
        <motion.span className="dm-ripple" initial={{ scale: 0, opacity: 0.6 }} animate={{ scale: 5, opacity: 0 }} transition={{ delay: 2.6, duration: 0.8 }} />
      </motion.div>
      {sent && (
        <motion.div className="dm-ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          &#10003;&#10003; Sent &middot; follow-ups set for Day 2, 5 and 10
        </motion.div>
      )}
    </div>
  )
}

const SCENES = [SceneCall, SceneAnswer, SceneLead, SceneQuote]

function SoundIcon({ off }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      {off ? <path d="m22 9-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
    </svg>
  )
}

export default function DemoModal({ open, onClose }) {
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(true)
  const [muted, setMuted] = useState(false)
  const [lineN, setLineN] = useState(0)

  useEffect(() => { if (open) { setI(0); setPlay(true); setLineN(0) } }, [open])

  useEffect(() => {
    if (!open) return
    const k = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open])

  // Step 2 (index 1) moves on by itself when the call audio ends; the other steps use the timer.
  useEffect(() => {
    if (!open || !play || i === 1) return
    const t = setTimeout(() => setI(v => (v + 1) % STEPS.length), DUR)
    return () => clearTimeout(t)
  }, [open, play, i])

  const goStep = k => { setLineN(0); setI(k); setPlay(true) }
  const Scene = SCENES[i]

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="dm-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="dm-box"
            role="dialog" aria-modal="true" aria-label="Tile Quote AI Agent demo"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="dm-top">
              <b>Tile Quote &middot; AI Agent demo</b>
              <div className="dm-ctl">
                <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(m => !m)}><SoundIcon off={muted} /></button>
                <button type="button" aria-label={play ? 'Pause' : 'Play'} onClick={() => setPlay(p => !p)}>{play ? <Icon name="pause" /> : <Icon name="play" />}</button>
                <button type="button" aria-label="Close" onClick={onClose}>&#10005;</button>
              </div>
            </div>
            <div className="dm-main">
              <div className="dm-steps">
                {STEPS.map(([t, d], k) => (
                  <button key={t} type="button" className={'dm-step' + (k === i ? ' on' : '')} onClick={() => goStep(k)}>
                    <i>{k + 1}</i>
                    <span><b>{t}</b><small>{d}</small></span>
                    {k === i && play && k !== 1 && (
                      <motion.span key={'p' + i} className="dm-prog" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: DUR / 1000, ease: 'linear' }} />
                    )}
                    {k === i && k === 1 && (
                      <motion.span key="p1" className="dm-prog" initial={{ width: 0 }} animate={{ width: (lineN / LINES.length) * 100 + '%' }} transition={{ duration: 0.6 }} />
                    )}
                  </button>
                ))}
              </div>
              <div className="dm-screen">
                <div className="dm-win">
                  <div className="dm-bar"><span /><span /><span /><em>tilequote.app</em></div>
                  <AnimatePresence mode="wait">
                    <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                      <Scene
                        play={play}
                        muted={muted}
                        onProgress={setLineN}
                        onDone={() => setI(v => (v === 1 ? 2 : v))}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}