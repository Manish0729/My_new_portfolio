'use client';

import Navbar from './Navbar';
import HeroSection from './HeroSection';
import ExperienceTimeline from './ExperienceTimeline';
import ProjectsGrid from './ProjectsGrid';
import SkillsSection from './SkillsSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

export default function ClassicView() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#050505' }}>
      <Navbar />
      
      <main className="relative flex-grow">
        <HeroSection />
        <ExperienceTimeline />
        <div className="py-16">
          <ProjectsGrid />
        </div>
        <div className="py-16">
          <SkillsSection />
        </div>
        <div className="py-16">
          <ContactSection />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
