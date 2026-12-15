import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import './AiTranscript.css'

const LINES = [
  ['ai', 'Thank you for calling Sharma Tiles. How can I help you?'],
  ['caller', 'I need tiles for my living room, around 450 square feet.'],
  ['ai', 'Happy to help. Do you prefer marble, wood look or stone finish?'],
  ['caller', 'White marble, please.'],
  ['ai', 'Got it. May I have your name so our team can send the quote?'],
  ['caller', "I'm Sharma. Please send it on this number."],
  ['ai', 'Done. Your quote will reach you on WhatsApp shortly.']
]

export default function AiTranscript() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-80px' })
  const [n, setN] = useState(0)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!seen) return
    setN(0)
    const t = setInterval(() => setN(v => Math.min(v + 1, LINES.length + 1)), 1300)
    return () => clearInterval(t)
  }, [seen, run])

  const done = n > LINES.length

  return (
    <div className="ait" ref={ref}>
      <div className="ait-top">
        <span className="ait-live"><i /> AI Agent on call</span>
        <button type="button" className="ait-replay" onClick={() => setRun(r => r + 1)}>
          Replay call
        </button>
      </div>

      <div className="ait-chat">
        {LINES.slice(0, n).map(([who, text], i) => (
          <p key={run + '-' + i} className={'ait-msg ' + who}>
            <small>{who === 'ai' ? 'AI Agent' : 'Caller'}</small>
            {text}
          </p>
        ))}
      </div>

      {done && (
        <div className="ait-lead">
          <b>New lead sent on WhatsApp</b>
          <span>Sharma &middot; Living room &middot; 450 sq ft &middot; White marble</span>
        </div>
      )}

      <p className="ait-note">
        Prefer a person to pick up first? The call can ring your team and use the AI only when nobody is free. Try it below.
      </p>
    </div>
  )
}
