import React, { useState } from 'react';
import '../styles/tokens.css';
import '../styles/global.css';
import '../styles/sections.css';
import HeroSection from '../components/HeroSection';
import PartnershipSection from '../components/PartnershipSection';
import ProductsSection from '../components/ProductsSection';
import HowItWorksSection from '../components/HowItWorksSection';
import UseCasesSection from '../components/UseCasesSection';
import ImplementationSection from '../components/ImplementationSection';
import WhyKeenSection from '../components/WhyKeenSection';
import FinalCtaSection from '../components/FinalCtaSection';
import ProductModal from '../components/ProductModal';
import ConsultationModal from '../components/ConsultationModal';

/**
 * BrightcallLandingPage
 *
 * Landing page content for https://keenenter.com/brightcall-ai/.
 * Renders the 8 partnership sections and interactive modals without
 * global navbar/footer chrome so it integrates directly into KEEN's layout.
 */
export default function BrightcallLandingPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('');

  const handleOpenConsultation = (topic = '') => {
    setConsultationTopic(typeof topic === 'string' ? topic : '');
    setConsultationOpen(true);
  };

  return (
    <div className="keen-brightcall-page" id="top">
      <main>
        {/* Section 1 – Hero */}
        <HeroSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* Section 2 – Partnership Introduction */}
        <PartnershipSection />

        {/* Section 3 – Brightcall.ai Products */}
        <ProductsSection onSelectProduct={setSelectedProduct} />

        {/* Section 4 – How It Works */}
        <HowItWorksSection />

        {/* Section 5 – Business Use Cases */}
        <UseCasesSection
          onOpenConsultation={() => handleOpenConsultation('Industry Use Case Consultation')}
        />

        {/* Section 6 – KEEN Integration & Implementation Services */}
        <ImplementationSection />

        {/* Section 7 – Why Choose KEEN Enterprises? */}
        <WhyKeenSection />

        {/* Section 8 – Final CTA */}
        <FinalCtaSection onOpenConsultation={() => handleOpenConsultation()} />
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBookDemo={(productName) => handleOpenConsultation(productName)}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        initialTopic={consultationTopic}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  );
}
