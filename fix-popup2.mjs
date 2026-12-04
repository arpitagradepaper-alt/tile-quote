import fs from 'node:fs'

const file = 'src/components/common/WelcomePopup.jsx'
let s = fs.readFileSync(file, 'utf8')

const pairs = [
  ['Let AI answer your customer calls', 'Let <b>AI Agent</b> answer your customer calls'],
  ['<i /> AI Agent &middot; Live 24/7', '<i /> <b>AI Agent</b> &middot; Live 24/7'],
  ['<i /> AI Agent online', '<i /> <b>AI Agent</b> online']
]

let n = 0
for (const [from, to] of pairs) {
  if (s.includes(from)) { s = s.replace(from, () => to); n++ }
  else console.log('SKIP (not found or already done):', from)
}
if (n) fs.writeFileSync(file, s)
console.log(`Done: ${n} of ${pairs.length} changed`)
