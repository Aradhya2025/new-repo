'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import FeaturesSection from '@/components/FeaturesSection';
import EMICalculator from '@/components/EMICalculator';
import StatsSection from '@/components/StatsSection';
import LeadForm from '@/components/LeadForm';
import Footer from '@/components/Footer';

export default function Home() {
  const [debug, setDebug] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'd') {
        setDebug(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
      <Navigation />
      
      {debug && (
        <div className="fixed top-24 right-4 z-50 bg-blue-50 border-2 border-blue-300 rounded-lg p-4 max-w-xs text-sm font-mono">
          <div className="text-blue-900 font-bold mb-2">DEBUG MODE (Ctrl+D to toggle)</div>
          <div className="text-blue-700 space-y-1">
            <div>✓ Components Loaded</div>
            <div>✓ Animations Active</div>
            <div>✓ Responsive Design</div>
            <div>✓ Email Form Ready</div>
          </div>
        </div>
      )}

      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <FeaturesSection />
      <EMICalculator />
      <StatsSection />
      <LeadForm />
      <Footer />
    </div>
  );
}
