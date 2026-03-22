import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import FilingHealthScore from '../components/FilingHealthScore'
import FeatureGrid from '../components/FeatureGrid'
import Competitive from '../components/Competitive'
import Pricing from '../components/Pricing'
import SocialProof from '../components/SocialProof'
import CTA from '../components/CTA'

export default function Landing() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FilingHealthScore />
      <FeatureGrid />
      <Competitive />
      <Pricing embedded />
      <SocialProof />
      <CTA />
    </>
  )
}
