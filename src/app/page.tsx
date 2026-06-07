'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import TabBar from '@/components/TabBar';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ArchitectureSection from '@/components/sections/ArchitectureSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';

const tabs = [
  { id: 'hero', label: 'About.tsx' },
  { id: 'skills', label: 'Skills.java' },
  { id: 'projects', label: 'Projects.yaml' },
  { id: 'architecture', label: 'Architecture.md' },
  { id: 'experience', label: 'Experience.json' },
  { id: 'contact', label: 'Contact.sh' },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero');
  const [openTabs, setOpenTabs] = useState(tabs.slice(0, 1));

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    const tab = tabs.find((t) => t.id === sectionId);
    if (tab && !openTabs.find((t) => t.id === sectionId)) {
      setOpenTabs([...openTabs, tab]);
    }
  };

  const handleTabClose = (tabId: string) => {
    const newTabs = openTabs.filter((t) => t.id !== tabId);
    setOpenTabs(newTabs);
    if (activeSection === tabId && newTabs.length > 0) {
      setActiveSection(newTabs[newTabs.length - 1].id);
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'hero':
        return <HeroSection />;
      case 'skills':
        return <SkillsSection />;
      case 'projects':
        return <ProjectsSection />;
      case 'architecture':
        return <ArchitectureSection />;
      case 'experience':
        return <ExperienceSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <AboutSection />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TabBar
          tabs={openTabs}
          activeTab={activeSection}
          onTabChange={setActiveSection}
          onTabClose={handleTabClose}
        />
        
        <main className="flex-1 overflow-y-auto bg-[#1e1e1e]">
          {renderSection()}
        </main>

        {/* Status Bar */}
        <div className="h-6 bg-[#007acc] flex items-center px-4 text-xs text-white font-mono">
          <span>Portfolio v1.0.0</span>
          <span className="ml-auto">UTF-8</span>
          <span className="ml-4">TypeScript React</span>
          <span className="ml-4">Ln 1, Col 1</span>
        </div>
      </div>
    </div>
  );
}
