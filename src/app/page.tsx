import HeroSlider from '@/components/home/HeroSlider'
import BrandStrip from '@/components/home/BrandStrip'
import NouveautesSection from '@/components/home/NouveautesSection'
import GammesSection from '@/components/home/GammesSection'
import ExpertiseSection from '@/components/home/ExpertiseSection'
import BestSellersSection from '@/components/home/BestSellersSection'
import SoinsSection from '@/components/home/SoinsSection'
import DiagnosticSection from '@/components/home/DiagnosticSection'
import NewsletterSection from '@/components/home/NewsletterSection'
import ReassuranceSection from '@/components/home/ReassuranceSection'


export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <BrandStrip />
      <NouveautesSection />
      <GammesSection />
      <ExpertiseSection />
      <BestSellersSection />
      <SoinsSection />
      <DiagnosticSection />
      <NewsletterSection />
      <ReassuranceSection />
       
    </>
  )
}