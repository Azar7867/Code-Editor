import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { StatsSection } from '../components/home/StatsSection';
import { FeatureCards } from '../components/home/FeatureCards';
import { HowItWorks } from '../components/home/HowItWorks';
import { CTASection } from '../components/home/CTASection';

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <StatsSection />
        <FeatureCards />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
