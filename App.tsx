import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AdmissionBanner from './components/AdmissionBanner';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import FounderSection from './components/FounderSection';
import TestimonialsSection from './components/TestimonialsSection';
import TeamSection from './components/TeamSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <AdmissionBanner />
        <AboutSection />
        <ServicesSection />
        <FounderSection />
        <TestimonialsSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;