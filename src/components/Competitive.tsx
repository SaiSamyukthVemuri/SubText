import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const competitors = [
  {
    name: 'ChatGPT / Claude',
    description:
      'Paste 200 pages of 10-K text. Get a plausible-sounding summary. Hope the numbers are real.',
    tag: 'Hallucination Risk',
    tagColor: '#E84838',
    tagBg: 'rgba(232, 72, 56, 0.15)',
    highlighted: false,
  },
  {
    name: 'Bloomberg / AlphaSense',
    description:
      "$10,000–$50,000/year. Enterprise sales process. Built for hedge funds, not you.",
    tag: '$$$',
    tagColor: '#E8A838',
    tagBg: 'rgba(232, 168, 56, 0.15)',
    highlighted: false,
  },
  {
    name: 'Subtext',
    description:
      'Forensic AI analysis grounded in XBRL data. Quantitative figures from structured APIs, not AI extraction. $29/mo.',
    tag: 'Your Edge',
    tagColor: '#0A0A0C',
    tagBg: '#E8A838',
    highlighted: true,
  },
]

export default function Competitive() {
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
            Why not just use ChatGPT?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {competitors.map((comp, i) => (
            <motion.div
              key={comp.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="p-7 border"
              style={{
                borderRadius: '12px',
                backgroundColor: comp.highlighted ? 'rgba(232, 168, 56, 0.08)' : '#141416',
                borderColor: comp.highlighted ? '#E8A838' : '#2A2A2E',
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-lg font-semibold"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: comp.highlighted ? '#E8A838' : '#E8E8EC',
                  }}
                >
                  {comp.name}
                </h3>
                <span
                  className="text-xs font-semibold px-3 py-1"
                  style={{
                    borderRadius: '9999px',
                    color: comp.tagColor,
                    backgroundColor: comp.tagBg,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {comp.tag}
                </span>
              </div>
              <p
                className="text-text-muted text-sm leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {comp.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-text-muted text-base max-w-2xl mx-auto"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Financial figures from audited XBRL data. AI for qualitative analysis.
          Zero hallucinated numbers.
        </motion.p>
      </div>
    </section>
  )
}
