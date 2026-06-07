'use client';

import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown, FileCode, FileText } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navigationItems = [
  { id: 'hero', name: 'About.tsx', icon: FileCode },
  { id: 'skills', name: 'Skills.java', icon: FileCode },
  { id: 'projects', name: 'Projects.yaml', icon: FileCode },
  { id: 'architecture', name: 'Architecture.md', icon: FileText },
  { id: 'experience', name: 'Experience.json', icon: FileCode },
  { id: 'contact', name: 'Contact.sh', icon: FileCode },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);

  return (
    <motion.div
      initial={{ width: 250 }}
      animate={{ width: isExpanded ? 250 : 48 }}
      className="h-screen bg-gradient-to-b from-[#252526] to-[#1e1e1e] border-r border-[#3e3e42] flex flex-col shadow-xl"
    >
      {/* Activity Bar */}
      <div className="w-12 bg-[#333333] border-r border-[#3e3e42] flex flex-col items-center py-4 gap-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-8 h-8 flex items-center justify-center hover:bg-[#2a2d2e] rounded"
          aria-label="Toggle sidebar"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M14.5 3H1.5L1 3.5v9l.5.5h13l.5-.5v-9l-.5-.5zM14 12H2V4h12v8z"/>
          </svg>
        </button>
      </div>

      {/* Explorer Panel */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 overflow-y-auto"
        >
          {/* Explorer Header */}
          <div className="px-3 py-2 text-xs font-semibold text-[#cccccc] uppercase tracking-wider flex items-center justify-between">
            <button
              onClick={() => setIsExplorerOpen(!isExplorerOpen)}
              className="flex items-center gap-1 hover:bg-[#2a2d2e] px-1 rounded w-full"
            >
              {isExplorerOpen ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
              <span>Portfolio</span>
            </button>
          </div>

          {/* Navigation Items */}
          {isExplorerOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              className="overflow-hidden"
            >
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => onSectionChange(item.id)}
                    whileHover={{ x: 4, backgroundColor: '#2a2d2e' }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full px-6 py-1.5 text-sm flex items-center gap-2 text-left relative overflow-hidden ${
                      isActive
                        ? 'bg-[#37373d] text-white'
                        : 'text-[#cccccc]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeItem"
                        className="absolute left-0 w-1 h-full bg-[#007acc]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <Icon size={14} className={isActive ? 'text-[#007acc]' : 'text-[#569cd6]'} />
                    <span className="font-mono">{item.name}</span>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
