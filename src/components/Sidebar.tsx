'use client';

import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown, FileCode, FileText, X } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onClose?: () => void;
}

const navigationItems = [
  { id: 'hero', name: 'About.tsx', icon: FileCode },
  { id: 'skills', name: 'Skills.java', icon: FileCode },
  { id: 'projects', name: 'Projects.yaml', icon: FileCode },
  { id: 'architecture', name: 'Architecture.md', icon: FileText },
  { id: 'experience', name: 'Experience.json', icon: FileCode },
  { id: 'contact', name: 'Contact.sh', icon: FileCode },
];

export default function Sidebar({ activeSection, onSectionChange, onClose }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);

  return (
    <div className="flex h-full">
      {/* Activity Bar */}
      <div className="activity-bar flex w-12 shrink-0 flex-col items-center gap-2 py-2">
        {/* Mobile close button */}
        {onClose && (
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[var(--vscode-hover)] hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        )}
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-[var(--vscode-accent)] transition-colors hover:bg-[var(--vscode-hover)]"
          aria-label="Explorer"
        >
          <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
            <path d="M14.5 2H7.71l-.85-.85L6.51 1h-5l-.5.5v11l.5.5H7v-1H1.99V6h4.49l.35-.15.86-.86H14v1.5l-.001 4.5H13v1h1.5l.5-.5v-9l-.5-.5z"/>
          </svg>
        </button>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[var(--vscode-hover)] hover:text-[var(--vscode-text)]"
          aria-label="Search"
        >
          <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
            <path d="M15.7 13.3l-3.81-3.83A5.93 5.93 0 0 0 13 6c0-3.31-2.69-6-6-6S1 2.69 1 6s2.69 6 6 6c1.3 0 2.48-.41 3.47-1.11l3.83 3.81c.19.2.45.3.7.3.25 0 .52-.09.7-.3a.996.996 0 0 0 0-1.41v.01zM7 10.7c-2.59 0-4.7-2.11-4.7-4.7 0-2.59 2.11-4.7 4.7-4.7 2.59 0 4.7 2.11 4.7 4.7 0 2.59-2.11 4.7-4.7 4.7z"/>
          </svg>
        </button>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[var(--vscode-hover)] hover:text-[var(--vscode-text)]"
          aria-label="Source Control"
        >
          <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
            <path d="M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-1.5.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/>
            <path d="M13.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM12 4.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/>
            <path d="M12 5.5c-.55 0-1-.45-1-1 0-.28.11-.53.29-.71C10.72 3.3 10 2.72 10 2c0-1.1.9-2 2-2s2 .9 2 2c0 .72-.72 1.3-1.29 1.79.18.18.29.43.29.71 0 .55-.45 1-1 1z"/>
          </svg>
        </button>
      </div>

      {/* Sidebar Panel */}
      {isExpanded && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 250, opacity: 1 }}
          className="vscode-sidebar flex flex-col overflow-hidden"
        >
          {/* Explorer Header */}
          <div className="flex h-9 shrink-0 items-center justify-between border-b border-[var(--vscode-border)] px-3">
            <button
              onClick={() => setIsExplorerOpen(!isExplorerOpen)}
              className="mono-ui flex flex-1 items-center gap-1 text-[11px] uppercase tracking-wider text-[var(--vscode-text)] hover:text-white"
            >
              {isExplorerOpen ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
              <span>Explorer</span>
            </button>
          </div>

          {/* File Tree */}
          <div className="flex-1 overflow-y-auto px-2 py-2">
            <div className="mono-ui space-y-0.5">
              <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--vscode-text-muted)]">
                <ChevronDown size={12} />
                <span>PORTFOLIO</span>
              </div>

              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => onSectionChange(item.id)}
                    whileTap={{ scale: 0.98 }}
                    className={`flex w-full items-center gap-2 rounded-[4px] px-2 py-1 text-[13px] transition-colors ${
                      isActive
                        ? 'bg-[var(--vscode-hover)] text-white'
                        : 'text-[var(--vscode-text)] hover:bg-[var(--vscode-hover)]'
                    }`}
                  >
                    <Icon size={16} className={isActive ? 'icon-active' : 'icon-file'} />
                    <span className="truncate">{item.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
