import { useEffect, useRef, useState } from 'react'
import { CALLS } from '../../data/calls.js'
import './CallPlayer.css'

const pad = n => String(n + 1).padStart(2, '0')

export default function CallPlayer() {
  const [lang, setLang] = useState('en')
  const [idx, setIdx] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [err, setErr] = useState('')
  const audio = useRef(null)
  const timer = useRef(0)
  const call = CALLS[lang]

  const halt = () => {
    clearTimeout(timer.current)
    if (audio.current) audio.current.pause()
  }

  useEffect(() => () => halt(), [])

  const playLine = (l, i) => {
    clearTimeout(timer.current)
    const a = audio.current
    if (!a) return
    if (i >= CALLS[l].lines.length) {
      setIdx(-1)
      setPlaying(false)
      setFinished(true)
      return
    }
    setErr('')
    setFinished(false)
    a.src = '/audio/' + l + '/' + pad(i) + '.mp3'
    setIdx(i)
    setPlaying(true)
    a.play().catch(() => setPlaying(false))
  }

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (playing) {
      clearTimeout(timer.current)
      a.pause()
      setPlaying(false)
      return
    }
    if (idx >= 0 && !a.ended) {
      setPlaying(true)
      a.play().catch(() => setPlaying(false))
      return
    }
    playLine(lang, idx >= 0 ? idx + 1 : 0)
  }

  const switchLang = l => {
    if (l === lang) return
    halt()
    setIdx(-1)
    setPlaying(false)
    setFinished(false)
    setErr('')
    setLang(l)
  }

  const label = playing ? 'Pause' : idx >= 0 ? 'Resume' : finished ? 'Replay call' : 'Play call'

  return (
    <div className="cp">
      <div className="cp-top">
        <div className="cp-tabs" role="tablist">
          {Object.entries(CALLS).map(([k, c]) => (
            <button key={k} type="button" role="tab" aria-selected={k === lang} className={k === lang ? 'on' : ''} onClick={() => switchLang(k)}>
              {c.label}
            </button>
          ))}
        </div>
        <button type="button" className={'cp-play' + (playing ? ' on' : '')} onClick={toggle}>
          <span className="cp-ic" aria-hidden="true">{playing ? '\u275A\u275A' : '\u25B6'}</span> {label}
        </button>
      </div>

      <audio
        ref={audio}
        preload="none"
        onEnded={() => { timer.current = setTimeout(() => playLine(lang, idx + 1), 350) }}
        onError={() => { setPlaying(false); setErr('Audio file not found. Run: node scripts/make-audio.mjs') }}
      />

      <div className="cp-chat">
        {call.lines.map((l, i) => (
          <button
            key={lang + i}
            type="button"
            className={'cp-msg ' + l.who + (i === idx ? ' now' : '')}
            onClick={() => playLine(lang, i)}
            title="Play from here"
          >
            <small>{l.who === 'ai' ? 'AI Agent' : 'Caller'}</small>
            {l.text}
          </button>
        ))}
      </div>

      {err && <p className="cp-err">{err}</p>}
      <p className="cp-note">Sample call with AI voices. Tap any line to play from there. Your agent speaks in your showroom's own greeting and language.</p>
    </div>
  )
}