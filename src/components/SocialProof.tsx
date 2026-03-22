import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'FinTwit Analyst',
    quote:
      "Subtext caught a going concern flag in a company I was bullish on. Saved me from a 40% drawdown. This is now part of my daily workflow.",
  },
  {
    name: 'Sarah Mitchell',
    role: 'Independent RIA',
    quote:
      "My clients expect me to catch everything in the filings. Subtext makes that humanly possible. The insider cluster detection alone is worth the subscription.",
  },
  {
    name: 'David Park',
    role: 'Retail Investor',
    quote:
      "I used to spend weekends reading 10-Ks. Now I get the signal in 30 seconds. The Filing Health Score is the first thing I check before any trade.",
  },
]

const badges = [
  'Data sourced from SEC EDGAR',
  'Powered by XBRL',
  'SOC 2 (planned)',
]

function AnimatedCounter({ target, isInView }: { target: number; isInView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const duration = 2000
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, target])

  return <>{count.toLocaleString()}</>
}

export default function SocialProof() {
  const { ref, isInView } = useInViewAnimation(0.1)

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
            Trusted by investors who read the fine print
          </h2>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="bg-surface border border-surface-border p-7"
              style={{ borderRadius: '12px' }}
            >
              <p
                className="text-text-main text-sm leading-relaxed mb-6"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center text-accent font-semibold text-sm"
                  style={{
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(232, 168, 56, 0.15)',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p
                    className="text-text-white text-sm font-medium m-0"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-text-subtle text-xs m-0"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-center mb-12"
        >
          <p
            className="text-5xl sm:text-6xl font-bold text-accent mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <AnimatedCounter target={12847} isInView={isInView} />
          </p>
          <p
            className="text-text-muted text-lg"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            companies scanned
          </p>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {badges.map((badge) => (
            <span
              key={badge}
              className="text-text-subtle text-sm border border-surface-border px-4 py-2"
              style={{
                borderRadius: '8px',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
