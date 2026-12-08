import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';
import { PortfolioHeader } from '@/components/portfolio/PortfolioHeader';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { scrollToSection } from '@/lib/utils';

interface HomeProps {
  isAuthenticated?: boolean;
}

export function Home({ isAuthenticated = false }: HomeProps) {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.slice(1);
    const frameId = window.requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#070B14] text-slate-100">
      <PortfolioHeader isAuthenticated={isAuthenticated} />

      <main className="flex-1">
        <HeroSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <PortfolioFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
