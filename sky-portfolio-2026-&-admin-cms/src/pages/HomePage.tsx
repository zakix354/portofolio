import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/public/Navbar.js';
import { HeroSection } from '../components/public/HeroSection.js';
import { AboutSection } from '../components/public/AboutSection.js';
import { SkillsSection } from '../components/public/SkillsSection.js';
import { ProjectsSection } from '../components/public/ProjectsSection.js';
import { BlogSection } from '../components/public/BlogSection.js';
import { CertificatesSection } from '../components/public/CertificatesSection.js';
import { TerminalSection } from '../components/public/TerminalSection.js';
import { ContactSection } from '../components/public/ContactSection.js';
import { AiChatWidget } from '../components/public/AiChatWidget.js';
import { Footer } from '../components/public/Footer.js';
import { ProfileInfo, Project, SkillCategory, Experience, Education } from '../types/portfolio.js';

interface HomePageProps {
  onNavigateAdmin: () => void;
  profile: ProfileInfo;
  projects: Project[];
  skills: SkillCategory[];
  experiences: Experience[];
  education: Education[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateAdmin,
  profile,
  projects,
  skills,
  experiences,
  education,
}) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Record Visitor hit
    fetch('/api/stats/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: '/' }),
    }).catch(() => {});

    // Active Section Observer
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'blog', 'certificates', 'terminal', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-sky-50 transition-colors">
      <Navbar activeSection={activeSection} onNavigateAdmin={onNavigateAdmin} />

      <main>
        <HeroSection profile={profile} />
        <AboutSection profile={profile} experiences={experiences} education={education} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <BlogSection />
        <CertificatesSection />
        <TerminalSection />
        <ContactSection profile={profile} />
      </main>

      <AiChatWidget />
      <Footer onNavigateAdmin={onNavigateAdmin} />
    </div>
  );
};
