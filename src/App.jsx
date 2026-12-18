import { useState } from 'react';
import CyberBackground from './components/CyberBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import EducationSection from './components/EducationSection';
import InteractiveTerminal from './components/InteractiveTerminal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import LinkNoticeModal from './components/LinkNoticeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [linkNotice, setLinkNotice] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#07111F] text-[#EAF2F8]">
      <CyberBackground />
      <CustomCursor />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onLinkNotice={(notice) => setLinkNotice(notice)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <EducationSection />
        <InteractiveTerminal />
        <ContactSection onLinkNotice={(notice) => setLinkNotice(notice)} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <LinkNoticeModal notice={linkNotice} onClose={() => setLinkNotice(null)} />
    </div>
  );
}
