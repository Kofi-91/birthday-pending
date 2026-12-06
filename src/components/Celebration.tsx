import { useCallback, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { PartyPopper } from 'lucide-react'
import type { Theme } from '../types/birthday'

export function Celebration({ theme }: { theme: Theme }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const cannon = useRef<ReturnType<typeof confetti.create> | null>(null)
  const play = useCallback(() => {
    if (!canvas.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cannon.current ??= confetti.create(canvas.current, { resize: true })
    void cannon.current({ particleCount: 48, spread: 78, ticks: 130, origin: { y: .65 },
      disableForReducedMotion: true, colors: [theme.primary, theme.secondary, theme.accent] })
  }, [theme])
  useEffect(() => {
    const frame = requestAnimationFrame(play)
    return () => { cancelAnimationFrame(frame); cannon.current?.reset() }
  }, [play])
  return <div className="celebration"><canvas aria-hidden="true" ref={canvas}/>
    <button className="text-button" onClick={play}><PartyPopper size={16}/> Replay celebration</button></div>
}
