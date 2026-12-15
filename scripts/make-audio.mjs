// Generates natural Indian English + Hindi voices as mp3 files in public/audio
// Run:  node scripts/make-audio.mjs         (skips files that already exist)
//       node scripts/make-audio.mjs --force (regenerate everything)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import { CALLS, VOICES, GREETINGS_AUDIO } from '../src/data/calls.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'audio')
const force = process.argv.includes('--force')
const pad = n => String(n + 1).padStart(2, '0')

async function synth(voice, text, out) {
  if (!force && fs.existsSync(out) && fs.statSync(out).size > 1000) {
    console.log('  skip  ' + path.relative(root, out))
    return
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const tts = new MsEdgeTTS()
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)
      const { audioStream } = tts.toStream(text)
      await new Promise((resolve, reject) => {
        const ws = fs.createWriteStream(out)
        audioStream.on('error', reject)
        ws.on('error', reject)
        ws.on('finish', resolve)
        audioStream.pipe(ws)
      })
      console.log('  made  ' + path.relative(root, out) + '  (' + voice + ')')
      return
    } catch (e) {
      console.log('  retry ' + attempt + '/3 for ' + path.basename(out) + ': ' + (e && e.message ? e.message : e))
      await new Promise(r => setTimeout(r, 1500))
    }
  }
  throw new Error('Could not create ' + out + '. Check your internet connection and try again.')
}

for (const lang of Object.keys(CALLS)) {
  fs.mkdirSync(path.join(root, lang), { recursive: true })
  console.log('Call: ' + lang)
  const lines = CALLS[lang].lines
  for (let i = 0; i < lines.length; i++) {
    await synth(VOICES[lang][lines[i].who], lines[i].text, path.join(root, lang, pad(i) + '.mp3'))
  }
}

console.log('Greetings')
for (const g of GREETINGS_AUDIO) {
  await synth(VOICES[g.lang].ai, g.text, path.join(root, g.file))
}

console.log('\nDone. Audio files are in public/audio')