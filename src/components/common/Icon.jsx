import { AlarmClock, Bell, ChartColumn, CircleCheck, ClipboardList, Download, Eye, FilePen, FileSpreadsheet, FileText, Folder, FolderOpen, Lock, MessageCircle, Package, Pause, Phone, PhoneCall, Play, Puzzle, Settings, ShieldCheck, Smartphone, Target, Timer, TrendingDown, TrendingUp, Upload, Users, Utensils, Zap } from 'lucide-react'

const ICONS = {
  settings: Settings,
  done: CircleCheck,
  quote: FilePen,
  chat: MessageCircle,
  bell: Bell,
  phone: Phone,
  call: PhoneCall,
  doc: FileText,
  chart: ChartColumn,
  lunch: Utensils,
  timer: Timer,
  alarm: AlarmClock,
  target: Target,
  zap: Zap,
  lock: Lock,
  box: Package,
  puzzle: Puzzle,
  users: Users,
  folder: Folder,
  folderopen: FolderOpen,
  clipboard: ClipboardList,
  trendup: TrendingUp,
  trenddown: TrendingDown,
  download: Download,
  sheet: FileSpreadsheet,
  upload: Upload,
  eye: Eye,
  mobile: Smartphone,
  shield: ShieldCheck,
  pause: Pause,
  play: Play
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
