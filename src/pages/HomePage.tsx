import { useCallback, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import ProjectsSection from '../sections/ProjectsSection';
import AboutSection from '../sections/AboutSection';
import JourneySection from '../sections/JourneySection';
import ExpertiseSection from '../sections/ExpertiseSection';
import AchievementsSection from '../sections/AchievementsSection';
import CertificationsSection from '../sections/CertificationsSection';
import BeyondCodeSection from '../sections/BeyondCodeSection';
import ContactSection from '../sections/ContactSection';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useLenisGsap } from '../hooks/useLenisGsap';
import { useActiveSection } from '../hooks/useActiveSection';

export default function HomePage() {
  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useLenisGsap(reducedMotion);
  const location = useLocation();

  const sectionIds = useMemo(
    () => [
      'home',
      'projects',
      'about',
      'journey',
      'expertise',
      'achievements',
      'certifications',
      'beyond',
      'contact',
    ],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const handleNavigateSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [lenisRef, reducedMotion]
  );

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => handleNavigateSection(id), 80);
    }
  }, [location.hash, handleNavigateSection]);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-[#0D0C0E] text-[#F3EDE2]"
    >
      <HeroSection
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        reducedMotion={reducedMotion}
      />
      <ProjectsSection reducedMotion={reducedMotion} />
      <AboutSection />
      <JourneySection reducedMotion={reducedMotion} />
      <ExpertiseSection reducedMotion={reducedMotion} />
      <AchievementsSection reducedMotion={reducedMotion} />
      <CertificationsSection />
      <BeyondCodeSection />
      <ContactSection reducedMotion={reducedMotion} />
    </motion.div>
  );
}
