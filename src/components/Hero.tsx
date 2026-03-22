import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { motion } from 'framer-motion'

function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const gridSize = 60
      const cols = Math.ceil(w / gridSize) + 1
      const rows = Math.ceil(h / gridSize) + 1

      // Draw grid lines
      ctx.strokeStyle = 'rgba(232, 168, 56, 0.03)'
      ctx.lineWidth = 1
      for (let i = 0; i < cols; i++) {
        const x = i * gridSize
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let j = 0; j < rows; j++) {
        const y = j * gridSize
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Animated dots at intersections
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize
          const y = j * gridSize
          const dist = Math.sqrt((x - w / 2) ** 2 + (y - h / 2) ** 2)
          const pulse = Math.sin(time * 0.8 - dist * 0.005) * 0.5 + 0.5
          const alpha = pulse * 0.12 * Math.max(0, 1 - dist / (w * 0.6))

          if (alpha > 0.01) {
            ctx.beginPath()
            ctx.arc(x, y, 1.5, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(232, 168, 56, ${alpha})`
            ctx.fill()
          }
        }
      }

      // Center glow
      const gradient = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, w * 0.4)
      gradient.addColorStop(0, 'rgba(232, 168, 56, 0.06)')
      gradient.addColorStop(1, 'rgba(232, 168, 56, 0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)

      time += 0.016
      animId = requestAnimationFrame(draw)
    }

    // Respect reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!mq.matches) {
      draw()
    } else {
      time = 1
      draw()
      cancelAnimationFrame(animId!)
    }

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

export default function Hero() {
  const [ticker, setTicker] = useState('')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <GridCanvas />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-white mb-6 tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Read between the lines.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-text-muted text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          AI-powered SEC filing intelligence. Know what companies aren't saying.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative max-w-xl mx-auto mb-8"
        >
          <div className="relative">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-text-subtle"
              size={22}
            />
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              placeholder="Enter any ticker or company name..."
              className="w-full bg-surface border-2 border-surface-border text-text-white text-lg py-4 pl-14 pr-6 outline-none transition-all duration-250 placeholder:text-text-subtle"
              style={{
                borderRadius: '16px',
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#E8A838'
                e.target.style.boxShadow = '0 0 24px rgba(232, 168, 56, 0.15)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = ''
                e.target.style.boxShadow = ''
              }}
              aria-label="Search for a company ticker or name"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-text-subtle text-sm"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Trusted by <span className="text-accent font-semibold">2,400+</span> investors
        </motion.p>
      </div>
    </section>
  )
}
