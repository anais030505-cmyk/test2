import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EmpathySection from './components/EmpathySection';
import ProductIntroSection from './components/ProductIntroSection';
import FeaturesSection from './components/FeaturesSection';
import ReviewSection from './components/ReviewSection';
import UsageSection from './components/UsageSection';
import TrustSection from './components/TrustSection';
import PurchaseCTASection from './components/PurchaseCTASection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import FooterSection from './components/FooterSection';
import FadeInSection from './components/FadeInSection';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FadeInSection>
        <EmpathySection />
      </FadeInSection>
      <FadeInSection delay={100}>
        <ProductIntroSection />
      </FadeInSection>
      <FadeInSection delay={100}>
        <FeaturesSection />
      </FadeInSection>
      <FadeInSection>
        <ReviewSection />
      </FadeInSection>
      <FadeInSection delay={100}>
        <UsageSection />
      </FadeInSection>
      <FadeInSection>
        <TrustSection />
      </FadeInSection>
      <FadeInSection delay={100}>
        <PurchaseCTASection />
      </FadeInSection>
      <FadeInSection delay={100}>
        <FAQSection />
      </FadeInSection>
      <FadeInSection>
        <FinalCTASection />
      </FadeInSection>
      <FadeInSection>
        <FooterSection />
      </FadeInSection>
    </main>
  );
}