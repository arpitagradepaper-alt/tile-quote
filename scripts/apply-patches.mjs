// Adds the real-voice call player to the site. Safe to run once; it makes backups (*.before-voice).
import fs from 'node:fs'

const read = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
const save = (f, text) => {
  if (!fs.existsSync(f + '.before-voice')) fs.copyFileSync(f, f + '.before-voice')
  fs.writeFileSync(f, text)
  console.log('updated ' + f)
}
const fail = msg => { console.error('\nSTOPPED: ' + msg + '\nNothing else was changed after this point.'); process.exit(1) }

// 1) AI demo page: new "Listen" section above the sample call
{
  const f = 'src/pages/AiDemo/AiDemo.jsx'
  let t = read(f)
  if (!t.includes('CallPlayer')) {
    t = t.replace("import AiTranscript from '../Home/AiTranscript.jsx'", "import AiTranscript from '../Home/AiTranscript.jsx'\nimport CallPlayer from '../../components/common/CallPlayer.jsx'")
    const marker = '      <section className="sec aid">\n        <Reveal>\n          <span className="eyebrow">SAMPLE CALL</span>'
    if (!t.includes(marker)) fail('Could not find the SAMPLE CALL section in AiDemo.jsx')
    const block =
      '      <section className="sec aid" id="hear-call">\n' +
      '        <Reveal>\n' +
      '          <span className="eyebrow">HEAR IT</span>\n' +
      '          <h2>Listen to a call, <span className="gt">in English or Hindi</span></h2>\n' +
      '          <p className="sub">Press play to hear a sample enquiry, line by line.</p>\n' +
      '        </Reveal>\n' +
      '        <CallPlayer />\n' +
      '      </section>\n\n'
    t = t.replace(marker, block + marker)
    save(f, t)
  } else console.log('AiDemo.jsx already done')
}

// 2) Home hero: button next to "Watch AI Agent in action"
{
  const f = 'src/pages/Home/Home.jsx'
  let t = read(f)
  if (!t.includes('Hear a sample call')) {
    const re = /(Watch AI Agent in action\s*<\/button>)/
    if (!re.test(t)) fail('Could not find the "Watch AI Agent in action" button in Home.jsx')
    t = t.replace(re, '$1\n\n              <Link to="/ai-demo#hear-call" className="btn ghost play">\n                <span className="pulse"><Icon name="play" /></span> Hear a sample call\n              </Link>')
    save(f, t)
  } else console.log('Home.jsx already done')
}

// 3) MissedCall: replace browser robot voice with the recorded mp3 greetings
{
  const f = 'src/pages/Home/MissedCall.jsx'
  let t = read(f)
  if (t.includes('speechSynthesis')) {
    const cut = (text, startMark, endMark, replacement) => {
      const a = text.indexOf(startMark)
      const b = text.indexOf(endMark)
      if (a === -1 || b === -1 || b < a) fail('MissedCall.jsx looks different from what I expected (' + startMark.slice(0, 30) + ')')
      return text.slice(0, a) + replacement + text.slice(b)
    }

    t = cut(t, 'const GREETINGS = [', 'const BENEFITS = [',
`const GREETINGS = [
  ['Hindi', 'Namaste! Sharma Tiles mein aapka swagat hai. Hamari team se baat karne ke liye 1 dabayein.', '/audio/greeting-hi.mp3'],
  ['English', 'Welcome to Sharma Tiles. Press 1 to speak to our team.', '/audio/greeting-en.mp3']
]

`)

    t = cut(t, 'function stopGreeting() {', 'export default function MissedCall() {',
`let greetAudio = null

function stopGreeting() {
  if (greetAudio) {
    greetAudio.onpause = null
    greetAudio.onended = null
    greetAudio.pause()
    greetAudio = null
  }
}

`)

    t = cut(t, "  useEffect(() => {\n    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.getVoices()", '  const path = SCENARIOS.find',
`  useEffect(() => () => stopGreeting(), [])

  const playGreeting = i => {
    stopGreeting()
    setSpeaking(false)
    setVoiceNote('')
    const a = new Audio(GREETINGS[i][2])
    greetAudio = a
    a.onplay = () => setSpeaking(true)
    a.onpause = () => setSpeaking(false)
    a.onended = () => setSpeaking(false)
    a.onerror = () => {
      setSpeaking(false)
      setVoiceNote('Audio could not be loaded.')
    }
    a.play().catch(() => setSpeaking(false))
  }

`)
    save(f, t)
  } else console.log('MissedCall.jsx already done')
}

console.log('\nAll patches applied.')