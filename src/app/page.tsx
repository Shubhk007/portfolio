'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu } from 'lucide-react';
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const activeTabLabel = tabs.find((t) => t.id === activeSection)?.label ?? 'Portfolio';

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsSidebarOpen(false);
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
    <div className="relative min-h-screen overflow-hidden bg-[var(--vscode-bg)]">
      <div className="app-frame relative z-10 flex h-screen overflow-hidden">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar: overlay on mobile, static on desktop */}
      <div
        className={`
          fixed md:relative z-50 md:z-auto h-full
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <Sidebar
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Title Bar - Desktop only */}
        <div className="hidden h-9 items-center border-b border-[var(--vscode-border)] bg-[var(--vscode-activity)] px-4 md:flex shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/90 hover:bg-yellow-500 transition-colors cursor-pointer" />
            <div className="h-3 w-3 rounded-full bg-green-500/90 hover:bg-green-500 transition-colors cursor-pointer" />
          </div>
          <div className="mx-auto flex items-center gap-2 text-[13px] text-[var(--vscode-text-muted)]">
            <span className="font-medium text-[var(--vscode-text)]">Shubham Khare</span>
            <span>—</span>
            <span>{activeTabLabel}</span>
            <span>—</span>
            <span>Visual Studio Code</span>
          </div>
        </div>

        {/* Mobile top bar */}
        <div className="flex h-11 items-center gap-3 border-b border-[var(--vscode-border)] bg-[var(--vscode-tabs)] px-3 shrink-0 md:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-md border border-[var(--vscode-border)] bg-[var(--vscode-hover)] p-1.5 text-gray-300 transition-colors hover:text-white"
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <span className="mono-ui block truncate text-xs text-gray-200">{activeTabLabel}</span>
          </div>
          <div className="mono-ui flex items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-300">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live</span>
          </div>
        </div>

        <TabBar
          tabs={openTabs}
          activeTab={activeSection}
          onTabChange={setActiveSection}
          onTabClose={handleTabClose}
        />
        
        <main className="relative flex-1 overflow-y-auto editor-group">
          {renderSection()}
        </main>

        {/* Status Bar */}
        <div className="status-bar flex h-[22px] shrink-0 items-center px-3 text-[var(--vscode-text-muted)]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-sm bg-[#007acc]"></span>
              <span>main</span>
            </span>
            <span>TypeScript React</span>
            <span>UTF-8</span>
            <span>LF</span>
          </div>
          <span className="ml-auto">Ln 1, Col 1</span>
          <span className="ml-4 flex items-center gap-1.5">
            <span className="text-emerald-400">●</span>
            <span>Dev Server</span>
          </span>
        </div>
      </div>
    </div>
    </div>
  );
}
