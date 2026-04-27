import React from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import PlatformFlow from '../components/PlatformFlow';
import Features from '../components/Features';
import Recognition from '../components/Recognition';
import AboutUs from '../components/AboutUs';
import TrainingOptions from '../components/TrainingOptions';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Home = () => {
  useScrollAnimation();

  return (
    <div className="home-page">
      <Hero />
      <HowItWorks />
      <PlatformFlow />
      <Features />
      <Recognition />
      <AboutUs />
      <TrainingOptions />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;
