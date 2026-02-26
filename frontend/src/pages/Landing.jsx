import React, { useState } from 'react';
import { scrollTo } from '../utils/scrollTo';

import LandingBackground from '../components/landing/LandingBackground';
import LandingNav from '../components/landing/LandingNav';
import LandingHero from '../components/landing/LandingHero';
import BreatheSection from '../components/landing/BreatheSection';
import SpeakYourHeartSection from '../components/landing/SpeakYourHeartSection';
import NutritionSection from '../components/landing/NutritionSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import CalmTipsSection from '../components/landing/CalmTipsSection';
import QuoteCarousel from '../components/landing/QuoteCarousel';
import CalmVisualsSection from '../components/landing/CalmVisualsSection';
import LandingCta from '../components/landing/LandingCta';

function Landing() {
  const [ctaCelebration, setCtaCelebration] = useState(false);

  const handleCtaClick = () => {
    setCtaCelebration(true);
    scrollTo('hero');
    setTimeout(() => setCtaCelebration(false), 1500);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 font-sans antialiased overflow-x-hidden">
      <LandingBackground />

      <LandingNav onCtaClick={handleCtaClick} />

      <LandingHero ctaCelebration={ctaCelebration} />

      <BreatheSection />

      <SpeakYourHeartSection />

      <NutritionSection />

      <FeaturesSection />

      <CalmTipsSection />

      <QuoteCarousel />

      <CalmVisualsSection />

      <LandingCta />
    </div>
  );
}

export default Landing;
