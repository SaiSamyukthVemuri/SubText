import { Bell, GitCompareArrows, TrendingDown, Users, MessageSquare, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const features = [
  {
    icon: Bell,
    title: 'Smart Alerts + Weekly Digest',
    description:
      'Your watchlist, monitored 24/7. Every Sunday: what changed, who sold, and the one thing you need to see.',
  },
  {
    icon: GitCompareArrows,
    title: 'Filing Diff Engine',
    description:
      "Not just what changed. What it means. AI-enhanced side-by-side filing comparison.",
  },
  {
    icon: TrendingDown,
    title: 'Price Impact Correlation',
    description:
      "Nobody else does this. See exactly how filing events moved the stock price.",
  },
  {
    icon: Users,
    title: 'Insider Cluster Detection',
    description:
      '4 executives sold $12M in 10 days? Subtext spots the pattern.',
  },
  {
    icon: MessageSquare,
    title: 'Filing Q&A',
    description:
      'Ask plain English questions about any filing. Get sourced answers with citations.',
  },
  {
    icon: Share2,
    title: 'Creator Toolkit',
    description:
      'Branded score cards, tweet thread drafts, comparison infographics. Content in seconds.',
  },
]

export default function FeatureGrid() {
  const { ref, isInView } = useInViewAnimation(0.1)

  return (
    <section id="features" className="py-24 sm:py-32 px-6">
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
            Everything you need to see clearly
          </h2>
          <p
            className="text-text-muted text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Six tools that turn filings into actionable intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="bg-surface border border-surface-border p-7 group cursor-default"
              style={{
                borderRadius: '12px',
                transition: 'transform 250ms cubic-bezier(0.25, 0.1, 0.25, 1), box-shadow 250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center mb-5"
                style={{
                  borderRadius: '12px',
                  backgroundColor: 'rgba(232, 168, 56, 0.15)',
                }}
              >
                <feat.icon className="text-accent" size={22} strokeWidth={1.5} />
              </div>
              <h3
                className="text-lg font-semibold text-text-white mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {feat.title}
              </h3>
              <p
                className="text-text-muted text-sm leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
