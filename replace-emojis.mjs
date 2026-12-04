import fs from 'node:fs'
import path from 'node:path'

const DRY = process.argv.includes('--dry')
const SRC = path.resolve('src')
const ICON_FILE = path.join(SRC, 'components', 'common', 'Icon.jsx')

const EMOJI = {
  '1F4DD': ['quote',    'FilePen'],
  '1F4AC': ['chat',     'MessageCircle'],
  '1F514': ['bell',     'Bell'],
  '260E':  ['phone',    'Phone'],
  '2705':  ['done',     'CircleCheck'],
  '1F4DE': ['call',     'PhoneCall'],
  '1F4C4': ['doc',      'FileText'],
  '1F4CA': ['chart',    'ChartColumn'],
  '1F37D': ['lunch',    'Utensils'],
  '23F1':  ['timer',    'Timer'],
  '23F0':  ['alarm',    'AlarmClock'],
  '1F3AF': ['target',   'Target'],
  '26A1':  ['zap',      'Zap'],
  '1F512': ['lock',     'Lock'],
  '1F4E6': ['box',      'Package'],
  '1F9E9': ['puzzle',   'Puzzle'],
  '1F465': ['users',    'Users'],
  '1F4C1': ['folder',   'Folder'],
  '1F4C2': ['folderopen','FolderOpen'],
  '1F4CB': ['clipboard','ClipboardList'],
  '1F4C8': ['trendup',  'TrendingUp'],
  '1F4C9': ['trenddown','TrendingDown'],
  '1F4E5': ['download', 'Download'],
  '1F4D1': ['sheet',    'FileSpreadsheet'],
  '2B06':  ['upload',   'Upload'],
  '2699':  ['settings', 'Settings'],
  '1F441': ['eye',      'Eye'],
  '1F4F1': ['mobile',   'Smartphone'],
  '1F6E1': ['shield',   'ShieldCheck'],
  '23F8':  ['pause',    'Pause'],
  '25B6':  ['play',     'Play']
}

const used = new Map()
for (const [name, comp] of Object.values(EMOJI)) used.set(name, comp)
const comps = [...new Set([...used.values()])].sort()
const iconSrc = `import { ${comps.join(', ')} } from 'lucide-react'

const ICONS = {
${[...used].map(([n, c]) => `  ${n}: ${c}`).join(',\n')}
}

export default function Icon({ name, size = '1em', strokeWidth = 2, className = '', style, ...rest }) {
  const C = ICONS[name]
  if (!C) return null
  return (
    <C
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={('ic-svg ' + className).trim()}
      style={{ display: 'inline-block', verticalAlign: '-0.15em', flex: 'none', ...style }}
      {...rest}
    />
  )
}
`

const VS16 = '(?:\\\\uFE0F|\\uFE0F|&#65039;|&#xFE0F;)?'
function forms(hex) {
  const cp = parseInt(hex, 16)
  const f = [
    `\\\\u\\{0*${hex}\\}`,
    `&#${cp};`,
    `&#x0*${hex};`,
    String.fromCodePoint(cp).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  ]
  if (cp <= 0xffff) f.push(`\\\\u${hex.padStart(4, '0')}`)
  return `(?:${f.join('|')})${VS16}`
}

const rules = Object.entries(EMOJI).map(([hex, [name]]) => ({
  name,
  quoted: new RegExp(`(['"\`])${forms(hex)}\\1`, 'gi'),
  bare: new RegExp(forms(hex), 'gi')
}))

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name)
    if (f.isDirectory()) walk(p, out)
    else if (f.name.endsWith('.jsx') && p !== ICON_FILE) out.push(p)
  }
  return out
}

let total = 0
const changedFiles = []

for (const file of walk(SRC)) {
  let s = fs.readFileSync(file, 'utf8')
  const before = s
  let count = 0
  for (const r of rules) s = s.replace(r.quoted, () => { count++; return `<Icon name="${r.name}" />` })
  for (const r of rules) s = s.replace(r.bare, () => { count++; return `<Icon name="${r.name}" />` })
  if (s === before) continue

  if (!/import Icon from /.test(s)) {
    let rel = path.relative(path.dirname(file), ICON_FILE).split(path.sep).join('/')
    if (!rel.startsWith('.')) rel = './' + rel
    const lines = s.split('\n')
    let last = -1
    lines.forEach((l, i) => { if (/^import .+ from .+$/.test(l)) last = i })
    lines.splice(last + 1, 0, `import Icon from '${rel}'`)
    s = lines.join('\n')
  }

  total += count
  changedFiles.push(`${String(count).padStart(3)}  ${path.relative(process.cwd(), file)}`)
  if (!DRY) fs.writeFileSync(file, s)
}

if (!DRY) fs.writeFileSync(ICON_FILE, iconSrc)

console.log(changedFiles.join('\n'))
console.log(`\n${DRY ? '[DRY RUN] would replace' : 'Replaced'} ${total} emojis in ${changedFiles.length} files.`)
