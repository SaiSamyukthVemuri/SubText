import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'
import { Link } from 'react-router-dom'

export default function CTA() {
  const { ref, isInView } = useInViewAnimation(0.2)

  return (
    <section className="relative py-24 sm:py-32 px-6 overflow-hidden">
      {/* Amber gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(232, 168, 56, 0.08) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="max-w-3xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white mb-6 leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Stop reading 200-page filings.
          <br />
          Start reading between the lines.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-6"
        >
          <Link
            to="/scan"
            className="inline-block bg-accent hover:bg-accent-hover text-primary font-semibold text-lg px-8 py-4 no-underline transition-colors duration-200"
            style={{
              borderRadius: '12px',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Scan Your First Company Free
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-text-subtle text-sm"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          No credit card required. No signup for first scan.
        </motion.p>
      </div>
    </section>
  )
}
