import { Search, Brain, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const steps = [
  {
    icon: Search,
    title: 'Enter Any Ticker',
    description:
      'Type a company name or ticker symbol. No signup needed for your first scan.',
  },
  {
    icon: Brain,
    title: 'AI Reads the Filings',
    description:
      'Subtext pulls 10-Ks, 10-Qs, 8-Ks, and Form 4s from EDGAR and runs forensic analysis.',
  },
  {
    icon: ShieldCheck,
    title: 'Get the Full Picture',
    description:
      'Filing Health Score, insider activity, risk flags, language changes, and price impact — all in one report.',
  },
]

export default function HowItWorks() {
  const { ref, isInView } = useInViewAnimation(0.15)

  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-6">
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
            How It Works
          </h2>
          <p
            className="text-text-muted text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Three steps to smarter investment research.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-12 left-[16.6%] right-[16.6%] h-px bg-surface-border" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="text-center relative"
            >
              <div
                className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-accent-muted relative z-10"
                style={{ borderRadius: '16px' }}
              >
                <step.icon className="text-accent" size={32} strokeWidth={1.5} />
              </div>
              <h3
                className="text-xl font-semibold text-text-white mb-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {step.title}
              </h3>
              <p
                className="text-text-muted text-base leading-relaxed max-w-xs mx-auto"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
