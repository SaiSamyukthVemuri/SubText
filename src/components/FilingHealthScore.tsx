import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const scoreComponents = [
  { label: 'Risk Language Density', weight: 25, value: 68 },
  { label: 'Insider Activity', weight: 20, value: 31 },
  { label: 'Financial Trajectory', weight: 25, value: 52 },
  { label: 'Disclosure Quality', weight: 15, value: 45 },
  { label: 'Language Drift', weight: 15, value: 38 },
]

const forensicFlags = [
  'Auditor Change Detected',
  '3 Insiders Sold $4.2M in 10 Days',
  'New Going Concern Language',
  'Risk Factor Added: Regulatory Scrutiny',
]

function ScoreGauge({ score, isInView }: { score: number; isInView: boolean }) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1500
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.round(eased * score)
      setAnimatedScore(start)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, score])

  const radius = 80
  const stroke = 10
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (animatedScore / 100) * circumference

  const getColor = (s: number) => {
    if (s <= 40) return '#E84838'
    if (s <= 60) return '#E8A838'
    return '#34C759'
  }

  return (
    <div className="relative w-52 h-52 mx-auto lg:mx-0">
      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#2A2A2E"
          strokeWidth={stroke}
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={getColor(animatedScore)}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.05s linear, stroke 0.3s ease',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-5xl font-bold"
          style={{
            color: getColor(animatedScore),
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {animatedScore}
        </span>
        <span
          className="text-text-subtle text-sm mt-1"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Filing Health
        </span>
      </div>
    </div>
  )
}

export default function FilingHealthScore() {
  const { ref, isInView } = useInViewAnimation(0.15)

  return (
    <section className="py-24 sm:py-32 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            The Filing Health Score
          </h2>
          <p
            className="text-text-muted text-lg max-w-lg mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Not a summary. A forensic signal.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="bg-surface border border-surface-border p-8 sm:p-10"
          style={{
            borderRadius: '12px',
            borderLeft: '3px solid #E8A838',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Gauge */}
            <ScoreGauge score={42} isInView={isInView} />

            {/* Breakdown bars */}
            <div className="space-y-5">
              {scoreComponents.map((comp, i) => (
                <motion.div
                  key={comp.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + i * 0.08,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <div className="flex justify-between mb-1.5">
                    <span
                      className="text-text-main text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {comp.label}
                    </span>
                    <span
                      className="text-text-subtle text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {comp.weight}% weight
                    </span>
                  </div>
                  <div
                    className="h-2 bg-surface-border overflow-hidden"
                    style={{ borderRadius: '4px' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${comp.value}%` } : {}}
                      transition={{
                        duration: 0.8,
                        delay: 0.5 + i * 0.1,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      className="h-full"
                      style={{
                        borderRadius: '4px',
                        backgroundColor:
                          comp.value > 50
                            ? '#E8A838'
                            : comp.value > 35
                            ? '#E8A838'
                            : '#E84838',
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Forensic flags */}
          <div className="mt-10 pt-8 border-t border-surface-border">
            <p
              className="text-text-subtle text-sm mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Forensic Flags Detected
            </p>
            <div className="flex flex-wrap gap-3">
              {forensicFlags.map((flag, i) => (
                <motion.span
                  key={flag}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.3,
                    delay: 0.8 + i * 0.08,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="bg-danger-muted text-danger text-sm px-4 py-2 font-medium"
                  style={{
                    borderRadius: '9999px',
                    fontFamily: "'DM Sans', sans-serif",
                    color: '#E84838',
                    backgroundColor: 'rgba(232, 72, 56, 0.15)',
                  }}
                >
                  {flag}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
