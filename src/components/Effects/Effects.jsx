import { useEffect, useRef } from 'react'
import './Effects.css'

export default function Effects() {
  const bar = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    // Scroll progress bar
    let ticking = false
    const updateBar = () => {
      ticking = false
      if (!bar.current) return
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      bar.current.style.transform = 'scaleX(' + Math.min(Math.max(p, 0), 1) + ')'
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateBar) }
    }
    updateBar()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    // Mouse glow (only on devices with a real mouse)
    let cleanupGlow = () => {}
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (mq.matches && glow.current) {
      let tx = -500, ty = -500, cx = -500, cy = -500, raf = 0
      const loop = () => {
        cx += (tx - cx) * 0.15
        cy += (ty - cy) * 0.15
        if (glow.current) glow.current.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'
        if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) raf = requestAnimationFrame(loop)
        else raf = 0
      }
      const move = e => {
        tx = e.clientX - 210
        ty = e.clientY - 210
        if (!raf) raf = requestAnimationFrame(loop)
      }
      window.addEventListener('mousemove', move, { passive: true })
      cleanupGlow = () => {
        window.removeEventListener('mousemove', move)
        cancelAnimationFrame(raf)
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cleanupGlow()
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" ref={bar} style={{ transform: 'scaleX(0)' }} />
      <div className="glow" ref={glow} style={{ transform: 'translate3d(-500px,-500px,0)', willChange: 'transform' }} />
    </>
  )
}
