import { useState } from 'react'
import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const tiers = [
  {
    name: 'Free',
    monthly: 0,
    annual: 0,
    features: [
      '3 reports per month',
      'Filing Health Score',
      'Shareable score link',
    ],
    cta: 'Start Scanning',
    highlighted: false,
  },
  {
    name: 'Pro',
    monthly: 29,
    annual: 20,
    features: [
      'Unlimited reports',
      '20-company watchlist',
      'Weekly digest',
      'Filing diff engine',
      'Insider cluster detection',
      'Price impact correlation',
      'Filing Q&A (100/mo)',
      'PDF export',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Analyst',
    monthly: 99,
    annual: 69,
    features: [
      'Everything in Pro',
      '50-company watchlist',
      'Unlimited Q&A',
      'Earnings transcripts',
      'Creator toolkit',
      '3 seats',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Fund',
    monthly: 499,
    annual: 349,
    features: [
      'Everything in Analyst',
      'Unlimited watchlist',
      'API access',
      'Bulk export',
      '10 seats',
      'Custom alerts',
      'White-label reports',
      'Priority support',
    ],
    cta: 'Contact Us',
    highlighted: false,
  },
]

export default function Pricing({ embedded = false }: { embedded?: boolean }) {
  const [annual, setAnnual] = useState(false)
  const { ref, isInView } = useInViewAnimation(0.1)

  const Wrapper = embedded ? 'section' : 'div'

  return (
    <Wrapper id="pricing" className={embedded ? 'py-24 sm:py-32 px-6' : 'px-6 py-16'}>
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Simple, transparent pricing
          </h2>
          <p
            className="text-text-muted text-lg max-w-lg mx-auto mb-8"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Start free. Upgrade when you need more.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span
              className={`text-sm font-medium ${!annual ? 'text-text-white' : 'text-text-muted'}`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-14 h-7 border-none cursor-pointer"
              style={{
                borderRadius: '9999px',
                backgroundColor: annual ? '#E8A838' : '#2A2A2E',
                transition: 'background-color 250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
              }}
              aria-label={`Switch to ${annual ? 'monthly' : 'annual'} billing`}
            >
              <span
                className="absolute top-1 w-5 h-5 bg-white block"
                style={{
                  borderRadius: '9999px',
                  left: annual ? '32px' : '4px',
                  transition: 'left 250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
                }}
              />
            </button>
            <span
              className={`text-sm font-medium ${annual ? 'text-text-white' : 'text-text-muted'}`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Annual{' '}
              <span className="text-accent text-xs font-semibold">Save 30%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative p-7 border flex flex-col"
              style={{
                borderRadius: '12px',
                backgroundColor: tier.highlighted
                  ? 'rgba(232, 168, 56, 0.06)'
                  : '#141416',
                borderColor: tier.highlighted ? '#E8A838' : '#2A2A2E',
              }}
            >
              {tier.badge && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-4 py-1"
                  style={{
                    borderRadius: '9999px',
                    backgroundColor: '#E8A838',
                    color: '#0A0A0C',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {tier.badge}
                </span>
              )}

              <h3
                className="text-xl font-semibold text-text-white mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {tier.name}
              </h3>

              <div className="mb-6">
                <span
                  className="text-4xl font-bold text-text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  ${annual ? tier.annual : tier.monthly}
                </span>
                {tier.monthly > 0 && (
                  <span
                    className="text-text-muted text-sm ml-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    /mo
                  </span>
                )}
              </div>

              <ul className="list-none p-0 m-0 space-y-3 mb-8 flex-1">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-text-muted text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <Check size={16} className="text-accent mt-0.5 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-3 text-sm font-semibold border-none cursor-pointer"
                style={{
                  borderRadius: '8px',
                  backgroundColor: tier.highlighted ? '#E8A838' : '#2A2A2E',
                  color: tier.highlighted ? '#0A0A0C' : '#E8E8EC',
                  fontFamily: "'DM Sans', sans-serif",
                  transition:
                    'background-color 250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = tier.highlighted
                    ? '#D4962F'
                    : '#3A3A3E'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = tier.highlighted
                    ? '#E8A838'
                    : '#2A2A2E'
                }}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Wrapper>
  )
}
