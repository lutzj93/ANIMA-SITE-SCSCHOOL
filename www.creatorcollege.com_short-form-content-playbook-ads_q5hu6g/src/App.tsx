import React, { useState } from 'react';
import { EmailSignupModal } from './components/EmailSignupModal';
import { PaymentModal } from './components/PaymentModal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { PlaybookSection } from './components/PlaybookSection';
import { CourseStepsSection } from './components/CourseStepsSection';
import { BonusResourcesSection } from './components/BonusResourcesSection';
import { StudyProgramSection } from './components/StudyProgramSection';
import { CreatorCollegeSection } from './components/CreatorCollegeSection';
import { CommunitySection } from './components/CommunitySection';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';

function App() {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  return (
    <div className="text-zinc-800 text-sm not-italic normal-nums font-normal accent-auto bg-zinc-100 box-border block tracking-[normal] leading-5 list-outside list-disc min-h-full text-start indent-[0px] normal-case visible border-separate font-arial">
      <div className="box-border">
        <EmailSignupModal 
          isOpen={isEmailModalOpen} 
          onClose={() => setIsEmailModalOpen(false)} 
        />
        <PaymentModal 
          isOpen={isPaymentModalOpen} 
          onClose={() => setIsPaymentModalOpen(false)} 
        />
        
        <Header />
        <HeroSection />
        <div className="box-border mt-16 md:mt-20">
          <ProblemSection />
        </div>
        <PlaybookSection />
        <CourseStepsSection />
        <BonusResourcesSection />
        <StudyProgramSection />
        <CreatorCollegeSection />
        <CommunitySection />
        <PricingSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
